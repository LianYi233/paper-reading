# 低空作业机械臂的机臂协同 / Base–arm coordination in low-altitude aerial manipulation

在飞行与伸臂共同改变目标观测和动作可执行性的条件下，如何根据任务需求与执行反馈，选择并调整机体—机械臂的运动组合，使已学操作技能在新机位、新目标上可靠完成？

When flight and arm motion alter both target observations and action feasibility, how can task requirements and execution feedback determine a base–arm motion combination that transfers a learned manipulation skill to new viewpoints and targets?

这里的低空作业机械臂指搭载多关节机械臂和夹爪的无人机系统。以指定目标的接近、对准和抓取为共同任务。恒定载荷是基本工况，质量或重心变化是扩展工况。

The system is a UAV carrying an articulated arm and gripper. Both branches address the same instructed approach, alignment and grasp. A constant load is the reference condition. Mass and center-of-mass changes are additional tests.

## 协同验证 / Testing coordination

先保持外加载荷不变，让夹爪对准两个依次指定、仍固定在支架上的标记，改变初始机位或伸臂方向。再在同一抓取任务上交叉比较两项干预：观测采用固定或按需要选择的视角，执行采用串行停机伸臂或允许机身和手臂协调跟踪。保持任务、飞控、动作与时间预算一致。分别报告认对目标率、末端相对目标误差、抓取成功率及机身姿态偏差；另行改变载荷，检验协同关系是否延续。

Hold the external load constant and align the gripper with two successive fixed markers from different base poses or arm directions. On a shared grasp task cross fixed versus task-selected views with sequential fly-then-reach versus coordinated base–arm tracking. Match tasks, low-level flight control, action limits and time budgets. Measure target identification, target-relative tool error, grasp success and base attitude separately. Vary payload in a separate test.

[Whole-Body Integrated Motion Planning for Aerial Manipulators](https://doi.org/10.1109/TRO.2025.3626619) · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334) · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://doi.org/10.1109/IROS61738.2026.11776670) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670v2) · [AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](https://doi.org/10.1109/IROS58592.2024.10802472) · [Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator](https://doi.org/10.1007/s12555-024-0483-2) · [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](https://umi-on-air.github.io/) · [CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments](https://arxiv.org/abs/2610.39119) · [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](https://arxiv.org/abs/2610.00404) · [Aerial Manipulation: Contact, Medium Coupling, and the Geometry of Readiness](https://doi.org/10.1146/annurev-control-041025-020524) · [Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](https://arxiv.org/abs/2605.14805) · [Prior Evolution and Task Alignment for Aerial Grasping](https://arxiv.org/abs/2609.18153) · [Experimental Validation of a Hybrid Geometric Computed Torque Controller for a Quadrotor with an Attached 2-DOF Robot Manipulator](https://arxiv.org/abs/2612.18377) · [Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](https://arxiv.org/abs/2612.42826) · [CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2610.18425v2) · [Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](https://doi.org/10.1109/LRA.2025.3643298)

## 两个子问题 / Two complementary questions

- [飞行基座下机械臂抓取技能的泛化 / Generalizing arm grasping skills on a flying base](#question-q1)
- [面向抓取的无人机跨视角视觉理解 / Cross-view UAV visual understanding for grasping](#question-q2)

## 视觉与动作之间的双向信息 / Information exchanged between vision and action

| 提供方 / From | 使用方 / To | 传递内容 / Information |
| --- | --- | --- |
| [Q2](#question-q2) | [Q1](#question-q1) | 目标身份、部位相对位置、可接近方向及定位不确定性 / Object identity, relative site pose, approach directions and uncertainty |
| [Q1](#question-q1) | [Q2](#question-q2) | 伸臂方向、可达范围、所需定位精度及可能遮挡夹爪的位置 / Approach side, reach, required accuracy and expected gripper occlusion |

<a id="question-q1"></a>

## Q1 · 飞行基座下机械臂抓取技能的泛化 / Generalizing arm grasping skills on a flying base

**换一颗果实、换一个机位，已学会的抓取动作哪些还能用，哪些必须根据飞机运动调整？**

**When the object or base pose changes, which components of a learned grasp transfer and which must adapt to aircraft motion?**

### 待检验的假设 / Hypothesis

在任务物体坐标系中表达夹爪的接近、对准和闭合，可能保留跨目标可复用的动作规律。剩余误差取决于基座运动、可用臂展和实际跟踪能力。拟检验在相同示范预算下，引入这些量能否提高留出对象和机位上的抓取成功率。

Expressing approach, alignment and closure relative to the object may preserve reusable skill structure. Residual execution error depends on base motion, available reach and tracking limits. Test whether conditioning on these quantities improves held-out grasp success at the same demonstration budget.

### 输出 / Output

可复用的末端动作及其适用范围；需要移动机体或重新观察的执行条件。

Reusable tool actions, their operating range, and conditions that require base motion or a new view.

### 研究范围 / Scope

先研究一个夹爪、同一抓取任务上的新物体和未见机位，再单独检验固定基座到飞行基座的适配。载荷不变时测移动基座带来的执行差异；抓后质量和重心变化单列为扰动。

Start with one gripper and task, holding out objects and base poses. Test fixed-to-flying transfer separately. Isolate base motion at constant load and assess payload change as an additional disturbance.

### 文献证据 / Evidence from the literature

Flying Hand 的 ACT 策略在仿真插销入孔任务中采用末端表示时成功 23/50 次，采用机体与关节表示时成功 9/50 次。AM-Bench 的 π₀.₅ 在仿真推滑块任务中采用末端目标与 IK-PID 时也优于直接机臂目标与 PID。动作接口和低层控制器均需单独记录。

In Flying Hand, ACT completed 23/50 simulated peg insertions using an end-effector representation and 9/50 using base and joint states and actions. In simulated slider pushing on AM-Bench, π₀.₅ also performed better with end-effector targets and IK-PID than with direct base and arm targets and PID. Record both the action interface and the low-level controller.

文献 / Sources · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334) · [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/)

AIR-VLA 和 AIR-VLA+ 在仿真中评估联合动作。Jin 等用状态机调用局部全身 VLA，在目标正确、交接可行的实飞条件下，抓取仍仅成功 3/10 次。如何将识别目标后的执行失败与目标识别错误分开，是评估泛化时的关键。

AIR-VLA and AIR-VLA+ test joint actions in simulation. Jin et al. invoke a local whole-body VLA through a state machine. With the correct target and a feasible handoff, the robot succeeded in 3/10 physical grasps. Evaluating generalization requires separating failures after identification from errors in target selection.

文献 / Sources · [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](https://proceedings.mlr.press/v306/sun26an.html) · [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](https://arxiv.org/abs/2606.12859) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670v2)

CALM 学习多机协同搬运时每台飞行器与七关节臂的动作，Swooper 学习高速飞行时夹爪的闭合时机。前者测篮筐跟踪误差，后者测实飞抓取率。两者能帮助区分主动关节调节和夹爪时序的贡献。

CALM trains each aircraft and its seven-joint arm to transport a shared basket. Swooper coordinates gripper closure with fast flight. Basket tracking error in simulation and grasp success in flight address distinct aspects of arm motion and gripper timing.

文献 / Sources · [CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](https://arxiv.org/abs/2610.18425v2) · [Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](https://doi.org/10.1109/LRA.2025.3643298)

未知载荷控制和 FlyAware 为变载对照提供依据。固定目标对准、伸臂和带载提离对应不同的误差来源，可以分开统计。

Adaptive payload control and FlyAware supply variable-load baselines. Alignment with a fixed target, arm extension and loaded lifting expose different error sources.

文献 / Sources · [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](https://doi.org/10.1109/TMECH.2024.3457806) · [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](https://doi.org/10.1109/LRA.2026.3662562)

AirCrab 用同一只臂比较支撑条件，Jeong 等用机构补偿横向伸臂的力矩。这两类实验把基座支撑与伸臂效应独立于新增载荷。UMI-on-Air 将手持示范迁移到飞行机械臂，示范来源与执行平台可作为独立的泛化变量。

AirCrab varies the support available to the same arm. Jeong and colleagues compensate the moment caused by lateral arm extension. Both isolate effects beyond payload pickup. UMI-on-Air transfers handheld demonstrations to an aerial manipulator, separating demonstration source from execution platform.

文献 / Sources · [AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](https://doi.org/10.1109/IROS58592.2024.10802472) · [Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator](https://doi.org/10.1007/s12555-024-0483-2) · [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](https://umi-on-air.github.io/)

LIBERO-Plus 独立改变视角和机械臂初始状态，RoboTwin 2.0 提供多种双臂构型与场景变化。Octo 和 OpenVLA 展示跨平台适配方法；这些地面结果可借用训练预算与留出规则，飞行基座上的泛化仍应单独测量。

LIBERO-Plus varies the viewpoint and initial robot state. RoboTwin 2.0 adds multiple bimanual embodiments and scene variation. Octo and OpenVLA illustrate cross-platform adaptation. Reuse their evaluation ideas, then measure transfer to flight separately.

文献 / Sources · [LIBERO-Plus: A Progressive Robustness Benchmark for Visual-Language-Action Models](https://openaccess.thecvf.com/content/CVPR2026/html/Fei_LIBERO-Plus_A_Progressive_Robustness_Benchmark_for_Visual-Language-Action_Models_CVPR_2026_paper.html) · [RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation](https://proceedings.mlr.press/v306/chen26j.html) · [Octo: An Open-Source Generalist Robot Policy](https://www.roboticsproceedings.org/rss20/p090.html) · [OpenVLA: An Open-Source Vision-Language-Action Model](https://proceedings.mlr.press/v270/kim25c.html)

给定伸臂指令后，ALMA 和 Wang 等考察如何维持机体跟踪。Yadav 等同时分析机体和两关节的跟踪误差，Barakou 等则保留同一关节反馈来分离动力学前馈的作用。比较时应分开记录机体误差与末端误差。

ALMA and Wang et al. evaluate base tracking under arm motion. Yadav et al. report base and joint tracking, while Barakou et al. keep joint feedback fixed to isolate model terms. Base and tool errors need separate measurements.

文献 / Sources · [Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](https://arxiv.org/abs/2605.14805) · [A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](https://arxiv.org/abs/2611.27048) · [Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](https://arxiv.org/abs/2610.30810) · [Experimental Validation of a Hybrid Geometric Computed Torque Controller for a Quadrotor with an Attached 2-DOF Robot Manipulator](https://arxiv.org/abs/2612.18377)

末端估计、规划和接触可以分别验证。连续臂位置预测关注误差，带障碍物的抓取检验误差是否改变成败，Deng 等把分阶段执行结果反馈给优化器，阻抗学习则考察接触后的力跟踪。

Tip estimation, trajectory choice and contact regulation have different endpoints. Compare position error, grasps under constrained geometry, execution-guided trajectory ranking and contact force tracking separately.

文献 / Sources · [Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](https://arxiv.org/abs/2609.28716) · [Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](https://arxiv.org/abs/2612.15255) · [Prior Evolution and Task Alignment for Aerial Grasping](https://arxiv.org/abs/2609.18153) · [Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](https://doi.org/10.48130/mav-0026-0019)

相同末端位姿可能对应不同的受力响应和可用动作余量。Franchi 的综述界定这一问题，CoMo-WM 在仿真中研究如何预测接触引起的运动变化。两者均未直接测量采摘能耗。

Matched tool poses may leave different capacities to react. Franchi frames this question, and CoMo-WM predicts contact effects in simulation. Neither reports harvesting energy.

文献 / Sources · [Aerial Manipulation: Contact, Medium Coupling, and the Geometry of Readiness](https://doi.org/10.1146/annurev-control-041025-020524) · [CoMo-WM: Conservation-Structured Hybrid World Models for Free-Floating Coupled Manipulation](https://arxiv.org/abs/2612.14830)

PLAMI 在地面仿真的 15 项消融任务中总体优于仅用完整工具集的智能体，但在其中 5 项未见技能组合上分别成功 40/50、42/50 次。跨技能组合、跨目标和跨机位的泛化需要分开检验。

PLAMI outperformed the full-toolset agent alone overall on 15 simulated tasks, but scored 40/50 versus 42/50 on the five unseen composites. Evaluate transfer across skill combinations, target objects and aerial base poses separately.

文献 / Sources · **新增 / Added** [PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](https://arxiv.org/abs/2612.19034v1)

### 诊断实验 / Diagnostic experiment

先通过仿真真值或独立标注提供同等质量的目标位置，让视觉误认退出比较。在训练对象与未见对象、训练机位与未见机位的交叉条件下，比较视觉伺服与全身控制、末端策略加逆运动学、直接联合动作、加入基座状态的适配策略。学习组采用相同示范和更新预算，按对象而非视频帧划分训练和测试；报告条件成功率及其区间。

Supply equal-quality target estimates from simulation truth or independent labels. Cross seen/unseen objects and base poses. Compare visual servoing with whole-body control, a tool policy plus inverse kinematics, joint base–arm prediction and base-conditioned adaptation. Match learning budgets and split by object rather than video frame. Report conditional success rates and intervals.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 跨目标的抓取技能 / Grasp skills across objects | 新物体成功率、抓点对准误差 / Held-out object success and grasp-site alignment error |
| 固定基座到飞行基座的迁移 / Transfer from fixed to flying bases | 跨基座成功率差、所需示范数、末端跟踪误差 / Cross-base success gap, adaptation demonstrations and tool tracking error |
| 基座运动与载荷扰动 / Base motion and payload disturbances | 恒载对准误差、姿态偏差、带载持物率 / Constant-load alignment error, attitude deviation and grasp retention under load |

### 关联文献与适用范围 / Related papers and their boundaries

- [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](papers.md#paper-flyinghand) (2025) · Flying Hand：末端中心的飞行机械臂遥操作及策略学习
- [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](papers.md#paper-ambench) (2026) · AM-Bench：模块化空中操作策略学习仿真基准
- [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](papers.md#paper-airvla) (2026) · AIR-VLA：面向空中操作的视觉语言动作系统
- [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](papers.md#paper-airvlaplus) (2026) · AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作
- [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](papers.md#paper-wholebodyvla2026) (2026) · 从局部全身视觉语言动作策略到跨场景作业点的空中操作
- [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](papers.md#paper-q3-yadav-2025) (2025) · 未知动态耦合力下空中机械臂的模块化自适应控制
- [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](papers.md#paper-flyaware) (2026) · FlyAware 抓前视觉惯性参数估计与抓后适应
- [AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](papers.md#paper-aircrab24) (2024) · AirCrab 单轮支撑与悬空时的机械臂跟踪对照
- [Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator](papers.md#paper-scissor25) (2025) · 侧向伸臂与配重联动的单驱动剪式空中机械臂
- [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](papers.md#paper-umionair) (2026) · UMI-on-Air：将手持示教技能迁移到空中机械臂
- [LIBERO-Plus: A Progressive Robustness Benchmark for Visual-Language-Action Models](papers.md#paper-liberoplus) (2026) · LIBERO-Plus：分维度检验操作策略的泛化与鲁棒性
- [RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation](papers.md#paper-robotwin2) (2026) · RoboTwin 2.0：以多种平台和环境变化评测双臂操作泛化
- [Octo: An Open-Source Generalist Robot Policy](papers.md#paper-octo) (2024) · Octo：面向新观察与动作空间的通用机器人策略适配
- [OpenVLA: An Open-Source Vision-Language-Action Model](papers.md#paper-openvla) (2025) · OpenVLA：用多机器人示范预训练并适配新任务
- [Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](papers.md#paper-coupled26) (2026) · 机臂交叉耦合动力学学习与变工况适配
- [A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](papers.md#paper-compound26) (2026) · 复合扰动下空中机械臂的学习增强控制
- [Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](papers.md#paper-alma26) (2026) · ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿
- [Experimental Validation of a Hybrid Geometric Computed Torque Controller for a Quadrotor with an Attached 2-DOF Robot Manipulator](papers.md#paper-px4torque26) (2026) · 四旋翼与两自由度机械臂的混合几何计算力矩控制实飞验证
- [Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](papers.md#paper-cfcarm26) (2026) · 时序网络估计旋翼气流扰动下的连续臂末端位置
- [Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](papers.md#paper-softgp26) (2026) · 软体臂空中抓取的高斯过程误差修正与全身规划
- [Prior Evolution and Task Alignment for Aerial Grasping](papers.md#paper-graspprior26) (2026) · 执行结果引导的空中抓取轨迹先验与任务对齐
- [Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](papers.md#paper-impedance26) (2026) · 基于异策略积分强化学习的空中机械臂接触阻抗控制
- [Aerial Manipulation: Contact, Medium Coupling, and the Geometry of Readiness](papers.md#paper-readiness26) (2026) · 空中操作中的接触、介质耦合与作业准备能力
- [CoMo-WM: Conservation-Structured Hybrid World Models for Free-Floating Coupled Manipulation](papers.md#paper-comowm26) (2026) · CoMo-WM：基于动量守恒结构的浮动基座操作世界模型
- [CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](papers.md#paper-calm26) (2026) · CALM：多智能体强化学习下的多机协同搬运与机臂联合控制
- [Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](papers.md#paper-swooper26) (2026) · Swooper：四旋翼与机腹夹爪协同的高速空中抓取
- **新增 / Added** [PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](papers.md#paper-plami) (2026) · PLAMI：智能体调用冻结的操作策略并根据执行反馈选择重试或纠正

<a id="question-q2"></a>

## Q2 · 面向抓取的无人机跨视角视觉理解 / Cross-view UAV visual understanding for grasping

**从高处看到树冠，到近处只能看到几颗果实，无人机怎样认准同一目标、找到夹持部位，并判断手臂能否从当前方向伸入？**

**From an overhead crown to a close view containing only a few fruits, how can the UAV retain target identity, localize the grasp site and judge whether the arm can enter from the current side?**

### 待检验的假设 / Hypothesis

远景提供目标与环境的空间关系，近景揭示可夹持部位。更近的视角可能同时丢失用于辨认的邻近物体。拟检验把远景关系、连续近景和拟采取的伸臂方向一起用于换视角决策，能否在相同观测预算下减少认错和抓点误差。

Overhead context supports identity while close views reveal grasp geometry and may exclude distinguishing landmarks. Test whether using context, successive close views and intended approach direction reduces identity and site errors within a fixed viewing budget.

### 输出 / Output

指定目标与可夹持部位、相对位置及可信度，以及需补充观测的方向。

Target and grasp site, relative location and confidence, and the direction of any additional observation.

### 研究范围 / Scope

研究围绕一个指定目标的有限范围接近与换视角。大尺度遥感用于缩小搜索范围，最终接触点由近景验证。分别评估目标身份、部位位置及姿态可行性。

Use local approach and viewpoint changes around a designated target. Overhead sensing narrows the search region and close views resolve the site. Evaluate identity, site localization and feasibility separately.

### 文献证据 / Evidence from the literature

冠层光谱研究把空中影像与无人机叶片取样对应，HUGE-Bench 可评估按指令飞到目标附近。两类证据能支持远景候选区域的选择；腕部相对抓点仍需近景真值。

Canopy spectroscopy links aerial imagery to drone-sampled foliage. HUGE-Bench evaluates language-directed approach. Both inform coarse localization. Gripper-relative sites require close-range labels.

文献 / Sources · [Mapping canopy foliar functional traits in a mixed temperate forest using imaging spectroscopy](https://doi.org/10.1080/07038992.2025.2608440) · [The DeLeaves: a UAV device for efficient tree canopy sampling](https://doi.org/10.1139/juvs-2020-0005) · [HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](https://doi.org/10.1007/978-3-032-37167-6_21)

AeroGrab 把语言指代、多视角观测、抓取候选与整机可达性相连。连续体机械臂上的双相机伺服也给出了从视觉到末端动作的对照。

AeroGrab connects referring expressions, multiple views, grasp candidates and whole-body feasibility. Dual-camera visual servoing on an aerial continuum manipulator provides another perception-to-action comparison.

文献 / Sources · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://doi.org/10.1109/IROS61738.2026.11776670) · [Strain-Parameterized Coupled Dynamics and Dual-Camera Visual Servoing for Aerial Continuum Manipulators](https://doi.org/10.1109/TMECH.2026.3739180)

MoRe-UAV 提供运动视角下的语言目标定位基准，SearchWorld 和 CityNav 评估主动搜索或导航。它们可以检验是否找对指定对象或区域；接触前的夹持部位、可见度与实际可达性需要另行标注。

MoRe-UAV evaluates referring-expression grounding under motion. SearchWorld and CityNav address active search or navigation. They test target or region selection; a grasp-site study also needs labels for visibility, site position and reach.

文献 / Sources · [MoRe-UAV: A Large-Scale Benchmark for Motion-Aware Visual Grounding in UAV Videos](https://doi.org/10.1145/3767308.3838660) · [SearchWorld: Spatial Value-Grounded Imagination for UAV Object Search via World Models](https://arxiv.org/abs/2610.09335) · [CityNav: A Large-Scale Dataset for Real-World Aerial Navigation](https://doi.org/10.1109/ICCV51701.2025.00559)

ETH 的抓取系统在物体离开前视图时引入机腹测距。CAPTURER 在多关节臂真机上用目标相对状态协调接近与抓取。Jin 等的预印本用双视角视觉学生策略进行全身抓取，其主要结果来自仿真并使用条件锁定。三种装置的评价终点须分别记录。

ETH combines a front view with downward range sensing when the object leaves view. CAPTURER coordinates approach and acquisition on articulated hardware using relative target state. Jin et al. use a dual-view whole-body student; their main evaluation is simulated and uses conditional attachment. Keep their endpoints distinct.

文献 / Sources · [Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping](https://doi.org/10.1109/ICRA55743.2025.11128682) · [CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments](https://arxiv.org/abs/2610.39119) · [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](https://arxiv.org/abs/2610.00404)

Kiran 等比较视觉语言模型如何迭代对准，Prompt2Fly 将任务分解与磁吸对准相连。Xiu 等进一步考察接触过程中短时失去目标时如何延续控制。三者分别对应目标居中、技能衔接与视觉中断，实验终点不同。

Kiran et al. compare alignment commands. Prompt2Fly links planning to magnetic pickup, and Xiu et al. address temporary loss of target features during contact. These evaluate centering, sequencing and interruption tolerance respectively.

文献 / Sources · [Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](https://doi.org/10.1109/CASE69030.2026.11704162) · [Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](https://arxiv.org/abs/2612.15907) · [Visual feature prediction based interaction control of aerial manipulator under transient visual disappearance](https://doi.org/10.1016/j.isatra.2026.10.024)

对准误差是否导致失败取决于可接近方向、障碍和夹持余量。应在相同视觉定位精度下比较不同接近轨迹，区分末端位置估计误差和抓取执行误差。

Whether alignment error causes a miss depends on approach geometry, obstacles and grasp tolerance. Compare approach paths at matched localization accuracy to separate tip estimation error from execution error.

文献 / Sources · [Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](https://arxiv.org/abs/2612.15255) · [Prior Evolution and Task Alignment for Aerial Grasping](https://arxiv.org/abs/2609.18153) · [Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](https://arxiv.org/abs/2609.28716)

Dive2Sky 从图像点选出发，在飞近过程中持续修正目标位置，必要时换视角核验操作结果。智能体的等待时间会影响任务能否按时完成，比较主动观测策略时应把推理和执行时间一并计入。

Dive2Sky updates a target selected in an image throughout the approach and can request another view to verify the outcome. Agent deliberation changes whether the mission meets its deadline. Active viewing comparisons should include both inference and execution time.

文献 / Sources · [Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](https://arxiv.org/abs/2612.42826)

空中双臂采摘用视觉定位和双臂规划。AERMANI-VLM 则让视觉语言模型根据当前画面选择飞行和取放技能。两项工作的任务与平台不同，不能用成功率之差推断语言的作用。

Avocado harvesting combines visual localization and dual-arm planning. AERMANI-VLM uses a vision-language model to choose flight and manipulation skills. Different tasks and hardware prevent attributing any difference in success to language.

文献 / Sources · [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](https://doi.org/10.1002/adrr.202500003) · **新增 / Added** [AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](https://doi.org/10.1109/IROS61738.2026.11776870)

地面对照中，AP-VLM 为回答问题选视角，ATAP 为抓对指定部位补看，ReKep 从可见关键点生成操作约束。CLARiM 在空间关系核验失败后修正目标选择。应分开评估观察、抓前纠错和接触后恢复。

On ground platforms, AP-VLM changes views to answer questions, ATAP verifies a functional grasp site and ReKep uses visible keypoints to define constraints. CLARiM corrects target selection after a failed relation check. Evaluate observation, pre-grasp correction and post-contact recovery separately.

文献 / Sources · **新增 / Added** [Scene Exploration by Vision-Language Models](https://arxiv.org/abs/2409.17641v2) · **新增 / Added** [Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](https://arxiv.org/abs/2609.23504) · **新增 / Added** [ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](https://proceedings.mlr.press/v270/huang25g.html) · **新增 / Added** [CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](https://arxiv.org/abs/2612.42007)

抓点偏移有两种可区分的来源。三款无人机的下洗实测显示，接近本身可能移动轻质目标。Bayesian-RUA 在地面仿真中人为加入深度偏差，考察多视角校正。用独立的物体位置记录区分真实位移与定位误差，才能判断原抓点何时失效。

An apparent grasp-site shift has at least two possible sources. Downwash measurements on three UAVs show that approach can move loose targets. Bayesian-RUA studies multi-view correction under injected depth bias in ground simulation. Independent target tracking can separate physical displacement from localization error.

文献 / Sources · **新增 / Added** [Towards End-to-End Aerial Robotic Litter Collection](https://arxiv.org/abs/2612.38032v1) · **新增 / Added** [Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](https://arxiv.org/abs/2612.22791v1)

### 诊断实验 / Diagnostic experiment

保持抓取控制器和可用观测帧数一致，比较仅近景、远近景固定融合、由机械臂的伸入方向和可见性引导观测三组。改变相似果实的密度、遮挡及未见视角。分别统计选错比例、选对后的三维抓点误差、首次可用观测的时间和最终抓取率。另用真值抓点复测，区分视觉和执行两类误差。

Hold the grasp controller and frame budget fixed. Compare close views alone, fixed far/near fusion, and views chosen for the intended arm approach and visibility. Vary distractors, occlusion and held-out views. Measure wrong-instance rate, conditional 3D site error, time to a usable observation and final grasp success. Repeat with ground-truth sites to isolate execution error.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 从俯视场景认准指定目标 / Target identity from overhead to close views | 目标身份保持率、相邻目标误选率 / Instance retention and neighboring-object confusion |
| 为看清操作部位选择视角 / Selecting a view of the grasp site | 共同可见率、每次换位带来的定位改善、额外飞行距离 / Joint visibility, localization gain per view change and extra flight distance |
| 从视觉判断哪里可以伸手 / Visual evidence for a reachable grasp | 选对目标后的部位定位误差、错误判为可抓的比例 / Conditional site error and false feasible-grasp rate |

### 关联文献与适用范围 / Related papers and their boundaries

- [Mapping canopy foliar functional traits in a mixed temperate forest using imaging spectroscopy](papers.md#paper-gravel2026) (2026) · 航空成像光谱与无人机树冠采样的叶片性状制图
- [The DeLeaves: a UAV device for efficient tree canopy sampling](papers.md#paper-deleaves) (2020) · DeLeaves 无人机冠层枝叶取样器
- [HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](papers.md#paper-huge2026) (2026) · HUGE-Bench：面向无人机高层视觉语言动作任务的评测基准
- [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](papers.md#paper-singh2026aerograb) (2026) · 面向杂乱环境空中抓取的统一框架
- [Strain-Parameterized Coupled Dynamics and Dual-Camera Visual Servoing for Aerial Continuum Manipulators](papers.md#paper-amiri2026) (2026) · 空中连续体机械臂的耦合动力学与双相机视觉伺服
- [MoRe-UAV: A Large-Scale Benchmark for Motion-Aware Visual Grounding in UAV Videos](papers.md#paper-moreuav26) (2026) · MoRe-UAV：在无人机和目标同时移动时定位语言所指的实例
- [SearchWorld: Spatial Value-Grounded Imagination for UAV Object Search via World Models](papers.md#paper-searchworld26) (2026) · SearchWorld：利用空间记忆与预测进行无人机目标搜索
- [CityNav: A Large-Scale Dataset for Real-World Aerial Navigation](papers.md#paper-citynav25) (2025) · CityNav：语言指引的城市空中导航数据集
- [Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping](papers.md#paper-reliablegrasp25) (2025) · 目标离开前视相机后，融合机腹测距进行空中抓取
- [CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments](papers.md#paper-capturer26) (2026) · CAPTURER：利用机载观测与机臂协同规划进行精细空中抓取
- [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](papers.md#paper-partialgrasp26) (2026) · 部分可见条件下全身协同的空中抓取与提离
- [Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](papers.md#paper-casevlm26) (2026) · 视觉语言模型引导的无人机抓取与目标对准
- [Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](papers.md#paper-prompt2fly26) (2026) · Prompt2Fly：语言驱动的行为树与视觉引导空中取放
- [Visual feature prediction based interaction control of aerial manipulator under transient visual disappearance](papers.md#paper-xiucontact26) (2026) · 目标短时离开视野时的视觉特征预测与空中接触控制
- [Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](papers.md#paper-softgp26) (2026) · 软体臂空中抓取的高斯过程误差修正与全身规划
- [Prior Evolution and Task Alignment for Aerial Grasping](papers.md#paper-graspprior26) (2026) · 执行结果引导的空中抓取轨迹先验与任务对齐
- [Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](papers.md#paper-cfcarm26) (2026) · 时序网络估计旋翼气流扰动下的连续臂末端位置
- [Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](papers.md#paper-dive2sky26) (2026) · Dive2Sky：智能体指定目标，机载系统独立完成并核验空中操作
- [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](papers.md#paper-avocado) (2026) · 视觉辅助的空中双臂牛油果采摘
- **新增 / Added** [AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](papers.md#paper-aermanivlm26) (2026) · AERMANI-VLM：视觉语言模型根据观测与执行历史选择飞行和取放技能
- **新增 / Added** [Scene Exploration by Vision-Language Models](papers.md#paper-apvlm) (2025) · AP-VLM：视觉语言模型引导机械臂改变观察位置和朝向
- **新增 / Added** [Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](papers.md#paper-atap26) (2026) · ATAP：主动换视角验证遮挡下的任务相关抓取部位
- **新增 / Added** [ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](papers.md#paper-rekep) (2025) · ReKep：从语言与视觉关键点生成分阶段的操作约束
- **新增 / Added** [CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](papers.md#paper-clarim26) (2026) · CLARiM：空间关系核验失败后重新选目标和视角
- **新增 / Added** [Towards End-to-End Aerial Robotic Litter Collection](papers.md#paper-litter26) (2026) · 无人机拾取散落垃圾的接近条件与下洗气流实测
- **新增 / Added** [Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](papers.md#paper-bayesianrua26) (2026) · Bayesian-RUA：用多视角深度校准和失败证据决定是否复查抓点
