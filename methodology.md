# 检索方法与证据范围 · Literature search and evidence scope

**研究对象是低空作业机械臂，即搭载多关节机械臂与夹爪的无人机。** 核心问题是机体与机械臂如何协同完成指定抓取。两个并列分支分别考察飞行基座下机械臂抓取技能的泛化、面向抓取的无人机跨视角视觉理解。前者研究机器人能否在新的作业条件下完成动作，后者研究飞行获得的观测能否为动作提供正确的目标和抓点。二者在同一次抓取中接受联合检验。

**The platform is a UAV carrying an articulated arm and a gripper.** The overarching question is how the aircraft and arm cooperate on an instructed grasp. The two branches examine generalization of grasping skills on a flying base and cross-view visual understanding for grasping. The first concerns execution under new conditions. The second concerns whether observations gathered in flight supply the correct target and grasp site. Their interaction is tested on the same task.

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/) · [总问题与两个分支 / Questions and experiments](questions.md) · [双语论文索引 / Bilingual paper index](papers.md) · [证据表 / Evidence CSV](evidence.csv)

## 收录与核对 · Selection and verification

截至 **2026 年 12 月 30 日**，科学问题图谱共收录 93 篇，按所引版本分为期刊 32 篇、会议 33 篇和预印本 28 篇。按目录年份统计，2024 年 7 篇、2025 年 20 篇、2026 年 55 篇，另有 11 篇较早工作。图谱按科学问题选材，数量仅描述收录样本。

As of **30 December 2026**, the research questions atlas includes 93 records, comprising 32 journal articles, 33 conference papers and 28 preprints by cited version. Indexed years include 7 records from 2024, 20 from 2025, 55 from 2026 and 11 earlier studies. These counts describe a question-driven selection.

| 阅读方向 · Focus | 查找的技术与实验条件 · Concepts and evaluation conditions |
|---|---|
| 核心：机臂协同 / Base–arm coordination | 飞行与伸臂联合规划、浮动基座、可见性、末端跟踪、负载转移；whole-body aerial manipulation, floating base, arm–base coupling, visual servoing, grasp and lift |
| 分支一：机械臂泛化 / Arm-policy generalization | 未见物体与机位、跨平台适配、示范规模、域随机化、摄像机扰动；object-held-out evaluation, visuomotor policies, embodiment transfer, parameter-efficient adaptation, camera and initial-state perturbations |
| 分支二：无人机视觉理解 / UAV visual understanding | 语言指定目标、多视角身份关联、主动观察、枝叶遮挡、抓取点三维定位；aerial referring expressions, active viewpoint selection, tracking under occlusion, branch depth, grasp-site localization |

按研究题名、关键词、作者项目页及文献引用交叉查找，核对原文任务、机器人构型、感知输入及其评价终点。优先链接正式期刊或会议记录，预印本保留其状态。同一研究的预印本与正式版本合并。目录采用所引出版记录的年份，会议届次与论文集出版年可以不同。例如 OpenVLA 参加 CoRL 2024，PMLR 论文集于 2025 年出版。每条记录的 `checked` 表示该条目的核对日期。

Searches followed titles, keywords, project pages and citations, checking the task, embodiment, observations and evaluation endpoint in the original source. An archival publication takes precedence when available. A preprint and its later archival version share one record. The index uses the cited publication year. A conference edition may differ from its proceedings year. For example, OpenVLA appeared at CoRL 2024 and in the 2025 PMLR proceedings. Each record has its own verification date.

<a id="dec30"></a>

## 2026-12-30 语言、观测与纠错 · Language, observation and correction

[科学问题图谱新增 8 篇 / Eight additions to Research Questions](https://lianyi233.github.io/paper-reading/?new=1) · [诊断与恢复证据 / Diagnosis and recovery](https://lianyi233.github.io/paper-reading/methods/#s-recovery-evidence) · [分工对照 / Compare system roles](https://lianyi233.github.io/paper-reading/methods/#roles) · [跨视角理解 / Cross-view understanding](questions.md#question-q2)

按原文区分语言何时参与决策、什么信号触发重新观察、哪些动作由控制器完成。执行中更新位置、抓取前修正目标和掉物后恢复有不同的评价终点。地面试验只提供方法与对照设计的参考。

For each study, we checked when language informs a decision, what triggers a new view and which actions the controller executes. Updating a pose, correcting target identity before contact and recovering after a drop have distinct endpoints. Ground studies inform methods and comparison designs.

以 rotor downwash、depth drift、failure recovery 和 unseen skill combinations 补查执行偏差的来源及泛化条件。仅收录与抓点几何或技能泛化直接相关的对照。按任务试次统计的成功率和以失败事件为分母的恢复率分别记录。

The follow-up search covered rotor downwash, depth drift, failure recovery and unseen skill combinations. Comparisons here address grasp geometry or skill generalization. Overall task success and recovery conditional on a recorded failure have different denominators.

| 科学问题图谱新收录 / Addition | 核验位置 / Evidence | 适用范围 / Scope |
| --- | --- | --- |
| [AERMANI-VLM](papers.md#paper-aermanivlm26) | [§II-D](https://arxiv.org/html/2511.01472v2#S2.SS4) | 视觉语言模型选择预设技能，抓取程序反复定位并对准。 / A VLM selects skills. A grasp routine re-localizes and aligns. |
| [ReKep](papers.md#paper-rekep) | [附录 / Appendix A.5](https://arxiv.org/html/2409.01652v1#A1.SS5) | 从关键点构造操作约束，要求所需关键点首帧可见。 / Constraints rely on keypoints visible in the first frame. |
| [AP-VLM](papers.md#paper-apvlm) | [§III](https://arxiv.org/html/2409.17641v2#S3) | 用机械臂换视角回答问题。 / An arm changes view to answer a visual question. |
| [ATAP](papers.md#paper-atap26) | [表 III / Table III](https://arxiv.org/html/2609.23504v1#S5.T3) | 普通抓取率与抓对功能部位的比例分别统计。 / Object grasp and functional-site grasp are scored separately. |
| [CLARiM](papers.md#paper-clarim26) | [表 II / Table II](https://arxiv.org/html/2612.42007v1#S4.T2) | 抓取前核验空间关系，失败后修正候选。 / A failed relation check revises candidates before grasping. |
| [空中拾取 / Aerial litter collection](papers.md#paper-litter26) | [图 4 / Figure 4](https://arxiv.org/html/2612.38032v1#S4.F4) | 实测散落物首次受下洗影响移动时的飞行高度。 / Flight height at first displacement of loose items. |
| [Bayesian-RUA](papers.md#paper-bayesianrua26) | [表 1 / Table 1](https://arxiv.org/html/2612.22791v1#S4.T1) | 地面仿真对深度偏差的校正与抓点复查。 / Depth correction and grasp verification in ground simulation. |
| [PLAMI](papers.md#paper-plami) | [表 12 / Table 12](https://arxiv.org/html/2612.19034v1#A2.T12) | 汇总未见组合的五行，单列技能组合泛化。 / Five unseen composite rows are pooled to examine skill composition. |

[AeroGrab](papers.md#paper-singh2026aerograb) 更新为 IROS 正式记录及 v2 实时感知消融。[牛油果采摘 / Avocado harvesting](papers.md#paper-avocado) 补记果园固定机体和人工操纵实飞的区别。两篇沿用已有条目。 / AeroGrab now cites the IROS record and v2 ablation on real-time updates. The avocado study distinguishes stationary orchard trials from manually piloted flight. Both retain their original records.

<a id="dec29"></a>

## 2026-12-29 机臂联合动作与技能调用 · Joint actions and skill invocation

[联合机臂动作学习 / Joint action learning](https://lianyi233.github.io/paper-reading/methods/#g-joint-policy) · [飞行与操作技能编排 / Skill sequencing](https://lianyi233.github.io/paper-reading/methods/#m-skill-call)

本轮核对近期空中操作论文及既有研究的接口对照。检索词包括 aerial manipulation、aerial grasping、whole-body policy、base and arm joint targets 和 VLA skill。先看同一策略是否同时给出机体动作和关节或夹爪指令，再看训练信号及部署时由谁调用策略。多关节臂与固定夹爪分开标明。收录日、首次发表日和修订日分别记录。

The review covered recent aerial manipulation papers and interface comparisons in earlier work. We checked whether a single policy commands flight and joints or a gripper together, what trains that policy and who invokes it at deployment. The records distinguish articulated arms from fixed grippers, and inclusion dates from publication and revision dates.

| 新收录 / Addition | 核验位置 / Evidence | 适用范围 / Scope |
| --- | --- | --- |
| [Dive2Sky](papers.md#paper-dive2sky26) · 12-26 | [技能与时限 / Skills and time limits, Table II](https://arxiv.org/html/2612.42826v1#S7.T2) | 智能体点选目标，机载技能完成操作。实时仿真成功率随时限变化。 / Agent-selected targets and onboard skills. Real-time simulation results depend on the deadline. |
| [CALM](papers.md#paper-calm26) · 10-13 → 10-29 | [每机动作 / Per-vehicle action, §IV-C](https://arxiv.org/html/2610.18425v2#S4.SS3) | 多机搬运仿真，每机策略联合控制飞行和七个臂关节。 / In simulated transport, each policy commands flight and seven arm joints together. |
| [Swooper](papers.md#paper-swooper26) · IEEE RA-L 11(2) | [实飞 / Flight trials, Table I](https://arxiv.org/html/2603.05935v1#S5.T1) | 飞行与机腹夹爪协调，实飞使用外部动捕。 / Flight and gripper timing with external motion capture. |

**既有证据更新 / Existing evidence revisited**

- [Jin 等，12-28 修订 / Jin et al., December 28 revision](papers.md#paper-wholebodyvla2026) · [§V-A](https://arxiv.org/html/2609.39670v2#S5.SS1) 给出语言模型编排和状态机调用局部 VLA 的过程。作者顺序与实验沿用 v2，保留原有文献 ID。 / The LLM plans and the state machine invokes a local VLA. The record keeps its original ID and follows v2 for author order and experiments.
- [Flying Hand 表 V / Table V](https://arxiv.org/html/2504.10334v1#S8.T5) 与 [AM-Bench 表 14 / Table 14](https://arxiv.org/html/2609.00641v1#A4.T14) 均实测直接机臂动作与末端目标接口。两篇沿用已有条目，补充仿真对照。 / Both studies tested direct base and arm commands against end-effector targets. The original records now include those simulated comparisons.

<a id="dec23"></a>

## 🟠 2026-12-23 新收录的 13 篇 · 13 additions

本轮优先查找 12 月新公开或修订的工作，并补入与机臂耦合、末端估计、接触和视觉对准直接相关的早期论文。补充检索词包括 aerial loco-manipulation、aerial grasping、cross-coupled dynamics、aerial continuum manipulation、aerial transportation、impedance learning 和 vision-language UAV grasping。核对 arXiv 版本记录、出版方页面、论文实验及公开摘要。日期按所引来源标示，v1 为首次提交，后续版本为修订。橙色标记采用图谱收录日。

当时有 9 篇进入方法图谱，另 4 篇为科学问题图谱提供综述、控制基线、视觉中断实验和动力学预测对照。下表链接到各文献卡片。对绳悬磁吸装置、软体臂和多关节机械臂，分别标明执行机构与实验条件。图中“方法对照”用于说明输入、输出或机制的区别，原文是否开展同条件比较以各论文卡片为准。

This round prioritizes December releases and revisions, with earlier work on coupling, tool estimation, contact and visual alignment. The search covered the terms above, arXiv version histories, publisher records, experimental reports and available abstracts. The 9 additions to the methods map belong to these same 13 records. The other 4 provide a review, control baselines, visual interruption experiments or dynamics prediction. Dates below reflect the cited sources. Highlighting tracks inclusion in this atlas. Method comparisons describe technical differences and may span separate studies.

| 研究与证据卡 / Study and evidence | 所引版本与日期 / Source and date | 收录位置 / Map |
| --- | --- | --- |
| [机臂交叉耦合动力学学习与变工况适配 · Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](papers.md#paper-coupled26) | [arXiv:2605.14805 · v1 05-14 → v3 12-16](<https://arxiv.org/abs/2605.14805>) | [两图 / Both](methods/README.md#p-coupled26) |
| [空中操作中的接触、介质耦合与作业准备能力 · Aerial Manipulation: Contact, Medium Coupling, and the Geometry of Readiness](papers.md#paper-readiness26) | [Annual Review of Control, Robotics, and Autonomous Systems 10 (in press) · 12-11](<https://doi.org/10.1146/annurev-control-041025-020524>) | 科学问题 / Questions |
| [四旋翼与两自由度机械臂的混合几何计算力矩控制实飞验证 · Experimental Validation of a Hybrid Geometric Computed Torque Controller for a Quadrotor with an Attached 2-DOF Robot Manipulator](papers.md#paper-px4torque26) | [arXiv:2612.18377 · 12-11](<https://arxiv.org/abs/2612.18377>) | 科学问题 / Questions |
| [软体臂空中抓取的高斯过程误差修正与全身规划 · Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](papers.md#paper-softgp26) | [arXiv:2612.15255 · 12-09](<https://arxiv.org/abs/2612.15255>) | [两图 / Both](methods/README.md#p-softgp26) |
| [CoMo-WM：基于动量守恒结构的浮动基座操作世界模型 · CoMo-WM: Conservation-Structured Hybrid World Models for Free-Floating Coupled Manipulation](papers.md#paper-comowm26) | [arXiv:2612.14830 · 12-09](<https://arxiv.org/abs/2612.14830>) | 科学问题 / Questions |
| [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 · Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](papers.md#paper-prompt2fly26) | [arXiv:2612.15907 · 12-09](<https://arxiv.org/abs/2612.15907>) | [两图 / Both](methods/README.md#p-prompt2fly26) |
| [目标短时离开视野时的视觉特征预测与空中接触控制 · Visual feature prediction based interaction control of aerial manipulator under transient visual disappearance](papers.md#paper-xiucontact26) | [ISA Transactions 179, 728–744 · online 10-30 · issue 12](<https://doi.org/10.1016/j.isatra.2026.10.024>) | 科学问题 / Questions |
| [复合扰动下空中机械臂的学习增强控制 · A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](papers.md#paper-compound26) | [arXiv:2611.27048 · 11-20](<https://arxiv.org/abs/2611.27048>) | [两图 / Both](methods/README.md#p-compound26) |
| [基于异策略积分强化学习的空中机械臂接触阻抗控制 · Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](papers.md#paper-impedance26) | [International Journal of Micro Air Vehicles 18, e021 · 10-30](<https://doi.org/10.48130/mav-0026-0019>) | [两图 / Both](methods/README.md#p-impedance26) |
| [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 · Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](papers.md#paper-alma26) | [arXiv:2610.30810 · 10-22](<https://arxiv.org/abs/2610.30810>) | [两图 / Both](methods/README.md#p-alma26) |
| [时序网络估计旋翼气流扰动下的连续臂末端位置 · Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](papers.md#paper-cfcarm26) | [arXiv:2609.28716 · 09-23](<https://arxiv.org/abs/2609.28716>) | [两图 / Both](methods/README.md#p-cfcarm26) |
| [执行结果引导的空中抓取轨迹先验与任务对齐 · Prior Evolution and Task Alignment for Aerial Grasping](papers.md#paper-graspprior26) | [arXiv:2609.18153 · v1 09-16 → v2 10-22](<https://arxiv.org/abs/2609.18153>) | [两图 / Both](methods/README.md#p-graspprior26) |
| [视觉语言模型引导的无人机抓取与目标对准 · Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](papers.md#paper-casevlm26) | [IEEE CASE · 08 (conference)](<https://doi.org/10.1109/CASE69030.2026.11704162>) | [两图 / Both](methods/README.md#p-casevlm26) |

## 2026-12-08 收录记录 · 22 previous additions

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
| 真机与数字孪生 / Hardware and digital twins | 记录示范来源与测试平台。Jin 等在 v2 中报告分层系统在仿真跨点任务中成功 48/50 次，真机取瓶浇花成功 2/5 次。两类试验的任务集合和对照条件不同。 / Identify the demonstration source and test platform. Jin et al. report 48/50 across simulated multi-site missions and 2/5 on physical cross-site watering trials in v2. Task sets and controls differ. [表 V / Table V](https://arxiv.org/html/2609.39670v2#S7.T5) · [实飞 / Hardware](https://arxiv.org/html/2609.39670v2#S8.SS2) |

数据中 `type` 和 `scope` 分别说明发表状态与证据类型，`boundaryKind` 区分作者说明的限制和编者依据实验条件作出的判断。图谱提出的对照试验尚待实施，文献卡片保留作者报告的条件与指标。修改 `data.json` 后可在仓库根目录重建文献索引并检查引用。 / The fields `type`, `scope` and `boundaryKind` record publication status, evidence scope and attribution of limitations. The paired experiments above are proposed tests. Paper cards describe the original observations and outcomes. Rebuild the exports and check links after changing the source data.

```bash
python3 validate.py --export
python3 validate.py
```
