# 三个递进的研究问题 / Three linked research questions

## 阶段之间传递的信息 / Information passed between stages

| 上游 / From | 下游 / To | 传递内容 / Handoff |
| --- | --- | --- |
| [Q1](#question-q1) | [Q2](#question-q2) | 目标状态预测及其不确定性 / Predicted target state and its uncertainty |
| [Q2](#question-q2) | [Q3](#question-q3) | 可行的接近位姿与伸臂条件 / Feasible approach poses and conditions for arm extension |

<a id="question-q1"></a>

## Q1 · 飞行接近中的目标状态辨识与预测 / Target state identification and prediction during aerial approach

**接近动作怎样改变观测和目标，接触时目标会在哪里？**

**How does the approach change the observation and the target, and where will the target be at contact?**

### 待检验的假设 / Hypothesis

同一目标在画面中移动，可能源于相机运动、遮挡物移动，也可能源于目标本身受风或旋翼气流而动。假设在目标可动且扰动可观测时，联合机体运动、局部观测和候选接近动作，可比匀速外推更准确地预测接触点。

Image displacement can reflect camera motion, an occluder or actual motion driven by ambient wind or rotor wash. For movable targets with observable disturbance, vehicle motion, local views and the intended approach may improve on constant-velocity extrapolation at contact time.

### 输出 / Output

目标状态预测及其不确定性

Predicted target state and its uncertainty

### 研究范围 / Scope

远景提供冠层或候选区域，只有近景证据充足时才确认枝、果或抓取部位。首轮可选一个柔性悬挂目标及刚性对照。

Start with a crown or candidate region in the overhead view. Resolve a branch, fruit or grasp point only when local evidence permits. One compliant target and a rigid control suffice for an initial study.

### 文献证据 / Evidence from the literature

遥感能够先确定应采哪一冠层。Gravel 等把冠顶阳生叶样与航空光谱配对；DeLeaves 的实地取样还记录了取样杆长度、旋翼与枝条间距、枝条运动之间的联系。这给远景候选区域和近景取样部位赋予不同的真值。

Gravel et al. paired sunlit crown-top samples with airborne spectra. DeLeaves field work connects tool stand-off distance to branch motion. These studies motivate distinct ground truths for the overhead candidate region and the local sampling part.

文献 / Sources · [Mapping canopy foliar functional traits in a mixed temperate forest using imaging spectroscopy](https://doi.org/10.1080/07038992.2025.2608440) · [The DeLeaves: a UAV device for efficient tree canopy sampling](https://doi.org/10.1139/juvs-2020-0005)

运动目标闭环跟随与遮挡期外推已有基线。Ubellacker 等以世界系位姿、近匀速模型和短时平滑估计目标；其移动目标实验使用动捕。Carvajal 等实机抓取移动地面目标。可据此比较接近动作是否给接触时刻预测提供额外信息。

Ubellacker et al. use world-frame estimates, smoothing and near-constant velocity. Their moving-target trials use motion capture. Carvajal et al. demonstrate closed-loop grasping of moving ground targets. These are comparators for the additional value of a proposed approach action.

文献 / Sources · [High-speed aerial grasping using a soft drone with onboard perception](https://doi.org/10.1038/s44182-024-00012-1) · [A hybrid bio-inspired visual servoing strategy for aerial grasping of static and moving targets](https://doi.org/10.1016/j.conengprac.2026.106967)

扰动有条件性。Bauer 等报告目标出视野后可能被吹移，多数试验采取固定或增摩措施；Liu 等的人工牛油果整机试验由人操控接近，当次未见明显下洗效应。Chat-PM 通过改变接近路径减小轻质物体的气流暴露。棉苗叶片的实测轨迹可帮助设计气流对照。

Bauer et al. report possible displacement outside the camera view and frequently restrain objects. Liu et al. observe no noticeable downwash in a manually positioned artificial-avocado trial. Chat-PM changes the approach to limit rotor-wash exposure. Measured cotton-leaf motion informs experimental controls.

文献 / Sources · [An Open-Source Soft Robotic Platform for Autonomous Aerial Manipulation in the Wild](https://proceedings.mlr.press/v270/bauer25a.html) · [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](https://doi.org/10.1002/adrr.202500003) · [Grasping Lightweight Objects With Chat-PM: A Rotorwash-Aware Motion Planning Method](https://doi.org/10.1109/LRA.2023.3325759) · [Wind-Induced Response Characteristics of Cotton Seedlings Under Multi-Rotor Plant-Protection UAV Downwash Airflow](https://doi.org/10.3390/agriculture16222513)

### 诊断实验 / Diagnostic experiment

在相机轨迹匹配的条件下交叉改变目标固定方式、遮挡和气流，独立记录目标世界坐标、机体位姿及实际接触时刻。比较末次观测保持、近匀速外推与动作条件预测。按遮挡时长报告位置误差，同时报告标称预测区间的覆盖率与宽度。

Match camera trajectories and vary target support, occlusion and airflow. Independently measure the target in world coordinates, vehicle pose and contact time. Compare last observation, near-constant velocity and action-conditioned prediction. Report error by occlusion duration along with interval coverage and width.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 冠层线索与操作部位 / Canopy cues and target parts | 候选区域召回率、目标部位匹配率、首次可辨距离 / Region recall, part matching accuracy, distance at first identification |
| 视差、遮挡与目标真运动 / Ego-motion and target motion | 世界系位置误差、误关联率、遮挡后恢复时间 / World-frame error, identity switches, reacquisition time |
| 接触时刻的状态预测 / State at contact time | 接触时刻误差、预测区间覆盖率及宽度 / Error at contact, prediction interval coverage and width |

### 关联文献与适用范围 / Related papers and their boundaries

- [Mapping canopy foliar functional traits in a mixed temperate forest using imaging spectroscopy](papers.md#paper-gravel2026) (2026) · 航空成像光谱与无人机树冠采样的叶片性状制图
- [The DeLeaves: a UAV device for efficient tree canopy sampling](papers.md#paper-deleaves) (2020) · DeLeaves 无人机冠层枝叶取样器
- [High-speed aerial grasping using a soft drone with onboard perception](papers.md#paper-softdrone) (2024) · 基于机载感知的软体无人机高速抓取
- [A hybrid bio-inspired visual servoing strategy for aerial grasping of static and moving targets](papers.md#paper-carvajal2026hybrid) (2026) · 面向静止与运动目标空中抓取的混合仿生视觉伺服
- [An Open-Source Soft Robotic Platform for Autonomous Aerial Manipulation in the Wild](papers.md#paper-softplatform) (2025) · 面向野外自主空中操作的开源软体机器人平台
- [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](papers.md#paper-avocado) (2026) · 视觉辅助的空中双臂牛油果采摘
- [Grasping Lightweight Objects With Chat-PM: A Rotorwash-Aware Motion Planning Method](papers.md#paper-zhang2023chatpm) (2023) · 考虑旋翼气流的轻物体抓取运动规划
- [Wind-Induced Response Characteristics of Cotton Seedlings Under Multi-Rotor Plant-Protection UAV Downwash Airflow](papers.md#paper-yang2026cotton) (2026) · 多旋翼植保无人机下洗气流作用下棉苗的风致运动响应

<a id="question-q2"></a>

## Q2 · 移动基座约束下的定向接触可达性 / Directional contact reachability under mobile-base constraints

**面对这个目标状态，机体和机械臂能否到达所需接触位姿？**

**Given the target state, can the base and arm attain the required contact pose?**

### 待检验的假设 / Hypothesis

一对等距悬停位姿可有截然不同的接触结果。检验目标预测误差、工具入射方向与整机扫掠净空如何共同改变允许伸臂的位置、姿态和时机。

Two equally distant hover poses can yield different outcomes. Test how prediction error, the required tool direction and swept-body clearance change where, at what attitude and when the arm can extend.

### 输出 / Output

可行的接近位姿与伸臂条件

Feasible approach poses and conditions for arm extension

### 研究范围 / Scope

沿用第一问的接触点及其预测区间，限定同一机型、一个工具和一道预接触至接触的短轨迹。可行域依赖平台的驱动形式和任务的方向公差。

Use the contact point and prediction interval from Q1. Fix the aircraft, tool and final approach segment. The feasible set depends on the actuation layout and the directional tolerance of the task.

### 文献证据 / Evidence from the literature

可达首先取决于方向。Zhang 等在同一抓取任务中观察到工具轴与接近速度方向不合导致碰撞；调整方向约束后完成抓取。Peng 等直接量化同一末端位置的可用方向，并以实机穿环检验受限空间运动。

Zhang et al. show a collision caused by misalignment of tool orientation and approach velocity, and successful grasping under revised directional constraints. Peng et al. quantify directional dexterity at fixed positions and demonstrate motion through a ring.

文献 / Sources · [An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](https://doi.org/10.1109/TMECH.2025.3550562) · [A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](https://doi.org/10.1038/s41467-024-55157-2)

全身规划已有实机基础。AeroGrab 用多视点生成六自由度抓取候选，并检查可达性和整机碰撞。Lee 等的全向平台在极端姿态能执行抓拉，但在特定推力分配设置下，侧向悬停时个别旋翼已接近饱和。几何净空和剩余控制能力需要分别判断。

AeroGrab generates six-DoF candidates from multiple views and checks whole-body feasibility. Lee et al. demonstrate large-angle manipulation but report near-saturation of individual rotors in sideways hover with a particular allocation. Clearance and remaining control authority are distinct tests.

文献 / Sources · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://aerograb.github.io/) · [Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](https://doi.org/10.1177/02783649251378195)

动力学和环境条件会改变可行判据。Tognon 等在管壁检测仿真中同时检查方向、避碰与动力学跟踪；Deng 等展示多类实机操作，并报告准静态力模型在抓取时出现推力预测偏差。值得量化的是目标预测误差怎样压缩可伸臂的窗口。

Tognon et al. test direction, collision and dynamic tracking in simulated pipe inspection. Deng et al. demonstrate several hardware tasks and identify thrust prediction errors under a quasi-static force model. This motivates measuring the extension window under target uncertainty.

文献 / Sources · [Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](https://doi.org/10.1109/LRA.2018.2803206) · [Whole-Body Integrated Motion Planning for Aerial Manipulators](https://doi.org/10.1109/TRO.2025.3626619)

### 诊断实验 / Diagnostic experiment

构造与目标距离相同、入射方向和障碍净空不同的起点。比较到点阈值、只检查末端逆解、整机路径检查，以及加入目标预测区间的检查。用独立执行结果统计错误放行率、错误拒绝率、方向误差及最小净空；再以真值目标替代预测，区分感知误差与规划误差。

Pair equidistant starts with different approach directions or clearance. Compare a distance threshold, endpoint inverse kinematics, whole-body path checks and checks with target uncertainty. Use independent execution outcomes to measure false admissions and rejections, angular error and minimum clearance. Substitute ground-truth targets to isolate perception errors.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 接触点与允许入射方向 / Contact point and approach direction | 接触位置及角误差、方向约束满足率 / Contact position and angle error, approach-cone satisfaction |
| 整机扫掠与障碍净空 / Whole-body path clearance | 分部件最小净空、整机无碰撞接触率 / Minimum clearance by component, collision-free contact rate |
| 伸臂条件与控制余量 / Arm extension and control margin | 可行性误判率、最小推力余量、有效伸臂窗口 / False-feasible rate, minimum thrust margin, feasible extension window |

### 关联文献与适用范围 / Related papers and their boundaries

- [An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](papers.md#paper-zhang2025endeffector) (2025) · 受限环境下面向空中机械臂末端的耦合运动规划
- [A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](papers.md#paper-peng2025continuum) (2025) · 面向杂乱与受限环境的灵巧柔顺空中连续体机械臂
- [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](papers.md#paper-singh2026aerograb) (2026) · 面向杂乱环境空中抓取的统一框架
- [Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](papers.md#paper-se3) (2026) · 基于鲁棒控制和全身规划的任意 SE(3) 位姿自主空中操作
- [Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](papers.md#paper-tognon2018control) (2018) · 面向任务约束空中操作的控制感知运动规划
- [Whole-Body Integrated Motion Planning for Aerial Manipulators](papers.md#paper-deng2025integrated) (2025) · 空中机械臂的全身一体化运动规划

<a id="question-q3"></a>

## Q3 · 接触与载荷变化下的机臂协同 / Base–arm coordination during contact and payload change

**接触、脱离和带载引起状态变化时，机体与机械臂怎样配合？**

**How should the base and arm coordinate through contact, detachment and loaded flight?**

### 待检验的假设 / Hypothesis

夹具接触物体、物体脱离支撑、载荷稳定转移到飞行平台，是不同的动力学事件。假设在相同末端任务下，依据接触状态和偏心负载重新分配机体与手臂的运动，可同时改善接触误差和抓后恢复。

Touch, detachment from a support and full load transfer are distinct dynamical events. For a fixed end-effector task, allocating motion using contact state and eccentric load may improve both contact accuracy and post-grasp recovery.

### 输出 / Output

接触稳定与抓后恢复策略

Strategies for stable contact and post-grasp recovery

### 研究范围 / Scope

从第二问筛出的可行位姿出发，研究一次接触、夹持与提离；限定末端运动、底层控制器和起始飞行条件。脱离原支撑与随后松爪卸载要分别记录。

Start at feasible poses from Q2. Study one touch–grasp–lift cycle with matched tool references, low-level control and initial flight conditions. Record detachment from the support separately from later gripper release.

### 文献证据 / Evidence from the literature

稳定接触可以在不同本体上实现。Zhan 等用固定探杆验证接触辅助估计与力保持。McArthur 等则用可反驱的两关节臂反复接触、离开白板。Liu 等在单关节臂上同时控制末端运动和表面法向力。三类试验所支持的机臂协调结论不同。

Zhan et al. demonstrate contact-aided estimation and force holding with a fixed probe. McArthur et al. repeatedly touch and leave a board using a backdrivable two-joint arm. Liu et al. regulate tool motion and normal force with an active joint. The embodiments support different claims about coordination.

文献 / Sources · [Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](https://doi.org/10.1109/ICRA57385.2026.11696434) · [Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](https://doi.org/10.1016/j.ifacol.2025.01.024) · [Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](https://doi.org/10.1109/LRA.2026.3748692)

抓后适应和载荷辨识已有直接对照。FlyAware 用抓前视觉先验和抓后适应调节控制；Baraban 等比较两个箱重的参数上升时间；早期 Lee 等估计了末节连同载荷的质量与沿末节的质心位置。估计器收敛、机体恢复和接触质量需要分别测量。

FlyAware combines pre-grasp visual priors and post-grasp adaptation. Baraban et al. compare parameter rise time for two masses. Lee et al. estimate mass and the combined link–payload CoM along the terminal link. Estimator convergence, vehicle settling and contact quality are separate observables.

文献 / Sources · [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](https://doi.org/10.1109/LRA.2026.3662562) · [Adaptive Parameter Estimation for Aerial Manipulation](https://doi.org/10.23919/ACC45564.2020.9147517) · [Control of an aerial manipulator using on-line parameter estimator for an unknown payload](https://doi.org/10.1109/CoASE.2015.7294098)

Yadav 等已用真机完成拾取、带载摆臂和释放。抓取与释放按预设时刻触发，论文报告全程跟踪误差。下一步可在等质量、不同抓点下，对齐真实脱离时刻，比较不同机臂动作分配引起的瞬态。

Yadav et al. demonstrate pickup, loaded arm motion and release on hardware. Events are scheduled and tracking errors cover the trajectory. Equal-mass trials with different grasps can isolate event-aligned transients under alternative base–arm allocations.

文献 / Sources · [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](https://doi.org/10.1109/TMECH.2024.3457806) · [Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](https://doi.org/10.1109/ICRA57385.2026.11696202)

### 诊断实验 / Diagnostic experiment

一组改变质量并保持抓点，另一组等质量但改变抓点与重心偏置；分别比较固定分配、仅飞控载荷补偿、事件触发的机臂分配。同步记录力、末端轨迹和机体姿态；分阶段报告接触峰值、提离后高度损失、超调和恢复时间。

Vary mass at a fixed grasp point, then vary the grasp point and CoM offset at equal mass. Compare fixed allocation, flight-only load compensation and event-triggered base–arm allocation. Synchronize forces, tool trajectory and base pose. Report peak contact force, height loss after lift-off, overshoot and settling time.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 接触、承载与脱离事件 / Contact, load transfer and release | 相位切换延迟、峰值接触力、误触发率 / Event latency, peak contact force, false triggers |
| 载荷质量与重心偏置 / Payload mass and centre of mass | 质量与重心估计误差、姿态峰值、推力饱和时长 / Mass and CoM error, peak attitude excursion, saturation duration |
| 机臂动作分配与抓后恢复 / Base–arm allocation and recovery | 接触力误差、末端漂移、抓后高度损失、恢复时间 / Force error, tool drift, post-grasp height loss, settling time |

### 关联文献与适用范围 / Related papers and their boundaries

- [Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](papers.md#paper-contactvio) (2026) · 接触感知机载估计与混合控制的空中操作
- [Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](papers.md#paper-q3-mcarthur-2024) (2024) · 利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制
- [Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](papers.md#paper-incmpc) (2026) · 欠驱动空中机械臂的接触感知增量模型预测控制
- [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](papers.md#paper-flyaware) (2026) · FlyAware 抓前视觉惯性参数估计与抓后适应
- [Adaptive Parameter Estimation for Aerial Manipulation](papers.md#paper-q3-baraban-2020) (2020) · 空中操作的自适应参数估计
- [Control of an aerial manipulator using on-line parameter estimator for an unknown payload](papers.md#paper-q3-lee-2015) (2015) · 未知载荷下空中机械臂的在线参数估计与控制
- [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](papers.md#paper-q3-yadav-2025) (2025) · 未知动态耦合力下空中机械臂的模块化自适应控制
- [Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](papers.md#paper-q3-deshmukh-2026) (2026) · 基于强化学习的欠驱动空中机械臂末端全局位姿控制
