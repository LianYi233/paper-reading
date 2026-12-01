# 检索、证据与维护 / Search, evidence and maintenance

**Snapshot / 快照：2026-12-01**

## 1. Scope / 范围

本图谱为主题式公开文献检索，优先 2024–2026 年的期刊、会议及 arXiv 预印本，保留少量必要的奠基工作。依据论文摘要、出版页和作者项目页归纳；未执行系统综述或逐篇全文复核。检索日期与出版年份并非同一概念，online-first 与卷期日期不同的条目尽量注明。

A curated thematic search prioritizing 2024–2026 publications and preprints, with selected foundational work. Sources include abstracts, publisher pages and author project pages; this is not a systematic or full-text review. Search date is distinct from publication date.

检索来源包括 arXiv、CVF、PMLR、AAAI、IEEE Xplore、ISPRS JPRS、IJRR、National Science Review、Knowledge-Based Systems、Photogrammetric Record、Advanced Robotics Research、npj Robotics 等。

## 2. Example search terms / 检索词

| Route / 研究路线 | Search terms |
|---|---|
| 遥感尺度 / RS scale | Earth observation foundation model scale adaptive GSD multimodal; remote sensing VLM high resolution grounding |
| 跨视角 / Cross-view | drone satellite cross-view object geolocalization; cross-view referring expression grounding |
| 航空具身感知 / Aerial perception | aerial vision language navigation altitude; active observation behavior planning UAV VLA |
| 操作可供性 / Affordance | coarse-to-fine 3D robotic manipulation; next best view grasping; affordance grounding VLA |
| 层级反馈 / Hierarchical feedback | hierarchical VLA subgoal termination; tactile force alignment; multi-rate control |
| 飞行机械臂 / Aerial manipulation | aerial manipulator whole-body MPC; contact-aware visual servoing; floating base workspace reachability |
| 评测迁移 / Evaluation | aerial manipulation policy learning benchmark; ground-to-air VLA transfer; sim-to-real |

## 3. Inclusion / 纳入标准

- 论文具有可追溯来源，与至少一个技术主题直接相关。 / Traceable source and direct relevance to a topic.
- 区分期刊、会议、预印本及观点文章；部分会议信息来自作者项目页，正式引用应重新核实。 / Distinguish journal, conference, preprint and perspective; verify project-reported venues before citing.
- 不以论文数量或出版场所推断科学质量或新颖性。 / Counts and venues do not establish quality or novelty.
- 不将遥感静态识别、导航成功和物理操作成功视为等价。 / Static recognition, navigation and physical manipulation success are not equivalent.

## 4. Schema / 数据字典

- `groups`: 双语研究路线及配色 / bilingual routes and colors.
- `topics`: 主题 ID、路线、双语定义与评价指标 / topic IDs, groups, bilingual definitions and metrics.
- `edges`: 编者归纳的双语技术关联，非引用边或因果边 / editorial thematic associations, not citation or causal edges.
- `papers`: 双语题名与贡献、年份、类型、来源、阅读边界及核对日期 / paper records, provenance, summaries and reading boundaries.
- `questions`: 待验证假设、相关主题与文献、建议诊断实验 / hypotheses, linked evidence and diagnostic tests.

## 5. Interpretation / 证据解释

主要贡献是对来源的简要概述，并非原文引用。阅读边界除明确标记 author-reported 外，为编者提出的对照或验证问题，并非论文自述缺陷。候选科学问题不代表确认的文献空白；近邻工作可能已经部分或完全解决。

Contributions are concise paraphrases rather than quotations. Boundaries are editorial reading prompts unless explicitly marked author-reported. Hypotheses are not confirmed literature gaps; prior work may partly or fully address them.

关键区分 / Key distinctions: physical sensing scale vs digital resampling; object identity vs part grounding vs reachability vs physical feasibility; kinematic vs dynamics-aware rollout; parameter-efficient adaptation vs inference cost; tactile sensing vs force estimation vs closed-loop force control.

## 6. Maintenance / 更新

修改 data.json 后运行 `python3 validate.py --export`，校验 ID 与内部引用并重新生成证据 CSV 和 Markdown。新增路线、主题或问题时检查默认布局容量，必要时调整 app.js。正式引用前核对原始论文及最新状态，不发布未公开实验、基金申请书或个人信息。

Update data.json, run validation/export, check graph layout when adding groups or topics, and verify each source before formal citation. Keep unpublished results and private plans out of this public repository.
