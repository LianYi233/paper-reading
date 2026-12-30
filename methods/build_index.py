#!/usr/bin/env python3
"""Validate field.json and generate the bilingual Markdown method atlas."""

import argparse
import json
import re
import sys
import unicodedata
from collections import defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import parse_qsl, unquote, urlencode, urlsplit


ROOT = Path(__file__).resolve().parent
LIVE = "https://lianyi233.github.io/paper-reading/methods/"
SETTINGS = {
    "hardware": "真机实验 / Hardware",
    "simulation": "仿真 / Simulation",
    "mixed": "仿真与真机 / Simulation and hardware",
    "fielddata": "实采数据 / Field data",
}
TYPES = {
    "journal": "期刊 / Journal",
    "conference": "会议 / Conference",
    "preprint": "预印本 / Preprint",
}
RELATION_KINDS = {
    "combined": "组合使用 / Used together",
    "comparison": "方法对照 / Method comparison",
}
ROLE_AXES = ("language", "recovery", "executor")
JOINT_ARCHITECTURES = {
    "vla-direct", "vla-base", "agent-stack", "policy-monitor", "vlm-skills", "visual-policy",
}
GROUND = "地面对照 / Ground comparison"
ID = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]*")
CJK = re.compile(r"[\u3400-\u9fff]")


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def text_fields(record, keys, context):
    for key in keys.split():
        v = record.get(key)
        require(isinstance(v, str) and v.strip(), f"{context}: missing {key}")
        if key == "zh" or key.endswith("Zh"):
            require(CJK.search(v), f"{context}: expected Chinese in {key}")
        if key == "en" or key.endswith("En"):
            require(re.search("[A-Za-z]", v), f"{context}: expected English in {key}")


def indexed(data, key):
    records = data.get(key)
    require(isinstance(records, list) and records, f"{key}: expected a nonempty list")
    result = {}
    for r in records:
        require(isinstance(r, dict), f"{key}: expected an object")
        node = r.get("id")
        require(isinstance(node, str) and ID.fullmatch(node), f"{key}: invalid ID {node!r}")
        require(node not in result, f"{key}: repeated ID {node}")
        result[node] = r
    return result


def source_key(url):
    """Collapse alternate spellings of publisher DOI links and arXiv versions."""
    p = urlsplit(url)
    require(p.scheme == "https" and p.hostname and not any(c.isspace() for c in url),
            f"Invalid HTTPS source URL: {url}")
    host = p.hostname.lower()
    path = unquote(p.path).rstrip("/")
    if host in {"doi.org", "dx.doi.org"}:
        require(re.fullmatch(r"/10\.\d{4,9}/.+", path), f"Invalid DOI: {url}")
        return "doi:" + path[1:].casefold()
    doi = re.search(r"/(?:doi/(?:abs/|full/|pdf/|epdf/)?)(10\.\d{4,9}/.+)", path, re.I)
    if doi:
        return "doi:" + doi.group(1).casefold()
    if host in {"arxiv.org", "www.arxiv.org", "export.arxiv.org"}:
        paper_id = re.fullmatch(r"/(?:abs|html|pdf)/(.+?)(?:v\d+)?(?:\.pdf)?", path)
        if paper_id:
            return "arxiv:" + paper_id.group(1).casefold()
    query = urlencode(sorted((k, v) for k, v in parse_qsl(p.query) if not k.startswith("utm_")))
    return host + path + ("?" + query if query else "")


def external_references(data):
    return indexed({"external": [ref for topic in data["shared"]
                                 for ref in topic.get("external", [])]}, "external")


def validate_roles(data, papers, refs):
    roles = data.get("roles")
    require(isinstance(roles, dict), "Missing roles")
    for item in ("guide", "boundary"):
        require(isinstance(roles.get(item), dict), f"Missing roles.{item}")
        text_fields(roles[item], "zh en", f"roles.{item}")
    for axis in ROLE_AXES:
        labels = roles.get(axis)
        require(isinstance(labels, dict) and labels, f"Missing roles.{axis} labels")
        for key, term in labels.items():
            require(ID.fullmatch(key) and isinstance(term, dict), f"Invalid roles.{axis} term")
            text_fields(term, "zh en", f"roles.{axis}.{key}")
    for rid, row in indexed(roles, "rows").items():
        require((rid in papers) != (rid in refs), f"roles.{rid}: expected exactly one source")
        text_fields(row, "name zh en platform", f"roles.{rid}")
        require(row["platform"] in {"air", "ground"}, f"roles.{rid}: invalid platform")
        if "evidenceUrl" in row:
            text_fields(row, "evidenceUrl", f"roles.{rid}")
            source_key(row["evidenceUrl"])
        if rid in papers:
            require((row["platform"] == "ground") == papers[rid].get("transfer", False),
                    f"roles.{rid}: platform disagrees with paper")
        for axis in ROLE_AXES:
            tags = row.get(axis)
            require(isinstance(tags, list) and tags
                    and all(isinstance(t, str) and t in roles[axis] for t in tags)
                    and len(tags) == len(set(tags)), f"roles.{rid}: invalid {axis} tags")


def validate_comparison(data, papers, focal, refs):
    comp = data.get("comparison")
    require(isinstance(comp, dict), "Missing comparison")
    text_fields(comp.get("guide", {}), "zh en", "comparison guide")
    for axis in ("training", "action", "architecture"):
        vocabulary = comp.get(axis)
        require(isinstance(vocabulary, dict) and vocabulary, f"Missing {axis} labels")
        for key, term in vocabulary.items():
            require(ID.fullmatch(key) and isinstance(term, dict), f"Invalid {axis} term")
            text_fields(term, "zh en", f"{axis}.{key}")
    cases = indexed(comp, "rows")
    for cid, case in cases.items():
        text_fields(case, "name zh en training action", cid)
        require(("paper" in case) != ("ref" in case), f"{cid}: choose either paper or ref")
        key, catalog = ("paper", papers) if "paper" in case else ("ref", refs)
        text_fields(case, key, cid)
        require(case[key] in catalog, f"{cid}: unknown {key}")
        for axis in ("training", "action"):
            require(case[axis] in comp[axis], f"{cid}: unknown {axis}")
        tags = case.get("architecture")
        require(isinstance(tags, list) and tags and
                all(isinstance(t, str) and t in comp["architecture"] for t in tags)
                and len(tags) == len(set(tags)), f"{cid}: invalid architecture tags")
    for pid in focal:
        case = cases.get(pid, {})
        require(case.get("paper") == pid, f"{pid}: missing primary joint configuration")
        require(case["training"] == papers[pid]["training"], f"{pid}: training disagrees with primary policy")
        require(case["action"] == papers[pid]["actuation"], f"{pid}: action disagrees with actuation")


def validate(data):
    require(isinstance(data, dict), "The atlas must be a JSON object.")
    text_fields(data, "updated", "atlas")
    updated = date.fromisoformat(data["updated"])
    if "taxonomyUpdated" in data:
        date.fromisoformat(data["taxonomyUpdated"])
    for key in ("methods", "papers", "links"):
        for obj in data[key]:
            for field in ("added", "jointSince", "revised"):
                if field in obj:
                    require(date.fromisoformat(obj[field]) <= updated, f"{key}: {field} after update date")
    families, methods, papers = (indexed(data, key) for key in ("families", "methods", "papers"))
    require(set(families) == {"flight", "arm", "coordination"}, "Expected the three decision families.")
    for f in families.values():
        text_fields(f, "zh en descZh descEn", f["id"])

    seen_urls = {}
    seen_titles = {}
    for pid, p in papers.items():
        text_fields(p, "title zh authors venue url methodZh methodEn evidenceZh evidenceEn", pid)
        if "trainZh" in p or "trainEn" in p:
            text_fields(p, "trainZh trainEn", pid)
        require(type(p.get("year")) is int, f"{pid}: expected an integer year")
        require(isinstance(p.get("transfer", False), bool), f"{pid}: expected a boolean transfer flag")
        require(p.get("setting") in SETTINGS, f"{pid}: unknown experimental setting")
        require(p.get("type") in TYPES, f"{pid}: unknown publication type")
        canonical = source_key(p["url"])
        if "evidenceUrl" in p:
            source_key(p["evidenceUrl"])
        require(canonical not in seen_urls, f"{pid}: same URL as {seen_urls.get(canonical)}")
        seen_urls[canonical] = pid
        title = " ".join(unicodedata.normalize("NFKC", p["title"]).casefold().split())
        require(title not in seen_titles, f"{pid}: same title as {seen_titles.get(title)}")
        seen_titles[title] = pid

    by_family = defaultdict(list)
    by_paper = defaultdict(list)
    for mid, m in methods.items():
        text_fields(m, "zh en outputZh outputEn howZh howEn readZh readEn", mid)
        fid = m.get("family")
        require(isinstance(fid, str) and fid in families, f"{mid}: unknown family {fid!r}")
        by_family[fid].append(mid)
        ids = m.get("papers")
        require(isinstance(ids, list) and ids, f"{mid}: missing representative papers")
        for pid in ids:
            require(isinstance(pid, str) and pid in papers, f"{mid}: unknown paper {pid!r}")
            require(mid not in by_paper[pid], f"{mid}: repeated paper {pid}")
            by_paper[pid].append(mid)
    require(by_family.keys() == families.keys(), f"Families without methods: {sorted(families.keys() - by_family.keys())}")
    require(by_paper.keys() == papers.keys(), f"Unclassified papers: {sorted(papers.keys() - by_paper.keys())}")

    shared = indexed(data, "shared")
    for topic in shared.values():
        text_fields(topic, "zh en descZh descEn", topic["id"])
        for ref in topic.get("external", []):
            text_fields(ref, "zh en title url", topic["id"])
            source_key(ref["url"])
        for key, catalog in (("methods", methods), ("papers", papers)):
            ids = topic.get(key)
            require(isinstance(ids, list) and ids and len(ids) == len(set(ids))
                    and all(i in catalog for i in ids), f"{topic['id']}: invalid {key} in shared index")
    for key in ("legacyMethods", "legacyFamilies"):
        for old, new in data.get(key, {}).items():
            require(isinstance(new, list) and new and all(mid in methods for mid in new),
                    f"{key}: invalid replacement for {old}")

    strategies = indexed(data, "strategies")
    members = []
    for row in strategies.values():
        text_fields(row, "zh en descZh descEn inputZh inputEn outputZh outputEn gapZh gapEn", row["id"])
        require(row.get("family") in families, "Unknown strategy family")
        require(isinstance(row.get("methods"), list) and row["methods"], "Empty strategy")
        require(all(mid in methods and methods[mid]["family"] == row["family"] for mid in row["methods"]), "Strategy methods must be in its family")
        require(isinstance(row.get("papers"), list) and row["papers"] and all(pid in papers for pid in row["papers"]), "Unknown strategy evidence")
        members.extend(row["methods"])
    require(len(members) == len(set(members)), "Each coordination method must have exactly one strategy")
    require(set(members) == set(by_family["coordination"]), "Coordination strategies must cover all methods")
    joint = strategies["joint-policy"]
    text_fields(joint, "guideZh guideEn", "joint policy guide")
    require(all(t in shared for t in joint["relatedTopics"]), "Unknown joint policy reading topic")
    require("agent-vla" in shared, "Missing agent orchestration topic")
    require(set(joint["methods"]) == JOINT_ARCHITECTURES, "Expected the six base–arm architectures")
    coverage = {pid for mid in joint["methods"] for pid in methods[mid]["papers"]}
    require(len(joint["papers"]) == len(coverage) and set(joint["papers"]) == coverage,
            "Joint evidence must list the union of the architecture studies exactly once")
    focal = joint.get("focal")
    require(isinstance(focal, list) and focal and all(isinstance(pid, str) and pid in coverage for pid in focal)
            and len(focal) == len(set(focal)), "Expected unique direct joint policies within the architecture studies")
    for pid in focal:
        text_fields(papers[pid], "policyZh policyEn interfaceZh interfaceEn", pid)
        require(not papers[pid].get("transfer"), f"{pid}: ground study in aerial policy count")
        require(papers[pid].get("actuation") in {"arm", "gripper"}, f"{pid}: invalid joint policy interface")
        require(papers[pid].get("training") in {"il", "rl"}, f"{pid}: invalid direct policy training signal")
    companions = set(methods["vla-base"]["papers"])
    require(companions == {pid for pid,p in papers.items() if "baseZh" in p or "baseEn" in p},
            "Every VLA + Base study must identify its companion module or policy")
    for pid in companions:
        text_fields(papers[pid], "baseZh baseEn", pid)
    refs = external_references(data)
    validate_comparison(data, papers, focal, refs)
    validate_roles(data, papers, refs)
    require("recovery-evidence" in shared, "Missing failure diagnosis and recovery topic")
    role_ids = {row["id"] for row in data["roles"]["rows"]}
    for pid in shared["recovery-evidence"]["papers"]:
        require(pid in role_ids, f"{pid}: missing language and recovery row")
    topic = shared["recovery-evidence"]
    groups = topic.get("groups")
    require(isinstance(groups, list) and groups, "Expected recovery reading groups")
    for group in groups:
        text_fields(group, "zh en", "recovery group")
        require(isinstance(group.get("papers"), list) and group["papers"], "Empty recovery group")
    require([pid for group in groups for pid in group["papers"]] == topic["papers"],
            "Recovery groups must cover the topic in reading order without duplicates")
    for pid, p in papers.items():
        if "readings" in p:
            require(isinstance(p["readings"], list) and p["readings"], f"{pid}: invalid readings")
            for reading in p["readings"]:
                require(isinstance(reading, dict), f"{pid}: invalid reading")
                text_fields(reading, "zh en url", pid)
                source_key(reading["url"])
        if "jointSince" in p:
            require(pid in focal, f"{pid}: new joint policy must be linked to the branch")
    q=data.get("coordinationQuestion", {})
    text_fields(q, "zh en questionZh questionEn reasonZh reasonEn classificationZh classificationEn visualZh visualEn skillZh skillEn hypothesisZh hypothesisEn", "scientific question")
    require(q.get("papers") and all(pid in papers for pid in q["papers"]), "Scientific question references must exist")

    links = data.get("links")
    require(isinstance(links, list) and links, "Expected annotated connections between methods.")
    pairs = set()
    for link in links:
        require(isinstance(link, dict), "Expected a method connection object.")
        text_fields(link, "a b zh en", "method connection")
        a, b = link["a"], link["b"]
        require(a in methods and b in methods, f"Unknown method endpoint in {a} ↔ {b}")
        require(a != b, f"Self-link: {a}")
        pair = frozenset((a, b))
        require(pair not in pairs, f"Repeated method connection: {a} ↔ {b}")
        pairs.add(pair)
        kind = link.get("kind")
        require(isinstance(kind, str) and kind in RELATION_KINDS, f"{a} ↔ {b}: unknown or missing relation kind")
        references = link.get("refs")
        require(isinstance(references, list) and references, f"{a} ↔ {b}: missing source papers")
        for pid in references:
            require(isinstance(pid, str) and pid in papers, f"{a} ↔ {b}: unknown source paper {pid!r}")
        require(len(references) == len(set(references)), f"{a} ↔ {b}: repeated source paper")

    return families, methods, papers, by_family, by_paper


def escape(text):
    """Keep source titles and labels readable inside Markdown links."""
    return text.replace("\\", "\\\\").replace("[", "\\[").replace("]", "\\]")


def label(node):
    return escape(node["zh"]) + " / " + escape(node["en"])


def local(kind, node, title=None):
    mark = f"{GROUND} · " if kind == "p" and node.get("transfer") else ""
    return f"{mark}[{title or label(node)}](#{kind}-{node['id']})"


def web(kind, node):
    return f"[交互视图 / Interactive view]({LIVE}#{kind}-{node['id']})"


def heading(level, anchor, title):
    return [f'<a id="{anchor}"></a>', "", f"{'#' * level} {title}", ""]


def table_row(cells):
    return "| " + " | ".join(c.replace("|", r"\|") for c in cells) + " |"


def joint_tables(data, joint, methods, papers, shared):
    focal = joint["focal"]
    n_ground = sum(bool(papers[pid].get("transfer")) for pid in joint["papers"])
    n_air = len(joint["papers"]) - n_ground
    n_arm = sum(papers[pid]["actuation"] == "arm" for pid in focal)
    n_grip = len(focal) - n_arm
    out = [f"**架构覆盖 / Architecture coverage · {len(joint['papers'])}**", "",
           f"去重后共 {n_air} 篇空中作业、{n_ground} 篇地面对照。同一论文可涉及多种架构，各行篇数有重叠。", "",
           f"The {n_air} aerial studies and {n_ground} ground comparisons can each cover multiple architectures. Row counts overlap.", "",
           "| 架构 / Architecture | 空中 / Aerial | 地面对照 / Ground | 直接联合输出 / Direct joint outputs |",
           "| --- | ---: | ---: | ---: |"]
    for mid in joint["methods"]:
        m = methods[mid]
        ids = m["papers"]
        ground = sum(bool(papers[pid].get("transfer")) for pid in ids)
        direct = sum(pid in focal for pid in ids)
        out.append(table_row([local("m", m), str(len(ids) - ground), str(ground), str(direct)]))
    out += ["", f"**直接联合输出子集 / Direct joint outputs · {len(focal)}**", "",
            f"机体与臂关节 / Base and arm joints · {n_arm} · 机体与夹爪 / Base and gripper only · {n_grip}", "",
            joint["guideZh"], "", joint["guideEn"], "",
            f"[三维对照 / Compare configurations](#compare) · [仅看直接联合输出 / Direct joint outputs only]({LIVE}#compare?scope=joint)", "",
            " · ".join(local("s", shared[tid]) for tid in joint["relatedTopics"]), "",
            "| 训练 / Training | 代表工作 / Study | 策略与训练信号 / Policy and training signal | 动作接口 / Action interface |",
            "| --- | --- | --- | --- |"]
    for pid in focal:
        p = papers[pid]
        out.append(table_row([label(data["comparison"]["training"][p["training"]]),
                              local("p", p, escape(p["title"])),
                              p["policyZh"] + "<br>" + p["policyEn"],
                              p["interfaceZh"] + "<br>" + p["interfaceEn"]]))
    return out + [""]


def recovery_table(data, topic, papers):
    rows = {row["id"]: row for row in data["roles"]["rows"]}
    headings = {g["papers"][0]: label(g) for g in topic["groups"]}
    out = ["| 论文 / Study | 诊断与恢复方法 / Diagnosis and recovery | 训练信号 / Training signal | 原文 / Source |",
           "| --- | --- | --- | --- |"]
    for pid in topic["papers"]:
        p = papers[pid]
        if pid in headings:
            out.append(table_row(["**" + headings[pid] + "**", "", "", ""]))
        study = local("p", p, escape(rows[pid]["name"]))
        train = p["trainZh"] + "<br>" + p["trainEn"] if "trainZh" in p else ""
        url = p.get("evidenceUrl") or rows[pid].get("evidenceUrl") or p["url"]
        out.append(table_row([study + "<br>" + SETTINGS[p["setting"]],
                              p["methodZh"] + "<br>" + p["methodEn"], train,
                              f"[证据 / Evidence](<{url}>)"]))
    return out


def comparison_table(data, papers):
    comp = data["comparison"]
    refs = external_references(data)
    focal = next(s["focal"] for s in data["strategies"] if s["id"] == "joint-policy")
    out = heading(2, "compare", "训练信号、动作接口与系统架构 / Training signals, actions and architectures")
    out += [comp["guide"]["zh"], "", comp["guide"]["en"], "",
            f"[全部配置 / All configurations]({LIVE}#compare) · "
            f"[直接联合输出 / Direct joint outputs]({LIVE}#compare?scope=joint)", "",
            f"★ 标记直接输出飞行与操作动作的 {len(focal)} 篇论文的主配置。替代配置和外部引用不另计篇数。", "",
            f"★ marks the primary configurations of {len(focal)} studies that directly predict both flight and manipulation actions. Alternate configurations and external references add no papers.", "",
            "| 配置 / Configuration | 训练信号 / Training | 动作接口 / Action | 系统架构 / Architecture | 分类依据 / Rationale |",
            "| --- | --- | --- | --- | --- |"]
    for case in comp["rows"]:
        cid = case["id"]
        if "paper" in case:
            source = local("p", papers[case["paper"]], "论文 / Paper")
        else:
            source = f"[外部 / External](<{refs[case['ref']]['url']}>)"
        star = "★ " if cid == case.get("paper") and cid in focal else ""
        cells = [f"{star}[{escape(case['name'])}]({LIVE}#compare?case={cid})<br>{source}",
                 label(comp["training"][case["training"]]), label(comp["action"][case["action"]]),
                 "<br>".join(label(comp["architecture"][t]) for t in case["architecture"]),
                 escape(case["zh"]) + "<br>" + escape(case["en"])]
        out.append(table_row(cells))
    return out + [""]


def roles_table(data, papers):
    roles = data["roles"]
    refs = external_references(data)
    out = heading(2, "roles", "语言与恢复 / Language and recovery")
    out += [roles["guide"]["zh"], "", roles["guide"]["en"], "",
            roles["boundary"]["zh"], "", roles["boundary"]["en"], "",
            f"[交互筛选 / Filter studies]({LIVE}#roles)", "",
            "| 论文与场景 / Study and setting | 语言用在哪里 / Language use | 谁纠错 / Who corrects errors | 动作执行 / Execution | 判断依据 / Evidence |",
            "| --- | --- | --- | --- | --- |"]
    for row in roles["rows"]:
        rid = row["id"]
        if rid in papers:
            p = papers[rid]
            scene = "" if p.get("transfer") else "空中作业 / Aerial · "
            source = scene + local("p", p, SETTINGS[p["setting"]])
        else:
            scene = GROUND if row["platform"] == "ground" else "空中作业 / Aerial"
            url = row.get("evidenceUrl", refs[rid]["url"])
            source = f"{scene} · [外部证据 / External evidence](<{url}>)"
        cells = [f"[{escape(row['name'])}]({LIVE}#roles?case={rid})<br>{source}"]
        cells.extend("<br>".join(label(roles[axis][tag]) for tag in row[axis]) for axis in ROLE_AXES)
        cells.append(escape(row["zh"]) + "<br>" + escape(row["en"]))
        out.append(table_row(cells))
    return out + [""]


def markdown(data, families, methods, papers, by_family, by_paper):
    n_multi = sum(len(ms) > 1 for ms in by_paper.values())
    memberships = sum(map(len, by_paper.values()))
    within = sum(methods[k["a"]]["family"] == methods[k["b"]]["family"] for k in data["links"])
    across = len(data["links"]) - within
    ground = sum(bool(p.get("transfer")) for p in papers.values())
    aerial = len(papers) - ground
    role_ids = {row["id"] for row in data["roles"]["rows"]}
    out = [
        "# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas", "",
        f"[交互图谱 / Interactive atlas]({LIVE}) · [仓库首页 / Repository home](../) · "
        "[联合机臂学习 / Base–arm learning](#g-joint-policy) · [失败诊断与自主恢复 / Failure diagnosis and recovery](#s-recovery-evidence) · "
        "[三维对照 / Compare configurations](#compare) · [语言与恢复 / Language and recovery](#roles) · "
        "[方法目录 / Browse families](#families) · [共用技术 / Shared techniques](#techniques) · [论文索引 / Paper index](#studies)", "",
        f"[![低空作业机械臂学习方法总图 / Learning methods for aerial manipulation](overview.svg)]({LIVE})", "",
        f"[中文矢量全图]({LIVE}overview.svg) · [Full figure in English]({LIVE}overview-en.svg)", "",
        "每个方法节点按它直接决定的作业变量归入一类。飞行与观测方法选择航迹、停止位置或相机视角。末端操作方法选择抓放目标、末端动作或夹爪指令。"
        "机臂协同方法联合选择机体和末端动作，或显式考虑两者的可达性、时序或动力学耦合。"
        "同一篇论文可分别为多个方法提供证据。训练、数据和评测技术通过共用技术索引查阅。", "",
        "Each method belongs to one family according to the decision it makes. Flight and observation methods select a flight path, stopping point or viewpoint. "
        "Tool methods specify a grasp or placement goal, tool action or gripper command. Coordination methods choose linked base and tool actions "
        "or explicitly account for their joint reachability, timing or dynamics. Papers can support multiple methods. The shared index covers training, data and evaluation.", "",
        "默认采用自由展开的分支网络、小字号卡片与曲线连线。拖动节点移动位置，拖动任一连线调整弯曲方向。布局保存在当前浏览器。“适应”调整视野，“恢复默认布局”恢复初始排版，“导出当前布局 SVG”可保存排好的矢量图。", "",
        "The default view uses a freely arranged branching network, compact type and curved connections. Drag nodes to reposition them and drag lines to bend them. The layout is saved in this browser. Fit frames the drawing, Reset layout restores the default, and Export layout as SVG saves your arrangement.", "",
        f"**{max(data['updated'], data.get('taxonomyUpdated',''))}** · {len(families)} 个方法领域 / families · {len(methods)} 种方法 / methods · "
        f"{len(papers)} 条文献 / publications · {len(data['links'])} 条方法关联 / method connections", "",
        f"其中 {aerial} 篇研究空中作业，涵盖仿真、分系统和整机实验。另有 {ground} 篇标为“地面对照”，供比较语言理解、纠错和执行方式，不计入飞行验证。", "",
        f"The {aerial} aerial studies include simulations, subsystem tests and integrated experiments. "
        f"The {ground} studies marked “Ground comparison” illustrate language use, recovery and execution. They do not count as flight validation.", "",
        f"文献取自论文原文与作者项目页。年份依所引版本记录，出版类型与实验条件在论文卡片上分别标明。"
        f"一篇研究可以在多个环节提供证据，{n_multi} 篇归入多种方法，共形成 {memberships} 条方法与论文的对应关系。", "",
        f"Sources are original publications and author project pages. Years follow the cited records. "
        f"Each paper card identifies publication type and experimental setting. "
        f"{n_multi} studies contribute to more than one method, giving {memberships} method–paper assignments.", "",
        f"图谱有 {within} 条同分支方法连线和 {across} 条跨分支方法连线。“组合使用”表示论文把两种做法用在同一系统或流程中。"
        "“方法对照”指出两种做法在输入、输出或求解方式上的区别。每条线都附有说明和论文卡片，可据此核对原文是否做过直接实验比较。", "",
        f"The graph contains {within} within-family and {across} cross-family method links. "
        "“Used together” connects approaches combined in a reported system or workflow. "
        "“Method comparison” identifies a difference in inputs, outputs or procedure. "
        "Each connection cites paper cards where readers can check whether the authors ran a head-to-head experiment.", "",
    ]
    def is_added(row):
        return row.get("added") == data["updated"]

    def tag(row):
        return "🟠 新增 / Added · " if is_added(row) else ""

    shared = {r["id"]: r for r in data["shared"]}
    additions = [p for p in papers.values() if is_added(p)]
    if additions:
        new_methods = sum(map(is_added, methods.values()))
        new_links = sum(map(is_added, data["links"]))
        out += heading(2, "updates", f"🟠 {data['updated']} · 本次新增 / New additions")
        out += [f"[在总图中查看 / Show on map]({LIVE}#updates) · {len(additions)} 篇论文 / papers · "
                f"{new_methods} 个方法 / methods · {new_links} 条关联 / links", "",
                "橙底为新增方法，橙框为补入文献的已有方法。角标统计每个方法本次新增的论文。橙色连线为新增关联。日期对应收录时间，出版或修订信息见各论文卡片。", "",
                "Orange fills mark new methods, outlines flag additional evidence, badges count added papers per method and orange lines mark new connections. Dates of publication or revision appear on each paper card.", ""]
        for p in additions:
            name = escape(p["zh"]) + " / " + escape(p["title"])
            related = " · ".join(local("m", methods[mid]) for mid in by_paper[p["id"]])
            out.append(f"- {local('p', p, name)} — {related}")
        out.append("")
        for stamp, title in (("jointSince", "已有论文补入联合分支 / Newly linked to joint policies"),
                             ("revised", "原文修订 / Revised publication")):
            rows = [p for p in papers.values() if p.get(stamp) == data["updated"]]
            if rows:
                out += ["**" + title + "** · " + " · ".join(local("p", p, escape(p["title"])) for p in rows), ""]
        out += [local("s", shared["agent-vla"]) + " · " + web("s", shared["agent-vla"]), ""]
    q=data["coordinationQuestion"]
    out += heading(2, "coordination-science", "机臂协同的科学问题与方法 / Science and methods of base–arm coordination")
    out += ["**" + q["zh"] + " / " + q["en"] + "**", "", q["questionZh"], "", q["questionEn"], "",
            q["reasonZh"], "", q["reasonEn"], "", q["classificationZh"], "", q["classificationEn"], ""]
    out += ["| 协同方法 / Mechanism | 输出 / Output |", "| --- | --- |"]
    for strategy in data["strategies"]:
        out.append("| " + local("g",strategy) + " | " + strategy["outputZh"] + " " + strategy["outputEn"] + " |")
    out += ["", "**与研究基础的关联 / Connections to the research background**", "",
            q["visualZh"], "", q["visualEn"], "", q["skillZh"], "", q["skillEn"], "",
            "**拟研究方向 / Candidate direction**", "", q["hypothesisZh"], "", q["hypothesisEn"], "",
            " · ".join(local("p",papers[pid],escape(papers[pid]["title"])) for pid in q["papers"]), ""]
    for strategy in data["strategies"]:
        if strategy["id"] == "joint-policy":
            for old in ("joint-il", "rl", "vla", "base-gripper"):
                if old in ("joint-il", "rl") or len(data["legacyMethods"].get(old, [])) != 1:
                    out.append(f'<a id="m-{old}"></a>')
        out += heading(3, "g-"+strategy["id"], label(strategy))
        out += [strategy["descZh"], "", strategy["descEn"], "", web("g",strategy), "",
                "**输入 / Inputs**", "", strategy["inputZh"], "", strategy["inputEn"], "",
                "**待研究的问题 / Research questions**", "", strategy["gapZh"], "", strategy["gapEn"], ""]
        if strategy["id"] == "joint-policy":
            out += joint_tables(data, strategy, methods, papers, shared)
        else:
            out += [" · ".join(local("m", methods[mid]) for mid in strategy["methods"]), ""]
    out += comparison_table(data, papers)
    out += roles_table(data, papers)
    out += heading(2, "families", "方法目录 / Browse by family")
    for fid, family in families.items():
        distinct = set(pid for mid in by_family[fid] for pid in methods[mid]["papers"])
        n_ground = sum(bool(papers[pid].get("transfer")) for pid in distinct)
        out.append(f"- {local('f', family)} · {len(by_family[fid])} 种方法 / methods · "
                   f"{len(distinct) - n_ground} 篇空中作业 / aerial studies · {n_ground} 篇地面对照 / ground comparisons")
    out.append("")
    out += ["### 对照阅读 / Comparative reading", "",
            "从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。", "",
            "Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.", ""]
    examples = [
        ("vla-direct", "vla-base", "比较 VLA 直接给出的动作与底层控制器负责的动作。",
         "Compare the actions issued by the VLA with those assigned to a low-level controller."),
        ("vla-flight", "vla-evaluation", "看飞行接近策略如何决定停下，再读基准如何定义成功到达。",
         "Read how an approach policy decides to stop, then check how the benchmark measures arrival."),
        ("agent-stack", "vlm-skills", "失败后系统如何调整计划？追踪修订后的指令由 VLA 还是技能库执行。",
         "After a failure, follow a revised plan to the VLA or skill library that executes it."),
    ]
    for a, b, zh, en in examples:
        if a in methods and b in methods:
            out.append(f"- {zh} {en} {local('m', methods[a])} · {local('m', methods[b])}")
    out.append("")
    for fid, f in families.items():
        out += heading(2, "f-" + fid, label(f))
        out += [f["descZh"], "", f["descEn"], "", web("f", f), "",
                "**分支内导航 / Methods in this family**", ""]
        out.extend(f"- {local('m', methods[mid])}" for mid in by_family[fid])
        out.append("")
        for mid in by_family[fid]:
            m = methods[mid]
            for old, replacement in data["legacyMethods"].items():
                if replacement == [mid] and old in ("vla", "base-gripper"):
                    out.append(f'<a id="m-{old}"></a>')
            out += heading(3, "m-" + mid, tag(m) + label(m))
            out += ["**归类依据与直接输出 / Decision output and classification**", "", m["outputZh"], "", m["outputEn"], "",
                    m["howZh"], "", m["howEn"], "",
                    "**比较时关注 / What to compare**", "", m["readZh"], "", m["readEn"], "",
                    "**代表工作 / Representative studies**", ""]
            for pid in m["papers"]:
                p = papers[pid]
                out.append(f"- {tag(p)}{p['year']} · {local('p', p, escape(p['zh']) + ' / ' + escape(p['title']))}")
                if mid == "vla-base":
                    out.append("  - " + p["baseZh"] + " / " + p["baseEn"])
            connections = [k for k in data["links"] if mid in (k["a"], k["b"])]
            if connections:
                out += ["", "**关联方法 / Related methods**", ""]
                for k in connections:
                    neighbor = k["b"] if k["a"] == mid else k["a"]
                    out.append(f"- {tag(k)}{local('m', methods[neighbor])} · **{RELATION_KINDS[k['kind']]}**. "
                               f"{k['zh']} {k['en']}")
                    for pid in k["refs"]:
                        p = papers[pid]
                        name = escape(p["zh"]) + " / " + escape(p["title"])
                        out.append(f"  - {p['year']} · {local('p', p, name)}")
            out += ["", web("m", m) + " · [返回目录 / Families](#families)", ""]
    out += heading(2, "techniques", "共用技术索引 / Shared techniques")
    for topic in data["shared"]:
        out += heading(3, "s-" + topic["id"], label(topic))
        out += [topic["descZh"], "", topic["descEn"], "", web("s", topic), "",
                " · ".join(local("m", methods[mid]) for mid in topic["methods"]), ""]
        if topic["id"] == "recovery-evidence":
            out += recovery_table(data, topic, papers)
        else:
            for pid in topic["papers"]:
                p = papers[pid]
                out.append("- " + local("p", p, escape(p["zh"]) + " / " + escape(p["title"])))
        if topic.get("external"):
            out += ["", "**延伸阅读 · 不计入本图篇数 / Further reading outside the paper count**", ""]
            for ref in topic["external"]:
                out.append(f"- [{escape(ref['title'])}](<{ref['url']}>) · {ref['zh']} {ref['en']}")
        out.append("")
    out += heading(2, "studies", "论文与实验证据 / Studies and experimental evidence")
    out += ["每篇论文只列一次。方法链接可返回对应的分支，原文链接指向期刊、会议、预印本或作者项目页。", "",
            "Each paper appears once below. Method links lead back to the relevant branches. Source links open the publication or author project page.", ""]
    for p in sorted(papers.values(), key=lambda p: (-p["year"], p["title"].casefold())):
        pid = p["id"]
        mark = f"{GROUND} · " if p.get("transfer") else ""
        out += heading(3, "p-" + pid, f"{tag(p)}{mark}{p['year']} · {escape(p['zh'])} / {escape(p['title'])}")
        out += [f"{escape(p['authors'])} · {escape(p['venue'])} · {TYPES[p['type']]} · "
                f"[原文 / Primary source](<{p['url']}>)", ""]
        if pid in role_ids:
            out += [f"[语言与恢复 / Language and recovery]({LIVE}#roles?case={pid})", ""]
        if p.get("evidenceUrl"):
            out += [f"[查看正文证据 / Full-text evidence](<{p['evidenceUrl']}>)", ""]
        if p.get("readings"):
            out += ["**证据与相关资源 / Evidence and resources**", ""]
            for reading in p["readings"]:
                out.append(f"- [{label(reading)}](<{reading['url']}>)")
            out.append("")
        if "policyZh" in p:
            out += ["**策略与训练信号 / Policy and training signal** · " + p["policyZh"] + " / " + p["policyEn"], "",
                    "**动作接口 / Action interface** · " + p["interfaceZh"] + " / " + p["interfaceEn"], ""]
        if "baseZh" in p:
            out += ["**配套模块或策略 / Companion module or policy** · " + p["baseZh"] + " / " + p["baseEn"], ""]
        if "trainZh" in p:
            out += ["**训练信号 / Training signal**", "", p["trainZh"], "", p["trainEn"], ""]
        out += ["**方法 / Method**", "", p["methodZh"], "", p["methodEn"], "",
                f"**实验证据 / Evidence** · {SETTINGS[p['setting']]}", "", p["evidenceZh"], "", p["evidenceEn"], "",
                " · ".join(local("m", methods[mid]) for mid in by_paper[pid]) + " · " + web("p", p), ""]
    out += ["[返回方法目录 / Back to families](#families) · [仓库首页 / Repository home](../)", ""]
    return "\n".join(out)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="validate data and fail if README.md is stale")
    args = parser.parse_args()
    data = json.loads((ROOT / "field.json").read_text(encoding="utf-8"))
    values = validate(data)
    content = markdown(data, *values)
    path = ROOT / "README.md"
    if args.check:
        require(path.is_file() and path.read_text(encoding="utf-8") == content,
                "README.md is stale or missing. Run python3 methods/build_index.py to regenerate it.")
    else:
        path.write_text(content, encoding="utf-8")
    print(f"Validated {len(values[0])} families, {len(values[1])} methods and {len(values[2])} papers.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError) as error:
        sys.exit(str(error))
