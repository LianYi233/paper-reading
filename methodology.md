# 检索与证据判读 · Search and interpretation of evidence

**检索截止日为 2026-12-07。** 本图谱按三个连续的决定选择公开文献：如何在接近时确认操作部位，如何为具体抓取动作选择作业位姿，以及如何在执行中协调机体、机械臂并纠正偏差。同一问题可以有多种技术路线，收录数量仅描述本图谱的选择范围。

**Search cutoff, 7 December 2026.** This selective atlas follows three decisions during aerial manipulation. Which part should the tool act on? Where can the base and arm execute the intended grasp? How can the system coordinate and correct their motion as the task unfolds? The record counts describe the coverage of this collection.

[本版说明 / Overview](README.md) · [三问与对照实验 / Questions and comparisons](questions.md) · [文献索引 / Paper index](papers.md) · [结构化证据 / Evidence CSV](evidence.csv)

## 检索与纳入 · Search and selection

中英文检索从下列术语族出发，参照原文引用、后续版本和作者项目页补查。每条记录须有可核验的题名与来源，并能指向具体观测、决策、实验条件或评价指标。期刊和会议优先使用正式版本；仅有预印本的条目标记其发表阶段，同一研究的多种版本合并为一条。 / Searches used the Chinese and English terms below, then followed citations, later versions and author project pages. Each record links an identifiable primary source to a specific observation, decision, experimental condition or measure. Archival journal or conference versions take precedence where available. Preprints are identified by publication stage. Multiple versions of one study share a record.

| 科学问题 · Question | 中文检索词 | English search terms |
|---|---|---|
| Q1 飞行接近中操作部位的逐级定位 / Part localization during approach | 单木树冠、冠层取样、目标与部位关联、尺度变化、多视角定位、遮挡重观测、末端视觉伺服 | individual crown, canopy sampling, object-to-part association, scale change, multiview localization, occlusion, visual servoing |
| Q2 抓取动作约束下的作业位姿选择 / Working poses for the grasp action | 抓取方向、预抓取位姿、进退路径、移动基座、机臂构型、关节限位、扫掠净空 | grasp direction, pregrasp pose, approach and retreat, floating base, whole-body configuration, joint limits, swept-volume clearance |
| Q3 连续操作中的机臂协同与在线纠偏 / Coordination and correction during execution | 全身控制、机臂分工、阶段切换、执行进度、视觉或接触反馈、带载跟踪、失败恢复 | whole-body control, base–arm coordination, phase transition, measured progress, visual or contact feedback, payload tracking, recovery |

## 证据适用到哪一步 · Reading the experimental evidence

| 实验对象 · Setting | 核对的条件与可回答的问题 · What to establish |
|---|---|
| 遥感与野外取样 / Remote sensing and field sampling | 记录空间单位为树冠、物体或具体部位，如何与样本配准，谁操作工具。树冠尺度配准支持选树；枝段级定位需要同一枝段的参照位置和身份记录。 / Record the spatial unit, image-to-sample registration and who operates the tool. Crown registration supports tree selection. Branch-level localization requires a reference position and identity for the particular segment. |
| 飞行数字孪生 / Flight in digital twins | 区分场景实采、训练轨迹来源与策略测试地点。HUGE-Bench 另采集 500 条真实建筑巡检轨迹作训练对照，两组策略都在数字孪生内测试。 / Distinguish scene capture, training trajectories and the test environment. HUGE-Bench also collected 500 real building-inspection trajectories for a training comparison. Both conditions were evaluated in simulation. [Guo et al., Appendix B](https://arxiv.org/html/2603.19822v4) |
| 空中操作仿真 / Simulated aerial manipulation | 记录机体和主动臂关节数、策略输出、控制器观测，以及目标位置或阶段标签是否由仿真器给定。AIR-VLA 分开评价计划与动作。AeroManip-VLA 同时建模固定夹爪和三关节臂加夹爪。 / Record the base and arm actuation, policy output, controller inputs and any simulator-supplied targets or phase labels. AIR-VLA evaluates plans and actions separately. AeroManip-VLA models both a fixed gripper and a three-joint arm with a gripper. [AIR-VLA, Appendices B–C](https://arxiv.org/html/2601.21602v2) · [AeroManip-VLA](https://arxiv.org/abs/2609.36915) |
| 机体固定工具或夹爪实飞 / Flight with a body-mounted tool or gripper | 记录工具相对机体能怎样运动，分别由机体、夹爪及底层控制器完成哪些动作。Tucker 等的飞行末端输出三维平移、偏航增量及夹爪命令。 / Check which tool motions are independently actuated and how each command is realized. Tucker and colleagues command relative translation, yaw and gripper motion on a physical quadrotor. [Tucker et al., III-B](https://arxiv.org/html/2603.25038v1) |
| 带主动关节臂的实飞 / Flight with an actuated arm | 记录哪些关节活动、外部动捕与机载观测各承担什么、任务起止条件、分母及人工干预。Weixiang Guo 等的 21/50 是五类跨点仿真任务合计，2/5 是真机取瓶浇花试验；各自保留原分母。 / Check the active joints, onboard and external sensing, start and completion conditions, trial counts and interventions. Weixiang Guo and colleagues report 21/50 across five simulated multisite task types and 2/5 for physical bottle-to-plant watering. Keep each result with its denominator. [Weixiang Guo et al.](https://arxiv.org/abs/2609.39670) |

## 从论文结果到可检验的问题 · From findings to testable questions

1. **Q1 的评价单位是操作部位。** 候选物体识别、同一部位跨视角关联和近距三维定位可分别记录；按接近距离和遮挡程度统计误关联、定位误差、重新找到正确部位所需时间。若部位会摆动，还应记录采样时刻和参照坐标系。Gravel 与 Charron 的研究可用于核对树冠与实际样本间的对应关系。 / **Q1 uses the interaction part as the unit of evaluation.** Score object selection, cross-view part association and near-field 3D localization separately. Report identity errors, position error and time to reacquire the correct part by distance and occlusion. Timestamp moving targets and specify the reference frame. Crown-sampling studies illustrate how the image and physical sample are paired. [Gravel et al.](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al.](https://doi.org/10.1139/juvs-2020-0005)
2. **Q2 要检验候选位姿是否允许完整抓取。** 在相同目标、夹具和动作规则下，对照仅检查终点可达与同时检查接近方向、闭合空间和撤出路径的选择方法。分别记录误判可行、最小全机净空以及实际完成抓取和撤出的比例。若只测试静态构型，就保留这一条件。 / **Q2 tests whether a candidate pose admits the entire grasp.** For the same target, tool and grasp sequence, compare endpoint reachability with checks on approach direction, finger closure and withdrawal. Record false feasible decisions, minimum whole-body clearance and completed grasp-and-retreat trials. Identify experiments that test only a static configuration. [Zhang et al.](https://doi.org/10.1109/TMECH.2025.3550562)
3. **Q3 要确定偏差何时出现、动作如何修正、后续阶段是否完成。** 同一初始条件下对照预定序列、局部机臂纠偏及允许重新观测或换位的策略。用独立信号标记对准、接触、抓稳、提离或释放事件，分别记录误差、反应时延、恢复及整项任务结果。参数估计的上升时间、全程高度 RMS 误差、整项成功率都有各自的观测对象和时间范围。 / **Q3 tests when an error appears, how the system responds and whether it can continue.** From matched initial conditions, compare a fixed sequence, local correction, and a policy that can reobserve or reposition. Mark alignment, contact, secure grasp, lift and release with independent evidence where available. Record error, response time, recovery and mission completion. Parameter-estimate rise time, whole-run altitude RMS error and task success each describe a different observation and time window. [Baraban et al.](https://doi.org/10.23919/ACC45564.2020.9147517) · [Yadav et al.](https://doi.org/10.1109/TMECH.2024.3457806)

这些对照与指标是图谱提出的实验设计。论文条目中的实测数字保留原论文的比较条件、单位及场景。主题连线表达编辑归纳的研究联系，科学问题间的箭头表达相邻决策所用的信息，例如部位定位、作业位姿与执行反馈。 / The comparisons above are proposed diagnostic tests. Quantitative findings in paper records retain their original conditions, units and settings. Topic edges express editorial associations. Arrows between research questions show the information used by the next decision, such as the localized part, working pose or execution feedback.

## 数据与版本 · Data and versions

`type` 标明发表阶段，`scope` 标记直接空中操作、邻域证据或可迁移方法。`boundaryKind` 区分作者明确报告的限制与编辑从装置、观测或评价范围作出的判断。`checked` 记录核对日期。四条新增记录为 HUGE-Bench、AIR-VLA+、AeroManip-VLA 和 Weixiang Guo 等的跨点空中操作研究。 / The fields `type`, `scope`, `boundaryKind` and `checked` identify publication category, relevance, attribution of the stated limit and verification date. This revision adds HUGE-Bench, AIR-VLA+, AeroManip-VLA and the scene-scale aerial manipulation study by Weixiang Guo and colleagues. [主数据 / Primary data](data.json) · [上一版固定快照 / Previous edition](https://github.com/LianYi233/paper-reading/tree/b1331f46b397d6a45b7de7e003d7e7e0bbf9a3af)

修改记录时，核对原始出处、实验装置、结果与边界，并使中英文保留相同的实验条件与单位。修改主数据后，在仓库根目录重建导出并校验。 / When revising a record, check the primary source, apparatus, findings and limits. Preserve the same conditions and units in both languages. Rebuild and validate the exports from the repository root.

```bash
python3 validate.py --export
python3 validate.py
```
