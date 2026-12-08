# 检索方法与证据范围 · Literature search and evidence scope

**研究对象是低空作业机械臂，即搭载多关节机械臂与夹爪的无人机。** 核心问题是机体与机械臂如何协同完成指定抓取。两个并列分支分别考察飞行基座下机械臂抓取技能的泛化、面向抓取的无人机跨视角视觉理解。前者研究机器人能否在新的作业条件下完成动作，后者研究飞行获得的观测能否为动作提供正确的目标和抓点。二者在同一次抓取中接受联合检验。

**The platform is a UAV carrying an articulated arm and a gripper.** The overarching question is how the aircraft and arm cooperate on an instructed grasp. The two branches examine generalization of grasping skills on a flying base and cross-view visual understanding for grasping. The first concerns execution under new conditions. The second concerns whether observations gathered in flight supply the correct target and grasp site. Their interaction is tested on the same task.

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/) · [总问题与两个分支 / Questions and experiments](questions.md) · [双语论文索引 / Bilingual paper index](papers.md) · [证据表 / Evidence CSV](evidence.csv)

## 收录与核对 · Selection and verification

截至 **2026 年 12 月 8 日**，本轮围绕两个分支与核心问题补入 22 篇 2024—2026 年的研究。图谱现有 69 条独立记录，其中 58 条的目录年份在该窗口内（2024 年 7 条、2025 年 18 条、2026 年 33 条），另有 11 篇较早研究用于追溯相关方法。全部记录中有 28 篇期刊论文、30 篇会议论文和 11 篇预印本。这些数量描述本图谱按科学问题检索、筛选得到的样本。

The update of **8 December 2026** adds 22 studies from 2024–2026. The atlas contains 69 distinct records, of which 58 fall within this window by indexed year (7 in 2024, 18 in 2025, 33 in 2026). Eleven earlier papers provide methodological context. Across the collection there are 28 journal articles, 30 conference papers and 11 preprints. These counts describe a question-driven selection.

| 阅读方向 · Focus | 查找的技术与实验条件 · Concepts and evaluation conditions |
|---|---|
| 核心：机臂协同 / Base–arm coordination | 飞行与伸臂联合规划、浮动基座、可见性、末端跟踪、负载转移；whole-body aerial manipulation, floating base, arm–base coupling, visual servoing, grasp and lift |
| 分支一：机械臂泛化 / Arm-policy generalization | 未见物体与机位、跨平台适配、示范规模、域随机化、摄像机扰动；object-held-out evaluation, visuomotor policies, embodiment transfer, parameter-efficient adaptation, camera and initial-state perturbations |
| 分支二：无人机视觉理解 / UAV visual understanding | 语言指定目标、多视角身份关联、主动观察、枝叶遮挡、抓取点三维定位；aerial referring expressions, active viewpoint selection, tracking under occlusion, branch depth, grasp-site localization |

按研究题名、关键词、作者项目页及文献引用交叉查找，核对原文任务、机器人构型、感知输入及其评价终点。优先链接正式期刊或会议记录，预印本保留其状态。同一研究的预印本与正式版本合并。目录采用所引出版记录的年份，会议届次与论文集出版年可以不同。例如 OpenVLA 参加 CoRL 2024，PMLR 论文集于 2025 年出版。每条记录的 `checked` 表示该条目的核对日期。

Searches followed titles, keywords, project pages and citations, checking the task, embodiment, observations and evaluation endpoint in the original source. An archival publication takes precedence when available. A preprint and its later archival version share one record. The index uses the cited publication year. A conference edition may differ from its proceedings year. For example, OpenVLA appeared at CoRL 2024 and in the 2025 PMLR proceedings. Each record has its own verification date.

## 本轮补入的 22 篇原始研究 · The 22 additions

以下按实验贡献列出主要归属。一篇论文支持多个问题时，具体关联记在图谱节点和论文卡片中。 / Each paper is listed once below by its main contribution. Links to additional questions and topics appear in the graph and paper records.

| 归属与用途 · Primary use | 论文原文 · Primary publications |
|---|---|
| 核心 · 同一载荷下的伸臂、支撑与机身响应 / Arm extension, support and base response | [AEROM (2024)](https://doi.org/10.1007/s10846-024-02090-7) · [AirCrab (2024)](https://doi.org/10.1109/IROS58592.2024.10802472) · [Laterally extendable scissor arm (2025)](https://doi.org/10.1007/s12555-024-0483-2) |
| 核心 · 视觉、接触与全身控制的结合 / Coordinating observation, contact and whole-body motion | [Push-and-slide inspection (2025)](https://doi.org/10.1016/j.robot.2024.104912) · [Robust image-based control (2026)](https://doi.org/10.1016/j.isatra.2026.04.009) · [Whole-body grasping from partial views (2026)](https://arxiv.org/abs/2610.00404) |
| 分支一 · 操作示范的场景覆盖 / Scene diversity in manipulation data | [DROID (2024)](https://www.roboticsproceedings.org/rss20/p120.html) · [AgiBot World Colosseo (2025)](https://doi.org/10.1109/IROS60139.2025.11247088) |
| 分支一 · 跨物体、环境和设备的策略适配 / Adapting policies across objects, sites and platforms | [Octo (2024)](https://www.roboticsproceedings.org/rss20/p090.html) · [OpenVLA (2025)](https://proceedings.mlr.press/v270/kim25c.html) · [π0.5 (2025)](https://proceedings.mlr.press/v305/black25a.html) |
| 分支一 · 可控变化及空中平台的实测 / Controlled variation and aerial hardware transfer | [LIBERO-Plus (2026)](https://openaccess.thecvf.com/content/CVPR2026/html/Fei_LIBERO-Plus_A_Progressive_Robustness_Benchmark_for_Visual-Language-Action_Models_CVPR_2026_paper.html) · [RoboTwin 2.0 (2026)](https://proceedings.mlr.press/v306/chen26j.html) · [UMI-on-Air (2026)](https://umi-on-air.github.io/) |
| 分支二 · 跨视角实例辨认与主动搜索 / Referring to, tracking and searching for a target | [CityNav (2025)](https://doi.org/10.1109/ICCV51701.2025.00559) · [MoRe-UAV (2026)](https://doi.org/10.1145/3767308.3838660) · [UAV-Need-Help (2025)](https://proceedings.iclr.cc/paper_files/paper/2025/hash/15ce8e7afe5ee95bad56e3b9be28d3d1-Abstract-Conference.html) · [SearchWorld (2026)](https://arxiv.org/abs/2610.09335) |
| 分支二 · 遮挡几何与可执行的接近观测 / Geometry under occlusion and observations for interaction | [Occluded branch depth (2024)](https://doi.org/10.1109/LRA.2024.3355632) · [Reliable Aerial Manipulation (2025)](https://doi.org/10.1109/ICRA55743.2025.11128682) · [Contact on a vertical pipe (2025)](https://doi.org/10.1109/ICUAS65942.2025.11007825) · [CAPTURER (2026)](https://arxiv.org/abs/2610.39119) |

## 科学问题怎样验证 · Experiments and attribution

**机臂协同。** 先让夹爪依次对准两个固定标记，期间外加载荷保持不变。改变飞机起始位置或伸臂方向，记录夹爪相对标记的位置误差与机身姿态。再用同一套抓取任务交叉比较两种观察方式（固定视角、由任务选择视角）和两种执行方式（飞到位后伸臂、飞行与伸臂协同跟踪）。统一目标、飞控、动作约束与时间预算，分别报告目标选对率、末端误差与整次抓取成功率。载荷变化作为扩展：从同一已建立的抓持开始，改变质量或重心，再测倾角、下沉与物体滑移。

**Coordination.** First align the gripper with two fixed markers in succession while holding external load constant. Vary the initial aircraft pose or direction of arm extension and measure target-relative tool error and aircraft attitude. On a shared grasping task, cross two observation schemes (fixed or task-selected view) with two control schemes (reach after settling or coordinated tracking). Match goals, flight controller, action limits and time budget. Report identity accuracy, tool error and full-task success separately. A secondary test begins from the same established grasp and varies payload mass or center of mass, measuring tilt, height loss and object slip.

**分支一。** 用仿真真值或独立标注给各策略相同质量的目标与抓点信息，检验执行的泛化。按独立物体和初始机位划分训练与测试，分别报告新物体、未见机位及二者同时变化的结果。区分直接迁移和给定示范量后的适配，比较学习策略时记录训练数据和更新预算。地面机械臂公开基准可提供留出规则和对照策略；飞行基座实验另外报告机身运动、可达方向及其与执行误差的关系。

**Arm generalization.** Give each policy target and grasp-site observations of matched quality from simulator truth or independent labels. Hold out entire objects and initial base poses. Report novel-object, novel-pose and joint-shift outcomes separately. Distinguish direct transfer from adaptation with a stated number of demonstrations and match training budgets. Ground-arm benchmarks can supply reference policies and split designs. Flying-base trials additionally relate execution error to base motion and available reach.

**分支二。** 保持抓取控制器和观测预算相同，对比仅近景、固定远近景组合和按机械臂需要主动选视角。交叉改变相似果实数量、遮挡与观察方向。远景评价是否指定了正确目标，近景只在认对目标的回合测抓点误差，同时保留所有回合的抓取成功率。用同一控制器和真值抓点复测，区分视觉误认与目标正确时的动作失败。

**UAV visual understanding.** Keep the grasp controller and observation budget fixed. Compare close views alone, a fixed overhead/close-view pair, and active views selected for arm access and visibility. Vary distractor density, occlusion and view direction. Score target identity and report conditional grasp-site error on correct-instance trials, alongside full-task success over all trials. Rerun the same controller using reference grasp sites to distinguish mistaken identity from execution failure on the correct object.

## 证据的实验范围 · What each setting establishes

| 证据类型 · Setting | 应记录的边界 · Measurement to retain |
|---|---|
| 航拍视频或三维城市仿真 / Aerial video or reconstructed city | 离线逐帧指代定位衡量能否持续认准实例。城市导航记录终点容差，例如 CityNav 采用 20 米半径。夹持部位需要近距三维标注。 / Recorded videos test instance grounding. Keep the terminal tolerance in city navigation (20 m in CityNav). Grasp-site evaluation requires close-range 3D labels. |
| 地面臂与手持示范 / Ground arms and hand-held demonstrations | 写明本体、训练域、动作接口和目标平台适配量。地面成功率支持操作策略的迁移方法。飞行中的抓取与跟踪需另有空中记录。 / Record embodiment, training domain, control interface and target-platform data. Aerial tracking and grasping need trials on a flying base. |
| 空中操作仿真 / Simulated aerial manipulation | 记录物理引擎、接触模型、主动关节、相机及是否提供真值或辅助连接。虚拟锁定的提离和接触物理下的提离分别统计。 / Record contact model, actuated joints, cameras, privileged state and any grasp attachment. Report virtual attachment separately from unconstrained physical contact. |
| 机腹夹爪、固定工具与主动臂实飞 / Mounted grippers, fixed tools and articulated-arm flight | 记录相机或附加测距、人工监督、外部动捕，以及机体和手臂各自能动的自由度。接触竖直管道、用机腹夹爪抓物、多关节臂抓取分别保留其任务终点。 / Identify sensing, human supervision, external tracking and independent degrees of freedom. Retain the separate endpoints of pipe contact, gripper-only pickup and articulated-arm grasping. |
| 真机与数字孪生 / Hardware and digital twins | 记录示范来源与测试平台。Weixiang Guo 等报告的 21/50 是仿真跨点任务合计，2/5 是真机取瓶浇花，两者分开呈现。 / Identify the demonstration source and test platform. Guo et al. report 21/50 across simulated cross-site missions and 2/5 on physical cross-site watering trials. [原文 / Paper](https://arxiv.org/abs/2609.39670) |

数据中 `type` 和 `scope` 分别说明发表状态与证据类型，`boundaryKind` 区分作者说明的限制和编者依据实验条件作出的判断。图谱提出的对照试验尚待实施，文献卡片保留作者报告的条件与指标。修改 `data.json` 后可在仓库根目录重建文献索引并检查引用。 / The fields `type`, `scope` and `boundaryKind` record publication status, evidence scope and attribution of limitations. The paired experiments above are proposed tests. Paper cards describe the original observations and outcomes. Rebuild the exports and check links after changing the source data.

```bash
python3 validate.py --export
python3 validate.py
```
