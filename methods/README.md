# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/methods/) · [仓库首页 / Repository home](../) · [方法目录 / Browse families](#families) · [共用技术 / Shared techniques](#techniques) · [论文索引 / Paper index](#studies)

[![低空作业机械臂学习方法总图 / Learning methods for aerial manipulation](overview.svg)](https://lianyi233.github.io/paper-reading/methods/)

[中文矢量全图](https://lianyi233.github.io/paper-reading/methods/overview.svg) · [Full figure in English](https://lianyi233.github.io/paper-reading/methods/overview-en.svg)

每个方法节点按它直接决定的作业变量归入一类。飞行与观测方法选择航迹、停止位置或相机视角。末端操作方法选择抓放目标、末端动作或夹爪指令。机臂协同方法联合选择机体和末端动作，或显式考虑两者的可达性、时序或动力学耦合。同一篇论文可分别为多个方法提供证据。训练、数据和评测技术通过共用技术索引查阅。

Each method belongs to one family according to the decision it makes. Flight and observation methods select a flight path, stopping point or viewpoint. Tool methods specify a grasp or placement goal, tool action or gripper command. Coordination methods choose linked base and tool actions or explicitly account for their joint reachability, timing or dynamics. Papers can support multiple methods. The shared index covers training, data and evaluation.

默认采用自由展开的分支网络、小字号卡片与曲线连线。拖动节点移动位置，拖动任一连线调整弯曲方向。布局保存在当前浏览器。“适应”调整视野，“恢复默认布局”恢复初始排版，“导出当前布局 SVG”可保存排好的矢量图。

The default view uses a freely arranged branching network, compact type and curved connections. Drag nodes to reposition them and drag lines to bend them. The layout is saved in this browser. Fit frames the drawing, Reset layout restores the default, and Export layout as SVG saves your arrangement.

**2026-12-24** · 3 个方法领域 / families · 24 种方法 / methods · 33 条文献 / publications · 39 条方法关联 / method connections

文献取自论文原文与作者项目页。年份依所引版本记录，出版类型与实验条件在论文卡片上分别标明。一篇研究可以在多个环节提供证据，12 篇归入多种方法，共形成 50 条方法与论文的对应关系。

Sources are original publications and author project pages. Years follow the cited records. Each paper card identifies publication type and experimental setting. 12 studies contribute to more than one method, giving 50 method–paper assignments.

图谱有 21 条同分支方法连线和 18 条跨分支方法连线。“组合使用”表示论文把两种做法用在同一系统或流程中。“方法对照”指出两种做法在输入、输出或求解方式上的区别。每条线都附有说明和论文卡片，可据此核对原文是否做过直接实验比较。

The graph contains 21 within-family and 18 cross-family method links. “Used together” connects approaches combined in a reported system or workflow. “Method comparison” identifies a difference in inputs, outputs or procedure. Each connection cites paper cards where readers can check whether the authors ran a head-to-head experiment.

<a id="updates"></a>

## 🟠 2026-12-23 · 本次新增 / New additions

[在总图中查看 / Show on map](https://lianyi233.github.io/paper-reading/methods/#updates) · 9 篇论文 / papers · 6 个方法 / methods · 11 条关联 / links

橙底为新增方法，橙框为补入文献的已有方法。角标统计每个方法本次新增的论文。橙色连线为新增关联。日期对应收录时间，出版或修订信息见各论文卡片。

Orange fills mark new methods, outlines flag additional evidence, badges count added papers per method and orange lines mark new connections. Dates of publication or revision appear on each paper card.

- [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26) — [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc)
- [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26) — [末端位置残差估计 / Tool position residuals](#m-tip-state) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)
- [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26) — [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call)
- [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26) — [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection)
- [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26) — [接触力与阻抗学习 / Learned contact impedance](#m-force-learning)
- [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26) — [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection)
- [时序网络估计旋翼气流扰动下的连续臂末端位置 / Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](#p-cfcarm26) — [末端位置残差估计 / Tool position residuals](#m-tip-state)
- [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26) — [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior)
- [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26) — [视觉语言引导抓取对准 / Vision-language alignment](#m-visual-align)

<a id="coordination-science"></a>

## 机臂协同的科学问题与方法 / Science and methods of base–arm coordination

**感知不确定条件下的机臂动作分配 / Base–arm motion allocation under perceptual uncertainty**

在飞行与伸臂共同改变目标观测和动作可执行性的条件下，如何根据任务需求与执行反馈，选择并调整机体—机械臂的运动组合，使已学操作技能在新机位、新目标上可靠完成？

When flight and arm motion alter both target observations and action feasibility, how can task requirements and execution feedback determine a base–arm motion combination that transfers a learned manipulation skill to new viewpoints and targets?

同一夹爪轨迹可由不同的机体与关节运动实现。这些实现会留下不同的目标可见性、臂展余量和飞行状态，因此当前末端对准程度不足以决定后续操作能否成功。

Different combinations of base and joint motion can realize the same tool trajectory. They leave different target visibility, arm reach and flight states, so current tool alignment alone does not determine whether the next interaction will succeed.

先按谁决定机臂分工来分。任务规划器安排作业条件与阶段，显式求解器根据参考轨迹分配运动，联合策略直接给出飞行与操作指令。联合策略再按训练信号细分，具体动作接口见论文卡片。

Group methods by how coordination is decided. Task planners set conditions and stages, explicit solvers allocate motion from a reference, and joint policies predict flight and manipulation commands directly. Joint policies are subdivided by training signal. Paper cards report their action interfaces.

| 协同方法 / Mechanism | 输出 / Output |
| --- | --- |
| [作业条件与阶段协调 / Task conditions and stage coordination](#g-task-coordination) | 作业状态或技能的选择，以及可执行条件。 A selected operation state or skill and the conditions for execution. |
| [参考轨迹驱动的全身控制 / Reference-based whole-body control](#g-ee-allocation) | 满足任务参考的机体与关节指令，以及经反馈修正的轨迹。 Base and joint commands tracking the reference, including feedback-refined trajectories. |
| [联合机臂动作学习 / Learning joint base–arm actions](#g-joint-policy) | 策略直接输出飞行指令及操作指令。关节目标、夹爪开度等动作接口在论文卡片中单独标注。 The policy issues flight and manipulation commands together. Each paper card specifies the action interface, including joint or gripper commands. |

**与研究基础的关联 / Connections to the research background**

判断哪个观察或接近位置能提供足够的目标证据，并使后续抓取可执行。可用多视角目标、遮挡和相对空间关系形成任务相关状态。

Determine which observation or approach position provides sufficient target evidence and supports an executable grasp, using multiview target, occlusion and relative spatial information.

判断可复用的末端技能在当前机位还能执行多少，何时需要移机、调整关节或改变动作时序，并用实际执行反馈更新分配。

Determine how much of a reusable tool skill remains executable at the current base state, when base or joint motion and timing must change, and how execution feedback updates that allocation.

**拟研究方向 / Candidate direction**

研究切入点是用任务相关的视觉不确定性和执行能力预测来指导分配。应在相同任务、示范、控制器与动作预算下，检验其在未见目标和机位上的额外收益。

A candidate research direction is to guide allocation using task-relevant visual uncertainty and predicted execution capability. Test its added value on unseen targets and base poses with matched tasks, demonstrations, controllers and action budgets.

[AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb) · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand) · [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026) · [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus) · [Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26) · [Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)

<a id="g-task-coordination"></a>

### 作业条件与阶段协调 / Task conditions and stage coordination

输出作业点、可行抓姿、技能次序或进入操作阶段的条件。通过明确的任务与可行性约束，把飞行接近、观察、抓取和转移连接起来。

Outputs an operation site, feasible grasp, skill sequence or handoff condition. Explicit task and feasibility constraints connect approach, observation, grasping and transfer.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#g-task-coordination)

**输入 / Inputs**

语言目标、场景观测、机体及机械臂状态。

Language goals, scene observations, and vehicle and arm state.

**待研究的问题 / Research questions**

一个阶段的局部成功能否维持下一阶段的视觉与操作条件，需要结合连续任务检验。本文献分组中的阶段选择与连续动作执行可由不同模块完成。

Whether local stage success preserves visual and manipulation conditions for the next stage needs testing across complete tasks. Stage selection and continuous execution may be handled by different modules.

[从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program)

<a id="g-ee-allocation"></a>

### 参考轨迹驱动的全身控制 / Reference-based whole-body control

给定末端目标或整机参考轨迹，由显式求解器协调机体与关节运动。学习可用于修正候选轨迹、优化代价或预测动力学。

Given a tool goal or whole-body reference, an explicit solver coordinates the base and joints. Learning can refine trajectories, costs or dynamics.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#g-ee-allocation)

**输入 / Inputs**

末端目标或整机参考轨迹、本体状态及动力学模型。

Tool goals or whole-body references, proprioception and dynamics.

**待研究的问题 / Research questions**

可复用的操作轨迹需要适应飞行平台的跟踪能力。UMI-on-Air 的反馈引导依赖可求梯度的模型控制器，其策略更新与底层执行还存在时间尺度差异。

Reusable manipulation trajectories must match the aerial platform's tracking capability. UMI-on-Air uses gradients from a model-based controller, and policy updates occur on a different timescale from low-level execution.

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc)

<a id="g-joint-policy"></a>

### 联合机臂动作学习 / Learning joint base–arm actions

同一策略同时决定飞行与操作。分类只看被评估的联合策略如何学习动作。只用示范或教师动作监督的归入监督模仿学习。若任务回报直接参与策略优化，即使先做监督微调，也归入强化学习。

One policy determines both flight and manipulation. Classify the evaluated policy by its training signal. Demonstration or teacher targets alone give supervised imitation. Direct optimization of task return places the policy under reinforcement learning, even after supervised fine-tuning.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#g-joint-policy)

**输入 / Inputs**

视觉与本体观测、任务目标，以及模型支持的语言条件。

Visual and proprioceptive observations, task goals, and language conditioning where supported.

**待研究的问题 / Research questions**

固定任务、动作接口和低层控制器后，相比仅用示范监督，增加任务回报优化能否在相同抓取成功率下减小机体扰动、缩短作业时间或降低整机能耗？

With the task, action interface and low-level controller fixed, can return optimization beyond imitation reduce vehicle disturbance, completion time or energy use at a matched grasp success rate?

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [强化学习（RL） / Reinforcement learning (RL)](#m-rl)

| 归类 / Training | 代表工作 / Study | 策略与训练信号 / Policy and training signal | 动作接口 / Action interface |
| --- | --- | --- | --- |
| [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) | [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus) | 级联策略 · 专家动作流匹配监督 / Cascaded policy · flow matching on expert actions | 飞行速度与偏航角速度、关节角、夹爪状态 / Flight velocity, yaw rate, joint angles and gripper state |
| [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) | [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla) | 评测的 VLA 基线 · 遥操作示范监督 / Evaluated VLA baselines · teleoperation demonstrations | 飞行、机械臂关节与夹爪 / Flight, arm joints and gripper |
| [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) | [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026) | 局部 π₀.₅ 策略 · 合成示范监督微调 / Local π₀.₅ policy · SFT on synthetic demonstrations | 机体、机械臂和夹爪的联合动作序列 / Action sequences for the base, arm and gripper |
| [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) | [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly) | π₀ 策略 · 遥操作与合成数据监督微调 / π₀ policy · SFT on teleoperated and synthetic data | 机体相对运动与机腹夹爪指令 / Relative vehicle motion and underbody gripper command |
| [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) | [AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla) | VLA 策略 · 示范监督微调 / VLA policy · SFT on demonstrations | 三向飞行速度、偏航角速度和夹爪开度（五维） / Three flight velocities, yaw rate and gripper opening (5D) |
| [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) | [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26) | 视觉学生策略 · 行为克隆与 DAgger 教师标注 / Visual student · BC and DAgger with teacher labels | 总推力、机体角速度、机械臂关节与夹爪闭合指令 / Thrust, body rates, arm joints and gripper closure |
| [强化学习（RL） / Reinforcement learning (RL)](#m-rl) | [Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026) | 末端位姿跟踪策略 · PPO 回报优化 / Tool pose tracking policy · PPO return optimization | 机体加速度、角速度与机械臂关节目标 / Base acceleration, body rates and joint targets |
| [强化学习（RL） / Reinforcement learning (RL)](#m-rl) | [Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26) | 外环联合策略 · PPO 回报优化 / Outer-loop policy · PPO return optimization | 飞行参考与三个关节的位置目标 / Flight references and three joint position targets |

<a id="families"></a>

## 方法目录 / Browse by family

- [无人机飞行与观测 / UAV flight and observation](#f-flight) · 7 种方法 / methods · 12 篇论文 / papers
- [机械臂与末端操作 / Arm and end-effector manipulation](#f-arm) · 7 种方法 / methods · 11 篇论文 / papers
- [机臂协同作业 / Coordinated flight and manipulation](#f-coordination) · 10 种方法 / methods · 19 篇论文 / papers

### 对照阅读 / Comparative reading

从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。

Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.

- 保持动作接口一致，比较监督模仿与直接优化任务回报的区别。先看 AeroManip-VLA 的 BC 与 PPO 技能对照。 Hold the action interface fixed and compare imitation with return optimization using AeroManip-VLA’s BC and PPO skills. [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [强化学习（RL） / Reinforcement learning (RL)](#m-rl)
- 从场景中的语言目标追踪到局部机臂动作，比较逐层决策和动作预测各自使用的信息。 Trace a language goal from a scene to local whole-body actions and compare the inputs used at each level. [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph)

<a id="f-flight"></a>

## 无人机飞行与观测 / UAV flight and observation

决定无人机飞到哪里、何时停下、从哪里观察，或怎样调整机身运动。云台随飞行器取景，也属于这一类。抓取状态可以作为输入，所求动作仍可以只有飞行。

Determines flight, stopping or viewpoint commands, including gimbal motion for sensing. Grasp state can inform a flight-only decision.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-flight)

**分支内导航 / Methods in this family**

- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight)
- [对话消歧与航点更新 / Clarification and waypoint updates](#m-clarify)
- [绕飞搜索与视角选择 / Orbit search and view selection](#m-next-view)
- [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view)
- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight)
- [视觉语言引导抓取对准 / Vision-language alignment](#m-visual-align)
- [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection)

<a id="m-vla-flight"></a>

### 语言引导航迹与停止 / Language-guided flight and stopping

**归类依据与直接输出 / Decision output and classification**

机体航点、位移或停止信号。

Vehicle waypoint, displacement or stop signal.

由图像、指令及观测历史预测下一段飞行或终止时机。HUGE-Bench 的 Landing 在目标上方下降到指定高度并悬停。

Images, instructions and observation history determine the next flight segment or when to stop. Landing in HUGE-Bench ends in a hover at a prescribed altitude above the target.

**比较时关注 / What to compare**

核对停止触发后的动作、到达容差和人工确认。下降到目标上方悬停、落地与接触物体是不同的任务终点。

Check the stop action, arrival tolerance and human supervision. A hover above a target, touchdown and object contact are distinct endpoints.

**代表工作 / Representative studies**

- 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
- 2026 · [AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment](#p-aerovlaplusxu26)
- 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- 2026 · [AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](#p-aerialdialogue26)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 🟠 新增 / Added · 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)

**关联方法 / Related methods**

- [对话消歧与航点更新 / Clarification and waypoint updates](#m-clarify) · **组合使用 / Used together**. AerialVLA 在一次导航中交替选择更新航点和请求澄清。 Within one navigation episode, AerialVLA alternates waypoint updates with requests for clarification.
  - 2026 · [AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](#p-aerialdialogue26)
- [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · **方法对照 / Method comparison**. 一个以到达或停止为目标，另一个同时调节机体与云台以满足构图。 One policy aims to arrive or stop; the other also adjusts the gimbal to achieve a requested composition.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · **组合使用 / Used together**. 同一套 π₀ 飞行取放策略在长程实验中连续执行穿门、悬停和夹取。 The same π₀ aerial policy executes traversal, hover and pickup in a compositional mission.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **方法对照 / Method comparison**. HUGE 的 Landing 按到达指定悬停位置评价。局部操作交接还要满足操作所需的整机状态。 HUGE Landing measures arrival at a specified hover. Handoff to local manipulation additionally tests the whole-body state required for interaction.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **方法对照 / Method comparison**. 下降与悬停的飞行参考可以来自任务目标，也可以由检测到带载后的高度修正给出。 A flight reference can follow a hover objective or an altitude correction activated by detecting a grasped load.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 🟠 新增 / Added · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. Prompt2Fly 的行为树调用视觉语言导航技能，为磁吸拾取与转运提供飞行引导。 Prompt2Fly invokes visual navigation skills inside a behavior tree for magnetic pickup and delivery.
  - 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-flight) · [返回目录 / Families](#families)

<a id="m-clarify"></a>

### 对话消歧与航点更新 / Clarification and waypoint updates

**归类依据与直接输出 / Decision output and classification**

飞行前的一次询问，或更新后的三维航点。

A clarification request or an updated 3D flight waypoint.

AerialVLA 将带地理位置的历史俯视信息与对话结合，根据估计进度决定是向指挥员提问还是输出航点增量。

AerialVLA combines geographically grounded aerial observation history with dialogue and estimated progress to choose between asking the commander a question and emitting a waypoint increment.

**比较时关注 / What to compare**

检查回答来自谁、导航终点如何定义，以及发问能否减少走错方向。

Check who supplies the answer, how arrival is defined and whether asking resolves the route ambiguity.

**代表工作 / Representative studies**

- 2026 · [AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](#p-aerialdialogue26)

**关联方法 / Related methods**

- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **组合使用 / Used together**. AerialVLA 在一次导航中交替选择更新航点和请求澄清。 Within one navigation episode, AerialVLA alternates waypoint updates with requests for clarification.
  - 2026 · [AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](#p-aerialdialogue26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-clarify) · [返回目录 / Families](#families)

<a id="m-next-view"></a>

### 绕飞搜索与视角选择 / Orbit search and view selection

**归类依据与直接输出 / Decision output and classification**

下一处观察机位或绕飞方向。

The next camera-carrying vehicle position or orbit motion.

AeroGrab 先偏航扫视寻找场景，再围绕场景中心移动，以新的 RGB-D 观测暴露被遮挡的目标。候选抓姿是否可执行由后续筛选模块判断。

AeroGrab scans in yaw to find the scene, then orbits its center to reveal an occluded target in RGB-D observations. A later stage checks candidate grasps for feasibility.

**比较时关注 / What to compare**

分别检查目标是否入镜，以及后续是否产生可执行抓姿。

Measure target visibility separately from the availability of an executable grasp.

**代表工作 / Representative studies**

- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

**关联方法 / Related methods**

- [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · **方法对照 / Method comparison**. 两者都改变下一帧观测，观察目标分别来自待回答的问题和被遮挡的待抓物体。 Both change the next observation. One seeks evidence for a question and the other seeks a view of an occluded grasp target.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **组合使用 / Used together**. AeroGrab 绕飞显露目标后，抓取网络从相应图像区域提出候选抓姿。 AeroGrab reveals the target through orbital viewing, then proposes grasps from its image region.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. 整机筛选若找不到安全抓姿，系统继续绕飞采集新视角。 If full-body feasibility checks find no safe grasp, AeroGrab continues orbiting to collect new views.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中改变观察视角以诊断已执行的任务；AeroGrab 在真实作业环中寻找能看到目标的视角。 Fly-by-Code changes views in simulated diagnosis after execution. AeroGrab searches for informative target views during physical operation.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-next-view) · [返回目录 / Families](#families)

<a id="m-vla-view"></a>

### 机体与云台主动观测 / Active vehicle and gimbal control

**归类依据与直接输出 / Decision output and classification**

机体运动与云台角度，改变下一帧看到的内容。

Vehicle motion and gimbal angles that change the next observation.

由问题、观测指令或构图要求生成机体和相机的动作序列，下一帧观测再进入策略。

A question, observation instruction or framing request determines vehicle and camera actions, with subsequent views fed back to the policy.

**比较时关注 / What to compare**

检查是否分别控制云台和机体，以及任务以获取问题所需信息、满足画面构图还是到达位置计分。

Check independent gimbal and vehicle control, and whether evaluation measures information acquisition, framing or arrival.

**代表工作 / Representative studies**

- 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
- 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)

**关联方法 / Related methods**

- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **方法对照 / Method comparison**. 一个以到达或停止为目标，另一个同时调节机体与云台以满足构图。 One policy aims to arrive or stop; the other also adjusts the gimbal to achieve a requested composition.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [绕飞搜索与视角选择 / Orbit search and view selection](#m-next-view) · **方法对照 / Method comparison**. 两者都改变下一帧观测，观察目标分别来自待回答的问题和被遮挡的待抓物体。 Both change the next observation. One seeks evidence for a question and the other seeks a view of an occluded grasp target.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-view) · [返回目录 / Families](#families)

<a id="m-payload-flight"></a>

### 抓后飞行高度修正 / Payload-aware altitude guidance

**归类依据与直接输出 / Decision output and classification**

飞行动作的高度分量。夹爪开度与历史命令用来判断是否带载。

The altitude component of flight action, informed by aperture and recent gripper commands.

π, But Make It Fly 在动作生成时，根据抓取置信度在高度维施加引导，以补偿提起物体时的高度损失。该项可以与模型的飞行、夹爪联合动作分开分析。

During action generation, π, But Make It Fly applies a payload-dependent guidance term to the altitude dimension to counter height loss after pickup. This term can be examined separately from the full flight-and-gripper policy.

**比较时关注 / What to compare**

比较高度引导的作用、载荷判断来源和飞控仍需承担的跟踪任务。

Compare the role of altitude guidance, its payload indicator and the tracking still performed by flight control.

**代表工作 / Representative studies**

- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

**关联方法 / Related methods**

- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · **组合使用 / Used together**. π, But Make It Fly 生成飞行和夹爪指令时，使用近期抓取命令与实测开度形成高度引导项。 During joint flight-and-gripper action generation, π, But Make It Fly uses recent grasp commands and measured aperture to guide altitude.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **方法对照 / Method comparison**. 前者针对带载后的飞行高度，后者用目标平台的整机跟踪代价引导工具轨迹采样。 The first guides flight altitude after pickup. The second shapes tool trajectories using the deployment platform’s whole-body tracking cost.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **方法对照 / Method comparison**. 下降与悬停的飞行参考可以来自任务目标，也可以由检测到带载后的高度修正给出。 A flight reference can follow a hover objective or an altitude correction activated by detecting a grasped load.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 🟠 新增 / Added · [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · **方法对照 / Method comparison**. 载荷变化和伸臂都可能影响飞行。比较依据抓取结果调整高度与根据连续运动历史补偿扰动。 Contrast height correction after pickup with continuous compensation based on motion history.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-payload-flight) · [返回目录 / Families](#families)

<a id="m-visual-align"></a>

### 🟠 新增 / Added · 视觉语言引导抓取对准 / Vision-language alignment

**归类依据与直接输出 / Decision output and classification**

使指定目标逐步居中的飞行指令。

Flight commands for centering a specified target.

下视图像与任务描述共同指导小幅调整。可直接生成运动指令，也可先描述目标相对位置，再迭代调整。

Downward views and instructions guide small movements. Compare direct commands with iterative adjustments mediated by language.

**比较时关注 / What to compare**

区分图像居中、三维夹持部位对准与最终抓取。比较机载和机外推理的时延。

Measure image centering, 3D tool alignment and pickup separately. Track onboard versus offboard latency.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **方法对照 / Method comparison**. 比较下视图像居中与三维抓姿候选。目标位于画面中央时，夹爪仍可能缺少合适的接近方向。 Compare centering a target in the image with estimating feasible 3D grasps. Image centering alone leaves the approach direction unresolved.
  - 2026 · [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-visual-align) · [返回目录 / Families](#families)

<a id="m-arm-rejection"></a>

### 🟠 新增 / Added · 伸臂扰动下的飞行补偿 / Flight compensation for arm motion

**归类依据与直接输出 / Decision output and classification**

给定机械臂动作时的飞行控制指令。

Flight corrections under externally supplied arm motions.

ALMA 从状态和动作历史学习机体响应，并在训练时用语言模型生成困难臂轨迹。Wang 等学习共享耦合项，在线调整任务参数并观测剩余扰动。

ALMA learns from state and action histories and uses an LLM to generate challenging arm motions in training. Wang et al. combine a learned basis with online adaptation and disturbance observation.

**比较时关注 / What to compare**

固定臂轨迹和载荷，比较悬停及动态跟踪。机体偏差和夹爪偏差需要分别测量。

Hold arm trajectories and load fixed across hover and tracking tests. Measure base error and tool error separately.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
- 🟠 新增 / Added · 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **方法对照 / Method comparison**. 载荷变化和伸臂都可能影响飞行。比较依据抓取结果调整高度与根据连续运动历史补偿扰动。 Contrast height correction after pickup with continuous compensation based on motion history.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 🟠 新增 / Added · [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 前者给定臂动作后调整飞行，后者将预测的耦合偏差纳入机体与关节的联合跟踪。 Compare flight correction given arm commands with correcting a predictive model for joint base and arm tracking.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-arm-rejection) · [返回目录 / Families](#families)

<a id="f-arm"></a>

## 机械臂与末端操作 / Arm and end-effector manipulation

决定夹爪抓哪里、何时开闭、工具怎么移动或物体应放在哪里。输出位于末端或物体空间，机身和关节各应如何移动由后续环节决定。

Determines a grasp, gripper command, tool motion or placement goal in tool or object space. Allocation of vehicle and joint motion belongs to a later stage.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-arm)

**分支内导航 / Methods in this family**

- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site)
- [夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper)
- [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation)
- [视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement)
- [持物放置轨迹生成 / Held-object placement paths](#m-object-flow)
- [末端位置残差估计 / Tool position residuals](#m-tip-state)
- [接触力与阻抗学习 / Learned contact impedance](#m-force-learning)

<a id="m-site"></a>

### 目标定位与候选抓姿 / Target grounding and grasp proposals

**归类依据与直接输出 / Decision output and classification**

目标操作位置或候选夹爪位姿。

Object interaction position or candidate gripper poses.

AeroGrab 根据场景短语和物体描述定位目标，抓取网络从目标区域的 RGB-D 观测生成候选抓姿。AERMANI-VLM 用分割掩膜和深度为抓取或放置技能提供位置。

AeroGrab grounds a scene and object description, then proposes grasps from the target region in the RGB-D observation. AERMANI-VLM supplies positions to pick and place skills using masks and depth.

**比较时关注 / What to compare**

比较语言描述定位的是环境、物体还是抓取部位，以及深度怎样把二维掩膜转换为可执行的空间目标。

Check which part of a description identifies the scene, object or grasp site, and how depth turns an image mask into a spatial target.

**代表工作 / Representative studies**

- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

**关联方法 / Related methods**

- [绕飞搜索与视角选择 / Orbit search and view selection](#m-next-view) · **组合使用 / Used together**. AeroGrab 绕飞显露目标后，抓取网络从相应图像区域提出候选抓姿。 AeroGrab reveals the target through orbital viewing, then proposes grasps from its image region.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. 同一批视觉候选先看夹爪如何抓，再检查飞行器带臂接近时能否无碰到达。 Visual gripper candidates are subsequently checked for reach and whole-platform collision along the approach.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · **方法对照 / Method comparison**. 前者求夹爪接近并抓住对象的候选姿态，后者求满足语言描述的释放位置。 One estimates candidate gripper poses for pickup, the other a release location meeting the language description.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- [夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper) · **方法对照 / Method comparison**. 抓取网络估计夹爪应摆到哪里，二值策略判断夹爪此刻应开还是闭。 A grasp network estimates where to place the gripper, while a binary policy decides whether it should open or close now.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. AERMANI-VLM 用视觉定位结果为抓取和放置技能提供目标参数。 AERMANI-VLM grounds targets visually and supplies their locations to grasp and placement skills.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 🟠 新增 / Added · [视觉语言引导抓取对准 / Vision-language alignment](#m-visual-align) · **方法对照 / Method comparison**. 比较下视图像居中与三维抓姿候选。目标位于画面中央时，夹爪仍可能缺少合适的接近方向。 Compare centering a target in the image with estimating feasible 3D grasps. Image centering alone leaves the approach direction unresolved.
  - 2026 · [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-site) · [返回目录 / Families](#families)

<a id="m-vla-gripper"></a>

### 夹爪开闭预测 / Gripper opening and closing

**归类依据与直接输出 / Decision output and classification**

夹爪的开或闭。

A binary gripper command.

DroneVLA 依据图像和语言预测机载夹爪开闭。飞行接近由另一个模块完成。

DroneVLA uses an image and instruction to decide whether the aerial gripper should open or close. A separate module handles the approach.

**比较时关注 / What to compare**

区分仿真中的开闭预测、真机定位与实飞闭环抓取。

Distinguish simulated command predictions, real flight localization and closed-loop physical grasps.

**代表工作 / Representative studies**

- 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)

**关联方法 / Related methods**

- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **方法对照 / Method comparison**. 抓取网络估计夹爪应摆到哪里，二值策略判断夹爪此刻应开还是闭。 A grasp network estimates where to place the gripper, while a binary policy decides whether it should open or close now.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · **方法对照 / Method comparison**. DroneVLA 只预测夹爪开闭。另两项工作都用示范学习联合动作，π, But Make It Fly 同时控制飞行与夹爪，局部全身 VLA 还控制机械臂关节。 DroneVLA only predicts gripper closure. The two imitation policies also command flight. π, But Make It Fly adds flight to gripper control, while the local whole-body VLA also commands arm joints.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-gripper) · [返回目录 / Families](#families)

<a id="m-imitation"></a>

### 从示范预测末端运动 / Tool motion from demonstrations

**归类依据与直接输出 / Decision output and classification**

工具位姿序列及策略接口定义的夹爪动作。

A sequence of tool poses, with any gripper action defined by the policy interface.

从操作示范的观测和工具轨迹学习末端运动。Flying Hand 复用以末端为中心的接口，UMI-on-Air 从手持夹爪示范得到动作先验，Zhan 等将室内示范训练的扩散策略用于室外插入。

Learn tool motion from recorded observations and trajectories. Flying Hand reuses a tool-centered interface, UMI-on-Air starts from handheld-gripper demonstrations, and Zhan et al. use an indoor-trained diffusion policy for outdoor insertion.

**比较时关注 / What to compare**

把策略输出的末端轨迹和下游如何分配机体、关节运动分别记录。

Record the policy’s tool trajectory separately from the downstream allocation of base and joint motion.

**代表工作 / Representative studies**

- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

**关联方法 / Related methods**

- [持物放置轨迹生成 / Held-object placement paths](#m-object-flow) · **方法对照 / Method comparison**. 两者都能向跟踪器交付工具轨迹，轨迹分别由显式物体几何和示范训练的扩散策略产生。 Both deliver a tool path to a tracker. One computes it from object geometry, the other predicts it with a diffusion policy trained on demonstrations.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. 策略先给出末端运动。执行器分配机身与关节运动，以跟踪同一参考。 The policy supplies tool motion. The execution layer allocates base and joint motion to track that reference.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **组合使用 / Used together**. UMI-on-Air 先从手持示范学到工具轨迹分布，再在采样时加入目标平台的跟踪代价。 UMI-on-Air learns a tool-trajectory distribution from handheld demonstrations and uses the target platform’s tracking cost during sampling.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-imitation) · [返回目录 / Families](#families)

<a id="m-vlm-placement"></a>

### 视觉语言放置点定位 / Language-grounded placement goals

**归类依据与直接输出 / Decision output and classification**

释放位置或物体应达到的目标位姿。

A release position or target object pose.

AERMANI-PLACE 在图像上标出放置位置后借助深度恢复三维坐标。AeroPlace-Flow 从目标图像和深度估计物体满足语言要求时的放置构型。

AERMANI-PLACE marks a placement location in the image and recovers 3D coordinates from depth. AeroPlace-Flow estimates a language-consistent object placement configuration from a goal image and depth.

**比较时关注 / What to compare**

比较模型输出的几何量、后续规划器和实机释放误差，尤其区分预测落点与直接输出机臂动作。

Compare the predicted geometry, downstream planner and physical release error. A predicted placement point differs from direct arm or vehicle action.

**代表工作 / Representative studies**

- 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

**关联方法 / Related methods**

- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **方法对照 / Method comparison**. 前者求夹爪接近并抓住对象的候选姿态，后者求满足语言描述的释放位置。 One estimates candidate gripper poses for pickup, the other a release location meeting the language description.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- [持物放置轨迹生成 / Held-object placement paths](#m-object-flow) · **组合使用 / Used together**. AeroPlace-Flow 先生成目标构型，再用显式几何求物体到达该构型的运动。 AeroPlace-Flow generates the goal configuration before using explicit geometry to plan object motion toward it.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vlm-placement) · [返回目录 / Families](#families)

<a id="m-object-flow"></a>

### 持物放置轨迹生成 / Held-object placement paths

**归类依据与直接输出 / Decision output and classification**

已抓物体通往放置位姿的轨迹，以及对应的末端参考。

A path for the held object and its corresponding end-effector reference.

AeroPlace-Flow 依据放置目标和场景几何生成绕开障碍的持物轨迹，并把该轨迹交给跟踪控制器执行。

AeroPlace-Flow uses the placement goal and scene geometry to compute a collision-aware path for a held object, then passes it to a tracking controller.

**比较时关注 / What to compare**

阅读实验时区分起点已经持物、物体到位误差以及从头抓取的成功率。

Check whether each trial starts with the object already held and how placement error is measured.

**代表工作 / Representative studies**

- 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

**关联方法 / Related methods**

- [视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · **组合使用 / Used together**. AeroPlace-Flow 先生成目标构型，再用显式几何求物体到达该构型的运动。 AeroPlace-Flow generates the goal configuration before using explicit geometry to plan object motion toward it.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
- [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · **方法对照 / Method comparison**. 两者都能向跟踪器交付工具轨迹，轨迹分别由显式物体几何和示范训练的扩散策略产生。 Both deliver a tool path to a tracker. One computes it from object geometry, the other predicts it with a diffusion policy trained on demonstrations.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-object-flow) · [返回目录 / Families](#families)

<a id="m-tip-state"></a>

### 🟠 新增 / Added · 末端位置残差估计 / Tool position residuals

**归类依据与直接输出 / Decision output and classification**

相对名义运动学模型的末端位置修正量。

A correction to the nominal kinematic prediction of tool position.

对连续软臂，旋翼气流与形变会改变实际末端位置。可用时序网络回归偏差，也可用高斯过程修正静态模型，再将估计值用于规划。

Rotor flow and deformation shift a continuum tip. Temporal networks can learn residuals, while a Gaussian process can correct a quasi-static model used for planning.

**比较时关注 / What to compare**

考察位置估计的改善是否足以避免夹爪碰撞或抓空。注意软臂形变与刚性关节臂的误差来源不同。

Test whether improved estimates avert collisions or misses. A flexible arm deforms differently from a rigid jointed arm.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · [时序网络估计旋翼气流扰动下的连续臂末端位置 / Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](#p-cfcarm26)
- 🟠 新增 / Added · 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. 软臂抓取中，约束逆运动学确定可行终态，高斯过程修正末端预测。 Soft-arm grasping combines terminal configuration screening by constrained IK with corrected tip predictions.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- 🟠 新增 / Added · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. 修正的软臂末端预测用于整机规划，减少夹爪闭合时偏离目标的风险。 Corrected soft-arm tip predictions inform whole-body planning to reduce misalignment at closure.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-tip-state) · [返回目录 / Families](#families)

<a id="m-force-learning"></a>

### 🟠 新增 / Added · 接触力与阻抗学习 / Learned contact impedance

**归类依据与直接输出 / Decision output and classification**

末端接触法向的刚度和阻尼。

Stiffness and damping normal to a contact surface.

用接触过程中的轨迹和力反馈学习阻抗参数，在环境刚度未知时调整法向力。

Interaction trajectories and force feedback guide impedance selection when surface stiffness is unknown.

**比较时关注 / What to compare**

明确基座是否保持悬停，并同时报告力误差和机体响应。

Specify how the base is stabilized and measure both force error and base response.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 比较学习接触面法向阻抗和用 PPO 跟踪末端位姿。前者调整刚度和阻尼，后者联合给出飞行与关节目标。 Compare learning normal contact impedance with PPO for tool pose tracking. The former adjusts stiffness and damping, while the latter commands the vehicle and arm joints together.
  - 2026 · [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26)
  - 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-force-learning) · [返回目录 / Families](#families)

<a id="f-coordination"></a>

## 机臂协同作业 / Coordinated flight and manipulation

决定飞行与操作如何共同完成任务，包括同时输出两者的动作、分配末端运动、筛选整机可执行的姿态，以及安排飞行与操作之间的交接。区分多关节臂和仅带夹爪的机体。

Determines a joint action, a distribution of motion, a whole-body feasible configuration or the handoff between flight and manipulation. Evidence identifies whether the vehicle carries an articulated arm or just a gripper.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-coordination)

**分支内导航 / Methods in this family**

- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call)
- [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program)
- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl)
- [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc)

<a id="m-scene-graph"></a>

### 从飞行接近切换到操作 / Handoff from flight to manipulation

**归类依据与直接输出 / Decision output and classification**

既能飞抵、又能启动局部操作的交接状态。

A handoff state reachable in flight and suitable for starting the manipulation skill.

场景图解析语言指定的物体实例，根据任务构造交互区域，结合整机可行性选择交接状态。只有测得的机体位姿与运动满足条件，才启动局部 VLA。

A scene graph resolves the object instance specified by language. The system constructs a skill-specific interaction region, filters whole-body feasible handoff states and checks measured vehicle pose and motion before starting the local VLA.

**比较时关注 / What to compare**

核对地图怎样获得，并分别看找对物体、到达合适位姿和完成局部操作的成功率。

Check how the map is obtained and distinguish object grounding, feasible arrival and local execution outcomes.

**代表工作 / Representative studies**

- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

**关联方法 / Related methods**

- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **方法对照 / Method comparison**. HUGE 的 Landing 按到达指定悬停位置评价。局部操作交接还要满足操作所需的整机状态。 HUGE Landing measures arrival at a specified hover. Handoff to local manipulation additionally tests the whole-body state required for interaction.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **方法对照 / Method comparison**. 一个筛选可启动局部技能的交接状态，另一个从视觉候选中筛选可安全飞抵的抓取姿态。 One filters handoff states for initiating a skill. The other filters visual grasps for a safe aerial approach.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. 场景图解析实体与可交接区域，任务逻辑安排导航、启动局部 VLA 或恢复。 The scene graph grounds an instance and interaction region; mission logic schedules navigation, local VLA execution or recovery.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · **组合使用 / Used together**. 场景图先确定交接状态，局部 VLA 在该处向机身、关节和夹爪同时发送动作目标。 The scene graph establishes a handoff state; the local VLA there produces vehicle, joint and gripper targets.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-scene-graph) · [返回目录 / Families](#families)

<a id="m-active"></a>

### 整机可达的抓姿筛选 / Whole-body grasp feasibility

**归类依据与直接输出 / Decision output and classification**

同时满足机械臂可达性与机体接近条件的抓取方案。

A grasp feasible for both arm reach and vehicle approach.

AeroGrab 把视觉网络提出的抓姿变换到世界坐标，用逆运动学检验可达性，并检查接近过程中整机各部分与障碍物的距离。得分太低时继续观测。

AeroGrab transforms proposed grasps into world coordinates, tests kinematic reach and checks the approaching robot against obstacles. If all scores fall below the threshold, exploration continues.

**比较时关注 / What to compare**

比较抓姿的视觉得分与整机筛选后的得分，检查候选被淘汰的物理原因。

Compare visual grasp scores with the full-system scores and inspect which physical constraint rejects a candidate.

**代表工作 / Representative studies**

- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 🟠 新增 / Added · 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)

**关联方法 / Related methods**

- [绕飞搜索与视角选择 / Orbit search and view selection](#m-next-view) · **组合使用 / Used together**. 整机筛选若找不到安全抓姿，系统继续绕飞采集新视角。 If full-body feasibility checks find no safe grasp, AeroGrab continues orbiting to collect new views.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **组合使用 / Used together**. 同一批视觉候选先看夹爪如何抓，再检查飞行器带臂接近时能否无碰到达。 Visual gripper candidates are subsequently checked for reach and whole-platform collision along the approach.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **方法对照 / Method comparison**. 一个筛选可启动局部技能的交接状态，另一个从视觉候选中筛选可安全飞抵的抓取姿态。 One filters handoff states for initiating a skill. The other filters visual grasps for a safe aerial approach.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 🟠 新增 / Added · [末端位置残差估计 / Tool position residuals](#m-tip-state) · **组合使用 / Used together**. 软臂抓取中，约束逆运动学确定可行终态，高斯过程修正末端预测。 Soft-arm grasping combines terminal configuration screening by constrained IK with corrected tip predictions.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-active) · [返回目录 / Families](#families)

<a id="m-skill-call"></a>

### 飞行与操作技能编排 / Sequencing flight and manipulation

**归类依据与直接输出 / Decision output and classification**

跨飞行、抓取、放置等阶段的技能选择与次序。

Choice and order of skills across flight, grasping and placement.

视觉语言模型或语言规划器根据指令和任务状态，依次选择接近、取物、转移或放置技能，再由各技能实现运动。

A vision-language model or language planner selects approach, pickup, transfer or placement skills from the instruction and task state. Each skill implements its own motion.

**比较时关注 / What to compare**

检查技能清单中哪些动作已经写好，以及高层模型是否读取执行结果。

Check which skills are preimplemented and whether the high-level model reads their outcomes.

**代表工作 / Representative studies**

- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 🟠 新增 / Added · 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)

**关联方法 / Related methods**

- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **组合使用 / Used together**. 场景图解析实体与可交接区域，任务逻辑安排导航、启动局部 VLA 或恢复。 The scene graph grounds an instance and interaction region; mission logic schedules navigation, local VLA execution or recovery.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **组合使用 / Used together**. AERMANI-VLM 用视觉定位结果为抓取和放置技能提供目标参数。 AERMANI-VLM grounds targets visually and supplies their locations to grasp and placement skills.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · **方法对照 / Method comparison**. 一种办法逐步选择既有技能，另一种根据观察与探查结果修改可执行程序。 One approach repeatedly selects an existing skill; the other revises executable programs from observation and probing outcomes.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- 🟠 新增 / Added · [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **组合使用 / Used together**. Prompt2Fly 的行为树调用视觉语言导航技能，为磁吸拾取与转运提供飞行引导。 Prompt2Fly invokes visual navigation skills inside a behavior tree for magnetic pickup and delivery.
  - 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-skill-call) · [返回目录 / Families](#families)

<a id="m-task-program"></a>

### 跨阶段任务程序修订 / Revising multistage task programs

**归类依据与直接输出 / Decision output and classification**

安排飞行观察和物理交互的可执行程序。

An executable program that sequences flight observations and physical interactions.

语言模型生成调用机器人接口的任务程序。执行结果含糊时，模型另外生成观察或交互探查程序，在仿真中补充证据后修订原程序。

A language model writes a task program that calls robot APIs. When outcomes are ambiguous, it writes a separate program for visual inspection or interaction probes in simulation, then revises the task.

**比较时关注 / What to compare**

区分产生诊断信息的仿真过程与最终程序的实机执行，并比较误报完成和整次任务成功。

Distinguish simulated diagnosis from physical execution of the resulting program, and compare false completion with mission success.

**代表工作 / Representative studies**

- 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)

**关联方法 / Related methods**

- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **方法对照 / Method comparison**. 一种办法逐步选择既有技能，另一种根据观察与探查结果修改可执行程序。 One approach repeatedly selects an existing skill; the other revises executable programs from observation and probing outcomes.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- [绕飞搜索与视角选择 / Orbit search and view selection](#m-next-view) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中改变观察视角以诊断已执行的任务；AeroGrab 在真实作业环中寻找能看到目标的视角。 Fly-by-Code changes views in simulated diagnosis after execution. AeroGrab searches for informative target views during physical operation.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-program) · [返回目录 / Families](#families)

<a id="m-vla"></a>
<a id="m-base-gripper"></a>
<a id="m-joint-il"></a>

### 监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)

**归类依据与直接输出 / Decision output and classification**

根据专家或教师提供的动作标签，学习在每个观测状态下如何同时控制飞行与操作。

Learn coordinated flight and manipulation from expert or teacher action targets at each observation.

行为克隆（BC）学习复现示范动作。对预训练模型，可用示范做监督微调（SFT）。两者可以同时成立。即使示范来自强化学习教师，只要学生仅根据教师标注学习动作，仍归入本类。

Behavior cloning (BC) learns to reproduce demonstrated actions. Supervised fine-tuning (SFT) adapts a pretrained model and can implement BC. A student trained on teacher labels belongs here even when the teacher learned through reinforcement learning.

**比较时关注 / What to compare**

比较示范来源和覆盖的作业状态。AIR-VLA+ 预测飞行、关节和夹爪动作，π, But Make It Fly 预测飞行与夹爪动作。两者都从示范学习。

Compare demonstration sources and state coverage. AIR-VLA+ commands flight, arm joints and a gripper. π, But Make It Fly controls flight and a gripper. Both learn from demonstrations.

**代表工作 / Representative studies**

- 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

**关联方法 / Related methods**

- [夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper) · **方法对照 / Method comparison**. DroneVLA 只预测夹爪开闭。另两项工作都用示范学习联合动作，π, But Make It Fly 同时控制飞行与夹爪，局部全身 VLA 还控制机械臂关节。 DroneVLA only predicts gripper closure. The two imitation policies also command flight. π, But Make It Fly adds flight to gripper control, while the local whole-body VLA also commands arm joints.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **组合使用 / Used together**. π, But Make It Fly 生成飞行和夹爪指令时，使用近期抓取命令与实测开度形成高度引导项。 During joint flight-and-gripper action generation, π, But Make It Fly uses recent grasp commands and measured aperture to guide altitude.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **组合使用 / Used together**. 同一套 π₀ 飞行取放策略在长程实验中连续执行穿门、悬停和夹取。 The same π₀ aerial policy executes traversal, hover and pickup in a compositional mission.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **组合使用 / Used together**. 场景图先确定交接状态，局部 VLA 在该处向机身、关节和夹爪同时发送动作目标。 The scene graph establishes a handoff state; the local VLA there produces vehicle, joint and gripper targets.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. 可先输出工具目标再由控制器分配动作，也可让策略直接给出机体和关节目标。 The controller can allocate motion from tool targets, or the policy can directly predict both vehicle and joint targets.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 在相同的飞行与夹爪接口下，AeroManip-VLA 分别训练了模仿专家动作的 BC 技能与优化任务回报的 PPO 技能。另一项抓取研究用 PPO 训练教师，视觉学生仅接受监督更新。分类取决于被考察的策略。 With the same flight and gripper interface, AeroManip-VLA compares BC skills that imitate expert actions with PPO skills optimized for return. A separate grasping study uses PPO for the teacher and supervised updates for the visual student. The classification follows the policy being studied.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-joint-il) · [返回目录 / Families](#families)

<a id="m-wholebody-map"></a>

### 末端运动的机臂分配 / Allocating tool motion to base and arm

**归类依据与直接输出 / Decision output and classification**

共同实现末端目标的机体与关节命令。

Coordinated vehicle and joint commands that realize a tool target.

给定末端目标或预测轨迹，整机控制器求解机身与机械臂运动。Flying Hand 使用全身 MPC，AM-Bench 支持逆运动学与全身控制接口对照，软体臂抓取则把末端预测修正纳入规划。

Given a tool goal or predicted trajectory, a controller solves for base and arm motion. Flying Hand uses whole-body MPC. AM-Bench offers IK and whole-body interfaces. Soft-arm grasping incorporates corrected tip predictions into planning.

**比较时关注 / What to compare**

将策略生成末端参考的质量与执行器把参考转换为机体、关节运动的效果分开评估。

Evaluate tool reference generation separately from conversion of that reference into base and arm motion.

**代表工作 / Representative studies**

- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- 🟠 新增 / Added · 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- 🟠 新增 / Added · 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)

**关联方法 / Related methods**

- [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · **组合使用 / Used together**. 策略先给出末端运动。执行器分配机身与关节运动，以跟踪同一参考。 The policy supplies tool motion. The execution layer allocates base and joint motion to track that reference.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **组合使用 / Used together**. 整机控制器的跟踪代价及其梯度被反馈给生成器，改变随后要由机臂执行的轨迹。 The whole-body controller’s tracking cost and its gradient feed back into the generator to change the trajectory to be executed.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · **方法对照 / Method comparison**. 可先输出工具目标再由控制器分配动作，也可让策略直接给出机体和关节目标。 The controller can allocate motion from tool targets, or the policy can directly predict both vehicle and joint targets.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 两条路线都把末端目标落实为机体和关节运动。分别比较整机预测控制和强化策略加动力学估计内环。 Both convert a tool target into base and joint motion. Compare whole-body predictive control with a learned policy and an inner-loop dynamics estimator.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- 🟠 新增 / Added · [末端位置残差估计 / Tool position residuals](#m-tip-state) · **组合使用 / Used together**. 修正的软臂末端预测用于整机规划，减少夹爪闭合时偏离目标的风险。 Corrected soft-arm tip predictions inform whole-body planning to reduce misalignment at closure.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- 🟠 新增 / Added · [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · **组合使用 / Used together**. Deng 等保留解析规划器，用学习先验改善初值，并利用评价器筛选或修正规划结果。 Deng et al. retain the analytical planner, initialize it from a learned prior and use a critic to rank or refine its solutions.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
- 🟠 新增 / Added · [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 全身求解器可以执行末端动作参考。残差适配研究给定参考后，动力学模型随载荷变化如何更新。 One study executes a learned tool reference using whole-body MPC. The other adapts predictive dynamics under load changes given a reference.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-wholebody-map) · [返回目录 / Families](#families)

<a id="m-physics"></a>

### 控制反馈引导轨迹 / Whole-body-guided trajectory sampling

**归类依据与直接输出 / Decision output and classification**

经机臂联合跟踪代价修正、可供整机执行的末端轨迹。

A tool trajectory revised using the coupled platform’s tracking cost.

UMI-on-Air 把目标平台控制器的跟踪代价梯度反馈给扩散采样。手持示范给出动作先验，机体与关节的共同跟踪能力决定采样修正。

UMI-on-Air feeds the target controller’s tracking-cost gradient back into diffusion sampling. Handheld demonstrations provide the action prior, and the combined tracking capability of base and arm shapes the correction.

**比较时关注 / What to compare**

比较同一动作先验在有无整机代价反馈时的可执行性。

Compare feasibility with and without whole-body cost feedback for the same action prior.

**代表工作 / Representative studies**

- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

**关联方法 / Related methods**

- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **方法对照 / Method comparison**. 前者针对带载后的飞行高度，后者用目标平台的整机跟踪代价引导工具轨迹采样。 The first guides flight altitude after pickup. The second shapes tool trajectories using the deployment platform’s whole-body tracking cost.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · **组合使用 / Used together**. UMI-on-Air 先从手持示范学到工具轨迹分布，再在采样时加入目标平台的跟踪代价。 UMI-on-Air learns a tool-trajectory distribution from handheld demonstrations and uses the target platform’s tracking cost during sampling.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. 整机控制器的跟踪代价及其梯度被反馈给生成器，改变随后要由机臂执行的轨迹。 The whole-body controller’s tracking cost and its gradient feed back into the generator to change the trajectory to be executed.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- 🟠 新增 / Added · [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · **方法对照 / Method comparison**. Deng 等从抓取分阶段结果学习轨迹代价，UMI-on-Air 则用控制器跟踪代价引导扩散采样。 Deng et al. learn trajectory cost from grasp stages. UMI-on-Air uses controller tracking cost to guide diffusion sampling.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-physics) · [返回目录 / Families](#families)

<a id="m-rl"></a>

### 强化学习（RL） / Reinforcement learning (RL)

**归类依据与直接输出 / Decision output and classification**

根据任务回报优化联合策略，使飞行与操作动作共同改善任务结果。

Optimize the joint policy for task return so that flight and manipulation actions improve task outcomes together.

例如，近端策略优化（PPO）根据交互轨迹估计动作的优势，更新机体与机械臂的联合策略。若同一策略先模仿示范，再用 PPO 优化，也归入本类。

For example, proximal policy optimization (PPO) estimates action advantages from rollouts to update the joint policy. A policy initialized by imitation and then optimized with PPO belongs here.

**比较时关注 / What to compare**

核对奖励中包含的任务目标和惩罚项，并区分策略学习的收益与低层控制器的补偿效果。仅用奖励筛选示范、训练独立教师或评价结果，不算对当前策略做强化学习。

Inspect the reward terms and separate policy gains from low-level compensation. Filtering demonstrations, training a separate teacher or evaluating rollouts with rewards alone does not place the current policy here.

**代表工作 / Representative studies**

- 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)
- 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

**关联方法 / Related methods**

- [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · **方法对照 / Method comparison**. 在相同的飞行与夹爪接口下，AeroManip-VLA 分别训练了模仿专家动作的 BC 技能与优化任务回报的 PPO 技能。另一项抓取研究用 PPO 训练教师，视觉学生仅接受监督更新。分类取决于被考察的策略。 With the same flight and gripper interface, AeroManip-VLA compares BC skills that imitate expert actions with PPO skills optimized for return. A separate grasping study uses PPO for the teacher and supervised updates for the visual student. The classification follows the policy being studied.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. 两条路线都把末端目标落实为机体和关节运动。分别比较整机预测控制和强化策略加动力学估计内环。 Both convert a tool target into base and joint motion. Compare whole-body predictive control with a learned policy and an inner-loop dynamics estimator.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- 🟠 新增 / Added · [接触力与阻抗学习 / Learned contact impedance](#m-force-learning) · **方法对照 / Method comparison**. 比较学习接触面法向阻抗和用 PPO 跟踪末端位姿。前者调整刚度和阻尼，后者联合给出飞行与关节目标。 Compare learning normal contact impedance with PPO for tool pose tracking. The former adjusts stiffness and damping, while the latter commands the vehicle and arm joints together.
  - 2026 · [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26)
  - 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)
- 🟠 新增 / Added · [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 比较将学习残差加入预测模型和在联合策略的内环中补偿动力学误差。 Compare adapting the predictive model with compensating dynamics in the inner loop of a joint policy.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-rl) · [返回目录 / Families](#families)

<a id="m-execution-prior"></a>

### 🟠 新增 / Added · 执行反馈引导轨迹择优 / Execution-guided trajectory selection

**归类依据与直接输出 / Decision output and classification**

经抓取过程反馈筛选或修正的机臂轨迹。

A whole-body trajectory ranked or refined using grasp outcomes.

从优化器求解结果学习初值分布，再用接触、提离和完成信号评价轨迹。评价器既可为候选排序，也可提供可微优化代价。

Optimizer results refine a prior over trajectory initializations. A critic learns from contact, lift and completion to rank trajectories or provide a differentiable cost.

**比较时关注 / What to compare**

固定求解预算，对照仅改变初值、仅做结果排序和将评价器纳入优化的收益。

Match solver budgets and isolate the effects of initialization, ranking and differentiable optimization.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **方法对照 / Method comparison**. Deng 等从抓取分阶段结果学习轨迹代价，UMI-on-Air 则用控制器跟踪代价引导扩散采样。 Deng et al. learn trajectory cost from grasp stages. UMI-on-Air uses controller tracking cost to guide diffusion sampling.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- 🟠 新增 / Added · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. Deng 等保留解析规划器，用学习先验改善初值，并利用评价器筛选或修正规划结果。 Deng et al. retain the analytical planner, initialize it from a learned prior and use a critic to rank or refine its solutions.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-execution-prior) · [返回目录 / Families](#families)

<a id="m-residual-mpc"></a>

### 🟠 新增 / Added · 耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC

**归类依据与直接输出 / Decision output and classification**

经学习动力学修正的机体与关节跟踪指令。

Base and joint tracking commands from a corrected dynamics model.

利用历史状态预测机体和机械臂之间的耦合偏差。在线适配轻量解码器，在 MPC 预测时加入修正量。

A learned history model captures cross-coupled dynamics. A small decoder adapts online to correct whole-body MPC predictions.

**比较时关注 / What to compare**

同一参考轨迹下分析稳态与载荷释放瞬间的分项误差。跟踪结果只能说明给定轨迹的执行能力。

Separate steady tracking from payload-release transients on matched references. Tracking evaluates execution of a given trajectory.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · **方法对照 / Method comparison**. 前者给定臂动作后调整飞行，后者将预测的耦合偏差纳入机体与关节的联合跟踪。 Compare flight correction given arm commands with correcting a predictive model for joint base and arm tracking.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
- 🟠 新增 / Added · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. 全身求解器可以执行末端动作参考。残差适配研究给定参考后，动力学模型随载荷变化如何更新。 One study executes a learned tool reference using whole-body MPC. The other adapts predictive dynamics under load changes given a reference.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- 🟠 新增 / Added · [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 比较将学习残差加入预测模型和在联合策略的内环中补偿动力学误差。 Compare adapting the predictive model with compensating dynamics in the inner loop of a joint policy.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-residual-mpc) · [返回目录 / Families](#families)

<a id="techniques"></a>

## 共用技术索引 / Shared techniques

<a id="s-guided"></a>

### 跨本体示范与预训练迁移 / Cross-embodiment transfer

比较示范来源、原策略动作空间与目标平台。手持示范可提供工具动作先验，地面操作预训练也可迁移到飞行与夹爪联合策略。

Compare source demonstrations, pretrained action spaces and target platforms. Handheld examples can supply a tool-motion prior; ground manipulation pretraining can also transfer to a flight-and-gripper policy.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-guided)

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il)

- [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

<a id="s-teacher"></a>

### 特权教师与视觉蒸馏 / Privileged-teacher distillation

教师可使用仿真状态，学生仅凭部署时可得的视觉、本体观测和历史复现整机动作。

A teacher uses simulator observations and a student reproduces its whole-body actions using deployable vision, proprioception and history.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-teacher)

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il)

- [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

<a id="s-residual"></a>

### 学习策略的内环动力学补偿 / Inner-loop dynamics compensation

机臂策略给出联合指令后，动力学估计器在内环补偿跟踪误差。此项记录联合控制器的实现与对照。

After the policy commands the base and arm together, a dynamics estimator compensates tracking errors in the inner loop. This entry records an implementation and comparison for whole-body control.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-residual)

[强化学习（RL） / Reinforcement learning (RL)](#m-rl)

- [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

<a id="s-expert"></a>

### 脚本与策略生成示范 / Scripted and RL demonstrations

在并行仿真中用脚本或学得的子技能生成轨迹，按阶段、接触或成功事件筛选。

Generate simulated trajectories with scripts or learned subskills and filter using contact, stage or success events.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-expert)

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)

- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

<a id="s-digital-twin"></a>

### 真实场景合成观测 / Scene-based synthetic views

用真实场景重建渲染轨迹沿途的相机画面。HUGE-Bench 把三维高斯与碰撞网格对齐，其他工作用高斯场景补充飞行数据或合成机身与手腕视角。

Render camera observations along trajectories in reconstructed scenes. HUGE-Bench aligns Gaussian splats to a collision mesh. Other systems synthesize navigation data or paired body and wrist views.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-digital-twin)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il)

- [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

<a id="s-modular"></a>

### 跨本体策略对照评测 / Matched embodiment evaluation

固定任务后独立更换本体、控制器或策略，用成对的条件比较定位系统性能差异。

Hold the task fixed and vary the embodiment, controller or policy independently for matched comparisons.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-modular)

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)

- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

<a id="s-vla-evaluation"></a>

### 动作接口与任务评测 / Action-interface evaluation

在带图像和语言的空中任务上运行策略，记录其输出层级，并用任务阶段或执行结果检验飞行、操作与指令完成情况。

Evaluate policies on visual, language-conditioned aerial tasks. Record their action interface and score stages of flight, manipulation or instruction fulfillment.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-vla-evaluation)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)

- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)

<a id="s-task-metrics"></a>

### 分阶段任务评测 / Task-stage metrics

按空间、语义或长程指令分组，或标注释放、意外接触等事件，以识别任务在哪一段失败。

Group instructions by spatial, semantic or long-horizon demands, or label events to locate the stage of failure.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-task-metrics)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph)

- [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)

<a id="s-learned-dynamics"></a>

### 耦合效应与误差学习 / Learning coupling and prediction errors

比较误差发生在哪个环节。飞控可以补偿摆臂引起的扰动，运动学模型可以修正末端位置，预测控制器可以更新机臂动力学。

Compare what is corrected. Flight controllers compensate arm motion, kinematic models correct tip errors, and predictive controllers adapt coupled dynamics.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-learned-dynamics)

[伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · [末端位置残差估计 / Tool position residuals](#m-tip-state) · [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc)

- [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
- [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
- [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
- [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- [时序网络估计旋翼气流扰动下的连续臂末端位置 / Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](#p-cfcarm26)

<a id="studies"></a>

## 论文与实验证据 / Studies and experimental evidence

每篇论文只列一次。方法链接可返回对应的分支，原文链接指向期刊、会议、预印本或作者项目页。

Each paper appears once below. Method links lead back to the relevant branches. Source links open the publication or author project page.

<a id="p-compound26"></a>

### 🟠 新增 / Added · 2026 · 复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances

Meng Wang, Jindou Jia, Kexin Guo, Xiang Yu, Lei Guo · arXiv:2611.27048 · 11-20 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2611.27048>)

**方法 / Method**

将高阶耦合项分解为跨任务共享的基、状态项与任务参数。离线学习共享部分，在线调整任务参数，并由扰动观测器补偿剩余偏差。

High-order coupling is factored into a shared basis, state terms and task parameters. The shared component is learned offline. Online adaptation and a disturbance observer address changing conditions.

**实验证据 / Evidence** · 真机实验 / Hardware

搭载五自由度机械臂的真机在 200 g 带载悬停伸臂测试中，机体平均位置误差为 4.83 cm。该数值描述飞行平台，不能用作夹爪对准误差。

With a five-DoF arm moving under a 200 g load during hover, the mean base position error was 4.83 cm. This metric describes the aircraft. Gripper alignment requires its own measurement.

[伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-compound26)

<a id="p-activefly26"></a>

### 2026 · ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception

Weichen Zhang et al. · arXiv:2607.10180 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2607.10180>)

**方法 / Method**

视觉语言模型根据问题与初始画面生成观察计划，VLA 根据计划、当前图像和机体状态输出细粒度机体与云台动作，再用取得的观测序列作答。

A VLM plans an observation from a question and initial image. A VLA uses the plan, current view and UAV state to control the aircraft and gimbal, then the accumulated views support the answer.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

基准同时收录仿真与室内外实采轨迹，并分别评估问答、观察行为规划和细粒度控制。作者还在地面计算与飞行器协作的真机系统上部署了 ActiveFly。

Simulation and real indoor/outdoor trajectories support separate evaluations of answering, observation planning and motion control. The authors also deployed ActiveFly on a physical UAV with ground–air collaborative computation.

[机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-activefly26)

<a id="p-alma26"></a>

### 🟠 新增 / Added · 2026 · ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation

Jingyu Ru, Xiangyuan Xie, Lixuan Jin, Jian An, Xingming Zhang, Binghao Li, Siyu Wang, Xiang Zhou, Lei Yuan, Hongli Xu, Yang Yu · arXiv:2610.30810 · 10-22 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.30810>)

**方法 / Method**

训练时，大语言模型根据跟踪困难生成机械臂运动任务。策略从近期状态与动作学习飞行响应，部署时只输出飞行控制指令，机械臂指令由外部给定。

An LLM proposes challenging arm motions during training. Predictive supervision teaches a flight policy to infer responses from recent states and actions. Arm commands are supplied externally at deployment.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真与四自由度臂实飞。外部动捕下周期摆臂悬停的机体位置均方根误差为 3.17 cm，PID 为 15.55 cm。该对照只涉及飞行跟踪，未检验联合抓取决策。

Simulation and four-DoF arm flights. With motion capture and periodic arm motion, hover position RMSE was 3.17 cm versus 15.55 cm for PID. This comparison tests flight tracking only.

[伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-alma26)

<a id="p-zhanwild"></a>

### 2026 · 机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control

Yuanzhu Zhan et al. · arXiv:2609.30521 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.30521>)

**方法 / Method**

室内示范训练的扩散策略给出工具运动，机载激光惯性里程计和全身预测控制器支持户外执行。

An indoor-trained diffusion policy proposes tool motion, with onboard lidar–inertial odometry and whole-body predictive control for outdoor execution.

**实验证据 / Evidence** · 真机实验 / Hardware

实体平台的插入任务包括五次室内与三次室外试验。

The physical insertion evaluation includes five indoor and three outdoor trials.

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-zhanwild)

<a id="p-aerialdialogue26"></a>

### 2026 · AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue

Jinyu Chen, Hongyu Li, Zongheng Tang, Xiaoduo Li, Wenjun Wu, Si Liu · AAAI 2026 · 会议 / Conference · [原文 / Primary source](<https://ojs.aaai.org/index.php/AAAI/article/view/38878>)

**方法 / Method**

融合带地理位置的历史俯视观测与对话，根据估计的任务进度决定继续移动或发问，导航动作预测三维航点增量。

A georegistered history of overhead observations and dialogue informs progress estimation, which alternates between querying and predicting three-dimensional waypoint increments.

**实验证据 / Evidence** · 仿真 / Simulation

UNOD 导航评测以语言模型扮演回答询问的指挥员，成功条件是停止在目标邻域。该方法提供在线澄清指令的对照，任务终点为航迹终点。

In the UNOD navigation protocol, a language model plays the commander who answers queries, and success is stopping near the destination. The study provides a dialogue and trajectory-endpoint comparison.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [对话消歧与航点更新 / Clarification and waypoint updates](#m-clarify) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerialdialogue26)

<a id="p-aermaniplace26"></a>

### 2026 · AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators

Sarthak Mishra, Ritama Sanyal, Rishabh Dev Yadav, Wei Pan, Spandan Roy · arXiv:2606.14531 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.14531>)

**方法 / Method**

图像编辑模型按语言指令在场景图上标出放置位置。系统用深度将标记转换为三维坐标，在局部检查碰撞后规划下降和释放动作。输出为释放点，末端朝向没有单独预测。

An image editor marks the instructed placement location. Depth lifts the marker to metric coordinates, local collision checks refine it, and a top-down approach releases the object. The model specifies a release point rather than a full tool orientation.

**实验证据 / Evidence** · 真机实验 / Hardware

100 个室内任务评估放置点预测，作者报告成功率 87%。四自由度臂四旋翼在 25 次实体放置中完成 18 次；两组实验的分母和评价阶段不同。

The authors report 87% placement success on a 100-task indoor test set. A quadrotor with a four-DoF arm completed 18 of 25 physical placements. The two figures refer to separate evaluations.

[视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermaniplace26)

<a id="p-aermanivlm26"></a>

### 2026 · AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models

Sarthak Mishra, Rishabh Dev Yadav, Avirup Das, Saksham Gupta, Wei Pan, Spandan Roy · IEEE/RSJ IROS 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2511.01472>)

**方法 / Method**

预训练 VLM 读取机载画面、语言指令、执行历史和技能清单，每轮选一个离散技能。分割和深度估计给出抓取或放置位置，再由底层控制器执行。

A pretrained VLM uses onboard imagery, instructions, execution history and a skill list to choose one discrete skill per cycle. Segmentation and depth supply grasp or placement locations to the controllers that execute the skill.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者在仿真和室内真机上验证多步取放，展示从搜索紫色杯子一直到放上木桌的过程。被评估的是视觉语言模型指导的技能调用，飞行和机械臂的连续动作由预定义技能实现。

Simulation and indoor hardware tests cover multistep pick-and-place, including searching for a purple cup and placing it on a wooden table. The evaluated model selects skills. Their implementations provide continuous flight and manipulation commands.

[目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermanivlm26)

<a id="p-singh2026aerograb"></a>

### 2026 · 面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments

Shivansh Pratap Singh, Naveen Sudheer Nair, Samaksh Ujjawal, Sarthak Mishra, Soham Patil, Rishabh Dev Yadav, Spandan Roy · IEEE/RSJ IROS 2026 (author project) · 会议 / Conference · [原文 / Primary source](<https://aerograb.github.io/>)

**方法 / Method**

语言指令先定位场景与目标，抓取网络根据各视角的目标区域预测六自由度抓姿，再按机械臂可达性和整机碰撞条件筛选。

A language query identifies the scene and target. A grasp network proposes six-degree-of-freedom grasps from the target region in each view, filtered for arm reach and whole-body collisions.

**实验证据 / Evidence** · 真机实验 / Hardware

作者报告了杂乱桌面、经窗口接近目标和货架取物三种实机实验。

Hardware trials covered cluttered tabletops, approaches through windows, and objects on shelves.

[绕飞搜索与视角选择 / Orbit search and view selection](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-singh2026aerograb)

<a id="p-aeromanipvla"></a>

### 2026 · AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations

Rui Huang, Yanlin Mu, Lidong Li, Yucong Wang, Zichen Yan, Lin Zhao · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.36915>)

**策略与训练信号 / Policy and training signal** · VLA 策略 · 示范监督微调 / VLA policy · SFT on demonstrations

**动作接口 / Action interface** · 三向飞行速度、偏航角速度和夹爪开度（五维） / Three flight velocities, yaw rate and gripper opening (5D)

**方法 / Method**

图中归类的是利用示范微调的 VLA。论文另外比较行为克隆和 PPO 技能策略，二者可使用相同的五维动作接口。PPO 更新的是独立技能策略。

The map classifies the VLA fine-tuned on demonstrations. The study separately compares behavior-cloned and PPO skill policies using the same five-dimensional action interface. PPO updates the separate skill policy.

**实验证据 / Evidence** · 仿真 / Simulation

示范涉及下置夹爪和前伸关节臂两种构型；公开的策略对比分数集中于杂货取放任务。

Data generation covers an underslung gripper and a front-mounted articulated arm. Reported policy comparisons focus on grocery pick-and-place.

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeromanipvla)

<a id="p-aeroplaceflow26"></a>

### 2026 · AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow

Sarthak Mishra, Rishabh Dev Yadav, Naveen Nair, Wei Pan, Spandan Roy · IEEE/RSJ IROS 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2603.07744>)

**方法 / Method**

根据语言与 RGB-D 观测生成放置后的目标图像，恢复物体接触区域和三维几何，再优化持物轨迹以避开障碍。控制器协调机体和关节，跟踪由物体轨迹得到的末端参考。

A language instruction and RGB-D views condition an edited goal image. The system recovers contact geometry, optimizes a collision-aware trajectory for the held object, and tracks the derived tool references through coordinated base and joint motion.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

四旋翼搭载三自由度臂，在动捕室内对已抓稳的物体做放置实验；20 次中 15 次落在 5 厘米容差内。该数字衡量从持物状态开始的放置，不包含寻找并抓起物体。

A quadrotor with a three-DoF arm placed an already grasped object in a motion-capture lab. Fifteen of twenty attempts finished within 5 cm. The measured task starts with a held object and excludes initial search and grasp.

[视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · [持物放置轨迹生成 / Held-object placement paths](#m-object-flow) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeroplaceflow26)

<a id="p-aerovlaplusxu26"></a>

### 2026 · AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment

Peng Xu, Chengcheng Wang, Linbo Wang, Xiaoheng Deng, Shaohua Wan · arXiv:2612.03001 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.03001>)

**方法 / Method**

沿用 AeroVLA 的双视角、粗方位提示与飞行／停止接口，比较提示粒度与描述扰动，并把量化后的策略部署到 Jetson Orin NX。

Building on AeroVLA’s dual views, coarse bearing hints and motion/stop interface, this work tests prompt perturbations and deploys a quantized policy on a Jetson Orin NX.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

预先记录目标 GNSS 坐标，动作由操作员确认。两个实地环境共 16 次试飞，9 次在目标水平距离 5 米内由模型发起停止并悬停；该指标衡量目标接近。

Target coordinates were registered before flight and actions required operator confirmation. In 9 of 16 field trials, the policy issued a stop within 5 m horizontally and the aircraft hovered. This measures approach and stopping.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerovlaplusxu26)

<a id="p-aerovlaxu26"></a>

### 2026 · AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control

Peng Xu, Zhengnan Deng, Jiayan Deng, Zonghua Gu, Shaohua Wan · ECCV 2026 · 会议 / Conference · [原文 / Primary source](<https://xupeng23.github.io/AeroVLA/>)

**方法 / Method**

将前视、下视图像拼接，结合目标描述与粗方向提示，自回归输出前进、高度和偏航增量，并预测降落触发信号。早期预印本名为 AerialVLA。

A front/down image mosaic, target description and coarse bearing cue condition autoregressive predictions of forward, vertical and yaw increments plus a landing trigger. The preprint used the name AerialVLA.

**实验证据 / Evidence** · 仿真 / Simulation

原论文在 TravelUAV 已见与未见场景进行仿真比较，动作接口指向飞行器。项目页的连续控制演示也在仿真中运行。

The original work compares policies in seen and unseen TravelUAV environments. Its actions command the aircraft, and the continuous-control demonstration also runs in simulation.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerovlaxu26)

<a id="p-airvlaplus"></a>

### 2026 · AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots

Jianli Sun et al. · arXiv · Jun · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.12859>)

**策略与训练信号 / Policy and training signal** · 级联策略 · 专家动作流匹配监督 / Cascaded policy · flow matching on expert actions

**动作接口 / Action interface** · 飞行速度与偏航角速度、关节角、夹爪状态 / Flight velocity, yaw rate, joint angles and gripper state

**方法 / Method**

流匹配架构先解码机械臂运动，再以手臂特征和夹爪相对物体的视觉线索生成飞行动作。

A flow-matching architecture decodes manipulation first, then conditions flight actions on arm features and gripper–object visual cues.

**实验证据 / Evidence** · 仿真 / Simulation

论文在 AIR-VLA 仿真任务上比较双解码器及特征融合方式，报告的综合评分与任务成功率含义不同。

The decoder and fusion comparisons are on simulated AIR-VLA tasks. The aggregate benchmark score is distinct from task success.

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvlaplus)

<a id="p-airvla"></a>

### 2026 · AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation

Sun et al. · ICML · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v306/sun26an.html>)

**策略与训练信号 / Policy and training signal** · 评测的 VLA 基线 · 遥操作示范监督 / Evaluated VLA baselines · teleoperation demonstrations

**动作接口 / Action interface** · 飞行、机械臂关节与夹爪 / Flight, arm joints and gripper

**方法 / Method**

AIR-VLA 提供带语言指令的物理仿真任务与人工遥操作示范。图中归类的是使用示范训练或微调的联合动作基线。

AIR-VLA provides language-conditioned simulation tasks and human teleoperation data. The map classifies the joint policies trained or fine-tuned on these demonstrations.

**实验证据 / Evidence** · 仿真 / Simulation

ICML 论文报告 3,000 条仿真示范，评测覆盖机体运动、操作和高层规划。

The ICML paper reports 3,000 simulated demonstrations and evaluations of vehicle motion, manipulation and high-level planning.

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvla)

<a id="p-ambench"></a>

### 2026 · AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning

Wang et al. · CoRL · 会议 / Conference · [原文 / Primary source](<https://ambench.github.io/>)

**方法 / Method**

在相同任务上分别更换本体、动作接口、底层控制器和策略，结合脚本专家与分阶段成功条件开展配对比较。

Matched tasks vary embodiment, action interface, low-level controller and policy, alongside scripted experts and stage-specific success criteria.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

四种机臂配置、12 项任务的主要对比来自仿真。论文另以实机核验部分物理效应与学习流程。

The main comparisons across four aerial platforms and 12 tasks are simulated. Hardware validates selected physical effects and one learning pipeline.

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-ambench)

<a id="p-impedance26"></a>

### 🟠 新增 / Added · 2026 · 基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning

Zeming Zhang, Xu Tang, Yan Xiao, Dong Ye · International Journal of Micro Air Vehicles 18, e021 · 10-30 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.48130/mav-0026-0019>)

**方法 / Method**

沿接触面法向调节作用力。利用交互轨迹学习随时间变化的刚度与阻尼，无需预先确定接触模型参数。

Off-policy integral reinforcement learning estimates time-varying stiffness and damping along the surface normal from interaction trajectories, without prescribed contact parameters.

**实验证据 / Evidence** · 仿真 / Simulation

数值实验针对平面接触力调节，假设飞行基座稳定悬停。完整机臂耦合下的实飞力控仍待验证。

Numerical tests examine planar contact with a stabilized hovering base. Force control on a freely moving coupled system still requires hardware evaluation.

[接触力与阻抗学习 / Learned contact impedance](#m-force-learning) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-impedance26)

<a id="p-dronevla26"></a>

### 2026 · DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation

Fawad Mehboob, MoniJesu Wonders James, Amir Atef Habel, Jeffrin Sam, Miguel Altamirano Cabrera, Dzmitry Tsetserukou · HRI Companion 2026, 1135–1139 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1145/3776734.3794572>)

**方法 / Method**

机载 RGB 图像和目标指令输入轻量策略，由它预测机腹单自由度夹爪的开或闭。空间定位、接近航迹及面向人的运动另由感知与规划控制模块处理。

A lightweight policy reads an onboard RGB frame and target instruction and predicts an open or close command for a belly-mounted one-DoF gripper. Separate perception, planning and control modules handle positioning and approach.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

Unity 中的 10 次测试均预测对夹爪开闭。真实飞行评估了定位与导航；作者明确夹爪 VLA 未接入实机飞控闭环，此处没有实飞抓取或人机递交成功率。

The binary command was correct in ten Unity checks. Physical trials assessed localization and navigation. The authors state that the gripper VLA was outside the real flight loop, so no closed-loop physical grasp or handover rate was measured.

[夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-dronevla26)

<a id="p-flybycode"></a>

### 2026 · Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback

Jaewoo Lee et al. · arXiv:2610.12549 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.12549>)

**方法 / Method**

语言模型生成任务程序，并在仿真中另写观察或探查程序，补充执行证据后修改任务程序。

A coding agent generates a task program and separate simulated viewing or probing programs, then revises the task program from the additional evidence.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

六项仿真任务有成组反馈对照，经修订的程序还在实机演示了多阶段操作。

Paired feedback comparisons span six simulated tasks. Revised programs also execute multistage interactions on hardware.

[跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flybycode)

<a id="p-wholebodyvla2026"></a>

### 2026 · 从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation

Weixiang Guo, Rui Jin et al. · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.39670>)

**策略与训练信号 / Policy and training signal** · 局部 π₀.₅ 策略 · 合成示范监督微调 / Local π₀.₅ policy · SFT on synthetic demonstrations

**动作接口 / Action interface** · 机体、机械臂和夹爪的联合动作序列 / Action sequences for the base, arm and gripper

**方法 / Method**

场景图确定作业对象与可接近区域。合成示范训练的 π₀.₅ 同时读取机身和手腕图像，联合预测机体、手臂和夹爪动作，再按实测进度对齐动作段。

A scene graph identifies objects and feasible approach regions. A π₀.₅ policy trained on synthetic demonstrations reads body and wrist views, predicts joint base, arm and gripper actions, and aligns action chunks to measured progress.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

五类跨作业点任务在仿真中合计 21/50 成功；实体取瓶浇花任务为 2/5。系统使用已配准地图。

The system completed 21/50 simulated multi-site missions and 2/5 physical bottle-to-watering trials using a registered map.

[从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-wholebodyvla2026)

<a id="p-q3-deshmukh-2026"></a>

### 2026 · 基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning

Shlok Deshmukh, Javier Alonso-Mora, Sihao Sun · IEEE ICRA · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA57385.2026.11696202>)

**策略与训练信号 / Policy and training signal** · 末端位姿跟踪策略 · PPO 回报优化 / Tool pose tracking policy · PPO return optimization

**动作接口 / Action interface** · 机体加速度、角速度与机械臂关节目标 / Base acceleration, body rates and joint targets

**方法 / Method**

仿真中训练 PPO 策略输出机体加速度、角速度和关节目标，由增量非线性动态逆姿态控制和关节 PID 跟踪。

A PPO policy supplies base acceleration, body rates and joint targets to an incremental nonlinear dynamic inversion attitude controller and a joint PID loop.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

两自由度差动臂四旋翼完成带载位姿跟踪和推箱实飞，载荷下仍有末端位姿误差。

Flight tests on a quadrotor with a differential two-DoF arm cover loaded pose tracking and pushing. Residual pose errors persist under load.

[强化学习（RL） / Reinforcement learning (RL)](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-deshmukh-2026)

<a id="p-huge2026"></a>

### 2026 · HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks

Jingyu Guo et al. · ECCV 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2603.19822>)

**方法 / Method**

用真实场景配准的 3D 高斯与网格重建生成带子任务标注的飞行轨迹，对 OpenVLA、π₀、π₀.₅ 等策略分别检验目标识别、路径阶段完成与飞行避碰。

Aligned Gaussian splats and meshes of real sites support subtask-labeled flights and tests of OpenVLA, π₀ and π₀.₅ on process completion, terminal accuracy and collision avoidance.

**实验证据 / Evidence** · 仿真 / Simulation

四个数字孪生场景、八类任务包含道路与建筑巡检。Landing 在目标上方降至指定高度并悬停。另采集的 500 条真机建筑巡检轨迹用于训练数据对照，策略统一在仿真中评测。

Four digital twins and eight tasks include road and building inspection. Landing ends in a hover above the target. A training-data comparison uses 500 real inspection flights and evaluates all learned policies in simulation.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-huge2026)

<a id="p-coupled26"></a>

### 🟠 新增 / Added · 2026 · 机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation

Rishabh Dev Yadav, Samaksh Ujjawal, Shivansh Pratap Singh, Akshat Singh, Sihao Sun, Spandan Roy, Wei Pan · arXiv:2605.14805 · v1 05-14 → v3 12-16 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2605.14805>)

**方法 / Method**

从机体与关节的历史状态学习动力学模型未能解释的偏差。执行时固定非线性编码器，用贝叶斯更新调整线性解码器，将残差预测送入模型预测控制器（MPC）。

A history encoder models residuals across base and arm states. A Bayesian update adapts a linear decoder online, supplying corrected dynamics to model predictive control (MPC).

**实验证据 / Evidence** · 真机实验 / Hardware

四旋翼搭载两自由度机械臂，实飞测试包括 500 g 载荷释放。指标是机体位置、偏航和关节跟踪误差。未测视觉抓取成功率或整机节能。引文采用 12 月修订稿，文首注明 IEEE T-RL 已接收。

A quadrotor with a two-joint arm was tested in flight, including a 500 g payload release. Results cover base, yaw and joint tracking. Visual grasp success and task energy were not evaluated. The cited December revision reports acceptance by IEEE T-RL.

[耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-coupled26)

<a id="p-graspprior26"></a>

### 🟠 新增 / Added · 2026 · 执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping

Weiliang Deng, Zhengyang Dang, Yao Mu, Ximin Lyu · arXiv:2609.18153 · v1 09-16 → v2 10-22 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.18153>)

**方法 / Method**

保留解析轨迹优化器。用求解结果更新轨迹初值先验，再以接触、提离和任务完成反馈训练轨迹评价器，供候选排序或优化时使用。

An analytical optimizer refines initial trajectories drawn from a learned prior. A critic trained on contact, lift and completion can rank candidates or guide optimization through a differentiable cost.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真消融与三自由度 Delta 臂真机演示。状态估计使用动捕和惯性测量。轨迹评价器中的能量函数是优化代价，不能当作整机耗电量。

Simulation ablations and hardware demonstrations use a three-DoF Delta arm, with motion capture and IMU on hardware. The critic energy is an optimization score, distinct from electrical consumption.

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-graspprior26)

<a id="p-prompt2fly26"></a>

### 🟠 新增 / Added · 2026 · Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation

Miguel Gil-Castilla, Mrunal Sarvaiya, Guillermo Heredia, Anibal Ollero, Giuseppe Loianno · arXiv:2612.15907 · 12-09 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.15907>)

**方法 / Method**

大语言模型将运输指令分解为可响应执行反馈的行为树。视觉语言模型根据机载画面引导接近，系统依次完成磁吸对准、拾取和转运。

An LLM assembles a reactive behavior tree from transport skills. A vision-language model guides approach from onboard imagery before magnetic alignment, pickup and delivery.

**实验证据 / Evidence** · 真机实验 / Hardware

真机使用绳悬磁吸装置，物体顶部有金属板。可借鉴任务分解与视觉引导流程，未涉及独立多关节臂的动作分配。

Hardware uses a cable-suspended magnet and metal plates on the objects. The evidence concerns skill sequencing and visual guidance. The platform has no articulated arm.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-prompt2fly26)

<a id="p-rlest26"></a>

### 2026 · 以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty

Shivansh Pratap Singh et al. · arXiv:2606.16621 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.16621>)

**策略与训练信号 / Policy and training signal** · 外环联合策略 · PPO 回报优化 / Outer-loop policy · PPO return optimization

**动作接口 / Action interface** · 飞行参考与三个关节的位置目标 / Flight references and three joint position targets

**方法 / Method**

强化学习外环将六自由度末端目标映射为机臂联合指令，内环估计动力学误差并在跟踪时补偿。

An RL outer loop maps six-DoF tool targets to whole-body commands. An inner dynamics estimator compensates tracking errors.

**实验证据 / Evidence** · 真机实验 / Hardware

四旋翼搭载三自由度臂，在不同载荷下与 RL 加 PID、RL 加增量动态逆等内环进行了实机对比。

A quadrotor with a three-DoF arm was tested under varying loads against RL with PID and RL with INDI plus PID.

[强化学习（RL） / Reinforcement learning (RL)](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rlest26)

<a id="p-softgp26"></a>

### 🟠 新增 / Added · 2026 · 软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning

Aabhash Bhandari, Jason Wakim Richards, Miguel Fernandez-Cortizas, Holger Voos · arXiv:2612.15255 · 12-09 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.15255>)

**方法 / Method**

约束逆运动学选择终态构型，RRT* 规划避障路径，非线性 MPC 生成轨迹。高斯过程修正常曲率模型预测的软臂末端位置。

Constrained inverse kinematics selects the final configuration. RRT* finds a collision-free path and nonlinear MPC generates trajectories. A Gaussian process corrects the constant-curvature prediction of the soft arm tip.

**实验证据 / Evidence** · 仿真 / Simulation

全驱无人机与连续软臂的软件在环仿真。场景 A 中抓取从 1/5 提高至 4/5，场景 B 两组均为 5/5。改善与障碍布局有关，每组只有 5 次，尚无实飞结论。

Software-in-the-loop only, with a fully actuated UAV and a continuum arm. Grasps improved from 1/5 to 4/5 in scene A and stayed at 5/5 in B. Each condition had five attempts.

[末端位置残差估计 / Tool position residuals](#m-tip-state) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-softgp26)

<a id="p-cfcarm26"></a>

### 🟠 新增 / Added · 2026 · 时序网络估计旋翼气流扰动下的连续臂末端位置 / Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation

Niloufar Amiri, Houman Masnavi, Farrokh Janabi-Sharifi · arXiv:2609.28716 · 09-23 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.28716>)

**方法 / Method**

用应变参数化的运动学模型估计连续臂末端位置，再由连续时间神经网络（CfC）根据历史观测预测三维残差。

A strain-based kinematic model gives the nominal tip position. A closed-form continuous-time network (CfC) estimates its 3D residual from temporal data.

**实验证据 / Evidence** · 实采数据 / Field data

实采停桨和悬停数据。独立测试实验中五个随机种子的定位 RMSE 为 22.00 ± 1.70 mm。指标反映位置估计精度，未测闭环抓取成功率。

Real rotor-off and hover measurements. Test RMSE was 22.00 ± 1.70 mm over five seeds. The endpoint is position estimation. Closed-loop grasp success was not tested.

[末端位置残差估计 / Tool position residuals](#m-tip-state) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-cfcarm26)

<a id="p-cinepilot26"></a>

### 2026 · UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?

Xiangdong Li, Jianli Sun, Sibing Wei, Siyao Liu, Changtao Miao, Jian Di, Deyi Ji, Yonglin Tian · arXiv:2611.39384 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2611.39384>)

**方法 / Method**

把航拍指令、视觉历史和机体状态映射到六维动作块，联合预测机体三向位移与偏航、云台俯仰与相对偏航。分项度量运镜完成、主体在画和指定构图。

Filming instructions, image history and vehicle state condition six-dimensional action chunks for base translation and yaw plus gimbal pitch and yaw. Metrics separate camera motion, subject retention and requested framing.

**实验证据 / Evidence** · 仿真 / Simulation

九种策略在十幅仿真地图共用 2,460 个闭环测试案例。即使主体仍在画面中，指定构图也可能随运动丢失；验证对象是机体与相机。

Nine policies share 2,460 closed-loop test cases across ten simulated maps. Subjects can remain visible even when the requested framing is lost. The tested embodiment is an aircraft with a camera gimbal.

[机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-cinepilot26)

<a id="p-umionair"></a>

### 2026 · UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies

Harsh Gupta et al. · ICRA 2026 · 会议 / Conference · [原文 / Primary source](<https://umi-on-air.github.io/>)

**方法 / Method**

从手持夹爪示范学习扩散策略，在推理时用目标平台的轨迹跟踪代价梯度调整动作采样。

A diffusion policy learns from handheld demonstrations. At inference, gradients of the target controller’s tracking cost guide the action samples.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者比较多种仿真任务，并在带四关节臂的六旋翼上测试插销及柠檬取放，实飞用动捕定位。

Simulation studies span several tasks. Physical insertion and lemon pick-and-place use a four-joint arm on a hexarotor with motion capture.

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-umionair)

<a id="p-casevlm26"></a>

### 🟠 新增 / Added · 2026 · 视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping

VVS Viswa Kiran, Aashish Sahu, Siddanth Bhogoju, R. Prasanth Kumar · IEEE CASE · 08 (conference) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/CASE69030.2026.11704162>)

**方法 / Method**

用仿真数据对视觉语言模型进行 LoRA 适配。利用下视图像，比较直接预测运动指令与以语言为中介的逐步对准。

Simulation data support LoRA adaptation of vision-language models. Downward imagery guides either direct motion commands or iterative alignment mediated by language.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真和真机均有验证，推理使用机外 GPU。作者公开摘要未明确多关节臂的联合动作接口，按视觉对准证据收录。

Simulation and hardware experiments use offboard GPU inference. The authors describe visual alignment without specifying joint action outputs for an articulated arm.

[视觉语言引导抓取对准 / Vision-language alignment](#m-visual-align) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-casevlm26)

<a id="p-partialgrasp26"></a>

### 2026 · 部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations

Jiaye Jin et al. · arXiv:2610.00404 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.00404>)

**策略与训练信号 / Policy and training signal** · 视觉学生策略 · 行为克隆与 DAgger 教师标注 / Visual student · BC and DAgger with teacher labels

**动作接口 / Action interface** · 总推力、机体角速度、机械臂关节与夹爪闭合指令 / Thrust, body rates, arm joints and gripper closure

**方法 / Method**

特权教师用 PPO 学习抓取和提离。图中归类的是视觉学生，它根据双视角点云、观测历史和本体状态模仿教师，先用行为克隆训练，再对学生访问的状态追加教师标注并进行监督更新。

A privileged teacher learns grasping and lifting through PPO. The mapped visual student uses dual-view point clouds, history and proprioception. It first clones the teacher, then receives supervised updates using teacher labels at student-visited states.

**实验证据 / Evidence** · 仿真 / Simulation

主要结果使用仿真锁定与载荷模型。跨模拟器补充试验包括原生接触，文中没有报告实机抓持保持率。

Main trials use virtual latching and a payload model. Additional cross-simulator tests include native contact. Physical retention rates were not reported.

[监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-partialgrasp26)

<a id="p-pifly"></a>

### 2026 · 让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation

Tucker et al. · arXiv · Mar · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2603.25038>)

**策略与训练信号 / Policy and training signal** · π₀ 策略 · 遥操作与合成数据监督微调 / π₀ policy · SFT on teleoperated and synthetic data

**动作接口 / Action interface** · 机体相对运动与机腹夹爪指令 / Relative vehicle motion and underbody gripper command

**方法 / Method**

以地面操作预训练的 π₀ 为起点，加入数字场景的导航训练和载荷约束引导的流匹配动作采样。

A ground-pretrained π₀ policy adds navigation training on reconstructed scenes and payload-guided flow sampling for aerial interaction.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

实飞使用机腹夹持装置，体现的是飞行器带夹爪的迁移；装置没有独立的多关节手臂。

Physical tests use a body-mounted gripper. The transfer concerns a flying gripper without an independently articulated arm.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · [监督模仿学习（BC/SFT） / Supervised imitation (BC/SFT)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pifly)

<a id="p-flyinghand"></a>

### 2025 · Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning

He et al. · RSS · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2504.10334>)

**方法 / Method**

操作者或模仿策略指定工具运动，全身模型预测控制器把同一参考分解为飞行和关节指令。

A human or imitation policy commands tool motion. A whole-body predictive controller converts the same reference into flight and joint commands.

**实验证据 / Evidence** · 真机实验 / Hardware

全驱六旋翼配四自由度臂完成多种实物操作，论文分别演示遥操作和策略执行。

Experiments use a fully actuated hexarotor with a four-DoF arm and report both teleoperated and policy-driven tasks.

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flyinghand)

[返回方法目录 / Back to families](#families) · [仓库首页 / Repository home](../)
