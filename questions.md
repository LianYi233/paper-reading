# 三个递进的研究问题 / Three linked research questions

## 阶段之间传递的信息 / Information passed between stages

| 上游 / From | 下游 / To | 传递内容 / Handoff |
| --- | --- | --- |
| [Q1](#question-q1) | [Q2](#question-q2) | 目标实例、可夹持部位及其定位误差 / Target instance, grasp region and localization uncertainty |
| [Q2](#question-q2) | [Q3](#question-q3) | 机身与机械臂作业位姿、沿后续动作方向的调整余量 / Base and arm working poses and adjustment range along the next motion |

<a id="question-q1"></a>

## Q1 · 飞行接近中操作部位的逐级定位 / Coarse-to-fine localization of the grasp site during aerial approach

**从空中圈出一片树冠后，飞机越飞越近，怎么认准同一个枝果，并找到夹爪应落在哪里？**

**Starting from a crown seen overhead, how can a flying robot keep track of the same branch or fruit and locate where the jaws should close?**

### 待检验的假设 / Hypothesis

远景能辨出目标区域，近景能看清夹持细节。视角从俯视转为侧视时，局部外观可能更清楚，相邻枝果却更容易混淆。拟检验枝条连接关系、机体位姿和连续近景能否降低错认率，并估出可夹持部位相对夹爪的位置和误差。

Overhead views resolve a region, while close views reveal grasp geometry. As the camera moves from above to the side, the part can become clearer even as neighbouring fruit become harder to distinguish. Test whether branch connectivity, base pose and successive close views improve instance matching and estimates of grasp-site position and uncertainty.

### 输出 / Output

目标实例、可夹持部位及其定位误差

Target instance, grasp region and localization uncertainty

### 研究范围 / Scope

以指定树冠内的一个枝果为例。若远景分辨率只够识别树冠，就从首次能区分具体枝果的视角开始核验身份。光谱可用于选区；枝果摆动作为延迟定位的一个实验条件。

Study one branch or fruit within a designated crown. If overhead resolution only distinguishes crowns, verify instance identity from the first view in which individual targets are distinguishable. Spectra can guide region selection. Target motion is a test condition for localization under delay.

### 文献证据 / Evidence from the literature

Gravel 等把树冠尺度的航空光谱与冠顶叶样配对。DeLeaves 的野外取样记录了工具与冠层距离如何影响接近和枝条运动。两者给出了区域选择与局部取样两种尺度，可分别标注。

Gravel et al. paired crown-scale airborne spectra with leaf samples. DeLeaves field trials document how the tool’s stand-off affects access and branch motion. Together they motivate separate annotations at regional and sampling-site scales.

文献 / Sources · [Mapping canopy foliar functional traits in a mixed temperate forest using imaging spectroscopy](https://doi.org/10.1080/07038992.2025.2608440) · [The DeLeaves: a UAV device for efficient tree canopy sampling](https://doi.org/10.1139/juvs-2020-0005)

AeroGrab 在杂乱场景中通过多视角观测关联目标，Bauer 等在操作者点选后随接近更新抓点。牛油果采摘试验以果实位姿和固定偏移推算果梗位置。它们可用于比较在邻近枝果间保持实例身份、在已认准实例上定位夹持部位这两项能力。

AeroGrab associates targets across views in clutter. Bauer et al. update the grasp point during approach after an operator selects an object. An avocado-harvesting study infers the stem from fruit pose and a fixed offset. These offer comparators for matching instances and then locating a part on the matched instance.

文献 / Sources · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://aerograb.github.io/) · [An Open-Source Soft Robotic Platform for Autonomous Aerial Manipulation in the Wild](https://proceedings.mlr.press/v270/bauer25a.html) · [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](https://doi.org/10.1002/adrr.202500003)

Ubellacker 等给出了短时目标运动外推对照，移动目标试验使用动捕。HUGE-Bench 可参考其从高层指令查找目标的仿真任务；验证实际枝果身份和可夹持部位仍需近距真值。

Ubellacker et al. provide a baseline for short-term motion extrapolation. Their moving-target trials use motion capture. HUGE-Bench provides simulated search from high-level UAV instructions. Local ground truth is needed to evaluate real branch or fruit identity and grasp-site geometry.

文献 / Sources · [High-speed aerial grasping using a soft drone with onboard perception](https://doi.org/10.1038/s44182-024-00012-1) · [HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](https://doi.org/10.1007/978-3-032-37167-6_21)

### 诊断实验 / Diagnostic experiment

分别标注冠层、实例和可夹持部位，以独立近景或动捕记录部位真值。在同一接近轨迹上比较单帧近景、只用外观的跨视角匹配和加入结构与机体位姿的方法。交叉改变邻果密度、遮挡及固定或摆动条件，分开报告选错枝果的比例、选对后的定位误差及区间覆盖率。

Independently label crowns, instances and grasp sites, with close-range ground truth or motion capture for site position. Replay the same approach for single-frame localization, appearance-only matching and matching with structure and base pose. Vary neighbour density, occlusion and support motion. Report wrong-instance rate separately from localization error on correctly identified instances, with uncertainty coverage.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 从冠层选定候选区域 / Selecting a region within the canopy | 候选区域召回率、区域配准误差 / Candidate-region recall and registration error |
| 换视角时辨认同一枝果 / Matching the same branch or fruit across views | 错认相邻枝果的比例、遮挡后重认时间 / Neighbour-confusion rate and time to re-identify after occlusion |
| 可夹持部位与定位误差 / Grasp-site geometry and localization error | 部位定位误差、误差区间覆盖率及宽度、合爪时刻命中率 / Site localization error, interval coverage and width, grasp-site hit rate at closure |

### 关联文献与适用范围 / Related papers and their boundaries

- [Mapping canopy foliar functional traits in a mixed temperate forest using imaging spectroscopy](papers.md#paper-gravel2026) (2026) · 航空成像光谱与无人机树冠采样的叶片性状制图
- [The DeLeaves: a UAV device for efficient tree canopy sampling](papers.md#paper-deleaves) (2020) · DeLeaves 无人机冠层枝叶取样器
- [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](papers.md#paper-singh2026aerograb) (2026) · 面向杂乱环境空中抓取的统一框架
- [An Open-Source Soft Robotic Platform for Autonomous Aerial Manipulation in the Wild](papers.md#paper-softplatform) (2025) · 面向野外自主空中操作的开源软体机器人平台
- [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](papers.md#paper-avocado) (2026) · 视觉辅助的空中双臂牛油果采摘
- [High-speed aerial grasping using a soft drone with onboard perception](papers.md#paper-softdrone) (2024) · 基于机载感知的软体无人机高速抓取
- [HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](papers.md#paper-huge2026) (2026) · HUGE-Bench：面向无人机高层视觉语言动作任务的评测基准

<a id="question-q2"></a>

## Q2 · 抓取动作约束下的作业位姿选择 / Choosing working poses for a constrained grasp sequence

**同一个部位都够得着，飞机该停在哪儿、机械臂该怎样伸，才有空间夹住并把目标取出来？**

**When several poses reach the same site, where should the aircraft stop and how should the arm extend to close the jaws and withdraw the target?**

### 待检验的假设 / Hypothesis

机身停得远可以避开枝叶，机械臂却可能在抓住前就接近伸展极限。停得近能留下臂展，旋翼和连杆的净空又可能变小。拟检验在满足夹持方向后，沿下一步动作还剩多少行程、净空和推力，能否预测完整抓取的成败。

Standing off from foliage can leave the arm near full extension, whereas moving closer can reduce clearance around rotors and links. After satisfying the grasp orientation, test whether travel, clearance and thrust available along the next motion predict completion of the entire grasp.

### 输出 / Output

机身与机械臂作业位姿、沿后续动作方向的调整余量

Base and arm working poses and adjustment range along the next motion

### 研究范围 / Scope

采用第一问的实例、部位和误差区间，固定机型、夹具和一段对准、合爪、提离动作。作业位姿同时包含机身位姿和机械臂关节构型。方向行程以距离或角度计，推力余量单独计量。

Use the instance, site and error interval from Q1. Fix the aircraft, gripper and an align–close–withdraw sequence. A working pose includes both the aircraft pose and arm configuration. Express directional travel as distance or angle and record thrust margin separately.

### 文献证据 / Evidence from the literature

Zhang 等的实机抓取对照表明，夹具朝向和接近速度方向不匹配可能引起碰撞。Peng 等在同一末端位置测量可用方向。两类结果支持把抓点、工具方向和后续动作分别纳入选姿。

Zhang et al. report a hardware collision when tool and approach-velocity directions were misaligned. Peng et al. quantify available orientations at a fixed tip position. These studies support separate checks for grasp location, tool direction and subsequent motion.

文献 / Sources · [An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](https://doi.org/10.1109/TMECH.2025.3550562) · [A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](https://doi.org/10.1038/s41467-024-55157-2)

AeroGrab 已用多视角抓取候选、逆运动学和整机碰撞检查筛选可执行抓取。Deng 等展示了抓取和拉动等多类全身轨迹规划。Guo 等还将语言指定的实例关联到可交互区域，并生成满足运动与动力学约束的轨迹。这些工作可直接作为选姿基线。

AeroGrab filters multiview grasps using inverse kinematics and whole-body collision checks. Deng et al. plan whole-body trajectories for grasping and pulling. Guo et al. ground language goals in instances and feasible interaction regions and generate kinodynamically feasible trajectories. These are baselines for pose selection.

文献 / Sources · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://aerograb.github.io/) · [Whole-Body Integrated Motion Planning for Aerial Manipulators](https://doi.org/10.1109/TRO.2025.3626619) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670)

Lee 等在特定推力分配的侧向悬停中观察到个别旋翼接近饱和。Tognon 等在管道检测仿真中把动力学跟踪加入路径评价。拟在同一抓点实测初始余量与后续纠偏范围的关系，并记录限制来自关节、整机净空还是推力。

Lee et al. report near-saturation of individual rotors in sideways hover under a particular allocation. Tognon et al. include dynamic tracking in simulated pipe-inspection planning. Paired trials at one grasp site can test how initial margins predict later correction and identify the limiting joint, clearance or thrust constraint.

文献 / Sources · [Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](https://doi.org/10.1177/02783649251378195) · [Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](https://doi.org/10.1109/LRA.2018.2803206)

### 诊断实验 / Diagnostic experiment

在末端初始位姿、抓取部位和提离轨迹相同的条件下，改变机身停位和臂的伸展程度。比较只检查抓点逆解、检查整机无碰撞轨迹、再加入目标误差及方向余量的选姿方法。用实测可调整距离、错误放行率和完整提离率检验；以真值部位重跑，区分定位与构型选择的影响。

Hold initial tool pose, grasp site and withdrawal trajectory fixed while varying base pose and arm extension. Compare endpoint inverse kinematics, whole-body collision-checked plans, and selection using target uncertainty and directional margins. Measure available travel, false admission and successful withdrawal. Repeat with the ground-truth grasp site to isolate the effect of pose selection.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 抓取方向与后续动作 / Grasp direction and subsequent motion | 方向约束满足率、抓取与提离的位置和角度误差 / Directional constraint satisfaction and pose errors at grasp and withdrawal |
| 机身停位与整机净空 / Base placement and whole-body clearance | 各部件最小净空、全程无碰撞完成率 / Minimum clearance by component and collision-free completion rate |
| 沿后续动作方向的调整余量 / Adjustment range along the next motion | 方向剩余行程、可用推力、余量预测与实测偏差 / Remaining directional travel, available thrust and margin prediction error |

### 关联文献与适用范围 / Related papers and their boundaries

- [An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](papers.md#paper-zhang2025endeffector) (2025) · 受限环境下面向空中机械臂末端的耦合运动规划
- [A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](papers.md#paper-peng2025continuum) (2025) · 面向杂乱与受限环境的灵巧柔顺空中连续体机械臂
- [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](papers.md#paper-singh2026aerograb) (2026) · 面向杂乱环境空中抓取的统一框架
- [Whole-Body Integrated Motion Planning for Aerial Manipulators](papers.md#paper-deng2025integrated) (2025) · 空中机械臂的全身一体化运动规划
- [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](papers.md#paper-wholebodyvla2026) (2026) · 从局部全身视觉语言动作策略到跨场景作业点的空中操作
- [Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](papers.md#paper-se3) (2026) · 基于鲁棒控制和全身规划的任意 SE(3) 位姿自主空中操作
- [Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](papers.md#paper-tognon2018control) (2018) · 面向任务约束空中操作的控制感知运动规划

<a id="question-q3"></a>

## Q3 · 连续操作中的机臂协同与在线纠偏 / Base–arm coordination and online correction during sequential manipulation

**从对准到夹持、提离，手和目标越错越开时，什么时候动臂、动机身或一起动，什么时候该重新看一眼？**

**As the gripper drifts off target during alignment, grasping or withdrawal, when should the arm move, the base move, both move, or a new view be acquired?**

### 待检验的假设 / Hypothesis

相同的末端偏差，出现在微屈的手臂和将近伸直的手臂上，单独动臂可修正的范围不同。移动机身又会改变视角与整机净空。拟检验偏差的方向、目标定位可信度及剩余作业余量能否共同解释哪种纠偏动作能完成当前步骤。

For the same tool error, a bent arm and a nearly extended arm have different ranges of arm-only correction. Repositioning the aircraft also changes the viewing geometry and clearance. Test whether error direction, localization confidence and remaining margins jointly predict which correction completes the current step.

### 输出 / Output

按偏差、观测可信度和剩余余量选择纠偏动作

A correction choice based on error, observation reliability and remaining margins

### 研究范围 / Scope

从第二问给出的构型和余量出发，沿用同一对准、夹持、提离序列。覆盖接触前的目标偏移或遮挡，以及夹持后的接触或载荷变化。保持飞控内环、关节伺服和任务公差一致。

Start with a configuration and margins from Q2. Reuse the same alignment, grasp and withdrawal sequence. Include pre-contact displacement or occlusion and a post-closure change in contact or payload. Hold flight and joint controllers and task tolerances fixed.

### 文献证据 / Evidence from the literature

Flying Hand 用末端任务指令与全身预测控制配合完成多类操作。Guo 等用实测执行进度对齐异步生成的动作，并开展仿真和实机验证。两者为连续执行提供直接对照；本问题进一步测量在给定偏差下各类纠偏动作的可恢复范围。

Flying Hand pairs task-space commands with whole-body predictive control across several tasks. Guo et al. align asynchronous actions with measured progress and evaluate the system in simulation and on hardware. These provide baselines for sequential execution. Here the comparison concerns the recoverable range of each correction at a given error.

文献 / Sources · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670)

AIR-VLA+ 在 AIR-VLA 仿真基准上分别解码机身与机械臂动作，并使机身动作随任务阶段调整。Fly-by-Code 通过补充观测或物理探测诊断执行失败。前者可比较机臂分工，后者可比较重观测的作用，两者的评价条件应分别保留。

AIR-VLA+ uses separate arm and base decoders and stage-adaptive base actions on the AIR-VLA simulation benchmark. Fly-by-Code introduces extra observations or physical probes to diagnose execution failures. They inform comparisons of motion allocation and re-observation under their respective evaluation conditions.

文献 / Sources · [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](https://arxiv.org/abs/2606.12859) · [Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](https://arxiv.org/abs/2610.12549)

持续接触控制和载荷适应提供两类扰动对照。Liu 等在接触书写中同时跟踪末端运动和法向力；FlyAware 利用抓后反馈调整惯性参数；Tucker 等以载荷引导改进空中拾放。在相同低层控制下，可分别测量接触前目标偏移和抓后负载变化所需的机臂修正。

Liu et al. track tool motion and normal force during surface writing. FlyAware adapts to inertia using post-grasp feedback, and Tucker et al. use payload guidance for aerial pick-and-place. With matched low-level controllers, one can measure the base and arm corrections required for pre-contact target displacement and for post-grasp load changes.

文献 / Sources · [Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](https://doi.org/10.1109/LRA.2026.3748692) · [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](https://doi.org/10.1109/LRA.2026.3662562) · [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](https://arxiv.org/abs/2603.25038)

### 诊断实验 / Diagnostic experiment

分别改变偏差方向、大小以及初始余量，另设外观相似或短时遮挡引起的身份不确定条件。用配对试验实测单独动臂、移动机身、机臂联动或重观测后的结果，对比固定分工、仅按误差大小切换和按误差与余量选动作。记录每阶段恢复率、恢复时间、不必要重试和越界次数。

Vary error direction, magnitude and initial margin. Introduce similar neighbours or occlusion in separate identity-uncertainty trials. Use matched trials of arm-only, base-only and coordinated corrections and re-observation. Compare fixed allocation, an error-magnitude threshold, and selection using error and margins. Report recovery, time, unnecessary retries and constraint violations by phase.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 连续动作中的相对偏差 / Relative error across the grasp sequence | 相对位姿误差、偏差检出延迟、误触发率 / Relative pose error, detection delay and false triggers |
| 偏差方向与剩余调整能力 / Error direction and remaining correction capacity | 各方向可恢复偏差、关节或推力饱和时长 / Recoverable error by direction and duration of joint or thrust saturation |
| 动臂、动机、联动与重新观测 / Arm, base, coordinated motion and re-observation | 纠偏成功率、不必要重试率、恢复时间、最小净空 / Correction success, unnecessary retries, recovery time and minimum clearance |

### 关联文献与适用范围 / Related papers and their boundaries

- [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](papers.md#paper-flyinghand) (2025) · Flying Hand：末端中心的飞行机械臂遥操作及策略学习
- [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](papers.md#paper-wholebodyvla2026) (2026) · 从局部全身视觉语言动作策略到跨场景作业点的空中操作
- [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](papers.md#paper-airvlaplus) (2026) · AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作
- [Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](papers.md#paper-flybycode) (2026) · Fly-by-Code 空中操作的主动查看与物理探测
- [Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](papers.md#paper-incmpc) (2026) · 欠驱动空中机械臂的接触感知增量模型预测控制
- [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](papers.md#paper-flyaware) (2026) · FlyAware 抓前视觉惯性参数估计与抓后适应
- [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](papers.md#paper-pifly) (2026) · 让π飞起来：物理引导的VLA空中迁移
