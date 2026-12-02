# 五个独立候选科学问题 / Five alternative research questions

每个方向限定单一机制、单个平台及少量典型操作；五选一，不是五项研究内容。均为待验证问题，不是已确认文献空白。 / Each is a standalone alternative centered on one mechanism, one platform and a small task set; choose one, not all five. Hypotheses are not confirmed literature gaps.

## 1. 接近—对准时何时切换视觉证据？ / When should visual evidence switch during approach and alignment?

**候选题目 / Working title:** 飞行机械臂接近—对准过程中的跨尺度视觉证据选择机制研究

Cross-scale visual evidence selection during aerial approach and alignment

**假设 / Hypothesis:** 假设：在目标已经确定的条件下，远近视觉证据的动作价值随目标像素尺度、遮挡及基座扰动而变化；固定融合可能在对准阶段引入无效信息。

Hypothesis: given an identified target, the action value of wide and close visual evidence varies with target pixel scale, occlusion and base disturbance; static fusion may inject irrelevant evidence during alignment.

**范围边界 / Scope:** 只研究接近与对准两个阶段；不做广域搜索、卫星定位或整套导航系统。需先配置两路相机及远近初始位姿。

Only approach and alignment; no wide-area search, satellite localization or full navigation. Requires paired cameras and initial range variants.

**诊断实验 / Diagnostic experiment:** 在同一抓取/采摘任务中按距离和遮挡分层，匹配训练样本和控制器，比较仅机载、仅末端、固定双视角融合和条件选择。分别测相对位姿误差、对准率与动作成功率。

In one grasping or harvesting task, stratify range and occlusion; match data and controller; compare base-only, wrist-only, static fusion and conditional selection. Measure relative-pose error, alignment and success separately.

**近邻研究 / Related work:** [ActiveVLA: Injecting Active Perception into Vision-Language-Action Models for Precise 3D Robotic Manipulation](https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ActiveVLA_Injecting_Active_Perception_into_Vision-Language-Action_Models_for_Precise_3D_CVPR_2026_paper.html); [Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors](https://doi.org/10.3390/s25020470); [Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](https://doi.org/10.1002/adrr.202500003); [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](https://arxiv.org/abs/2603.25038); [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/).

## 2. 物理事件如何决定子任务提示切换？ / How should physical events trigger subgoal prompts?

**候选题目 / Working title:** 飞行机械臂接触事件驱动的语言子任务切换机制研究

Contact-event-driven language subgoal switching for aerial manipulators

**假设 / Hypothesis:** 假设：受基座扰动和接触状态变化影响，动作执行时间不能可靠代表子任务完成；基于物理证据的语言切换可减少过早进入下一阶段。

Hypothesis: elapsed execution time is unreliable under base disturbances and variable contact; event-grounded language transitions may reduce premature stage switches.

**范围边界 / Scope:** 只研究抓取完成到转移的切换；不训练通用 Agent、不重新学习底层飞控。语言子任务需要有对应训练监督。

Only grasp completion to transfer; no general-purpose agent training or low-level flight redesign. Subgoal-conditioned training supervision is required.

**诊断实验 / Diagnostic experiment:** 固定同一 VLA 与语言词表，比较单一固定指令、定时提示、oracle 事件提示和可部署的事件估计提示。测抓取→转移切换错误、恢复率和最终成功率。

Fix VLA and language vocabulary; compare a single instruction, timed prompts, oracle event prompts and observable event-estimator prompts. Measure grasp-to-transfer switch errors, recovery and success.

**近邻研究 / Related work:** [Hi Robot: Open-Ended Instruction Following with Hierarchical Vision-Language-Action Models](https://proceedings.mlr.press/v267/shi25d.html); [Do As I Can, Not As I Say: Grounding Language in Robotic Affordances](https://say-can.github.io/); [H-VLA: Hierarchical Vision-Language-Action Model with Key-Action Reasoning and Motion Planning in a Unified Action Space](https://arxiv.org/abs/2609.22895); [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](https://proceedings.mlr.press/v306/sun26an.html); [Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](https://arxiv.org/abs/2602.08251); [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/).

## 3. 接触反馈何时应打断动作块？ / When should contact feedback interrupt an action chunk?

**候选题目 / Working title:** 浮动基座扰动下飞行机械臂接触事件触发的动作块修正研究

Contact-triggered action-chunk correction under aerial base disturbances

**假设 / Hypothesis:** 假设：接触发生后，预先生成的剩余动作可能因基座扰动或接触变化失效；接触事件触发的局部重预测或修正有望降低过冲。

Hypothesis: remaining chunk actions may become invalid after contact due to base disturbance or contact change; event-triggered local replanning or correction may reduce overshoot.

**范围边界 / Scope:** 只研究首次接触到稳定抓取；力反馈用于目标修正，不承诺开发通用六维力控或全身动力学控制器。须验证力信号及动作中断接口。

Only first contact to stable grasp. Force feedback revises targets; no universal wrench or whole-body controller. Verify force signals and interruption interface.

**诊断实验 / Diagnostic experiment:** 固定底层控制器和动作预测长度，在相同接触刚度及基座扰动下比较固定执行长度、短步重预测和力反馈触发修正；记录力峰值、响应延迟、推理次数及采摘成功率。

Fix controller and prediction horizon; match stiffness and disturbance; compare fixed execution horizon, short receding horizon and force-triggered correction. Record peak force, latency, inference count and harvest success.

**近邻研究 / Related work:** [AT-VLA: Adaptive Tactile Injection for Enhanced Feedback Reaction in Vision-Language-Action Models](https://openaccess.thecvf.com/content/CVPR2026/html/Li_AT-VLA_Adaptive_Tactile_Injection_for_Enhanced_Feedback_Reaction_in_Vision-Language-Action_CVPR_2026_paper.html); [VLA-Touch: Enhancing Vision-Language-Action Models with Dual-Level Tactile Feedback](https://arxiv.org/abs/2507.17294); [Tactile-VLA: Unlocking Vision-Language-Action Model's Physical Knowledge for Tactile Generalization](https://arxiv.org/abs/2507.09160); [Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](https://arxiv.org/abs/2602.08251); [Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](https://doi.org/10.1109/LRA.2026.3748692); [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/).

## 4. 对准前应移动基座还是机械臂？ / Move the base or arm before alignment?

**候选题目 / Working title:** 飞行机械臂接触前视觉可观测性与局部可达性约束下的基座微调决策研究

Pre-contact base adjustment under visibility and local reachability constraints

**假设 / Hypothesis:** 假设：在固定目标与末端参考下，最佳视觉视点和最佳局部工作空间可能不一致；基座微调会同时改变两者。已有空间机器人联合观测与可达性方法，差异需由空中姿态裕度和机械臂运动证实。

Hypothesis: with a fixed target and end-effector reference, best visibility and local workspace may disagree; base adjustment affects both. Space-robot studies already combine visibility and reachability; aerial attitude margins must establish the distinction.

**范围边界 / Scope:** 固定平台与已有低层控制器，仅优化少量局部位姿候选或动作分配；不做全身 MPC 创新。需核对独立基座/关节动作接口。

Fix embodiment and existing controller; optimize a small set of local poses or action allocations, not a new whole-body MPC. Verify independent base/joint interface.

**诊断实验 / Diagnostic experiment:** 只在接触前比较臂优先、视点优先、IK 可达优先及联合约束的局部基座微调；匹配目标、候选位姿和控制器，测可见性、IK 可达、跟踪误差与移动成本。

Before contact, compare arm-first, visibility-first, IK-first and joint-constraint base corrections under matched targets, candidates and controller; measure visibility, IK, tracking and motion cost.

**近邻研究 / Related work:** [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334); [Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](https://doi.org/10.1177/02783649251378195); [Perception-driven relative pose selection for space robots approaching and capturing non-cooperative targets](https://doi.org/10.1016/j.ast.2026.113516); [ActiveVLA: Injecting Active Perception into Vision-Language-Action Models for Precise 3D Robotic Manipulation](https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ActiveVLA_Injecting_Active_Perception_into_Vision-Language-Action_Models_for_Precise_3D_CVPR_2026_paper.html); [Observe Then Act: Asynchronous Active Vision-Action Model for Robotic Manipulation](https://doi.org/10.1109/LRA.2025.3541334); [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/).

## 5. 抓取后载荷变化怎样影响低秩动作适配？ / How does post-grasp payload change affect low-rank action adaptation?

**候选题目 / Working title:** 飞行机械臂抓取后载荷条件化低秩动作适配研究

Payload-conditioned low-rank action adaptation after aerial grasping

**假设 / Hypothesis:** 假设：抓取后不同载荷引起的跟踪误差对动作适配方向的需求可能不同；同一静态低秩更新在等参数容量下未必适合所有载荷。已有 AirVLA 推理物理引导及 FlyAware 自适应控制，应区分学习侧与控制侧。

Hypothesis: payload-dependent tracking errors may require different action adaptation directions; one static low-rank update may not fit all loads at equal capacity. AirVLA guidance and FlyAware control are direct comparisons; separate policy from controller effects.

**范围边界 / Scope:** 仅研究一种平台的抓取后转移；载荷条件必须由可测/可估计信号提供，仿真质量真值只用于诊断上界。不做新型控制器或机载模型压缩。

One platform and post-grasp transport only. Payload conditioning must be measured/estimated; simulator mass is an oracle diagnostic only. No new controller or onboard compression.

**诊断实验 / Diagnostic experiment:** 冻结同一骨干与控制器，在相同训练预算下比较静态 LoRA、载荷条件化低秩适配、已有物理引导及载荷条件打乱对照。只测抓取后短距离转移在不同质量下的末端跟踪和成功率。

Freeze backbone and controller, match training budgets; compare static LoRA, payload-conditioned low rank, physics guidance and shuffled payload conditioning. Evaluate short post-grasp transport under mass variation.

**近邻研究 / Related work:** [π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](https://arxiv.org/abs/2603.25038); [FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](https://flyaware.github.io/); [Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](https://arxiv.org/abs/2504.10334); [AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](https://proceedings.mlr.press/v306/sun26an.html); [AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](https://ambench.github.io/).
