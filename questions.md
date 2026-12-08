# 低空作业机器人的机臂协同抓取 / Coordinated aerial grasping

从空中发现目标到把它稳稳提起，机器人怎样认准夹持部位、选好抓取位置和方向，并在目标重量转由飞机承担时既稳住机身又抓牢目标？

From sighting a target overhead to lifting it clear, how can an aerial robot locate the grasp site, choose where and from which direction to grasp, and keep both the aircraft stable and the object secure as its weight transfers to the robot?

## 三个研究分支 / Three research branches

- [飞行接近中操作部位的逐级定位 / Coarse-to-fine localization of the grasp site during aerial approach](#question-q1)
- [面向抓取的接近方向与作业位姿选择 / Choosing the approach direction and working pose for a grasp](#question-q2)
- [载荷变化下的机臂协同与稳定提离 / Base–arm coordination for stable lifting under changing loads](#question-q3)

## 阶段之间传递的信息 / Information passed between stages

| 上游 / From | 下游 / To | 传递内容 / Handoff |
| --- | --- | --- |
| [Q1](#question-q1) | [Q2](#question-q2) | 目标实例、可夹持部位及其定位误差 / Target instance, grasp region and localization uncertainty |
| [Q2](#question-q2) | [Q3](#question-q3) | 接近方向、机身和手臂的抓取起始姿态，以及可供取出的空间 / Approach direction, initial base and arm pose, and space available for extraction |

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

## Q2 · 面向抓取的接近方向与作业位姿选择 / Choosing the approach direction and working pose for a grasp

**在抓住目标以前，飞机该从哪一侧靠近、停在哪里，手臂才够得着，夹爪才有空间合拢并把目标取出？**

**Before contact, from which side should the aircraft approach and where should it stop so the arm can reach, the fingers can close and the object has room to come out?**

### 待检验的假设 / Hypothesis

两个停位都能让夹爪碰到同一颗果实，却可能只有一个允许手指闭合并沿指定方向取出。拟检验把部位定位误差、臂的剩余行程和各部件与枝叶的间距一起纳入抓前选位，能否减少“够得着却取不出”的误判。

Two aircraft positions may both bring the gripper to a fruit but only one may leave room to close and extract it. Test whether selecting a pre-contact pose using grasp-site uncertainty, remaining arm travel and part-to-obstacle distances reduces false predictions of feasible extraction.

### 输出 / Output

接近方向、机身和手臂的抓取起始姿态，以及可供取出的空间

Approach direction, initial base and arm pose, and space available for extraction

### 研究范围 / Scope

在接触前作出选择。给定第一问的部位和误差区间、机型、夹具与指定取出方向。完整提取动作在此只用于检查几何可行性，验证时固定载荷条件。作业位姿指机身的位置、朝向及手臂的关节姿态。

Choose the pose before contact, given the site and uncertainty from Q1, robot, gripper and a prescribed extraction direction. Check the geometry of the intended extraction and hold the load condition fixed in validation. A working pose specifies the aircraft position and orientation and the arm configuration.

### 文献证据 / Evidence from the literature

Zhang 等的实机抓取对照表明，夹具朝向和接近速度方向不匹配可能引起碰撞。Peng 等在同一末端位置测量可用方向。两类结果支持把抓点、工具方向和后续动作分别纳入选姿。

Zhang et al. report a hardware collision when tool and approach-velocity directions were misaligned. Peng et al. quantify available orientations at a fixed tip position. These studies support separate checks for grasp location, tool direction and subsequent motion.

文献 / Sources · [An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](https://doi.org/10.1109/TMECH.2025.3550562) · [A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](https://doi.org/10.1038/s41467-024-55157-2)

AeroGrab 已用多视角抓取候选、逆运动学和整机碰撞检查筛选可执行抓取。Deng 等展示了抓取和拉动等多类全身轨迹规划。Guo 等还将语言指定的实例关联到可交互区域，并生成满足运动与动力学约束的轨迹。这些工作可直接作为选姿基线。

AeroGrab filters multiview grasps using inverse kinematics and whole-body collision checks. Deng et al. plan whole-body trajectories for grasping and pulling. Guo et al. ground language goals in instances and feasible interaction regions and generate kinodynamically feasible trajectories. These are baselines for pose selection.

文献 / Sources · [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](https://aerograb.github.io/) · [Whole-Body Integrated Motion Planning for Aerial Manipulators](https://doi.org/10.1109/TRO.2025.3626619) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](https://arxiv.org/abs/2609.39670)

Yang 等通过整机各部件与障碍物的几何模型选择路径，在真机穿环提起实验中记录避碰约束。Tognon 等在管道检测仿真中把碰撞和跟踪可行性一起用于筛除路径。两者为计算抓前可通过空间提供对照，各自的评价对象和验证条件见文献卡片。

Yang et al. use whole-body and obstacle geometry to plan paths and record collision constraints during a hardware ring-lift test. Tognon et al. screen paths for collisions and trackability in simulated pipe inspection. These studies provide comparators for assessing geometric access before grasping under their respective conditions.

文献 / Sources · [Whole-body motion planning and safety-critical control for aerial manipulation](https://arxiv.org/abs/2511.02342v3) · [Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](https://doi.org/10.1109/LRA.2018.2803206)

### 诊断实验 / Diagnostic experiment

固定目标形状、夹持部位与预期取出方向，改变枝条分布、飞机从哪一侧接近及手臂的伸展程度。比较只检查末端能否到达、沿路径检查各部件是否会碰撞、再纳入定位误差和可移动距离的三种选位方式。分别报告意外碰撞率、将受阻路线误判为可行的比例，以及沿预定路径无碰撞取出的比例，并用真实抓点复核定位误差的影响。

Fix target shape, grasp site and intended extraction direction while varying nearby branches, approach side and arm extension. Compare endpoint reachability, pathwise collision checks and checks that also account for localization uncertainty and available travel. Report unintended collision, false feasibility and passage through a clear extraction path. Repeat with the true grasp site to isolate localization error.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 从哪一侧伸手抓取 / Direction of approach | 可行接近方向、手指顺利进入和闭合的比例 / Admissible approach directions and rate of unobstructed finger entry and closure |
| 机体停位与避碰空间 / Aircraft placement and room to avoid obstacles | 旋翼、机身和机械臂与周围障碍物的最小距离，意外碰撞率 / Minimum distance from rotors, body and arm to nearby obstacles, and unintended collision rate |
| 夹持与取出方向的可用行程 / Available reach for grasp and extraction | 方向可用行程、误判为可行的比例、无碰撞取出通道是否存在 / Available directional travel, false-feasibility rate and existence of a collision-free extraction path |

### 关联文献与适用范围 / Related papers and their boundaries

- [An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](papers.md#paper-zhang2025endeffector) (2025) · 受限环境下面向空中机械臂末端的耦合运动规划
- [A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](papers.md#paper-peng2025continuum) (2025) · 面向杂乱与受限环境的灵巧柔顺空中连续体机械臂
- [AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](papers.md#paper-singh2026aerograb) (2026) · 面向杂乱环境空中抓取的统一框架
- [Whole-Body Integrated Motion Planning for Aerial Manipulators](papers.md#paper-deng2025integrated) (2025) · 空中机械臂的全身一体化运动规划
- [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](papers.md#paper-wholebodyvla2026) (2026) · 从局部全身视觉语言动作策略到跨场景作业点的空中操作
- [Whole-body motion planning and safety-critical control for aerial manipulation](papers.md#paper-yang2025safety) (2026) · 空中操作的全身运动规划与安全约束控制
- [Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](papers.md#paper-tognon2018control) (2018) · 面向任务约束空中操作的控制感知运动规划

<a id="question-q3"></a>

## Q3 · 载荷变化下的机臂协同与稳定提离 / Base–arm coordination for stable lifting under changing loads

**夹爪合拢以后，当目标的重量从支撑物转到飞机上，机身与机械臂怎样配合，才能既稳住飞行又不让目标滑脱？**

**After the jaws close and the object’s weight transfers from its support to the aircraft, how can the base and arm keep the aircraft stable and the object from slipping?**

### 待检验的假设 / Hypothesis

外形相同的两个目标可能重量不同，重量相同的目标也可能因重心到机身的水平距离不同而产生不同的倾覆力矩。载荷从支撑物转到夹爪时，机身可能高度下降或倾斜；手臂提起或收回又会改变载荷位置和加速度。拟检验飞控补偿与手臂运动的时序，如何共同影响机身稳定和物体在夹爪中的相对滑移。

Objects with the same appearance may differ in weight. Equal weights can also produce different tipping moments at different horizontal distances from the aircraft. As the gripper takes the load, the aircraft may lose altitude or tilt; lift and retraction also change the load position and acceleration. Test how the timing of flight compensation and arm motion affects both aircraft stability and object slip in the jaws.

### 输出 / Output

载荷变化与机身晃动、目标滑移的关系，以及同时维持机身平稳和夹持牢靠的机臂协同条件

How load transfer affects aircraft motion and object slip, and conditions for maintaining both flight and grasp stability

### 研究范围 / Scope

研究从已经夹住且可确认初始接触开始，到目标脱离支撑并稳定提起为止。沿用第二问给定的一组抓取姿态。用可重复释放的支撑装置固定释放条件，先隔离质量和重心的影响；枝条回弹或脱离阻力可另设对照。主要观测量为承重变化、机身姿态与高度、物体相对夹爪的运动。

Study the period from verified initial grasp through release from support and a stable lift. Use a grasp pose supplied by Q2. A repeatable support release isolates mass and centre-of-mass effects. Branch recoil and detachment resistance can be varied separately. Observe load transfer, aircraft attitude and altitude, and object motion relative to the fingers.

### 文献证据 / Evidence from the literature

Lee 等以六旋翼双关节臂进行质量及末节与载荷合成质心的估计。Baraban 等用两种质量的磁吸箱体测量抓后参数响应。两者说明载荷信息可由抓后观测补充；参数估计的响应时间与飞机恢复稳定所需的时间应分别统计。

Lee et al. estimated mass and a combined distal-link and payload centre of mass on a hexarotor with a two-joint arm. Baraban et al. measured the post-pickup response of parameter estimates for two box masses with magnetic attachment. These studies support using post-grasp information about load. Estimator response and aircraft settling require separate measurements.

文献 / Sources · [Control of an aerial manipulator using on-line parameter estimator for an unknown payload](https://doi.org/10.1109/CoASE.2015.7294098) · [Adaptive Parameter Estimation for Aerial Manipulation](https://doi.org/10.23919/ACC45564.2020.9147517)

Yadav 等在拾取约 0.2 kg、带载摆臂并释放的实飞中报告全过程高度跟踪误差。FlyAware 用抓前视觉和抓后反馈调整载荷相关估计并测试抓取与运输。可在这些载荷适应基线之外，同步记录承重过渡时目标相对夹爪是否滑动；全过程平均飞行误差不足以给出这项量。

Yadav et al. reported flight-height tracking over hardware pickup of an approximately 0.2 kg object, loaded arm motion and release. FlyAware combined visual information before grasping with load feedback after pickup and tested grasping and transport. These are load-adaptive comparators. Synchronized object-in-gripper displacement during transfer adds information that a trajectory-wide flight error cannot provide.

文献 / Sources · [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](https://doi.org/10.1109/TMECH.2024.3457806) · [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](https://doi.org/10.1109/LRA.2026.3662562)

AeroManip-VLA 对模拟任务中的物体脱落等事件作标注。AM-Bench 提供可更换控制接口和扰动条件的空中操作仿真任务。可以据此设计脱落与提离的观测指标，并为质量、重心及支撑解除时刻另设独立干预与真值。

AeroManip-VLA labels events such as object loss in simulated tasks. AM-Bench provides simulated aerial manipulation with configurable control interfaces and disturbances. They inform measurements of retention and lift; the proposed tests additionally require independent interventions and reference measurements for mass, centre of mass and support release.

文献 / Sources · [AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](https://arxiv.org/abs/2609.36915) · [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/)

### 诊断实验 / Diagnostic experiment

从同一机臂姿态夹住相同外形和表面材料的目标，固定夹持位置、初始夹持力和解除支撑的时刻，独立改变质量和重心的水平偏移。交叉比较飞控按固定载荷或按测得载荷补偿、手臂按固定时序或随承重过程提起。对齐支撑解除时刻，同时记录高度下降、倾角、恢复时间、目标相对夹爪的滑移及掉落。预先设定机身高度、倾角及物体滑移的允许范围，统计同时满足两者的试验比例。

Begin from the same base–arm pose with objects of matched shape and surface material. Hold grasp location, gripping force and support-release timing fixed while independently varying mass and horizontal centre-of-mass offset. Cross nominal versus load-informed flight compensation with fixed versus load-transfer-aware arm timing. Align measurements to support release. Record altitude loss, tilt, settling time, relative slip and drops, and the fraction of trials satisfying prespecified flight and retention criteria together.

### 主题与观测指标 / Topics and observables

| 主题 / Topic | 观测指标 / Observables |
| --- | --- |
| 目标重量何时转由飞机承担 / When the aircraft starts bearing the load | 承重起止判断误差、过早判为已承重的比例 / Timing error at load-transfer onset and completion, and premature full-support decisions |
| 重量与重心偏移引起的机身响应 / Aircraft response to weight and centre-of-mass offset | 提离后高度和姿态的最大偏差、恢复时间、等效载荷力或力矩的估计误差 / Peak post-lift altitude and attitude deviations, settling time and estimation error for the effective load force or moment |
| 稳住机身并抓牢目标 / Keeping the aircraft steady and the grasp secure | 机身稳定且持续持物的提离率、相对滑移量、掉落率、恢复时间 / Fraction of lifts with both stable flight and object retention, relative slip, drop rate and settling time |

### 关联文献与适用范围 / Related papers and their boundaries

- [Control of an aerial manipulator using on-line parameter estimator for an unknown payload](papers.md#paper-q3-lee-2015) (2015) · 未知载荷下空中机械臂的在线参数估计与控制
- [Adaptive Parameter Estimation for Aerial Manipulation](papers.md#paper-q3-baraban-2020) (2020) · 空中操作的自适应参数估计
- [Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](papers.md#paper-q3-yadav-2025) (2025) · 未知动态耦合力下空中机械臂的模块化自适应控制
- [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](papers.md#paper-flyaware) (2026) · FlyAware 抓前视觉惯性参数估计与抓后适应
- [AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](papers.md#paper-aeromanipvla) (2026) · AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略
- [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](papers.md#paper-ambench) (2026) · AM-Bench：模块化空中操作策略学习仿真基准
