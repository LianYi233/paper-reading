# 低空作业机械臂的机臂协同 / Base–arm coordination in low-altitude aerial manipulation

无人机移动既改变观察目标的视角，也改变机械臂能伸到哪里。机械臂伸出又会改变机身受力。面对陌生目标，怎样让无人机为手臂看清并到达抓点，让手臂根据机体运动调整动作，完成指定抓取？

Flying changes both the view of the object and the arm’s reachable workspace. Extending the arm changes the forces on the aircraft. How can the aircraft obtain a usable view and put a grasp site within reach while the arm adapts its motion to the moving base?

这里的低空作业机械臂指搭载多关节机械臂和夹爪的无人机系统。以指定目标的接近、对准和抓取为共同任务。恒定载荷是基本工况，质量或重心变化是扩展工况。

The system is a UAV carrying an articulated arm and gripper. Both branches address the same instructed approach, alignment and grasp. A constant load is the reference condition. Mass and center-of-mass changes are additional tests.

## 协同验证 / Testing coordination

先保持外加载荷不变，让夹爪对准两个依次指定、仍固定在支架上的标记，改变初始机位或伸臂方向。再在同一抓取任务上交叉比较两项干预：观测采用固定或按需要选择的视角，执行采用串行停机伸臂或允许机身和手臂协调跟踪。保持任务、飞控、动作与时间预算一致。分别报告认对目标率、末端相对目标误差、抓取成功率及机身姿态偏差；另行改变载荷，检验协同关系是否延续。

Hold the external load constant and align the gripper with two successive fixed markers from different base poses or arm directions. On a shared grasp task cross fixed versus task-selected views with sequential fly-then-reach versus coordinated base–arm tracking. Match tasks, low-level flight control, action limits and time budgets. Measure target identification, target-relative tool error, grasp success and base attitude separately. Vary payload in a separate test.

[Whole-Body Integrated Motion Planning for Aerial Manipulators](https://doi.org/10.1109/TRO.2025.3626619) · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334) · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://aerograb.github.io/) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670) · [AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](https://doi.org/10.1109/IROS58592.2024.10802472) · [Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator](https://doi.org/10.1007/s12555-024-0483-2) · [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](https://umi-on-air.github.io/) · [CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments](https://arxiv.org/abs/2610.39119) · [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](https://arxiv.org/abs/2610.00404)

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

Flying Hand 把上层末端指令交给全身控制器执行。AM-Bench 可以对照末端与机体／关节接口。两者提供了检验动作表达到底能迁移多少的起点。

Flying Hand executes tool commands through whole-body control. AM-Bench compares tool and base/joint interfaces. They provide baselines for testing which action representations transfer.

文献 / Sources · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334) · [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/)

AIR-VLA 和 AIR-VLA+ 在空中操作仿真中评估联合动作；Guo 等还在带多关节臂的真机上执行局部全身策略。要归因于泛化，还需明确留出哪些物体、机位和飞行条件。

AIR-VLA and AIR-VLA+ evaluate action policies in simulated aerial manipulation. Guo and colleagues also execute local whole-body behaviors on articulated hardware. Generalization requires specifying which objects, poses and flight conditions are held out.

文献 / Sources · [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](https://proceedings.mlr.press/v306/sun26an.html) · [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](https://arxiv.org/abs/2606.12859) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670)

未知载荷控制和 FlyAware 为变载对照提供依据。固定目标对准、伸臂和带载提离对应不同的误差来源，可以分开统计。

Adaptive payload control and FlyAware supply variable-load baselines. Alignment with a fixed target, arm extension and loaded lifting expose different error sources.

文献 / Sources · [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](https://doi.org/10.1109/TMECH.2024.3457806) · [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](https://doi.org/10.1109/LRA.2026.3662562)

AirCrab 用同一只臂比较支撑条件，Jeong 等用机构补偿横向伸臂的力矩。这两类实验把基座支撑与伸臂效应独立于新增载荷。UMI-on-Air 将手持示范迁移到飞行机械臂，示范来源与执行平台可作为独立的泛化变量。

AirCrab varies the support available to the same arm. Jeong and colleagues compensate the moment caused by lateral arm extension. Both isolate effects beyond payload pickup. UMI-on-Air transfers handheld demonstrations to an aerial manipulator, separating demonstration source from execution platform.

文献 / Sources · [AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](https://doi.org/10.1109/IROS58592.2024.10802472) · [Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator](https://doi.org/10.1007/s12555-024-0483-2) · [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](https://umi-on-air.github.io/)

LIBERO-Plus 独立改变视角和机械臂初始状态，RoboTwin 2.0 提供多种双臂构型与场景变化。Octo 和 OpenVLA 展示跨平台适配方法；这些地面结果可借用训练预算与留出规则，飞行基座上的泛化仍应单独测量。

LIBERO-Plus varies the viewpoint and initial robot state. RoboTwin 2.0 adds multiple bimanual embodiments and scene variation. Octo and OpenVLA illustrate cross-platform adaptation. Reuse their evaluation ideas, then measure transfer to flight separately.

文献 / Sources · [LIBERO-Plus: A Progressive Robustness Benchmark for Visual-Language-Action Models](https://openaccess.thecvf.com/content/CVPR2026/html/Fei_LIBERO-Plus_A_Progressive_Robustness_Benchmark_for_Visual-Language-Action_Models_CVPR_2026_paper.html) · [RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation](https://proceedings.mlr.press/v306/chen26j.html) · [Octo: An Open-Source Generalist Robot Policy](https://www.roboticsproceedings.org/rss20/p090.html) · [OpenVLA: An Open-Source Vision-Language-Action Model](https://proceedings.mlr.press/v270/kim25c.html)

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

文献 / Sources · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://aerograb.github.io/) · [Strain-Parameterized Coupled Dynamics and Dual-Camera Visual Servoing for Aerial Continuum Manipulators](https://doi.org/10.1109/TMECH.2026.3739180)

MoRe-UAV 提供运动视角下的语言目标定位基准，SearchWorld 和 CityNav 评估主动搜索或导航。它们可以检验是否找对指定对象或区域；接触前的夹持部位、可见度与实际可达性需要另行标注。

MoRe-UAV evaluates referring-expression grounding under motion. SearchWorld and CityNav address active search or navigation. They test target or region selection; a grasp-site study also needs labels for visibility, site position and reach.

文献 / Sources · [MoRe-UAV: A Large-Scale Benchmark for Motion-Aware Visual Grounding in UAV Videos](https://doi.org/10.1145/3767308.3838660) · [SearchWorld: Spatial Value-Grounded Imagination for UAV Object Search via World Models](https://arxiv.org/abs/2610.09335) · [CityNav: A Large-Scale Dataset for Real-World Aerial Navigation](https://doi.org/10.1109/ICCV51701.2025.00559)

ETH 的抓取系统在物体离开前视图时引入机腹测距。CAPTURER 在多关节臂真机上用目标相对状态协调接近与抓取。Jin 等的预印本用双视角视觉学生策略进行全身抓取，其主要结果来自仿真并使用条件锁定。三种装置的评价终点须分别记录。

ETH combines a front view with downward range sensing when the object leaves view. CAPTURER coordinates approach and acquisition on articulated hardware using relative target state. Jin et al. use a dual-view whole-body student; their main evaluation is simulated and uses conditional attachment. Keep their endpoints distinct.

文献 / Sources · [Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping](https://doi.org/10.1109/ICRA55743.2025.11128682) · [CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments](https://arxiv.org/abs/2610.39119) · [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](https://arxiv.org/abs/2610.00404)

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
