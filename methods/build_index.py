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


def validate(data):
    require(isinstance(data, dict), "The atlas must be a JSON object.")
    text_fields(data, "updated", "atlas")
    date.fromisoformat(data["updated"])
    families, methods, papers = (indexed(data, key) for key in ("families", "methods", "papers"))
    for f in families.values():
        text_fields(f, "zh en descZh descEn", f["id"])

    seen_urls = {}
    seen_titles = {}
    for pid, p in papers.items():
        text_fields(p, "title zh authors venue url methodZh methodEn evidenceZh evidenceEn", pid)
        require(type(p.get("year")) is int, f"{pid}: expected an integer year")
        require(p.get("setting") in SETTINGS, f"{pid}: unknown experimental setting")
        require(p.get("type") in TYPES, f"{pid}: unknown publication type")
        canonical = source_key(p["url"])
        require(canonical not in seen_urls, f"{pid}: same URL as {seen_urls.get(canonical)}")
        seen_urls[canonical] = pid
        title = " ".join(unicodedata.normalize("NFKC", p["title"]).casefold().split())
        require(title not in seen_titles, f"{pid}: same title as {seen_titles.get(title)}")
        seen_titles[title] = pid

    by_family = defaultdict(list)
    by_paper = defaultdict(list)
    for mid, m in methods.items():
        text_fields(m, "zh en howZh howEn readZh readEn", mid)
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
    return f"[{title or label(node)}](#{kind}-{node['id']})"


def web(kind, node):
    return f"[交互视图 / Interactive view]({LIVE}#{kind}-{node['id']})"


def heading(level, anchor, title):
    return [f'<a id="{anchor}"></a>', "", f"{'#' * level} {title}", ""]


def markdown(data, families, methods, papers, by_family, by_paper):
    n_multi = sum(len(ms) > 1 for ms in by_paper.values())
    memberships = sum(map(len, by_paper.values()))
    within = sum(methods[k["a"]]["family"] == methods[k["b"]]["family"] for k in data["links"])
    across = len(data["links"]) - within
    out = [
        "# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas", "",
        f"[交互图谱 / Interactive atlas]({LIVE}) · [仓库首页 / Repository home](../) · "
        "[方法目录 / Browse families](#families) · [论文索引 / Paper index](#studies)", "",
        "本图谱按研究者怎样解决问题组织文献。每种方法都说明输入、求解或控制机制，并列出代表论文、所用平台和实际验证的任务。"
        "范围涵盖飞行平台搭载的多关节臂、柔性臂、专用夹爪和接触工具。"
        "与低空作业相关的视觉语言动作（VLA）论文也单独注明控制对象。可比较仅输出飞行动作的非接触任务、"
        "直接预测操作动作的策略，以及用视觉语言模型选择技能或生成几何目标，再由控制器执行的系统。", "",
        "This atlas organizes aerial manipulation studies by how a method works. "
        "Each entry describes the sensing, reasoning or control involved, with links to representative papers and their tested tasks. "
        "Platforms include articulated and continuum arms, dedicated aerial grippers and contact tools. "
        "Entries on low-altitude vision–language–action (VLA) systems identify the body each model controls. "
        "Compare flight-only actions in non-contact tasks, policies that predict manipulation commands, "
        "and systems where vision–language models select skills or geometric targets for a separate controller.", "",
        f"**{data['updated']}** · {len(families)} 个方法领域 / families · {len(methods)} 种方法 / methods · "
        f"{len(papers)} 篇独立论文 / distinct papers · {len(data['links'])} 条方法关联 / method connections", "",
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
    out += heading(2, "families", "方法目录 / Browse by family")
    for fid, family in families.items():
        distinct = set(pid for mid in by_family[fid] for pid in methods[mid]["papers"])
        out.append(f"- {local('f', family)} · {len(by_family[fid])} 种方法 / methods · {len(distinct)} 篇论文 / papers")
    out.append("")
    out += ["### 对照阅读 / Comparative reading", "",
            "从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。", "",
            "Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.", ""]
    examples = [
        ("servo", "active", "一项抓取任务有遮挡时，可比较如何跟踪已看见的特征，以及如何移动相机得到新的观测。",
         "For a grasp under occlusion, compare tracking an already visible feature with moving the camera to obtain new evidence."),
        ("sampling", "trajectory", "在同一受限空间内，可比较怎样搜索可行路径，以及怎样联合优化机体与关节的连续轨迹。",
         "For a confined workspace, compare searching for a feasible path with optimizing a continuous trajectory for the vehicle and joints."),
        ("teleop", "imitation", "读示范驱动的系统时，可沿着操作员给出的命令，追踪哪些动作由控制器执行、哪些规律由策略学习。",
         "For demonstration-driven systems, trace an operator command through local control and then examine what the policy learns from the resulting trajectories."),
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
            out += heading(3, "m-" + mid, label(m))
            out += [m["howZh"], "", m["howEn"], "",
                    "**比较时关注 / What to compare**", "", m["readZh"], "", m["readEn"], "",
                    "**代表工作 / Representative studies**", ""]
            for pid in m["papers"]:
                p = papers[pid]
                out.append(f"- {p['year']} · {local('p', p, escape(p['zh']) + ' / ' + escape(p['title']))}")
            connections = [k for k in data["links"] if mid in (k["a"], k["b"])]
            if connections:
                out += ["", "**关联方法 / Related methods**", ""]
                for k in connections:
                    neighbor = k["b"] if k["a"] == mid else k["a"]
                    out.append(f"- {local('m', methods[neighbor])} · **{RELATION_KINDS[k['kind']]}**. "
                               f"{k['zh']} {k['en']}")
                    for pid in k["refs"]:
                        p = papers[pid]
                        name = escape(p["zh"]) + " / " + escape(p["title"])
                        out.append(f"  - {p['year']} · {local('p', p, name)}")
            out += ["", web("m", m) + " · [返回目录 / Families](#families)", ""]
    out += heading(2, "studies", "论文与实验证据 / Studies and experimental evidence")
    out += ["每篇论文只列一次。方法链接可返回对应的分支，原文链接指向期刊、会议、预印本或作者项目页。", "",
            "Each paper appears once below. Method links lead back to the relevant branches. Source links open the publication or author project page.", ""]
    for p in sorted(papers.values(), key=lambda p: (-p["year"], p["title"].casefold())):
        pid = p["id"]
        out += heading(3, "p-" + pid, f"{p['year']} · {escape(p['zh'])} / {escape(p['title'])}")
        out += [f"{escape(p['authors'])} · {escape(p['venue'])} · {TYPES[p['type']]} · "
                f"[原文 / Primary source](<{p['url']}>)", "",
                "**方法 / Method**", "", p["methodZh"], "", p["methodEn"], "",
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
