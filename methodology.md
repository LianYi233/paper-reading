# 飞行机械臂 VLA 图谱维护 / UAM VLA atlas curation

**Updated / 更新：2026-12-02**

聚焦无人机搭载机械臂的空中精细操作，保留直接空中操作文献及与候选机制紧密相关的迁移对照，排除独立遥感表征、地理定位、纯导航与泛化机器人综述。五个问题为独立备选，不应合并成一个项目。文献沿用上一轮索引，部分重点论文于12月2日复核，并补入 H-VLA。主题边非引用/因果；阅读边界默认是编者提示。

Focused on fine manipulation by UAV-mounted arms. Retains direct aerial work and tightly related transfer comparators, excluding standalone remote sensing, geolocalization, pure navigation and broad robotics reviews. Five questions are alternative project scopes, not one combined project. Retains the prior curated sources, rechecks selected key papers on Dec 2, and adds H-VLA. Edges are thematic, not citations or causality; boundaries are editorial unless marked otherwise.

## Selection / 筛选规则

- 直接研究：飞行机械臂、空中抓取/采摘、物理接触、空中VLA及物理仿真基准。 / Direct work: aerial manipulators, grasping/harvesting, contact, aerial VLA and physics-based benchmarks.
- 迁移对照：只纳入与机载—末端视觉、操作部位、语言子任务、动作块、力反馈有关的具身操作方法。 / Transfer comparators: grounded manipulation methods directly relevant to base/wrist views, parts, subgoals, chunks or force feedback.
- 邻域对照：只保留直接关系到候选问题的视点—可达性联合优化近邻，明确非空中VLA。 / Adjacent comparator: one view–reachability optimization reference, explicitly not aerial VLA.
- 不纳入独立遥感编码器、卫星地理定位、常规导航基准、广义农业综述。 / Exclude standalone EO encoders, satellite localization, navigation-only benchmarks and broad agricultural reviews.

## Scope / 科学问题边界

五个候选各自为一个独立机制问题，而非待合并的五项内容。固定任务、平台与已有底层控制器，优先比较可辨识的输入和行为变量。只报告真实证据；未验证的现象均标为假设。 / Each alternative targets a standalone mechanism, not a work package. Fix task, platform and available low-level controller when possible. Use measured evidence and explicitly label hypotheses.

## Evidence / 证据

上一版公开文献的选择性重编；2026-12-02复核 AM-Bench、AIR-VLA、AirVLA、Flying Hand、ActiveVLA、Hi Robot、AT-VLA、FlyAware、接触控制、全身规划和视点—可达性近邻等，新增 H-VLA。未重新逐篇全文审查。题名、来源、状态以原文最新版本为准。 / Selectively recurate the previous index; recheck key aerial/VLA studies and add H-VLA. No exhaustive full-text re-review. Verify latest sources before formal citation.

数据 `scope` 为 aerial / transfer / adjacent；`boundaryKind` 标记作者报告或编辑阅读边界；`checked` 是该条目最后核对日期。连线是主题关联而非引用或因果关系。 / Scope identifies direct aerial, transfer or adjacent work; boundaries distinguish author-reported vs editorial prompts; checked is the last verification date. Edges are thematic.

`questions` 含候选题目 titleZh/En、假设 descZh/En、诊断 testZh/En、范围 scopeZh/En 和文献 ID。 / Questions include titles, hypotheses, tests, scope and related paper IDs.

修改主数据后运行 `python3 validate.py --export`。保留双语字段、正确主题引用和恰好五个候选问题；不要在公开仓库中加入未发表实验数据或完整基金方案。 / Validate and export after changes; retain bilingual fields, valid references and exactly five alternatives. Keep unpublished results and private proposals out of the public repository.
