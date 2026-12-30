# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/methods/) · [仓库首页 / Repository home](../) · [联合机臂学习 / Base–arm learning](#g-joint-policy) · [失败诊断与自主恢复 / Failure diagnosis and recovery](#s-recovery-evidence) · [三维对照 / Compare configurations](#compare) · [语言与恢复 / Language and recovery](#roles) · [方法目录 / Browse families](#families) · [共用技术 / Shared techniques](#techniques) · [论文索引 / Paper index](#studies)

[![低空作业机械臂学习方法总图 / Learning methods for aerial manipulation](overview.svg)](https://lianyi233.github.io/paper-reading/methods/)

[中文矢量全图](https://lianyi233.github.io/paper-reading/methods/overview.svg) · [Full figure in English](https://lianyi233.github.io/paper-reading/methods/overview-en.svg)

每个方法节点按它直接决定的作业变量归入一类。飞行与观测方法选择航迹、停止位置或相机视角。末端操作方法选择抓放目标、末端动作或夹爪指令。机臂协同方法联合选择机体和末端动作，或显式考虑两者的可达性、时序或动力学耦合。同一篇论文可分别为多个方法提供证据。训练、数据和评测技术通过共用技术索引查阅。

Each method belongs to one family according to the decision it makes. Flight and observation methods select a flight path, stopping point or viewpoint. Tool methods specify a grasp or placement goal, tool action or gripper command. Coordination methods choose linked base and tool actions or explicitly account for their joint reachability, timing or dynamics. Papers can support multiple methods. The shared index covers training, data and evaluation.

默认采用自由展开的分支网络、小字号卡片与曲线连线。拖动节点移动位置，拖动任一连线调整弯曲方向。布局保存在当前浏览器。“适应”调整视野，“恢复默认布局”恢复初始排版，“导出当前布局 SVG”可保存排好的矢量图。

The default view uses a freely arranged branching network, compact type and curved connections. Drag nodes to reposition them and drag lines to bend them. The layout is saved in this browser. Fit frames the drawing, Reset layout restores the default, and Export layout as SVG saves your arrangement.

**2026-12-30** · 3 个方法领域 / families · 31 种方法 / methods · 61 条文献 / publications · 54 条方法关联 / method connections

其中 38 篇研究空中作业，涵盖仿真、分系统和整机实验。另有 23 篇标为“地面对照”，供比较语言理解、纠错和执行方式，不计入飞行验证。

The 38 aerial studies include simulations, subsystem tests and integrated experiments. The 23 studies marked “Ground comparison” illustrate language use, recovery and execution. They do not count as flight validation.

文献取自论文原文与作者项目页。年份依所引版本记录，出版类型与实验条件在论文卡片上分别标明。一篇研究可以在多个环节提供证据，41 篇归入多种方法，共形成 141 条方法与论文的对应关系。

Sources are original publications and author project pages. Years follow the cited records. Each paper card identifies publication type and experimental setting. 41 studies contribute to more than one method, giving 141 method–paper assignments.

图谱有 35 条同分支方法连线和 19 条跨分支方法连线。“组合使用”表示论文把两种做法用在同一系统或流程中。“方法对照”指出两种做法在输入、输出或求解方式上的区别。每条线都附有说明和论文卡片，可据此核对原文是否做过直接实验比较。

The graph contains 35 within-family and 19 cross-family method links. “Used together” connects approaches combined in a reported system or workflow. “Method comparison” identifies a difference in inputs, outputs or procedure. Each connection cites paper cards where readers can check whether the authors ran a head-to-head experiment.

<a id="updates"></a>

## 🟠 2026-12-30 · 本次新增 / New additions

[在总图中查看 / Show on map](https://lianyi233.github.io/paper-reading/methods/#updates) · 25 篇论文 / papers · 9 个方法 / methods · 13 条关联 / links

橙底为新增方法，橙框为补入文献的已有方法。角标统计每个方法本次新增的论文。橙色连线为新增关联。日期对应收录时间，出版或修订信息见各论文卡片。

Orange fills mark new methods, outlines flag additional evidence, badges count added papers per method and orange lines mark new connections. Dates of publication or revision appear on each paper card.

- [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado) — [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [非语言策略与控制 / Policies and control without language](#m-visual-policy)
- [空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector](#p-fault21) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [非语言策略与控制 / Policies and control without language](#m-visual-policy)
- 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep) — [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26) — [视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](#p-clarim26) — [视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models](#p-apvlm) — [视角选择与主动补看 / Choosing the next view](#m-next-view) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack)
- 地面对照 / Ground comparison · [VLAs-as-Tools：将视觉语言动作模型作为长程操作工具 / Towards Long-horizon Embodied Agents with Tool-Aligned Vision-Language-Action Models](#p-vlas-as-tools) — [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack)
- 地面对照 / Ground comparison · [REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](#p-reflect23) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [DoReMi：持续监测计划约束并在执行偏离时重规划 / DoReMi: Grounding Language Model by Detecting and Recovering from Plan-Execution Misalignment](#p-doremi24) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [AHA：利用合成失败轨迹训练视觉语言诊断模型 / AHA: A Vision-Language-Model for Detecting and Reasoning Over Failures in Robotic Manipulation](#p-aha25) — [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [FailSafe：视觉语言模型定期接管并修正 VLA 动作 / FailSafe: Reasoning and Recovery from Failures in Vision-Language-Action Models](#p-failsafe26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [FIT-MAC：区分选错物体和动作失误 / FIT-MAC: A Closed-Loop Multi-Agent Framework for Robust Vision-Language-Action Models](#p-fitmac26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](#p-flare26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [Cracking Mobile Manipulation：依据失败分析设计底盘与末端干预 / Cracking Mobile Manipulation: From Failure Diagnosis to Agentic Robot System](#p-crackmobile26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack)
- 地面对照 / Ground comparison · [Context-Aware Failure Recovery：将计划违规与物理执行失败交给同一决策模型 / Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution](#p-contextrecovery26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](#p-bayesianrua26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [LEAF：区分当场修复和重置后重试的评测基准 / LEAF: Do Agent-as-Policy Robots Notice and Fix Their Own Failures?](#p-leaf26) — [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [RESCUE：用仿真分支检验报警后干预是否值得 / RESCUE: Is This Alarm Worth Acting On? Counterfactual Evaluation of VLA Runtime Monitors](#p-rescue26) — [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)
- 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- 地面对照 / Ground comparison · [VLA-Corrector：按阶段选择恢复提示，纠正冻结策略 / VLA-Corrector: Stage-Aware Observable State Understanding for Prompt-Based Closed-Loop Recovery of Vision-Language-Action Policies](#p-vlacorrector26) — [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor)

[Agent 调用 VLA 与技能编排 / Agents invoking VLAs and other skills](#s-agent-vla) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-agent-vla)

<a id="coordination-science"></a>

## 机臂协同的科学问题与方法 / Science and methods of base–arm coordination

**感知不确定条件下的机臂动作分配 / Base–arm motion allocation under perceptual uncertainty**

在飞行与伸臂共同改变目标观测和动作可执行性的条件下，如何根据任务需求与执行反馈，选择并调整机体—机械臂的运动组合，使已学操作技能在新机位、新目标上可靠完成？

When flight and arm motion alter both target observations and action feasibility, how can task requirements and execution feedback determine a base–arm motion combination that transfers a learned manipulation skill to new viewpoints and targets?

同一夹爪轨迹可由不同的机体与关节运动实现。这些实现会留下不同的目标可见性、臂展余量和飞行状态，因此当前末端对准程度不足以决定后续操作能否成功。

Different combinations of base and joint motion can realize the same tool trajectory. They leave different target visibility, arm reach and flight states, so current tool alignment alone does not determine whether the next interaction will succeed.

作业协调描述阶段与故障决策，全身控制描述运动分配，联合机臂学习按系统架构分支。同一系统可跨层关联，训练信号与动作接口另作标签。

Task coordination covers stage and fault decisions. Whole-body control covers motion allocation. Joint learning branches by architecture. A system can span layers. Training signal and action interface are separate tags.

| 协同方法 / Mechanism | 输出 / Output |
| --- | --- |
| [作业条件与阶段协调 / Task conditions and stage coordination](#g-task-coordination) | 作业状态或技能的选择，以及可执行条件。 A selected operation state or skill and the conditions for execution. |
| [参考轨迹驱动的全身控制 / Reference-based whole-body control](#g-ee-allocation) | 满足任务参考的机体与关节指令，以及经反馈修正的轨迹。 Base and joint commands tracking the reference, including feedback-refined trajectories. |
| [联合机臂学习 / Joint base–arm learning](#g-joint-policy) | 区分谁调用策略、谁决定机体运动、谁在失败时接管。只有同一策略同时输出飞行与操作指令的空中配置计入直接联合输出。 Identify who invokes the policy, decides base motion and intervenes. Direct joint outputs count only aerial policies that command flight and manipulation together. |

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

[从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery)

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

<a id="m-joint-il"></a>
<a id="m-rl"></a>
<a id="g-joint-policy"></a>

### 联合机臂学习 / Joint base–arm learning

按系统架构浏览。直接输出看动作接口，Base 看与 VLA 配合的传统模块或基础策略，Agent 看谁发起调用。标签可重叠，另列监控接管和两类无 VLA 对照。

Direct prediction describes the action interface. Base identifies a conventional module or base policy paired with a VLA. Agent identifies the caller. Tags overlap. The map also covers takeover and two comparison groups without VLAs.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#g-joint-policy)

**输入 / Inputs**

视觉与本体观测、任务目标，以及模型支持的语言条件。

Visual and proprioceptive observations, task goals, and language conditioning where supported.

**待研究的问题 / Research questions**

匹配感知、执行器与时间预算后，哪些异常需要主动核验？何时简单回退、几何重规划或智能体干预更有效？

With perception, executors and time matched, which faults require active verification? When do fixed fallbacks, geometric replanning or agent intervention work best?

**架构覆盖 / Architecture coverage · 40**

去重后共 20 篇空中作业、20 篇地面对照。同一论文可涉及多种架构，各行篇数有重叠。

The 20 aerial studies and 20 ground comparisons can each cover multiple architectures. Row counts overlap.

| 架构 / Architecture | 空中 / Aerial | 地面对照 / Ground | 直接联合输出 / Direct joint outputs |
| --- | ---: | ---: | ---: |
| [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) | 5 | 0 | 5 |
| [VLA + Base 混合系统 / VLA + Base](#m-vla-base) | 6 | 12 | 5 |
| [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) | 1 | 4 | 1 |
| [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) | 0 | 8 | 0 |
| [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) | 5 | 9 | 0 |
| [非语言策略与控制 / Policies and control without language](#m-visual-policy) | 8 | 0 | 6 |

**直接联合输出子集 / Direct joint outputs · 12**

机体与臂关节 / Base and arm joints · 9 · 机体与夹爪 / Base and gripper only · 3

以具体模块的监督目标为准。用专家或教师动作拟合策略属于监督模仿学习。SFT 是微调方式，标签若是失败解释、风险或进度，只说明有监督训练。单独标注 Agent 的调用机制。原联合机臂动作学习子集按每篇主配置计一次。

Inspect the training target for each module. Fitting expert or teacher actions is supervised imitation. SFT describes fine-tuning. Explanation, risk and progress labels establish supervision for those tasks. Agent invocation is recorded separately. Count one primary configuration per direct joint study.

[三维对照 / Compare configurations](#compare) · [仅看直接联合输出 / Direct joint outputs only](https://lianyi233.github.io/paper-reading/methods/#compare?scope=joint)

[Agent 调用 VLA 与技能编排 / Agents invoking VLAs and other skills](#s-agent-vla) · [多模态失败诊断与自主恢复 / Multimodal failure diagnosis and autonomous recovery](#s-recovery-evidence) · [直接机臂目标与末端参考的对照 / Direct joint commands versus tool references](#s-joint-interfaces) · [动作监督、任务回报与偏好对齐 / Action labels, task returns and preferences](#s-training-signals)

| 训练 / Training | 代表工作 / Study | 策略与训练信号 / Policy and training signal | 动作接口 / Action interface |
| --- | --- | --- | --- |
| 模仿学习 IL / Imitation · IL | [AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus) | 级联策略 · 专家动作流匹配监督<br>Cascaded policy · flow matching on expert actions | 飞行速度与偏航角速度、关节角、夹爪状态<br>Flight velocity, yaw rate, joint angles and gripper state |
| 模仿学习 IL / Imitation · IL | [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla) | 评测的 VLA 基线 · 遥操作示范监督<br>Evaluated VLA baselines · teleoperation demonstrations | 飞行、机械臂关节与夹爪<br>Flight, arm joints and gripper |
| 模仿学习 IL / Imitation · IL | [From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026) | 局部 π₀.₅ 策略 · 合成示范监督微调<br>Local π₀.₅ policy · SFT on synthetic demonstrations | 每步 8 维，机体三维位移和偏航增量、三个臂关节目标、夹爪闭合得分<br>8D per step, with 3D base translation and yaw offsets, three joint targets and a gripper closure score |
| 模仿学习 IL / Imitation · IL | [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly) | π₀ 策略 · 遥操作与合成数据监督微调<br>π₀ policy · SFT on teleoperated and synthetic data | 机体相对运动与机腹夹爪指令<br>Relative vehicle motion and underbody gripper command |
| 模仿学习 IL / Imitation · IL | [AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla) | VLA 策略 · 示范监督微调<br>VLA policy · SFT on demonstrations | 三向飞行速度、偏航角速度和夹爪开度（五维）<br>Three flight velocities, yaw rate and gripper opening (5D) |
| 模仿学习 IL / Imitation · IL | [Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26) | 视觉学生策略 · 行为克隆与 DAgger 教师标注<br>Visual student · BC and DAgger with teacher labels | 总推力、机体角速度、机械臂关节与夹爪闭合指令<br>Thrust, body rates, arm joints and gripper closure |
| 模仿学习 IL / Imitation · IL | [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench) | 仿真接口消融 · 示范训练 DP、ACT 和多任务微调 π₀.₅<br>Simulated interface ablations · DP, ACT and multitask π₀.₅ fine-tuning on demonstrations | 直接接口输出机体位姿、臂关节角和夹爪指令，另测末端参考接口<br>Direct base pose, arm joint angles and gripper command, compared with tool targets |
| 模仿学习 IL / Imitation · IL | [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand) | 仿真对照组 · 脚本示范训练的关节空间 ACT<br>Simulation baseline · joint-space ACT on scripted demonstrations | 对照组同时预测机体位姿和各臂关节角。主方法预测末端参考<br>The baseline predicts base pose and arm joint angles. The main policy predicts tool targets |
| 回报优化 RL / Return · RL | [Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026) | 末端位姿跟踪策略 · PPO 回报优化<br>Tool pose tracking policy · PPO return optimization | 机体加速度、角速度与机械臂关节目标<br>Base acceleration, body rates and joint targets |
| 回报优化 RL / Return · RL | [Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26) | 外环联合策略 · PPO 回报优化<br>Outer-loop policy · PPO return optimization | 飞行参考与三个关节的位置目标<br>Flight references and three joint position targets |
| 回报优化 RL / Return · RL | [CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](#p-calm26) | 各机共享策略参数，以 MAPPO 优化团队回报<br>Parameter-shared policy trained on team returns with MAPPO | 每机 12 维，三向加速度、滚转与俯仰角速度参考、七个臂关节目标<br>12D per aircraft, with three accelerations, roll and pitch rates and seven arm joint targets |
| 回报优化 RL / Return · RL | [Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](#p-swooper26) | 两阶段 PPO，先学飞行，再用抓取回报联合微调<br>Two-stage PPO for flight followed by joint fine-tuning for grasping | 总推力、三轴机体角速度与夹爪开度（五维，无独立臂关节）<br>Collective thrust, three body rates and gripper opening (5D, no articulated arm) |

<a id="compare"></a>

## 训练信号、动作接口与系统架构 / Training signals, actions and architectures

每行对应一项配置，架构标签可重叠。训练列按该行考察的模块填写。直接联合输出只统计同一策略给出飞行与操作目标的空中主配置。

Each row is a configuration. Architecture tags may overlap. Training refers to the selected module. Direct joint outputs count one primary aerial configuration per study commanding flight and manipulation together.

[全部配置 / All configurations](https://lianyi233.github.io/paper-reading/methods/#compare) · [直接联合输出 / Direct joint outputs](https://lianyi233.github.io/paper-reading/methods/#compare?scope=joint)

★ 标记直接输出飞行与操作动作的 12 篇论文的主配置。替代配置和外部引用不另计篇数。

★ marks the primary configurations of 12 studies that directly predict both flight and manipulation actions. Alternate configurations and external references add no papers.

| 配置 / Configuration | 训练信号 / Training | 动作接口 / Action | 系统架构 / Architecture | 分类依据 / Rationale |
| --- | --- | --- | --- | --- |
| [Dive2Sky](https://lianyi233.github.io/paper-reading/methods/#compare?case=dive2sky26)<br>[论文 / Paper](#p-dive2sky26) | 无需专门训练策略 / No task policy training | 技能 + 像素 / Skill + pixel | VLM／Agent + 规划与技能 / VLM or agent + skills | 智能体选技能和目标，机载系统用显式规划决定机体与关节怎样动。这里展示智能体的请求接口。<br>The agent requests a skill and a target. Explicit onboard planning determines the base and arm motion. The interface here is the agent request. |
| ★ [Jin et al. · π₀.₅](https://lianyi233.github.io/paper-reading/methods/#compare?case=wholebodyvla2026)<br>[论文 / Paper](#p-wholebodyvla2026) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | Agent + VLA 调用 / Agent + VLA<br>分层调用局部 VLA / Hierarchical VLA<br>VLA + Base 混合系统 / VLA + Base | 高层规划，状态机检查交接后调用局部 VLA。每步同时输出飞行、臂关节与夹爪目标。<br>A state machine checks the handoff before invoking a local VLA. Each step commands flight, arm joints and gripper together. |
| [PLAMI · UR5](https://lianyi233.github.io/paper-reading/methods/#compare?case=plami)<br>地面对照 / Ground comparison · [论文 / Paper](#p-plami) | 模仿学习 IL / Imitation · IL | 策略调用 + 指令 / Policy call + instruction | Agent + VLA 调用 / Agent + VLA<br>VLA + Base 混合系统 / VLA + Base | 地面真机。π₀.₅ 用遥操作示范微调，运行时冻结。这里记录智能体的调用接口，底层策略输出六个关节与夹爪目标。<br>On a physical UR5, π₀.₅ is fine-tuned on demonstrations and frozen at runtime. This row shows the agent call. The policy commands six joints and a gripper. |
| [VLAs-as-Tools · BC](https://lianyi233.github.io/paper-reading/methods/#compare?case=vlas-as-tools)<br>地面对照 / Ground comparison · [论文 / Paper](#p-vlas-as-tools) | 模仿学习 IL / Imitation · IL | 策略调用 + 指令 / Policy call + instruction | Agent + VLA 调用 / Agent + VLA<br>VLA + Base 混合系统 / VLA + Base | 地面操作。智能体选择工具并传入子指令。监督适配用动作克隆与进度回归。<br>Ground manipulation. The agent selects a tool and issues a subinstruction. Supervised adaptation uses action cloning and progress regression. |
| [VLAs-as-Tools · GRPO](https://lianyi233.github.io/paper-reading/methods/#compare?case=vlas-as-tools-rl)<br>地面对照 / Ground comparison · [论文 / Paper](#p-vlas-as-tools) | 回报优化 RL / Return · RL | 策略调用 + 指令 / Policy call + instruction | Agent + VLA 调用 / Agent + VLA<br>VLA + Base 混合系统 / VLA + Base | 同一研究单独评测了 GRPO 适配，奖励来自单次调用的成败。<br>The same study separately evaluates GRPO adaptation with a binary success reward per invocation. |
| ★ [AIR-VLA+](https://lianyi233.github.io/paper-reading/methods/#compare?case=airvlaplus)<br>[论文 / Paper](#p-airvlaplus) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | End-to-end VLA 直接输出 / End-to-end VLA | 级联解码先生成臂动作，再引导飞行动作。流匹配描述动作生成方式。<br>A cascaded decoder predicts arm motion first, then guides flight. Flow matching describes how actions are generated. |
| ★ [AIR-VLA](https://lianyi233.github.io/paper-reading/methods/#compare?case=airvla)<br>[论文 / Paper](#p-airvla) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | End-to-end VLA 直接输出 / End-to-end VLA<br>VLA + Base 混合系统 / VLA + Base | 选取用遥操作示范训练的联合 VLA 基线。<br>This row covers the joint VLA baseline learned from teleoperation. |
| ★ [π, But Make It Fly](https://lianyi233.github.io/paper-reading/methods/#compare?case=pifly)<br>[论文 / Paper](#p-pifly) | 模仿学习 IL / Imitation · IL | 机体 + 夹爪 / Base + gripper | End-to-end VLA 直接输出 / End-to-end VLA<br>VLA + 模型约束 / VLA + model constraints<br>VLA + Base 混合系统 / VLA + Base | 机腹装有夹爪，载荷约束引导动作采样。<br>Payload constraints guide action sampling for flight with a belly-mounted gripper. |
| ★ [AeroManip-VLA](https://lianyi233.github.io/paper-reading/methods/#compare?case=aeromanipvla)<br>[论文 / Paper](#p-aeromanipvla) | 模仿学习 IL / Imitation · IL | 机体 + 夹爪 / Base + gripper | End-to-end VLA 直接输出 / End-to-end VLA<br>VLA + Base 混合系统 / VLA + Base | 选取五维 VLA。PPO 用于训练生成示范的技能。<br>The five-dimensional VLA learns from demonstrations generated by separate PPO skills. |
| ★ [Partial Visual Grasping](https://lianyi233.github.io/paper-reading/methods/#compare?case=partialgrasp26)<br>[论文 / Paper](#p-partialgrasp26) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | 非语言策略与控制 / Non-language policy or control | 学生在自己访问的状态上模仿 PPO 教师。DAgger 使用教师动作监督。<br>The student imitates a PPO teacher on states it visits. DAgger supplies teacher actions. |
| ★ [AM-Bench · π₀.₅ + PID](https://lianyi233.github.io/paper-reading/methods/#compare?case=ambench)<br>[论文 / Paper](#p-ambench) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | End-to-end VLA 直接输出 / End-to-end VLA<br>VLA + Base 混合系统 / VLA + Base | 表 14 直接预测机体与关节目标的配置，PID 跟踪指令。<br>Table 14. PID tracks predicted base and joint targets. |
| [AM-Bench · π₀.₅ + MPC](https://lianyi233.github.io/paper-reading/methods/#compare?case=ambench-tool)<br>[论文 / Paper](#p-ambench) | 模仿学习 IL / Imitation · IL | 末端目标 / End-effector target | VLA + Base 混合系统 / VLA + Base<br>VLA + 模型约束 / VLA + model constraints<br>全身控制分配 / Whole-body allocation | 表 14 的另一种配置。策略预测末端目标，全身 MPC 分配机臂运动。<br>Another configuration in Table 14. Whole-body MPC allocates a tool target predicted by the policy. |
| ★ [Flying Hand · ACT (joint)](https://lianyi233.github.io/paper-reading/methods/#compare?case=flyinghand)<br>[论文 / Paper](#p-flyinghand) | 模仿学习 IL / Imitation · IL | 机体 + 臂关节 / Base + arm joints | 非语言策略与控制 / Non-language policy or control | 表 V 的关节空间对照组，直接学习机体和臂关节动作。<br>The joint-space comparator in Table V learns base and arm targets directly. |
| [Flying Hand · ACT (EE)](https://lianyi233.github.io/paper-reading/methods/#compare?case=flyinghand-tool)<br>[论文 / Paper](#p-flyinghand) | 模仿学习 IL / Imitation · IL | 末端目标 / End-effector target | 非语言策略与控制 / Non-language policy or control<br>全身控制分配 / Whole-body allocation | 表 V 的末端空间 ACT。由控制器求解机体与各关节的分工。<br>The tool-space ACT in Table V relies on the controller to assign base and joint motion. |
| ★ [Deshmukh et al.](https://lianyi233.github.io/paper-reading/methods/#compare?case=q3-deshmukh-2026)<br>[论文 / Paper](#p-q3-deshmukh-2026) | 回报优化 RL / Return · RL | 机体 + 臂关节 / Base + arm joints | 非语言策略与控制 / Non-language policy or control | 末端位姿是跟踪目标，策略输出机体和臂关节指令。<br>The tool pose is the tracking objective. The policy commands the base and joints. |
| ★ [Singh et al.](https://lianyi233.github.io/paper-reading/methods/#compare?case=rlest26)<br>[论文 / Paper](#p-rlest26) | 回报优化 RL / Return · RL | 机体 + 臂关节 / Base + arm joints | 非语言策略与控制 / Non-language policy or control | 外环 PPO 联合给出飞行与关节参考，内环补偿动力学误差。<br>Outer-loop PPO commands flight and joints. An inner loop compensates for dynamics errors. |
| ★ [CALM](https://lianyi233.github.io/paper-reading/methods/#compare?case=calm26)<br>[论文 / Paper](#p-calm26) | 回报优化 RL / Return · RL | 机体 + 臂关节 / Base + arm joints | 非语言策略与控制 / Non-language policy or control | MAPPO 优化多机协同回报，各机分别输出机体与臂关节参考。<br>MAPPO optimizes team return. Each vehicle commands its own base and arm joints. |
| ★ [Swooper](https://lianyi233.github.io/paper-reading/methods/#compare?case=swooper26)<br>[论文 / Paper](#p-swooper26) | 回报优化 RL / Return · RL | 机体 + 夹爪 / Base + gripper | 非语言策略与控制 / Non-language policy or control | PPO 先学飞行再加入抓取回报，策略同时输出推力、角速度与夹爪开度。<br>After flight training, PPO adds grasp rewards. Outputs are thrust, rates and jaw opening. |
| [CAMFlow](https://lianyi233.github.io/paper-reading/methods/#compare?case=camflow)<br>[外部 / External](<https://doi.org/10.1109/IROS61738.2026.11776240>) | 待核实 / Unverified | 末端 + 机臂相对状态 / Tool + relative state | 全身控制分配 / Whole-body allocation | 根据摘要，末端与相对状态共同引导分层全身 MPC。训练细节待核实。<br>The abstract describes a tool target and relative state guiding hierarchical whole-body MPC. Training details need verification. |
| [GRAPE](https://lianyi233.github.io/paper-reading/methods/#compare?case=grape)<br>[外部 / External](<https://arxiv.org/abs/2411.19309v2>) | 偏好学习 / Preference learning | 地面操作动作 / Ground manipulation | End-to-end VLA 直接输出 / End-to-end VLA | 地面操作。用策略似然、关键点代价和任务成败构造轨迹偏好，进一步对齐已监督微调的 OpenVLA。<br>Ground manipulation. Policy likelihood, keypoint costs and task success determine trajectory preferences for alignment after OpenVLA fine-tuning. |
| [VoLoAgent](https://lianyi233.github.io/paper-reading/methods/#compare?case=volo26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-volo26) | 推理时编排 / Runtime orchestration | 策略调用 + 指令 / Policy call + instruction | Agent + VLA 调用 / Agent + VLA<br>VLA + Base 混合系统 / VLA + Base | 动作执行时继续核验，选错物体或放错位置可中断并修复。真机另有无 VLA 的智能体对照。<br>The agent monitors ongoing actions and can interrupt and repair wrong-object picks or misplaced drops. A physical ablation removes the VLA. |
| [VLA-Corrector](https://lianyi233.github.io/paper-reading/methods/#compare?case=vlacorrector26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-vlacorrector26) | 诊断或决策监督 / Diagnosis or decision labels | 诊断或报警 / Diagnosis or alarm | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 监控器识别异常阶段后附加固定提示。可用来检验只改提示能解决哪些故障。<br>The monitor appends a predefined prompt for the affected stage. It provides a control for prompt-only intervention. |
| [AERMANI-VLM](https://lianyi233.github.io/paper-reading/methods/#compare?case=aermanivlm26)<br>[论文 / Paper](#p-aermanivlm26) | 无需专门训练策略 / No task policy training | 离散技能 / Discrete skills | VLM／Agent + 规划与技能 / VLM or agent + skills | 每轮把成功、失败、超时和感知摘要交给 VLM 重选技能。实验未单独统计未见故障恢复率。<br>A VLM uses success, failure, timeout and perceptual feedback to reselect skills. No recovery rate for unseen fault types is isolated. |
| [Cracking Mobile Manipulation](https://lianyi233.github.io/paper-reading/methods/#compare?case=crackmobile26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-crackmobile26) | 模仿学习 IL / Imitation · IL | 策略调用 + 指令 / Policy call + instruction | Agent + VLA 调用 / Agent + VLA<br>VLA + Base 混合系统 / VLA + Base | 依据失败分析设计底盘与末端干预。在线规划器可以回看历史图像并重新选择位置。<br>Prior failure analysis motivates base and tool interventions. The online planner can retrieve past views and reposition. |
| [APE](https://lianyi233.github.io/paper-reading/methods/#compare?case=ape26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-ape26) | 冻结策略，推理时干预 / Frozen policy with intervention | 恢复决策 / Recovery decision | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 多视角核验失败时刻、类型和恢复起点。之前是否抓住过目标影响重新接近还是重新抓取的选择。<br>VLM checks establish failure timing, type and re-entry point. Prior engagement determines whether to re-approach or regrasp. |
| [FIT-MAC](https://lianyi233.github.io/paper-reading/methods/#compare?case=fitmac26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-fitmac26) | 冻结策略，推理时干预 / Frozen policy with intervention | 恢复决策 / Recovery decision | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 区分选错物体和动作失误。前者重新绑定目标，后者保留目标并局部纠偏。<br>Separate target-binding errors from local failures. Rebind the object for the former and preserve the target for the latter. |
| [FLARE](https://lianyi233.github.io/paper-reading/methods/#compare?case=flare26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-flare26) | 模仿学习 IL / Imitation · IL | 地面操作动作 / Ground manipulation | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 区分原地重试与环境复位。当场景已偏离主策略能力范围时调用单独学习的复位技能。<br>Separate a retry from a reset. Invoke a learned reset skill when the scene leaves the task policy’s operating range. |
| [ViFailback](https://lianyi233.github.io/paper-reading/methods/#compare?case=vifailback26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-vifailback26) | 模仿学习 IL / Imitation · IL | 地面操作动作 / Ground manipulation | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 诊断和执行可以分开。两组都从 VLA 开始，纠正阶段分别采用符号跟随策略与点位控制器。<br>Both variants start with a VLA. Correction uses either a symbol-following policy or a point controller. |
| [FailSafe](https://lianyi233.github.io/paper-reading/methods/#compare?case=failsafe26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-failsafe26) | 模仿学习 IL / Imitation · IL | 地面操作动作 / Ground manipulation | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 控制通常由 VLA 承担，辅助模型周期性介入。论文未把它定义为长任务技能调度器。<br>The VLA controls normal execution. A periodic supervisor intervenes locally without scheduling long-horizon skills. |
| [SAVER](https://lianyi233.github.io/paper-reading/methods/#compare?case=saver26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-saver26) | 诊断或决策监督 / Diagnosis or decision labels | 诊断或报警 / Diagnosis or alarm | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 识别轨迹、旋转或夹爪偏差。保留已完成步骤，优先修复受影响的物理因素。<br>Detect trajectory, orientation and gripper deviations. Repair affected factors while preserving completed steps. |
| [ReFlex](https://lianyi233.github.io/paper-reading/methods/#compare?case=reflex26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-reflex26) | 诊断或决策监督 / Diagnosis or decision labels | 诊断或报警 / Diagnosis or alarm | VLA + 监控与接管 / VLA + monitoring<br>VLA + Base 混合系统 / VLA + Base | 风险阈值触发轨迹适配。这个对照能检验显式失败归因是否比直接接管更有用。<br>A risk threshold triggers trajectory adaptation. This baseline tests whether explicit attribution adds value over direct takeover. |
| [Context-Aware Failure Recovery](https://lianyi233.github.io/paper-reading/methods/#compare?case=contextrecovery26)<br>地面对照 / Ground comparison · [论文 / Paper](#p-contextrecovery26) | 诊断或决策监督 / Diagnosis or decision labels | 恢复决策 / Recovery decision | VLM／Agent + 规划与技能 / VLM or agent + skills | 将计划违规与物理执行失败交给同一决策模型。执行动作由技能库完成。<br>One model selects recovery for planning violations and physical failures. A skill library performs the actions. |
| [REFLECT](https://lianyi233.github.io/paper-reading/methods/#compare?case=reflect23)<br>地面对照 / Ground comparison · [论文 / Paper](#p-reflect23) | 无需专门训练策略 / No task policy training | 离散技能 / Discrete skills | VLM／Agent + 规划与技能 / VLM or agent + skills | 语言模型根据多模态历史解释失败并修订计划。修复动作从失败后的状态开始。<br>The language model explains a failure from multimodal history and replans from the post-failure state. |
| [Avocado harvesting](https://lianyi233.github.io/paper-reading/methods/#compare?case=avocado)<br>[论文 / Paper](#p-avocado) | 无需专门训练策略 / No task policy training | 几何抓取目标 / Geometric grasp target | 非语言策略与控制 / Non-language policy or control | 检测后按果实位姿和固定偏移安排双臂。整机试验由人驾驶，未给出自主故障恢复对照。<br>The arms use fruit pose and a fixed offset. The integrated trial was piloted and did not compare autonomous recovery. |
| [VoLoAgent · No VLA](https://lianyi233.github.io/paper-reading/methods/#compare?case=volo26-tools)<br>地面对照 / Ground comparison · [论文 / Paper](#p-volo26) | 推理时编排 / Runtime orchestration | 离散技能 / Discrete skills | VLM／Agent + 规划与技能 / VLM or agent + skills | 真机表 3 的消融配置，移除 VLA，保留智能体与动作原语。<br>Table 3 hardware ablation with an agent and action primitives, excluding the VLA. |
| [DroneVLA · Unity](https://lianyi233.github.io/paper-reading/methods/#compare?case=dronevla26)<br>[论文 / Paper](#p-dronevla26) | 待核实 / Unverified | 仅夹爪开闭 / Gripper only | VLA + Base 混合系统 / VLA + Base | 图像与指令用于预测夹爪开闭。独立规划与飞控模块分开验证，未报告实飞联合执行。<br>Images and instructions predict gripper state. Separate flight planning and control tests do not establish integrated execution in flight. |

<a id="roles"></a>

## 语言与恢复 / Language and recovery

语言模型可以选技能，传感器负责发现掉落，规划器负责执行重抓。选择论文可查看异常信号、谁决定下一步，以及实验验证了什么。

A model can select skills, a sensor can detect a drop, and a planner can execute a regrasp. Select a study to inspect signals, decisions and evidence.

标签可重叠。区分反馈后更新计划、监控器切换策略和离线程序修订。诊断输出可以只是解释。恢复评测包括可重置的跨尝试试验和仿真分支，须另查同回合成功率。地面对照不计为飞行验证。

Tags may overlap. Separate replanning from policy switching and offline revision. Diagnosis can stop at an explanation. Some evaluations reset the scene or branch simulation. Check same-episode completion separately. Ground comparisons do not establish flight performance.

[交互筛选 / Filter studies](https://lianyi233.github.io/paper-reading/methods/#roles)

| 论文与场景 / Study and setting | 语言用在哪里 / Language use | 谁纠错 / Who corrects errors | 动作执行 / Execution | 判断依据 / Evidence |
| --- | --- | --- | --- | --- |
| [Garimella et al.](https://lianyi233.github.io/paper-reading/methods/#roles?case=fault21)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-fault21) | 无语言输入 / No language input | 规则或状态机 / Rules or state machine | 技能与控制器 / Skills and controllers | 系统根据接触信号判断取放结果。故障触发预定义回退过程，无需在线语言推理。<br>Contact cues inform task status. Faults trigger predefined fallbacks without online language reasoning. |
| [Dive2Sky](https://lianyi233.github.io/paper-reading/methods/#roles?case=dive2sky26)<br>空中作业 / Aerial · [仿真 / Simulation](#p-dive2sky26) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 规则或状态机 / Rules or state machine<br>智能体在线调整 / Online agent adjustment | 显式运动规划 / Motion planning<br>技能与控制器 / Skills and controllers | 夹爪状态触发报失和悬停。智能体根据画面决定后退、搜索和重抓。只有一次人为掉落演示。<br>Gripper state triggers a loss report and hover. The agent chooses to retreat, search and regrasp in one induced-drop trial. |
| [AERMANI-VLM](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermanivlm26)<br>空中作业 / Aerial · [仿真与真机 / Simulation and hardware](#p-aermanivlm26) | 目标或任务约束 / Goals or constraints<br>选择视角 / View selection<br>编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 智能体在线调整 / Online agent adjustment | 技能与控制器 / Skills and controllers | 每轮把成功、失败、超时和感知摘要交给 VLM 重选技能。实验未单独统计未见故障恢复率。<br>A VLM uses success, failure, timeout and perceptual feedback to reselect skills. No recovery rate for unseen fault types is isolated. |
| [AeroGrab](https://lianyi233.github.io/paper-reading/methods/#roles?case=singh2026aerograb)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-singh2026aerograb) | 目标或任务约束 / Goals or constraints | 主动补看或核验 / Active verification<br>跟踪与重规划 / Tracking and replanning | 显式运动规划 / Motion planning | LLM 把指令拆成场景和目标。找不到可执行抓姿时继续绕飞，实时感知更新抓姿和净空。<br>Language specifies the scene and object. Orbiting continues if no grasp is feasible. Perception updates pose and clearance. |
| [Jin et al. · π₀.₅](https://lianyi233.github.io/paper-reading/methods/#roles?case=wholebodyvla2026)<br>空中作业 / Aerial · [仿真与真机 / Simulation and hardware](#p-wholebodyvla2026) | 编排技能 / Skill planning<br>语言指导动作预测 / Language-conditioned policy | 规则或状态机 / Rules or state machine | 局部 VLA / Local VLA<br>显式运动规划 / Motion planning | LLM 编排任务，状态机依据交接结果调度局部 VLA 和恢复流程。执行器另做动作段偏差检查。<br>An LLM plans. A state machine checks handoffs and dispatches local VLA calls and recovery. Execution also checks chunk deviations. |
| [PLAMI · RoboCasa365](https://lianyi233.github.io/paper-reading/methods/#roles?case=plami)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-plami) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 智能体在线调整 / Online agent adjustment | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 表 12 的地面仿真中，单用 VLA 成功 62/150，智能体仅用感知与控制工具 102/150，两者结合 120/150。五项未见组合分别为 10/50、42/50、40/50。未见组合与未见故障应单独评测。<br>Ground simulation in Table 12. VLA only, agent with tools only and both together achieved 62/150, 102/150 and 120/150. On five unseen composites the counts were 10/50, 42/50 and 40/50. Unseen failures require a separate test. |
| [Avocado harvesting](https://lianyi233.github.io/paper-reading/methods/#roles?case=avocado)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-avocado) | 无语言输入 / No language input | 操作恢复未检验 / Recovery untested | 显式运动规划 / Motion planning | 检测后按果实位姿和固定偏移安排双臂。整机试验由人驾驶，未给出自主故障恢复对照。<br>The arms use fruit pose and a fixed offset. The integrated trial was piloted and did not compare autonomous recovery. |
| [ReKep](https://lianyi233.github.io/paper-reading/methods/#roles?case=rekep)<br>地面对照 / Ground comparison · [真机实验 / Hardware](#p-rekep) | 目标或任务约束 / Goals or constraints | 规则或状态机 / Rules or state machine<br>跟踪与重规划 / Tracking and replanning | 显式运动规划 / Motion planning | VLM 提供关键点约束。执行时由跟踪器发现约束失效，优化程序重新求解或回退阶段。<br>A VLM specifies constraints. Tracking reveals violations and optimization supports replanning or backtracking. |
| [ATAP](https://lianyi233.github.io/paper-reading/methods/#roles?case=atap26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-atap26) | 目标或任务约束 / Goals or constraints | 主动补看或核验 / Active verification | 显式运动规划 / Motion planning | 首次调用 VLM 指定目标和功能类型。后续视角由规划器选择，验证的是抓前信息获取。<br>One VLM call identifies the object and affordance. A planner then selects views to resolve uncertainty before grasping. |
| [CLARiM](https://lianyi233.github.io/paper-reading/methods/#roles?case=clarim26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-clarim26) | 目标或任务约束 / Goals or constraints<br>反馈后再推理 / Reasoning on feedback | 主动补看或核验 / Active verification<br>智能体在线调整 / Online agent adjustment | 显式运动规划 / Motion planning | 空间关系不符时，智能体根据失败记录改选对象或参照物。验证的是抓前纠错。<br>On a spatial mismatch the agent revises candidate or reference objects using failure history. Correction occurs before grasping. |
| [AP-VLM](https://lianyi233.github.io/paper-reading/methods/#roles?case=apvlm)<br>地面对照 / Ground comparison · [真机实验 / Hardware](#p-apvlm) | 选择视角 / View selection<br>反馈后再推理 / Reasoning on feedback | 操作恢复未检验 / Recovery untested | 仅观测动作 / Observation only | 视觉证据不足时 VLM 选择新的观察位置和朝向。实验终点是回答问题。<br>When evidence is insufficient, a VLM selects a new camera position and orientation. The endpoint is a visual answer. |
| [Fly-by-Code](https://lianyi233.github.io/paper-reading/methods/#roles?case=flybycode)<br>空中作业 / Aerial · [仿真与真机 / Simulation and hardware](#p-flybycode) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 离线修订程序 / Offline program revision | 技能与控制器 / Skills and controllers | 智能体在仿真中复查执行过程并改写程序，部署时的在线故障恢复需要独立验证。<br>The agent inspects simulated executions and edits the program. Runtime recovery after deployment needs separate evaluation. |
| [Partial Visual Grasping](https://lianyi233.github.io/paper-reading/methods/#roles?case=partialgrasp26)<br>空中作业 / Aerial · [仿真 / Simulation](#p-partialgrasp26) | 无语言输入 / No language input | 操作恢复未检验 / Recovery untested | 非语言动作策略 / Non-language policy | 视觉学生根据点云历史与本体观测输出机臂联合动作，原实验关注抓取提离。<br>A visual student uses point cloud history and proprioception to command the vehicle and arm. The evaluation focuses on grasp and lift. |
| [AERMANI-PLACE](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermaniplace26)<br>空中作业 / Aerial · [真机实验 / Hardware](#p-aermaniplace26) | 目标或任务约束 / Goals or constraints | 操作恢复未检验 / Recovery untested | 显式运动规划 / Motion planning | 语言和图像用于指定放置位置。深度与碰撞检查支持放置，位置预测和实机放置分开评测。<br>Images and instructions specify the placement location. Depth and collision checks support placement. Prediction and physical placement are evaluated separately. |
| [VLAs-as-Tools](https://lianyi233.github.io/paper-reading/methods/#roles?case=vlas-as-tools)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-vlas-as-tools) | 编排技能 / Skill planning<br>语言指导动作预测 / Language-conditioned policy | 操作恢复未检验 / Recovery untested | 局部 VLA / Local VLA | VLM 用历史和进度选择工具与子指令。长程任务分数未直接测量新故障发生后的恢复率。<br>A VLM uses history and progress to select tools and instructions. Long-horizon success does not isolate recovery after novel faults. |
| [REFLECT](https://lianyi233.github.io/paper-reading/methods/#roles?case=reflect23)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-reflect23) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 失败归因与诊断 / Failure diagnosis<br>智能体在线调整 / Online agent adjustment | 技能与控制器 / Skills and controllers | 语言模型根据多模态历史解释失败并修订计划。修复动作从失败后的状态开始。<br>The language model explains a failure from multimodal history and replans from the post-failure state. |
| [DoReMi](https://lianyi233.github.io/paper-reading/methods/#roles?case=doremi24)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-doremi24) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 智能体在线调整 / Online agent adjustment | 技能与控制器 / Skills and controllers | 重点是何时发现约束被破坏并中断重规划，未独立检验潜在物理原因的辨别。<br>Constraint violations interrupt execution for replanning. Hidden physical causes were not tested separately. |
| [AHA](https://lianyi233.github.io/paper-reading/methods/#roles?case=aha25)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-aha25) | 反馈后再推理 / Reasoning on feedback | 失败归因与诊断 / Failure diagnosis | 诊断或评测模块 / Diagnosis or evaluation | 视觉语言模型输出失败解释，执行纠正依赖接入的规划器或策略。<br>The VLM explains failures. A separate planner or policy must execute corrections. |
| [FailSafe](https://lianyi233.github.io/paper-reading/methods/#roles?case=failsafe26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-failsafe26) | 反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 失败归因与诊断 / Failure diagnosis<br>智能体在线调整 / Online agent adjustment | 局部 VLA / Local VLA | 控制通常由 VLA 承担，辅助模型周期性介入。论文未把它定义为长任务技能调度器。<br>The VLA controls normal execution. A periodic supervisor intervenes locally without scheduling long-horizon skills. |
| [ViFailback](https://lianyi233.github.io/paper-reading/methods/#roles?case=vifailback26)<br>地面对照 / Ground comparison · [真机实验 / Hardware](#p-vifailback26) | 反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 失败归因与诊断 / Failure diagnosis<br>智能体在线调整 / Online agent adjustment | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 诊断和执行可以分开。两组都从 VLA 开始，纠正阶段分别采用符号跟随策略与点位控制器。<br>Both variants start with a VLA. Correction uses either a symbol-following policy or a point controller. |
| [APE](https://lianyi233.github.io/paper-reading/methods/#roles?case=ape26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-ape26) | 反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 智能体在线调整 / Online agent adjustment<br>失败归因与诊断 / Failure diagnosis<br>规则或状态机 / Rules or state machine | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 多视角核验失败时刻、类型和恢复起点。之前是否抓住过目标影响重新接近还是重新抓取的选择。<br>VLM checks establish failure timing, type and re-entry point. Prior engagement determines whether to re-approach or regrasp. |
| [FIT-MAC](https://lianyi233.github.io/paper-reading/methods/#roles?case=fitmac26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-fitmac26) | 目标或任务约束 / Goals or constraints<br>编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 智能体在线调整 / Online agent adjustment<br>失败归因与诊断 / Failure diagnosis<br>规则或状态机 / Rules or state machine | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 区分选错物体和动作失误。前者重新绑定目标，后者保留目标并局部纠偏。<br>Separate target-binding errors from local failures. Rebind the object for the former and preserve the target for the latter. |
| [FLARE](https://lianyi233.github.io/paper-reading/methods/#roles?case=flare26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-flare26) | 反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 失败归因与诊断 / Failure diagnosis<br>监控器切换策略 / Monitor-triggered switch | 局部 VLA / Local VLA | 区分原地重试与环境复位。当场景已偏离主策略能力范围时调用单独学习的复位技能。<br>Separate a retry from a reset. Invoke a learned reset skill when the scene leaves the task policy’s operating range. |
| [Cracking Mobile Manipulation](https://lianyi233.github.io/paper-reading/methods/#roles?case=crackmobile26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-crackmobile26) | 目标或任务约束 / Goals or constraints<br>编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 智能体在线调整 / Online agent adjustment<br>跟踪与重规划 / Tracking and replanning | 局部 VLA / Local VLA<br>显式运动规划 / Motion planning | 依据失败分析设计底盘与末端干预。在线规划器可以回看历史图像并重新选择位置。<br>Prior failure analysis motivates base and tool interventions. The online planner can retrieve past views and reposition. |
| [Context-Aware Failure Recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=contextrecovery26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-contextrecovery26) | 目标或任务约束 / Goals or constraints<br>编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 规则或状态机 / Rules or state machine<br>智能体在线调整 / Online agent adjustment | 技能与控制器 / Skills and controllers | 将计划违规与物理执行失败交给同一决策模型。执行动作由技能库完成。<br>One model selects recovery for planning violations and physical failures. A skill library performs the actions. |
| [SAVER](https://lianyi233.github.io/paper-reading/methods/#roles?case=saver26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-saver26) | 语言指导动作预测 / Language-conditioned policy | 失败归因与诊断 / Failure diagnosis<br>跟踪与重规划 / Tracking and replanning | 显式运动规划 / Motion planning<br>局部 VLA / Local VLA | 识别轨迹、旋转或夹爪偏差。保留已完成步骤，优先修复受影响的物理因素。<br>Detect trajectory, orientation and gripper deviations. Repair affected factors while preserving completed steps. |
| [Bayesian-RUA](https://lianyi233.github.io/paper-reading/methods/#roles?case=bayesianrua26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-bayesianrua26) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 智能体在线调整 / Online agent adjustment<br>失败归因与诊断 / Failure diagnosis<br>主动补看或核验 / Active verification | 技能与控制器 / Skills and controllers | 由贝叶斯控制器根据失败证据决定是否补看。可用来检验主动取证能否减少反复抓空。<br>A Bayesian controller decides when to gather more evidence. This tests whether active verification reduces repeated empty grasps. |
| [LEAF](https://lianyi233.github.io/paper-reading/methods/#roles?case=leaf26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-leaf26) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback | 恢复评测 / Recovery evaluation | 诊断或评测模块 / Diagnosis or evaluation | 评测基准。被测智能体可根据历史重新决策，重置后的累计成功率须与单次连续执行的修复率分开报告。<br>Evaluation benchmark. Tested agents can revise decisions using history. Report cumulative success after resets separately from repairs in one uninterrupted attempt. |
| [ReFlex](https://lianyi233.github.io/paper-reading/methods/#roles?case=reflex26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-reflex26) | 目标或任务约束 / Goals or constraints<br>语言指导动作预测 / Language-conditioned policy | 规则或状态机 / Rules or state machine<br>监控器切换策略 / Monitor-triggered switch | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 风险阈值触发轨迹适配。这个对照能检验显式失败归因是否比直接接管更有用。<br>A risk threshold triggers trajectory adaptation. This baseline tests whether explicit attribution adds value over direct takeover. |
| [RESCUE](https://lianyi233.github.io/paper-reading/methods/#roles?case=rescue26)<br>地面对照 / Ground comparison · [仿真 / Simulation](#p-rescue26) | 语言指导动作预测 / Language-conditioned policy | 恢复评测 / Recovery evaluation | 诊断或评测模块 / Diagnosis or evaluation | 反事实评测框架。被测 VLA 可以继续或由脚本短暂接管。可据此区分报警准确度与干预收益。<br>Counterfactual evaluation. A tested VLA can continue or yield temporarily to a script. This separates alarm accuracy from the benefit of intervention. |
| [VoLoAgent](https://lianyi233.github.io/paper-reading/methods/#roles?case=volo26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-volo26) | 编排技能 / Skill planning<br>反馈后再推理 / Reasoning on feedback<br>语言指导动作预测 / Language-conditioned policy | 智能体在线调整 / Online agent adjustment | 局部 VLA / Local VLA<br>技能与控制器 / Skills and controllers | 动作执行时继续核验，选错物体或放错位置可中断并修复。真机另有无 VLA 的智能体对照。<br>The agent monitors ongoing actions and can interrupt and repair wrong-object picks or misplaced drops. A physical ablation removes the VLA. |
| [VLA-Corrector](https://lianyi233.github.io/paper-reading/methods/#roles?case=vlacorrector26)<br>地面对照 / Ground comparison · [仿真与真机 / Simulation and hardware](#p-vlacorrector26) | 语言指导动作预测 / Language-conditioned policy | 规则或状态机 / Rules or state machine | 局部 VLA / Local VLA | 监控器识别异常阶段后附加固定提示。可用来检验只改提示能解决哪些故障。<br>The monitor appends a predefined prompt for the affected stage. It provides a control for prompt-only intervention. |

<a id="families"></a>

## 方法目录 / Browse by family

- [无人机飞行与观测 / UAV flight and observation](#f-flight) · 7 种方法 / methods · 13 篇空中作业 / aerial studies · 3 篇地面对照 / ground comparisons
- [机械臂与末端操作 / Arm and end-effector manipulation](#f-arm) · 8 种方法 / methods · 12 篇空中作业 / aerial studies · 3 篇地面对照 / ground comparisons
- [机臂协同作业 / Coordinated flight and manipulation](#f-coordination) · 16 种方法 / methods · 26 篇空中作业 / aerial studies · 23 篇地面对照 / ground comparisons

### 对照阅读 / Comparative reading

从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。

Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.

- 比较 VLA 直接给出的动作与底层控制器负责的动作。 Compare the actions issued by the VLA with those assigned to a low-level controller. [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base)
- 失败后系统如何调整计划？追踪修订后的指令由 VLA 还是技能库执行。 After a failure, follow a revised plan to the VLA or skill library that executes it. [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)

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
- [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · **组合使用 / Used together**. 同一套 π₀ 飞行取放策略在长程实验中连续执行穿门、悬停和夹取。 The same π₀ aerial policy executes traversal, hover and pickup in a compositional mission.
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

- [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · **组合使用 / Used together**. π, But Make It Fly 生成飞行和夹爪指令时，使用近期抓取命令与实测开度形成高度引导项。 During joint flight-and-gripper action generation, π, But Make It Fly uses recent grasp commands and measured aperture to guide altitude.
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
- [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · **方法对照 / Method comparison**. DroneVLA 只预测夹爪开闭。另两项工作都用示范学习联合动作，π, But Make It Fly 同时控制飞行与夹爪，局部全身 VLA 还控制机械臂关节。 DroneVLA only predicts gripper closure. The two imitation policies also command flight. π, But Make It Fly adds flight to gripper control, while the local whole-body VLA also commands arm joints.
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

- [非语言策略与控制 / Policies and control without language](#m-visual-policy) · **方法对照 / Method comparison**. 比较学习接触面法向阻抗和用 PPO 跟踪末端位姿。前者调整刚度和阻尼，后者联合给出飞行与关节目标。 Compare learning normal contact impedance with PPO for tool pose tracking. The former adjusts stiffness and damping, while the latter commands the vehicle and arm joints together.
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
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map)
- [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics)
- [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc)
- [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery)
- [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct)
- [VLA + Base 混合系统 / VLA + Base](#m-vla-base)
- [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack)
- [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor)
- [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills)
- [非语言策略与控制 / Policies and control without language](#m-visual-policy)
- [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis)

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
- [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · **组合使用 / Used together**. 场景图先确定交接状态，局部 VLA 在该处向机身、关节和夹爪同时发送动作目标。 The scene graph establishes a handoff state; the local VLA there produces vehicle, joint and gripper targets.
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
- [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · **组合使用 / Used together**. LLM 选定局部技能。确定性状态机检验交接条件后调用 ExecuteVLA，由监督微调的 π₀.₅ 联合预测飞行、关节和夹爪动作。 An LLM selects a local skill. After checking the handoff, a state machine calls ExecuteVLA. The supervised π₀.₅ policy predicts flight, joint and gripper actions.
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
- [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · **方法对照 / Method comparison**. Flying Hand 表 V 与 AM-Bench 表 14 实测两类动作接口。前者还改变了观测中的状态表示。Jin 等提供了直接预测机臂目标后再约束执行的实例。 Flying Hand Table V and AM-Bench Table 14 compare both interfaces. Flying Hand also changes the observed state representation. Jin et al. apply execution constraints to predicted base and arm targets.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [非语言策略与控制 / Policies and control without language](#m-visual-policy) · **方法对照 / Method comparison**. 两条路线都把末端目标落实为机体和关节运动。分别比较整机预测控制和强化策略加动力学估计内环。 Both convert a tool target into base and joint motion. Compare whole-body predictive control with a learned policy and an inner-loop dynamics estimator.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- [末端位置残差估计 / Tool position residuals](#m-tip-state) · **组合使用 / Used together**. 修正的软臂末端预测用于整机规划，减少夹爪闭合时偏离目标的风险。 Corrected soft-arm tip predictions inform whole-body planning to reduce misalignment at closure.
  - 2026 · [软体臂空中抓取的高斯过程误差修正与全身规划 / Soft Aerial Grasping with GP-Corrected Constant-Curvature Whole Body Planning](#p-softgp26)
- [执行反馈引导轨迹择优 / Execution-guided trajectory selection](#m-execution-prior) · **组合使用 / Used together**. Deng 等保留解析规划器，用学习先验改善初值，并利用评价器筛选或修正规划结果。 Deng et al. retain the analytical planner, initialize it from a learned prior and use a critic to rank or refine its solutions.
  - 2026 · [执行结果引导的空中抓取轨迹先验与任务对齐 / Prior Evolution and Task Alignment for Aerial Grasping](#p-graspprior26)
- [耦合残差修正全身跟踪 / Residual-adaptive whole-body MPC](#m-residual-mpc) · **方法对照 / Method comparison**. 全身求解器可以执行末端动作参考。残差适配研究给定参考后，动力学模型随载荷变化如何更新。 One study executes a learned tool reference using whole-body MPC. The other adapts predictive dynamics under load changes given a reference.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- 🟠 新增 / Added · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · **组合使用 / Used together**. 全身 MPC 将 π₀.₅ 的末端目标分配给机体与关节。 Whole-body MPC allocates the π₀.₅ tool target to the vehicle and joints.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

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
- [非语言策略与控制 / Policies and control without language](#m-visual-policy) · **方法对照 / Method comparison**. 比较将学习残差加入预测模型和在联合策略的内环中补偿动力学误差。 Compare adapting the predictive model with compensating dynamics in the inner loop of a joint policy.
  - 2026 · [机臂交叉耦合动力学学习与变工况适配 / Learning Cross-Coupled and Regime-Dependent Dynamics for Aerial Manipulation](#p-coupled26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-residual-mpc) · [返回目录 / Families](#families)

<a id="m-failure-recovery"></a>

### 🟠 新增 / Added · 失败核验与恢复决策 / Failure checks and recovery

**归类依据与直接输出 / Decision output and classification**

根据执行反馈决定重试、退回、补看或改换技能。

A retry, retreat, new observation or skill change based on execution feedback.

空中系统可按接触信号回退，或由智能体根据掉落报告搜索重抓。地面系统另有核验后局部修复、调整底座、接管 VLA 和复位后交还等路径。

Aerial systems can fall back on contact signals or search and regrasp after a loss report. Ground systems illustrate local repair, base adjustment, VLA takeover and handback after reset.

**比较时关注 / What to compare**

分开记录谁发现异常、谁修订计划、谁执行。一次恢复演示无法估计未见故障上的成功率。

Identify who detects the fault, who changes the plan and who executes it. A single demonstration cannot estimate recovery on unseen failures.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2021 · [空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector](#p-fault21)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VLA-Corrector：按阶段选择恢复提示，纠正冻结策略 / VLA-Corrector: Stage-Aware Observable State Understanding for Prompt-Based Closed-Loop Recovery of Vision-Language-Action Policies](#p-vlacorrector26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
- 🟠 新增 / Added · 2023 · 地面对照 / Ground comparison · [REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](#p-reflect23)
- 🟠 新增 / Added · 2024 · 地面对照 / Ground comparison · [DoReMi：持续监测计划约束并在执行偏离时重规划 / DoReMi: Grounding Language Model by Detecting and Recovering from Plan-Execution Misalignment](#p-doremi24)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Cracking Mobile Manipulation：依据失败分析设计底盘与末端干预 / Cracking Mobile Manipulation: From Failure Diagnosis to Agentic Robot System](#p-crackmobile26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Context-Aware Failure Recovery：将计划违规与物理执行失败交给同一决策模型 / Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution](#p-contextrecovery26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](#p-flare26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FIT-MAC：区分选错物体和动作失误 / FIT-MAC: A Closed-Loop Multi-Agent Framework for Robust Vision-Language-Action Models](#p-fitmac26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FailSafe：视觉语言模型定期接管并修正 VLA 动作 / FailSafe: Reasoning and Recovery from Failures in Vision-Language-Action Models](#p-failsafe26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](#p-bayesianrua26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. 技能执行结果进入下一轮决策。检查返回的是动作状态、物体证据还是故障原因。 A skill result feeds the next decision. Check whether it reports motion status, object evidence or a failure cause.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 🟠 新增 / Added · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · **方法对照 / Method comparison**. Fly-by-Code 在仿真中修订程序。Dive2Sky 在同一回合内根据掉落报告改换请求。 Fly-by-Code revises programs in simulation. Dive2Sky changes requests within an episode after a drop report.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- 🟠 新增 / Added · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · **组合使用 / Used together**. 失败时刻、物体状态或异常动作分量决定下一步修复。 Fault timing, object state or the affected action component guides repair.
  - 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
  - 2023 · 地面对照 / Ground comparison · [REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](#p-reflect23)
  - 2026 · 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26)
- 🟠 新增 / Added · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · **组合使用 / Used together**. 掉落后搜索重抓与抓取失败后主动核验分别提供空中和地面对照。 Search and regrasp after a drop and active verification after a failed pick illustrate aerial and ground recovery.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · 地面对照 / Ground comparison · [Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](#p-bayesianrua26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-failure-recovery) · [返回目录 / Families](#families)

<a id="m-vla"></a>
<a id="m-base-gripper"></a>
<a id="m-vla-direct"></a>

### 🟠 新增 / Added · End-to-end VLA 直接输出 / End-to-end VLA

**归类依据与直接输出 / Decision output and classification**

同一 VLA 给出飞行和操作目标。

One VLA predicts both flight and manipulation targets.

看策略输出端。若已含机体和臂关节或夹爪动作，低层仍可用飞控跟踪目标，也可在模型内分两阶段解码。

Inspect the action interface. A policy can decode base and arm or gripper targets in stages, with flight controllers tracking the predictions.

**比较时关注 / What to compare**

AM-Bench 的直接接口配 PID。AIR-VLA 的仿真脚本对动作做死区过滤，属于接口级混合。AIR-VLA+ 的级联解码器属于模型内部，未据此推定有独立控制模块。

Direct AM-Bench commands use PID. AIR-VLA adds dead-zone filtering at the simulator interface. Cascaded decoding inside AIR-VLA+ does not establish an external control module.

**代表工作 / Representative studies**

- 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

**关联方法 / Related methods**

- [夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper) · **方法对照 / Method comparison**. DroneVLA 只预测夹爪开闭。另两项工作都用示范学习联合动作，π, But Make It Fly 同时控制飞行与夹爪，局部全身 VLA 还控制机械臂关节。 DroneVLA only predicts gripper closure. The two imitation policies also command flight. π, But Make It Fly adds flight to gripper control, while the local whole-body VLA also commands arm joints.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · **组合使用 / Used together**. π, But Make It Fly 生成飞行和夹爪指令时，使用近期抓取命令与实测开度形成高度引导项。 During joint flight-and-gripper action generation, π, But Make It Fly uses recent grasp commands and measured aperture to guide altitude.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · **组合使用 / Used together**. 同一套 π₀ 飞行取放策略在长程实验中连续执行穿门、悬停和夹取。 The same π₀ aerial policy executes traversal, hover and pickup in a compositional mission.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **方法对照 / Method comparison**. Flying Hand 表 V 与 AM-Bench 表 14 实测两类动作接口。前者还改变了观测中的状态表示。Jin 等提供了直接预测机臂目标后再约束执行的实例。 Flying Hand Table V and AM-Bench Table 14 compare both interfaces. Flying Hand also changes the observed state representation. Jin et al. apply execution constraints to predicted base and arm targets.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [非语言策略与控制 / Policies and control without language](#m-visual-policy) · **方法对照 / Method comparison**. 在相同的飞行与夹爪接口下，AeroManip-VLA 分别训练了模仿专家动作的 BC 技能与优化任务回报的 PPO 技能。另一项抓取研究用 PPO 训练教师，视觉学生仅接受监督更新。分类取决于被考察的策略。 With the same flight and gripper interface, AeroManip-VLA compares BC skills that imitate expert actions with PPO skills optimized for return. A separate grasping study uses PPO for the teacher and supervised updates for the visual student. The classification follows the policy being studied.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- 🟠 新增 / Added · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · **组合使用 / Used together**. AM-Bench 表 14 的直接输出配 PID，同时属于两类。末端参考配 IK-PID 或全身 MPC 也属于 VLA + Base。 In AM-Bench Table 14 direct commands with PID fit both tags. Tool references with IK-PID or whole-body MPC also qualify as VLA + Base.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-direct) · [返回目录 / Families](#families)

<a id="m-vla-base"></a>

### 🟠 新增 / Added · VLA + Base 混合系统 / VLA + Base

**归类依据与直接输出 / Decision output and classification**

VLA 与传统模块或基础策略配合执行任务。

A VLA works with a conventional module or a base policy.

Base 泛指与 VLA 配合的传统模块或基础策略，涵盖感知、规划、控制、规则核验、动作原语和恢复策略。以下逐篇标出具体模块。仅用于生成训练示范的专家另记。

Base covers conventional modules or base policies used alongside a VLA, including perception, planning, control, verification rules, primitives and recovery policies. Each entry identifies the component. Teachers used only to generate demonstrations are recorded separately.

**比较时关注 / What to compare**

标签可重叠。AM-Bench 的直接输出接 PID，也可输出末端参考接 IK 或 MPC。PLAMI 由 Agent 调度 VLA 和直接控制工具。DroneVLA 是分模块验证的边界案例。

Tags overlap. AM-Bench combines direct commands with PID or tool references with IK or MPC. In PLAMI an agent invokes a VLA and direct control tools. DroneVLA is a boundary case with separate component tests.

**代表工作 / Representative studies**

- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 直接目标接 PID，末端参考接 IK-PID 或全身 MPC。 / PID tracks direct targets. IK-PID or whole-body MPC tracks tool references.
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
  - 低层飞控配合载荷约束引导的动作采样。 / Low-level flight control and payload-guided action sampling.
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
  - 级联速度与姿态飞控，配合载荷补偿。 / Cascaded velocity and attitude control with payload compensation.
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 场景导航与状态机负责交接，实测进度用于动作段衔接。 / Scene navigation, state-machine handoff and progress-based action chunk alignment.
- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
  - 仅接口级。公开仿真评测脚本对机体增量做死区过滤和坐标变换，对夹爪做阈值判定，未据此认定有独立飞控。 / Interface only. The simulation evaluator filters small base commands, transforms coordinates and thresholds gripper output. This does not establish a separate flight controller.
- 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - A* 规划与视觉伺服。夹爪 VLA 尚未接入实飞闭环。 / A* planning and visual servoing. The gripper VLA was tested separately from physical flight.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 冻结 VLA 与感知、运动规划和直接控制工具配合。 / Frozen VLA with perception, motion planning and direct control tools.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VLAs-as-Tools：将视觉语言动作模型作为长程操作工具 / Towards Long-horizon Embodied Agents with Tool-Aligned Vision-Language-Action Models](#p-vlas-as-tools)
  - 进度阈值、连续样本和停滞检测决定继续、切换或重规划。 / Progress thresholds, consecutive samples and stagnation checks govern continuation, switching or replanning.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Cracking Mobile Manipulation：依据失败分析设计底盘与末端干预 / Cracking Mobile Manipulation: From Failure Diagnosis to Agentic Robot System](#p-crackmobile26)
  - 底盘重定位和末端微调工具辅助固定的子任务 VLA。 / Base repositioning and end-effector adjustments support the fixed subtask VLA.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)
  - 完整系统按需切换 VLA 与抓取、放置原语。移除 VLA 的消融另列。 / The full agent switches between a VLA and grasp or place primitives. The no-VLA ablation is indexed separately.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
  - 预设修复技能处理报警后子任务，然后交还 GR00T。 / Scripted recovery skills repair a subtask before handing back to GR00T.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FIT-MAC：区分选错物体和动作失误 / FIT-MAC: A Closed-Loop Multi-Agent Framework for Robust Vision-Language-Action Models](#p-fitmac26)
  - 任务状态检查与受限抓放控制器辅助 VLA。 / Task checks and a bounded pick-and-place controller support the VLA.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](#p-flare26)
  - 任务策略与复位策略按监控结果切换。 / A monitor switches between a task policy and a reset policy.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26)
  - 点位控制组使用点位控制器干预 π₀.₅，论文另测策略纠正。 / The point-control variant intervenes on π₀.₅ using a point controller. Policy correction is also evaluated.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FailSafe：视觉语言模型定期接管并修正 VLA 动作 / FailSafe: Reasoning and Recovery from Failures in Vision-Language-Action Models](#p-failsafe26)
  - 基础 VLA 正常执行，每十步进行检查，必要时切换至纠正动作。 / The base VLA executes by default. Every ten steps a check may trigger corrective actions.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26)
  - 约束规划器按诊断结果局部修复，再交回 VLA。 / A constrained planner repairs the affected motion and hands back to the VLA.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26)
  - 风险阈值触发 RGB-D 位姿校正与示范轨迹回放。 / A risk threshold triggers RGB-D pose correction and demonstration replay.
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VLA-Corrector：按阶段选择恢复提示，纠正冻结策略 / VLA-Corrector: Stage-Aware Observable State Understanding for Prompt-Based Closed-Loop Recovery of Vision-Language-Action Policies](#p-vlacorrector26)
  - 阈值、时序确认和阶段提示共同引导冻结的 π₀.₅。 / Thresholds, temporal confirmation and stage-specific prompts guide frozen π₀.₅.

**关联方法 / Related methods**

- 🟠 新增 / Added · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · **组合使用 / Used together**. AM-Bench 表 14 的直接输出配 PID，同时属于两类。末端参考配 IK-PID 或全身 MPC 也属于 VLA + Base。 In AM-Bench Table 14 direct commands with PID fit both tags. Tool references with IK-PID or whole-body MPC also qualify as VLA + Base.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- 🟠 新增 / Added · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · **组合使用 / Used together**. 全身 MPC 将 π₀.₅ 的末端目标分配给机体与关节。 Whole-body MPC allocates the π₀.₅ tool target to the vehicle and joints.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- 🟠 新增 / Added · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · **组合使用 / Used together**. 上层可调度 VLA，也可安排导航、规划或预设抓放技能。同一系统可以同时属于这两个分支。 An agent can dispatch a VLA alongside navigation, planning or grasp and place primitives. The same system can carry both tags.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-base) · [返回目录 / Families](#families)

<a id="m-agent-stack"></a>

### 🟠 新增 / Added · Agent + VLA 分层调用 / Agent + VLA

**归类依据与直接输出 / Decision output and classification**

上层决定何时调用哪个 VLA 及其子任务。

A planner selects when to invoke a VLA and specifies its subtask.

核对执行接口是否真的调用动作模型。Jin 等用 LLM 编排，状态机核验后调用局部 VLA。PLAMI 的智能体能在运行时检查进度、改指令或直接控制。

Check the actual policy call. In Jin et al. an LLM plans and a state machine dispatches a local VLA. In PLAMI the agent can inspect progress, change instructions and take direct control.

**比较时关注 / What to compare**

前者为受状态机约束的空中分层系统。另四篇为地面操作。VoLoAgent 可中断执行，另有移除 VLA 的消融。

The first is an aerial hierarchy gated by a state machine. The four ground comparisons include VoLoAgent, which can interrupt a running tool.

**代表工作 / Representative studies**

- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VLAs-as-Tools：将视觉语言动作模型作为长程操作工具 / Towards Long-horizon Embodied Agents with Tool-Aligned Vision-Language-Action Models](#p-vlas-as-tools)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Cracking Mobile Manipulation：依据失败分析设计底盘与末端干预 / Cracking Mobile Manipulation: From Failure Diagnosis to Agentic Robot System](#p-crackmobile26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)

**关联方法 / Related methods**

- [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · **组合使用 / Used together**. 场景图先确定交接状态，局部 VLA 在该处向机身、关节和夹爪同时发送动作目标。 The scene graph establishes a handoff state; the local VLA there produces vehicle, joint and gripper targets.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · **组合使用 / Used together**. LLM 选定局部技能。确定性状态机检验交接条件后调用 ExecuteVLA，由监督微调的 π₀.₅ 联合预测飞行、关节和夹爪动作。 An LLM selects a local skill. After checking the handoff, a state machine calls ExecuteVLA. The supervised π₀.₅ policy predicts flight, joint and gripper actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 🟠 新增 / Added · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · **方法对照 / Method comparison**. PLAMI 主动下发子任务并检查策略，APE 在执行失败时定位错误并调用恢复技能。 PLAMI dispatches and checks subtasks. APE locates execution errors and invokes recovery skills.
  - 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
- 🟠 新增 / Added · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · **方法对照 / Method comparison**. 对照局部 VLA 和机载运动技能。VoLoAgent 表 3 另有移除 VLA 的地面消融。 Compare local VLAs and onboard skills. VoLoAgent Table 3 includes a ground ablation without VLA.
  - 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)
- 🟠 新增 / Added · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · **组合使用 / Used together**. 上层可调度 VLA，也可安排导航、规划或预设抓放技能。同一系统可以同时属于这两个分支。 An agent can dispatch a VLA alongside navigation, planning or grasp and place primitives. The same system can carry both tags.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-agent-stack) · [返回目录 / Families](#families)

<a id="m-policy-monitor"></a>

### 🟠 新增 / Added · VLA + 监控与接管 / VLA + monitoring and takeover

**归类依据与直接输出 / Decision output and classification**

VLA 常规执行，监控器决定是否干预。

A VLA runs by default. A monitor decides whether to intervene.

APE 定位失败后调用技能再交回策略。ViFailback 用视频和视觉标记纠错。FLARE 在线切换任务和复位策略，离线分析失败。

APE locates failures and hands control back after skill repair. ViFailback uses video and visual cues. FLARE analyzes failures offline and switches between task and reset policies online.

**比较时关注 / What to compare**

SAVER 与 ReFlex 提供非智能体对照。分别检查输出的是异常因素、风险分数、纠正动作还是重规划指令。此组均为地面对照。

SAVER and ReFlex are non-agent controls. Distinguish fault factors, risk scores, corrective actions and replanning commands. These are ground comparisons.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FIT-MAC：区分选错物体和动作失误 / FIT-MAC: A Closed-Loop Multi-Agent Framework for Robust Vision-Language-Action Models](#p-fitmac26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FailSafe：视觉语言模型定期接管并修正 VLA 动作 / FailSafe: Reasoning and Recovery from Failures in Vision-Language-Action Models](#p-failsafe26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](#p-flare26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VLA-Corrector：按阶段选择恢复提示，纠正冻结策略 / VLA-Corrector: Stage-Aware Observable State Understanding for Prompt-Based Closed-Loop Recovery of Vision-Language-Action Policies](#p-vlacorrector26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · **方法对照 / Method comparison**. PLAMI 主动下发子任务并检查策略，APE 在执行失败时定位错误并调用恢复技能。 PLAMI dispatches and checks subtasks. APE locates execution errors and invokes recovery skills.
  - 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
- 🟠 新增 / Added · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · **组合使用 / Used together**. ViFailback 给出带视觉标记的诊断，ReFlex 根据风险阈值接管。 ViFailback supplies visual cues with its diagnosis. ReFlex uses a risk threshold to take over.
  - 2026 · 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26)
  - 2026 · 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-policy-monitor) · [返回目录 / Families](#families)

<a id="m-vlm-skills"></a>

### 🟠 新增 / Added · VLM／Agent + 规划与技能 / VLM or agent + planning and skills

**归类依据与直接输出 / Decision output and classification**

语言模块给出目标、约束或技能，显式模块执行。

Language specifies goals, constraints or skills for explicit execution.

Dive2Sky 与 AERMANI-VLM 请求机载技能。AeroGrab 由 LLM 分解查询后按几何条件筛选抓姿。地面研究另含视角选择、约束监测和失败后重规划。

Dive2Sky and AERMANI-VLM request onboard skills. AeroGrab decomposes queries with an LLM and checks geometric feasibility. Ground work includes view selection, constraint monitoring and replanning.

**比较时关注 / What to compare**

未据此认定执行器调用 VLA。AP-VLM 只测主动问答，Fly-by-Code 在仿真试次间修订程序。地面对照与空中实飞分开记录。

These examples do not establish a VLA call. AP-VLM tests active question answering. Fly-by-Code revises programs between simulated trials. Ground evidence is labeled separately.

**代表工作 / Representative studies**

- 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- 🟠 新增 / Added · 2025 · 地面对照 / Ground comparison · [ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation](#p-rekep)
- 🟠 新增 / Added · 2025 · 地面对照 / Ground comparison · [AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models](#p-apvlm)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ATAP：主动补看被遮挡的功能部位 / Imagine then Verify: Affordance-Targeted Active Perception for Task-Oriented Grasping in Cluttered Scenes](#p-atap26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](#p-clarim26)
- 🟠 新增 / Added · 2023 · 地面对照 / Ground comparison · [REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](#p-reflect23)
- 🟠 新增 / Added · 2024 · 地面对照 / Ground comparison · [DoReMi：持续监测计划约束并在执行偏离时重规划 / DoReMi: Grounding Language Model by Detecting and Recovering from Plan-Execution Misalignment](#p-doremi24)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Context-Aware Failure Recovery：将计划违规与物理执行失败交给同一决策模型 / Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution](#p-contextrecovery26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](#p-bayesianrua26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · **方法对照 / Method comparison**. 对照局部 VLA 和机载运动技能。VoLoAgent 表 3 另有移除 VLA 的地面消融。 Compare local VLAs and onboard skills. VoLoAgent Table 3 includes a ground ablation without VLA.
  - 2026 · 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)
- 🟠 新增 / Added · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · **组合使用 / Used together**. 掉落后搜索重抓与抓取失败后主动核验分别提供空中和地面对照。 Search and regrasp after a drop and active verification after a failed pick illustrate aerial and ground recovery.
  - 2026 · [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
  - 2026 · 地面对照 / Ground comparison · [Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](#p-bayesianrua26)
- 🟠 新增 / Added · [非语言策略与控制 / Policies and control without language](#m-visual-policy) · **方法对照 / Method comparison**. 比较由视觉几何给定的抓取部位与语言分解查询后筛选的抓姿。 Compare vision-based geometry with grasp selection after language query decomposition.
  - 2026 · [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vlm-skills) · [返回目录 / Families](#families)

<a id="m-visual-policy"></a>

### 🟠 新增 / Added · 非语言策略与控制 / Policies and control without language

**归类依据与直接输出 / Decision output and classification**

视觉或本体状态驱动策略、规划器或控制规则。

Vision or proprioception drives policies, planners or control rules.

视觉学生用 BC 与 DAgger 模仿教师。Flying Hand 的联合接口使用关节空间 ACT。另有基于任务回报训练的联合策略。

A visual student imitates a teacher using BC and DAgger. Flying Hand tests joint-space ACT. Other joint policies learn from task returns.

**比较时关注 / What to compare**

牛油果采摘和基于接触信号的故障回退提供传统控制对照。二者不计入直接联合输出的学习策略。

Avocado harvesting and contact-triggered fallbacks provide classical comparisons. They are excluded from the direct learned policy count.

**代表工作 / Representative studies**

- 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)
- 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)
- 2026 · [CALM：多机协同运载中的飞行与七关节臂联合控制 / CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](#p-calm26)
- 2026 · [Swooper：飞行与机腹夹爪开合的联合学习 / Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](#p-swooper26)
- 🟠 新增 / Added · 2026 · [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
- 🟠 新增 / Added · 2021 · [空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector](#p-fault21)

**关联方法 / Related methods**

- [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · **方法对照 / Method comparison**. 在相同的飞行与夹爪接口下，AeroManip-VLA 分别训练了模仿专家动作的 BC 技能与优化任务回报的 PPO 技能。另一项抓取研究用 PPO 训练教师，视觉学生仅接受监督更新。分类取决于被考察的策略。 With the same flight and gripper interface, AeroManip-VLA compares BC skills that imitate expert actions with PPO skills optimized for return. A separate grasping study uses PPO for the teacher and supervised updates for the visual student. The classification follows the policy being studied.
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
- 🟠 新增 / Added · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · **方法对照 / Method comparison**. 比较由视觉几何给定的抓取部位与语言分解查询后筛选的抓姿。 Compare vision-based geometry with grasp selection after language query decomposition.
  - 2026 · [牛油果采摘：视觉定位与双臂协作 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
  - 2026 · [AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-visual-policy) · [返回目录 / Families](#families)

<a id="m-failure-diagnosis"></a>

### 🟠 新增 / Added · 操作失败诊断与评测 / Failure diagnosis and evaluation

**归类依据与直接输出 / Decision output and classification**

给出异常时刻、证据与可能原因，或评估干预价值。

Identify fault timing, evidence and likely causes or assess the value of intervention.

REFLECT 汇总视觉、声音与历史。AHA 解释失败。APE 检查夹爪、物体与接触。ReFlex 只需估计风险即可触发接管。

REFLECT summarizes vision, audio and history. AHA explains failures. APE examines gripper, object and contact. ReFlex uses a risk estimate to trigger takeover.

**比较时关注 / What to compare**

LEAF 区分回合内修复和重置后重试。RESCUE 从仿真快照分支评估是否还可恢复。二者用于评测，不计作在线恢复智能体。

LEAF separates same-episode repair from retry after reset. RESCUE branches from simulator snapshots. Both are evaluations and are excluded from online agent counts.

**代表工作 / Representative studies**

- 🟠 新增 / Added · 2023 · 地面对照 / Ground comparison · [REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](#p-reflect23)
- 🟠 新增 / Added · 2025 · 地面对照 / Ground comparison · [AHA：利用合成失败轨迹训练视觉语言诊断模型 / AHA: A Vision-Language-Model for Detecting and Reasoning Over Failures in Robotic Manipulation](#p-aha25)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FIT-MAC：区分选错物体和动作失误 / FIT-MAC: A Closed-Loop Multi-Agent Framework for Robust Vision-Language-Action Models](#p-fitmac26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](#p-flare26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [FailSafe：视觉语言模型定期接管并修正 VLA 动作 / FailSafe: Reasoning and Recovery from Failures in Vision-Language-Action Models](#p-failsafe26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents](#p-bayesianrua26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [LEAF：区分当场修复和重置后重试的评测基准 / LEAF: Do Agent-as-Policy Robots Notice and Fix Their Own Failures?](#p-leaf26)
- 🟠 新增 / Added · 2026 · 地面对照 / Ground comparison · [RESCUE：用仿真分支检验报警后干预是否值得 / RESCUE: Is This Alarm Worth Acting On? Counterfactual Evaluation of VLA Runtime Monitors](#p-rescue26)

**关联方法 / Related methods**

- 🟠 新增 / Added · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · **组合使用 / Used together**. 失败时刻、物体状态或异常动作分量决定下一步修复。 Fault timing, object state or the affected action component guides repair.
  - 2026 · 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)
  - 2023 · 地面对照 / Ground comparison · [REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction](#p-reflect23)
  - 2026 · 地面对照 / Ground comparison · [SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](#p-saver26)
- 🟠 新增 / Added · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · **组合使用 / Used together**. ViFailback 给出带视觉标记的诊断，ReFlex 根据风险阈值接管。 ViFailback supplies visual cues with its diagnosis. ReFlex uses a risk threshold to take over.
  - 2026 · 地面对照 / Ground comparison · [ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols](#p-vifailback26)
  - 2026 · 地面对照 / Ground comparison · [ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks](#p-reflex26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-failure-diagnosis) · [返回目录 / Families](#families)

<a id="techniques"></a>

## 共用技术索引 / Shared techniques

<a id="s-recovery-evidence"></a>

### 多模态失败诊断与自主恢复 / Multimodal failure diagnosis and autonomous recovery

先区分检测异常、解释原因、选择干预和重新执行，再看实验是否允许重置。空中对照含规则回退、反馈后选技能和试次间修订。地面研究包含诊断器、闭环系统和评测基准。任务成功率和发生故障后的条件恢复率分开读。

Separate detection, attribution, intervention and resumption. Check whether resets are allowed. Aerial comparisons include fixed fallback, skill selection and between-trial revision. Ground evidence covers diagnostics, closed loops and benchmarks. Distinguish task success from recovery conditional on failure.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-recovery-evidence)

[操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [非语言策略与控制 / Policies and control without language](#m-visual-policy) · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base)

| 论文 / Study | 诊断与恢复方法 / Diagnosis and recovery | 训练信号 / Training signal | 原文 / Source |
| --- | --- | --- | --- |
| **空中系统与对照 / Aerial systems and controls** |  |  |  |
| [Dive2Sky](#p-dive2sky26)<br>仿真 / Simulation | Skydive 通过面板请求导航、抓取、放置、推或拉。机载系统把点击帧的像素定位到世界坐标，接近时修正估计，枚举机臂构型并沿路径检查旋翼净空。每次请求从悬停开始，执行后回到悬停。抓放核验返回成功、失败或证据不足，掉落后的搜索与重抓由智能体决定。文中未报告调用 VLA。<br>Skydive requests navigation, picking, placing, pushing or pulling through a panel. Onboard software grounds a pixel from its original frame, refines the estimate on approach, enumerates base–arm poses and checks rotor clearance along the path. Requests run between hovers. Grasp and placement checks return yes, no or unclear. The agent can search or retry. No VLA call is reported. | 智能体请求机载技能，未报告用机臂动作示范训练联合策略。<br>The agent requests onboard skills. Training a joint policy on action demonstrations is unreported. | [证据 / Evidence](<https://arxiv.org/html/2612.42826v1#S7.T2>) |
| [AERMANI-VLM](#p-aermanivlm26)<br>仿真与真机 / Simulation and hardware | 预训练 VLM 读取机载画面、语言指令、执行历史和技能清单，每轮选一个离散技能。分割和深度估计给出抓取或放置位置，再由底层控制器执行。<br>A pretrained VLM uses onboard imagery, instructions, execution history and a skill list to choose one discrete skill per cycle. Segmentation and depth supply grasp or placement locations to the controllers that execute the skill. | 预训练 VLM 根据技能表和历史选技能，无联合动作模仿训练证据。<br>The pretrained VLM selects skills from a list and history. Joint action imitation is unreported. | [证据 / Evidence](<https://arxiv.org/html/2511.01472v2#S2.SS5>) |
| [Garimella et al.](#p-fault21)<br>真机实验 / Hardware | 系统根据接触力及传感器偏置估计判断操作完成或失败，按所在阶段触发预设的恢复动作。<br>The system uses contact-force and sensor-bias estimates to assess completion or failure. A detected fault triggers a predefined fallback for the current phase. | 接触信号和预设回退规则，无动作模仿训练证据。<br>Contact sensing and programmed fallbacks. Action imitation is unreported. | [证据 / Evidence](<https://doi.org/10.1109/LRA.2021.3093864>) |
| [Fly-by-Code](#p-flybycode)<br>仿真与真机 / Simulation and hardware | 语言模型生成任务程序，并在仿真中另写观察或探查程序，补充执行证据后修改任务程序。<br>A coding agent generates a task program and separate simulated viewing or probing programs, then revises the task program from the additional evidence. | 利用仿真执行历史修订程序，无联合动作模仿训练证据。<br>The program is revised using simulated execution history. Joint action imitation is unreported. | [证据 / Evidence](<https://arxiv.org/abs/2610.12549>) |
| **事件诊断、约束检查与计划修复 / Events, constraints and plan repair** |  |  |  |
| 地面对照 / Ground comparison · [REFLECT](#p-reflect23)<br>仿真与真机 / Simulation and hardware | 把视觉、声音与动作历史转为分层事件摘要。语言模型定位失败步骤并解释原因，再从失败后的状态生成可执行的修复计划。RoboFail 是该文构建的数据集。<br>Hierarchical summaries encode vision, sound and action history. An LLM locates the failed step, explains it and plans corrective actions from the resulting state. RoboFail is the accompanying dataset. | 提示驱动的推理和规划，未报告模仿训练联合动作策略。<br>Prompted reasoning and planning. No joint-action imitation training is reported. | [证据 / Evidence](<https://proceedings.mlr.press/v229/liu23g/liu23g.pdf#page=6>) |
| 地面对照 / Ground comparison · [DoReMi](#p-doremi24)<br>仿真 / Simulation | 语言模型为当前技能生成需要持续满足的约束。视觉语言模型监测是否违约，发现偏差时可中断技能并把反馈送回规划器。<br>An LLM plans a skill and specifies conditions that should remain true. A VLM checks them during execution. Violations can interrupt the skill and trigger replanning. | 表 I 的机械臂使用预训练抓放原语和零样本 BLIP-2 监测。DoReMi-FT 微调的是另一组实验里的视觉检测器。<br>Table I uses pretrained pick and place primitives and zero-shot BLIP-2 monitoring. DoReMi-FT adapts the detector in a separate experiment. | [证据 / Evidence](<https://arxiv.org/pdf/2307.00329v4#page=5>) |
| 地面对照 / Ground comparison · [AHA](#p-aha25)<br>仿真与真机 / Simulation and hardware | FailGen 对成功示范施加扰动以构造失败问答。AHA 检查子任务是否完成并给出文字解释，下游规划器可以利用解释修订程序。<br>FailGen perturbs successful demonstrations to generate failure questions and answers. AHA verifies subtasks and explains failures in text. A downstream planner can use this feedback to revise programs. | 对诊断问答做指令微调。动作示范用于生成失败样本，监督目标是解释与判断。<br>Instruction tuning targets failure judgments and explanations. Demonstrations seed synthetic examples. | [证据 / Evidence](<https://arxiv.org/html/2410.00371v1#S5.SS3>) |
| 地面对照 / Ground comparison · [Context-Aware Failure Recovery](#p-contextrecovery26)<br>仿真与真机 / Simulation and hardware | VLM 规划任务，符号检查器验证前提，动作原语执行操作。独立恢复模型读取计划和失败上下文，选择修补、重规划或终止，再对候选动作参数排序。<br>A VLM plans, a symbolic critic validates preconditions and primitives execute actions. A separate model reads plan and failure context, selects repair, replanning or termination and ranks corrective parameters. | 用标注的恢复策略、纠正动作和参数进行监督训练。未报告模仿连续机臂动作。<br>Recovery-strategy labels, corrective actions and parameter candidates supervise the model. Continuous base–arm imitation is not reported. | [证据 / Evidence](<https://arxiv.org/html/2612.06597v1#S5.T2>) |
| **主动核验与工具调用 / Active verification and tool calls** |  |  |  |
| 地面对照 / Ground comparison · [Bayesian-RUA](#p-bayesianrua26)<br>仿真 / Simulation | 视觉语言智能体调用感知和动作工具。贝叶斯控制器先用多视角图像校准深度，再根据执行反馈更新五种状态的概率。失败后可移动腕部核验或局部搜索抓点，回合内不重置环境。<br>A vision-language agent calls perception and motion tools. A Bayesian controller calibrates depth across views and updates a five-mode belief from execution feedback. After failure it can request wrist verification or search locally for a grasp without resetting the episode. | 第一阶段冻结智能体。可选第二阶段用带 KL 约束的优势加权回归适配模型。<br>Phase 1 freezes the agent. Optional Phase 2 adapts the model using KL-anchored advantage-weighted regression. | [证据 / Evidence](<https://arxiv.org/html/2612.22791v1#S4.T1>) |
| 地面对照 / Ground comparison · [PLAMI · RoboCasa365](#p-plami)<br>仿真与真机 / Simulation and hardware | 智能体通过 run_policy 下发子指令，借助 check_policy 查看关键帧和夹爪事件。它能重新调用冻结的 VLA，也能改用感知与直接控制工具。<br>The agent issues subinstructions with run_policy and inspects keyframes and gripper events with check_policy. It can invoke the frozen VLA again or use perception and direct control tools. | 真机 π₀.₅ 在四项任务各 50 条遥操作示范上监督微调，部署时冻结。模仿学习标签适用于该动作策略。<br>The hardware π₀.₅ policy is fine-tuned on 50 teleoperated demonstrations per task across four tasks and frozen at deployment. The imitation label applies to this policy. | [证据 / Evidence](<https://arxiv.org/html/2612.19034v1#A2.T12>) |
| 地面对照 / Ground comparison · [VoLoAgent](#p-volo26)<br>仿真与真机 / Simulation and hardware | VLM 在动作执行期间继续监视场景。它能中断 VLA、改写指令或调用抓放原语。论文还测试了移除 VLA 的工具组合。<br>A VLM monitors the scene during execution. It can interrupt a VLA, revise instructions or invoke grasp and place primitives. An ablation removes the VLA. | 本条考察推理期工具编排。调用已有动作策略不能证明编排器由动作示范训练。<br>This entry concerns runtime orchestration. Invoking an existing policy does not establish action imitation by the orchestrator. | [证据 / Evidence](<https://arxiv.org/html/2606.07723v1#S5.T3>) |
| 地面对照 / Ground comparison · [Cracking Mobile Manipulation](#p-crackmobile26)<br>仿真与真机 / Simulation and hardware | 作者离线归因规划、底盘定位和局部操作失败，据此设计在线工具。高层智能体可查视觉记忆、调整底盘使目标可达、微调末端，并调用固定子任务 VLA。<br>Offline attribution of planning, base-positioning and manipulation errors informs online tools. A planner queries visual memory, adjusts the base for reachability, refines end-effector positions and calls a fixed subtask VLA. | RoboCasa365 原子任务及复合任务片段示范监督训练子任务 VLA。比较各智能体配置时保持策略固定。<br>RoboCasa365 atomic and segmented composite demonstrations supervise the subtask VLA. Agent configurations keep this policy fixed. | [证据 / Evidence](<https://arxiv.org/html/2610.19600v1#S6.T1>) |
| **监控 VLA 与执行纠错 / Monitoring and correcting a VLA** |  |  |  |
| 地面对照 / Ground comparison · [APE](#p-ape26)<br>仿真 / Simulation | 三个视觉语言智能体分别检查夹爪运动、物体状态和接触证据。系统据此定位失败时刻，区分抓空和掉落，选定恢复起点，由预设技能修复后交回冻结的 GR00T N1.5。<br>Three VLM agents inspect gripper motion, object state and contact. APE estimates failure timing, distinguishes missed grasps from drops and selects a re-entry point. Rule-based skills repair the subtask before handing control back to frozen GR00T N1.5. | 表 2 的智能体核验与恢复无需新增训练，主策略冻结。另有离线 AWR 微调实验。<br>The Table 2 monitoring and recovery system adds no training to a frozen policy. Offline AWR fine-tuning is a separate experiment. | [证据 / Evidence](<https://arxiv.org/html/2612.13848v1#S3.T2>) |
| 地面对照 / Ground comparison · [FIT-MAC](#p-fitmac26)<br>仿真 / Simulation | 规划、定位、核验和纠错四个模块共享目标状态。选错实例时重新定位并更新提示，执行偏差触发有界抓放控制器。正常阶段由冻结的 VLA 生成动作。<br>Planning, grounding, verification and correction share an execution state. Target errors trigger rebinding and a revised prompt, while local execution failures activate bounded pick or place controllers. A frozen VLA supplies nominal actions. | 冻结已有 VLA，在推理时增加核验与定向干预。<br>Existing VLA weights stay frozen. Verification and intervention run at inference time. | [证据 / Evidence](<https://arxiv.org/html/2610.28109v1#S4.T3>) |
| 地面对照 / Ground comparison · [FailSafe](#p-failsafe26)<br>仿真 / Simulation | 每 10 步检查一次当前图像和指令。监控模型识别潜在运动偏差，必要时给出七维纠正增量，然后将控制交还原 VLA。<br>Every ten steps the monitor checks an image and task instruction. It diagnoses impending motion errors, emits a seven-dimensional corrective delta if needed and returns control to the original VLA. | 基座 VLA 每项任务以 1,000 条成功轨迹微调。辅助 VLM 用经仿真验证的失败与纠正动作对做指令微调。<br>Base VLAs are fine-tuned with 1,000 successful trajectories per task. The assistant uses instruction tuning on verified failure and correction pairs. | [证据 / Evidence](<https://arxiv.org/html/2510.01642v4#S4.T2>) |
| 地面对照 / Ground comparison · [ViFailback](#p-vifailback26)<br>真机实验 / Hardware | ALOHA 双臂由 π₀.₅ 启动作业。每六个动作块，诊断模型查看过去五秒的视频，生成文本与视觉标记。纠错可由适配后的 π₀.₅ 或点位控制器执行。<br>On ALOHA, π₀.₅ starts execution. Every six action chunks a supervisor inspects five seconds of video and generates text and visual symbols. An adapted π₀.₅ or a point controller can execute the correction. | 诊断器用问答数据做 LoRA 微调。π₀.₅ 每项任务有 20 条专家示范，符号跟随组另加标记运动数据。<br>The diagnostic model uses LoRA on question-answer data. π₀.₅ uses 20 demonstrations per task. The symbol-following variant adds labeled motions. | [证据 / Evidence](<https://arxiv.org/html/2512.02787v3#S4.T4>) |
| 地面对照 / Ground comparison · [FLARE](#p-flare26)<br>仿真与真机 / Simulation and hardware | 多模态大模型离线分析失败视频，构造可重试的任务示范与环境复位技能。在线监控器判断主策略能否继续，必要时切换到复位策略。<br>Offline multimodal analysis of failed trajectories informs retry data and reset skills. A multimodal monitor arbitrates between the main VLA and reset policies during execution. | 用增强示范在共享 VLA 上分别训练任务和复位 LoRA 适配器。监督模仿指执行策略。<br>Augmented demonstrations train separate task and reset LoRA adapters on a shared VLA. Imitation applies to the execution policies. | [证据 / Evidence](<https://arxiv.org/html/2608.26645v1#S4.T2>) |
| **无需开放式推理的干预对照 / Controls without open-ended reasoning** |  |  |  |
| 地面对照 / Ground comparison · [SAVER](#p-saver26)<br>仿真与真机 / Simulation and hardware | 独立监测器根据成功轨迹学习跨模态一致性，区分轨迹、旋转和夹爪异常。约束规划器针对异常因素局部修复，条件满足后交还 VLA。此处作为无需语言智能体在线诊断的对照。<br>A separate monitor learns cross-modal consistency from successful trajectories to attribute path, rotation and gripper anomalies. Constrained planning repairs affected factors before returning to the VLA. The diagnostic layer operates without a language agent. | 从成功轨迹合成不一致样本训练诊断器，原 VLA 不重训。<br>Synthetic inconsistencies from successful trials train the detector. The original VLA is not retrained. | [证据 / Evidence](<https://arxiv.org/html/2612.16278v1#S4.T3>) |
| 地面对照 / Ground comparison · [ReFlex](#p-reflex26)<br>仿真 / Simulation | 监控器结合多视角视频、本体状态、任务指令和候选动作估计失败风险。超过阈值后暂停冻结的 π₀.₅，控制器根据 RGB-D 平移示范轨迹并一次执行至结束。报警输出是风险分数。<br>A monitor estimates risk from multiview video, proprioception, instructions and proposed actions. At threshold crossing, a controller takes over from frozen π₀.₅, translates demonstration segments using RGB-D and runs them once to completion. The monitor outputs a score. | 在源任务自然失败上监督训练风险监控器。新任务只用离线示范校准阈值，执行策略保持冻结。<br>Natural failures on source tasks supervise the risk monitor. Offline target demonstrations calibrate the threshold. The execution policy stays frozen. | [证据 / Evidence](<https://arxiv.org/html/2612.42731v1#S3.T1>) |
| 地面对照 / Ground comparison · [VLA-Corrector](#p-vlacorrector26)<br>仿真与真机 / Simulation and hardware | 验证器根据视觉、本体和动作历史预测风险与任务阶段，经阈值和时序确认后追加阶段提示。原 π₀.₅ 执行纠正动作，随后恢复原始指令。<br>A verifier estimates risk and task stage from visual, proprioceptive and action histories. Thresholding and temporal checks trigger a stage prompt for π₀.₅. The original instruction is then restored. | 监督训练的是风险与阶段验证器，执行策略冻结。恢复提示可以按阶段选择，无须开放式推理。<br>Risk and stage labels train a verifier. The action policy stays frozen. A stage selects a prompt without open-ended reasoning. | [证据 / Evidence](<https://arxiv.org/html/2609.06508v1#Sx6.F5>) |
| **评测与可恢复性分析 / Evaluation and recoverability** |  |  |  |
| 地面对照 / Ground comparison · [LEAF](#p-leaf26)<br>仿真 / Simulation | 40 个带隐藏障碍的操作任务分别记录无错完成、首次尝试内修复、跨尝试恢复和最终失败。可重置任务另设无记忆重试，对照保留历史的作用。智能体与独立动作策略分别受测。<br>Across 40 manipulation tasks with hidden traps, the benchmark separates clean success, in-attempt repair, cross-attempt recovery and failure. Memory-free retries on resettable tasks isolate the value of history. Agents and standalone action policies are tested separately. | 基准不规定统一训练方法。LEAF-Lite 只改提示，独立 VLA 和世界动作模型是另行测试的对照。<br>The benchmark prescribes no shared training recipe. LEAF-Lite changes prompts only. Standalone VLAs and world action models are separate comparisons. | [证据 / Evidence](<https://arxiv.org/html/2611.36670v1#A2.SS3>) |
| 地面对照 / Ground comparison · [RESCUE](#p-rescue26)<br>仿真 / Simulation | 评测框架恢复仿真器和策略快照，用相同剩余步数比较继续执行与先运行固定恢复脚本再交回策略。另用成本模型分析停机重置。分支试验在评测时进行。<br>This evaluation framework restores simulator and policy snapshots to compare continuation against scripted recovery followed by policy resumption under the same remaining budget. A separate cost model assesses stopping and resetting. Branches run during evaluation. | 评测既有 VLA 和监控器，比较固定恢复脚本与原策略，未训练新的恢复智能体。<br>Existing VLAs and monitors are evaluated with a fixed recovery script and continued execution. No new recovery agent is trained. | [证据 / Evidence](<https://arxiv.org/html/2610.13516v1#S4.SS2>) |

<a id="s-language-feedback"></a>

### 语言介入与失败恢复 / Language and failure recovery

先查语言是否参与识别、选视角、改计划或产生动作。再查谁检测到失败、谁决定下一步、哪个模块执行。视角更新可以发生在抓取之前，故障恢复要看任务失败后的证据。

Trace language through grounding, view choice, replanning and action prediction. Check who detects a failure, who chooses a response and who acts. Distinguish pre-grasp observation from recovery after a failure.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-language-feedback)

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [非语言策略与控制 / Policies and control without language](#m-visual-policy)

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

PLAMI 和 VLAs-as-Tools 主动调用 VLA，Jin 等经状态机调用局部 π₀.₅。APE 在异常时介入。Dive2Sky 和 AERMANI-VLM 调用机载技能，ActiveFly 只控制飞行与云台。

PLAMI and VLAs-as-Tools invoke VLAs directly. Jin et al. use a state machine to dispatch π₀.₅. APE intervenes on failures. Dive2Sky and AERMANI-VLM request onboard skills. ActiveFly controls flight and gimbal only.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-agent-vla)

[Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base)

- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
- [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)
- [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
- 地面对照 / Ground comparison · [VLAs-as-Tools：将视觉语言动作模型作为长程操作工具 / Towards Long-horizon Embodied Agents with Tool-Aligned Vision-Language-Action Models](#p-vlas-as-tools)
- 地面对照 / Ground comparison · [Cracking Mobile Manipulation：依据失败分析设计底盘与末端干预 / Cracking Mobile Manipulation: From Failure Diagnosis to Agentic Robot System](#p-crackmobile26)
- 地面对照 / Ground comparison · [VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation](#p-volo26)
- 地面对照 / Ground comparison · [APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks](#p-ape26)

<a id="s-joint-interfaces"></a>

### 直接机臂目标与末端参考的对照 / Direct joint commands versus tool references

Flying Hand 表 V 和 AM-Bench 表 14 均包含直接机臂对照。后者在模拟推滑块中，同一类 π₀.₅ 策略配末端参考与 IK-PID 达到 100%，配机体和关节目标与 PID 为 43.3%。对照改变了控制接口，无法据此判断是否需要语言。

Flying Hand Table V and AM-Bench Table 14 test direct joint commands. On simulated slider pushing in AM-Bench, π₀.₅ with tool targets and IK-PID reached 100% versus 43.3% with direct base and joint targets and PID. This comparison changes the control interface and does not isolate language.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-joint-interfaces)

[End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [非语言策略与控制 / Policies and control without language](#m-visual-policy)

- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)

**延伸阅读 · 不计入本图篇数 / Further reading outside the paper count**

- [CAMFlow · IROS 2026](<https://doi.org/10.1109/IROS61738.2026.11776240>) · 摘要所述的中间做法。策略预测末端位姿和机臂相对状态，分层全身 MPC 求可执行指令。 The abstract describes an intermediate design. The policy predicts a tool pose and relative base–arm state, then hierarchical whole-body MPC computes feasible commands.

<a id="s-training-signals"></a>

### 动作监督、任务回报与偏好对齐 / Action labels, task returns and preferences

检查每个模块学什么。用示范动作监督的 π₀.₅ 可归入模仿学习。AHA 学故障解释，FLARE 的动作适配器学示范，VLAs-as-Tools 分别测行为克隆和回报优化。推理时调用技能不自动归入任何训练方式。

Check each target. Demonstration-trained π₀.₅ is imitation. AHA learns explanations. FLARE trains action adapters on demonstrations. VLAs-as-Tools tests cloning and return optimization separately. Skill calls alone do not imply any training method.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-training-signals)

[End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [非语言策略与控制 / Policies and control without language](#m-visual-policy)

- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
- [CALM：多机协同运载中的飞行与七关节臂联合控制 / CALM: Decentralized Control of Cooperative Aerial Manipulation with Multi-Agent Reinforcement Learning](#p-calm26)
- [Swooper：飞行与机腹夹爪开合的联合学习 / Swooper: Learning High-Speed Aerial Grasping With a Simple Gripper](#p-swooper26)
- 地面对照 / Ground comparison · [PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation](#p-plami)
- 地面对照 / Ground comparison · [VLAs-as-Tools：将视觉语言动作模型作为长程操作工具 / Towards Long-horizon Embodied Agents with Tool-Aligned Vision-Language-Action Models](#p-vlas-as-tools)
- 地面对照 / Ground comparison · [AHA：利用合成失败轨迹训练视觉语言诊断模型 / AHA: A Vision-Language-Model for Detecting and Reasoning Over Failures in Robotic Manipulation](#p-aha25)
- 地面对照 / Ground comparison · [FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation](#p-flare26)
- 地面对照 / Ground comparison · [Context-Aware Failure Recovery：将计划违规与物理执行失败交给同一决策模型 / Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution](#p-contextrecovery26)
- [Dive2Sky：智能体指定像素与技能，机载系统执行并核验 / Dive2Sky: Onboard Closure for Agent-Operated Aerial Manipulation](#p-dive2sky26)

**延伸阅读 · 不计入本图篇数 / Further reading outside the paper count**

- [GRAPE · 2025 v2](<https://arxiv.org/abs/2411.19309v2>) · 地面操作。利用成功与失败轨迹间的偏好对齐 VLA，示例说明学习信号还可以是相对评价。 Ground manipulation. GRAPE uses preferences from successful and unsuccessful trajectories to align a VLA with relative evaluations.

<a id="s-guided"></a>

### 跨本体示范与预训练迁移 / Cross-embodiment transfer

比较示范来源、原策略动作空间与目标平台。手持示范可提供工具动作先验，地面操作预训练也可迁移到飞行与夹爪联合策略。

Compare source demonstrations, pretrained action spaces and target platforms. Handheld examples can supply a tool-motion prior; ground manipulation pretraining can also transfer to a flight-and-gripper policy.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-guided)

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [控制反馈引导轨迹 / Whole-body-guided trajectory sampling](#m-physics) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct)

- [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

<a id="s-teacher"></a>

### 特权教师与视觉蒸馏 / Privileged-teacher distillation

教师可使用仿真状态，学生仅凭部署时可得的视觉、本体观测和历史复现整机动作。

A teacher uses simulator observations and a student reproduces its whole-body actions using deployable vision, proprioception and history.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-teacher)

[非语言策略与控制 / Policies and control without language](#m-visual-policy)

- [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

<a id="s-residual"></a>

### 学习策略的内环动力学补偿 / Inner-loop dynamics compensation

机臂策略给出联合指令后，动力学估计器在内环补偿跟踪误差。此项记录联合控制器的实现与对照。

After the policy commands the base and arm together, a dynamics estimator compensates tracking errors in the inner loop. This entry records an implementation and comparison for whole-body control.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-residual)

[非语言策略与控制 / Policies and control without language](#m-visual-policy)

- [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-Loop Dynamics Estimator for Aerial Manipulation Under Uncertainty](#p-rlest26)

<a id="s-expert"></a>

### 脚本与策略生成示范 / Scripted and RL demonstrations

在并行仿真中用脚本或学得的子技能生成轨迹，按阶段、接触或成功事件筛选。

Generate simulated trajectories with scripts or learned subskills and filter using contact, stage or success events.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-expert)

[End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base)

- [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

<a id="s-digital-twin"></a>

### 真实场景合成观测 / Scene-based synthetic views

用真实场景重建渲染轨迹沿途的相机画面。HUGE-Bench 把三维高斯与碰撞网格对齐，其他工作用高斯场景补充飞行数据或合成机身与手腕视角。

Render camera observations along trajectories in reconstructed scenes. HUGE-Bench aligns Gaussian splats to a collision mesh. Other systems synthesize navigation data or paired body and wrist views.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-digital-twin)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack)

- [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

<a id="s-modular"></a>

### 跨本体策略对照评测 / Matched embodiment evaluation

固定任务后独立更换本体、控制器或策略，用成对的条件比较定位系统性能差异。

Hold the task fixed and vary the embodiment, controller or policy independently for matched comparisons.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-modular)

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base)

- [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

<a id="s-vla-evaluation"></a>

### 动作接口与任务评测 / Action-interface evaluation

在带图像和语言的空中任务上运行策略，记录其输出层级，并用任务阶段或执行结果检验飞行、操作与指令完成情况。

Evaluate policies on visual, language-conditioned aerial tasks. Record their action interface and score stages of flight, manipulation or instruction fulfillment.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#s-vla-evaluation)

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [机体与云台主动观测 / Active vehicle and gimbal control](#m-vla-view) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base)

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

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack)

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

**训练信号 / Training signal**

此处收录语言或视觉模块在定位、约束或观测中的作用，未据此认定机臂联合策略接受动作示范监督。

This entry concerns grounding, constraints or observation. It does not establish action supervision for a joint base–arm policy.

**方法 / Method**

图像编辑模型按语言指令在场景图上标出放置位置。系统用深度将标记转换为三维坐标，在局部检查碰撞后规划下降和释放动作。输出为释放点，末端朝向没有单独预测。

An image editor marks the instructed placement location. Depth lifts the marker to metric coordinates, local collision checks refine it, and a top-down approach releases the object. The model specifies a release point rather than a full tool orientation.

**实验证据 / Evidence** · 真机实验 / Hardware

100 个室内任务评估放置点预测，作者报告成功率 87%。四自由度臂四旋翼在 25 次实体放置中完成 18 次；两组实验的分母和评价阶段不同。

The authors report 87% placement success on a 100-task indoor test set. A quadrotor with a four-DoF arm completed 18 of 25 physical placements. The two figures refer to separate evaluations.

[视觉语言放置点定位 / Language-grounded placement goals](#m-vlm-placement) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermaniplace26)

<a id="p-aermanivlm26"></a>

### 2026 · AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models

Sarthak Mishra, Rishabh Dev Yadav, Avirup Das, Saksham Gupta, Wei Pan, Spandan Roy · IEEE IROS · 2026 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS61738.2026.11776870>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=aermanivlm26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2511.01472v2#S2.SS5>)

**训练信号 / Training signal**

预训练 VLM 根据技能表和历史选技能，无联合动作模仿训练证据。

The pretrained VLM selects skills from a list and history. Joint action imitation is unreported.

**方法 / Method**

预训练 VLM 读取机载画面、语言指令、执行历史和技能清单，每轮选一个离散技能。分割和深度估计给出抓取或放置位置，再由底层控制器执行。

A pretrained VLM uses onboard imagery, instructions, execution history and a skill list to choose one discrete skill per cycle. Segmentation and depth supply grasp or placement locations to the controllers that execute the skill.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真与真机取放。第 II-E 节把成功、失败或超时及感知摘要送回下一轮提示。模型可重新选技能。表 VII 在各组都保留语言，无法据此判断故障恢复是否需要语言。

Simulation and hardware pick-and-place. Section II-E feeds success, failure or timeout and perceptual cues back to the model for skill selection. All variants in Table VII receive language, so this comparison cannot isolate its role in recovery.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermanivlm26)

<a id="p-singh2026aerograb"></a>

### 2026 · AeroGrab：杂乱环境中的搜索、补看与空中抓取 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments

Shivansh Pratap Singh, Naveen Nair, Samaksh Ujjwal, Sarthak Mishra, Soham Patil, Rishabh Dev Yadav, Spandan Roy · IEEE/RSJ IROS · 2026 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS61738.2026.11776670>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=singh2026aerograb)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2603.15097v2#S5.T3>)

**证据与相关资源 / Evidence and resources**

- [作者项目页 · 查看抓取与补看流程 / Project page · Grasp and view-selection pipeline](<https://aerograb.github.io/>)

**训练信号 / Training signal**

此处收录语言或视觉模块在定位、约束或观测中的作用，未据此认定机臂联合策略接受动作示范监督。

This entry concerns grounding, constraints or observation. It does not establish action supervision for a joint base–arm policy.

**方法 / Method**

LLM 将指令拆成场景和目标短语，SAM3 定位对象。系统绕飞获取视角，抓取网络提出六自由度抓姿，再按机械臂可达性和整机碰撞条件筛选。

An LLM splits the instruction into scene and object prompts for SAM3. The vehicle orbits for views. A grasp network proposes 6-DoF poses, filtered for arm reach and whole-body collisions.

**实验证据 / Evidence** · 真机实验 / Hardware

实机验证包括桌面、窗口和货架场景。表 III 的无碰撞抓取率为 80%，取消实时感知更新后为 46.66%。该对照检验在线更新，未单独移除语言。

Hardware tests cover tabletops, windows and shelves. Table III reports 80% collision-free grasps with the full system and 46.66% without real-time perception updates. This contrasts feedback settings, with no language ablation.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-singh2026aerograb)

<a id="p-aeromanipvla"></a>

### 2026 · AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations

Rui Huang, Yanlin Mu, Lidong Li, Yucong Wang, Zichen Yan, Lin Zhao · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.36915>)

**证据与相关资源 / Evidence and resources**

- [配套模块与策略 / Companion module or policy](<https://arxiv.org/html/2609.36915v1#S3.SS2>)

**策略与训练信号 / Policy and training signal** · VLA 策略 · 示范监督微调 / VLA policy · SFT on demonstrations

**动作接口 / Action interface** · 三向飞行速度、偏航角速度和夹爪开度（五维） / Three flight velocities, yaw rate and gripper opening (5D)

**配套模块或策略 / Companion module or policy** · 级联速度与姿态飞控，配合载荷补偿。 / Cascaded velocity and attitude control with payload compensation.

**方法 / Method**

图中归类的是利用示范微调的 VLA。论文另外比较行为克隆和 PPO 技能策略，二者可使用相同的五维动作接口。PPO 更新的是独立技能策略。

The map classifies the VLA fine-tuned on demonstrations. The study separately compares behavior-cloned and PPO skill policies using the same five-dimensional action interface. PPO updates the separate skill policy.

**实验证据 / Evidence** · 仿真 / Simulation

示范涉及下置夹爪和前伸关节臂两种构型；公开的策略对比分数集中于杂货取放任务。

Data generation covers an underslung gripper and a front-mounted articulated arm. Reported policy comparisons focus on grocery pick-and-place.

[End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeromanipvla)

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

<a id="p-ape26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · APE：多视角核验失败时刻、类型和恢复起点 / Agentic Progress Estimation for Robotic Tasks

Minha Lee, Jonghoon Lee, Byungwoo Jeon, Seong Hyeon Park, Jinwoo Shin · arXiv · 8 Dec 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.13848>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=ape26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.13848v1#S3.T2>)

**配套模块或策略 / Companion module or policy** · 预设修复技能处理报警后子任务，然后交还 GR00T。 / Scripted recovery skills repair a subtask before handing back to GR00T.

**训练信号 / Training signal**

表 2 的智能体核验与恢复无需新增训练，主策略冻结。另有离线 AWR 微调实验。

The Table 2 monitoring and recovery system adds no training to a frozen policy. Offline AWR fine-tuning is a separate experiment.

**方法 / Method**

三个视觉语言智能体分别检查夹爪运动、物体状态和接触证据。系统据此定位失败时刻，区分抓空和掉落，选定恢复起点，由预设技能修复后交回冻结的 GR00T N1.5。

Three VLM agents inspect gripper motion, object state and contact. APE estimates failure timing, distinguishes missed grasps from drops and selects a re-entry point. Rule-based skills repair the subtask before handing control back to frozen GR00T N1.5.

**实验证据 / Evidence** · 仿真 / Simulation

表 2 在 RoboCasa365 的台面到橱柜任务中将整段成功率由 24.3% 提高到 41.4%，摆茶具由 0% 提高到 15%。每回合只在首次报警时干预一次。

Table 2 reports end-to-end success from 24.3% to 41.4% for counter-to-cabinet transfer and from 0% to 15% on ArrangeTea in RoboCasa365. Each rollout permits one intervention at the first alarm.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-ape26)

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

[End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvlaplus)

<a id="p-airvla"></a>

### 2026 · AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation

Sun et al. · ICML · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v306/sun26an.html>)

**证据与相关资源 / Evidence and resources**

- [仿真动作处理代码 / Simulation action processing](<https://github.com/SpencerSon2001/AIR-VLA/blob/1176e04bfa7278e6402b019eec6a644336c67c16/scripts/vla_evaluator.py#L653-L695>)

**策略与训练信号 / Policy and training signal** · 评测的 VLA 基线 · 遥操作示范监督 / Evaluated VLA baselines · teleoperation demonstrations

**动作接口 / Action interface** · 飞行、机械臂关节与夹爪 / Flight, arm joints and gripper

**配套模块或策略 / Companion module or policy** · 仅接口级。公开仿真评测脚本对机体增量做死区过滤和坐标变换，对夹爪做阈值判定，未据此认定有独立飞控。 / Interface only. The simulation evaluator filters small base commands, transforms coordinates and thresholds gripper output. This does not establish a separate flight controller.

**方法 / Method**

AIR-VLA 提供带语言指令的物理仿真任务与人工遥操作示范。图中归类的是使用示范训练或微调的联合动作基线。

AIR-VLA provides language-conditioned simulation tasks and human teleoperation data. The map classifies the joint policies trained or fine-tuned on these demonstrations.

**实验证据 / Evidence** · 仿真 / Simulation

ICML 论文报告 3,000 条仿真示范，评测覆盖机体运动、操作和高层规划。

The ICML paper reports 3,000 simulated demonstrations and evaluations of vehicle motion, manipulation and high-level planning.

[End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvla)

<a id="p-ambench"></a>

### 2026 · AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning

Wang et al. · CoRL · 会议 / Conference · [原文 / Primary source](<https://ambench.github.io/>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2609.00641v1#A4.T14>)

**策略与训练信号 / Policy and training signal** · 仿真接口消融 · 示范训练 DP、ACT 和多任务微调 π₀.₅ / Simulated interface ablations · DP, ACT and multitask π₀.₅ fine-tuning on demonstrations

**动作接口 / Action interface** · 直接接口输出机体位姿、臂关节角和夹爪指令，另测末端参考接口 / Direct base pose, arm joint angles and gripper command, compared with tool targets

**配套模块或策略 / Companion module or policy** · 直接目标接 PID，末端参考接 IK-PID 或全身 MPC。 / PID tracks direct targets. IK-PID or whole-body MPC tracks tool references.

**方法 / Method**

四种平台、12 项任务。第 4.2 节和附录 D.2 比较两种接口。直接预测机体与臂关节目标的实验归入联合策略，预测末端目标后交给逆运动学或全身 MPC 的实验归入显式分配。

Four platforms and 12 tasks. Section 4.2 and Appendix D.2 compare direct base and arm targets with tool targets realized through inverse kinematics or whole-body MPC. Each interface supports its respective branch.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 14 的 π₀.₅ 多任务微调策略在推滑块仿真中每组测试 30 次。直接机臂目标配 PID 为 43.3%，末端目标配 IK-PID 或 MPC 均为 100%。这组实验比较接口和控制链，未隔离语言贡献。真机另测末端策略。

Table 14 reports 30 simulated slider pushes per configuration with multitask π₀.₅. Direct base and joint targets with PID reached 43.3%. Tool targets with IK-PID or MPC each reached 100%. This compares control pipelines, leaving the language contribution untested. Hardware used a separate tool policy.

[末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-ambench)

<a id="p-bayesianrua26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · Bayesian-RUA：根据失败证据选择腕部核验或局部搜索 / Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents

Xiaojun Wu, Cehao Yang, Chengjin Xu, Jia Li, Jian Guo · arXiv · 14 Dec 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.22791>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=bayesianrua26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.22791v1#S4.T1>)

**训练信号 / Training signal**

第一阶段冻结智能体。可选第二阶段用带 KL 约束的优势加权回归适配模型。

Phase 1 freezes the agent. Optional Phase 2 adapts the model using KL-anchored advantage-weighted regression.

**方法 / Method**

视觉语言智能体调用感知和动作工具。贝叶斯控制器先用多视角图像校准深度，再根据执行反馈更新五种状态的概率。失败后可移动腕部核验或局部搜索抓点，回合内不重置环境。

A vision-language agent calls perception and motion tools. A Bayesian controller calibrates depth across views and updates a five-mode belief from execution feedback. After failure it can request wrist verification or search locally for a grasp without resetting the episode.

**实验证据 / Evidence** · 仿真 / Simulation

表 1 在 LIBERO-PRO 的 +6 cm 深度漂移条件下，每组 24 回合。Fast-RUA 27B-RL、加免训练控制层、再做后训练的任务成功率依次为 45.8%、70.8%、79.2%。

Table 1 reports 24 LIBERO-PRO episodes per condition with +6 cm depth drift. Task success was 45.8% for Fast-RUA 27B-RL, 70.8% with the training-free layer and 79.2% after additional training.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-bayesianrua26)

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

[非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-calm26)

<a id="p-clarim26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · CLARiM：依据空间关系核验和修正选物 / CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation

Wenhui Hu, Duoyao Xu, Xinhao Jiang, Chenyue Zhou, Zhijie Yan, Xiyu Wang, Zhiyuan Liu, Qiu Shen, Xiaoxiao Long, Zihao Zhang · arXiv · 2026-12-25 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.42007>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=clarim26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.42007v1#S4.T2>)

**训练信号 / Training signal**

此处收录语言或视觉模块在定位、约束或观测中的作用，未据此认定机臂联合策略接受动作示范监督。

This entry concerns grounding, constraints or observation. It does not establish action supervision for a joint base–arm policy.

**方法 / Method**

智能体解释并核验目标与参照物的关系。核验失败后利用局部场景图与失败记录修正候选，几何规划器重新选择观察视角。

An agent parses and verifies spatial relations. After a mismatch it revises candidates with a local scene graph and failure history. A geometric planner selects the next view.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

地面移动操作。表 II 中完整方法抓取成功 20/27，去掉反馈后 17/27。反馈用于抓前消歧，未单独检验接触故障恢复。

Ground mobile manipulation. Table II reports 20/27 successful grasps with feedback versus 17/27 without. Feedback resolves pre-grasp ambiguity. Recovery from contact faults was not isolated.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-clarim26)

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

<a id="p-contextrecovery26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · Context-Aware Failure Recovery：将计划违规与物理执行失败交给同一决策模型 / Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution

Gyuree Kang, David Hyunchul Shim · arXiv · 3 Dec 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.06597>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=contextrecovery26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.06597v1#S5.T2>)

**训练信号 / Training signal**

用标注的恢复策略、纠正动作和参数进行监督训练。未报告模仿连续机臂动作。

Recovery-strategy labels, corrective actions and parameter candidates supervise the model. Continuous base–arm imitation is not reported.

**方法 / Method**

VLM 规划任务，符号检查器验证前提，动作原语执行操作。独立恢复模型读取计划和失败上下文，选择修补、重规划或终止，再对候选动作参数排序。

A VLM plans, a symbolic critic validates preconditions and primitives execute actions. A separate model reads plan and failure context, selects repair, replanning or termination and ranks corrective parameters.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 II 的三项移动操作真机试验中，规划阶段纠错 59/60，执行阶段正确选择应对措施 28/30。分母是各阶段的恢复事件数。

Across three physical mobile manipulation tasks in Table II, the system corrected 59/60 planning failures and selected appropriate responses for 28/30 execution failures. The denominators count recovery events.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-contextrecovery26)

<a id="p-crackmobile26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · Cracking Mobile Manipulation：依据失败分析设计底盘与末端干预 / Cracking Mobile Manipulation: From Failure Diagnosis to Agentic Robot System

Zixuan Wang, Jia-Ning Li, Yinzhou Tang, Yanzhao Yu, Biao Wu, Meng Fang, Xin Li, Yiwu Zhong · arXiv · 14 Oct 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.19600>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=crackmobile26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2610.19600v1#S6.T1>)

**配套模块或策略 / Companion module or policy** · 底盘重定位和末端微调工具辅助固定的子任务 VLA。 / Base repositioning and end-effector adjustments support the fixed subtask VLA.

**训练信号 / Training signal**

RoboCasa365 原子任务及复合任务片段示范监督训练子任务 VLA。比较各智能体配置时保持策略固定。

RoboCasa365 atomic and segmented composite demonstrations supervise the subtask VLA. Agent configurations keep this policy fixed.

**方法 / Method**

作者离线归因规划、底盘定位和局部操作失败，据此设计在线工具。高层智能体可查视觉记忆、调整底盘使目标可达、微调末端，并调用固定子任务 VLA。

Offline attribution of planning, base-positioning and manipulation errors informs online tools. A planner queries visual memory, adjusts the base for reachability, refines end-effector positions and calls a fixed subtask VLA.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 1 在 RoboCasa365 留出种子上对比相同规划与重试预算。Harness VLA 成功率 18%，完整方法 49%。作者另报告真机 5/20 与 13/20。在线智能体不读取用于离线归因的仿真真值。

Table 1 compares matched planning and retry budgets on held-out RoboCasa365 seeds. Harness VLA achieved 18% and the proposed system 49%. Physical trials gave 5/20 and 13/20. Simulator states used for offline attribution were withheld from the online agent.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-crackmobile26)

<a id="p-vifailback26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · ViFailback：用图像标记和文本引导操作纠错 / Diagnose, Correct, and Learn from Manipulation Failures via Visual Symbols

Xianchao Zeng, Xinyu Zhou, Youcheng Li, Jiayou Shi, Tianle Li, Liangming Chen, Lei Ren, Yong-Lu Li · CVPR 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2512.02787v3>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=vifailback26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2512.02787v3#S4.T4>)

**配套模块或策略 / Companion module or policy** · 点位控制组使用点位控制器干预 π₀.₅，论文另测策略纠正。 / The point-control variant intervenes on π₀.₅ using a point controller. Policy correction is also evaluated.

**训练信号 / Training signal**

诊断器用问答数据做 LoRA 微调。π₀.₅ 每项任务有 20 条专家示范，符号跟随组另加标记运动数据。

The diagnostic model uses LoRA on question-answer data. π₀.₅ uses 20 demonstrations per task. The symbol-following variant adds labeled motions.

**方法 / Method**

ALOHA 双臂由 π₀.₅ 启动作业。每六个动作块，诊断模型查看过去五秒的视频，生成文本与视觉标记。纠错可由适配后的 π₀.₅ 或点位控制器执行。

On ALOHA, π₀.₅ starts execution. Every six action chunks a supervisor inspects five seconds of video and generates text and visual symbols. An adapted π₀.₅ or a point controller can execute the correction.

**实验证据 / Evidence** · 真机实验 / Hardware

表 4 的三项真机任务各测 21 次。加入视觉符号纠错后，符号训练策略从 52.4% 升至 73.0%。基础策略配点位纠错为 74.6%。统计的是整项任务成功率，两条路径的训练不同。

Table 4 tests three hardware tasks with 21 trials each. Symbol-guided correction raises task success for the symbol-trained policy from 52.4% to 73.0%. The base policy with point correction reaches 74.6%. Training differs between paths.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-vifailback26)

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

**训练信号 / Training signal**

智能体请求机载技能，未报告用机臂动作示范训练联合策略。

The agent requests onboard skills. Training a joint policy on action demonstrations is unreported.

**方法 / Method**

Skydive 通过面板请求导航、抓取、放置、推或拉。机载系统把点击帧的像素定位到世界坐标，接近时修正估计，枚举机臂构型并沿路径检查旋翼净空。每次请求从悬停开始，执行后回到悬停。抓放核验返回成功、失败或证据不足，掉落后的搜索与重抓由智能体决定。文中未报告调用 VLA。

Skydive requests navigation, picking, placing, pushing or pulling through a panel. Onboard software grounds a pixel from its original frame, refines the estimate on approach, enumerates base–arm poses and checks rotor clearance along the path. Requests run between hovers. Grasp and placement checks return yes, no or unclear. The agent can search or retry. No VLA call is reported.

**实验证据 / Evidence** · 仿真 / Simulation

全部为仿真。表 II 选取 AM-Bench 的 4 项任务，各测 10 次。原时限内计入智能体思考时间合计 1/40，扣除后 29/40。放宽到每次 15 分钟并计入思考时间后为 39/40。传感器、分割与计时条件影响比较。

Simulation only. Table II tests four AM-Bench tasks ten times each. At the original deadlines the totals were 1/40 including agent deliberation and 29/40 excluding it. With 15 minutes per trial including deliberation, the total was 39/40. Sensing, segmentation and timing differ between systems.

[整机可达的抓姿筛选 / Whole-body grasp feasibility](#m-active) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-dive2sky26)

<a id="p-dronevla26"></a>

### 2026 · DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation

Fawad Mehboob, MoniJesu Wonders James, Amir Atef Habel, Jeffrin Sam, Miguel Altamirano Cabrera, Dzmitry Tsetserukou · HRI Companion 2026, 1135–1139 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1145/3776734.3794572>)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2601.13809v1#S3.SS2>)

**配套模块或策略 / Companion module or policy** · A* 规划与视觉伺服。夹爪 VLA 尚未接入实飞闭环。 / A* planning and visual servoing. The gripper VLA was tested separately from physical flight.

**方法 / Method**

机载 RGB 图像和目标指令输入轻量策略，由它预测机腹单自由度夹爪的开或闭。空间定位、接近航迹及面向人的运动另由感知与规划控制模块处理。

A lightweight policy reads an onboard RGB frame and target instruction and predicts an open or close command for a belly-mounted one-DoF gripper. Separate perception, planning and control modules handle positioning and approach.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

Unity 中的 10 次测试均预测对夹爪开闭。真实飞行评估了定位与导航；作者明确夹爪 VLA 未接入实机飞控闭环，此处没有实飞抓取或人机递交成功率。

The binary command was correct in ten Unity checks. Physical trials assessed localization and navigation. The authors state that the gripper VLA was outside the real flight loop, so no closed-loop physical grasp or handover rate was measured.

[夹爪开闭预测 / Gripper opening and closing](#m-vla-gripper) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-dronevla26)

<a id="p-failsafe26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · FailSafe：视觉语言模型定期接管并修正 VLA 动作 / FailSafe: Reasoning and Recovery from Failures in Vision-Language-Action Models

Zijun Lin, Jiafei Duan, Haoquan Fang, Dieter Fox, Ranjay Krishna, Cheston Tan, Bihan Wen · IEEE/RSJ IROS 2026 · arXiv v4 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2510.01642v4>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=failsafe26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2510.01642v4#S4.T2>)

**配套模块或策略 / Companion module or policy** · 基础 VLA 正常执行，每十步进行检查，必要时切换至纠正动作。 / The base VLA executes by default. Every ten steps a check may trigger corrective actions.

**训练信号 / Training signal**

基座 VLA 每项任务以 1,000 条成功轨迹微调。辅助 VLM 用经仿真验证的失败与纠正动作对做指令微调。

Base VLAs are fine-tuned with 1,000 successful trajectories per task. The assistant uses instruction tuning on verified failure and correction pairs.

**方法 / Method**

每 10 步检查一次当前图像和指令。监控模型识别潜在运动偏差，必要时给出七维纠正增量，然后将控制交还原 VLA。

Every ten steps the monitor checks an image and task instruction. It diagnoses impending motion errors, emits a seven-dimensional corrective delta if needed and returns control to the original VLA.

**实验证据 / Evidence** · 仿真 / Simulation

表 II 中 OpenVLA 在 ManiSkill 三项任务上的平均成功率由 14.7% 升至 37.3%。第 V 节将纠正范围限定在运动层面，选错物体仍是局限。

In Table II, OpenVLA mean success across three ManiSkill tasks rises from 14.7% to 37.3%. Section V limits recovery to motion errors. Wrong-object mistakes remain unresolved.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-failsafe26)

<a id="p-fitmac26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · FIT-MAC：区分选错物体和动作失误 / FIT-MAC: A Closed-Loop Multi-Agent Framework for Robust Vision-Language-Action Models

Jiatong Li, Jisheng Dang, Qiangqiang Ma, Bimei Wang, Jingwen Zhao, Wenjun Ma, Juncheng Li, Hong Peng, Bin Hu · arXiv · 20 Oct 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.28109>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=fitmac26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2610.28109v1#S4.T3>)

**配套模块或策略 / Companion module or policy** · 任务状态检查与受限抓放控制器辅助 VLA。 / Task checks and a bounded pick-and-place controller support the VLA.

**训练信号 / Training signal**

冻结已有 VLA，在推理时增加核验与定向干预。

Existing VLA weights stay frozen. Verification and intervention run at inference time.

**方法 / Method**

规划、定位、核验和纠错四个模块共享目标状态。选错实例时重新定位并更新提示，执行偏差触发有界抓放控制器。正常阶段由冻结的 VLA 生成动作。

Planning, grounding, verification and correction share an execution state. Target errors trigger rebinding and a revised prompt, while local execution failures activate bounded pick or place controllers. A frozen VLA supplies nominal actions.

**实验证据 / Evidence** · 仿真 / Simulation

表 3 在 LIBERO-PRO 上对 OpenVLA 做消融。完整系统平均任务成功率 78.7%，去掉目标纠正为 73.5%，去掉执行纠正为 54.7%。这是全回合成绩。

Table 3 on LIBERO-PRO reports average episode success of 78.7% with OpenVLA and FIT-MAC, 73.5% without target correction and 54.7% without execution correction.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-fitmac26)

<a id="p-flare26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · FLARE：区分原地重试与环境复位 / FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation

Ganlong Zhao, Zijia Tang, Xingping Chen, Zhanghui Kuang, Ye Tian, Guanbin Li · IEEE/CVF CVPR · 2026 · 会议 / Conference · [原文 / Primary source](<https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_FLARE_A_Failure-Aware_Framework_for_Autonomous_Correction_and_Recovery_in_CVPR_2026_paper.pdf>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=flare26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2608.26645v1#S4.T2>)

**配套模块或策略 / Companion module or policy** · 任务策略与复位策略按监控结果切换。 / A monitor switches between a task policy and a reset policy.

**训练信号 / Training signal**

用增强示范在共享 VLA 上分别训练任务和复位 LoRA 适配器。监督模仿指执行策略。

Augmented demonstrations train separate task and reset LoRA adapters on a shared VLA. Imitation applies to the execution policies.

**方法 / Method**

多模态大模型离线分析失败视频，构造可重试的任务示范与环境复位技能。在线监控器判断主策略能否继续，必要时切换到复位策略。

Offline multimodal analysis of failed trajectories informs retry data and reset skills. A multimodal monitor arbitrates between the main VLA and reset policies during execution.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 2 真机任务各 40 次。相对 π₀.₅，堆叠三块积木从 62.5% 提高到 75%，插入 U 形块从 45% 提高到 55%。两项均为任务成功率。

Table 2 evaluates 40 physical trials per task. Compared with π₀.₅, task success rose from 62.5% to 75% on stacking three blocks and from 45% to 55% on U-shaped block insertion.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flare26)

<a id="p-flybycode"></a>

### 2026 · Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback

Jaewoo Lee et al. · arXiv:2610.12549 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.12549>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=flybycode)

**训练信号 / Training signal**

利用仿真执行历史修订程序，无联合动作模仿训练证据。

The program is revised using simulated execution history. Joint action imitation is unreported.

**方法 / Method**

语言模型生成任务程序，并在仿真中另写观察或探查程序，补充执行证据后修改任务程序。

A coding agent generates a task program and separate simulated viewing or probing programs, then revises the task program from the additional evidence.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

六项仿真任务有成组反馈对照，经修订的程序还在实机演示了多阶段操作。

Paired feedback comparisons span six simulated tasks. Revised programs also execute multistage interactions on hardware.

[跨阶段任务程序修订 / Revising multistage task programs](#m-task-program) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flybycode)

<a id="p-wholebodyvla2026"></a>

### 2026 · 从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation

Rui Jin, Weixiang Guo, Haotian Jin, Xinhang Xu, Ruiyang Liu, Haoran Zhao, Yi Wang, Weiqi Gai, Kun Cao, Lihua Xie · arXiv · 2026-09-30 · v2 12-28 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.39670v2>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=wholebodyvla2026)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2609.39670v2#S5.SS1>)

**证据与相关资源 / Evidence and resources**

- [按进度衔接动作与同步夹爪 / Progress alignment and gripper synchronization](<https://arxiv.org/html/2609.39670v2#S4.SS3>)

**策略与训练信号 / Policy and training signal** · 局部 π₀.₅ 策略 · 合成示范监督微调 / Local π₀.₅ policy · SFT on synthetic demonstrations

**动作接口 / Action interface** · 每步 8 维，机体三维位移和偏航增量、三个臂关节目标、夹爪闭合得分 / 8D per step, with 3D base translation and yaw offsets, three joint targets and a gripper closure score

**配套模块或策略 / Companion module or policy** · 场景导航与状态机负责交接，实测进度用于动作段衔接。 / Scene navigation, state-machine handoff and progress-based action chunk alignment.

**方法 / Method**

第 V 节算法 1 中，LLM 利用预建场景图与固定技能库编排 Navigate、ExecuteVLA、Recover。有限状态机核验交接条件后调用局部 π₀.₅。模型读取机身与腕部图像、本体状态和子指令，MPAE 按实测进度衔接动作段。

In Algorithm 1 (§V), an LLM uses a prebuilt scene graph and fixed skills to compose Navigate, ExecuteVLA and Recover. A state machine checks the handoff and invokes local π₀.₅ with body and wrist images, proprioception and a subinstruction. MPAE aligns chunks to measured progress.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

v2 表 V 的多房间仿真中，分层系统为 48/50，整任务 VLA 为 13/50。两组都用 MPAE，差异还涉及定位、导航和交接。第 VIII-B 节真机跨房间浇水为 2/5，未设实机对照。

In v2 Table V, the hierarchy completed 48/50 multi-room simulations versus 13/50 for a whole-task VLA. Both used MPAE. Grounding, navigation and handoffs also differed. Physical cross-room watering succeeded in 2/5 trials without a hardware baseline (§VIII-B).

[从飞行接近切换到操作 / Handoff from flight to manipulation](#m-scene-graph) · [飞行与操作技能编排 / Sequencing flight and manipulation](#m-skill-call) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-wholebodyvla2026)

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

[非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-deshmukh-2026)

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

**训练信号 / Training signal**

此处收录语言或视觉模块在定位、约束或观测中的作用，未据此认定机臂联合策略接受动作示范监督。

This entry concerns grounding, constraints or observation. It does not establish action supervision for a joint base–arm policy.

**方法 / Method**

首帧调用一次 VLM 提取目标与功能类型，后续保留功能词查询。规划器选择能验证遮挡假设的视角，再筛选抓姿。

A single initial VLM call identifies the object and affordance. An affordance term guides later predictions. A planner chooses views that verify occluded regions before grasp selection.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真和地面 FR3。表 III 的完整方法在 20 次杯子试验中有 13 次抓住杯柄，评测的是抓前观察与功能部位抓取。

Simulation and a ground-based FR3. The full method grasped the handle in 13/20 mug trials in Table III. These trials test pre-grasp observation and functional grasping.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-atap26)

<a id="p-leaf26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · LEAF：区分当场修复和重置后重试的评测基准 / LEAF: Do Agent-as-Policy Robots Notice and Fix Their Own Failures?

Yuxiang Xie, Chenyu Zhang, Ho-Jui Fang, Enqiao Lu, Yu-Chiao Huang, Xuanting Ding, Jiaxin Fang, Junqi Jing, Pingyue Sheng, Weikang Wan, Yuxiang Gao, Mengdi Xu · arXiv · 26 Nov 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2611.36670>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=leaf26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2611.36670v1#A2.SS3>)

**训练信号 / Training signal**

基准不规定统一训练方法。LEAF-Lite 只改提示，独立 VLA 和世界动作模型是另行测试的对照。

The benchmark prescribes no shared training recipe. LEAF-Lite changes prompts only. Standalone VLAs and world action models are separate comparisons.

**方法 / Method**

40 个带隐藏障碍的操作任务分别记录无错完成、首次尝试内修复、跨尝试恢复和最终失败。可重置任务另设无记忆重试，对照保留历史的作用。智能体与独立动作策略分别受测。

Across 40 manipulation tasks with hidden traps, the benchmark separates clean success, in-attempt repair, cross-attempt recovery and failure. Memory-free retries on resettable tasks isolate the value of history. Agents and standalone action policies are tested separately.

**实验证据 / Evidence** · 仿真 / Simulation

附录表 S4 在 34 个可重置任务中选取 Opus 5.5 首次失败的 57 个实例。再给两次尝试，保留完整历史恢复 36/57，仅保留图像恢复 22/57，无记忆恢复 14/57。场景会重置。

Appendix Table S4 covers 57 initial Opus 5.5 failures on 34 resettable tasks. With up to two further attempts after scene resets, full history recovered 36/57, images only 22/57 and memory-free retries 14/57.

[操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-leaf26)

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

<a id="p-plami"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · PLAMI：长程操作中的高效机器人智能体 / PLAMI: Efficient Robot Agents for Long-Horizon Manipulation

Sara Pieri, Paul Pacaud, Josef Sivic, Shizhe Chen, Cordelia Schmid · arXiv · v1 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.19034v1>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=plami)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.19034v1#A2.T12>)

**证据与相关资源 / Evidence and resources**

- [策略调用与检查 / Policy invocation and monitoring](<https://arxiv.org/html/2612.19034v1#S3.SS2>)
- [真机控制与人工批准 / Hardware control and operator approval](<https://arxiv.org/html/2612.19034v1#A4.SS4>)

**配套模块或策略 / Companion module or policy** · 冻结 VLA 与感知、运动规划和直接控制工具配合。 / Frozen VLA with perception, motion planning and direct control tools.

**训练信号 / Training signal**

真机 π₀.₅ 在四项任务各 50 条遥操作示范上监督微调，部署时冻结。模仿学习标签适用于该动作策略。

The hardware π₀.₅ policy is fine-tuned on 50 teleoperated demonstrations per task across four tasks and frozen at deployment. The imitation label applies to this policy.

**方法 / Method**

智能体通过 run_policy 下发子指令，借助 check_policy 查看关键帧和夹爪事件。它能重新调用冻结的 VLA，也能改用感知与直接控制工具。

The agent issues subinstructions with run_policy and inspects keyframes and gripper events with check_policy. It can invoke the frozen VLA again or use perception and direct control tools.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 12 中，RoboCasa365 任务成功次数为单用 VLA 62/150、智能体只用其他工具 102/150、组合使用 120/150。未见组合子集后两者为 42/50 与 40/50。真机 UR5 另有人工批准直接控制的步骤。

RoboCasa365 Table 12 reports 62/150 successes with VLA alone, 102/150 with agent tools alone and 120/150 together. The latter two achieve 42/50 and 40/50 on unseen composites. Direct control on the physical UR5 requires operator approval.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-plami)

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

<a id="p-reflex26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · ReFlex：多模态风险报警后按当前位姿调整示范轨迹 / ReFlex: Real-Time Failure Monitoring and Pose-Adaptive Recovery Across Tasks

Tuyun Shang, Lei Zhang, Zeyu Zhang, Bo Yue, Yan Ding, Wei Zhai, Yang Cao, Zheng-Jun Zha · arXiv · 26 Dec 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.42731>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=reflex26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.42731v1#S3.T1>)

**配套模块或策略 / Companion module or policy** · 风险阈值触发 RGB-D 位姿校正与示范轨迹回放。 / A risk threshold triggers RGB-D pose correction and demonstration replay.

**训练信号 / Training signal**

在源任务自然失败上监督训练风险监控器。新任务只用离线示范校准阈值，执行策略保持冻结。

Natural failures on source tasks supervise the risk monitor. Offline target demonstrations calibrate the threshold. The execution policy stays frozen.

**方法 / Method**

监控器结合多视角视频、本体状态、任务指令和候选动作估计失败风险。超过阈值后暂停冻结的 π₀.₅，控制器根据 RGB-D 平移示范轨迹并一次执行至结束。报警输出是风险分数。

A monitor estimates risk from multiview video, proprioception, instructions and proposed actions. At threshold crossing, a controller takes over from frozen π₀.₅, translates demonstration segments using RGB-D and runs them once to completion. The monitor outputs a score.

**实验证据 / Evidence** · 仿真 / Simulation

表 I 在 LIBERO-Object 的 560 回合、800 步预算下，π₀.₅、报警后重试、ReFlex 的任务成功率为 66.6%、68.3%、83.8%。LIBERO-PRO 空间交换在 230 步截断下从 51.2% 降至 50.3%。

Table I reports 66.6% task success for π₀.₅, 68.3% for retry after alarm and 83.8% for ReFlex over 560 LIBERO-Object episodes at 800 steps. On LIBERO-PRO Spatial Swaps truncated to 230 steps, success fell from 51.2% to 50.3%.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-reflex26)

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

[非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rlest26)

<a id="p-rescue26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · RESCUE：用仿真分支检验报警后干预是否值得 / RESCUE: Is This Alarm Worth Acting On? Counterfactual Evaluation of VLA Runtime Monitors

David Ahmedt-Aristizabal, Abdelwahed Khamis, Mohammad Ali Armin, Lars Petersson · arXiv · 9 Oct 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.13516>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=rescue26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2610.13516v1#S4.SS2>)

**训练信号 / Training signal**

评测既有 VLA 和监控器，比较固定恢复脚本与原策略，未训练新的恢复智能体。

Existing VLAs and monitors are evaluated with a fixed recovery script and continued execution. No new recovery agent is trained.

**方法 / Method**

评测框架恢复仿真器和策略快照，用相同剩余步数比较继续执行与先运行固定恢复脚本再交回策略。另用成本模型分析停机重置。分支试验在评测时进行。

This evaluation framework restores simulator and policy snapshots to compare continuation against scripted recovery followed by policy resumption under the same remaining budget. A separate cost model assesses stopping and resetting. Branches run during evaluation.

**实验证据 / Evidence** · 仿真 / Simulation

第 IV-B 节在 OpenVLA-OFT 与 LIBERO-Plus 的 66 条失败轨迹上设可恢复阈值为 0.5。只允许继续时有 14 条存在合格检查点，允许继续或脚本干预时为 34 条。这是检查点覆盖量，不能解读成在线恢复率。

Section IV-B uses a 0.5 recoverability threshold for 66 OpenVLA-OFT failures on LIBERO-Plus. A qualifying checkpoint existed for 14 trajectories under continuation and 34 under the union of continuation and scripted recovery. These counts measure checkpoint coverage, not online recovery.

[操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rescue26)

<a id="p-saver26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · SAVER：识别轨迹、旋转或夹爪偏差 / SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery

Boxiang Wang, Huizhi Chen, Zhiquan Wang, Zhaolin Yuan, Chao Yao · arXiv · 10 Dec 2026 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.16278>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=saver26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2612.16278v1#S4.T3>)

**配套模块或策略 / Companion module or policy** · 约束规划器按诊断结果局部修复，再交回 VLA。 / A constrained planner repairs the affected motion and hands back to the VLA.

**训练信号 / Training signal**

从成功轨迹合成不一致样本训练诊断器，原 VLA 不重训。

Synthetic inconsistencies from successful trials train the detector. The original VLA is not retrained.

**方法 / Method**

独立监测器根据成功轨迹学习跨模态一致性，区分轨迹、旋转和夹爪异常。约束规划器针对异常因素局部修复，条件满足后交还 VLA。此处作为无需语言智能体在线诊断的对照。

A separate monitor learns cross-modal consistency from successful trajectories to attribute path, rotation and gripper anomalies. Constrained planning repairs affected factors before returning to the VLA. The diagnostic layer operates without a language agent.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 3 的受控异常注入中，因素归因准确率为 84.13%。表 1 的 LIBERO-10 平均任务成功率由 π₀ 的 85.46% 提高到 92.24%。另有 PiPER 实机试验。

Table 3 reports 84.13% factor attribution accuracy under controlled injections. Mean LIBERO-10 task success rose from 85.46% for π₀ to 92.24% in Table 1. The authors also tested a physical PiPER arm.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-saver26)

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

[非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-swooper26)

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

<a id="p-vlas-as-tools"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · VLAs-as-Tools：将视觉语言动作模型作为长程操作工具 / Towards Long-horizon Embodied Agents with Tool-Aligned Vision-Language-Action Models

Zixing Lei, Changxing Liu, Yichen Xiong, Minhao Xiong, Yuanzhuo Ding, Zhipeng Zhang, Weixin Li, Siheng Chen · arXiv · v2 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2605.13119v2>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=vlas-as-tools)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2605.13119v2#S4.SS2.SSS3>)

**证据与相关资源 / Evidence and resources**

- [配套模块与策略 / Companion module or policy](<https://arxiv.org/html/2605.13119v2#A1>)

**配套模块或策略 / Companion module or policy** · 进度阈值、连续样本和停滞检测决定继续、切换或重规划。 / Progress thresholds, consecutive samples and stagnation checks govern continuation, switching or replanning.

**训练信号 / Training signal**

监督适配组合行为克隆与进度回归，另测按单次工具调用成功与否奖励的 GRPO。

Supervised adaptation combines behavior cloning with progress regression. A separate GRPO variant rewards successful invocations.

**方法 / Method**

高层 VLM 根据任务与历史选择专用 VLA 工具并发送子指令。策略执行局部动作并返回进度，智能体据此继续编排。

A VLM selects a specialized VLA tool using the task and history. It sends a subinstruction and receives progress feedback to sequence the next call.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真与 Franka 真机均有对照。三项真机任务在匹配数据量与训练预算下，平均成功率从 16.7% 提高到 58.3%。该指标衡量任务完成。

Simulation and Franka tests include matched baselines. Under matched data and training budgets, mean success on three physical tasks rose from 16.7% to 58.3%. This measures task completion.

[VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-vlas-as-tools)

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

**训练信号 / Training signal**

果实分割属于感知训练。根据几何关系规划双臂，未报告机臂动作模仿。

Fruit segmentation is a perception task. Dual-arm motion follows geometry. Imitation of base and arm commands is unreported.

**方法 / Method**

分割和深度点云给出果实位姿，以固定偏移估计果梗位置。规划器安排一臂固定果梗，另一臂旋转果实。

Segmentation and depth give a fruit pose. A fixed offset locates the peduncle. One arm stabilizes it as the other twists the fruit.

**实验证据 / Evidence** · 真机实验 / Hardware

第 4.3 节果园试验固定机体，检测后不再更新果实位姿。第 4.4 节整机由人驾驶接近并悬停，操作人造果实。

The aircraft stayed fixed in orchard tests (§4.3), with no fruit pose updates after detection. A pilot flew and hovered for the integrated test on an artificial avocado (§4.4).

[目标定位与候选抓姿 / Target grounding and grasp proposals](#m-site) · [非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-avocado)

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

<a id="p-vlacorrector26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · VLA-Corrector：按阶段选择恢复提示，纠正冻结策略 / VLA-Corrector: Stage-Aware Observable State Understanding for Prompt-Based Closed-Loop Recovery of Vision-Language-Action Policies

Chang Song, Bin Qian, Yan Feng, Zhijie Song · arXiv · v1 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.06508v1>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=vlacorrector26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2609.06508v1#Sx6.F5>)

**配套模块或策略 / Companion module or policy** · 阈值、时序确认和阶段提示共同引导冻结的 π₀.₅。 / Thresholds, temporal confirmation and stage-specific prompts guide frozen π₀.₅.

**训练信号 / Training signal**

监督训练的是风险与阶段验证器，执行策略冻结。恢复提示可以按阶段选择，无须开放式推理。

Risk and stage labels train a verifier. The action policy stays frozen. A stage selects a prompt without open-ended reasoning.

**方法 / Method**

验证器根据视觉、本体和动作历史预测风险与任务阶段，经阈值和时序确认后追加阶段提示。原 π₀.₅ 执行纠正动作，随后恢复原始指令。

A verifier estimates risk and task stage from visual, proprioceptive and action histories. Thresholding and temporal checks trigger a stage prompt for π₀.₅. The original instruction is then restored.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

图 5 的三项真机任务各 40 次，执行中人为改变目标位置。冻结基线与所提方法的平均执行成功率分别为 82.5% 和 88.3%。

Figure 5 covers three physical tasks with 40 trials each and a target moved during execution. Mean execution success was 82.5% for the frozen baseline and 88.3% with correction.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [VLA + 监控与接管 / VLA + monitoring and takeover](#m-policy-monitor) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-vlacorrector26)

<a id="p-volo26"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2026 · VoLoAgent：持续监测并中断长程操作工具 / VoLo: A Physical Orchestrator for Open-Vocabulary Long-Horizon Manipulation

Siyi Chen, Hugo Hadfield, Alex Zook, Mikaela Angelina Uy, Chan Hee Song, Erwin Coumans, Xuning Yang, Faisal Ladhak, Qing Qu, Stan Birchfield, Jonathan Tremblay, Valts Blukis · arXiv · v1 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.07723v1>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=volo26)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2606.07723v1#S5.T3>)

**证据与相关资源 / Evidence and resources**

- [作者代码 / Author code](<https://github.com/NVlabs/VoLoAgent>)

**配套模块或策略 / Companion module or policy** · 完整系统按需切换 VLA 与抓取、放置原语。移除 VLA 的消融另列。 / The full agent switches between a VLA and grasp or place primitives. The no-VLA ablation is indexed separately.

**训练信号 / Training signal**

本条考察推理期工具编排。调用已有动作策略不能证明编排器由动作示范训练。

This entry concerns runtime orchestration. Invoking an existing policy does not establish action imitation by the orchestrator.

**方法 / Method**

VLM 在动作执行期间继续监视场景。它能中断 VLA、改写指令或调用抓放原语。论文还测试了移除 VLA 的工具组合。

A VLM monitors the scene during execution. It can interrupt a VLA, revise instructions or invoke grasp and place primitives. An ablation removes the VLA.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 3 的真机 Franka FR3 共 14 项任务，每配置每任务 3 次。π₀.₅ 单用为 14.3%，智能体不用 VLA 为 45.2%，智能体只用 VLA 为 40.5%，完整系统为 42.9%。后三者置信区间高度重叠。

Table 3 covers 14 Franka FR3 tasks with three trials per task and configuration. Standalone π₀.₅ reached 14.3%, agent without VLA 45.2%, agent with VLA only 40.5% and the full agent 42.9%. Confidence intervals for the agent variants overlap substantially.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [Agent + VLA 分层调用 / Agent + VLA](#m-agent-stack) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-volo26)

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

[非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-partialgrasp26)

<a id="p-pifly"></a>

### 2026 · 让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation

Tucker et al. · arXiv · Mar · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2603.25038>)

**证据与相关资源 / Evidence and resources**

- [配套模块与策略 / Companion module or policy](<https://arxiv.org/html/2603.25038v1#S3.SS4>)

**策略与训练信号 / Policy and training signal** · π₀ 策略 · 遥操作与合成数据监督微调 / π₀ policy · SFT on teleoperated and synthetic data

**动作接口 / Action interface** · 机体相对运动与机腹夹爪指令 / Relative vehicle motion and underbody gripper command

**配套模块或策略 / Companion module or policy** · 低层飞控配合载荷约束引导的动作采样。 / Low-level flight control and payload-guided action sampling.

**方法 / Method**

以地面操作预训练的 π₀ 为起点，加入数字场景的导航训练和载荷约束引导的流匹配动作采样。

A ground-pretrained π₀ policy adds navigation training on reconstructed scenes and payload-guided flow sampling for aerial interaction.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

实飞使用机腹夹持装置，体现的是飞行器带夹爪的迁移；装置没有独立的多关节手臂。

Physical tests use a body-mounted gripper. The transfer concerns a flying gripper without an independently articulated arm.

[语言引导航迹与停止 / Language-guided flight and stopping](#m-vla-flight) · [抓后飞行高度修正 / Payload-aware altitude guidance](#m-payload-flight) · [End-to-end VLA 直接输出 / End-to-end VLA](#m-vla-direct) · [VLA + Base 混合系统 / VLA + Base](#m-vla-base) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pifly)

<a id="p-aha25"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2025 · AHA：利用合成失败轨迹训练视觉语言诊断模型 / AHA: A Vision-Language-Model for Detecting and Reasoning Over Failures in Robotic Manipulation

Jiafei Duan, Wilbert Pumacay, Nishanth Kumar, Yi Ru Wang, Shulin Tian, Wentao Yuan, Ranjay Krishna, Dieter Fox, Ajay Mandlekar, Yijie Guo · ICLR 2025 · 会议 / Conference · [原文 / Primary source](<https://aha-vlm.github.io/>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=aha25)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2410.00371v1#S5.SS3>)

**训练信号 / Training signal**

对诊断问答做指令微调。动作示范用于生成失败样本，监督目标是解释与判断。

Instruction tuning targets failure judgments and explanations. Demonstrations seed synthetic examples.

**方法 / Method**

FailGen 对成功示范施加扰动以构造失败问答。AHA 检查子任务是否完成并给出文字解释，下游规划器可以利用解释修订程序。

FailGen perturbs successful demonstrations to generate failure questions and answers. AHA verifies subtasks and explains failures in text. A downstream planner can use this feedback to revise programs.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

第 5 节含仿真与 UR5 真实失败记录。第 5.3 节在 PRoC3S 中核验模拟计划并触发修订。诊断准确率不能换算为真机恢复率。

Section 5 covers simulations and recorded UR5 failures. Section 5.3 checks simulated plans in PRoC3S and prompts revisions. Diagnostic accuracy does not estimate real-robot recovery.

[操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aha25)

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

[从示范预测末端运动 / Tool motion from demonstrations](#m-imitation) · [末端运动的机臂分配 / Allocating tool motion to base and arm](#m-wholebody-map) · [非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flyinghand)

<a id="p-rekep"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2025 · ReKep：从语言生成关键点与路径约束 / ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation

Wenlong Huang, Chen Wang, Yunzhu Li, Ruohan Zhang, Li Fei-Fei · CoRL 2024 · PMLR 270 (2025) · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v270/huang25g.html>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=rekep)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2409.01652v1#S3.SS3>)

**训练信号 / Training signal**

此处收录语言或视觉模块在定位、约束或观测中的作用，未据此认定机臂联合策略接受动作示范监督。

This entry concerns grounding, constraints or observation. It does not establish action supervision for a joint base–arm policy.

**方法 / Method**

视觉模型提议关键点，VLM 从指令与标记图生成分阶段目标和路径约束。求解器持续根据关键点位置重算末端动作，约束失效时可回到前一阶段。

A VLM takes visual keypoints and an instruction to generate subgoal and path constraints. Tracking and optimization update end-effector motions. The controller can backtrack when a constraint fails.

**实验证据 / Evidence** · 真机实验 / Hardware

地面移动单臂与固定双臂。表 2 的预设外扰试验中，自动生成约束完成 8/30，人工约束完成 14/30。计数是整项任务完成次数。

Mobile single arm and fixed dual arms on the ground. In Table 2 under prescribed disturbances, generated constraints completed 8/30 tasks and hand-written constraints 14/30. These are whole-task outcomes.

[任务部位与路径约束 / Part and path constraints](#m-task-constraints) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rekep)

<a id="p-apvlm"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2025 · AP-VLM：通过视角选择获取问答证据 / Scene Exploration by Vision-Language Models

Venkatesh Sripada, Samuel Carter, Frank Guerin, Amir Ghalamzan · arXiv · v2 2025-06-09 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2409.17641v2>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=apvlm)

[查看正文证据 / Full-text evidence](<https://arxiv.org/html/2409.17641v2#S3.SS1>)

**训练信号 / Training signal**

此处收录语言或视觉模块在定位、约束或观测中的作用，未据此认定机臂联合策略接受动作示范监督。

This entry concerns grounding, constraints or observation. It does not establish action supervision for a joint base–arm policy.

**方法 / Method**

VLM 根据问题与图像判断证据是否充分，在虚拟三维网格上选择相机位置与朝向。机械臂带动相机移动。

The VLM judges whether the current image answers a question and selects a camera position and orientation on a virtual grid. A robot arm moves the camera.

**实验证据 / Evidence** · 真机实验 / Hardware

在 UR5 和 Franka Panda 上验证主动视觉问答。未评测抓取或掉落恢复。

Active visual question answering on UR5 and Franka Panda. Grasping and drop recovery were outside the evaluation.

[视角选择与主动补看 / Choosing the next view](#m-next-view) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-apvlm)

<a id="p-doremi24"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2024 · DoReMi：持续监测计划约束并在执行偏离时重规划 / DoReMi: Grounding Language Model by Detecting and Recovering from Plan-Execution Misalignment

Yanjiang Guo, Yen-Jen Wang, Lihan Zha, Jianyu Chen · IEEE/RSJ IROS 2024 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2307.00329v4>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=doremi24)

[查看正文证据 / Full-text evidence](<https://arxiv.org/pdf/2307.00329v4#page=5>)

**训练信号 / Training signal**

表 I 的机械臂使用预训练抓放原语和零样本 BLIP-2 监测。DoReMi-FT 微调的是另一组实验里的视觉检测器。

Table I uses pretrained pick and place primitives and zero-shot BLIP-2 monitoring. DoReMi-FT adapts the detector in a separate experiment.

**方法 / Method**

语言模型为当前技能生成需要持续满足的约束。视觉语言模型监测是否违约，发现偏差时可中断技能并把反馈送回规划器。

An LLM plans a skill and specifies conditions that should remain true. A VLM checks them during execution. Violations can interrupt the skill and trigger replanning.

**实验证据 / Evidence** · 仿真 / Simulation

表 I 的机械臂仿真中，按序堆叠同时施加 2 cm 放置噪声上限与每秒 0.1 的掉落概率，任务成功率为 92%，Inner Monologue 为 79%。结果包含未发生掉落的回合。

In Table I, simulated ordered stacking with up to 2 cm placement noise and 0.1 drop probability per second succeeds in 92% of trials versus 79% for Inner Monologue. Trials without a drop are included.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-doremi24)

<a id="p-reflect23"></a>

### 🟠 新增 / Added · 地面对照 / Ground comparison · 2023 · REFLECT：从多传感器执行历史解释失败并修订计划 / REFLECT: Summarizing Robot Experiences for Failure Explanation and Correction

Zeyi Liu, Arpit Bahety, Shuran Song · CoRL 2023 · PMLR 229 · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v229/liu23g.html>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=reflect23)

[查看正文证据 / Full-text evidence](<https://proceedings.mlr.press/v229/liu23g/liu23g.pdf#page=6>)

**训练信号 / Training signal**

提示驱动的推理和规划，未报告模仿训练联合动作策略。

Prompted reasoning and planning. No joint-action imitation training is reported.

**方法 / Method**

把视觉、声音与动作历史转为分层事件摘要。语言模型定位失败步骤并解释原因，再从失败后的状态生成可执行的修复计划。RoboFail 是该文构建的数据集。

Hierarchical summaries encode vision, sound and action history. An LLM locates the failed step, explains it and plans corrective actions from the resulting state. RoboFail is the accompanying dataset.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

表 1 中执行失败后的仿真任务完成率为 79.1%，去掉解释后为 41.9%。表 2 的真机记录用于核验定位与解释，未给出对应的实机恢复率。

Table 1 reports 79.1% simulated task completion after execution failures versus 41.9% without explanations. Table 2 measures localization and explanation on real recordings, with no corresponding hardware recovery rate.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [VLM／Agent + 规划与技能 / VLM or agent + planning and skills](#m-vlm-skills) · [操作失败诊断与评测 / Failure diagnosis and evaluation](#m-failure-diagnosis) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-reflect23)

<a id="p-fault21"></a>

### 🟠 新增 / Added · 2021 · 空中取放的故障检测与分阶段恢复 / Improving the Reliability of Pick-and-Place With Aerial Vehicles Through Fault-Tolerant Software and a Custom Magnetic End-Effector

Gowtham Garimella, Matthew Sheckells, Soowon Kim, Gabriel Baraban, Marin Kobilarov · IEEE Robotics and Automation Letters 6(4), 7501–7508 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2021.3093864>)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles?case=fault21)

**证据与相关资源 / Evidence and resources**

- [作者早期技术稿图 8 · 跟踪丢失后退回重试。此处只对照恢复流程。 / Earlier technical report, Fig. 8 · Backtracking and retry after tracking loss. Cited for the recovery logic only.](<https://asco.lcsr.jhu.edu/wp-content/uploads/2018/10/framework-reliable-aerial-1.pdf#page=6>)

**训练信号 / Training signal**

接触信号和预设回退规则，无动作模仿训练证据。

Contact sensing and programmed fallbacks. Action imitation is unreported.

**方法 / Method**

系统根据接触力及传感器偏置估计判断操作完成或失败，按所在阶段触发预设的恢复动作。

The system uses contact-force and sensor-bias estimates to assess completion or failure. A detected fault triggers a predefined fallback for the current phase.

**实验证据 / Evidence** · 真机实验 / Hardware

包裹分拣与传感器放置提供了不依赖语言的恢复对照。证据限于系统可识别的故障。

Package sorting and sensor placement illustrate recovery without language for faults the system can recognize.

[失败核验与恢复决策 / Failure checks and recovery](#m-failure-recovery) · [非语言策略与控制 / Policies and control without language](#m-visual-policy) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-fault21)

[返回方法目录 / Back to families](#families) · [仓库首页 / Repository home](../)
