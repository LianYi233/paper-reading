# 检索与证据判读 · Search and interpretation of evidence

**文献检索截至 2026 年 12 月 7 日。图谱结构于 12 月 8 日更新。** 总问题是低空作业机器人的机臂协同抓取。图谱用三个分支组织研究证据，分别对应接近中的操作部位定位、抓取前的作业位姿选择，以及物体离开支撑时的机臂协同与稳定提离。文献覆盖范围由各条记录的来源、装置与实际评价指标界定。

**The literature search closed on 7 December 2026. The graph structure was revised on 8 December.** The central question concerns coordinated grasping by a multirotor and an articulated arm. Its three branches organize evidence on grasp-site localization on approach, working-pose selection before contact, and coordinated flight and grasp stabilization as support transfers to the arm. The source, embodiment and evaluation measures determine the scope of each paper record.

[打开交互图谱 / Explore the atlas](https://lianyi233.github.io/paper-reading/) · [本版说明 / Overview](README.md) · [三问与对照实验 / Questions and experiments](questions.md) · [文献索引 / Paper index](papers.md) · [结构化证据 / Evidence CSV](evidence.csv)

## 检索与纳入 · Search and selection

本表列出用于按新版三问查找文献的中英文术语。图谱收录文献时核对原文引用、后续版本和作者项目页。每条记录须有可核验的题名与来源，并能指向具体观测、决策、实验条件或评价指标。期刊和会议优先使用正式版本；仅有预印本的条目标记其发表阶段，同一研究的多种版本合并为一条。 / The table gives terms for finding papers under the revised questions. Records were checked against primary citations, later versions and author project pages. Each record links an identifiable primary source to a specific observation, decision, experimental condition or measure. Archival journal or conference versions take precedence where available. Preprints are identified by publication stage. Multiple versions of one study share a record.

| 科学问题 · Question | 中文检索词 | English search terms |
|---|---|---|
| Q1 飞行接近中操作部位的逐级定位 / Part localization during approach | 单木树冠、冠层取样、目标与部位关联、尺度变化、多视角定位、遮挡重观测、末端视觉伺服 | individual crown, canopy sampling, object-to-part association, scale change, multiview localization, occlusion, visual servoing |
| Q2 面向抓取的接近方向与作业位姿选择 / Choosing an approach direction and working pose for grasping | 抓取方向、抓前位姿、夹爪进退路径、机体停位、旋翼和手臂与障碍物的距离、关节活动范围 | pregrasp pose, approach direction, finger closure, withdrawal path, base placement, obstacle distance, swept volume |
| Q3 载荷变化下的机臂协同与稳定提离 / Base–arm coordination for stable lifting under changing loads | 载荷转移、偏心载荷、带载提离、机臂耦合、姿态恢复、抓取保持、夹持滑移 | load transfer, off-center payload, lift-off, coupled base–arm dynamics, attitude recovery, grasp retention, object slip |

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
2. **Q2 检验接触前选的位置和方向能否留出抓取空间。** 固定目标、夹具和规定的取出方向，比较仅检查夹爪能否碰到目标的选姿方法，以及同时检查进入路径、双指闭合和撤出路径的选姿方法。允许的目标定位误差由第一问提供。记录预测能通过却发生干涉的比例、旋翼或连杆到最近枝条的距离，并核对夹爪是否留有闭合空间。可用已知轻载验证给定路径，另行标注碰撞和滑落的发生时刻。 / **Q2 tests whether a precontact pose and approach leave enough room for grasping.** Fix the target, gripper and withdrawal direction. Compare a tool-reachability check with checks on entry, finger closure and withdrawal while allowing for Q1 localization uncertainty. Record false predictions of a clear path, rotor or link distance to the closest branch, and space for finger closure. A known light object can validate the path. Distinguish the times of collision and slip. [Zhang et al.](https://doi.org/10.1109/TMECH.2025.3550562) · [AeroGrab](https://aerograb.github.io/)
3. **Q3 检验物体重量转移到机臂时，飞行和夹持能否同时保持稳定。** 从同一作业位姿和夹持状态开始，固定物体外形、夹持部位、接触材料和提离目标，设置两组独立对照：重心相同而质量不同、质量相同而重心位置不同。先用可解除支撑的物体，使支撑撤去的时刻可重复，减少枝梗拉脱力的干扰。在相同初始控制器和推力限制下，对照固定补偿、仅飞控补偿、飞控与手臂共同补偿。同步记录承重前后机身高度和倾角、物体相对夹爪的位移，以及提至指定高度并保持既定时间的成功率。预先设定允许偏差和保持时长，并区分夹持未建立与提离中滑落。 / **Q3 tests whether the aircraft can stay stable and retain its grasp as the arm takes the weight.** Match the starting pose, grip, object shape, contact materials and lift goal. Vary mass at a fixed center of mass, then vary center-of-mass position at a fixed mass. Start with an object on a releasable support so that the transfer time is reproducible and stem-detachment forces do not confound the comparison. Under the same nominal controllers and thrust limits, compare fixed compensation, flight-only compensation and coordinated flight–arm compensation. Synchronize aircraft height and attitude, object motion relative to the fingers, and success in reaching and maintaining a specified lift height. Set error bounds and hold duration before testing. Distinguish an unestablished grasp from loss during lift. [Yadav et al.](https://doi.org/10.1109/TMECH.2024.3457806) · [FlyAware](https://doi.org/10.1109/LRA.2026.3662562) · [Baraban et al.](https://doi.org/10.23919/ACC45564.2020.9147517)

这些对照与指标是图谱提出的实验设计。论文条目中的实测结果保留原论文的比较条件、单位及场景。第一问给出夹持部位和定位误差，第二问据此选出接近方向、机身停位及手臂姿态，第三问以该构型且夹持已经建立为初始条件，研究载荷转移到机臂时的响应。 / These are proposed experiments. Reported findings retain their original conditions, units and settings. Q1 supplies the grasp site and its localization uncertainty. Q2 selects the approach, base pose and arm posture. Q3 starts from that configuration with an established grasp and follows the response to load transfer.

## 数据与版本 · Data and versions

`type` 标明发表阶段，`scope` 标记直接空中操作、邻域证据或可迁移方法。`boundaryKind` 区分作者明确报告的限制与编辑从装置、观测或评价范围作出的判断。`checked` 记录核对日期。12 月 7 日收录的四条新增记录为 HUGE-Bench、AIR-VLA+、AeroManip-VLA 和 Weixiang Guo 等的跨点空中操作研究。 / The fields `type`, `scope`, `boundaryKind` and `checked` identify publication category, relevance, attribution of the stated limit and verification date. The 7 December literature update added HUGE-Bench, AIR-VLA+, AeroManip-VLA and the scene-scale aerial manipulation study by Weixiang Guo and colleagues. [主数据 / Primary data](data.json) · [12 月 7 日文献快照 / 7 December edition](https://github.com/LianYi233/paper-reading/tree/7af236b712f6a401b9fc7b9b04e924230099811d)

修改记录时，核对原始出处、实验装置、结果与边界，并使中英文保留相同的实验条件与单位。修改主数据后，在仓库根目录重建导出并校验。 / When revising a record, check the primary source, apparatus, findings and limits. Preserve the same conditions and units in both languages. Rebuild and validate the exports from the repository root.

```bash
python3 validate.py --export
python3 validate.py
```
