# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/methods/) · [仓库首页 / Repository home](../) · [三维对照 / Compare configurations](#compare) · [语言与恢复 / Language and recovery](#roles) · [方法目录 / Browse families](#families) · [共用技术 / Shared techniques](#techniques) · [论文索引 / Paper index](#studies)

[![低空作业机械臂学习方法总图 / Learning methods for aerial manipulation](overview.svg)](https://lianyi233.github.io/paper-reading/methods/)

[中文矢量全图](https://lianyi233.github.io/paper-reading/methods/overview.svg) · [Full figure in English](https://lianyi233.github.io/paper-reading/methods/overview-en.svg)

每个方法节点按它直接决定的作业变量归入一类。飞行与观测方法选择航迹、停止位置或相机视角。末端操作方法选择抓放目标、末端动作或夹爪指令。机臂协同方法联合选择机体和末端动作，或显式考虑两者的可达性、时序或动力学耦合。同一篇论文可分别为多个方法提供证据。训练、数据和评测技术通过共用技术索引查阅。

Each method belongs to one family according to the decision it makes. Flight and observation methods select a flight path, stopping point or viewpoint. Tool methods specify a grasp or placement goal, tool action or gripper command. Coordination methods choose linked base and tool actions or explicitly account for their joint reachability, timing or dynamics. Papers can support multiple methods. The shared index covers training, data and evaluation.

默认采用自由展开的分支网络、小字号卡片与曲线连线。拖动节点移动位置，拖动任一连线调整弯曲方向。布局保存在当前浏览器。“适应”调整视野，“恢复默认布局”恢复初始排版，“导出当前布局 SVG”可保存排好的矢量图。

The default view uses a freely arranged branching network, compact type and curved connections. Drag nodes to reposition them and drag lines to bend them. The layout is saved in this browser. Fit frames the drawing, Reset layout restores the default, and Export layout as SVG saves your arrangement.

**2026-12-30** · 3 个方法领域 / families · 26 种方法 / methods · 42 条文献 / publications · 45 条方法关联 / method connections

其中 38 篇研究空中作业，涵盖仿真、分系统和整机实验。另有 4 篇标为“地面对照”，供比较语言理解、纠错和执行方式，不计入飞行验证。

The 38 aerial studies include simulations, subsystem tests and integrated experiments. The 4 studies marked “Ground comparison” illustrate language use, recovery and execution. They do not count as flight validation.

文献取自论文原文与作者项目页。年份依所引版本记录，出版类型与实验条件在论文卡片上分别标明。一篇研究可以在多个环节提供证据，16 篇归入多种方法，共形成 68 条方法与论文的对应关系。

Sources are original publications and author project pages. Years follow the cited records. Each paper card identifies publication type and experimental setting. 16 studies contribute to more than one method, giving 68 method–paper assignments.

图谱有 26 条同分支方法连线和 19 条跨分支方法连线。“组合使用”表示论文把两种做法用在同一系统或流程中。“方法对照”指出两种做法在输入、输出或求解方式上的区别。每条线都附有说明和论文卡片，可据此核对原文是否做过直接实验比较。

The graph contains 26 within-family and 19 cross-family method links. “Used together” connects approaches combined in a reported system or workflow. “Method comparison” identifies a difference in inputs, outputs or procedure. Each connection cites paper cards where readers can check whether the authors ran a head-to-head experiment.

<a id="updates"></a>

## 🟠 2026-12-30 · 本次新增 / New additions

[在总图中查看 / Show on map](https://lianyi233.github.io/paper-reading/methods/#updates) · 6 篇论文 / papers · 2 个方法 / methods · 4 条关联 / links

橙底为新增方法，橙框为补入文献的已有方法。角标统计每个方法本次新增的论文。橙色连线为新增关联。日期对应收录时间，出版或修订信息见各论文卡片。

Orange fills mark new methods, outlines flag additional evidence, badges count added papers per method and orange lines mark new connections. Dates of publication or revision appear on each paper card.

- [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado) — [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site)
- [空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector](#p-fault21) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery)
- 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep) — [任务部位与路径约束 / Part and path constraints](#m-task-constraints)
- 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26) — [视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [任务部位与路径约束 / Part and path constraints](#m-task-constraints)
- 地面对照 / Ground comparison · [CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](#p-clarim26) — [视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site)
- 地面对照 / Ground comparison · [AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models](#p-apvlm) — [视角选择与主动补看 / Choosing the next view](#m-next-view)

[Agent 调用 VLA 与技能编排 / Agents invoking VLAs and other skills](#s-agent-vla) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-agent-vla)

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
| [联合机臂动作学习 / Learning joint base–arm actions](#g-joint-policy) | 区分飞行与独立臂关节共同输出、飞行只配夹爪两类接口。仅预测末端目标并由求解器分配动作的策略归入全身控制。 Separate flight with arm joint targets from flight with a gripper alone. A solver allocating a tool target belongs to reference-based whole-body control. |

**与研究基础的关联 / Connections to the research background**

判断哪个观察或接近位置能提供足够的目标证据，并使后续抓取可执行。可用多视角目标、遮挡和相对空间关系形成任务相关状态。

Determine which observation or approach position provides sufficient target evidence and supports an executable grasp, using multiview target, occlusion and relative spatial information.

判断可复用的末端技能在当前机位还能执行多少，何时需要移机、调整关节或改变动作时序，并用实际执行反馈更新分配。

Determine how much of a reusable tool skill remains executable at the current base state, when base or joint motion and timing must change, and how execution feedback updates that allocation.

**拟研究方向 / Candidate direction**

改变指定部位可以检验系统是否使用任务信息。为判断在线语言推理的贡献，显式规划器也应得到等价的部位和操作约束。比较恢复策略时固定感知、技能、控制器和时间预算，区分抓前补看与抓后故障。

Changing the requested part tests the use of task information. To isolate online language reasoning, give explicit planners equivalent part and action constraints. Match perception, skills, controllers and time budgets. Separate pre-grasp observations from post-grasp faults.

[AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb) · [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand) · [UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair) · [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026) · [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus) · [Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26) · [Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26) · [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench) · [Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

<a id="g-task-coordination"></a>

### 作业条件与阶段协调 / Task conditions and stage coordination

输出作业点、可行抓姿、技能次序或进入操作阶段的条件。通过明确的任务与可行性约束，把飞行接近、观察、抓取和转移连接起来。

Outputs an operation site, feasible grasp, skill sequence or handoff condition. Explicit task and feasibility constraints connect approach, observation, grasping and transfer.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#g-task-coordination)

**输入 / Inputs**

任务要求、场景观测、机体及机械臂状态、执行结果。

Task requirements, observations, base and arm states, and execution outcomes.

**待研究的问题 / Research questions**

一个阶段的局部成功能否维持下一阶段的视觉与操作条件，需要结合连续任务检验。本文献分组中的阶段选择与连续动作执行可由不同模块完成。

Whether local stage success preserves visual and manipulation conditions for the next stage needs testing across complete tasks. Stage selection and continuous execution may be handled by different modules.

[从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery)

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

先核对同一策略是否同时给出飞行与操作指令，再看该策略用什么信号训练。当前样本分为示范或教师动作监督、任务回报优化两组。一个系统可以在上层调用 VLA，在下层用控制器执行。

Check whether one policy commands flight and manipulation together, then identify its training signal. The current sample uses action supervision or direct return optimization. A planner can invoke a VLA that relies on a controller for execution.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#g-joint-policy)

**输入 / Inputs**

视觉与本体观测、任务目标，以及模型支持的语言条件。

Visual and proprioceptive observations, task goals, and language conditioning where supported.

**待研究的问题 / Research questions**

在同样的观测、示范与时间预算下，指令歧义和遮挡如何影响两种接口的相对表现？对比直接机臂目标与末端参考时，应分别测量选对目标、成功接触和稳定提起。

How do ambiguous instructions and occlusion affect interface choice under matched observations, demonstrations and time budgets? Measure target choice, contact and stable lift separately for direct joint targets and tool references.

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [强化学习（RL） / Reinforcement learning (RL)](#m-rl)

**机体与臂关节 / Base and arm joints · 9** · **机体与夹爪 / Base and gripper only · 3**

BC 用示范拟合动作，SFT 描述在预训练模型上做监督微调，两者可以重合。PPO 训练教师、学生只模仿时，学生计为 IL。同一策略先模仿、再用任务回报更新，计为 RL。扩散和流匹配描述怎样生成动作。Agent 编排描述谁在何时调用它。

BC fits demonstrated actions. SFT adapts pretrained weights with supervision and can implement BC. A student copying a PPO teacher counts as IL. An imitated policy later optimized for return counts as RL. Diffusion and flow matching describe action generation. Agent orchestration specifies who invokes a policy and when.

[三维对照 / Compare configurations](#compare) · [仅看联合分支 / Joint policies only](https://lianyi233.github.io/paper-reading/methods/#compare?scope=joint)

[Agent 调用 VLA 与技能编排 / Agents invoking VLAs and other skills](#s-agent-vla) · [直接机臂目标与末端参考的对照 / Direct joint commands versus tool references](#s-joint-interfaces) · [动作监督、任务回报与偏好对齐 / Action labels, task returns and preferences](#s-training-signals)

| 归类 / Training | 代表工作 / Study | 策略与训练信号 / Policy and training signal | 动作接口 / Action interface |
| --- | --- | --- | --- |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus) | 级联策略 · 专家动作流匹配监督 / Cascaded policy · flow matching on expert actions | 飞行速度与偏航角速度、关节角、夹爪状态 / Flight velocity, yaw rate, joint angles and gripper state |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla) | 评测的 VLA 基线 · 遥操作示范监督 / Evaluated VLA baselines · teleoperation demonstrations | 飞行、机械臂关节与夹爪 / Flight, arm joints and gripper |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026) | 局部 π₀.₅ 策略 · 合成示范监督微调 / Local π₀.₅ policy · SFT on synthetic demonstrations | 每步 8 维，机体三维位移和偏航增量、三个臂关节目标、夹爪闭合得分 / 8D per step, with 3D base translation and yaw offsets, three joint targets and a gripper closure score |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly) | π₀ 策略 · 遥操作与合成数据监督微调 / π₀ policy · SFT on teleoperated and synthetic data | 机体相对运动与机腹夹爪指令 / Relative vehicle motion and underbody gripper command |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla) | VLA 策略 · 示范监督微调 / VLA policy · SFT on demonstrations | 三向飞行速度、偏航角速度和夹爪开度（五维） / Three flight velocities, yaw rate and gripper opening (5D) |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26) | 视觉学生策略 · 行为克隆与 DAgger 教师标注 / Visual student · BC and DAgger with teacher labels | 总推力、机体角速度、机械臂关节与夹爪闭合指令 / Thrust, body rates, arm joints and gripper closure |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench) | 仿真接口消融 · 示范训练 DP、ACT 和多任务微调 π₀.₅ / Simulated interface ablations · DP, ACT and multitask π₀.₅ fine-tuning on demonstrations | 直接接口输出机体位姿、臂关节角和夹爪指令，另测末端参考接口 / Direct base pose, arm joint angles and gripper command, compared with tool targets |
| [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) | [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand) | 仿真对照组 · 脚本示范训练的关节空间 ACT / Simulation baseline · joint-space ACT on scripted demonstrations | 对照组同时预测机体位姿和各臂关节角。主方法预测末端参考 / The baseline predicts base pose and arm joint angles. The main policy predicts tool targets |
| [强化学习（RL） / Reinforcement learning (RL)](#m-rl) | [Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026) | 末端位姿跟踪策略 · PPO 回报优化 / Tool pose tracking policy · PPO return optimization | 机体加速度、角速度与机械臂关节目标 / Base acceleration, body rates and joint targets |
| [强化学习（RL） / Reinforcement learning (RL)](#m-rl) | [Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26) | 外环联合策略 · PPO 回报优化 / Outer-loop policy · PPO return optimization | 飞行参考与三个关节的位置目标 / Flight references and three joint position targets |
| [强化学习（RL） / Reinforcement learning (RL)](#m-rl) | [CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](#p-calm26) | 各机共享策略参数，以 MAPPO 优化团队回报 / Parameter-shared policy trained on team returns with MAPPO | 每机 12 维，三向加速度、滚转与俯仰角速度参考、七个臂关节目标 / 12D per aircraft, with three accelerations, roll and pitch rates and seven arm joint targets |
| [强化学习（RL） / Reinforcement learning (RL)](#m-rl) | [Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](#p-swooper26) | 两阶段 PPO，先学飞行，再用抓取回报联合微调 / Two-stage PPO for flight followed by joint fine-tuning for grasping | 总推力、三轴机体角速度与夹爪开度（五维，无独立臂关节） / Collective thrust, three body rates and gripper opening (5D, no articulated arm) |

<a id="compare"></a>

## 训练信号、动作接口与系统架构 / Training signals, actions and architectures

看策略从什么反馈中学习、输出什么动作、由谁调用和执行。涉及智能体的配置展示调用接口，具体执行器见详情。每行对应一种配置，架构标签可重叠。联合分支每篇只计一次。

Compare how policies learn, what they output and who invokes them. Agent rows show the call interface. Select a row for the executor. Each row is one configuration, architecture tags can overlap, and each joint study counts once.

[全部配置 / All configurations](https://lianyi233.github.io/paper-reading/methods/#compare) · [联合分支 / Joint policies](https://lianyi233.github.io/paper-reading/methods/#compare?scope=joint)

★ 表示联合分支的主配置。其他配置和外部引文均不增加图谱篇数。

★ marks the primary configuration of each joint policy. Alternate configurations and external references do not add to the paper count.

| 配置 / Configuration | 训练信号 / Training | 动作接口 / Action | 系统架构 / Architecture | 分类依据 / Rationale |
| --- | --- | --- | --- | --- |
| [Dive2Sky](https://lianyi233.github.io/paper-reading/methods/#compare?case=dive2sky26)<br>[论文 / Paper](#p-dive2sky26) | 无需专门训练策略 / No task policy training | 技能 + 像素 / Skill + pixel | 智能体调用机载技能 / Agent → onboard skills | 智能体选技能和目标，机载系统用显式规划决定机体与关节怎样动。这里展示智能体的请求接口。<br>The agent requests a skill and a target. Explicit onboard planning determines the base and arm motion. The interface here is the agent request. |
| ★ [Jin et al. · π₀.₅](https://lianyi233.github.io/paper-reading/methods/#compare?case=wholebodyvla2026)<br>[论文 / Paper](#p-wholebodyvla2026) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | 分层调用局部 VLA / Hierarchical VLA | 高层规划，状态机检查交接后调用局部 VLA。每步同时输出飞行、臂关节与夹爪目标。<br>A state machine checks the handoff before invoking a local VLA. Each step commands flight, arm joints and gripper together. |
| [PLAMI · UR5](https://lianyi233.github.io/paper-reading/methods/#compare?case=plami)<br>[外部 / External](<https://arxiv.org/html/2612.19034v1#S3.SS2>) | 模仿学习 IL / Imitation · IL | 策略调用 + 指令 / Policy call + instruction | 智能体调用 VLA / Agent → VLA | 地面真机。π₀.₅ 用遥操作示范微调，运行时冻结。这里记录智能体的调用接口，底层策略输出六个关节与夹爪目标。<br>On a physical UR5, π₀.₅ is fine-tuned on demonstrations and frozen at runtime. This row shows the agent call. The policy commands six joints and a gripper. |
| [VLAs-as-Tools · BC](https://lianyi233.github.io/paper-reading/methods/#compare?case=vlas-as-tools)<br>[外部 / External](<https://arxiv.org/html/2605.13119v2#S4.SS2.SSS3>) | 模仿学习 IL / Imitation · IL | 策略调用 + 指令 / Policy call + instruction | 智能体调用 VLA / Agent → VLA | 地面操作。智能体选择工具并传入子指令。监督适配用动作克隆与进度回归。<br>Ground manipulation. The agent selects a tool and issues a subinstruction. Supervised adaptation uses action cloning and progress regression. |
| [VLAs-as-Tools · GRPO](https://lianyi233.github.io/paper-reading/methods/#compare?case=vlas-as-tools-rl)<br>[外部 / External](<https://arxiv.org/html/2605.13119v2#S4.SS2.SSS3>) | 回报优化 RL / Return · RL | 策略调用 + 指令 / Policy call + instruction | 智能体调用 VLA / Agent → VLA | 同一研究单独评测了 GRPO 适配，奖励来自单次调用的成败。<br>The same study separately evaluates GRPO adaptation with a binary success reward per invocation. |
| ★ [AIR-VLA+](https://lianyi233.github.io/paper-reading/methods/#compare?case=airvlaplus)<br>[论文 / Paper](#p-airvlaplus) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | VLA 直接输出动作 / Direct VLA | 级联解码先生成臂动作，再引导飞行动作。流匹配描述动作生成方式。<br>A cascaded decoder predicts arm motion first, then guides flight. Flow matching describes how actions are generated. |
| ★ [AIR-VLA](https://lianyi233.github.io/paper-reading/methods/#compare?case=airvla)<br>[论文 / Paper](#p-airvla) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | VLA 直接输出动作 / Direct VLA | 选取用遥操作示范训练的联合 VLA 基线。<br>This row covers the joint VLA baseline learned from teleoperation. |
| ★ [π, But Make It Fly](https://lianyi233.github.io/paper-reading/methods/#compare?case=pifly)<br>[论文 / Paper](#p-pifly) | 模仿学习 IL / Imitation · IL | 机体 + 夹爪 / Base + gripper | VLA 直接输出动作 / Direct VLA<br>VLA + 模型约束 / VLA + model constraints | 机腹装有夹爪，载荷约束引导动作采样。<br>Payload constraints guide action sampling for flight with a belly-mounted gripper. |
| ★ [AeroManip-VLA](https://lianyi233.github.io/paper-reading/methods/#compare?case=aeromanipvla)<br>[论文 / Paper](#p-aeromanipvla) | 模仿学习 IL / Imitation · IL | 机体 + 夹爪 / Base + gripper | VLA 直接输出动作 / Direct VLA | 选取五维 VLA。PPO 用于训练生成示范的技能。<br>The five-dimensional VLA learns from demonstrations generated by separate PPO skills. |
| ★ [Partial Visual Grasping](https://lianyi233.github.io/paper-reading/methods/#compare?case=partialgrasp26)<br>[论文 / Paper](#p-partialgrasp26) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | 非语言策略 / Non-language policy | 学生在自己访问的状态上模仿 PPO 教师。DAgger 使用教师动作监督。<br>The student imitates a PPO teacher on states it visits. DAgger supplies teacher actions. |
| ★ [AM-Bench · π₀.₅ + PID](https://lianyi233.github.io/paper-reading/methods/#compare?case=ambench)<br>[论文 / Paper](#p-ambench) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | VLA 直接输出动作 / Direct VLA | 表 14 直接预测机体与关节目标的配置，PID 跟踪指令。<br>Table 14. PID tracks predicted base and joint targets. |
| [AM-Bench · π₀.₅ + MPC](https://lianyi233.github.io/paper-reading/methods/#compare?case=ambench-tool)<br>[论文 / Paper](#p-ambench) | 模仿学习 IL / Imitation · IL | 末端目标 / End-effector target | VLA + 模型约束 / VLA + model constraints<br>全身控制分配 / Whole-body allocation | 表 14 的另一种配置。策略预测末端目标，全身 MPC 分配机臂运动。<br>Another configuration in Table 14. Whole-body MPC allocates a tool target predicted by the policy. |
| ★ [Flying Hand · ACT (joint)](https://lianyi233.github.io/paper-reading/methods/#compare?case=flyinghand)<br>[论文 / Paper](#p-flyinghand) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | 非语言策略 / Non-language policy | 表 V 的关节空间对照组，直接学习机体和臂关节动作。<br>The joint-space comparator in Table V learns base and arm targets directly. |
| [Flying Hand · ACT (EE)](https://lianyi233.github.io/paper-reading/methods/#compare?case=flyinghand-tool)<br>[论文 / Paper](#p-flyinghand) | 模仿学习 IL / Imitation · IL | 末端目标 / End-effector target | 非语言策略 / Non-language policy<br>全身控制分配 / Whole-body allocation | 表 V 的末端空间 ACT。由控制器求解机体与各关节的分工。<br>The tool-space ACT in Table V relies on the controller to assign base and joint motion. |
| ★ [Deshmukh et al.](https://lianyi233.github.io/paper-reading/methods/#compare?case=q3-deshmukh-2026)<br>[论文 / Paper](#p-q3-deshmukh-2026) | 回报优化 RL / Return · RL | 机体 + 臂关节 / Base + arm joints | 非语言策略 / Non-language policy | 末端位姿是跟踪目标，策略输出机体和臂关节指令。<br>The tool pose is the tracking objective. The policy commands the base and joints. |
| ★ [Singh et al.](https://lianyi233.github.io/paper-reading/methods/#compare?case=rlest26)<br>[论文 / Paper](#p-rlest26) | 回报优化 RL / Return · RL | 机体 + 臂关节 / Base + arm joints | 非语言策略 / Non-language policy | 外环 PPO 联合给出飞行与关节参考，内环补偿动力学误差。<br>Outer-loop PPO commands flight and joints. An inner loop compensates for dynamics errors. |
| ★ [CALM](https://lianyi233.github.io/paper-reading/methods/#compare?case=calm26)<br>[论文 / Paper](#p-calm26) | 回报优化 RL / Return · RL | 机体 + 臂关节 / Base + arm joints | 非语言策略 / Non-language policy | MAPPO 优化多机协同回报，各机分别输出机体与臂关节参考。<br>MAPPO optimizes team return. Each vehicle commands its own base and arm joints. |
| ★ [Swooper](https://lianyi233.github.io/paper-reading/methods/#compare?case=swooper26)<br>[论文 / Paper](#p-swooper26) | 回报优化 RL / Return · RL | 机体 + 夹爪 / Base + gripper | 非语言策略 / Non-language policy | PPO 先学飞行再加入抓取回报，策略同时输出推力、角速度与夹爪开度。<br>After flight training, PPO adds grasp rewards. Outputs are thrust, rates and jaw opening. |
| [CAMFlow](https://lianyi233.github.io/paper-reading/methods/#compare?case=camflow)<br>[外部 / External](<https://doi.org/10.1109/IROS61738.2026.11776240>) | 待核实 / Unverified | 末端 + 机臂相对状态 / Tool + relative state | 全身控制分配 / Whole-body allocation | 根据摘要，末端与相对状态共同引导分层全身 MPC。训练细节待核实。<br>The abstract describes a tool target and relative state guiding hierarchical whole-body MPC. Training details need verification. |
| [GRAPE](https://lianyi233.github.io/paper-reading/methods/#compare?case=grape)<br>[外部 / External](<https://arxiv.org/abs/2411.19309v2>) | 偏好学习 / Preference learning | 地面操作动作 / Ground manipulation | VLA 直接输出动作 / Direct VLA | 地面操作。用策略似然、关键点代价和任务成败构造轨迹偏好，进一步对齐已监督微调的 OpenVLA。<br>Ground manipulation. Policy likelihood, keypoint costs and task success determine trajectory preferences for alignment after OpenVLA fine-tuning. |

<a id="roles"></a>

## 语言与恢复 / Language and recovery

语言模型可以选技能，传感器负责发现掉落，规划器负责执行重抓。选择论文可查看异常信号、谁决定下一步，以及实验验证了什么。

A model can select skills, a sensor can detect a drop, and a planner can execute a regrasp. Select a study to inspect signals, decisions and evidence.

语言标签可重叠。抓前补看、预设回退、智能体改计划分开记录。标记“未检验”表示所列实验没有单独测试操作故障恢复。空中研究包括仿真与分系统实验，地面对照不计作飞行验证。

Language roles can overlap. Distinguish gathering evidence before contact, fixed fallbacks and agent replanning. “Untested” means the cited experiment did not isolate recovery from manipulation failures. Aerial studies include simulations and component tests. Ground comparisons do not establish flight performance.

[交互筛选 / Filter studies](https://lianyi233.github.io/paper-reading/methods/#roles)

| 论文与场景 / Study and setting | 语言用在哪里 / Language use | 谁纠错 / Who corrects errors | 动作执行 / Execution | 判断依据 / Evidence |
| --- | --- | --- | --- | --- |
| [Garimella et al.](https://lianyi233.github.io/paper-reading/methods/#roles?case=fault21)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-fault21) | 无语言输入 / No language input | 规则或状态机 / Rules or state machine | 技能与控制器 / Skills and controllers | 系统根据接触信号判断取放结果。故障触发预定义回退过程，无需在线语言推理。<br>Contact cues inform task status. Faults trigger predefined fallbacks without online language reasoning. |
| [Dive2Sky](https://lianyi233.github.io/paper-reading/methods/#roles?case=dive2sky26)<br>空中作业 / Aerial · [仿真 / Simulation](#p-dive2sky26) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 规则或状态机 / Rules or state machine<br>智能体在线调整 / Online agent adjustment | 显式运动规划 / Motion planning<br>技能与控制器 / Skills and controllers | 夹爪状态触发报失和悬停。智能体根据画面决定后退、搜索和重抓。只有一次人为掉落演示。<br>Gripper state triggers a loss report and hover. The agent chooses to retreat, search and regrasp in one induced-drop trial. |
| [AERMANI-VLM](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermanivlm26)<br>空中作业 / Aerial · [仿真与真机 / Simulation and hardware](#p-aermanivlm26) | 目标或任务约束 / Goals or constraints<br>选择视角 / View selection<br>编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 智能体在线调整 / Online agent adjustment | 技能与控制器 / Skills and controllers | 每轮把成功、失败、超时和感知摘要交给 VLM 重选技能。实验未单独统计未见故障恢复率。<br>A VLM uses success, failure, timeout and perceptual feedback to reselect skills. No recovery rate for unseen fault types is isolated. |
| [AeroGrab](https://lianyi233.github.io/paper-reading/methods/#roles?case=singh2026aerograb)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-singh2026aerograb) | 目标或任务约束 / Goals or constraints | 抓前补看或核验 / Pre-grasp verification<br>跟踪与重规划 / Tracking and replanning | 显式运动规划 / Motion planning | LLM 把指令拆成场景和目标。找不到可执行抓姿时继续绕飞，实时感知更新抓姿和净空。<br>Language specifies the scene and object. Orbiting continues if no grasp is feasible. Perception updates pose and clearance. |
| [Jin et al. · π₀.₅](https://lianyi233.github.io/paper-reading/methods/#roles?case=wholebodyvla2026)<br>空中作业 / Aerial · [仿真与真机 / Simulation and hardware](#p-wholebodyvla2026) | 编排技能 / Skill planning<br>语言指导动作预测 / Language-conditioned policy | 规则或状态机 / Rules or state machine | 局部 VLA / Local VLA<br>显式运动规划 / Motion planning | LLM 编排任务，状态机依据交接结果调度局部 VLA 和恢复流程。执行器另做动作段偏差检查。<br>An LLM plans. A state machine checks handoffs and dispatches local VLA calls and recovery. Execution also checks chunk deviations. |
| [PLAMI · RoboCasa365](https://lianyi233.github.io/paper-reading/methods/#roles?case=plami)<br>地面对照 / Ground comparison · [外部证据 / External evidence](<https://arxiv.org/html/2612.19034v1#A2.T12>) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 智能体在线调整 / Online agent adjustment | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 表 12 的地面仿真中，单用 VLA 成功 62/150，智能体仅用感知与控制工具 102/150，两者结合 120/150。五项未见组合分别为 10/50、42/50、40/50。未见组合与未见故障应单独评测。<br>Ground simulation in Table 12. VLA only, agent with tools only and both together achieved 62/150, 102/150 and 120/150. On five unseen composites the counts were 10/50, 42/50 and 40/50. Unseen failures require a separate test. |
| [Avocado harvesting](https://lianyi233.github.io/paper-reading/methods/#roles?case=avocado)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-avocado) | 无语言输入 / No language input | 操作恢复未检验 / Recovery untested | 显式运动规划 / Motion planning | 检测后按果实位姿和固定偏移安排双臂。整机试验由人驾驶，未给出自主故障恢复对照。<br>The arms use fruit pose and a fixed offset. The integrated trial was piloted and did not compare autonomous recovery. |
| [ReKep](https://lianyi233.github.io/paper-reading/methods/#roles?case=rekep)<br>地面对照 / Ground comparison · [真机实验 / Hardware](#p-rekep) | 目标或任务约束 / Goals or constraints | 规则或状态机 / Rules or state machine<br>跟踪与重规划 / Tracking and replanning | 显式运动规划 / Motion planning | VLM 提供关键点约束。执行时由跟踪器发现约束失效，优化程序重新求解或回退阶段。<br>A VLM specifies constraints. Tracking reveals violations and optimization supports replanning or backtracking. |
| [ATAP](https://lianyi233.github.io/paper-reading/methods/#roles?case=atap26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-atap26) | 目标或任务约束 / Goals or constraints | 抓前补看或核验 / Pre-grasp verification | 显式运动规划 / Motion planning | 首次调用 VLM 指定目标和功能类型。后续视角由规划器选择，验证的是抓前信息获取。<br>One VLM call identifies the object and affordance. A planner then selects views to resolve uncertainty before grasping. |
| [CLARiM](https://lianyi233.github.io/paper-reading/methods/#roles?case=clarim26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-clarim26) | 目标或任务约束 / Goals or constraints<br>反馈后再推理 / Reasoning on feedback | 抓前补看或核验 / Pre-grasp verification<br>智能体在线调整 / Online agent adjustment | 显式运动规划 / Motion planning | 空间关系不符时，智能体根据失败记录改选对象或参照物。验证的是抓前纠错。<br>On a spatial mismatch the agent revises candidate or reference objects using failure history. Correction occurs before grasping. |
| [AP-VLM](https://lianyi233.github.io/paper-reading/methods/#roles?case=apvlm)<br>地面对照 / Ground comparison · [真机实验 / Hardware](#p-apvlm) | 选择视角 / View selection<br>反馈后再推理 / Reasoning on feedback | 操作恢复未检验 / Recovery untested | 仅观测动作 / Observation only | 视觉证据不足时 VLM 选择新的观察位置和朝向。实验终点是回答问题。<br>When evidence is insufficient, a VLM selects a new camera position and orientation. The endpoint is a visual answer. |
| [Fly-by-Code](https://lianyi233.github.io/paper-reading/methods/#roles?case=flybycode)<br>空中作业 / Aerial · [仿真与真机 / Simulation and hardware](#p-flybycode) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 离线修订程序 / Offline program revision | 技能与控制器 / Skills and controllers | 智能体在仿真中复查执行过程并改写程序，部署时的在线故障恢复需要独立验证。<br>The agent inspects simulated executions and edits the program. Runtime recovery after deployment needs separate evaluation. |
| [Partial Visual Grasping](https://lianyi233.github.io/paper-reading/methods/#roles?case=partialgrasp26)<br>空中作业 / Aerial · [仿真 / Simulation](#p-partialgrasp26) | 无语言输入 / No language input | 操作恢复未检验 / Recovery untested | 非语言动作策略 / Non-language policy | 视觉学生根据点云历史与本体观测输出机臂联合动作，原实验关注抓取提离。<br>A visual student uses point cloud history and proprioception to command the vehicle and arm. The evaluation focuses on grasp and lift. |
| [AERMANI-PLACE](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermaniplace26)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-aermaniplace26) | 目标或任务约束 / Goals or constraints | 操作恢复未检验 / Recovery untested | 显式运动规划 / Motion planning | 语言和图像用于指定放置位置。深度与碰撞检查支持放置，位置预测和实机放置分开评测。<br>Images and instructions specify the placement location. Depth and collision checks support placement. Prediction and physical placement are evaluated separately. |

<a id="families"></a>

## 方法目录 / Browse by family

- [无人机飞行与观测 / UAV flight and observation](#f-flight) · 7 种方法 / methods · 13 篇空中作业 / aerial studies · 3 篇地面对照 / ground comparisons
- [机械臂与末端操作 / Arm and end-effector manipulation](#f-arm) · 8 种方法 / methods · 12 篇空中作业 / aerial studies · 3 篇地面对照 / ground comparisons
- [机臂协同作业 / Coordinated flight and manipulation](#f-coordination) · 11 种方法 / methods · 23 篇空中作业 / aerial studies · 0 篇地面对照 / ground comparisons

### 对照阅读 / Comparative reading

从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。

Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.

- 保持动作接口一致，比较监督模仿与直接优化任务回报的区别。先看 AeroManip-VLA 的 BC 与 PPO 技能对照。 Hold the action interface fixed and compare imitation with return optimization using AeroManip-VLA’s BC and PPO skills. [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [强化学习（RL） / Reinforcement learning (RL)](#m-rl)
- 从场景中的语言目标追踪到局部机臂动作，比较逐层决策和动作预测各自使用的信息。 Trace a language goal from a scene to local whole-body actions and compare the inputs used at each level. [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph)

<a id="f-flight"></a>

## 无人机飞行与观测 / UAV flight and observation

决定无人机飞到哪里、何时停下、从哪里观察，或怎样调整机身运动。云台随飞行器取景，也属于这一类。抓取状态可以作为输入，所求动作仍可以只有飞行。

Determines flight, stopping or viewpoint commands, including gimbal motion for sensing. Grasp state can inform a flight-only decision.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-flight)

**分支内导航 / Methods in this family**

- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight)
- [对话消歧与航点更新 / Clarification and waypoint updates](#m-clarify)
- [视角选择与主动补看 / Choosing the next view](#m-next-view)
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
- 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)

**关联方法 / Related methods**

- [对话消歧与航点更新 / Clarification and waypoint updates](#m-clarify) · **组合使用 / Used together**. AerialVLA 在一次导航中交替选择更新航点和请求澄清。 Within one navigation episode, AerialVLA alternates waypoint updates with requests for clarification.
  - 2026 · [AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](#p-aerialdialogue26)
- [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · **方法对照 / Method comparison**. 一个以到达或停止为目标，另一个同时调节机体与云台以满足构图。 One policy aims to arrive or stop; the other also adjusts the gimbal to achieve a requested composition.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **组合使用 / Used together**. 同一套 π₀ 飞行取放策略在长程实验中连续执行穿门、悬停和夹取。 The same π₀ aerial policy executes traversal, hover and pickup in a compositional mission.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **方法对照 / Method comparison**. HUGE 的 Landing 按到达指定悬停位置评价。局部操作交接还要满足操作所需的整机状态。 HUGE Landing measures arrival at a specified hover. Handoff to local manipulation additionally tests the whole-body state required for interaction.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **方法对照 / Method comparison**. 下降与悬停的飞行参考可以来自任务目标，也可以由检测到带载后的高度修正给出。 A flight reference can follow a hover objective or an altitude correction activated by detecting a grasped load.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. Prompt2Fly 的行为树调用视觉语言导航技能，为磁吸拾取与转运提供飞行引导。 Prompt2Fly invokes visual navigation skills inside a behavior tree for magnetic pickup and delivery.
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

### 视角选择与主动补看 / Choosing the next view

**归类依据与直接输出 / Decision output and classification**

下一处观察机位或绕飞方向。

The next camera-carrying vehicle position or orbit motion.

AeroGrab 绕飞补看目标，AERMANI-VLM 可选偏航或横移。地面方法分别用视角核验功能部位、空间关系或问答证据。

AeroGrab orbits the target and AERMANI-VLM can request yaw or translation. Ground comparisons seek visual evidence about affordances, relations or answers.

**比较时关注 / What to compare**

分别检查目标是否入镜，以及后续是否产生可执行抓姿。

Measure target visibility separately from the availability of an executable grasp.

**代表工作 / Representative studies**

- 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](#p-clarim26)
- 🟠 新增 / Added · 2025 · 地面对照 / Ground comparison · [AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models](#p-apvlm)

**关联方法 / Related methods**

- [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · **方法对照 / Method comparison**. 两者都改变下一帧观测，观察目标分别来自待回答的问题和被遮挡的待抓物体。 Both change the next observation. One seeks evidence for a question and the other seeks a view of an occluded grasp target.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **组合使用 / Used together**. AeroGrab 绕飞显露目标后，抓取网络从相应图像区域提出候选抓姿。 AeroGrab reveals the target through orbital viewing, then proposes grasps from its image region.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. 整机筛选若找不到安全抓姿，系统继续绕飞采集新视角。 If full-body feasibility checks find no safe grasp, AeroGrab continues orbiting to collect new views.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中改变观察视角以诊断已执行的任务；AeroGrab 在真实作业环中寻找能看到目标的视角。 Fly-by-Code changes views in simulated diagnosis after execution. AeroGrab searches for informative target views during physical operation.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 🟠 新增 / Added · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · **组合使用 / Used together**. ATAP 以任务所需的功能部位引导抓前补看，实验平台是地面机械臂。 ATAP uses the requested affordance to guide pre-grasp views on a ground arm.
  - 2026 · 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)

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
- [视角选择与主动补看 / Choosing the next view](#m-next-view) · **方法对照 / Method comparison**. 两者都改变下一帧观测，观察目标分别来自待回答的问题和被遮挡的待抓物体。 Both change the next observation. One seeks evidence for a question and the other seeks a view of an occluded grasp target.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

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

- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **组合使用 / Used together**. π, But Make It Fly 生成飞行和夹爪指令时，使用近期抓取命令与实测开度形成高度引导项。 During joint flight-and-gripper action generation, π, But Make It Fly uses recent grasp commands and measured aperture to guide altitude.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **方法对照 / Method comparison**. 前者针对带载后的飞行高度，后者用目标平台的整机跟踪代价引导工具轨迹采样。 The first guides flight altitude after pickup. The second shapes tool trajectories using the deployment platform’s whole-body tracking cost.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **方法对照 / Method comparison**. 下降与悬停的飞行参考可以来自任务目标，也可以由检测到带载后的高度修正给出。 A flight reference can follow a hover objective or an altitude correction activated by detecting a grasped load.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · **方法对照 / Method comparison**. 载荷变化和伸臂都可能影响飞行。比较依据抓取结果调整高度与根据连续运动历史补偿扰动。 Contrast height correction after pickup with continuous compensation based on motion history.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-payload-flight) · [返回目录 / Families](#families)

<a id="m-visual-align"></a>

### 视觉语言引导抓取对准 / Vision-language alignment

**归类依据与直接输出 / Decision output and classification**

使指定目标逐步居中的飞行指令。

Flight commands for centering a specified target.

下视图像与任务描述共同指导小幅调整。可直接生成运动指令，也可先描述目标相对位置，再迭代调整。

Downward views and instructions guide small movements. Compare direct commands with iterative adjustments mediated by language.

**比较时关注 / What to compare**

区分图像居中、三维夹持部位对准与最终抓取。比较机载和机外推理的时延。

Measure image centering, 3D tool alignment and pickup separately. Track onboard versus offboard latency.

**代表工作 / Representative studies**

- 2026 · [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26)

**关联方法 / Related methods**

- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **方法对照 / Method comparison**. 比较下视图像居中与三维抓姿候选。目标位于画面中央时，夹爪仍可能缺少合适的接近方向。 Compare centering a target in the image with estimating feasible 3D grasps. Image centering alone leaves the approach direction unresolved.
  - 2026 · [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-visual-align) · [返回目录 / Families](#families)

<a id="m-arm-rejection"></a>

### 伸臂扰动下的飞行补偿 / Flight compensation for arm motion

**归类依据与直接输出 / Decision output and classification**

给定机械臂动作时的飞行控制指令。

Flight corrections under externally supplied arm motions.

ALMA 从状态和动作历史学习机体响应，并在训练时用语言模型生成困难臂轨迹。Wang 等学习共享耦合项，在线调整任务参数并观测剩余扰动。

ALMA learns from state and action histories and uses an LLM to generate challenging arm motions in training. Wang et al. combine a learned basis with online adaptation and disturbance observation.

**比较时关注 / What to compare**

固定臂轨迹和载荷，比较悬停及动态跟踪。机体偏差和夹爪偏差需要分别测量。

Hold arm trajectories and load fixed across hover and tracking tests. Measure base error and tool error separately.

**代表工作 / Representative studies**

- 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
- 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)

**关联方法 / Related methods**

- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **方法对照 / Method comparison**. 载荷变化和伸臂都可能影响飞行。比较依据抓取结果调整高度与根据连续运动历史补偿扰动。 Contrast height correction after pickup with continuous compensation based on motion history.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 前者给定臂动作后调整飞行，后者将预测的耦合偏差纳入机体与关节的联合跟踪。 Compare flight correction given arm commands with correcting a predictive model for joint base and arm tracking.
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
- [任务部位与路径约束 / Part and path constraints](#m-task-constraints)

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

- 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 🟠 新增 / Added · 2026 · [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](#p-clarim26)

**关联方法 / Related methods**

- [视角选择与主动补看 / Choosing the next view](#m-next-view) · **组合使用 / Used together**. AeroGrab 绕飞显露目标后，抓取网络从相应图像区域提出候选抓姿。 AeroGrab reveals the target through orbital viewing, then proposes grasps from its image region.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. 同一批视觉候选先看夹爪如何抓，再检查飞行器带臂接近时能否无碰到达。 Visual gripper candidates are subsequently checked for reach and whole-platform collision along the approach.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · **方法对照 / Method comparison**. 前者求夹爪接近并抓住对象的候选姿态，后者求满足语言描述的释放位置。 One estimates candidate gripper poses for pickup, the other a release location meeting the language description.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- [夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper) · **方法对照 / Method comparison**. 抓取网络估计夹爪应摆到哪里，二值策略判断夹爪此刻应开还是闭。 A grasp network estimates where to place the gripper, while a binary policy decides whether it should open or close now.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. AERMANI-VLM 用视觉定位结果为抓取和放置技能提供目标参数。 AERMANI-VLM grounds targets visually and supplies their locations to grasp and placement skills.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [视觉语言引导抓取对准 / Vision-language alignment](#m-visual-align) · **方法对照 / Method comparison**. 比较下视图像居中与三维抓姿候选。目标位于画面中央时，夹爪仍可能缺少合适的接近方向。 Compare centering a target in the image with estimating feasible 3D grasps. Image centering alone leaves the approach direction unresolved.
  - 2026 · [视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping](#p-casevlm26)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 🟠 新增 / Added · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · **方法对照 / Method comparison**. 果实位姿与固定偏移能指定抓点，ReKep 还把运动中需要保持的关系传给优化器。 Fruit pose and a fixed offset specify a grasp point. ReKep also tells the optimizer which relations must hold throughout motion.
  - 2026 · [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
  - 2025 · 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep)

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
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **方法对照 / Method comparison**. DroneVLA 只预测夹爪开闭。另两项工作都用示范学习联合动作，π, But Make It Fly 同时控制飞行与夹爪，局部全身 VLA 还控制机械臂关节。 DroneVLA only predicts gripper closure. The two imitation policies also command flight. π, But Make It Fly adds flight to gripper control, while the local whole-body VLA also commands arm joints.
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
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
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

### 末端位置残差估计 / Tool position residuals

**归类依据与直接输出 / Decision output and classification**

相对名义运动学模型的末端位置修正量。

A correction to the nominal kinematic prediction of tool position.

对连续软臂，旋翼气流与形变会改变实际末端位置。可用时序网络回归偏差，也可用高斯过程修正静态模型，再将估计值用于规划。

Rotor flow and deformation shift a continuum tip. Temporal networks can learn residuals, while a Gaussian process can correct a quasi-static model used for planning.

**比较时关注 / What to compare**

考察位置估计的改善是否足以避免夹爪碰撞或抓空。注意软臂形变与刚性关节臂的误差来源不同。

Test whether improved estimates avert collisions or misses. A flexible arm deforms differently from a rigid jointed arm.

**代表工作 / Representative studies**

- 2026 · [时序网络估计旋翼气流扰动下的连续臂末端位置 / Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation](#p-cfcarm26)
- 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)

**关联方法 / Related methods**

- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. 软臂抓取中，约束逆运动学确定可行终态，高斯过程修正末端预测。 Soft-arm grasping combines terminal configuration screening by constrained IK with corrected tip predictions.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. 修正的软臂末端预测用于整机规划，减少夹爪闭合时偏离目标的风险。 Corrected soft-arm tip predictions inform whole-body planning to reduce misalignment at closure.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-tip-state) · [返回目录 / Families](#families)

<a id="m-force-learning"></a>

### 接触力与阻抗学习 / Learned contact impedance

**归类依据与直接输出 / Decision output and classification**

末端接触法向的刚度和阻尼。

Stiffness and damping normal to a contact surface.

用接触过程中的轨迹和力反馈学习阻抗参数，在环境刚度未知时调整法向力。

Interaction trajectories and force feedback guide impedance selection when surface stiffness is unknown.

**比较时关注 / What to compare**

明确基座是否保持悬停，并同时报告力误差和机体响应。

Specify how the base is stabilized and measure both force error and base response.

**代表工作 / Representative studies**

- 2026 · [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26)

**关联方法 / Related methods**

- [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 比较学习接触面法向阻抗和用 PPO 跟踪末端位姿。前者调整刚度和阻尼，后者联合给出飞行与关节目标。 Compare learning normal contact impedance with PPO for tool pose tracking. The former adjusts stiffness and damping, while the latter commands the vehicle and arm joints together.
  - 2026 · [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26)
  - 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-force-learning) · [返回目录 / Families](#families)

<a id="m-task-constraints"></a>

### 🟠 新增 / Added · 任务部位与路径约束 / Part and path constraints

**归类依据与直接输出 / Decision output and classification**

任务指定的功能部位或路径中需满足的关键点关系。

A task-relevant part or a keypoint relation to maintain along the path.

ATAP 在抓前验证指定部位。ReKep 把语言转成可检查的约束，跟踪关键点并闭环求解轨迹。

ATAP verifies the requested part before grasping. ReKep turns instructions into testable constraints and optimizes motions as keypoints move.

**比较时关注 / What to compare**

两项均为地面对照。转到空中平台还需检验机体运动、遮挡和旋翼净空。

Both are ground studies. Aerial transfer still requires testing base motion, occlusion and rotor clearance.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2025 · 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [视角选择与主动补看 / Choosing the next view](#m-next-view) · **组合使用 / Used together**. ATAP 以任务所需的功能部位引导抓前补看，实验平台是地面机械臂。 ATAP uses the requested affordance to guide pre-grasp views on a ground arm.
  - 2026 · 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)
- 🟠 新增 / Added · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **方法对照 / Method comparison**. 果实位姿与固定偏移能指定抓点，ReKep 还把运动中需要保持的关系传给优化器。 Fruit pose and a fixed offset specify a grasp point. ReKep also tells the optimizer which relations must hold throughout motion.
  - 2026 · [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
  - 2025 · 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-constraints) · [返回目录 / Families](#families)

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
- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl)
- [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc)
- [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery)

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
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. 场景图解析实体与可交接区域，任务逻辑安排导航、启动局部 VLA 或恢复。 The scene graph grounds an instance and interaction region; mission logic schedules navigation, local VLA execution or recovery.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **组合使用 / Used together**. 场景图先确定交接状态，局部 VLA 在该处向机身、关节和夹爪同时发送动作目标。 The scene graph establishes a handoff state; the local VLA there produces vehicle, joint and gripper targets.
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

- 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

**关联方法 / Related methods**

- [视角选择与主动补看 / Choosing the next view](#m-next-view) · **组合使用 / Used together**. 整机筛选若找不到安全抓姿，系统继续绕飞采集新视角。 If full-body feasibility checks find no safe grasp, AeroGrab continues orbiting to collect new views.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **组合使用 / Used together**. 同一批视觉候选先看夹爪如何抓，再检查飞行器带臂接近时能否无碰到达。 Visual gripper candidates are subsequently checked for reach and whole-platform collision along the approach.
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **方法对照 / Method comparison**. 一个筛选可启动局部技能的交接状态，另一个从视觉候选中筛选可安全飞抵的抓取姿态。 One filters handoff states for initiating a skill. The other filters visual grasps for a safe aerial approach.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [末端位置残差估计 / Tool position residuals](#m-tip-state) · **组合使用 / Used together**. 软臂抓取中，约束逆运动学确定可行终态，高斯过程修正末端预测。 Soft-arm grasping combines terminal configuration screening by constrained IK with corrected tip predictions.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. Dive2Sky 先让 Agent 指定目标像素与技能。机载系统在动作前检查整机旋翼净空，不符合条件时拒绝请求。 Dive2Sky receives a target pixel and skill from an agent. The onboard system checks rotor clearance before motion and declines infeasible requests.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-active) · [返回目录 / Families](#families)

<a id="m-skill-call"></a>

### 飞行与操作技能编排 / Sequencing flight and manipulation

**归类依据与直接输出 / Decision output and classification**

跨飞行、抓取、放置等阶段的技能选择与次序。

Choice and order of skills across flight, grasping and placement.

高层模型选技能和对象，执行器负责动作。Jin 等由状态机调用局部 VLA。Dive2Sky 让 Agent 指定像素和技能，机载系统在两次悬停之间完成执行与核验。

The planner selects the skill and target. Jin et al. use a state machine to invoke a local VLA. In Dive2Sky an agent picks a pixel and skill while onboard routines execute and verify between hovers.

**比较时关注 / What to compare**

看清三个环节。谁指定目标？实际调用 VLA、运动原语还是规划器？下一次决策能看到哪些反馈？比较时把思考和重试都计入时间。

Who binds the target? Does the call reach a VLA, motion primitive or planner? What feeds back to the next decision? Include planning and retries in the time budget.

**代表工作 / Representative studies**

- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)
- 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

**关联方法 / Related methods**

- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **组合使用 / Used together**. 场景图解析实体与可交接区域，任务逻辑安排导航、启动局部 VLA 或恢复。 The scene graph grounds an instance and interaction region; mission logic schedules navigation, local VLA execution or recovery.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · **组合使用 / Used together**. AERMANI-VLM 用视觉定位结果为抓取和放置技能提供目标参数。 AERMANI-VLM grounds targets visually and supplies their locations to grasp and placement skills.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · **方法对照 / Method comparison**. 一种办法逐步选择既有技能，另一种根据观察与探查结果修改可执行程序。 One approach repeatedly selects an existing skill; the other revises executable programs from observation and probing outcomes.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **组合使用 / Used together**. Prompt2Fly 的行为树调用视觉语言导航技能，为磁吸拾取与转运提供飞行引导。 Prompt2Fly invokes visual navigation skills inside a behavior tree for magnetic pickup and delivery.
  - 2026 · [Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation](#p-prompt2fly26)
- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **组合使用 / Used together**. LLM 选定局部技能。确定性状态机检验交接条件后调用 ExecuteVLA，由监督微调的 π₀.₅ 联合预测飞行、关节和夹爪动作。 An LLM selects a local skill. After checking the handoff, a state machine calls ExecuteVLA. The supervised π₀.₅ policy predicts flight, joint and gripper actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · **组合使用 / Used together**. Dive2Sky 先让 Agent 指定目标像素与技能。机载系统在动作前检查整机旋翼净空，不符合条件时拒绝请求。 Dive2Sky receives a target pixel and skill from an agent. The onboard system checks rotor clearance before motion and declines infeasible requests.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- 🟠 新增 / Added · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · **组合使用 / Used together**. 技能执行结果进入下一轮决策。检查返回的是动作状态、物体证据还是故障原因。 A skill result feeds the next decision. Check whether it reports motion status, object evidence or a failure cause.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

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
- [视角选择与主动补看 / Choosing the next view](#m-next-view) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中改变观察视角以诊断已执行的任务；AeroGrab 在真实作业环中寻找能看到目标的视角。 Fly-by-Code changes views in simulated diagnosis after execution. AeroGrab searches for informative target views during physical operation.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 🟠 新增 / Added · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中修订程序。Dive2Sky 在同一回合内根据掉落报告改换请求。 Fly-by-Code revises programs in simulation. Dive2Sky changes requests within an episode after a drop report.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-program) · [返回目录 / Families](#families)

<a id="m-vla"></a>
<a id="m-base-gripper"></a>
<a id="m-joint-il"></a>

### 监督模仿学习（IL） / Supervised imitation (IL)

**归类依据与直接输出 / Decision output and classification**

根据专家或教师提供的动作标签，学习在每个观测状态下如何同时控制飞行与操作。

Learn coordinated flight and manipulation from expert or teacher action targets at each observation.

行为克隆（BC）学习复现示范动作。对预训练模型，可用示范做监督微调（SFT）。两者可以同时成立。即使示范来自强化学习教师，只要学生仅根据教师标注学习动作，仍归入本类。

Behavior cloning (BC) learns to reproduce demonstrated actions. Supervised fine-tuning (SFT) adapts a pretrained model and can implement BC. A student trained on teacher labels belongs here even when the teacher learned through reinforcement learning.

**比较时关注 / What to compare**

对照组也可直接预测机臂动作。Flying Hand 的关节空间 ACT 和 AM-Bench 的直接接口组属于此类。两篇论文中的末端目标路径另归全身控制。

Direct joint-action baselines include joint-space ACT in Flying Hand and direct interfaces in AM-Bench. The tool-target pipelines in both papers are also indexed under whole-body control.

**代表工作 / Representative studies**

- 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)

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
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. Flying Hand 表 V 与 AM-Bench 表 14 实测两类动作接口。前者还改变了观测中的状态表示。Jin 等提供了直接预测机臂目标后再约束执行的实例。 Flying Hand Table V and AM-Bench Table 14 compare both interfaces. Flying Hand also changes the observed state representation. Jin et al. apply execution constraints to predicted base and arm targets.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 在相同的飞行与夹爪接口下，AeroManip-VLA 分别训练了模仿专家动作的 BC 技能与优化任务回报的 PPO 技能。另一项抓取研究用 PPO 训练教师，视觉学生仅接受监督更新。分类取决于被考察的策略。 With the same flight and gripper interface, AeroManip-VLA compares BC skills that imitate expert actions with PPO skills optimized for return. A separate grasping study uses PPO for the teacher and supervised updates for the visual student. The classification follows the policy being studied.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. LLM 选定局部技能。确定性状态机检验交接条件后调用 ExecuteVLA，由监督微调的 π₀.₅ 联合预测飞行、关节和夹爪动作。 An LLM selects a local skill. After checking the handoff, a state machine calls ExecuteVLA. The supervised π₀.₅ policy predicts flight, joint and gripper actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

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
- 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)

**关联方法 / Related methods**

- [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · **组合使用 / Used together**. 策略先给出末端运动。执行器分配机身与关节运动，以跟踪同一参考。 The policy supplies tool motion. The execution layer allocates base and joint motion to track that reference.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **组合使用 / Used together**. 整机控制器的跟踪代价及其梯度被反馈给生成器，改变随后要由机臂执行的轨迹。 The whole-body controller’s tracking cost and its gradient feed back into the generator to change the trajectory to be executed.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **方法对照 / Method comparison**. Flying Hand 表 V 与 AM-Bench 表 14 实测两类动作接口。前者还改变了观测中的状态表示。Jin 等提供了直接预测机臂目标后再约束执行的实例。 Flying Hand Table V and AM-Bench Table 14 compare both interfaces. Flying Hand also changes the observed state representation. Jin et al. apply execution constraints to predicted base and arm targets.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 两条路线都把末端目标落实为机体和关节运动。分别比较整机预测控制和强化策略加动力学估计内环。 Both convert a tool target into base and joint motion. Compare whole-body predictive control with a learned policy and an inner-loop dynamics estimator.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- [末端位置残差估计 / Tool position residuals](#m-tip-state) · **组合使用 / Used together**. 修正的软臂末端预测用于整机规划，减少夹爪闭合时偏离目标的风险。 Corrected soft-arm tip predictions inform whole-body planning to reduce misalignment at closure.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · **组合使用 / Used together**. Deng 等保留解析规划器，用学习先验改善初值，并利用评价器筛选或修正规划结果。 Deng et al. retain the analytical planner, initialize it from a learned prior and use a critic to rank or refine its solutions.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 全身求解器可以执行末端动作参考。残差适配研究给定参考后，动力学模型随载荷变化如何更新。 One study executes a learned tool reference using whole-body MPC. The other adapts predictive dynamics under load changes given a reference.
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
- [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · **方法对照 / Method comparison**. Deng 等从抓取分阶段结果学习轨迹代价，UMI-on-Air 则用控制器跟踪代价引导扩散采样。 Deng et al. learn trajectory cost from grasp stages. UMI-on-Air uses controller tracking cost to guide diffusion sampling.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-physics) · [返回目录 / Families](#families)

<a id="m-rl"></a>

### 强化学习（RL） / Reinforcement learning (RL)

**归类依据与直接输出 / Decision output and classification**

根据任务回报优化联合策略，使飞行与操作动作共同改善任务结果。

Optimize the joint policy for task return so that flight and manipulation actions improve task outcomes together.

PPO 利用任务回报更新动作策略。Swooper 先学飞行，再用抓取奖励联合微调。CALM 用 MAPPO 学习多机协同运载，每架飞行器各自控制机体和机械臂。

PPO uses task returns to update a policy. Swooper learns flight first and then fine-tunes with grasp rewards. CALM uses MAPPO for cooperative transport. Each aircraft controls its own base and arm.

**比较时关注 / What to compare**

核对奖励中包含的任务目标和惩罚项，并区分策略学习的收益与低层控制器的补偿效果。仅用奖励筛选示范、训练独立教师或评价结果，不算对当前策略做强化学习。

Inspect the reward terms and separate policy gains from low-level compensation. Filtering demonstrations, training a separate teacher or evaluating rollouts with rewards alone does not place the current policy here.

**代表工作 / Representative studies**

- 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)
- 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- 2026 · [CALM：多机协同运载中的飞行与七关节臂联合控制 / CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](#p-calm26)
- 2026 · [Swooper：飞行与机腹夹爪开合的联合学习 / Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](#p-swooper26)

**关联方法 / Related methods**

- [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · **方法对照 / Method comparison**. 在相同的飞行与夹爪接口下，AeroManip-VLA 分别训练了模仿专家动作的 BC 技能与优化任务回报的 PPO 技能。另一项抓取研究用 PPO 训练教师，视觉学生仅接受监督更新。分类取决于被考察的策略。 With the same flight and gripper interface, AeroManip-VLA compares BC skills that imitate expert actions with PPO skills optimized for return. A separate grasping study uses PPO for the teacher and supervised updates for the visual student. The classification follows the policy being studied.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. 两条路线都把末端目标落实为机体和关节运动。分别比较整机预测控制和强化策略加动力学估计内环。 Both convert a tool target into base and joint motion. Compare whole-body predictive control with a learned policy and an inner-loop dynamics estimator.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- [接触力与阻抗学习 / Learned contact impedance](#m-force-learning) · **方法对照 / Method comparison**. 比较学习接触面法向阻抗和用 PPO 跟踪末端位姿。前者调整刚度和阻尼，后者联合给出飞行与关节目标。 Compare learning normal contact impedance with PPO for tool pose tracking. The former adjusts stiffness and damping, while the latter commands the vehicle and arm joints together.
  - 2026 · [基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning](#p-impedance26)
  - 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 比较将学习残差加入预测模型和在联合策略的内环中补偿动力学误差。 Compare adapting the predictive model with compensating dynamics in the inner loop of a joint policy.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-rl) · [返回目录 / Families](#families)

<a id="m-execution-prior"></a>

### 执行反馈引导轨迹择优 / Execution-guided trajectory selection

**归类依据与直接输出 / Decision output and classification**

经抓取过程反馈筛选或修正的机臂轨迹。

A whole-body trajectory ranked or refined using grasp outcomes.

从优化器求解结果学习初值分布，再用接触、提离和完成信号评价轨迹。评价器既可为候选排序，也可提供可微优化代价。

Optimizer results refine a prior over trajectory initializations. A critic learns from contact, lift and completion to rank trajectories or provide a differentiable cost.

**比较时关注 / What to compare**

固定求解预算，对照仅改变初值、仅做结果排序和将评价器纳入优化的收益。

Match solver budgets and isolate the effects of initialization, ranking and differentiable optimization.

**代表工作 / Representative studies**

- 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)

**关联方法 / Related methods**

- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · **方法对照 / Method comparison**. Deng 等从抓取分阶段结果学习轨迹代价，UMI-on-Air 则用控制器跟踪代价引导扩散采样。 Deng et al. learn trajectory cost from grasp stages. UMI-on-Air uses controller tracking cost to guide diffusion sampling.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. Deng 等保留解析规划器，用学习先验改善初值，并利用评价器筛选或修正规划结果。 Deng et al. retain the analytical planner, initialize it from a learned prior and use a critic to rank or refine its solutions.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-execution-prior) · [返回目录 / Families](#families)

<a id="m-residual-mpc"></a>

### 耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC

**归类依据与直接输出 / Decision output and classification**

经学习动力学修正的机体与关节跟踪指令。

Base and joint tracking commands from a corrected dynamics model.

利用历史状态预测机体和机械臂之间的耦合偏差。在线适配轻量解码器，在 MPC 预测时加入修正量。

A learned history model captures cross-coupled dynamics. A small decoder adapts online to correct whole-body MPC predictions.

**比较时关注 / What to compare**

同一参考轨迹下分析稳态与载荷释放瞬间的分项误差。跟踪结果只能说明给定轨迹的执行能力。

Separate steady tracking from payload-release transients on matched references. Tracking evaluates execution of a given trajectory.

**代表工作 / Representative studies**

- 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)

**关联方法 / Related methods**

- [伸臂扰动下的飞行补偿 / Flight compensation for arm motion](#m-arm-rejection) · **方法对照 / Method comparison**. 前者给定臂动作后调整飞行，后者将预测的耦合偏差纳入机体与关节的联合跟踪。 Compare flight correction given arm commands with correcting a predictive model for joint base and arm tracking.
  - 2026 · [ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation](#p-alma26)
  - 2026 · [复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances](#p-compound26)
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. 全身求解器可以执行末端动作参考。残差适配研究给定参考后，动力学模型随载荷变化如何更新。 One study executes a learned tool reference using whole-body MPC. The other adapts predictive dynamics under load changes given a reference.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [强化学习（RL） / Reinforcement learning (RL)](#m-rl) · **方法对照 / Method comparison**. 比较将学习残差加入预测模型和在联合策略的内环中补偿动力学误差。 Compare adapting the predictive model with compensating dynamics in the inner loop of a joint policy.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-residual-mpc) · [返回目录 / Families](#families)

<a id="m-failure-recovery"></a>

### 🟠 新增 / Added · 失败核验与恢复决策 / Failure checks and recovery

**归类依据与直接输出 / Decision output and classification**

根据执行反馈决定重试、退回、补看或改换技能。

A retry, retreat, new observation or skill change based on execution feedback.

传感器和规则可触发已知故障回退。AERMANI-VLM 根据技能状态续选动作。Dive2Sky 在机上报告掉落后由智能体重新寻找目标。

Sensors and rules trigger fallbacks for known faults. AERMANI-VLM selects skills using execution status. In Dive2Sky the agent searches after an onboard loss report.

**比较时关注 / What to compare**

分开记录谁发现异常、谁修订计划、谁执行。一次恢复演示无法估计未见故障上的成功率。

Identify who detects the fault, who changes the plan and who executes it. A single demonstration cannot estimate recovery on unseen failures.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2021 · [空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector](#p-fault21)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. 技能执行结果进入下一轮决策。检查返回的是动作状态、物体证据还是故障原因。 A skill result feeds the next decision. Check whether it reports motion status, object evidence or a failure cause.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 🟠 新增 / Added · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中修订程序。Dive2Sky 在同一回合内根据掉落报告改换请求。 Fly-by-Code revises programs in simulation. Dive2Sky changes requests within an episode after a drop report.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-failure-recovery) · [返回目录 / Families](#families)

<a id="techniques"></a>

## 共用技术索引 / Shared techniques

<a id="s-language-feedback"></a>

### 语言介入与失败恢复 / Language and failure recovery

先查语言是否参与识别、选视角、改计划或产生动作。再查谁检测到失败、谁决定下一步、哪个模块执行。视角更新可以发生在抓取之前，故障恢复要看任务失败后的证据。

Trace language through grounding, view choice, replanning and action prediction. Check who detects a failure, who chooses a response and who acts. Distinguish pre-grasp observation from recovery after a failure.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-language-feedback)

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il)

- [空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector](#p-fault21)
- [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
- [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep)
- 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)
- 地面对照 / Ground comparison · [CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](#p-clarim26)
- 地面对照 / Ground comparison · [AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models](#p-apvlm)

<a id="s-agent-vla"></a>

### Agent 调用 VLA 与技能编排 / Agents invoking VLAs and other skills

核对实际执行器。Jin 等的 LLM 编排任务，状态机检查交接条件后用 ExecuteVLA 调用局部 π₀.₅。ActiveFly 的 VLA 只控制飞行与云台。Dive2Sky 请求机载技能，Fly-by-Code 调用感知和运动接口。后两者展示了 Agent 编排，但未证明调用 VLA。

Trace the executor. In Jin et al., an LLM plans and a state machine invokes local π₀.₅ via ExecuteVLA after handoff checks. ActiveFly uses a VLA for flight and gimbal control only. Dive2Sky requests onboard skills and Fly-by-Code uses perception and motion APIs. These last two illustrate orchestration without establishing a VLA call.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-agent-vla)

[飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery)

- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
- [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

**延伸阅读 · 不计入本图篇数 / Further reading outside the paper count**

- [PLAMI · 2026-12-11](<https://arxiv.org/html/2612.19034v1#S3.SS2>) · 地面操作。智能体调用冻结的 VLA，检查关键帧和夹爪事件后能重试或直接控制。表 12 另比较保留工具但不调用 VLA 的智能体。 Ground manipulation. The agent invokes a frozen VLA and inspects keyframes and gripper events to retry or intervene. Table 12 also tests the agent with tools but without a VLA.
- [VLAs-as-Tools · v2 2026-10-12](<https://arxiv.org/html/2605.13119v2#S4.SS2.SSS3>) · 地面操作。高层 VLM 选择专门的 VLA 工具、发送子指令并接收执行进度。 Ground manipulation. A VLM selects a specialized VLA tool, passes a subinstruction and receives progress feedback.

<a id="s-joint-interfaces"></a>

### 直接机臂目标与末端参考的对照 / Direct joint commands versus tool references

Flying Hand 表 V 和 AM-Bench 表 14 均包含直接机臂对照。后者在模拟推滑块中，同一类 π₀.₅ 策略配末端参考与 IK-PID 达到 100%，配机体和关节目标与 PID 为 43.3%。对照改变了控制接口，无法据此判断是否需要语言。

Flying Hand Table V and AM-Bench Table 14 test direct joint commands. On simulated slider pushing in AM-Bench, π₀.₅ with tool targets and IK-PID reached 100% versus 43.3% with direct base and joint targets and PID. This comparison changes the control interface and does not isolate language.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-joint-interfaces)

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation)

- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)

**延伸阅读 · 不计入本图篇数 / Further reading outside the paper count**

- [CAMFlow · IROS 2026](<https://doi.org/10.1109/IROS61738.2026.11776240>) · 摘要所述的中间做法。策略预测末端位姿和机臂相对状态，分层全身 MPC 求可执行指令。 The abstract describes an intermediate design. The policy predicts a tool pose and relative base–arm state, then hierarchical whole-body MPC computes feasible commands.

<a id="s-training-signals"></a>

### 动作监督、任务回报与偏好对齐 / Action labels, task returns and preferences

本图按焦点策略计数，每篇只在联合分支计一次。AeroManip-VLA 的 PPO 技能用于生成示范，焦点 VLA 接受监督。部分观测抓取用 BC 和 DAgger 训练视觉学生。CALM 用团队回报直接优化各机共享的策略。其他领域还可从轨迹偏好学习，当前联合分支尚未收录这种直接证据。

Each study counts once by its focal joint policy. In AeroManip-VLA, PPO skills generate data for supervised VLA training. Partial-observation grasping trains the visual student with BC and DAgger. CALM directly optimizes team returns. Trajectory preferences are another signal in related work, with no direct example in this branch yet.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-training-signals)

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [强化学习（RL） / Reinforcement learning (RL)](#m-rl)

- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
- [CALM：多机协同运载中的飞行与七关节臂联合控制 / CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](#p-calm26)
- [Swooper：飞行与机腹夹爪开合的联合学习 / Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](#p-swooper26)

**延伸阅读 · 不计入本图篇数 / Further reading outside the paper count**

- [GRAPE · 2025 v2](<https://arxiv.org/abs/2411.19309v2>) · 地面操作。利用成功与失败轨迹间的偏好对齐 VLA，示例说明学习信号还可以是相对评价。 Ground manipulation. GRAPE uses preferences from successful and unsuccessful trajectories to align a VLA with relative evaluations.

<a id="s-guided"></a>

### 跨本体示范与预训练迁移 / Cross-embodiment transfer

比较示范来源、原策略动作空间与目标平台。手持示范可提供工具动作先验，地面操作预训练也可迁移到飞行与夹爪联合策略。

Compare source demonstrations, pretrained action spaces and target platforms. Handheld examples can supply a tool-motion prior; ground manipulation pretraining can also transfer to a flight-and-gripper policy.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-guided)

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il)

- [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

<a id="s-teacher"></a>

### 特权教师与视觉蒸馏 / Privileged-teacher distillation

教师可使用仿真状态，学生仅凭部署时可得的视觉、本体观测和历史复现整机动作。

A teacher uses simulator observations and a student reproduces its whole-body actions using deployable vision, proprioception and history.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-teacher)

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il)

- [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

<a id="s-residual"></a>

### 学习策略的内环动力学补偿 / Inner-loop dynamics compensation

机臂策略给出联合指令后，动力学估计器在内环补偿跟踪误差。此项记录联合控制器的实现与对照。

After the policy commands the base and arm together, a dynamics estimator compensates tracking errors in the inner loop. This entry records an implementation and comparison for whole-body control.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-residual)

[强化学习（RL） / Reinforcement learning (RL)](#m-rl)

- [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)

<a id="s-expert"></a>

### 脚本与策略生成示范 / Scripted and RL demonstrations

在并行仿真中用脚本或学得的子技能生成轨迹，按阶段、接触或成功事件筛选。

Generate simulated trajectories with scripts or learned subskills and filter using contact, stage or success events.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-expert)

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)

- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

<a id="s-digital-twin"></a>

### 真实场景合成观测 / Scene-based synthetic views

用真实场景重建渲染轨迹沿途的相机画面。HUGE-Bench 把三维高斯与碰撞网格对齐，其他工作用高斯场景补充飞行数据或合成机身与手腕视角。

Render camera observations along trajectories in reconstructed scenes. HUGE-Bench aligns Gaussian splats to a collision mesh. Other systems synthesize navigation data or paired body and wrist views.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-digital-twin)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il)

- [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

<a id="s-modular"></a>

### 跨本体策略对照评测 / Matched embodiment evaluation

固定任务后独立更换本体、控制器或策略，用成对的条件比较定位系统性能差异。

Hold the task fixed and vary the embodiment, controller or policy independently for matched comparisons.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-modular)

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il)

- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

<a id="s-vla-evaluation"></a>

### 动作接口与任务评测 / Action-interface evaluation

在带图像和语言的空中任务上运行策略，记录其输出层级，并用任务阶段或执行结果检验飞行、操作与指令完成情况。

Evaluate policies on visual, language-conditioned aerial tasks. Record their action interface and score stages of flight, manipulation or instruction fulfillment.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-vla-evaluation)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)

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

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph)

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

### 2026 · 复合扰动下空中机械臂的学习增强控制 / A Learning-Enhanced Control Scheme for Aerial Manipulator Under Composite Disturbances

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

### 2026 · ALMA：利用语言模型生成训练任务，学习伸臂过程中的飞行补偿 / Adaptive Aerial Loco-Manipulation Policy Learning via LLM-Assisted Proactive Task Generation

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

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermaniplace26)

**方法 / Method**

图像编辑模型按语言指令在场景图上标出放置位置。系统用深度将标记转换为三维坐标，在局部检查碰撞后规划下降和释放动作。输出为释放点，末端朝向没有单独预测。

An image editor marks the instructed placement location. Depth lifts the marker to metric coordinates, local collision checks refine it, and a top-down approach releases the object. The model specifies a release point rather than a full tool orientation.

**实验证据 / Evidence** · 真机实验 / Hardware

100 个室内任务评估放置点预测，作者报告成功率 87%。四自由度臂四旋翼在 25 次实体放置中完成 18 次；两组实验的分母和评价阶段不同。

The authors report 87% placement success on a 100-task indoor test set. A quadrotor with a four-DoF arm completed 18 of 25 physical placements. The two figures refer to separate evaluations.

[视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermaniplace26)

<a id="p-aermanivlm26"></a>

### 2026 · AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models

Sarthak Mishra, Rishabh Dev Yadav, Avirup Das, Saksham Gupta, Wei Pan, Spandan Roy · IEEE IROS · 2026 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS61738.2026.11776870>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermanivlm26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2511.01472v2#S2.SS5>)

**方法 / Method**

预训练 VLM 读取机载画面、语言指令、执行历史和技能清单，每轮选一个离散技能。分割和深度估计给出抓取或放置位置，再由底层控制器执行。

A pretrained VLM uses onboard imagery, instructions, execution history and a skill list to choose one discrete skill per cycle. Segmentation and depth supply grasp or placement locations to the controllers that execute the skill.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真与真机取放。第 II-E 节把成功、失败或超时及感知摘要送回下一轮提示。模型可重新选技能。表 VII 在各组都保留语言，无法据此判断故障恢复是否需要语言。

Simulation and hardware pick-and-place. Section II-E feeds success, failure or timeout and perceptual cues back to the model for skill selection. All variants in Table VII receive language, so this comparison cannot isolate its role in recovery.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermanivlm26)

<a id="p-singh2026aerograb"></a>

### 2026 · AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments

Shivansh Pratap Singh, Naveen Nair, Samaksh Ujjwal, Sarthak Mishra, Soham Patil, Rishabh Dev Yadav, Spandan Roy · IEEE/RSJ IROS · 2026 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS61738.2026.11776670>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=singh2026aerograb)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2603.15097v2#S5.T3>)

**证据与相关资源 / Evidence and resources**

- [作者项目页 · 查看抓取与补看流程 / Project page · Grasp and view-selection pipeline](<https://aerograb.github.io/>)

**方法 / Method**

LLM 将指令拆成场景和目标短语，SAM3 定位对象。系统绕飞获取视角，抓取网络提出六自由度抓姿，再按机械臂可达性和整机碰撞条件筛选。

An LLM splits the instruction into scene and object prompts for SAM3. The vehicle orbits for views. A grasp network proposes 6-DoF poses, filtered for arm reach and whole-body collisions.

**实验证据 / Evidence** · 真机实验 / Hardware

实机验证包括桌面、窗口和货架场景。表 III 的无碰撞抓取率为 80%，取消实时感知更新后为 46.66%。该对照检验在线更新，未单独移除语言。

Hardware tests cover tabletops, windows and shelves. Table III reports 80% collision-free grasps with the full system and 46.66% without real-time perception updates. This contrasts feedback settings, with no language ablation.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-singh2026aerograb)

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

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeromanipvla)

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

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvlaplus)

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

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvla)

<a id="p-ambench"></a>

### 2026 · AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning

Wang et al. · CoRL · 会议 / Conference · [原文 / Primary source](<https://ambench.github.io/>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2609.00641v1#A4.T14>)

**策略与训练信号 / Policy and training signal** · 仿真接口消融 · 示范训练 DP、ACT 和多任务微调 π₀.₅ / Simulated interface ablations · DP, ACT and multitask π₀.₅ fine-tuning on demonstrations

**动作接口 / Action interface** · 直接接口输出机体位姿、臂关节角和夹爪指令，另测末端参考接口 / Direct base pose, arm joint angles and gripper command, compared with tool targets

**方法 / Method**

四种平台、12 项任务。第 4.2 节和附录 D.2 比较两种接口。直接预测机体与臂关节目标的实验归入联合策略，预测末端目标后交给逆运动学或全身 MPC 的实验归入显式分配。

Four platforms and 12 tasks. Section 4.2 and Appendix D.2 compare direct base and arm targets with tool targets realized through inverse kinematics or whole-body MPC. Each interface supports its respective branch.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 14 的 π₀.₅ 多任务微调策略在推滑块仿真中每组测试 30 次。直接机臂目标配 PID 为 43.3%，末端目标配 IK-PID 或 MPC 均为 100%。这组实验比较接口和控制链，未隔离语言贡献。真机另测末端策略。

Table 14 reports 30 simulated slider pushes per configuration with multitask π₀.₅. Direct base and joint targets with PID reached 43.3%. Tool targets with IK-PID or MPC each reached 100%. This compares control pipelines, leaving the language contribution untested. Hardware used a separate tool policy.

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-ambench)

<a id="p-calm26"></a>

### 2026 · CALM：多机协同运载中的飞行与七关节臂联合控制 / CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning

Jiaxi Huo, Petre Ricioppo, Fausto Francesco Lizzio · arXiv · 2026-10-13 · v2 10-29 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.18425v2>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2610.18425v2#S4.SS3>)

**策略与训练信号 / Policy and training signal** · 各机共享策略参数，以 MAPPO 优化团队回报 / Parameter-shared policy trained on team returns with MAPPO

**动作接口 / Action interface** · 每机 12 维，三向加速度、滚转与俯仰角速度参考、七个臂关节目标 / 12D per aircraft, with three accelerations, roll and pitch rates and seven arm joint targets

**方法 / Method**

三架飞行机械臂共同提篮跟踪移动目标。训练时评价器读取全局状态，执行时每架飞行器用本机观测和估计量，同时给出飞行与关节参考。见第 IV-C 节。

Three aerial manipulators carry a basket while tracking a moving target. Training uses a centralized critic. At execution each aircraft maps local observations and estimates to flight and joint references together (§IV-C).

**实验证据 / Evidence** · 仿真 / Simulation

在留出轨迹仿真中，篮筐位置和姿态平均误差为 7.68 cm、3.3°，匹配的带臂基线为 10.95 cm、4.7°。这里的多智能体指协同控制的飞行器，任务不涉及语言选物或调用 VLA。

On held-out simulated paths, mean basket position and orientation errors were 7.68 cm and 3.3° versus 10.95 cm and 4.7° for the matched arm baseline. Agents here are cooperating aerial robots. The task involves neither language grounding nor VLA calls.

[强化学习（RL） / Reinforcement learning (RL)](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-calm26)

<a id="p-clarim26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation

Wenhui Hu, Duoyao Xu, Xinhao Jiang, Chenyue Zhou, Zhijie Yan, Xiyu Wang, Zhiyuan Liu, Qiu Shen, Xiaoxiao Long, Zihao Zhang · arXiv · 2026-12-25 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.42007>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=clarim26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.42007v1#S4.T2>)

**方法 / Method**

智能体解释并核验目标与参照物的关系。核验失败后利用局部场景图与失败记录修正候选，几何规划器重新选择观察视角。

An agent parses and verifies spatial relations. After a mismatch it revises candidates with a local scene graph and failure history. A geometric planner selects the next view.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

地面移动操作。表 II 中完整方法抓取成功 20/27，去掉反馈后 17/27。反馈用于抓前消歧，未单独检验接触故障恢复。

Ground mobile manipulation. Table II reports 20/27 successful grasps with feedback versus 17/27 without. Feedback resolves pre-grasp ambiguity. Recovery from contact faults was not isolated.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-clarim26)

<a id="p-impedance26"></a>

### 2026 · 基于异策略积分强化学习的空中机械臂接触阻抗控制 / Contact-model-free optimal impedance control of aerial manipulators via off-policy integral reinforcement learning

Zeming Zhang, Xu Tang, Yan Xiao, Dong Ye · International Journal of Micro Air Vehicles 18, e021 · 10-30 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.48130/mav-0026-0019>)

**方法 / Method**

沿接触面法向调节作用力。利用交互轨迹学习随时间变化的刚度与阻尼，无需预先确定接触模型参数。

Off-policy integral reinforcement learning estimates time-varying stiffness and damping along the surface normal from interaction trajectories, without prescribed contact parameters.

**实验证据 / Evidence** · 仿真 / Simulation

数值实验针对平面接触力调节，假设飞行基座稳定悬停。完整机臂耦合下的实飞力控仍待验证。

Numerical tests examine planar contact with a stabilized hovering base. Force control on a freely moving coupled system still requires hardware evaluation.

[接触力与阻抗学习 / Learned contact impedance](#m-force-learning) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-impedance26)

<a id="p-dive2sky26"></a>

### 2026 · Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation

Rui Jin, Haoran Zhao, Zekun Yang, Zetong Huang, Lihua Xie · arXiv · 2026-12-26 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.42826>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=dive2sky26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.42826v1#S7.T2>)

**证据与相关资源 / Evidence and resources**

- [表 III · CrossFly 的 36/48 指两处导航目标均在 1 米内。48 次均无旋翼接触。 / Table III · 36/48 reached within 1 m of both CrossFly goals. All 48 runs avoided rotor contact.](<https://arxiv.org/html/2612.42826v1#S7.T3>)
- [表 IV · 一次跨房间演示共 16 次请求、560 秒。人为掉物后 0.43 秒报失，84 秒重新抓住。未报告重复恢复率。 / Table IV · One 560 s transfer used 16 requests. After an induced drop, loss was reported at 0.43 s and the object was grasped again at 84 s. No recovery rate was estimated.](<https://arxiv.org/html/2612.42826v1#S7.T4>)
- [作者主页 · 截至 2026-12-30，未查到 Dive2Sky 的公开实现。 / Author page · No public Dive2Sky implementation located as of 2026-12-30.](<https://bbbbigrui.github.io/>)
- [开源评测平台 · AM-Bench 提供仿真任务与基线，未包含 Dive2Sky 完整系统。 / Open benchmark · AM-Bench provides tasks and baselines. The full Dive2Sky system is separate.](<https://github.com/ambench/ambench>)

**方法 / Method**

Skydive 通过面板请求导航、抓取、放置、推或拉。机载系统把点击帧的像素定位到世界坐标，接近时修正估计，枚举机臂构型并沿路径检查旋翼净空。每次请求从悬停开始，执行后回到悬停。抓放核验返回成功、失败或证据不足，掉落后的搜索与重抓由智能体决定。文中未报告调用 VLA。

Skydive requests navigation, picking, placing, pushing or pulling through a panel. Onboard software grounds a pixel from its original frame, refines the estimate on approach, enumerates base–arm poses and checks rotor clearance along the path. Requests run between hovers. Grasp and placement checks return yes, no or unclear. The agent can search or retry. No VLA call is reported.

**实验证据 / Evidence** · 仿真 / Simulation

全部为仿真。表 II 选取 AM-Bench 的 4 项任务，各测 10 次。原时限内计入智能体思考时间合计 1/40，扣除后 29/40。放宽到每次 15 分钟并计入思考时间后为 39/40。传感器、分割与计时条件影响比较。

Simulation only. Table II tests four AM-Bench tasks ten times each. At the original deadlines the totals were 1/40 including agent deliberation and 29/40 excluding it. With 15 minutes per trial including deliberation, the total was 39/40. Sensing, segmentation and timing differ between systems.

[整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-dive2sky26)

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

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=flybycode)

**方法 / Method**

语言模型生成任务程序，并在仿真中另写观察或探查程序，补充执行证据后修改任务程序。

A coding agent generates a task program and separate simulated viewing or probing programs, then revises the task program from the additional evidence.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

六项仿真任务有成组反馈对照，经修订的程序还在实机演示了多阶段操作。

Paired feedback comparisons span six simulated tasks. Revised programs also execute multistage interactions on hardware.

[跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flybycode)

<a id="p-wholebodyvla2026"></a>

### 2026 · 从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation

Rui Jin, Weixiang Guo, Haotian Jin, Xinhang Xu, Ruiyang Liu, Haoran Zhao, Yi Wang, Weiqi Gai, Kun Cao, Lihua Xie · arXiv · 2026-09-30 · v2 12-28 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.39670v2>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=wholebodyvla2026)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2609.39670v2#S5.SS1>)

**策略与训练信号 / Policy and training signal** · 局部 π₀.₅ 策略 · 合成示范监督微调 / Local π₀.₅ policy · SFT on synthetic demonstrations

**动作接口 / Action interface** · 每步 8 维，机体三维位移和偏航增量、三个臂关节目标、夹爪闭合得分 / 8D per step, with 3D base translation and yaw offsets, three joint targets and a gripper closure score

**方法 / Method**

第 V 节算法 1 中，LLM 利用预建场景图与固定技能库编排 Navigate、ExecuteVLA、Recover。有限状态机核验交接条件后调用局部 π₀.₅。模型读取机身与腕部图像、本体状态和子指令，MPAE 按实测进度衔接动作段。

In Algorithm 1 (§V), an LLM uses a prebuilt scene graph and fixed skills to compose Navigate, ExecuteVLA and Recover. A state machine checks the handoff and invokes local π₀.₅ with body and wrist images, proprioception and a subinstruction. MPAE aligns chunks to measured progress.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

v2 表 V 的多房间仿真中，分层系统为 48/50，整任务 VLA 为 13/50。两组都用 MPAE，差异还涉及定位、导航和交接。第 VIII-B 节真机跨房间浇水为 2/5，未设实机对照。

In v2 Table V, the hierarchy completed 48/50 multi-room simulations versus 13/50 for a whole-task VLA. Both used MPAE. Grounding, navigation and handoffs also differed. Physical cross-room watering succeeded in 2/5 trials without a hardware baseline (§VIII-B).

[从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-wholebodyvla2026)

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

<a id="p-atap26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes

Jingzhi Cui, Xuefeng Liu, Feng Han, Xinyu Liu, Wei Chen, Jianwei Niu · arXiv · 2026-09-20 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.23504>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=atap26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2609.23504v1#S5.T3>)

**方法 / Method**

首帧调用一次 VLM 提取目标与功能类型，后续保留功能词查询。规划器选择能验证遮挡假设的视角，再筛选抓姿。

A single initial VLM call identifies the object and affordance. An affordance term guides later predictions. A planner chooses views that verify occluded regions before grasp selection.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真和地面 FR3。表 III 的完整方法在 20 次杯子试验中有 13 次抓住杯柄，评测的是抓前观察与功能部位抓取。

Simulation and a ground-based FR3. The full method grasped the handle in 13/20 mug trials in Table III. These trials test pre-grasp observation and functional grasping.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-atap26)

<a id="p-coupled26"></a>

### 2026 · 机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation

Rishabh Dev Yadav, Samaksh Ujjawal, Shivansh Pratap Singh, Akshat Singh, Sihao Sun, Spandan Roy, Wei Pan · arXiv:2605.14805 · v1 05-14 → v3 12-16 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2605.14805>)

**方法 / Method**

从机体与关节的历史状态学习动力学模型未能解释的偏差。执行时固定非线性编码器，用贝叶斯更新调整线性解码器，将残差预测送入模型预测控制器（MPC）。

A history encoder models residuals across base and arm states. A Bayesian update adapts a linear decoder online, supplying corrected dynamics to model predictive control (MPC).

**实验证据 / Evidence** · 真机实验 / Hardware

四旋翼搭载两自由度机械臂，实飞测试包括 500 g 载荷释放。指标是机体位置、偏航和关节跟踪误差。未测视觉抓取成功率或整机节能。引文采用 12 月修订稿，文首注明 IEEE T-RL 已接收。

A quadrotor with a two-joint arm was tested in flight, including a 500 g payload release. Results cover base, yaw and joint tracking. Visual grasp success and task energy were not evaluated. The cited December revision reports acceptance by IEEE T-RL.

[耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-coupled26)

<a id="p-graspprior26"></a>

### 2026 · 执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping

Weiliang Deng, Zhengyang Dang, Yao Mu, Ximin Lyu · arXiv:2609.18153 · v1 09-16 → v2 10-22 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.18153>)

**方法 / Method**

保留解析轨迹优化器。用求解结果更新轨迹初值先验，再以接触、提离和任务完成反馈训练轨迹评价器，供候选排序或优化时使用。

An analytical optimizer refines initial trajectories drawn from a learned prior. A critic trained on contact, lift and completion can rank candidates or guide optimization through a differentiable cost.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真消融与三自由度 Delta 臂真机演示。状态估计使用动捕和惯性测量。轨迹评价器中的能量函数是优化代价，不能当作整机耗电量。

Simulation ablations and hardware demonstrations use a three-DoF Delta arm, with motion capture and IMU on hardware. The critic energy is an optimization score, distinct from electrical consumption.

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-graspprior26)

<a id="p-prompt2fly26"></a>

### 2026 · Prompt2Fly：语言驱动的行为树与视觉引导空中取放 / Prompt2Fly: An LLM and Vision-Language Behavior Tree Framework for Autonomous Aerial Transportation

Miguel Gil-Castilla, Mrunal Sarvaiya, Guillermo Heredia, Anibal Ollero, Giuseppe Loianno · arXiv:2612.15907 · 12-09 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.15907>)

**方法 / Method**

大语言模型将运输指令分解为可响应执行反馈的行为树。视觉语言模型根据机载画面引导接近，系统依次完成磁吸对准、拾取和转运。

An LLM assembles a reactive behavior tree from transport skills. A vision-language model guides approach from onboard imagery before magnetic alignment, pickup and delivery.

**实验证据 / Evidence** · 真机实验 / Hardware

真机使用绳悬磁吸装置，物体顶部有金属板。可借鉴任务分解与视觉引导流程，未涉及独立多关节臂的动作分配。

Hardware uses a cable-suspended magnet and metal plates on the objects. The evidence concerns skill sequencing and visual guidance. The platform has no articulated arm.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-prompt2fly26)

<a id="p-rlest26"></a>

### 2026 · 以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty

Shivansh Pratap Singh et al. · IEEE CASE · 2026 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/CASE69030.2026.11704236>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2606.16621v1>)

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

### 2026 · 软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning

Aabhash Bhandari, Jason Wakim Richards, Miguel Fernandez-Cortizas, Holger Voos · arXiv:2612.15255 · 12-09 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.15255>)

**方法 / Method**

约束逆运动学选择终态构型，RRT* 规划避障路径，非线性 MPC 生成轨迹。高斯过程修正常曲率模型预测的软臂末端位置。

Constrained inverse kinematics selects the final configuration. RRT* finds a collision-free path and nonlinear MPC generates trajectories. A Gaussian process corrects the constant-curvature prediction of the soft arm tip.

**实验证据 / Evidence** · 仿真 / Simulation

全驱无人机与连续软臂的软件在环仿真。场景 A 中抓取从 1/5 提高至 4/5，场景 B 两组均为 5/5。改善与障碍布局有关，每组只有 5 次，尚无实飞结论。

Software-in-the-loop only, with a fully actuated UAV and a continuum arm. Grasps improved from 1/5 to 4/5 in scene A and stayed at 5/5 in B. Each condition had five attempts.

[末端位置残差估计 / Tool position residuals](#m-tip-state) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-softgp26)

<a id="p-swooper26"></a>

### 2026 · Swooper：飞行与机腹夹爪开合的联合学习 / Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper

Ziken Huang, Xinze Niu, Bowen Chai, Renbiao Jin, Danping Zou · IEEE RA-L 11(2), 2298–2305 · 2026-02 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2025.3643298>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2603.05935v1>)

**策略与训练信号 / Policy and training signal** · 两阶段 PPO，先学飞行，再用抓取回报联合微调 / Two-stage PPO for flight followed by joint fine-tuning for grasping

**动作接口 / Action interface** · 总推力、三轴机体角速度与夹爪开度（五维，无独立臂关节） / Collective thrust, three body rates and gripper opening (5D, no articulated arm)

**方法 / Method**

学习飞行后加入夹爪指令和抓取奖励。部署时同一网络控制接近运动和闭合时机。此处的微调用任务回报更新策略。

Gripper control and grasp rewards enter after flight training. A single network handles the approach and gripper timing. Fine-tuning uses task returns.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真训练后直接部署，真机 25 次试验成功 21 次（84%）。Vicon 动捕与惯性测量单元提供状态。结果支持飞行与开合时序协调，无法检验多关节分工或语言泛化。

After simulation training, the policy succeeded in 21 of 25 physical trials (84%) using Vicon and IMU state inputs. This tests flight and gripper timing. Arm allocation and language transfer were outside the experiment.

[强化学习（RL） / Reinforcement learning (RL)](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-swooper26)

<a id="p-cfcarm26"></a>

### 2026 · 时序网络估计旋翼气流扰动下的连续臂末端位置 / Temporal Learning for End-Effector Position Estimation under Aerodynamic Disturbances in Aerial Continuum Manipulation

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

<a id="p-avocado"></a>

### 🟠 新增 / Added · 2026 · 牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation

Zhichao Liu, Jingzong Zhou, Caio Mucchiani, Konstantinos Karydis · Advanced Robotics Research 2(1) · online 2025 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1002/adrr.202500003>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=avocado)

[查看正文证据 / Full-text evidence](<https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adrr.202500003>)

**方法 / Method**

分割和深度点云给出果实位姿，以固定偏移估计果梗位置。规划器安排一臂固定果梗，另一臂旋转果实。

Segmentation and depth give a fruit pose. A fixed offset locates the peduncle. One arm stabilizes it as the other twists the fruit.

**实验证据 / Evidence** · 真机实验 / Hardware

第 4.3 节果园试验固定机体，检测后不再更新果实位姿。第 4.4 节整机由人驾驶接近并悬停，操作人造果实。

The aircraft stayed fixed in orchard tests (§4.3), with no fruit pose updates after detection. A pilot flew and hovered for the integrated test on an artificial avocado (§4.4).

[目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-avocado)

<a id="p-casevlm26"></a>

### 2026 · 视觉语言模型引导的无人机抓取与目标对准 / Vision-Language Guided Aerial Manipulation for Autonomous UAV Grasping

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

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=partialgrasp26)

**策略与训练信号 / Policy and training signal** · 视觉学生策略 · 行为克隆与 DAgger 教师标注 / Visual student · BC and DAgger with teacher labels

**动作接口 / Action interface** · 总推力、机体角速度、机械臂关节与夹爪闭合指令 / Thrust, body rates, arm joints and gripper closure

**方法 / Method**

特权教师用 PPO 学习抓取和提离。图中归类的是视觉学生，它根据双视角点云、观测历史和本体状态模仿教师，先用行为克隆训练，再对学生访问的状态追加教师标注并进行监督更新。

A privileged teacher learns grasping and lifting through PPO. The mapped visual student uses dual-view point clouds, history and proprioception. It first clones the teacher, then receives supervised updates using teacher labels at student-visited states.

**实验证据 / Evidence** · 仿真 / Simulation

主要结果使用仿真锁定与载荷模型。跨模拟器补充试验包括原生接触，文中没有报告实机抓持保持率。

Main trials use virtual latching and a payload model. Additional cross-simulator tests include native contact. Physical retention rates were not reported.

[监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-partialgrasp26)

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

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pifly)

<a id="p-flyinghand"></a>

### 2025 · Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning

He et al. · RSS · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2504.10334>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2504.10334v1#S8.T5>)

**策略与训练信号 / Policy and training signal** · 仿真对照组 · 脚本示范训练的关节空间 ACT / Simulation baseline · joint-space ACT on scripted demonstrations

**动作接口 / Action interface** · 对照组同时预测机体位姿和各臂关节角。主方法预测末端参考 / The baseline predicts base pose and arm joint angles. The main policy predicts tool targets

**方法 / Method**

主方法以末端为中心，全身 MPC 分配机体与关节运动。第 VIII-E1 节另用同一批轨迹训练 ACT 对照组，把观测与动作中的末端位姿换成机体位姿与臂关节角。仅该对照组计入联合动作学习。

The main system maps tool motion to base and joint commands with whole-body MPC. In §VIII-E1 an ACT baseline uses the same demonstrations with base pose and arm angles replacing tool pose in observations and actions. Only this baseline counts as a direct joint policy.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 V 仿真插孔，同一训练预算下关节空间 ACT 成功 9/50，末端空间 ACT 成功 23/50。转阀两组均为 50/50。论文另有四自由度臂六旋翼实机演示。

In Table V simulated peg insertion, joint-space ACT achieved 9/50 versus 23/50 for tool-space ACT under matched training budgets. Both achieved 50/50 on valve turning. Separate hardware demonstrations used a hexarotor with a four-DoF arm.

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [监督模仿学习（IL） / Supervised imitation (IL)](#m-joint-il) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flyinghand)

<a id="p-rekep"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2025 · ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation

Wenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, Li Fei-Fei · CoRL 2024 · PMLR 270 (2025) · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v270/huang25g.html>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=rekep)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2409.01652v1#S3.SS3>)

**方法 / Method**

视觉模型提议关键点，VLM 从指令与标记图生成分阶段目标和路径约束。求解器持续根据关键点位置重算末端动作，约束失效时可回到前一阶段。

A VLM takes visual keypoints and an instruction to generate subgoal and path constraints. Tracking and optimization update end-effector motions. The controller can backtrack when a constraint fails.

**实验证据 / Evidence** · 真机实验 / Hardware

地面移动单臂与固定双臂。表 2 的预设外扰试验中，自动生成约束完成 8/30，人工约束完成 14/30。计数是整项任务完成次数。

Mobile single arm and fixed dual arms on the ground. In Table 2 under prescribed disturbances, generated constraints completed 8/30 tasks and hand-written constraints 14/30. These are whole-task outcomes.

[任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rekep)

<a id="p-apvlm"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2025 · AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models

Venkatesh Sripada, Samuel Carter, Frank Guerin, Amir Ghalamzan · arXiv · v2 2025-06-09 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2409.17641v2>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=apvlm)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2409.17641v2#S3.SS1>)

**方法 / Method**

VLM 根据问题与图像判断证据是否充分，在虚拟三维网格上选择相机位置与朝向。机械臂带动相机移动。

The VLM judges whether the current image answers a question and selects a camera position and orientation on a virtual grid. A robot arm moves the camera.

**实验证据 / Evidence** · 真机实验 / Hardware

在 UR5 和 Franka Panda 上验证主动视觉问答。未评测抓取或掉落恢复。

Active visual question answering on UR5 and Franka Panda. Grasping and drop recovery were outside the evaluation.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-apvlm)

<a id="p-fault21"></a>

### 🟠 新增 / Added · 2021 · 空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector

Gowtham Garimella, Matthew Sheckells, Soowon Kim, Gabriel Baraban, Marin Kobilarov · IEEE Robotics and Automation Letters 6(4), 7501–7508 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2021.3093864>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=fault21)

**证据与相关资源 / Evidence and resources**

- [作者早期技术稿图 8 · 跟踪丢失后退回重试。此处只对照恢复流程。 / Earlier technical report, Fig. 8 · Backtracking and retry after tracking loss. Cited for the recovery logic only.](<https://asco.lcsr.jhu.edu/wp-content/uploads/2018/10/framework-reliable-aerial-1.pdf#page=6>)

**方法 / Method**

系统根据接触力及传感器偏置估计判断操作完成或失败，按所在阶段触发预设的恢复动作。

The system uses contact-force and sensor-bias estimates to assess completion or failure. A detected fault triggers a predefined fallback for the current phase.

**实验证据 / Evidence** · 真机实验 / Hardware

包裹分拣与传感器放置提供了不依赖语言的恢复对照。证据限于系统可识别的故障。

Package sorting and sensor placement illustrate recovery without language for faults the system can recognize.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-fault21)

[返回方法目录 / Back to families](#families) · [仓库首页 / Repository home](../)
