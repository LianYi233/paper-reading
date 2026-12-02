#!/usr/bin/env python3
"""Validate atlas IDs/references and regenerate bilingual exports."""
import argparse
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parent
d = json.loads((root / "data.json").read_text(encoding="utf-8"))
def index(key):
    items = d[key]
    result = {x["id"]: x for x in items}
    assert len(result) == len(items), f"Duplicate IDs in {key}"
    return result
groups, topics, papers, questions = map(index, ("groups", "topics", "papers", "questions"))
for t in topics.values():
    assert t["group"] in groups, t["id"]
    assert all(t[k] for k in ("zh","en","descZh","descEn","metricZh","metricEn")), t["id"]
for p in papers.values():
    assert p["topics"] and set(p["topics"]) <= topics.keys(), p["id"]
    assert p["url"].startswith("https://"), p["id"]
    assert all(p[k] for k in ("zh","title","summaryZh","summaryEn","boundaryZh","boundaryEn")), p["id"]
    assert p["type"] in {"journal","conference","preprint","perspective"}, p["id"]
    assert p["scope"] in {"aerial","transfer","adjacent"}, p["id"]
for e in d["edges"]:
    assert e["a"] in topics and e["b"] in topics and e["a"] != e["b"], e
assert len(questions) == 5, "Keep exactly five standalone alternatives"
for q in questions.values():
    assert set(q["topics"]) <= topics.keys() and set(q["papers"]) <= papers.keys(), q["id"]
    assert q["status"] == "hypothesis" and all(q[k] for k in ("titleZh","titleEn","scopeZh","scopeEn","testZh","testEn")), q["id"]
assert len({p["url"] for p in papers.values()}) == len(papers), "Duplicate source URLs"
cols = ["id","year","venue","type","scope","title","zh","authors","url","topics","summaryZh","summaryEn","boundaryZh","boundaryEn","boundaryKind","checked"]
ap = argparse.ArgumentParser()
ap.add_argument("--export", action="store_true")
args = ap.parse_args()
if args.export:
    with (root / "evidence.csv").open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
        w.writeheader()
        for p in d["papers"]:
            w.writerow({**p, "topics":";".join(p["topics"])})
    lines = ["# 文献索引 / Literature index", "", d["methodology"]["zh"], "", d["methodology"]["en"], ""]
    for g in d["groups"]:
        lines += [f"## {g['zh']} / {g['en']}", ""]
        ps = [p for p in d["papers"] if any(topics[t]["group"] == g["id"] for t in p["topics"])]
        for p in sorted(ps, key=lambda x: -x["year"]):
            lines += [f"- **[{p['title']}]({p['url']})** ({p['year']}, {p['venue']}; {p['scope']}) — {p['zh']}",
                      f"  - {p['summaryZh']}", f"  - {p['summaryEn']}",
                      f"  - 阅读边界 / Reading boundary: {p['boundaryZh']} / {p['boundaryEn']}"]
        lines += [""]
    (root / "papers.md").write_text("\n".join(lines), encoding="utf-8")
    qlines = ["# 五个独立候选科学问题 / Five alternative research questions", "", "五选一，非五项研究内容。 / Choose one, not five work packages.", ""]
    for i, q in enumerate(d["questions"], 1):
        qlines.extend([f"## {i}. {q['zh']} / {q['en']}", "",
                       f"**候选题目 / Working title:** {q['titleZh']} / {q['titleEn']}", "",
                       q["descZh"], "", q["descEn"], "",
                       "**研究边界 / Scope:** " + q["scopeZh"], "", q["scopeEn"], "",
                       "**诊断实验 / Diagnostic experiment:** " + q["testZh"], "", q["testEn"], "",
                       "**近邻研究 / Related work:** " + "; ".join(f"[{papers[p]['title']}]({papers[p]['url']})" for p in q["papers"]), ""])
    (root / "questions.md").write_text("\n".join(qlines), encoding="utf-8")
with (root / "evidence.csv").open(encoding="utf-8-sig", newline="") as f:
    rows = list(csv.DictReader(f))
assert len(rows) == len(papers), "CSV row count mismatch; use --export"
for r in rows:
    assert r["id"] in papers and r["url"] == papers[r["id"]]["url"], r["id"]
print(f"OK: {len(groups)} routes, {len(topics)} topics, {len(d['edges'])} thematic links, "
      f"{len(papers)} papers, {len(questions)} research questions.")
