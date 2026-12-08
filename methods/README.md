# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/methods/) · [仓库首页 / Repository home](../) · [方法目录 / Browse families](#families) · [论文索引 / Paper index](#studies)

本图谱按研究者怎样解决问题组织文献。每种方法都说明输入、求解或控制机制，并列出代表论文、所用平台和实际验证的任务。范围涵盖飞行平台搭载的多关节臂、柔性臂、专用夹爪和接触工具。与低空作业相关的视觉语言动作（VLA）论文也单独注明控制对象。可比较仅输出飞行动作的非接触任务、直接预测操作动作的策略，以及用视觉语言模型选择技能或生成几何目标，再由控制器执行的系统。

This atlas organizes aerial manipulation studies by how a method works. Each entry describes the sensing, reasoning or control involved, with links to representative papers and their tested tasks. Platforms include articulated and continuum arms, dedicated aerial grippers and contact tools. Entries on low-altitude vision–language–action (VLA) systems identify the body each model controls. Compare flight-only actions in non-contact tasks, policies that predict manipulation commands, and systems where vision–language models select skills or geometric targets for a separate controller.

**2026-12-08** · 10 个方法领域 / families · 47 种方法 / methods · 77 篇独立论文 / distinct papers · 67 条方法关联 / method connections

文献取自论文原文与作者项目页。年份依所引版本记录，出版类型与实验条件在论文卡片上分别标明。一篇研究可以在多个环节提供证据，34 篇归入多种方法，共形成 122 条方法与论文的对应关系。

Sources are original publications and author project pages. Years follow the cited records. Each paper card identifies publication type and experimental setting. 34 studies contribute to more than one method, giving 122 method–paper assignments.

图谱有 34 条同分支方法连线和 33 条跨分支方法连线。“组合使用”表示论文把两种做法用在同一系统或流程中。“方法对照”指出两种做法在输入、输出或求解方式上的区别。每条线都附有说明和论文卡片，可据此核对原文是否做过直接实验比较。

The graph contains 34 within-family and 33 cross-family method links. “Used together” connects approaches combined in a reported system or workflow. “Method comparison” identifies a difference in inputs, outputs or procedure. Each connection cites paper cards where readers can check whether the authors ran a head-to-head experiment.

<a id="families"></a>

## 方法目录 / Browse by family

- [机构构型与驱动 / Mechanisms and actuation](#f-embodiment) · 6 种方法 / methods · 14 篇论文 / papers
- [作业感知与视觉伺服 / Perception and visual servoing](#f-perception) · 6 种方法 / methods · 16 篇论文 / papers
- [状态与参数估计 / State and parameter estimation](#f-estimation) · 4 种方法 / methods · 11 篇论文 / papers
- [全身运动规划 / Whole-body motion planning](#f-planning) · 4 种方法 / methods · 10 篇论文 / papers
- [机臂运动协调控制 / Coordinated motion control](#f-control) · 6 种方法 / methods · 14 篇论文 / papers
- [接触与力控制 / Contact and force control](#f-contact) · 4 种方法 / methods · 10 篇论文 / papers
- [遥操作与模仿学习 / Teleoperation and imitation learning](#f-demonstration) · 4 种方法 / methods · 6 篇论文 / papers
- [强化学习、生成策略与任务分解 / Reinforcement learning, generative policies and task decomposition](#f-learning) · 4 种方法 / methods · 8 篇论文 / papers
- [低空作业与空中操作 VLA / VLAs for low-altitude work and aerial manipulation](#f-aerial-vla) · 5 种方法 / methods · 13 篇论文 / papers
- [数据生成与实验评测 / Data generation and evaluation](#f-evaluation) · 4 种方法 / methods · 6 篇论文 / papers

### 对照阅读 / Comparative reading

从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。

Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.

- 一项抓取任务有遮挡时，可比较如何跟踪已看见的特征，以及如何移动相机得到新的观测。 For a grasp under occlusion, compare tracking an already visible feature with moving the camera to obtain new evidence. [图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection](#m-active)
- 在同一受限空间内，可比较怎样搜索可行路径，以及怎样联合优化机体与关节的连续轨迹。 For a confined workspace, compare searching for a feasible path with optimizing a continuous trajectory for the vehicle and joints. [约束采样与树搜索 / Constrained sampling and tree search](#m-sampling) · [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory)
- 读示范驱动的系统时，可沿着操作员给出的命令，追踪哪些动作由控制器执行、哪些规律由策略学习。 For demonstration-driven systems, trace an operator command through local control and then examine what the policy learns from the resulting trajectories. [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop) · [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation)

<a id="f-embodiment"></a>

## 机构构型与驱动 / Mechanisms and actuation

从关节布局、材料和旋翼方向看，机器怎样产生所需的位移与作用力？

How do joint layout, materials and thrust directions determine tool motion and force?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-embodiment)

**分支内导航 / Methods in this family**

- [串联臂与并联臂布局 / Serial and parallel arm layouts](#m-kinematics)
- [软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance)
- [推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work](#m-thrust)
- [机械配平与外部支撑 / Mechanical balancing and external support](#m-support)
- [变构机身与包络抓取 / Morphing bodies and enveloping grasps](#m-morph)
- [长臂与远距取样机构 / Long-reach arms and sampling tools](#m-remote-tool)

<a id="m-kinematics"></a>

### 串联臂与并联臂布局 / Serial and parallel arm layouts

用串联关节扩大工具的可达姿态集合，或用多条并联运动链驱动局部末端位移。

Serial joints extend the attainable tool poses. Parallel kinematic chains drive local tool displacements.

**比较时关注 / What to compare**

比较实际的工具自由度、臂展和负载，以及报告精度时机体是否悬空。

Compare tool degrees of freedom, reach and payload, and check how the base was supported during accuracy tests.

**代表工作 / Representative studies**

- 2024 · [AEROM 空中机械臂的结构设计与抗扰控制 / A Compact Aerial Manipulator: Design and Control for Dexterous Operations](#p-aerom24)
- 2021 · [全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator](#p-parallel21)

**关联方法 / Related methods**

- [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · **方法对照 / Method comparison**. 同是末端指令，并联短臂的局部补偿与全身预测控制可选择不同的执行自由度。 A common tool reference can be realized by local parallel-arm compensation or by whole-body predictive control.
  - 2021 · [全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator](#p-parallel21)
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- [推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work](#m-thrust) · **组合使用 / Used together**. 并联臂提供局部工具位移，倾转旋翼基座负责大范围位姿变化，两者在同一套实机上分别控制。 The parallel arm supplies local tool displacement while the tilt-rotor base changes the global pose on the same platform.
  - 2021 · [全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator](#p-parallel21)
- [软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · **组合使用 / Used together**. AEROM 以伸缩与腕部关节定位工具，再由软指贴合物体。臂的运动范围与夹爪的容错能力来自不同机构。 AEROM positions its tool with telescopic and wrist joints, then uses soft fingers for object conformity.
  - 2024 · [AEROM 空中机械臂的结构设计与抗扰控制 / A Compact Aerial Manipulator: Design and Control for Dexterous Operations](#p-aerom24)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-kinematics) · [返回目录 / Families](#families)

<a id="m-compliance"></a>

### 软体夹持与连续体机械臂 / Soft grasping and continuum arms

可形变指体在闭合时贴合物体；连续体臂沿臂身弯曲，改变进入狭小空间的路径。

Deformable fingers conform as they close. A continuum arm bends along its length to reach into confined spaces.

**比较时关注 / What to compare**

区分变形发生在手指还是整条臂，以及弯曲、刚度和末端姿态中哪些量可控。

Identify what deforms, and which of curvature, stiffness and tool pose the robot controls.

**代表工作 / Representative studies**

- 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
- 2025 · [面向杂乱与受限环境的灵巧柔顺空中连续体机械臂 / A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](#p-peng2025continuum)
- 2026 · [AeRSoM 刚柔一体空中机械臂的多接触任务 / AeRSoM: An Aerial Rigid-Soft Integrated Manipulator for Contact-Rich Manipulation](#p-q3-liang-2026)

**关联方法 / Related methods**

- [阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · **方法对照 / Method comparison**. 材料和关节产生的顺应性与控制器规定的力位关系能够并存，阅读时需辨别二者的作用。 Material and joint compliance can coexist with a controlled force–motion relation. Trace their separate roles.
  - 2025 · [面向杂乱与受限环境的灵巧柔顺空中连续体机械臂 / A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](#p-peng2025continuum)
  - 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
- [串联臂与并联臂布局 / Serial and parallel arm layouts](#m-kinematics) · **组合使用 / Used together**. AEROM 以伸缩与腕部关节定位工具，再由软指贴合物体。臂的运动范围与夹爪的容错能力来自不同机构。 AEROM positions its tool with telescopic and wrist joints, then uses soft fingers for object conformity.
  - 2024 · [AEROM 空中机械臂的结构设计与抗扰控制 / A Compact Aerial Manipulator: Design and Control for Dexterous Operations](#p-aerom24)
- [变构机身与包络抓取 / Morphing bodies and enveloping grasps](#m-morph) · **方法对照 / Method comparison**. 一种构型通过变形机身包围物体，另一种保留刚性飞行器，只让软夹爪顺应接触。比较时可追踪抓取动作是否同时改变旋翼布局。 One design encloses objects with its morphing airframe. Another confines deformation to the soft gripper. The rotor layout changes only in the former design.
  - 2018 · [二维多连杆变形多旋翼的建模、控制与全身空中操作 / Transformable multirotor with two-dimensional multilinks: Modeling, control, and whole-body aerial manipulation](#p-morph18)
  - 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
- [长臂与远距取样机构 / Long-reach arms and sampling tools](#m-remote-tool) · **组合使用 / Used together**. 长距摆挂双臂借助关节顺应性与伺服反馈施力。悬挂长度和关节弹性分别影响作业距离与接触响应。 The long-reach pendulum-mounted dual arm uses compliant joints and servo feedback during interaction. Suspension length and joint elasticity play distinct roles.
  - 2020 · [常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations](#p-bimanual20)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-compliance) · [返回目录 / Families](#families)

<a id="m-thrust"></a>

### 推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work

通过倾斜或可转向的旋翼改变可产生的力与力矩组合，减弱工具方向对机身倾斜的依赖。

Tilted or steerable rotors change the attainable forces and torques, giving more freedom in tool orientation.

**比较时关注 / What to compare**

核对具体驱动形式、各桨推力上限，以及攀升和接触是否仍有推力余量。

Check rotor geometry and individual limits, including remaining thrust during contact.

**代表工作 / Representative studies**

- 2019 · [面向接触式检测的全向空中操作平台 / An Omnidirectional Aerial Manipulation Platform for Contact-Based Inspection](#p-bodie2019inspection)
- 2026 · [基于鲁棒控制和全身规划的任意 SE(3) 位姿自主空中操作 / Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](#p-se3)
- 2021 · [全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator](#p-parallel21)

**关联方法 / Related methods**

- [接触静力平衡与可施力方向 / Contact equilibrium and attainable force directions](#m-force-balance) · **方法对照 / Method comparison**. 同一表面法向力在单向推力与可改变推力方向的机体上，满足平衡所需的姿态不同。 The attitude needed to balance a surface-normal force changes when thrust can be redirected.
  - 2019 · [面向接触式检测的全向空中操作平台 / An Omnidirectional Aerial Manipulation Platform for Contact-Based Inspection](#p-bodie2019inspection)
  - 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)
- [串联臂与并联臂布局 / Serial and parallel arm layouts](#m-kinematics) · **组合使用 / Used together**. 并联臂提供局部工具位移，倾转旋翼基座负责大范围位姿变化，两者在同一套实机上分别控制。 The parallel arm supplies local tool displacement while the tilt-rotor base changes the global pose on the same platform.
  - 2021 · [全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator](#p-parallel21)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-thrust) · [返回目录 / Families](#families)

<a id="m-support"></a>

### 机械配平与外部支撑 / Mechanical balancing and external support

反向移动配重可抵消部分伸臂力矩。让轮子与地面接触，则由环境提供部分支撑。

An opposing counterweight offsets arm moments. Wheel contact supplies an external support reaction.

**比较时关注 / What to compare**

区分机构台架上减少的力矩和整机受支撑时实际降低的末端误差。

Separate a reduction in measured mechanism torque from a reduction in tool error on a supported robot.

**代表工作 / Representative studies**

- 2025 · [侧向伸臂与配重联动的单驱动剪式空中机械臂 / Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator](#p-scissor25)
- 2024 · [AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](#p-aircrab24)

**关联方法 / Related methods**

- [台架与实飞分项评测 / Bench-to-flight measurement protocols](#m-bench-hardware) · **组合使用 / Used together**. AirCrab 的单轮支撑与悬空对照在相同工具任务下揭示了基座支撑条件的影响。 AirCrab compares wheel support and flight on the same tool task to expose the effect of base support.
  - 2024 · [AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](#p-aircrab24)
- [接触静力平衡与可施力方向 / Contact equilibrium and attainable force directions](#m-force-balance) · **方法对照 / Method comparison**. 单轮支撑改变了可提供的外部反力；给定表面上的接触静力模型则求解该反力与机身姿态、推力之间的平衡。 A wheel introduces an external support reaction. An equilibrium model relates a contact reaction to attitude and thrust for a specified surface.
  - 2024 · [AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](#p-aircrab24)
  - 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-support) · [返回目录 / Families](#families)

<a id="m-morph"></a>

### 变构机身与包络抓取 / Morphing bodies and enveloping grasps

把飞行器机身的一部分作为抓持机构，改变机身形状以包住或夹住物体。

Sections of the aircraft double as a gripper and change shape to enclose the object.

**比较时关注 / What to compare**

在这类平台上，改变抓持构型也会改变飞行器几何和推力分配。

Changing the grasp changes the geometry on which thrust allocation depends.

**代表工作 / Representative studies**

- 2018 · [二维多连杆变形多旋翼的建模、控制与全身空中操作 / Transformable multirotor with two-dimensional multilinks: Modeling, control, and whole-body aerial manipulation](#p-morph18)
- 2026 · [用于空中抓取与交互的仿手形自主飞行机器人 / Hand-like autonomous flying robot for airborne grasping and interaction](#p-hiarm26)

**关联方法 / Related methods**

- [软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · **方法对照 / Method comparison**. 一种构型通过变形机身包围物体，另一种保留刚性飞行器，只让软夹爪顺应接触。比较时可追踪抓取动作是否同时改变旋翼布局。 One design encloses objects with its morphing airframe. Another confines deformation to the soft gripper. The rotor layout changes only in the former design.
  - 2018 · [二维多连杆变形多旋翼的建模、控制与全身空中操作 / Transformable multirotor with two-dimensional multilinks: Modeling, control, and whole-body aerial manipulation](#p-morph18)
  - 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-morph) · [返回目录 / Families](#families)

<a id="m-remote-tool"></a>

### 长臂与远距取样机构 / Long-reach arms and sampling tools

利用延长臂或下悬工具拉大机体与作业面的距离，将工具伸入树冠或近壁空间。

An extended arm or suspended sampler separates the aircraft from the worksite while the tool enters the canopy or reaches a surface.

**比较时关注 / What to compare**

观察末端的摆动、长臂的气动影响，以及远端工具是否有独立的姿态控制。

Check tip swing, aerodynamic effects and whether distal orientation can be commanded independently.

**代表工作 / Representative studies**

- 2020 · [DeLeaves 无人机冠层枝叶取样器 / The DeLeaves: a UAV device for efficient tree canopy sampling](#p-deleaves)
- 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)
- 2020 · [常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations](#p-bimanual20)

**关联方法 / Related methods**

- [气动影响感知规划 / Aerodynamics-aware planning](#m-airflow) · **组合使用 / Used together**. 长臂使机体能远离作业面，Caballero 等同时检查飞近地面与天花板时的气动误差。 Long reach separates the base from the worksite. Caballero and colleagues also model the influence of ground and ceiling proximity.
  - 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)
- [软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · **组合使用 / Used together**. 长距摆挂双臂借助关节顺应性与伺服反馈施力。悬挂长度和关节弹性分别影响作业距离与接触响应。 The long-reach pendulum-mounted dual arm uses compliant joints and servo feedback during interaction. Suspension length and joint elasticity play distinct roles.
  - 2020 · [常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations](#p-bimanual20)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-remote-tool) · [返回目录 / Families](#families)

<a id="f-perception"></a>

## 作业感知与视觉伺服 / Perception and visual servoing

从相机、深度或近距传感器提取什么信息，怎样据此选抓点、选视角或接近目标？

Which image, depth or proximity cues guide grasp selection, viewpoint choice and approach?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-perception)

**分支内导航 / Methods in this family**

- [图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo)
- [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site)
- [主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection](#m-active)
- [近场测距与接近觉引导 / Near-field ranging and proximity sensing](#m-proximity)
- [触觉成像与离散接触检测 / Optical tactile sensing and discrete contact detection](#m-tactile)
- [从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement](#m-vlm-placement)

<a id="m-servo"></a>

### 图像与位姿视觉伺服 / Image- and pose-based visual servoing

把图像特征偏差或由图像恢复的相对位姿误差映射为运动指令，并在运动中重新观测。

Image features or reconstructed relative poses define errors that are repeatedly mapped into motion commands.

**比较时关注 / What to compare**

检查反馈变量、可见性约束和目标几何先验，尤其是临近接触时特征是否仍可见。

Identify the feedback variable, visibility constraint and assumed geometry near contact.

**代表工作 / Representative studies**

- 2014 · [面向空中抓取与栖停的图像视觉伺服 / Toward Image Based Visual Servoing for Aerial Grasping and Perching](#p-thomas2014ibvs)
- 2026 · [面向静止与运动目标空中抓取的混合仿生视觉伺服 / A hybrid bio-inspired visual servoing strategy for aerial grasping of static and moving targets](#p-carvajal2026hybrid)
- 2026 · [空中连续体机械臂的耦合动力学与双相机视觉伺服 / Strain-Parameterized Coupled Dynamics and Dual-Camera Visual Servoing for Aerial Continuum Manipulators](#p-amiri2026)
- 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)
- 2024 · [面向空中植被取样的视觉伺服 / Visual Servoing for Aerial Vegetation Sampling Systems](#p-vegsample24)
- 2017 · [无人机空中操作的无标定视觉伺服 / Uncalibrated Visual Servo for Unmanned Aerial Manipulation](#p-uncalib17)

**关联方法 / Related methods**

- [任务优先级与冗余运动分配 / Task priorities and redundancy resolution](#m-priority) · **组合使用 / Used together**. 腕端相机要保持目标可见，任务优先级决定它与避碰、关节限位同时出现时如何分配动作。 For a wrist camera, priorities govern how image alignment competes with obstacle avoidance and joint limits.
  - 2014 · [空中操作的多任务优先级控制 / Task Priority Control for Aerial Manipulation](#p-priority14)
  - 2017 · [无人机空中操作的无标定视觉伺服 / Uncalibrated Visual Servo for Unmanned Aerial Manipulation](#p-uncalib17)
- [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · **组合使用 / Used together**. 视觉先给出枝条抓点或管道表面的作业位姿，再由伺服控制持续减小图像或相对位姿误差。 The observer supplies a branch grasp site or a pipe interaction pose. Visual servoing then reduces image or relative-pose error during approach.
  - 2024 · [面向空中植被取样的视觉伺服 / Visual Servoing for Aerial Vegetation Sampling Systems](#p-vegsample24)
  - 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)
- [近场测距与接近觉引导 / Near-field ranging and proximity sensing](#m-proximity) · **组合使用 / Used together**. 多指手接近物体时，机载相机先引导飞行，近场传感器在最后阶段修正手指与物体的距离。 Camera guidance brings the aircraft near the object. Proximity sensing closes the remaining gap between the fingers and the target.
  - 2025 · [机载相机与接近觉多指手的空中操作系统 / Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors](#p-proximity)
- [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · **组合使用 / Used together**. 同一作业同时使用图像反馈保持可见和对准，并利用力反馈跟踪与表面的接触。 Image feedback maintains visibility or alignment while an interaction loop tracks surface contact in the same task.
  - 2026 · [外界扰动下空中交互的图像反馈与接触力控制 / Robust image-based control for aerial interaction under external disturbances](#p-robustimage26)
  - 2026 · [接触感知机载估计与混合控制的空中操作 / Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](#p-contactvio)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-servo) · [返回目录 / Families](#families)

<a id="m-site"></a>

### 目标分割与操作部位定位 / Segmentation and interaction-site localization

通过掩膜、深度、关键点或几何偏移，将整件目标上的局部部位转换为夹爪或工具的接近参考。

Masks, depth, keypoints or geometric offsets convert an object observation into a local tool approach target.

**比较时关注 / What to compare**

分别记录谁指定目标、遮挡后是否更新，以及抓点是测量、推算还是按规则指定。

Check who selects the target, whether it is updated after occlusion, and how the site is obtained.

**代表工作 / Representative studies**

- 2025 · [面向野外自主空中操作的开源软体机器人平台 / An Open-Source Soft Robotic Platform for Autonomous Aerial Manipulation in the Wild](#p-softplatform)
- 2026 · [视觉辅助的空中双臂牛油果采摘 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
- 2024 · [面向空中植被取样的视觉伺服 / Visual Servoing for Aerial Vegetation Sampling Systems](#p-vegsample24)
- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

**关联方法 / Related methods**

- [主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection](#m-active) · **组合使用 / Used together**. AeroGrab 用候选抓点的可达性决定当前观测是否足够，反馈可触发再观察。 AeroGrab uses grasp feasibility to decide whether the current view suffices or another observation is needed.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · **组合使用 / Used together**. 视觉先给出枝条抓点或管道表面的作业位姿，再由伺服控制持续减小图像或相对位姿误差。 The observer supplies a branch grasp site or a pipe interaction pose. Visual servoing then reduces image or relative-pose error during approach.
  - 2024 · [面向空中植被取样的视觉伺服 / Visual Servoing for Aerial Vegetation Sampling Systems](#p-vegsample24)
  - 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)
- [双臂分工与约束操作 / Bimanual role allocation and constrained interaction](#m-cooperative) · **组合使用 / Used together**. 果实位姿以及据此推算的果梗位置，分别给双臂的固定与旋拧动作提供参照。 Fruit pose and the inferred stem location supply distinct spatial references for stabilization and twisting by the two arms.
  - 2026 · [视觉辅助的空中双臂牛油果采摘 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
- [从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement](#m-vlm-placement) · **方法对照 / Method comparison**. 语言和深度既可用于寻找物体上的抓点，也可落到环境中的放置点。两种空间参照和评价误差不同。 Language and depth can localize a site on an object for grasping or a site in the scene for release. The spatial references and errors differ.
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program) · **组合使用 / Used together**. AERMANI-VLM 先选下一项离散技能，再用掩膜与深度给出抓取或放置位置，控制器据此执行。 AERMANI-VLM selects a discrete skill, then grounds a grasp or placement in segmentation and depth for the controller.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-site) · [返回目录 / Families](#families)

<a id="m-active"></a>

### 主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection

当前视角无法提供可行抓取时，移动机体复观目标，再按机械臂可达性及机身避碰条件排序。

The aircraft moves to reveal further grasp candidates and ranks them for arm reach and whole-body collision clearance.

**比较时关注 / What to compare**

看下一视角由哪项判断触发，以及候选姿态检查是否包括旋翼和机身。

Identify what triggers a new view and which parts of the vehicle enter collision checks.

**代表工作 / Representative studies**

- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

**关联方法 / Related methods**

- [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · **组合使用 / Used together**. AeroGrab 用候选抓点的可达性决定当前观测是否足够，反馈可触发再观察。 AeroGrab uses grasp feasibility to decide whether the current view suffices or another observation is needed.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · **方法对照 / Method comparison**. 主动换视角得到候选抓姿后，还须检查机身、旋翼和手臂进入该位置所需的空间。两篇研究分别从候选筛选与轨迹优化处理这个约束。 Once a new view exposes a candidate grasp, access still depends on whole-body clearance. The studies address it through candidate filtering and trajectory optimization.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2025 · [受限环境下面向空中机械臂末端的耦合运动规划 / An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](#p-zhang2025endeffector)
- [面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing](#m-vla-view) · **方法对照 / Method comparison**. ActiveFly 为回答问题获取视角，AeroGrab 为露出可抓部位改变视角。两者都主动移动相机，选择下一次观察的依据不同。 ActiveFly seeks views that support an answer. AeroGrab seeks views that expose a reachable grasp site. Their criteria for moving the camera differ.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-active) · [返回目录 / Families](#families)

<a id="m-proximity"></a>

### 近场测距与接近觉引导 / Near-field ranging and proximity sensing

用机腹短距测距补足前视盲区，或用手指接近传感器在夹爪闭合前局部对准。

Downward ranging covers blind spots of a forward camera. Fingertip proximity sensors can guide final alignment.

**比较时关注 / What to compare**

核对传感器测的是距离还是作用力，以及探测范围和安装位置。

Check whether the sensor measures distance or force, its useful range and mounting position.

**代表工作 / Representative studies**

- 2025 · [目标离开前视相机后，融合机腹测距进行空中抓取 / Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping](#p-reliablegrasp25)
- 2025 · [机载相机与接近觉多指手的空中操作系统 / Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors](#p-proximity)

**关联方法 / Related methods**

- [目标相对运动估计与失视预测 / Relative motion estimation through visibility loss](#m-relative) · **方法对照 / Method comparison**. 目标离开前视相机后，短时运动预测与机腹测距代表两种不同的信息来源。 Once a target leaves the front view, motion prediction and downward ranging provide different sources of information.
  - 2025 · [目标离开前视相机后，融合机腹测距进行空中抓取 / Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping](#p-reliablegrasp25)
  - 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
- [图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · **组合使用 / Used together**. 多指手接近物体时，机载相机先引导飞行，近场传感器在最后阶段修正手指与物体的距离。 Camera guidance brings the aircraft near the object. Proximity sensing closes the remaining gap between the fingers and the target.
  - 2025 · [机载相机与接近觉多指手的空中操作系统 / Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors](#p-proximity)
- [触觉成像与离散接触检测 / Optical tactile sensing and discrete contact detection](#m-tactile) · **方法对照 / Method comparison**. 接近觉提供接触前的间距信息，指节二值触觉在触碰后报告哪些位置已经接触。二者会在不同时间触发动作。 Proximity feedback measures a gap before contact. Binary sensors on finger segments identify where contact has already occurred.
  - 2025 · [机载相机与接近觉多指手的空中操作系统 / Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors](#p-proximity)
  - 2026 · [集成柔性触觉感受器的仿人手空中栖息 / Aerial tactile perching via an anthropomorphic hand with embodied soft tactile receptors](#p-tactileperch26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-proximity) · [返回目录 / Families](#families)

<a id="m-tactile"></a>

### 触觉成像与离散接触检测 / Optical tactile sensing and discrete contact detection

光学触觉图像可估计接触状态或辨认表面，手指不同位置的二值触觉可帮助判断抓持或栖息形态。

Optical tactile images reveal contact and surface properties, while binary contacts along fingers can identify grasp or perch configurations.

**比较时关注 / What to compare**

区分可估计连续力的触觉图像和只指示接触位置的开关量，并看信号如何改变机器人动作。

Distinguish image-derived force estimates from binary contacts, then trace how each signal changes the action.

**代表工作 / Representative studies**

- 2024 · [基于触觉反馈的空中交互 / Aerial Interaction with Tactile Sensing](#p-tactileair24)
- 2026 · [集成柔性触觉感受器的仿人手空中栖息 / Aerial tactile perching via an anthropomorphic hand with embodied soft tactile receptors](#p-tactileperch26)

**关联方法 / Related methods**

- [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · **组合使用 / Used together**. 触觉信息可以进入力控制闭环；只有二值接触的系统能确认触碰，但不能直接读出力值。 Tactile measurements can close a force loop. Binary contacts establish touch without directly measuring force magnitude.
  - 2024 · [基于触觉反馈的空中交互 / Aerial Interaction with Tactile Sensing](#p-tactileair24)
  - 2026 · [集成柔性触觉感受器的仿人手空中栖息 / Aerial tactile perching via an anthropomorphic hand with embodied soft tactile receptors](#p-tactileperch26)
- [近场测距与接近觉引导 / Near-field ranging and proximity sensing](#m-proximity) · **方法对照 / Method comparison**. 接近觉提供接触前的间距信息，指节二值触觉在触碰后报告哪些位置已经接触。二者会在不同时间触发动作。 Proximity feedback measures a gap before contact. Binary sensors on finger segments identify where contact has already occurred.
  - 2025 · [机载相机与接近觉多指手的空中操作系统 / Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors](#p-proximity)
  - 2026 · [集成柔性触觉感受器的仿人手空中栖息 / Aerial tactile perching via an anthropomorphic hand with embodied soft tactile receptors](#p-tactileperch26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-tactile) · [返回目录 / Families](#families)

<a id="m-vlm-placement"></a>

### 从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement

由语言和场景图像生成放置标记或完成后的场景，再用深度恢复放置点、物体姿态或可执行轨迹。

An edited image depicts a placement marker or a completed scene. Depth and geometry recover a placement point, object pose or executable path.

**比较时关注 / What to compare**

比较模型输出的几何量、后续规划器和实机释放误差，尤其区分预测落点与直接输出机臂动作。

Compare the predicted geometry, downstream planner and physical release error. A predicted placement point differs from direct arm or vehicle action.

**代表工作 / Representative studies**

- 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

**关联方法 / Related methods**

- [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · **方法对照 / Method comparison**. 语言和深度既可用于寻找物体上的抓点，也可落到环境中的放置点。两种空间参照和评价误差不同。 Language and depth can localize a site on an object for grasping or a site in the scene for release. The spatial references and errors differ.
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · **组合使用 / Used together**. AeroPlace-Flow 把完成图像恢复成三维放置构型，物体轨迹再转换成已抓物体与末端应走的路径。 AeroPlace-Flow grounds the imagined outcome in a 3D placement configuration and derives the path of the held object and tool from object flow.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
- [语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · **方法对照 / Method comparison**. 一种方法让模型给出放置后的视觉目标，再规划三维轨迹；另一种让局部策略直接预测机身、关节和夹爪动作。 One system predicts a visual goal and plans a 3D path. The other directly decodes local base, joint and gripper action chunks.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vlm-placement) · [返回目录 / Families](#families)

<a id="f-estimation"></a>

## 状态与参数估计 / State and parameter estimation

从连续观测推断暂时看不见的运动、载荷或接触状态，并说明估计依赖的假设。

What assumptions let sequential measurements reveal hidden motion, payload properties or contact state?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-estimation)

**分支内导航 / Methods in this family**

- [目标相对运动估计与失视预测 / Relative motion estimation through visibility loss](#m-relative)
- [面向操作的机体定位与接触约束 / Localization with onboard and contact observations](#m-ego)
- [质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload)
- [未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation](#m-residual)

<a id="m-relative"></a>

### 目标相对运动估计与失视预测 / Relative motion estimation through visibility loss

将机载观测变换到共同坐标系，再用历史测量与运动模型估计目标相对位置或短时预测轨迹。

Transform observations to a common frame and use motion history to estimate or briefly predict target state.

**比较时关注 / What to compare**

留意动态目标是否依赖外部动捕，以及目标离开视场后的预测时长。

Check external motion capture on moving targets and the duration of unobserved prediction.

**代表工作 / Representative studies**

- 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
- 2026 · [CAPTURER：利用机载观测与机臂协同规划进行精细空中抓取 / CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments](#p-capturer26)
- 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)

**关联方法 / Related methods**

- [近场测距与接近觉引导 / Near-field ranging and proximity sensing](#m-proximity) · **方法对照 / Method comparison**. 目标离开前视相机后，短时运动预测与机腹测距代表两种不同的信息来源。 Once a target leaves the front view, motion prediction and downward ranging provide different sources of information.
  - 2025 · [目标离开前视相机后，融合机腹测距进行空中抓取 / Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping](#p-reliablegrasp25)
  - 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
- [面向操作的机体定位与接触约束 / Localization with onboard and contact observations](#m-ego) · **组合使用 / Used together**. 机载目标在画面中的位移同时包含相机自身运动。两篇工作先估计机体运动，再将观测变换或滤波以更新目标状态。 Ego-motion contributes to apparent target motion. Both studies estimate vehicle motion before transforming or filtering observations to update target state.
  - 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
  - 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-relative) · [返回目录 / Families](#families)

<a id="m-ego"></a>

### 面向操作的机体定位与接触约束 / Localization with onboard and contact observations

融合惯性与视觉或激光里程计估计机体运动；在可靠接触阶段，可将接触关系加入状态估计。

Fuse inertial and optical or lidar motion cues. When contact is reliable, an extra contact relation can constrain state estimation.

**比较时关注 / What to compare**

检查接触约束在哪个阶段成立，以及户外部署使用机载传感还是外部定位。

Check the contact assumption and distinguish onboard localization from external tracking.

**代表工作 / Representative studies**

- 2026 · [接触感知机载估计与混合控制的空中操作 / Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](#p-contactvio)
- 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)

**关联方法 / Related methods**

- [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · **组合使用 / Used together**. Zhan 等将机载定位与室内学得的轨迹策略结合，改变部署环境时仍复用工具动作接口。 Zhan and colleagues combine onboard localization with an indoor-trained policy while retaining the same tool action interface outdoors.
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [目标相对运动估计与失视预测 / Relative motion estimation through visibility loss](#m-relative) · **组合使用 / Used together**. 机载目标在画面中的位移同时包含相机自身运动。两篇工作先估计机体运动，再将观测变换或滤波以更新目标状态。 Ego-motion contributes to apparent target motion. Both studies estimate vehicle motion before transforming or filtering observations to update target state.
  - 2024 · [基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception](#p-softdrone)
  - 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-ego) · [返回目录 / Families](#families)

<a id="m-payload"></a>

### 质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation

根据飞行响应、抓点几何或抓前视觉先验估计载荷参数，并在抓后利用反馈更新。

Infer load properties from aircraft response, grasp geometry or pre-grasp visual priors and refine estimates after pickup.

**比较时关注 / What to compare**

明确识别的是单轴合成质心、三维偏心还是惯性参数，还要记录估计收敛时间。

Distinguish composite one-axis offsets from full spatial parameters and report settling time.

**代表工作 / Representative studies**

- 2015 · [未知载荷下空中机械臂的在线参数估计与控制 / Control of an aerial manipulator using on-line parameter estimator for an unknown payload](#p-q3-lee-2015)
- 2020 · [空中操作的自适应参数估计 / Adaptive Parameter Estimation for Aerial Manipulation](#p-q3-baraban-2020)
- 2026 · [FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](#p-flyaware)
- 2021 · [任意质心载荷的多空中机械臂协同估计与控制 / Estimation and Control of Cooperative Aerial Manipulators for a Payload with an Arbitrary Center-of-Mass](#p-q3-lee-kim-2021)

**关联方法 / Related methods**

- [自适应补偿与增益调度 / Adaptive compensation and gain scheduling](#m-adaptive) · **组合使用 / Used together**. FlyAware 用抓前视觉估计和抓后反馈更新惯性参数，再调节控制增益。 FlyAware feeds pre-grasp visual estimates and post-grasp updates into gain adaptation.
  - 2026 · [FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](#p-flyaware)
- [多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control](#m-multi) · **组合使用 / Used together**. 多机抓住同一物体时，抓点之间的相对几何为质量和质心辨识提供约束。 When aircraft grasp one object, the relative grasp geometry constrains payload mass and center-of-mass estimation.
  - 2021 · [任意质心载荷的多空中机械臂协同估计与控制 / Estimation and Control of Cooperative Aerial Manipulators for a Payload with an Arbitrary Center-of-Mass](#p-q3-lee-kim-2021)
- [未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation](#m-residual) · **方法对照 / Method comparison**. 可显式估计载荷惯性并调节增益，也可让内环估计合成动力学误差。比较两个估计量能否区分载荷与其他扰动。 Compare identifiable payload properties used to schedule gains with an aggregate inner-loop dynamics residual that can also absorb other disturbances.
  - 2026 · [FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](#p-flyaware)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-payload) · [返回目录 / Families](#families)

<a id="m-residual"></a>

### 未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation

从运动响应中估计合成扰动或动力学误差，把估计量反馈给跟踪控制器。

Infer aggregate disturbances or dynamics errors from motion measurements and feed them into tracking control.

**比较时关注 / What to compare**

同一个合成扰动可来自摆臂、气流或负载，检查作者是否独立辨识了各来源。

Arm motion, airflow and loads can yield similar residuals. Check which sources are independently identified.

**代表工作 / Representative studies**

- 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- 2026 · [欠驱动空中机械臂的接触感知增量模型预测控制 / Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](#p-incmpc)

**关联方法 / Related methods**

- [奖励驱动的机臂全身控制 / Reward-trained whole-body control](#m-rl) · **组合使用 / Used together**. Pratap Singh 等的学习外环产生联合动作，内环估计执行期间出现的未知动力学误差。 In Pratap Singh and colleagues’ design, the learned outer loop requests joint action while the inner estimator compensates dynamics errors.
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · **方法对照 / Method comparison**. 可显式估计载荷惯性并调节增益，也可让内环估计合成动力学误差。比较两个估计量能否区分载荷与其他扰动。 Compare identifiable payload properties used to schedule gains with an aggregate inner-loop dynamics residual that can also absorb other disturbances.
  - 2026 · [FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](#p-flyaware)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · **组合使用 / Used together**. 增量动态逆补偿摩擦和气动扰动，预测控制层同时跟踪所需工具位置和接触力。 Incremental dynamic inversion compensates disturbance effects while a predictive layer tracks tool position and contact force.
  - 2026 · [欠驱动空中机械臂的接触感知增量模型预测控制 / Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](#p-incmpc)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-residual) · [返回目录 / Families](#families)

<a id="f-planning"></a>

## 全身运动规划 / Whole-body motion planning

给定操作目标，怎样搜索或优化机身与手臂运动，获得可执行的接近轨迹？

How can search or optimization turn a tool objective into a feasible base–arm approach trajectory?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-planning)

**分支内导航 / Methods in this family**

- [约束采样与树搜索 / Constrained sampling and tree search](#m-sampling)
- [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory)
- [微分平坦性与任务轨迹反演 / Differential flatness and task-trajectory inversion](#m-flatness)
- [气动影响感知规划 / Aerodynamics-aware planning](#m-airflow)

<a id="m-sampling"></a>

### 约束采样与树搜索 / Constrained sampling and tree search

在任务空间或机臂联合状态中扩展候选轨迹，用途经条件、碰撞或闭环跟踪约束淘汰分支。

Expand a tree in task space or joint base–arm state and reject branches violating waypoint, collision or tracking constraints.

**比较时关注 / What to compare**

核对采样空间、局部扩展方法和可行性检查所调用的动力学模型。

Compare sampling coordinates, local steering and the dynamics used for feasibility checks.

**代表工作 / Representative studies**

- 2019 · [基于采样的空中取放运动规划 / Sampling-based Motion Planning for Aerial Pick-and-Place](#p-pickrrt19)
- 2018 · [面向任务约束空中操作的控制感知运动规划 / Control-Aware Motion Planning for Task-Constrained Aerial Manipulation](#p-tognon2018control)
- 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)

**关联方法 / Related methods**

- [气动影响感知规划 / Aerodynamics-aware planning](#m-airflow) · **组合使用 / Used together**. 长臂规划器可以同时采用树搜索和近壁气动模型，前者扩展路径，后者检验路径是否可跟踪。 A long-reach planner combines tree expansion with surface aerodynamic models to test candidate trackability.
  - 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)
- [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · **方法对照 / Method comparison**. 面对同一类避障与末端到达约束，双向树先寻找可连接的构型，联合轨迹优化则直接求解机身与手臂的连续运动。 Both address collision and tool constraints. Bidirectional search connects feasible configurations, while joint optimization solves for continuous base and arm motion.
  - 2019 · [基于采样的空中取放运动规划 / Sampling-based Motion Planning for Aerial Pick-and-Place](#p-pickrrt19)
  - 2025 · [空中机械臂的全身一体化运动规划 / Whole-Body Integrated Motion Planning for Aerial Manipulators](#p-deng2025integrated)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-sampling) · [返回目录 / Families](#families)

<a id="m-trajectory"></a>

### 机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance

同时求解机身轨迹和关节运动，用随构型变化的几何包络、航点或工具朝向表达约束。

Solve for base and joint trajectories together, using configuration-dependent collision envelopes and tool or waypoint constraints.

**比较时关注 / What to compare**

整机是否避开障碍与夹爪能否以指定方向到达，是两种不同的可行性检查。

Check both body clearance and whether the tool can arrive in the required direction.

**代表工作 / Representative studies**

- 2025 · [受限环境下面向空中机械臂末端的耦合运动规划 / An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](#p-zhang2025endeffector)
- 2025 · [空中机械臂的全身一体化运动规划 / Whole-Body Integrated Motion Planning for Aerial Manipulators](#p-deng2025integrated)
- 2026 · [基于鲁棒控制和全身规划的任意 SE(3) 位姿自主空中操作 / Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning](#p-se3)
- 2026 · [空中操作的全身运动规划与安全约束控制 / Whole-body motion planning and safety-critical control for aerial manipulation](#p-yang2025safety)
- 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

**关联方法 / Related methods**

- [控制屏障函数与安全约束 / Control barrier functions and safety constraints](#m-barrier) · **组合使用 / Used together**. 预先优化的无碰路径需要跟踪执行，控制屏障条件可在执行层继续限制危险动作。 An optimized collision-free plan still requires control. Barrier conditions constrain tracking actions during execution.
  - 2026 · [空中操作的全身运动规划与安全约束控制 / Whole-body motion planning and safety-critical control for aerial manipulation](#p-yang2025safety)
- [约束采样与树搜索 / Constrained sampling and tree search](#m-sampling) · **方法对照 / Method comparison**. 面对同一类避障与末端到达约束，双向树先寻找可连接的构型，联合轨迹优化则直接求解机身与手臂的连续运动。 Both address collision and tool constraints. Bidirectional search connects feasible configurations, while joint optimization solves for continuous base and arm motion.
  - 2019 · [基于采样的空中取放运动规划 / Sampling-based Motion Planning for Aerial Pick-and-Place](#p-pickrrt19)
  - 2025 · [空中机械臂的全身一体化运动规划 / Whole-Body Integrated Motion Planning for Aerial Manipulators](#p-deng2025integrated)
- [微分平坦性与任务轨迹反演 / Differential flatness and task-trajectory inversion](#m-flatness) · **方法对照 / Method comparison**. 给定工具轨迹时可从平坦输出恢复机身运动。给定目标和障碍时也可把机身与关节轨迹一并作为优化变量。 One formulation reconstructs vehicle motion from flat outputs for a specified tool path. The other optimizes base and joints subject to tool and obstacle constraints.
  - 2021 · [欠驱动空中机械臂的动力学可行任务空间规划 / Dynamically Feasible Task Space Planning for Underactuated Aerial Manipulators](#p-welde2021dynamically)
  - 2025 · [受限环境下面向空中机械臂末端的耦合运动规划 / An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](#p-zhang2025endeffector)
- [主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection](#m-active) · **方法对照 / Method comparison**. 主动换视角得到候选抓姿后，还须检查机身、旋翼和手臂进入该位置所需的空间。两篇研究分别从候选筛选与轨迹优化处理这个约束。 Once a new view exposes a candidate grasp, access still depends on whole-body clearance. The studies address it through candidate filtering and trajectory optimization.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
  - 2025 · [受限环境下面向空中机械臂末端的耦合运动规划 / An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](#p-zhang2025endeffector)
- [从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement](#m-vlm-placement) · **组合使用 / Used together**. AeroPlace-Flow 把完成图像恢复成三维放置构型，物体轨迹再转换成已抓物体与末端应走的路径。 AeroPlace-Flow grounds the imagined outcome in a 3D placement configuration and derives the path of the held object and tool from object flow.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-trajectory) · [返回目录 / Families](#families)

<a id="m-flatness"></a>

### 微分平坦性与任务轨迹反演 / Differential flatness and task-trajectory inversion

从给定工具轨迹反求符合欠驱动动力学的平坦输出，再恢复机体与关节参考。

Reconstruct flat outputs consistent with underactuated dynamics from a tool trajectory and recover base and joint references.

**比较时关注 / What to compare**

检查平坦性所需模型、奇异条件，以及是否包含环境作用力。

Check model assumptions, singular configurations and treatment of external forces.

**代表工作 / Representative studies**

- 2021 · [欠驱动空中机械臂的动力学可行任务空间规划 / Dynamically Feasible Task Space Planning for Underactuated Aerial Manipulators](#p-welde2021dynamically)

**关联方法 / Related methods**

- [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · **方法对照 / Method comparison**. 给定工具轨迹时可从平坦输出恢复机身运动。给定目标和障碍时也可把机身与关节轨迹一并作为优化变量。 One formulation reconstructs vehicle motion from flat outputs for a specified tool path. The other optimizes base and joints subject to tool and obstacle constraints.
  - 2021 · [欠驱动空中机械臂的动力学可行任务空间规划 / Dynamically Feasible Task Space Planning for Underactuated Aerial Manipulators](#p-welde2021dynamically)
  - 2025 · [受限环境下面向空中机械臂末端的耦合运动规划 / An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments](#p-zhang2025endeffector)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-flatness) · [返回目录 / Families](#families)

<a id="m-airflow"></a>

### 气动影响感知规划 / Aerodynamics-aware planning

将下洗流场或近壁、近地气动影响加入轨迹评价，改变接近路径或预测跟踪误差。

Evaluate candidate trajectories with rotor wash or surface-induced aerodynamic effects to alter approach or predict tracking error.

**比较时关注 / What to compare**

区分气流吹动轻物体和气流改变飞行器自身运动两种作用对象。

Separate airflow acting on the target from aerodynamic effects acting on the vehicle.

**代表工作 / Representative studies**

- 2023 · [考虑旋翼气流的轻物体抓取运动规划 / Grasping Lightweight Objects With Chat-PM: A Rotorwash-Aware Motion Planning Method](#p-zhang2023chatpm)
- 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)

**关联方法 / Related methods**

- [长臂与远距取样机构 / Long-reach arms and sampling tools](#m-remote-tool) · **组合使用 / Used together**. 长臂使机体能远离作业面，Caballero 等同时检查飞近地面与天花板时的气动误差。 Long reach separates the base from the worksite. Caballero and colleagues also model the influence of ground and ceiling proximity.
  - 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)
- [约束采样与树搜索 / Constrained sampling and tree search](#m-sampling) · **组合使用 / Used together**. 长臂规划器可以同时采用树搜索和近壁气动模型，前者扩展路径，后者检验路径是否可跟踪。 A long-reach planner combines tree expansion with surface aerodynamic models to test candidate trackability.
  - 2020 · [考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators](#p-longreach20)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-airflow) · [返回目录 / Families](#families)

<a id="f-control"></a>

## 机臂运动协调控制 / Coordinated motion control

给定运动参考，怎样分配机体和关节动作，并让系统抵抗跟踪过程中产生的扰动？

Given a motion reference, how are base and joint commands allocated and tracking disturbances rejected?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-control)

**分支内导航 / Methods in this family**

- [任务优先级与冗余运动分配 / Task priorities and redundancy resolution](#m-priority)
- [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive)
- [自适应补偿与增益调度 / Adaptive compensation and gain scheduling](#m-adaptive)
- [双臂分工与约束操作 / Bimanual role allocation and constrained interaction](#m-cooperative)
- [多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control](#m-multi)
- [控制屏障函数与安全约束 / Control barrier functions and safety constraints](#m-barrier)

<a id="m-priority"></a>

### 任务优先级与冗余运动分配 / Task priorities and redundancy resolution

优先满足工具或相机的主任务，利用剩余自由度处理机身朝向、关节限位和奇异构型。

Track a primary tool or viewing task and use remaining freedom for posture, joint limits and singularity avoidance.

**比较时关注 / What to compare**

检查主次任务冲突时牺牲了哪一项，以及结论来自运动学还是飞行动力学。

Identify which task yields in conflicts and whether evaluation includes flight dynamics.

**代表工作 / Representative studies**

- 2014 · [空中操作的多任务优先级控制 / Task Priority Control for Aerial Manipulation](#p-priority14)
- 2017 · [无人机空中操作的无标定视觉伺服 / Uncalibrated Visual Servo for Unmanned Aerial Manipulation](#p-uncalib17)
- 2016 · [多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators](#p-multirobot16)

**关联方法 / Related methods**

- [图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · **组合使用 / Used together**. 腕端相机要保持目标可见，任务优先级决定它与避碰、关节限位同时出现时如何分配动作。 For a wrist camera, priorities govern how image alignment competes with obstacle avoidance and joint limits.
  - 2014 · [空中操作的多任务优先级控制 / Task Priority Control for Aerial Manipulation](#p-priority14)
  - 2017 · [无人机空中操作的无标定视觉伺服 / Uncalibrated Visual Servo for Unmanned Aerial Manipulation](#p-uncalib17)
- [多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control](#m-multi) · **组合使用 / Used together**. 多机上层协调各个末端参考，各机再用零空间优先级把参考分配到本机的机身与手臂。 A central layer coordinates tool references. Each vehicle uses null-space priorities to allocate its reference between its own base and arm.
  - 2016 · [多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators](#p-multirobot16)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-priority) · [返回目录 / Families](#families)

<a id="m-predictive"></a>

### 全身模型预测跟踪 / Whole-body model predictive tracking

在滚动时间窗内预测机身和手臂的响应，以末端跟踪误差及执行器约束优化当前动作。

Optimize near-term commands by predicting coupled base and arm responses under tracking costs and actuator constraints.

**比较时关注 / What to compare**

比较优化的动作量、预测时域、运行频率和参考轨迹由谁生成。

Compare optimized variables, horizon, update rate and origin of the reference trajectory.

**代表工作 / Representative studies**

- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- 2026 · [欠驱动空中机械臂的接触感知增量模型预测控制 / Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](#p-incmpc)
- 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

**关联方法 / Related methods**

- [串联臂与并联臂布局 / Serial and parallel arm layouts](#m-kinematics) · **方法对照 / Method comparison**. 同是末端指令，并联短臂的局部补偿与全身预测控制可选择不同的执行自由度。 A common tool reference can be realized by local parallel-arm compensation or by whole-body predictive control.
  - 2021 · [全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator](#p-parallel21)
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- [跨本体示范与控制引导采样 / Cross-embodiment demonstrations and control-guided sampling](#m-guided) · **组合使用 / Used together**. UMI-on-Air 将模型预测控制的跟踪代价送回扩散采样，使生成的参考随本体性能改变。 UMI-on-Air feeds predictive tracking costs back into diffusion, making references depend on the target robot.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [自适应补偿与增益调度 / Adaptive compensation and gain scheduling](#m-adaptive) · **方法对照 / Method comparison**. 模型预测跟踪用滚动时域选择机臂动作，自适应控制随状态误差调整控制增益。两类实验均需区分参考轨迹和实际响应。 Receding-horizon control selects whole-body commands, while adaptive tracking changes gains from tracking errors. Compare both against the prescribed references.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2025 · [未知动态耦合力下空中机械臂的模块化自适应控制 / Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](#p-q3-yadav-2025)
- [未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation](#m-residual) · **组合使用 / Used together**. 增量动态逆补偿摩擦和气动扰动，预测控制层同时跟踪所需工具位置和接触力。 Incremental dynamic inversion compensates disturbance effects while a predictive layer tracks tool position and contact force.
  - 2026 · [欠驱动空中机械臂的接触感知增量模型预测控制 / Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](#p-incmpc)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-predictive) · [返回目录 / Families](#families)

<a id="m-adaptive"></a>

### 自适应补偿与增益调度 / Adaptive compensation and gain scheduling

依据飞行响应更新控制项，或预先整定多套增益，再按构型与载荷在工作点间切换或插值。

Adapt control terms from flight response or interpolate gains pre-tuned at different load and configuration points.

**比较时关注 / What to compare**

检查调度量是预先给定还是在线估计，区分全程跟踪误差和抓取瞬间的恢复。

Check how scheduling variables are obtained and distinguish tracking over a flight from recovery after pickup.

**代表工作 / Representative studies**

- 2025 · [未知动态耦合力下空中机械臂的模块化自适应控制 / Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](#p-q3-yadav-2025)
- 2026 · [面向变化载荷的快速空中操作 / Fast Aerial Manipulation of a Varying Payload](#p-q3-simonyan-2026)
- 2026 · [FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](#p-flyaware)

**关联方法 / Related methods**

- [质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · **组合使用 / Used together**. FlyAware 用抓前视觉估计和抓后反馈更新惯性参数，再调节控制增益。 FlyAware feeds pre-grasp visual estimates and post-grasp updates into gain adaptation.
  - 2026 · [FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation](#p-flyaware)
- [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · **方法对照 / Method comparison**. 模型预测跟踪用滚动时域选择机臂动作，自适应控制随状态误差调整控制增益。两类实验均需区分参考轨迹和实际响应。 Receding-horizon control selects whole-body commands, while adaptive tracking changes gains from tracking errors. Compare both against the prescribed references.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
  - 2025 · [未知动态耦合力下空中机械臂的模块化自适应控制 / Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces](#p-q3-yadav-2025)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-adaptive) · [返回目录 / Families](#families)

<a id="m-cooperative"></a>

### 双臂分工与约束操作 / Bimanual role allocation and constrained interaction

双臂共用飞行基座，一侧可固定工件，另一侧实施扭转、夹持或安装。

Two arms share a flying base. One can stabilize the workpiece while the other grasps, twists or installs a part.

**比较时关注 / What to compare**

检查两臂承担的角色、工件约束，以及接近和工具操作是否由人分别干预。

Identify the role of each arm, environmental constraints and operator involvement in approach and manipulation.

**代表工作 / Representative studies**

- 2026 · [视觉辅助的空中双臂牛油果采摘 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)
- 2020 · [常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations](#p-bimanual20)

**关联方法 / Related methods**

- [多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control](#m-multi) · **方法对照 / Method comparison**. 双臂可在同一机身上分工；两台飞行平台则要协调两套独立运动的基座。抓点之间的位置关系受到不同约束。 Two arms on one base share its motion. Arms on separate vehicles must also coordinate independent bases and their relative tool positions.
  - 2020 · [常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations](#p-bimanual20)
  - 2016 · [多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators](#p-multirobot16)
- [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · **组合使用 / Used together**. 果实位姿以及据此推算的果梗位置，分别给双臂的固定与旋拧动作提供参照。 Fruit pose and the inferred stem location supply distinct spatial references for stabilization and twisting by the two arms.
  - 2026 · [视觉辅助的空中双臂牛油果采摘 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation](#p-avocado)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-cooperative) · [返回目录 / Families](#families)

<a id="m-multi"></a>

### 多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control

给多机设定相互一致的工具轨迹，或在同时抓住物体时，用抓点几何与估计的负载参数协调运输。

Assign consistent tool trajectories across vehicles or coordinate a shared load using grasp geometry and estimated load properties.

**比较时关注 / What to compare**

分别检查是否真的共享物体、是否测量内力，以及单机反馈与集中规划如何分工。

Check actual object sharing, internal-force measurements and the division between local feedback and central planning.

**代表工作 / Representative studies**

- 2016 · [多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators](#p-multirobot16)
- 2021 · [任意质心载荷的多空中机械臂协同估计与控制 / Estimation and Control of Cooperative Aerial Manipulators for a Payload with an Arbitrary Center-of-Mass](#p-q3-lee-kim-2021)

**关联方法 / Related methods**

- [质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · **组合使用 / Used together**. 多机抓住同一物体时，抓点之间的相对几何为质量和质心辨识提供约束。 When aircraft grasp one object, the relative grasp geometry constrains payload mass and center-of-mass estimation.
  - 2021 · [任意质心载荷的多空中机械臂协同估计与控制 / Estimation and Control of Cooperative Aerial Manipulators for a Payload with an Arbitrary Center-of-Mass](#p-q3-lee-kim-2021)
- [任务优先级与冗余运动分配 / Task priorities and redundancy resolution](#m-priority) · **组合使用 / Used together**. 多机上层协调各个末端参考，各机再用零空间优先级把参考分配到本机的机身与手臂。 A central layer coordinates tool references. Each vehicle uses null-space priorities to allocate its reference between its own base and arm.
  - 2016 · [多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators](#p-multirobot16)
- [双臂分工与约束操作 / Bimanual role allocation and constrained interaction](#m-cooperative) · **方法对照 / Method comparison**. 双臂可在同一机身上分工；两台飞行平台则要协调两套独立运动的基座。抓点之间的位置关系受到不同约束。 Two arms on one base share its motion. Arms on separate vehicles must also coordinate independent bases and their relative tool positions.
  - 2020 · [常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations](#p-bimanual20)
  - 2016 · [多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators](#p-multirobot16)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-multi) · [返回目录 / Families](#families)

<a id="m-barrier"></a>

### 控制屏障函数与安全约束 / Control barrier functions and safety constraints

以屏障函数限制临近障碍时允许的状态变化，并结合各桨推力约束修正跟踪指令。

Barrier conditions restrict motion near obstacles, and per-rotor thrust limits constrain the tracking action.

**比较时关注 / What to compare**

需核对障碍物从哪里观测、约束在何种状态下可行，及实飞是否依赖外部动捕。

Check how obstacles are observed, the domain of feasibility and any reliance on motion capture.

**代表工作 / Representative studies**

- 2026 · [空中操作的全身运动规划与安全约束控制 / Whole-body motion planning and safety-critical control for aerial manipulation](#p-yang2025safety)

**关联方法 / Related methods**

- [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · **组合使用 / Used together**. 预先优化的无碰路径需要跟踪执行，控制屏障条件可在执行层继续限制危险动作。 An optimized collision-free plan still requires control. Barrier conditions constrain tracking actions during execution.
  - 2026 · [空中操作的全身运动规划与安全约束控制 / Whole-body motion planning and safety-critical control for aerial manipulation](#p-yang2025safety)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-barrier) · [返回目录 / Families](#families)

<a id="f-contact"></a>

## 接触与力控制 / Contact and force control

接触使机器人和环境形成力学联系。怎样限制冲击、维持压力、滑动或有目的地激发运动？

How can a robot limit impact, regulate pressure, slide or excite a structure during contact?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-contact)

**分支内导航 / Methods in this family**

- [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force)
- [阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance)
- [受控激振与结构响应 / Controlled excitation and structural response](#m-excitation)
- [接触静力平衡与可施力方向 / Contact equilibrium and attainable force directions](#m-force-balance)

<a id="m-force"></a>

### 方向力控制与力位混合控制 / Directional force and hybrid force–motion control

沿接触法向调节压力，沿切向或其他自由方向跟踪运动，支持贴壁滑动和接触检测。

Regulate normal force while tracking motion along tangent or unconstrained directions for sliding or inspection.

**比较时关注 / What to compare**

区分传感器直接测力与间接估力，并检查指定力方向是否可实现。

Distinguish measured and inferred force and check feasibility of the commanded wrench.

**代表工作 / Representative studies**

- 2021 · [全驱动飞行器接触检查的主动交互力控制 / Active Interaction Force Control for Contact-Based Inspection With a Fully Actuated Aerial Vehicle](#p-forceaxis21)
- 2026 · [欠驱动空中机械臂的接触感知增量模型预测控制 / Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator](#p-incmpc)
- 2025 · [用于推压滑动检测的空中机械臂力觉与视觉共享控制 / Semi-autonomous unmanned aerial manipulator teleoperation for push-and-slide inspection using parallel force/vision control](#p-slidevision25)
- 2026 · [外界扰动下空中交互的图像反馈与接触力控制 / Robust image-based control for aerial interaction under external disturbances](#p-robustimage26)
- 2024 · [基于触觉反馈的空中交互 / Aerial Interaction with Tactile Sensing](#p-tactileair24)

**关联方法 / Related methods**

- [触觉成像与离散接触检测 / Optical tactile sensing and discrete contact detection](#m-tactile) · **组合使用 / Used together**. 触觉信息可以进入力控制闭环；只有二值接触的系统能确认触碰，但不能直接读出力值。 Tactile measurements can close a force loop. Binary contacts establish touch without directly measuring force magnitude.
  - 2024 · [基于触觉反馈的空中交互 / Aerial Interaction with Tactile Sensing](#p-tactileair24)
  - 2026 · [集成柔性触觉感受器的仿人手空中栖息 / Aerial tactile perching via an anthropomorphic hand with embodied soft tactile receptors](#p-tactileperch26)
- [双边遥操作与力觉回传 / Bilateral teleoperation and haptic feedback](#m-haptics) · **组合使用 / Used together**. 双边遥操作将接触反馈送回操作者，本地力控同时维持与表面的接触。 In bilateral teleoperation, local control maintains contact while interaction feedback returns to the operator.
  - 2021 · [采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control](#p-bilateral21)
- [阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · **组合使用 / Used together**. 一个系统可沿选定轴直接闭环控力，同时在其他方向设置顺应性。阻抗／导纳设计还决定机身和手臂如何响应接触扰动。 A selected axis can use direct force feedback while other directions remain compliant. Impedance or admittance determines how the body and arm respond.
  - 2021 · [全驱动飞行器接触检查的主动交互力控制 / Active Interaction Force Control for Contact-Based Inspection With a Fully Actuated Aerial Vehicle](#p-forceaxis21)
  - 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
- [接触静力平衡与可施力方向 / Contact equilibrium and attainable force directions](#m-force-balance) · **组合使用 / Used together**. 给定方向的作用力必须与机身倾角、臂构型及推力方向相容。静力模型给出可实现条件，力反馈用于跟踪参考。 The desired force must agree with thrust direction, body tilt and arm configuration. Static balance supplies a feasibility condition for force tracking.
  - 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)
- [图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · **组合使用 / Used together**. 同一作业同时使用图像反馈保持可见和对准，并利用力反馈跟踪与表面的接触。 Image feedback maintains visibility or alignment while an interaction loop tracks surface contact in the same task.
  - 2026 · [外界扰动下空中交互的图像反馈与接触力控制 / Robust image-based control for aerial interaction under external disturbances](#p-robustimage26)
  - 2026 · [接触感知机载估计与混合控制的空中操作 / Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control](#p-contactvio)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-force) · [返回目录 / Families](#families)

<a id="m-impedance"></a>

### 阻抗、导纳与无源交互 / Impedance, admittance and passive interaction

设定力与运动之间的期望关系，或显式管理交互能量，以减轻接触瞬间的冲击与振荡。

Shape the force–motion relation or explicitly manage interaction energy to moderate impact and oscillations.

**比较时关注 / What to compare**

不同论文可能控制机身、手臂或两者，比较传感器、弹性元件及稳定性条件。

Compare controlled subsystems, sensors, mechanical compliance and stability assumptions.

**代表工作 / Representative studies**

- 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
- 2018 · [基于无源性的空中机械臂顺应控制 / Passive Compliance Control of Aerial Manipulators](#p-passive18)
- 2021 · [全驱动飞行器接触检查的主动交互力控制 / Active Interaction Force Control for Contact-Based Inspection With a Fully Actuated Aerial Vehicle](#p-forceaxis21)
- 2021 · [采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control](#p-bilateral21)

**关联方法 / Related methods**

- [软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · **方法对照 / Method comparison**. 材料和关节产生的顺应性与控制器规定的力位关系能够并存，阅读时需辨别二者的作用。 Material and joint compliance can coexist with a controlled force–motion relation. Trace their separate roles.
  - 2025 · [面向杂乱与受限环境的灵巧柔顺空中连续体机械臂 / A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments](#p-peng2025continuum)
  - 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
- [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · **组合使用 / Used together**. 一个系统可沿选定轴直接闭环控力，同时在其他方向设置顺应性。阻抗／导纳设计还决定机身和手臂如何响应接触扰动。 A selected axis can use direct force feedback while other directions remain compliant. Impedance or admittance determines how the body and arm respond.
  - 2021 · [全驱动飞行器接触检查的主动交互力控制 / Active Interaction Force Control for Contact-Based Inspection With a Fully Actuated Aerial Vehicle](#p-forceaxis21)
  - 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
- [受控激振与结构响应 / Controlled excitation and structural response](#m-excitation) · **方法对照 / Method comparison**. 一种控制调节接触中的顺应运动，另一种通过反馈激励树体振动。两者的指标分别关注接触响应和结构振幅。 One strategy regulates compliant contact, while another deliberately sustains oscillation in a tree. Compare contact response with structural vibration amplitude.
  - 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
  - 2025 · [飞行机械臂对树体的受控振动激励 / Controlled Shaking of Trees With an Aerial Manipulator](#p-shaking)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-impedance) · [返回目录 / Families](#families)

<a id="m-excitation"></a>

### 受控激振与结构响应 / Controlled excitation and structural response

抓持柔性结构后持续施加激励，利用结构响应调节振幅或频率。

Apply excitation through a grasped flexible structure and regulate the motion using its response.

**比较时关注 / What to compare**

记录抓点、结构与环境的连接方式，以及测量对象是结构振幅还是机体偏移。

Record grasp position, environmental anchoring and whether structure vibration or base displacement was measured.

**代表工作 / Representative studies**

- 2025 · [飞行机械臂对树体的受控振动激励 / Controlled Shaking of Trees With an Aerial Manipulator](#p-shaking)

**关联方法 / Related methods**

- [阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · **方法对照 / Method comparison**. 一种控制调节接触中的顺应运动，另一种通过反馈激励树体振动。两者的指标分别关注接触响应和结构振幅。 One strategy regulates compliant contact, while another deliberately sustains oscillation in a tree. Compare contact response with structural vibration amplitude.
  - 2024 · [利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation](#p-q3-mcarthur-2024)
  - 2025 · [飞行机械臂对树体的受控振动激励 / Controlled Shaking of Trees With an Aerial Manipulator](#p-shaking)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-excitation) · [返回目录 / Families](#families)

<a id="m-force-balance"></a>

### 接触静力平衡与可施力方向 / Contact equilibrium and attainable force directions

从推力、重力与接触反力的力矩平衡推导给定机身姿态和臂构型下可实现的接触条件。

Balance thrust, gravity and contact reactions to derive attainable contact conditions for a given body pose and arm configuration.

**比较时关注 / What to compare**

区分静态平衡约束和带速度、摩擦、冲击时的实际力跟踪表现。

Separate static feasibility from measured tracking under motion, friction and impacts.

**代表工作 / Representative studies**

- 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)

**关联方法 / Related methods**

- [推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work](#m-thrust) · **方法对照 / Method comparison**. 同一表面法向力在单向推力与可改变推力方向的机体上，满足平衡所需的姿态不同。 The attitude needed to balance a surface-normal force changes when thrust can be redirected.
  - 2019 · [面向接触式检测的全向空中操作平台 / An Omnidirectional Aerial Manipulation Platform for Contact-Based Inspection](#p-bodie2019inspection)
  - 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)
- [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · **组合使用 / Used together**. 给定方向的作用力必须与机身倾角、臂构型及推力方向相容。静力模型给出可实现条件，力反馈用于跟踪参考。 The desired force must agree with thrust direction, body tilt and arm configuration. Static balance supplies a feasibility condition for force tracking.
  - 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)
- [机械配平与外部支撑 / Mechanical balancing and external support](#m-support) · **方法对照 / Method comparison**. 单轮支撑改变了可提供的外部反力；给定表面上的接触静力模型则求解该反力与机身姿态、推力之间的平衡。 A wheel introduces an external support reaction. An equilibrium model relates a contact reaction to attitude and thrust for a specified surface.
  - 2024 · [AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](#p-aircrab24)
  - 2023 · [单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors](#p-hui2023equilibrium)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-force-balance) · [返回目录 / Families](#families)

<a id="f-demonstration"></a>

## 遥操作与模仿学习 / Teleoperation and imitation learning

操作者提供什么信号，机器人承担哪部分执行，示范又怎样变成可复用的自主策略？

Which signals come from the operator, what does the robot execute locally, and how do demonstrations become reusable policies?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-demonstration)

**分支内导航 / Methods in this family**

- [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop)
- [双边遥操作与力觉回传 / Bilateral teleoperation and haptic feedback](#m-haptics)
- [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation)
- [跨本体示范与控制引导采样 / Cross-embodiment demonstrations and control-guided sampling](#m-guided)

<a id="m-teleop"></a>

### 末端遥操作与共享控制 / Tool-space teleoperation and shared control

操作者给出工具运动或接触任务，由本地控制器补足机臂分配、保持可见或调节接触力。

The operator specifies tool motion or interaction while local controllers handle base–arm allocation, visibility or force.

**比较时关注 / What to compare**

标明哪些自由度和阶段由人指挥，哪些实际实现了策略自主执行。

Identify operator-controlled axes and phases versus autonomously executed policy actions.

**代表工作 / Representative studies**

- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- 2025 · [用于推压滑动检测的空中机械臂力觉与视觉共享控制 / Semi-autonomous unmanned aerial manipulator teleoperation for push-and-slide inspection using parallel force/vision control](#p-slidevision25)
- 2025 · [无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments](#p-pipecontact25)

**关联方法 / Related methods**

- [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · **组合使用 / Used together**. Flying Hand 的遥操作数据和策略执行共用末端动作接口，因此可以逐步检查人机之间的交接。 Flying Hand shares the tool interface between teleoperated data collection and policy execution.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- [双边遥操作与力觉回传 / Bilateral teleoperation and haptic feedback](#m-haptics) · **组合使用 / Used together**. 操作者向飞行器发送运动或力参考，平台把自由飞行时的运动反馈或接触时的力反馈回传到主端。 The operator issues motion or force references. Vehicle motion in free flight and force in contact are fed back to the master.
  - 2021 · [采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control](#p-bilateral21)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-teleop) · [返回目录 / Families](#families)

<a id="m-haptics"></a>

### 双边遥操作与力觉回传 / Bilateral teleoperation and haptic feedback

主端向飞行器发送动作，机器人将接触反馈传回操作者，使人能感知远端的相互作用。

The operator sends commands while robot-side interaction feeds back to a haptic interface.

**比较时关注 / What to compare**

检查回传量在自由飞行和接触时分别表示什么，以及远端用被动工具还是关节臂。

Check what the return signal encodes in flight and contact and whether the tool is passive or articulated.

**代表工作 / Representative studies**

- 2021 · [采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control](#p-bilateral21)

**关联方法 / Related methods**

- [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · **组合使用 / Used together**. 双边遥操作将接触反馈送回操作者，本地力控同时维持与表面的接触。 In bilateral teleoperation, local control maintains contact while interaction feedback returns to the operator.
  - 2021 · [采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control](#p-bilateral21)
- [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop) · **组合使用 / Used together**. 操作者向飞行器发送运动或力参考，平台把自由飞行时的运动反馈或接触时的力反馈回传到主端。 The operator issues motion or force references. Vehicle motion in free flight and force in contact are fed back to the master.
  - 2021 · [采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control](#p-bilateral21)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-haptics) · [返回目录 / Families](#families)

<a id="m-imitation"></a>

### 视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations

从图像和所记录的示范学习工具动作序列，再用机体控制器跟踪策略给出的参考。

Learn tool action sequences from images and demonstrations, then execute the resulting reference with an embodiment controller.

**比较时关注 / What to compare**

核对示范来自机器人、手持设备还是仿真，区分示范者完成任务与策略自主复现。

Check demonstration source and distinguish demonstrated tasks from autonomous rollouts.

**代表工作 / Representative studies**

- 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

**关联方法 / Related methods**

- [面向操作的机体定位与接触约束 / Localization with onboard and contact observations](#m-ego) · **组合使用 / Used together**. Zhan 等将机载定位与室内学得的轨迹策略结合，改变部署环境时仍复用工具动作接口。 Zhan and colleagues combine onboard localization with an indoor-trained policy while retaining the same tool action interface outdoors.
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)
- [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop) · **组合使用 / Used together**. Flying Hand 的遥操作数据和策略执行共用末端动作接口，因此可以逐步检查人机之间的交接。 Flying Hand shares the tool interface between teleoperated data collection and policy execution.
  - 2025 · [Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning](#p-flyinghand)
- [跨本体示范与控制引导采样 / Cross-embodiment demonstrations and control-guided sampling](#m-guided) · **组合使用 / Used together**. 手持示范训练视觉扩散策略，部署到飞行平台时，控制器给出的跟踪代价进一步调整同一策略的动作样本。 Handheld demonstrations train the diffusion policy. During airborne deployment, controller tracking costs steer that policy’s action samples.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [物理约束引导的生成策略 / Physics-guided generative policies](#m-physics) · **组合使用 / Used together**. 同一扩散策略先从动作示范拟合，再在推理时利用飞行器可跟踪的运动范围引导采样。 The diffusion policy is learned from demonstrations, and then its action sampling is steered by the trackability of the target aircraft.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-imitation) · [返回目录 / Families](#families)

<a id="m-guided"></a>

### 跨本体示范与控制引导采样 / Cross-embodiment demonstrations and control-guided sampling

利用手持夹爪示范训练策略，在生成动作时将目标飞行平台的跟踪代价反馈给扩散过程。

Train on handheld demonstrations and feed tracking costs of the target aircraft into diffusion during action generation.

**比较时关注 / What to compare**

核对引导是否需要可微控制器、环境定位，以及哪些轨迹在具体平台上实际执行。

Check the need for a differentiable controller and external localization, and which trajectories reached hardware.

**代表工作 / Representative studies**

- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

**关联方法 / Related methods**

- [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · **组合使用 / Used together**. UMI-on-Air 将模型预测控制的跟踪代价送回扩散采样，使生成的参考随本体性能改变。 UMI-on-Air feeds predictive tracking costs back into diffusion, making references depend on the target robot.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [物理约束引导的生成策略 / Physics-guided generative policies](#m-physics) · **方法对照 / Method comparison**. 两者都调节生成动作，UMI-on-Air 指导扩散的量是跟踪代价，机腹夹爪的 π 策略使用载荷约束。 Both adjust generated actions. UMI-on-Air uses tracking cost whereas the body-mounted gripper policy uses payload constraints.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · **组合使用 / Used together**. 手持示范训练视觉扩散策略，部署到飞行平台时，控制器给出的跟踪代价进一步调整同一策略的动作样本。 Handheld demonstrations train the diffusion policy. During airborne deployment, controller tracking costs steer that policy’s action samples.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-guided) · [返回目录 / Families](#families)

<a id="f-learning"></a>

## 强化学习、生成策略与任务分解 / Reinforcement learning, generative policies and task decomposition

奖励、示范和任务程序如何形成机体与手臂可执行的行为？

How do rewards, demonstrations and task programs give rise to executable aerial behavior?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-learning)

**分支内导航 / Methods in this family**

- [奖励驱动的机臂全身控制 / Reward-trained whole-body control](#m-rl)
- [特权教师与视觉学生蒸馏 / Privileged teachers and visual student policies](#m-teacher)
- [物理约束引导的生成策略 / Physics-guided generative policies](#m-physics)
- [场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program)

<a id="m-rl"></a>

### 奖励驱动的机臂全身控制 / Reward-trained whole-body control

用任务奖励在仿真中训练策略，将末端目标映射为机体与关节指令，并由内环跟踪。

Train policies against task rewards to map tool targets into base and joint commands tracked by an inner loop.

**比较时关注 / What to compare**

比较策略的观测、动作接口与内环补偿能力，并单独核查真机载荷条件。

Compare observations, action interface and inner-loop compensation, then check physical payload tests.

**代表工作 / Representative studies**

- 2026 · [基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning](#p-q3-deshmukh-2026)
- 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

**关联方法 / Related methods**

- [未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation](#m-residual) · **组合使用 / Used together**. Pratap Singh 等的学习外环产生联合动作，内环估计执行期间出现的未知动力学误差。 In Pratap Singh and colleagues’ design, the learned outer loop requests joint action while the inner estimator compensates dynamics errors.
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [特权教师与视觉学生蒸馏 / Privileged teachers and visual student policies](#m-teacher) · **组合使用 / Used together**. 教师用特权状态和奖励学习抓取，学生再依赖腕部、机身点云和本体反馈复现动作；两阶段共享同一机臂任务。 A teacher learns the grasp from rewards and privileged states. A student reproduces it using body and wrist point clouds and proprioception.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-rl) · [返回目录 / Families](#families)

<a id="m-teacher"></a>

### 特权教师与视觉学生蒸馏 / Privileged teachers and visual student policies

先让教师策略读取仿真完整状态，再训练仅依赖可部署观测及历史的学生复现行为。

Distill a teacher with access to simulator state into a student restricted to deployable observations and history.

**比较时关注 / What to compare**

检查学生仍使用的状态量，区分仿真锁定物体、原生接触和真机保持抓持。

Check student inputs and distinguish virtual attachment, native contact and physical grasp retention.

**代表工作 / Representative studies**

- 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

**关联方法 / Related methods**

- [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · **方法对照 / Method comparison**. 策略蒸馏传递的是教师行为；专家轨迹生成管线还能产生带阶段标签、供多种下游策略复用的数据。 Distillation transfers teacher behavior, while expert-data pipelines can also export labeled trajectories for different downstream policies.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [奖励驱动的机臂全身控制 / Reward-trained whole-body control](#m-rl) · **组合使用 / Used together**. 教师用特权状态和奖励学习抓取，学生再依赖腕部、机身点云和本体反馈复现动作；两阶段共享同一机臂任务。 A teacher learns the grasp from rewards and privileged states. A student reproduces it using body and wrist point clouds and proprioception.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-teacher) · [返回目录 / Families](#families)

<a id="m-physics"></a>

### 物理约束引导的生成策略 / Physics-guided generative policies

在动作生成过程中引入平台跟踪代价或载荷物理约束，调整扩散或流匹配给出的动作样本。

Shape diffusion or flow-based action samples with platform tracking costs or payload constraints during generation.

**比较时关注 / What to compare**

辨别引导来自轨迹可跟踪性还是载荷约束；两种系统采用的操作机构不同。

Identify guidance from trackability versus payload physics, and compare the physical end effectors.

**代表工作 / Representative studies**

- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)

**关联方法 / Related methods**

- [跨本体示范与控制引导采样 / Cross-embodiment demonstrations and control-guided sampling](#m-guided) · **方法对照 / Method comparison**. 两者都调节生成动作，UMI-on-Air 指导扩散的量是跟踪代价，机腹夹爪的 π 策略使用载荷约束。 Both adjust generated actions. UMI-on-Air uses tracking cost whereas the body-mounted gripper policy uses payload constraints.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · **组合使用 / Used together**. 同一扩散策略先从动作示范拟合，再在推理时利用飞行器可跟踪的运动范围引导采样。 The diffusion policy is learned from demonstrations, and then its action sampling is steered by the trackability of the target aircraft.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers](#m-vla-gripper) · **组合使用 / Used together**. π, But Make It Fly 将载荷约束加入动作采样，影响的是抓起物体时给飞控的动作，而语言条件与机腹夹爪接口仍由同一策略使用。 In π, But Make It Fly, payload-aware sampling shapes the actions passed to flight control while the same policy uses language and a body-mounted gripper interface.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-physics) · [返回目录 / Families](#families)

<a id="m-task-program"></a>

### 场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution

将语言任务拆成局部作业。系统可从场景图选择地点，依据实时画面调用技能，或生成探查程序并根据执行反馈修改。

Decompose a language task into local operations. Systems select sites from a scene graph, call skills from visual observations or generate and revise probing programs after execution.

**比较时关注 / What to compare**

比较环境地图的来源、失败后的反馈时机，以及真机测试覆盖了哪些子任务。

Check the source of the map, timing of failure feedback and subtasks tested on hardware.

**代表工作 / Representative studies**

- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

**关联方法 / Related methods**

- [语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · **组合使用 / Used together**. 场景图可以先选作业点，然后局部语言策略在该点连续控制机体和关节。 A scene graph can select a worksite, where a local language-conditioned policy issues continuous base and arm actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · **方法对照 / Method comparison**. 语言模型在执行时调用离散技能，专家数据生成器也可编排技能，但后者的直接产物是供另一策略学习的轨迹。 A language model can call skills during execution. An expert generator also composes skills, but its immediate output is training trajectories for another policy.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · **组合使用 / Used together**. AERMANI-VLM 先选下一项离散技能，再用掩膜与深度给出抓取或放置位置，控制器据此执行。 AERMANI-VLM selects a discrete skill, then grounds a grasp or placement in segmentation and depth for the controller.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-program) · [返回目录 / Families](#families)

<a id="f-aerial-vla"></a>

## 低空作业与空中操作 VLA / VLAs for low-altitude work and aerial manipulation

视觉与指令进入策略后，输出的是飞行位移、云台动作、夹爪开闭，还是机身与关节的联合动作？各论文卡片标明实际控制对象和验证条件。

Given vision and instructions, does a policy produce flight increments, gimbal actions, a gripper command or coordinated base and arm actions? Paper cards identify what was actually controlled and tested.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-aerial-vla)

**分支内导航 / Methods in this family**

- [语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla)
- [飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers](#m-vla-gripper)
- [指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight)
- [面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing](#m-vla-view)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation)

<a id="m-vla"></a>

### 语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding

把指令、观测及本体状态映射为机臂动作。可共同预测，也可先解码手臂，再以其特征生成飞行动作。

Map language, observations and robot state to base and arm actions jointly or via an arm-conditioned flight decoder.

**比较时关注 / What to compare**

比较动作坐标系、同步方式、底层执行器和用于报告结果的任务集合。

Check frames, synchronization, low-level execution and which task set supports the reported results.

**代表工作 / Representative studies**

- 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)

**关联方法 / Related methods**

- [场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program) · **组合使用 / Used together**. 场景图可以先选作业点，然后局部语言策略在该点连续控制机体和关节。 A scene graph can select a worksite, where a local language-conditioned policy issues continuous base and arm actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers](#m-vla-gripper) · **方法对照 / Method comparison**. 机腹夹爪可用飞行器运动把夹爪送到目标；带关节臂的策略还要分配机体与手臂动作。三种工作的输出自由度与实机证据不同。 Body-mounted grippers rely on base motion for reach. With an articulated arm, the policy can allocate motion to the joints as well. Compare output dimensions and hardware evidence.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · **组合使用 / Used together**. AIR-VLA+ 在 AIR-VLA 任务上检验级联动作解码。基准给出比较所用的指令与场景，模型定义怎样分配机臂动作。 AIR-VLA+ tests its cascaded action decoder on AIR-VLA. The benchmark defines instructions and scenarios, while the decoder specifies how actions are allocated.
  - 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement](#m-vlm-placement) · **方法对照 / Method comparison**. 一种方法让模型给出放置后的视觉目标，再规划三维轨迹；另一种让局部策略直接预测机身、关节和夹爪动作。 One system predicts a visual goal and plans a 3D path. The other directly decodes local base, joint and gripper action chunks.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla) · [返回目录 / Families](#families)

<a id="m-vla-gripper"></a>

### 飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers

用图像和语言确定抓取动作。较小的动作接口只判断夹爪开闭，较大的接口还给出供飞控跟踪的相对位姿及夹爪动作。

Images and language specify the grasp. Interfaces range from a binary gripper decision to a relative tool pose plus a gripper command tracked by flight control.

**比较时关注 / What to compare**

看夹爪是否固定在机腹，动作是否接入实机闭环；预测对一次开闭与成功完成一次空中取放需要不同证据。

Check how the gripper is mounted and whether its policy was in the physical loop. Command accuracy and complete aerial pick-and-place are different endpoints.

**代表工作 / Representative studies**

- 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

**关联方法 / Related methods**

- [语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · **方法对照 / Method comparison**. 机腹夹爪可用飞行器运动把夹爪送到目标；带关节臂的策略还要分配机体与手臂动作。三种工作的输出自由度与实机证据不同。 Body-mounted grippers rely on base motion for reach. With an articulated arm, the policy can allocate motion to the joints as well. Compare output dimensions and hardware evidence.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [物理约束引导的生成策略 / Physics-guided generative policies](#m-physics) · **组合使用 / Used together**. π, But Make It Fly 将载荷约束加入动作采样，影响的是抓起物体时给飞控的动作，而语言条件与机腹夹爪接口仍由同一策略使用。 In π, But Make It Fly, payload-aware sampling shapes the actions passed to flight control while the same policy uses language and a body-mounted gripper interface.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · **方法对照 / Method comparison**. 飞到目标附近与夹爪在正确时刻闭合需要不同的输出。对照两篇工作的实飞结果时，可查清实际进入飞行闭环的是哪项动作。 Arriving near an object and closing the gripper at the right instant require different outputs. Compare which decisions actually reached the physical flight loop.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment](#p-aerovlaplusxu26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-gripper) · [返回目录 / Families](#families)

<a id="m-vla-flight"></a>

### 指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping

用机载或俯视图像、目标指令及历史预测下一段位移、航点或停止动作。有的策略在目标含糊时先发问。

Images, language goals and history condition the next displacement, waypoint or stop signal. Dialogue policies can request clarification before moving.

**比较时关注 / What to compare**

核对停止触发后的动作、到达容差和人工确认。下降到目标上方悬停、落地与接触物体是不同的任务终点。

Check the stop action, arrival tolerance and human supervision. A hover above a target, touchdown and object contact are distinct endpoints.

**代表工作 / Representative studies**

- 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
- 2026 · [AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment](#p-aerovlaplusxu26)
- 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- 2026 · [AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue](#p-aerialdialogue26)

**关联方法 / Related methods**

- [面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing](#m-vla-view) · **方法对照 / Method comparison**. 到达策略输出机体位移与停止信号；主动观察或构图还需要控制相机朝向，同一飞行位置可以产生不同的作业结果。 Arrival policies predict vehicle motion and stopping. Observation and framing also depend on camera orientation at that position.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · **组合使用 / Used together**. HUGE-Bench 的目标接近、道路和建筑巡检采用不同终点与过程指标。读策略结果时可沿此边查看每个指标实际测了什么。 HUGE-Bench evaluates target approach, road and building inspection using task-specific stages and endpoints.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers](#m-vla-gripper) · **方法对照 / Method comparison**. 飞到目标附近与夹爪在正确时刻闭合需要不同的输出。对照两篇工作的实飞结果时，可查清实际进入飞行闭环的是哪项动作。 Arriving near an object and closing the gripper at the right instant require different outputs. Compare which decisions actually reached the physical flight loop.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment](#p-aerovlaplusxu26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-flight) · [返回目录 / Families](#families)

<a id="m-vla-view"></a>

### 面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing

由问题、观测指令或构图要求生成机体和相机的动作序列，下一帧观测再进入策略。

A question, observation instruction or framing request determines vehicle and camera actions, with subsequent views fed back to the policy.

**比较时关注 / What to compare**

检查是否分别控制云台和机体，以及任务以获取问题所需信息、满足画面构图还是到达位置计分。

Check independent gimbal and vehicle control, and whether evaluation measures information acquisition, framing or arrival.

**代表工作 / Representative studies**

- 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
- 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)

**关联方法 / Related methods**

- [指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · **方法对照 / Method comparison**. 到达策略输出机体位移与停止信号；主动观察或构图还需要控制相机朝向，同一飞行位置可以产生不同的作业结果。 Arrival policies predict vehicle motion and stopping. Observation and framing also depend on camera orientation at that position.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · **组合使用 / Used together**. UAV-CinePilot 同时给出机体和云台的动作，并分别检查运镜达成、主体在画和指定构图。 UAV-CinePilot pairs vehicle-and-gimbal controls with separate measures of camera motion, subject retention and requested framing.
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection](#m-active) · **方法对照 / Method comparison**. ActiveFly 为回答问题获取视角，AeroGrab 为露出可抓部位改变视角。两者都主动移动相机，选择下一次观察的依据不同。 ActiveFly seeks views that support an answer. AeroGrab seeks views that expose a reachable grasp site. Their criteria for moving the camera differ.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-view) · [返回目录 / Families](#families)

<a id="m-vla-evaluation"></a>

### 空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs

在带图像和语言的空中任务上运行策略，记录其输出层级，并用任务阶段或执行结果检验飞行、操作与指令完成情况。

Evaluate policies on visual, language-conditioned aerial tasks. Record their action interface and score stages of flight, manipulation or instruction fulfillment.

**比较时关注 / What to compare**

先问基准提供了哪些机型，再查实测 VLA 用了哪种构型和动作接口。整套仿真数据与实机个案须分别解读。

Distinguish supported embodiments from those used in reported VLA experiments, and simulated suites from individual hardware checks.

**代表工作 / Representative studies**

- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)

**关联方法 / Related methods**

- [语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · **组合使用 / Used together**. AIR-VLA+ 在 AIR-VLA 任务上检验级联动作解码。基准给出比较所用的指令与场景，模型定义怎样分配机臂动作。 AIR-VLA+ tests its cascaded action decoder on AIR-VLA. The benchmark defines instructions and scenarios, while the decoder specifies how actions are allocated.
  - 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · **组合使用 / Used together**. HUGE-Bench 的目标接近、道路和建筑巡检采用不同终点与过程指标。读策略结果时可沿此边查看每个指标实际测了什么。 HUGE-Bench evaluates target approach, road and building inspection using task-specific stages and endpoints.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing](#m-vla-view) · **组合使用 / Used together**. UAV-CinePilot 同时给出机体和云台的动作，并分别检查运镜达成、主体在画和指定构图。 UAV-CinePilot pairs vehicle-and-gimbal controls with separate measures of camera motion, subject retention and requested framing.
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · **组合使用 / Used together**. AeroManip-VLA 将强化学习子技能与任务规则合成的示范用于策略评测，轨迹上的事件还能把失败定位到具体阶段。 AeroManip-VLA evaluates policies using demonstrations generated from RL skills and task rules, with events that localize failures to task stages.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [本体、控制与策略的因子化评测 / Factorized embodiment, controller and policy evaluation](#m-modular) · **组合使用 / Used together**. AM-Bench 在可切换本体、控制器和动作接口的仿真中评测包括 π₀ 系列在内的策略，以配对设置分辨系统差异。 AM-Bench tests policies including the π₀ family in a modular simulator with matched embodiment, controller and action-interface conditions.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics) · **组合使用 / Used together**. 导航的终点、操作任务的阶段完成和带语言的综合评分对应不同评测量；这些基准给出了各自的指标定义。 Navigation endpoints, manipulation-stage completion and composite language-task scores quantify different outcomes. Each benchmark defines its own metrics.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-evaluation) · [返回目录 / Families](#families)

<a id="f-evaluation"></a>

## 数据生成与实验评测 / Data generation and evaluation

如何构造示范和对照，区分机构、控制器、感知与任务策略分别造成的差异？

How can demonstrations and comparisons distinguish effects of morphology, control, perception and task policy?

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-evaluation)

**分支内导航 / Methods in this family**

- [台架与实飞分项评测 / Bench-to-flight measurement protocols](#m-bench-hardware)
- [本体、控制与策略的因子化评测 / Factorized embodiment, controller and policy evaluation](#m-modular)
- [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert)
- [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics)

<a id="m-bench-hardware"></a>

### 台架与实飞分项评测 / Bench-to-flight measurement protocols

先测机械臂重复性、跟踪或接触性能，再在机体受支撑、悬空或室外飞行时复测。

Measure repeatability, tracking or contact properties on a rig, then compare with supported, hovering or outdoor operation.

**比较时关注 / What to compare**

保留基座状态、参考动作、计时起点和外部定位条件，避免把轨迹误差等同于任务成功率。

Record base support, reference motion, timing and localization when comparing tracking and task completion.

**代表工作 / Representative studies**

- 2020 · [空中操作的台架与实飞评测协议 / Benchmarks for Aerial Manipulation](#p-benchmark20)
- 2024 · [AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](#p-aircrab24)

**关联方法 / Related methods**

- [机械配平与外部支撑 / Mechanical balancing and external support](#m-support) · **组合使用 / Used together**. AirCrab 的单轮支撑与悬空对照在相同工具任务下揭示了基座支撑条件的影响。 AirCrab compares wheel support and flight on the same tool task to expose the effect of base support.
  - 2024 · [AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel](#p-aircrab24)
- [本体、控制与策略的因子化评测 / Factorized embodiment, controller and policy evaluation](#m-modular) · **方法对照 / Method comparison**. 仿真可独立替换控制器与本体；台架与实飞协议提供检查这些物理差异的独立测量。 Simulation can vary controllers and embodiments independently. Bench and flight protocols measure selected differences on hardware.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2020 · [空中操作的台架与实飞评测协议 / Benchmarks for Aerial Manipulation](#p-benchmark20)
- [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics) · **方法对照 / Method comparison**. 台架和实飞协议测量位置与接触表现，语言任务基准按指令类别报告作业结果。两种测量的分母和任务终点不同。 Hardware protocols measure position and interaction performance, while language-task suites grade instructed outcomes. Their denominators and endpoints differ.
  - 2020 · [空中操作的台架与实飞评测协议 / Benchmarks for Aerial Manipulation](#p-benchmark20)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-bench-hardware) · [返回目录 / Families](#families)

<a id="m-modular"></a>

### 本体、控制与策略的因子化评测 / Factorized embodiment, controller and policy evaluation

固定任务后独立更换本体、控制器或策略，用成对的条件比较定位系统性能差异。

Hold the task fixed and vary the embodiment, controller or policy independently for matched comparisons.

**比较时关注 / What to compare**

核查四种机臂配置和理想末端参照的含义，并区分仿真交叉比较与少量实机验证。

Differentiate the four aerial platforms from the idealized tool reference and hardware checks from simulator comparisons.

**代表工作 / Representative studies**

- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

**关联方法 / Related methods**

- [台架与实飞分项评测 / Bench-to-flight measurement protocols](#m-bench-hardware) · **方法对照 / Method comparison**. 仿真可独立替换控制器与本体；台架与实飞协议提供检查这些物理差异的独立测量。 Simulation can vary controllers and embodiments independently. Bench and flight protocols measure selected differences on hardware.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
  - 2020 · [空中操作的台架与实飞评测协议 / Benchmarks for Aerial Manipulation](#p-benchmark20)
- [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · **组合使用 / Used together**. AM-Bench 在可独立配置机体与控制器的任务中提供脚本专家，能把数据生成条件与待评估策略的配置对应起来。 AM-Bench supplies scripted experts on tasks with configurable platforms and controllers, allowing demonstration conditions to be paired with policy tests.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · **组合使用 / Used together**. AM-Bench 在可切换本体、控制器和动作接口的仿真中评测包括 π₀ 系列在内的策略，以配对设置分辨系统差异。 AM-Bench tests policies including the π₀ family in a modular simulator with matched embodiment, controller and action-interface conditions.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-modular) · [返回目录 / Families](#families)

<a id="m-expert"></a>

### 脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations

在并行仿真中用脚本或学得的子技能生成轨迹，按阶段、接触或成功事件筛选。

Generate simulated trajectories with scripts or learned subskills and filter using contact, stage or success events.

**比较时关注 / What to compare**

检查示范生成在哪些构型运行，下游策略训练和评测用了哪些任务。

Check which embodiments generated demonstrations and which tasks trained and evaluated downstream policies.

**代表工作 / Representative studies**

- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

**关联方法 / Related methods**

- [特权教师与视觉学生蒸馏 / Privileged teachers and visual student policies](#m-teacher) · **方法对照 / Method comparison**. 策略蒸馏传递的是教师行为；专家轨迹生成管线还能产生带阶段标签、供多种下游策略复用的数据。 Distillation transfers teacher behavior, while expert-data pipelines can also export labeled trajectories for different downstream policies.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics) · **组合使用 / Used together**. AeroManip-VLA 生成专家示范时记录事件，后续可用同一事件定义定位策略失败环节。 AeroManip-VLA logs events during expert data generation and reuses event definitions to locate policy failures.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [本体、控制与策略的因子化评测 / Factorized embodiment, controller and policy evaluation](#m-modular) · **组合使用 / Used together**. AM-Bench 在可独立配置机体与控制器的任务中提供脚本专家，能把数据生成条件与待评估策略的配置对应起来。 AM-Bench supplies scripted experts on tasks with configurable platforms and controllers, allowing demonstration conditions to be paired with policy tests.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · **组合使用 / Used together**. AeroManip-VLA 将强化学习子技能与任务规则合成的示范用于策略评测，轨迹上的事件还能把失败定位到具体阶段。 AeroManip-VLA evaluates policies using demonstrations generated from RL skills and task rules, with events that localize failures to task stages.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program) · **方法对照 / Method comparison**. 语言模型在执行时调用离散技能，专家数据生成器也可编排技能，但后者的直接产物是供另一策略学习的轨迹。 A language model can call skills during execution. An expert generator also composes skills, but its immediate output is training trajectories for another policy.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-expert) · [返回目录 / Families](#families)

<a id="m-task-metrics"></a>

### 语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics

按空间、语义或长程指令分组，或标注释放、意外接触等事件，以识别任务在哪一段失败。

Group instructions by spatial, semantic or long-horizon demands, or label events to locate the stage of failure.

**比较时关注 / What to compare**

综合得分、阶段成功率、整次任务成功率有不同分母，跨论文比较时应保留原指标。

Composite scores, stage success and end-to-end success use different denominators. Retain the original metrics.

**代表工作 / Representative studies**

- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

**关联方法 / Related methods**

- [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · **组合使用 / Used together**. AeroManip-VLA 生成专家示范时记录事件，后续可用同一事件定义定位策略失败环节。 AeroManip-VLA logs events during expert data generation and reuses event definitions to locate policy failures.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [台架与实飞分项评测 / Bench-to-flight measurement protocols](#m-bench-hardware) · **方法对照 / Method comparison**. 台架和实飞协议测量位置与接触表现，语言任务基准按指令类别报告作业结果。两种测量的分母和任务终点不同。 Hardware protocols measure position and interaction performance, while language-task suites grade instructed outcomes. Their denominators and endpoints differ.
  - 2020 · [空中操作的台架与实飞评测协议 / Benchmarks for Aerial Manipulation](#p-benchmark20)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · **组合使用 / Used together**. 导航的终点、操作任务的阶段完成和带语言的综合评分对应不同评测量；这些基准给出了各自的指标定义。 Navigation endpoints, manipulation-stage completion and composite language-task scores quantify different outcomes. Each benchmark defines its own metrics.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-metrics) · [返回目录 / Families](#families)

<a id="studies"></a>

## 论文与实验证据 / Studies and experimental evidence

每篇论文只列一次。方法链接可返回对应的分支，原文链接指向期刊、会议、预印本或作者项目页。

Each paper appears once below. Method links lead back to the relevant branches. Source links open the publication or author project page.

<a id="p-carvajal2026hybrid"></a>

### 2026 · 面向静止与运动目标空中抓取的混合仿生视觉伺服 / A hybrid bio-inspired visual servoing strategy for aerial grasping of static and moving targets

Christian P. Carvajal, Víctor H. Andaluz, Flavio Roberti, José Varela-Aldás, Ricardo Carelli · Control Engineering Practice 172, 106967 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1016/j.conengprac.2026.106967>)

**方法 / Method**

将图像特征反馈与相对位姿反馈结合，在飞行接近时兼顾相机能否持续看见目标及夹爪能否完成对准。

A hybrid of image-based and position-based visual servoing maintains visibility during approach and aligns the gripper to the target.

**实验证据 / Evidence** · 真机实验 / Hardware

作者在实体平台验证静止与移动地面目标的抓取。

The authors evaluated grasps of stationary and moving ground targets on hardware.

[图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-carvajal2026hybrid)

<a id="p-activefly26"></a>

### 2026 · ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception

Weichen Zhang et al. · arXiv:2607.10180 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2607.10180>)

**方法 / Method**

视觉语言模型根据问题与初始画面生成观察计划，VLA 根据计划、当前图像和机体状态输出细粒度机体与云台动作，再用取得的观测序列作答。

A VLM plans an observation from a question and initial image. A VLA uses the plan, current view and UAV state to control the aircraft and gimbal, then the accumulated views support the answer.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

基准同时收录仿真与室内外实采轨迹，并分别评估问答、观察行为规划和细粒度控制。作者还在地面计算与飞行器协作的真机系统上部署了 ActiveFly。

Simulation and real indoor/outdoor trajectories support separate evaluations of answering, observation planning and motion control. The authors also deployed ActiveFly on a physical UAV with ground–air collaborative computation.

[面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing](#m-vla-view) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-activefly26)

<a id="p-zhanwild"></a>

### 2026 · 机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control

Yuanzhu Zhan et al. · arXiv:2609.30521 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.30521>)

**方法 / Method**

室内示范训练的扩散策略给出工具运动，机载激光惯性里程计和全身预测控制器支持户外执行。

An indoor-trained diffusion policy proposes tool motion, with onboard lidar–inertial odometry and whole-body predictive control for outdoor execution.

**实验证据 / Evidence** · 真机实验 / Hardware

实体平台的插入任务包括五次室内与三次室外试验。

The physical insertion evaluation includes five indoor and three outdoor trials.

[面向操作的机体定位与接触约束 / Localization with onboard and contact observations](#m-ego) · [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-zhanwild)

<a id="p-contactvio"></a>

### 2026 · 接触感知机载估计与混合控制的空中操作 / Aerial Manipulation with Contact-Aware Onboard Perception and Hybrid Control

Zhan et al. · IEEE ICRA · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA57385.2026.11696434>)

**方法 / Method**

探针接触固定表面时向视觉惯性估计加入接触一致性因子，并借助图像伺服与力／运动混合控制跟踪接触力。

Contact-consistency factors augment visual–inertial estimation during contact, and image servoing with hybrid force–motion control regulates surface interaction.

**实验证据 / Evidence** · 真机实验 / Hardware

实验用固定探针进行实物表面接近和稳力保持，接触阶段比较了加入一致性因子前后的速度估计。

Physical approach and force-holding trials used a rigid probe and compared contact-phase velocity estimates with and without contact factors.

[面向操作的机体定位与接触约束 / Localization with onboard and contact observations](#m-ego) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-contactvio)

<a id="p-tactileperch26"></a>

### 2026 · 集成柔性触觉感受器的仿人手空中栖息 / Aerial tactile perching via an anthropomorphic hand with embodied soft tactile receptors

Anton Bredenbeck, Anish Jadoenathmisier, Salua Hamaza · npj Robotics · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1038/s44182-026-00109-9>)

**方法 / Method**

在柔顺手指上嵌入二值触觉传感器，利用不同指节的接触状态修正飞行位置并判断栖息抓持是否稳定。

Binary sensors in a compliant hand use contact patterns to adjust vehicle alignment and assess whether a perching grasp is stable.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真改变栖息物形状与位姿误差，另有 26 次实物栖息试验检验对有误差的初始位姿估计的适应。

Simulations varied support geometry and pose error, and 26 physical perching trials tested robustness to corrupted pose estimates.

[触觉成像与离散接触检测 / Optical tactile sensing and discrete contact detection](#m-tactile) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-tactileperch26)

<a id="p-aerialdialogue26"></a>

### 2026 · AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue

Jinyu Chen, Hongyu Li, Zongheng Tang, Xiaoduo Li, Wenjun Wu, Si Liu · AAAI 2026 · 会议 / Conference · [原文 / Primary source](<https://ojs.aaai.org/index.php/AAAI/article/view/38878>)

**方法 / Method**

融合带地理位置的历史俯视观测与对话，根据估计的任务进度决定继续移动或发问，导航动作预测三维航点增量。

A georegistered history of overhead observations and dialogue informs progress estimation, which alternates between querying and predicting three-dimensional waypoint increments.

**实验证据 / Evidence** · 仿真 / Simulation

UNOD 导航评测以语言模型扮演回答询问的指挥员，成功条件是停止在目标邻域。该方法提供在线澄清指令的对照，任务终点为航迹终点。

In the UNOD navigation protocol, a language model plays the commander who answers queries, and success is stopping near the destination. The study provides a dialogue and trajectory-endpoint comparison.

[指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerialdialogue26)

<a id="p-aermaniplace26"></a>

### 2026 · AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators

Sarthak Mishra, Ritama Sanyal, Rishabh Dev Yadav, Wei Pan, Spandan Roy · arXiv:2606.14531 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.14531>)

**方法 / Method**

图像编辑模型按语言指令在场景图上标出放置位置。系统用深度将标记转换为三维坐标，在局部检查碰撞后规划下降和释放动作。输出为释放点，末端朝向没有单独预测。

An image editor marks the instructed placement location. Depth lifts the marker to metric coordinates, local collision checks refine it, and a top-down approach releases the object. The model specifies a release point rather than a full tool orientation.

**实验证据 / Evidence** · 真机实验 / Hardware

100 个室内任务评估放置点预测，作者报告成功率 87%。四自由度臂四旋翼在 25 次实体放置中完成 18 次；两组实验的分母和评价阶段不同。

The authors report 87% placement success on a 100-task indoor test set. A quadrotor with a four-DoF arm completed 18 of 25 physical placements. The two figures refer to separate evaluations.

[从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement](#m-vlm-placement) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermaniplace26)

<a id="p-aermanivlm26"></a>

### 2026 · AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models

Sarthak Mishra, Rishabh Dev Yadav, Avirup Das, Saksham Gupta, Wei Pan, Spandan Roy · IEEE/RSJ IROS 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2511.01472>)

**方法 / Method**

预训练 VLM 读取机载画面、语言指令、执行历史和技能清单，每轮选一个离散技能。分割和深度估计给出抓取或放置位置，再由底层控制器执行。

A pretrained VLM uses onboard imagery, instructions, execution history and a skill list to choose one discrete skill per cycle. Segmentation and depth supply grasp or placement locations to the controllers that execute the skill.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者在仿真和室内真机上验证多步取放，展示从搜索紫色杯子一直到放上木桌的过程。被评估的是视觉语言模型指导的技能调用，飞行和机械臂的连续动作由预定义技能实现。

Simulation and indoor hardware tests cover multistep pick-and-place, including searching for a purple cup and placing it on a wooden table. The evaluated model selects skills. Their implementations provide continuous flight and manipulation commands.

[目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · [场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermanivlm26)

<a id="p-singh2026aerograb"></a>

### 2026 · 面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments

Shivansh Pratap Singh, Naveen Sudheer Nair, Samaksh Ujjawal, Sarthak Mishra, Soham Patil, Rishabh Dev Yadav, Spandan Roy · IEEE/RSJ IROS 2026 (author project) · 会议 / Conference · [原文 / Primary source](<https://aerograb.github.io/>)

**方法 / Method**

将指令拆为场景与对象描述，环绕观察产生三维抓取候选，再按机械臂可达性和整机碰撞条件筛选。

Scene and object descriptions guide an orbiting RGB-D camera, and arm reachability and full-body collision checks filter candidate grasps.

**实验证据 / Evidence** · 真机实验 / Hardware

作者报告了杂乱桌面、经窗口接近目标和货架取物三种实机实验。

Hardware trials covered cluttered tabletops, approaches through windows, and objects on shelves.

[目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · [主动变换视角与可行抓取筛选 / Active viewpoints and feasible-grasp selection](#m-active) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-singh2026aerograb)

<a id="p-aeromanipvla"></a>

### 2026 · AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations

Rui Huang, Yanlin Mu, Lidong Li, Yucong Wang, Zichen Yan, Lin Zhao · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.36915>)

**方法 / Method**

并行物理仿真中组合强化学习子技能和专家规则生成示范，随后根据接触、掉落等事件筛选轨迹与分析失败。

Parallel physics simulation combines RL skills with expert rules, then filters trajectories and diagnoses failures from contact and drop events.

**实验证据 / Evidence** · 仿真 / Simulation

示范涉及下置夹爪和前伸关节臂两种构型；公开的策略对比分数集中于杂货取放任务。

Data generation covers an underslung gripper and a front-mounted articulated arm. Reported policy comparisons focus on grocery pick-and-place.

[空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeromanipvla)

<a id="p-aeroplaceflow26"></a>

### 2026 · AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow

Sarthak Mishra, Rishabh Dev Yadav, Naveen Nair, Wei Pan, Spandan Roy · IEEE/RSJ IROS 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2603.07744>)

**方法 / Method**

根据语言与 RGB-D 观测生成放置后的目标图像，恢复物体接触区域和三维几何，再优化持物轨迹以避开障碍。控制器协调机体和关节，跟踪由物体轨迹得到的末端参考。

A language instruction and RGB-D views condition an edited goal image. The system recovers contact geometry, optimizes a collision-aware trajectory for the held object, and tracks the derived tool references through coordinated base and joint motion.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

四旋翼搭载三自由度臂，在动捕室内对已抓稳的物体做放置实验；20 次中 15 次落在 5 厘米容差内。该数字衡量从持物状态开始的放置，不包含寻找并抓起物体。

A quadrotor with a three-DoF arm placed an already grasped object in a motion-capture lab. Fifteen of twenty attempts finished within 5 cm. The measured task starts with a held object and excludes initial search and grasp.

[从语言目标图像恢复三维放置位置 / Grounding language-conditioned goal images for placement](#m-vlm-placement) · [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeroplaceflow26)

<a id="p-aerovlaplusxu26"></a>

### 2026 · AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment

Peng Xu, Chengcheng Wang, Linbo Wang, Xiaoheng Deng, Shaohua Wan · arXiv:2612.03001 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.03001>)

**方法 / Method**

沿用 AeroVLA 的双视角、粗方位提示与飞行／停止接口，比较提示粒度与描述扰动，并把量化后的策略部署到 Jetson Orin NX。

Building on AeroVLA’s dual views, coarse bearing hints and motion/stop interface, this work tests prompt perturbations and deploys a quantized policy on a Jetson Orin NX.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

预先记录目标 GNSS 坐标，动作由操作员确认。两个实地环境共 16 次试飞，9 次在目标水平距离 5 米内由模型发起停止并悬停；该指标衡量目标接近。

Target coordinates were registered before flight and actions required operator confirmation. In 9 of 16 field trials, the policy issued a stop within 5 m horizontally and the aircraft hovered. This measures approach and stopping.

[指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerovlaplusxu26)

<a id="p-aerovlaxu26"></a>

### 2026 · AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control

Peng Xu, Zhengnan Deng, Jiayan Deng, Zonghua Gu, Shaohua Wan · ECCV 2026 · 会议 / Conference · [原文 / Primary source](<https://xupeng23.github.io/AeroVLA/>)

**方法 / Method**

将前视、下视图像拼接，结合目标描述与粗方向提示，自回归输出前进、高度和偏航增量，并预测降落触发信号。早期预印本名为 AerialVLA。

A front/down image mosaic, target description and coarse bearing cue condition autoregressive predictions of forward, vertical and yaw increments plus a landing trigger. The preprint used the name AerialVLA.

**实验证据 / Evidence** · 仿真 / Simulation

原论文在 TravelUAV 已见与未见场景进行仿真比较，动作接口指向飞行器。项目页的连续控制演示也在仿真中运行。

The original work compares policies in seen and unseen TravelUAV environments. Its actions command the aircraft, and the continuous-control demonstration also runs in simulation.

[指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerovlaxu26)

<a id="p-q3-liang-2026"></a>

### 2026 · AeRSoM 刚柔一体空中机械臂的多接触任务 / AeRSoM: An Aerial Rigid-Soft Integrated Manipulator for Contact-Rich Manipulation

Jiacheng Liang, Hang Zhong, Yaonan Wang, Ge Chen, Zhixing Zhang, Bocheng Tian, Hui Zhang, Li Wen · arXiv:2609.28044 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.28044>)

**方法 / Method**

将可调刚度的刚柔一体臂装在全驱动机体上，用臂的形变吸收接触扰动，再以复合控制器跟踪末端轨迹。

A variable-stiffness rigid–soft arm on a fully actuated aircraft absorbs contact transients while a composite controller tracks the tool trajectory.

**实验证据 / Evidence** · 真机实验 / Hardware

预印本报告实物导线抓取、叶片接触、轴孔插装及旋拧实验。

The preprint reports physical trials in wire grasping, blade contact, peg insertion and screwing.

[软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-liang-2026)

<a id="p-airvlaplus"></a>

### 2026 · AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots

Jianli Sun et al. · arXiv · Jun · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.12859>)

**方法 / Method**

流匹配架构先解码机械臂运动，再以手臂特征和夹爪相对物体的视觉线索生成飞行动作。

A flow-matching architecture decodes manipulation first, then conditions flight actions on arm features and gripper–object visual cues.

**实验证据 / Evidence** · 仿真 / Simulation

论文在 AIR-VLA 仿真任务上比较双解码器及特征融合方式，报告的综合评分与任务成功率含义不同。

The decoder and fusion comparisons are on simulated AIR-VLA tasks. The aggregate benchmark score is distinct from task success.

[语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvlaplus)

<a id="p-airvla"></a>

### 2026 · AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation

Sun et al. · ICML · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v306/sun26an.html>)

**方法 / Method**

建立带语言指令及人工遥操作示范的物理仿真任务，用空间、语义和长程任务分别评估 VLA 与 VLM。

A physics-based suite with language instructions and human demonstrations evaluates VLA and VLM capabilities across spatial, semantic and long-horizon tasks.

**实验证据 / Evidence** · 仿真 / Simulation

ICML 论文报告 3,000 条仿真示范，评测覆盖机体运动、操作和高层规划。

The ICML paper reports 3,000 simulated demonstrations and evaluations of vehicle motion, manipulation and high-level planning.

[语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvla)

<a id="p-ambench"></a>

### 2026 · AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning

Wang et al. · CoRL · 会议 / Conference · [原文 / Primary source](<https://ambench.github.io/>)

**方法 / Method**

在相同任务上分别更换本体、动作接口、底层控制器和策略，结合脚本专家与分阶段成功条件开展配对比较。

Matched tasks vary embodiment, action interface, low-level controller and policy, alongside scripted experts and stage-specific success criteria.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

四种机臂配置、12 项任务的主要对比来自仿真。论文另以实机核验部分物理效应与学习流程。

The main comparisons across four aerial platforms and 12 tasks are simulated. Hardware validates selected physical effects and one learning pipeline.

[空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · [本体、控制与策略的因子化评测 / Factorized embodiment, controller and policy evaluation](#m-modular) · [脚本与强化学习专家合成示范 / Scripted and RL experts for synthetic demonstrations](#m-expert) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-ambench)

<a id="p-se3"></a>

### 2026 · 基于鲁棒控制和全身规划的任意 SE(3) 位姿自主空中操作 / Autonomous aerial manipulation at arbitrary pose in SE(3) with robust control and whole-body planning

Dongjae Lee, Byeongjun Kim, Hyoun Jin Kim · The International Journal of Robotics Research · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1177/02783649251378195>)

**方法 / Method**

在全向推进构型上分两阶段规划机身位姿和臂关节角，以椭球近似检查障碍，并由鲁棒控制器跟踪轨迹。

A two-stage planner selects base poses and joint configurations for an omnidirectional vehicle, checks collisions with ellipsoidal envelopes, and supplies references to robust control.

**实验证据 / Evidence** · 真机实验 / Hardware

实机在机身俯仰接近 90° 与 180° 时完成抓拉任务，并记录推力分配及部分旋翼接近饱和的情形。

Physical grasp-and-pull tests include near-90° and near-180° vehicle pitch and document occasions when particular rotors approach saturation.

[推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work](#m-thrust) · [机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-se3)

<a id="p-capturer26"></a>

### 2026 · CAPTURER：利用机载观测与机臂协同规划进行精细空中抓取 / CAPTURER: A Dexterous Aerial Manipulator for Dynamic and Precise Grasping across Diverse Environments

Meng Wang et al. · arXiv · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.39119>)

**方法 / Method**

将机载目标观测转换到公共坐标系，依据目标相对状态分配机身接近与手臂微调，并用抗扰控制跟踪更新后的轨迹。

Onboard observations in a common frame inform the allocation of base approach and arm alignment, with disturbance rejection tracking the updated motions.

**实验证据 / Evidence** · 真机实验 / Hardware

预印本报告实体多关节系统对静态和移动目标的室内外抓取，含草地接近和飞行中伸臂。

The preprint reports indoor and outdoor grasps of static and moving targets on an articulated prototype, including an open-lawn approach and in-flight arm extension.

[目标相对运动估计与失视预测 / Relative motion estimation through visibility loss](#m-relative) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-capturer26)

<a id="p-incmpc"></a>

### 2026 · 欠驱动空中机械臂的接触感知增量模型预测控制 / Contact-Aware Incremental Model Predictive Control for an Underactuated Aerial Manipulator

Darwin Liu, Tamas Keviczky, Sihao Sun · IEEE Robotics and Automation Letters · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2026.3748692>)

**方法 / Method**

非线性模型预测控制同时跟踪工具位置和法向力，全身增量非线性动态逆补偿摩擦及气动扰动。

Nonlinear MPC tracks tool position and normal force, while whole-body incremental nonlinear dynamic inversion counters friction and aerodynamic disturbances.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者用单关节刚性臂进行仿真与实飞书写，在竖直及倾斜表面改变摩擦、参考力和风扰。

Simulation and physical writing trials used a rigid one-joint arm on vertical and inclined surfaces under varied friction, force targets and wind.

[未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation](#m-residual) · [全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-incmpc)

<a id="p-dronevla26"></a>

### 2026 · DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation

Fawad Mehboob, MoniJesu Wonders James, Amir Atef Habel, Jeffrin Sam, Miguel Altamirano Cabrera, Dzmitry Tsetserukou · HRI Companion 2026, 1135–1139 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1145/3776734.3794572>)

**方法 / Method**

机载 RGB 图像和目标指令输入轻量策略，由它预测机腹单自由度夹爪的开或闭。空间定位、接近航迹及面向人的运动另由感知与规划控制模块处理。

A lightweight policy reads an onboard RGB frame and target instruction and predicts an open or close command for a belly-mounted one-DoF gripper. Separate perception, planning and control modules handle positioning and approach.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

Unity 中的 10 次测试均预测对夹爪开闭。真实飞行评估了定位与导航；作者明确夹爪 VLA 未接入实机飞控闭环，此处没有实飞抓取或人机递交成功率。

The binary command was correct in ten Unity checks. Physical trials assessed localization and navigation. The authors state that the gripper VLA was outside the real flight loop, so no closed-loop physical grasp or handover rate was measured.

[飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers](#m-vla-gripper) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-dronevla26)

<a id="p-q3-simonyan-2026"></a>

### 2026 · 面向变化载荷的快速空中操作 / Fast Aerial Manipulation of a Varying Payload

Tariel Simonyan, Oleg Gasparyan · Journal of Automation, Mobile Robotics and Intelligent Systems · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.14313/jamris-2026-043>)

**方法 / Method**

按臂构型、物体质量和尺寸离线划分工况，分别整定 PD 控制增益，再根据当前工况插值。

Arm configurations and payload masses and sizes define offline clusters of robust PD gains that are interpolated online.

**实验证据 / Evidence** · 仿真 / Simulation

在四旋翼与两关节臂的数值仿真中测试快速伸摆和载荷切换。

A numerical quadrotor and two-joint arm model tested fast arm motions and changes in payload.

[自适应补偿与增益调度 / Adaptive compensation and gain scheduling](#m-adaptive) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-simonyan-2026)

<a id="p-flybycode"></a>

### 2026 · Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback

Jaewoo Lee et al. · arXiv:2610.12549 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.12549>)

**方法 / Method**

语言模型生成任务程序，并在仿真中另写观察或探查程序，补充执行证据后修改任务程序。

A coding agent generates a task program and separate simulated viewing or probing programs, then revises the task program from the additional evidence.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

六项仿真任务有成组反馈对照，经修订的程序还在实机演示了多阶段操作。

Paired feedback comparisons span six simulated tasks. Revised programs also execute multistage interactions on hardware.

[场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flybycode)

<a id="p-flyaware"></a>

### 2026 · FlyAware 抓前视觉惯性参数估计与抓后适应 / FlyAware: Inertia-Aware Aerial Manipulation via Vision-Based Estimation and Post-Grasp Adaptation

Ye et al. · IEEE RA-L · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2026.3662562>)

**方法 / Method**

抓前利用视觉给出惯性参数初值，抓后结合传感反馈更新估计，再按惯性变化调度控制增益。

A visual estimate initializes inertial parameters before grasp, post-grasp feedback refines them, and gain scheduling adapts flight control.

**实验证据 / Evidence** · 真机实验 / Hardware

实机实验考察惯性估计、悬停、抓放和扰动下的运输。

Hardware experiments assessed inertia estimation, hovering, pick-and-place and transport under disturbances.

[质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · [自适应补偿与增益调度 / Adaptive compensation and gain scheduling](#m-adaptive) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flyaware)

<a id="p-wholebodyvla2026"></a>

### 2026 · 从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation

Weixiang Guo, Rui Jin et al. · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.39670>)

**方法 / Method**

场景图确定目标与局部作业区域，多视角 π₀.₅ 策略联合预测机体、手臂与夹爪动作，再用实测进度对齐动作段。

A scene graph grounds local interactions. A multiview π₀.₅ predicts base, arm and gripper actions, and action chunks are aligned to measured execution progress.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

五类跨作业点任务在仿真中合计 21/50 成功；实体取瓶浇花任务为 2/5。系统使用已配准地图。

The system completed 21/50 simulated multi-site missions and 2/5 physical bottle-to-watering trials using a registered map.

[场景图分解、技能调用与程序执行 / Scene graphs, skill calls and programmatic execution](#m-task-program) · [语言条件的机身与手臂动作解码 / Language-conditioned base and arm action decoding](#m-vla) · [语言任务分层与阶段事件评测 / Language-task suites and stage-event metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-wholebodyvla2026)

<a id="p-q3-deshmukh-2026"></a>

### 2026 · 基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning

Shlok Deshmukh, Javier Alonso-Mora, Sihao Sun · IEEE ICRA · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA57385.2026.11696202>)

**方法 / Method**

仿真中训练 PPO 策略输出机体加速度、角速度和关节目标，由增量非线性动态逆姿态控制和关节 PID 跟踪。

A PPO policy supplies base acceleration, body rates and joint targets to an incremental nonlinear dynamic inversion attitude controller and a joint PID loop.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

两自由度差动臂四旋翼完成带载位姿跟踪和推箱实飞，载荷下仍有末端位姿误差。

Flight tests on a quadrotor with a differential two-DoF arm cover loaded pose tracking and pushing. Residual pose errors persist under load.

[奖励驱动的机臂全身控制 / Reward-trained whole-body control](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-deshmukh-2026)

<a id="p-hiarm26"></a>

### 2026 · 用于空中抓取与交互的仿手形自主飞行机器人 / Hand-like autonomous flying robot for airborne grasping and interaction

Yuze Wu, Fan Yang, Rui Jin, Yuhang Zhong, Junjie Wang, Xuankang Wu, Fei Gao · Nature Communications · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1038/s41467-026-68967-3>)

**方法 / Method**

单电机腱驱动仿手形机身，使掌部包握或指尖夹持，飞行轨迹与机身变形分别规划并在时间上同步。

A single tendon-drive motor reshapes the hand-like body for palm or fingertip grasps, with separately planned flight and deformation trajectories synchronized in time.

**实验证据 / Evidence** · 真机实验 / Hardware

作者用真机展示抓物、栖息和开门，并区分动作库驱动的自主任务与人机协作遥操作。

Grasping, perching and door-opening were demonstrated on hardware, with autonomous action-library tasks distinguished from operator-guided demonstrations.

[变构机身与包络抓取 / Morphing bodies and enveloping grasps](#m-morph) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-hiarm26)

<a id="p-huge2026"></a>

### 2026 · HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks

Jingyu Guo et al. · ECCV 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2603.19822>)

**方法 / Method**

用真实场景配准的 3D 高斯与网格重建生成带子任务标注的飞行轨迹，对 OpenVLA、π₀、π₀.₅ 等策略分别检验目标识别、路径阶段完成与飞行避碰。

Aligned Gaussian splats and meshes of real sites support subtask-labeled flights and tests of OpenVLA, π₀ and π₀.₅ on process completion, terminal accuracy and collision avoidance.

**实验证据 / Evidence** · 仿真 / Simulation

四个数字孪生场景、八类任务包含道路与建筑巡检。Landing 在目标上方降至指定高度并悬停。另采集的 500 条真机建筑巡检轨迹用于训练数据对照，策略统一在仿真中评测。

Four digital twins and eight tasks include road and building inspection. Landing ends in a hover above the target. A training-data comparison uses 500 real inspection flights and evaluates all learned policies in simulation.

[指令驱动的目标接近与停止 / Instruction-conditioned aerial approach and stopping](#m-vla-flight) · [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-huge2026)

<a id="p-rlest26"></a>

### 2026 · 以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty

Shivansh Pratap Singh et al. · arXiv:2606.16621 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.16621>)

**方法 / Method**

强化学习外环将六自由度末端目标映射为机臂联合指令，内环估计动力学误差并在跟踪时补偿。

An RL outer loop maps six-DoF tool targets to whole-body commands. An inner dynamics estimator compensates tracking errors.

**实验证据 / Evidence** · 真机实验 / Hardware

四旋翼搭载三自由度臂，在不同载荷下与 RL 加 PID、RL 加增量动态逆等内环进行了实机对比。

A quadrotor with a three-DoF arm was tested under varying loads against RL with PID and RL with INDI plus PID.

[未建模耦合与扰动估计 / Unmodeled coupling and disturbance estimation](#m-residual) · [奖励驱动的机臂全身控制 / Reward-trained whole-body control](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rlest26)

<a id="p-robustimage26"></a>

### 2026 · 外界扰动下空中交互的图像反馈与接触力控制 / Robust image-based control for aerial interaction under external disturbances

Junhao Zeng et al. · ISA Transactions · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1016/j.isatra.2026.04.009>)

**方法 / Method**

将扰动观测器嵌入非线性预测控制以生成满足视野和物理约束的位置指令，并用图像反馈的变刚度阻抗控制跟踪接触力。

A disturbance observer informs nonlinear predictive control under visibility and physical constraints while image-based variable-stiffness impedance regulates contact force.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者在仿真和重复实物接触检测试验中测量受扰条件下的位置与力跟踪。

Simulations and repeated physical contact-inspection trials evaluate motion and force tracking under disturbances.

[方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-robustimage26)

<a id="p-amiri2026"></a>

### 2026 · 空中连续体机械臂的耦合动力学与双相机视觉伺服 / Strain-Parameterized Coupled Dynamics and Dual-Camera Visual Servoing for Aerial Continuum Manipulators

Niloufar Amiri and Farrokh Janabi-Sharifi · IEEE/ASME Transactions on Mechatronics · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TMECH.2026.3739180>)

**方法 / Method**

采用应变参数建立飞行器与连续体臂的耦合模型，由全局及局部相机引导对准，同时补偿机身俯仰与横滚引起的图像运动。

A strain-based model couples the aircraft and continuum arm, while supervisory and local cameras guide alignment and compensate image motion from vehicle roll and pitch.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

论文报告模型扰动仿真及原型验证，固定基座的对准实验与机臂同时移动的空中实验分别记录。

Model-perturbation simulations and prototype experiments include separate fixed-base and simultaneous vehicle–arm motion tests.

[图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-amiri2026)

<a id="p-cinepilot26"></a>

### 2026 · UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?

Xiangdong Li, Jianli Sun, Sibing Wei, Siyao Liu, Changtao Miao, Jian Di, Deyi Ji, Yonglin Tian · arXiv:2611.39384 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2611.39384>)

**方法 / Method**

把航拍指令、视觉历史和机体状态映射到六维动作块，联合预测机体三向位移与偏航、云台俯仰与相对偏航。分项度量运镜完成、主体在画和指定构图。

Filming instructions, image history and vehicle state condition six-dimensional action chunks for base translation and yaw plus gimbal pitch and yaw. Metrics separate camera motion, subject retention and requested framing.

**实验证据 / Evidence** · 仿真 / Simulation

九种策略在十幅仿真地图共用 2,460 个闭环测试案例。即使主体仍在画面中，指定构图也可能随运动丢失；验证对象是机体与相机。

Nine policies share 2,460 closed-loop test cases across ten simulated maps. Subjects can remain visible even when the requested framing is lost. The tested embodiment is an aircraft with a camera gimbal.

[面向主动观察的机体与云台联合动作 / Joint vehicle and gimbal actions for active viewing](#m-vla-view) · [空中 VLA 的动作接口与任务评测 / Action interfaces and task evaluation for aerial VLAs](#m-vla-evaluation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-cinepilot26)

<a id="p-umionair"></a>

### 2026 · UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies

Harsh Gupta et al. · ICRA 2026 · 会议 / Conference · [原文 / Primary source](<https://umi-on-air.github.io/>)

**方法 / Method**

从手持夹爪示范学习扩散策略，在推理时用目标平台的轨迹跟踪代价梯度调整动作采样。

A diffusion policy learns from handheld demonstrations. At inference, gradients of the target controller’s tracking cost guide the action samples.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者比较多种仿真任务，并在带四关节臂的六旋翼上测试插销及柠檬取放，实飞用动捕定位。

Simulation studies span several tasks. Physical insertion and lemon pick-and-place use a four-joint arm on a hexarotor with motion capture.

[全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · [跨本体示范与控制引导采样 / Cross-embodiment demonstrations and control-guided sampling](#m-guided) · [物理约束引导的生成策略 / Physics-guided generative policies](#m-physics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-umionair)

<a id="p-avocado"></a>

### 2026 · 视觉辅助的空中双臂牛油果采摘 / Vision-Assisted Avocado Harvesting with Aerial Bimanual Manipulation

Zhichao Liu, Jingzong Zhou, Caio Mucchiani, Konstantinos Karydis · Advanced Robotics Research 2(1), e202500003 (online 2025, issue 2026) · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1002/adrr.202500003>)

**方法 / Method**

根据果实位姿和预设偏移估计果梗位置，由一臂固定果梗，另一臂抓持并旋转果实完成分离。

An assumed offset from the visual fruit pose locates the peduncle so one arm can secure it while the other grasps and twists the fruit.

**实验证据 / Evidence** · 真机实验 / Hardware

论文分别展示子系统验证与整机试验，整机由人驾驶接近人工牛油果，首次检测后果实位姿保持不变。

Separate component and integrated tests are reported, with a pilot approaching an artificial avocado in the integrated trial and no fruit-pose update following detection.

[目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · [双臂分工与约束操作 / Bimanual role allocation and constrained interaction](#m-cooperative) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-avocado)

<a id="p-partialgrasp26"></a>

### 2026 · 部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations

Jiaye Jin et al. · arXiv:2610.00404 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.00404>)

**方法 / Method**

特权状态教师通过奖励学习抓取与提离，再将行为蒸馏到只读取双视角点云、观测历史和本体状态的循环学生策略。

A privileged-state teacher learns grasp and lift by RL. A recurrent student imitates its behavior from dual-view point clouds, history and proprioception.

**实验证据 / Evidence** · 仿真 / Simulation

主要结果使用仿真锁定与载荷模型。跨模拟器补充试验包括原生接触，文中没有报告实机抓持保持率。

Main trials use virtual latching and a payload model. Additional cross-simulator tests include native contact. Physical retention rates were not reported.

[奖励驱动的机臂全身控制 / Reward-trained whole-body control](#m-rl) · [特权教师与视觉学生蒸馏 / Privileged teachers and visual student policies](#m-teacher) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-partialgrasp26)

<a id="p-yang2025safety"></a>

### 2026 · 空中操作的全身运动规划与安全约束控制 / Whole-body motion planning and safety-critical control for aerial manipulation

Lin Yang, Jinwoo Lee, Domenico Campolo, H. Jin Kim, Jeonghyun Byun · 23rd IFAC World Congress (2026) · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2511.02342v3>)

**方法 / Method**

以超二次曲面和代理几何体计算机臂与障碍的间距，在执行中用带高阶控制屏障函数的优化器维持避碰距离并限制单桨推力。

Superquadrics and proxy shapes describe obstacle clearance, and a constrained controller combines a high-order barrier for collision avoidance with rotor thrust bounds.

**实验证据 / Evidence** · 真机实验 / Hardware

作者先数值比较各规划器，再以六旋翼三关节臂穿环提物，真机以外部动捕获取目标和障碍物的位姿。

A numerical planner benchmark precedes a physical ring pickup with a hexarotor and three-joint arm, using motion capture for obstacle and target poses.

[机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · [控制屏障函数与安全约束 / Control barrier functions and safety constraints](#m-barrier) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-yang2025safety)

<a id="p-pifly"></a>

### 2026 · 让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation

Tucker et al. · arXiv · Mar · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2603.25038>)

**方法 / Method**

以地面操作预训练的 π₀ 为起点，加入数字场景的导航训练和载荷约束引导的流匹配动作采样。

A ground-pretrained π₀ policy adds navigation training on reconstructed scenes and payload-guided flow sampling for aerial interaction.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

实飞使用机腹夹持装置，体现的是飞行器带夹爪的迁移；装置没有独立的多关节手臂。

Physical tests use a body-mounted gripper. The transfer concerns a flying gripper without an independently articulated arm.

[物理约束引导的生成策略 / Physics-guided generative policies](#m-physics) · [飞行夹爪的视觉语言动作预测 / Vision–language action prediction for flying grippers](#m-vla-gripper) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pifly)

<a id="p-peng2025continuum"></a>

### 2025 · 面向杂乱与受限环境的灵巧柔顺空中连续体机械臂 / A dexterous and compliant aerial continuum manipulator for cluttered and constrained environments

Rui Peng, Yu Wang, Minghao Lu, Peng Lu · Nature Communications · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1038/s41467-024-55157-2>)

**方法 / Method**

腱索驱动连续体臂沿物体外形弯曲，用分段常曲率近似估计臂形，最小加加速度规划联合生成机体与臂的运动。

Tendons bend a continuum arm around an object, piecewise-constant curvature estimates its shape, and a minimum-jerk planner coordinates arm and aircraft.

**实验证据 / Evidence** · 真机实验 / Hardware

实机展示了绕物、跨狭窄间隙及按给定航点穿环，部分任务的期望轨迹由操作者给定。

Hardware demonstrations included wrapping, confined passages and waypoint-guided ring traversal, with operator references in some tasks.

[软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-peng2025continuum)

<a id="p-scissor25"></a>

### 2025 · 侧向伸臂与配重联动的单驱动剪式空中机械臂 / Aerial Manipulator With a Laterally Extendable Scissor Mechanism for Both Extension and Automatic Moment Compensation Using a Single Actuator

Gowoon Jeong et al. · International Journal of Control, Automation and Systems · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1007/s12555-024-0483-2>)

**方法 / Method**

单个执行器联动横向剪叉臂和移动配重，在臂向一侧伸展时由配重抵消部分力矩。

A single actuator extends a lateral scissor arm while moving a counterweight to offset the extension moment.

**实验证据 / Evidence** · 真机实验 / Hardware

机构试验中，力矩从 0.4198 N·m 降至最低 0.0127 N·m，测量对象是伸展产生的力矩。

Mechanism tests reduced the extension moment from 0.4198 N·m to a minimum of 0.0127 N·m.

[机械配平与外部支撑 / Mechanical balancing and external support](#m-support) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-scissor25)

<a id="p-zhang2025endeffector"></a>

### 2025 · 受限环境下面向空中机械臂末端的耦合运动规划 / An End-Effector-Oriented Coupled Motion Planning Method for Aerial Manipulators in Constrained Environments

Zhaopeng Zhang, Hai Yu, Yi Chai, Zhichao Yang, Xiao Liang, Yongchun Fang, Jianda Han · IEEE/ASME Transactions on Mechatronics · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TMECH.2025.3550562>)

**方法 / Method**

用随关节构型变化的凸多面体表示机身与臂的占据空间，在安全走廊中同时优化轨迹、末端位置和工具轴的进入方向。

A configuration-dependent convex envelope represents the vehicle and arm while a corridor optimizer enforces terminal position and the tool approach direction.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真与实机验证了受限空间抓取，实机对照展示了允许的工具轴方向如何改变目标附近的碰撞与抓取结果。

Simulations and hardware trials include confined grasps in which the allowable tool orientation changed target contact and pickup outcomes.

[机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-zhang2025endeffector)

<a id="p-softplatform"></a>

### 2025 · 面向野外自主空中操作的开源软体机器人平台 / An Open-Source Soft Robotic Platform for Autonomous Aerial Manipulation in the Wild

Erik Bauer, Marc Blöchlinger, Pascal Strauch, Arman Raayatsanati, Cavelti Curdin, Robert K. Katzschmann · 8th Conference on Robot Learning (CoRL 2024), PMLR 270 (2025), 3094–3106 · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v270/bauer25a.html>)

**方法 / Method**

操作者点选目标后，系统以 SAM 2 跟踪掩膜，结合深度数据不断更新抓取位置，最后用软夹爪拾取。

An operator click initializes SAM 2 tracking, and successive depth measurements refine the grasp location for a soft gripper.

**实验证据 / Evidence** · 真机实验 / Hardware

在实物与野外环境中测试，论文记载目标移出视野后可能因下洗移动，部分试验通过表面摩擦或固定支撑限制移位。

Physical trials included outdoor settings, and the authors report using surface friction or supports in many trials to limit object displacement by downwash after loss of view.

[目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-softplatform)

<a id="p-shaking"></a>

### 2025 · 飞行机械臂对树体的受控振动激励 / Controlled Shaking of Trees With an Aerial Manipulator

Antonio González-Morgado et al. · IEEE/ASME Transactions on Mechatronics (online 2024, issue 2025) · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TMECH.2024.3410167>)

**方法 / Method**

通过反馈形成自激振动，使机械臂在接近树体固有频率处激振，用单自由度近似分析抓点和增益的影响。

Self-excited feedback drives oscillation near the tree’s natural frequency, with a one-degree-of-freedom model relating grasp location and gain to vibration.

**实验证据 / Evidence** · 真机实验 / Hardware

室内实物试验使用竹竿搭建的树模型，测量振幅和频率。

Physical indoor experiments measured oscillation amplitude and frequency on a tree structure built from bamboo canes.

[受控激振与结构响应 / Controlled excitation and structural response](#m-excitation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-shaking)

<a id="p-proximity"></a>

### 2025 · 机载相机与接近觉多指手的空中操作系统 / Development of an Aerial Manipulation System Using Onboard Cameras and a Multi-Fingered Robotic Hand with Proximity Sensors

Sato et al. · Sensors · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.3390/s25020470>)

**方法 / Method**

跟踪相机与深度相机引导机身接近，由多指手的接近传感器在最后一段修正手指与物体的相对位置并闭合。

Tracking and depth cameras position the aircraft, and proximity sensors on the fingers guide final alignment and closure around the object.

**实验证据 / Evidence** · 真机实验 / Hardware

论文以边长 60 毫米、质量 0.15 千克的白色立方体作飞行抓取测试，并单独测量多指手容许的初始偏移。

Flight trials used a 60-mm, 0.15-kg white cube, and separate hand tests measured the tolerated initial offset.

[近场测距与接近觉引导 / Near-field ranging and proximity sensing](#m-proximity) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-proximity)

<a id="p-flyinghand"></a>

### 2025 · Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning

He et al. · RSS · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2504.10334>)

**方法 / Method**

操作者或模仿策略指定工具运动，全身模型预测控制器把同一参考分解为飞行和关节指令。

A human or imitation policy commands tool motion. A whole-body predictive controller converts the same reference into flight and joint commands.

**实验证据 / Evidence** · 真机实验 / Hardware

全驱六旋翼配四自由度臂完成多种实物操作，论文分别演示遥操作和策略执行。

Experiments use a fully actuated hexarotor with a four-DoF arm and report both teleoperated and policy-driven tasks.

[全身模型预测跟踪 / Whole-body model predictive tracking](#m-predictive) · [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop) · [视觉示范与动作轨迹模仿 / Visuomotor imitation from demonstrations](#m-imitation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flyinghand)

<a id="p-q3-yadav-2025"></a>

### 2025 · 未知动态耦合力下空中机械臂的模块化自适应控制 / Modular Adaptive Aerial Manipulation Under Unknown Dynamic Coupling Forces

Rishabh Dev Yadav, Swati Dantu, Wei Pan, Sihao Sun, Spandan Roy, Simone Baldi · IEEE/ASME Transactions on Mechatronics · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TMECH.2024.3457806>)

**方法 / Method**

对机体位置、姿态和臂关节分别设置自适应增益，在控制律中处理随状态变化的未知耦合扰动。

Separate adaptive gains for vehicle position, attitude and arm motion compensate for unknown state-dependent coupling.

**实验证据 / Evidence** · 真机实验 / Hardware

两关节臂实机在拾取、运送中摆臂、释放的连续任务中记录了位置跟踪误差。

A physical two-joint aerial arm was evaluated on tracking through pickup, in-flight arm repositioning and release.

[自适应补偿与增益调度 / Adaptive compensation and gain scheduling](#m-adaptive) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-yadav-2025)

<a id="p-reliablegrasp25"></a>

### 2025 · 目标离开前视相机后，融合机腹测距进行空中抓取 / Reliable Aerial Manipulation: Combining Visual Tracking with Range Sensing for Robust Grasping

Marc Blöchlinger, Yasunori Toshimitsu, Robert K. Katzschmann · ICRA · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA55743.2025.11128682>)

**方法 / Method**

前视相机跟踪目标，机腹单点飞行时间测距仪随飞行运动累计局部点云，在目标离开前视视野后继续估计末端接近距离。

A forward camera tracks the object while a downward single-beam range sensor accumulates a local point cloud during motion to guide the final approach after visual loss.

**实验证据 / Evidence** · 真机实验 / Hardware

搭载夹爪的实体无人机在 128 次抓取中报告 96% 成功率，数据对应给定对象与试验条件。

The gripper-equipped UAV achieved a reported 96% grasp success across 128 trials under the tested object and scene conditions.

[近场测距与接近觉引导 / Near-field ranging and proximity sensing](#m-proximity) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-reliablegrasp25)

<a id="p-pipecontact25"></a>

### 2025 · 无卫星导航条件下，商业无人机对管道目标的视觉引导接触 / Semi-Autonomous Interaction Framework for Contact-Based Operations with Commercial UAVs IN GNSS-Denied Environments

A. González-Morgado et al. · ICUAS · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICUAS65942.2025.11007825>)

**方法 / Method**

以机载视觉里程计估计飞行器运动，对目标检测结果滤波估计管道目标的位置与朝向，再沿估计方向进行视觉伺服接触。

Onboard odometry estimates vehicle motion while filtered detections recover target position and orientation on a pipe for a visually servoed approach.

**实验证据 / Evidence** · 真机实验 / Hardware

商业无人机在无卫星导航的户外测试中，依照操作者监督指令接近竖直管道并接触指定位置。

A commercial UAV approached and contacted a point on a vertical pipe under operator supervision in outdoor GNSS-denied trials.

[图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [目标相对运动估计与失视预测 / Relative motion estimation through visibility loss](#m-relative) · [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pipecontact25)

<a id="p-slidevision25"></a>

### 2025 · 用于推压滑动检测的空中机械臂力觉与视觉共享控制 / Semi-autonomous unmanned aerial manipulator teleoperation for push-and-slide inspection using parallel force/vision control

Simone D’Angelo et al. · Robotics and Autonomous Systems · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1016/j.robot.2024.104912>)

**方法 / Method**

操作者通过手持输入装置给定参考量，机载相机与末端力反馈由并行控制器处理，使工具边按压边沿表面滑动。

An operator supplies references to parallel vision and force feedback loops that guide pressing and sliding along a surface.

**实验证据 / Evidence** · 仿真 / Simulation

20 名参与者操纵物理仿真中的飞行机械臂完成检查。

Twenty participants performed inspection with a simulated aerial manipulator in a physics environment.

[方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · [末端遥操作与共享控制 / Tool-space teleoperation and shared control](#m-teleop) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-slidevision25)

<a id="p-deng2025integrated"></a>

### 2025 · 空中机械臂的全身一体化运动规划 / Whole-Body Integrated Motion Planning for Aerial Manipulators

Weiliang Deng, Hongming Chen, Biyu Ye, Haoran Chen, Ziliang Li, Ximin Lyu · IEEE Transactions on Robotics · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TRO.2025.3626619>)

**方法 / Method**

构造安全飞行走廊并优化机身和关节轨迹，在航点指定机身或末端的位置、速度与朝向，同时检查随构型改变的整机碰撞体积。

Safe corridors and a whole-body optimizer combine flexible vehicle or tip waypoint constraints with a changing collision volume and motion-feasibility checks.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真和九类实机任务包括按压、抓取与拉动，抓取时实测推力与准静态力模型预测存在差异。

Alongside simulations, nine hardware demonstrations include pressing, grasping and pulling, with thrust discrepancies reported for the quasi-static grasp model.

[机臂联合轨迹优化与避碰 / Whole-body trajectory optimization and collision avoidance](#m-trajectory) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-deng2025integrated)

<a id="p-aerom24"></a>

### 2024 · AEROM 空中机械臂的结构设计与抗扰控制 / A Compact Aerial Manipulator: Design and Control for Dexterous Operations

Qianyuan Liu et al. · Journal of Intelligent & Robotic Systems · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1007/s10846-024-02090-7>)

**方法 / Method**

伸缩关节与腕关节分别调节触及距离和工具朝向，三根软指抓持物体，抗扰控制器补偿影响末端精度的多种扰动。

A telescoping joint extends reach, wrist joints orient the tool, and a disturbance-rejection controller supports a three-finger soft gripper.

**实验证据 / Evidence** · 真机实验 / Hardware

紧凑型仿鸟肢六自由度臂搭载飞行平台，作者用实物操作检验系统。

Physical manipulation tests evaluated the compact six-degree-of-freedom, bird-inspired arm on its aerial platform.

[串联臂与并联臂布局 / Serial and parallel arm layouts](#m-kinematics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerom24)

<a id="p-tactileair24"></a>

### 2024 · 基于触觉反馈的空中交互 / Aerial Interaction with Tactile Sensing

Xiaofeng Guo, Guanqi He, Mohammadreza Mousaei, Junyi Geng, Guanya Shi, Sebastian Scherer · IEEE International Conference on Robotics and Automation (ICRA) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA57147.2024.10611282>)

**方法 / Method**

从光学触觉传感器估计接触信息，将其送入混合运动与力控制器，并用触觉图像识别墙面纹理。

Optical tactile measurements feed a hybrid motion–force controller and provide texture information during wall contact.

**实验证据 / Evidence** · 真机实验 / Hardware

全驱动飞行平台的墙面实验比较了单独使用触觉、单独使用六维力与力矩传感器以及二者融合。

Physical wall-interaction experiments on a fully actuated vehicle compared tactile-only, force/torque-only and combined feedback.

[触觉成像与离散接触检测 / Optical tactile sensing and discrete contact detection](#m-tactile) · [方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-tactileair24)

<a id="p-aircrab24"></a>

### 2024 · AirCrab 单轮支撑与悬空时的机械臂跟踪对照 / AirCrab: A Hybrid Aerial-Ground Manipulator with An Active Wheel

Muqing Cao et al. · IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS58592.2024.10802472>)

**方法 / Method**

机体用一个主动轮取得地面支撑，旋翼调节姿态，三关节臂在支撑与悬空两种条件下执行相同的末端指令。

A driven wheel supplies a ground contact, rotors regulate attitude, and the same three-joint arm follows target positions on the ground and in flight.

**实验证据 / Evidence** · 真机实验 / Hardware

实机单轮支撑与悬空时的末端位置均方根误差分别为 1.02 和 2.00 厘米。

On the prototype, tool position RMSE was 1.02 cm on the wheel and 2.00 cm in flight.

[机械配平与外部支撑 / Mechanical balancing and external support](#m-support) · [台架与实飞分项评测 / Bench-to-flight measurement protocols](#m-bench-hardware) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aircrab24)

<a id="p-q3-mcarthur-2024"></a>

### 2024 · 利用共享力激励协调欠驱动空中机械臂的导纳与阻抗控制 / Coordinated Admittance-Impedance Control with Force Excitation for Compliant, Underactuated Aerial Manipulation

Daniel R. McArthur, Jonathon E. Slightam, Steven J. Spencer, Stephen P. Buerger · MECC / IFAC-PapersOnLine · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1016/j.ifacol.2025.01.024>)

**方法 / Method**

机体按测得的力改变运动，机械臂按位移误差产生恢复力，两个控制器共享一个力激励来协调接触。

Vehicle admittance and arm impedance respond to a shared force excitation that coordinates motion across a surface.

**实验证据 / Evidence** · 真机实验 / Hardware

真机用可反驱的两关节臂连续接触、离开并沿白板滑动。

Hardware tests used a backdrivable two-joint arm for repeated contact transitions and sliding across a whiteboard.

[阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-mcarthur-2024)

<a id="p-softdrone"></a>

### 2024 · 基于机载感知的软体无人机高速抓取 / High-speed aerial grasping using a soft drone with onboard perception

Samuel Ubellacker, Aaron Ray, James M. Bern, Jared Strader, Luca Carlone · npj Robotics 2, 5 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1038/s44182-024-00012-1>)

**方法 / Method**

被动闭合的腱驱软夹爪吸收对准误差，机载语义关键点与三维位姿估计为最小 snap 抓取轨迹提供目标位置。

A passively closing tendon-driven gripper tolerates misalignment, while onboard keypoints and 3D pose estimation supply target poses to a minimum-snap grasp planner.

**实验证据 / Evidence** · 真机实验 / Hardware

实飞测试了三种已知目标，直接搭载在机身下方的软夹爪承担抓持。

Flight trials used three known target types and a soft gripper mounted beneath the vehicle.

[软体夹持与连续体机械臂 / Soft grasping and continuum arms](#m-compliance) · [目标相对运动估计与失视预测 / Relative motion estimation through visibility loss](#m-relative) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-softdrone)

<a id="p-vegsample24"></a>

### 2024 · 面向空中植被取样的视觉伺服 / Visual Servoing for Aerial Vegetation Sampling Systems

Zahra Samadikhoshkho, Michael G. Lipsett · Drones 8(11), 605 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.3390/drones8110605>)

**方法 / Method**

利用卷积网络预测枝条抓点，结合知识蒸馏训练的图像伺服控制器，在标定不准时从图像误差生成跟踪指令。

A convolutional detector supplies branch grasp points to an image-based servo controller trained with knowledge distillation to handle camera calibration error.

**实验证据 / Evidence** · 仿真 / Simulation

论文在模拟植被取样中检验枝条跟踪与抓点对准。

The controller was evaluated in simulation for branch tracking and grasp-point alignment during vegetation sampling.

[图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [目标分割与操作部位定位 / Segmentation and interaction-site localization](#m-site) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-vegsample24)

<a id="p-zhang2023chatpm"></a>

### 2023 · 考虑旋翼气流的轻物体抓取运动规划 / Grasping Lightweight Objects With Chat-PM: A Rotorwash-Aware Motion Planning Method

Lixian Zhang, Chengzhe Han, Yimin Zhu, Yifei Dong, Xiaoyu Ji, Zhenting Zhao, Jianan Yang · IEEE Robotics and Automation Letters 8(12), 8114–8121 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2023.3325759>)

**方法 / Method**

用计算流体力学估算飞行和地面两种模式的旋翼流场，并用预测控制调节接近轨迹和推力，降低轻物体所在处的气流。

Flow simulations of aerial and ground modes inform an approach planner and predictive controller that adjust the path and thrust to limit airflow at the target.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

在 Chat-PM 空地两用原型上执行轻物体抓取，气流模型针对该构型建立。

Light-object grasps were demonstrated on the Chat-PM air–ground prototype using airflow models specific to its configuration.

[气动影响感知规划 / Aerodynamics-aware planning](#m-airflow) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-zhang2023chatpm)

<a id="p-hui2023equilibrium"></a>

### 2023 · 单向推力多旋翼空中操作的静力平衡交互力建模与控制 / Static-Equilibrium Oriented Interaction Force Modeling and Control of Aerial Manipulation with Uni-Directional Thrust Multirotors

Tong Hui, Matteo Fumagalli · IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/AIM46323.2023.10196117>)

**方法 / Method**

由机体倾角、臂构型及表面方向建立准静态力平衡模型，再以姿态与力反馈跟踪给定方向的作用力。

A quasi-static balance relates body tilt, link angle and surface slope to feasible forces, which a hybrid attitude–force loop tracks.

**实验证据 / Evidence** · 仿真 / Simulation

四旋翼加单杆的六组平面接触仿真检验了不同倾角下的力预测。

Six planar contact simulations with a quadrotor and a rigid link tested predicted forces at different inclinations.

[接触静力平衡与可施力方向 / Contact equilibrium and attainable force directions](#m-force-balance) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-hui2023equilibrium)

<a id="p-forceaxis21"></a>

### 2021 · 全驱动飞行器接触检查的主动交互力控制 / Active Interaction Force Control for Contact-Based Inspection With a Fully Actuated Aerial Vehicle

Karen Bodie et al. · IEEE Transactions on Robotics · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TRO.2020.3036623>)

**方法 / Method**

按方向调节机械阻抗，并在预定接触方向引入机载力传感器闭环，使探头能保持所需接触力。

Axis-selective impedance is combined with onboard force feedback on deliberate contact directions to regulate probe force.

**实验证据 / Evidence** · 真机实验 / Hardware

作者在全向倾转旋翼上用接触检查工具验证了对不同接触对象的力控制。

Contact inspection trials on an omnidirectional tiltrotor evaluated force regulation with a dedicated interaction tool.

[方向力控制与力位混合控制 / Directional force and hybrid force–motion control](#m-force) · [阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-forceaxis21)

<a id="p-bilateral21"></a>

### 2021 · 采用被动工具与并联位置／力控制的空中遥操作 / Aerial Tele-Manipulation with Passive Tool via Parallel Position/Force Control

Mostafa Mohammadi et al. · Applied Sciences · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.3390/app11198955>)

**方法 / Method**

自由飞行时从主端发送位姿参考，接触时用同一接口发送力参考，并将运动或接触力反馈给操作者。

The master commands pose in free flight and force in contact. Motion or force is returned to the operator’s haptic device.

**实验证据 / Evidence** · 真机实验 / Hardware

真机实验使用顶部安装被动顺应工具的四旋翼，文中报告遥操作接触和施力。

The physical quadrotor carries a passive compliant top tool for teleoperated contact and force regulation.

[阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · [双边遥操作与力觉回传 / Bilateral teleoperation and haptic feedback](#m-haptics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-bilateral21)

<a id="p-parallel21"></a>

### 2021 · 全向并联空中机械臂的动态末端跟踪 / Dynamic End Effector Tracking With an Omnidirectional Parallel Aerial Manipulator

Karen Bodie, Marco Tognon, Roland Siegwart · IEEE Robotics and Automation Letters · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2021.3101864>)

**方法 / Method**

三自由度并联臂用逆运动学跟踪末端，以动力学补偿项连到全向倾转基座的位姿控制器。

A dynamic compensation term couples the inverse kinematics of a three-degree-of-freedom parallel arm to an omnidirectional tiltrotor pose controller.

**实验证据 / Evidence** · 真机实验 / Hardware

实飞对比了主动臂和刚性固定臂的抗扰与末端跟踪，作者报告了快速轨迹下补偿项的局限。

Flight tests compared an active and a fixed arm for disturbance rejection and tracking, and found limits to compensation on fast trajectories.

[串联臂与并联臂布局 / Serial and parallel arm layouts](#m-kinematics) · [推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work](#m-thrust) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-parallel21)

<a id="p-welde2021dynamically"></a>

### 2021 · 欠驱动空中机械臂的动力学可行任务空间规划 / Dynamically Feasible Task Space Planning for Underactuated Aerial Manipulators

Jake Welde, James Paulos, Vijay Kumar · IEEE Robotics and Automation Letters · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2021.3051572>)

**方法 / Method**

利用机臂耦合系统的微分平坦性，将给定末端任务轨迹转换为同时满足运动学与欠驱动动力学的平坦输出轨迹族。

Differential flatness maps a prescribed end-effector task to a family of trajectories satisfying the coupled kinematics and underactuated dynamics.

**实验证据 / Evidence** · 仿真 / Simulation

变换臂构型和关节数的仿真包括四旋翼配两关节臂跟踪六自由度末端任务。

Simulations vary geometry and joint count and include a quadrotor with a two-joint arm following a six-DoF task.

[微分平坦性与任务轨迹反演 / Differential flatness and task-trajectory inversion](#m-flatness) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-welde2021dynamically)

<a id="p-q3-lee-kim-2021"></a>

### 2021 · 任意质心载荷的多空中机械臂协同估计与控制 / Estimation and Control of Cooperative Aerial Manipulators for a Payload with an Arbitrary Center-of-Mass

Hyeonbeom Lee, Uikyum Kim · Sensors · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.3390/s21196452>)

**方法 / Method**

利用多机抓点之间的相对几何与动力学，联合估计共载物体的质量和质心偏移，供运输控制使用。

Relative grasp geometry and dynamics allow the team to estimate a shared load’s mass and center-of-mass offset for transport control.

**实验证据 / Evidence** · 仿真 / Simulation

研究使用多架带臂飞行器的数值仿真，比较有噪观测下的载荷估计。

Numerical simulations compare shared-payload estimates for several aerial manipulators under noisy observations.

[质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · [多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control](#m-multi) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-lee-kim-2021)

<a id="p-q3-baraban-2020"></a>

### 2020 · 空中操作的自适应参数估计 / Adaptive Parameter Estimation for Aerial Manipulation

Gabriel Baraban, Matthew Sheckells, Soowon Kim, Marin Kobilarov · American Control Conference · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.23919/ACC45564.2020.9147517>)

**方法 / Method**

让质量参数随参考轨迹跟踪误差更新，参考模型自适应控制器据此调整推力，免去直接用加速度测质量。

A model-reference adaptive controller updates a mass parameter from tracking errors and adjusts thrust without measuring mass from acceleration.

**实验证据 / Evidence** · 真机实验 / Hardware

动捕环境的磁吸取箱实验中，自适应估计比滤波基线响应慢，但对噪声更不敏感。

In motion-capture box pickups with a magnetic gripper, the adaptive estimate responded more slowly than the filtered baseline but was less noisy.

[质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-baraban-2020)

<a id="p-longreach20"></a>

### 2020 · 考虑近表面气动效应的空中长臂动力学运动规划 / An Aerodynamic Extension for Motion Planning with Dynamics Awareness in Aerial Long-Reach Manipulators

Alvaro Caballero, Pedro J. Sanchez-Cuevas, Manuel Bejar, Guillermo Heredia, Miguel A. Trujillo, Anibal Ollero · International Journal of Aerospace Engineering · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1155/2020/6348035>)

**方法 / Method**

在机身与长臂的联合状态空间中扩展 RRT*，以闭环仿真预测臂运动和近表面旋翼气动效应是否导致轨迹碰撞。

An RRT* search of joint vehicle–arm states checks proposed branches through closed-loop rollouts that include arm coupling and near-surface rotor aerodynamics.

**实验证据 / Evidence** · 仿真 / Simulation

在桥墩与桥面接合处的仿真巡检中，对比了几何、考虑动力学、进一步考虑气动效应三种规划。

Simulated inspection at a bridge deck–pier junction compared geometric, dynamics-aware, and aerodynamics-aware planning.

[长臂与远距取样机构 / Long-reach arms and sampling tools](#m-remote-tool) · [约束采样与树搜索 / Constrained sampling and tree search](#m-sampling) · [气动影响感知规划 / Aerodynamics-aware planning](#m-airflow) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-longreach20)

<a id="p-benchmark20"></a>

### 2020 · 空中操作的台架与实飞评测协议 / Benchmarks for Aerial Manipulation

Alejandro Suarez et al. · IEEE Robotics and Automation Letters · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2020.2972870>)

**方法 / Method**

把台架和实飞试验分开定义，分别测量定位精度、重复性、执行时间、接触力或碰撞响应。

Separate bench and flight protocols measure positioning, repeatability, timing, contact force and impact response.

**实验证据 / Evidence** · 真机实验 / Hardware

两套轻型顺应机械臂原型演示了部分台架、室内和室外协议，论文列出的每项指标不一定都有实测值。

Two compliant prototypes illustrate selected bench, indoor and outdoor protocols. Not every proposed measure is reported for every platform.

[台架与实飞分项评测 / Bench-to-flight measurement protocols](#m-bench-hardware) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-benchmark20)

<a id="p-bimanual20"></a>

### 2020 · 常规与长臂构型下的顺应双臂空中操作 / Compliant Bimanual Aerial Manipulation: Standard and Long Reach Configurations

Alejandro Suarez et al. · IEEE Access · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/ACCESS.2020.2993101>)

**方法 / Method**

对机腹直装与长距摆挂的双臂使用统一模型，并结合关节顺应性与伺服反馈进行力位控制。

A unified model covers belly-mounted and long-reach pendulum-mounted dual arms, with force and position control through compliant joints and servo feedback.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

先用仿真检验任务，再在室内试验场用两类配置完成传感器安装试验。

Task sequences were tested in simulation before indoor sensor-installation experiments with both configurations.

[长臂与远距取样机构 / Long-reach arms and sampling tools](#m-remote-tool) · [双臂分工与约束操作 / Bimanual role allocation and constrained interaction](#m-cooperative) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-bimanual20)

<a id="p-deleaves"></a>

### 2020 · DeLeaves 无人机冠层枝叶取样器 / The DeLeaves: a UAV device for efficient tree canopy sampling

Guillaume Charron et al. · Journal of Unmanned Vehicle Systems · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1139/juvs-2020-0005>)

**方法 / Method**

下置取样杆的下夹爪将枝条导入切割器，上夹爪固定切下的样本，机载计算机可执行夹持与切割序列。

On a downward sampling pole, a lower gripper guides a branch into the cutter and an upper gripper retains the sample through a programmable cutting sequence.

**实验证据 / Evidence** · 真机实验 / Hardware

野外冠层试验检验了专用工具的取样能力，选枝与接近依赖操作者。

Field canopy sampling tested the dedicated tool with an operator selecting and approaching branches.

[长臂与远距取样机构 / Long-reach arms and sampling tools](#m-remote-tool) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-deleaves)

<a id="p-bodie2019inspection"></a>

### 2019 · 面向接触式检测的全向空中操作平台 / An Omnidirectional Aerial Manipulation Platform for Contact-Based Inspection

Karen Bodie, Maximilian Brunner, Michael Pantic, Stefan Walser, Patrick Pfändler, Ueli Angst, Roland Siegwart, Juan Nieto · Robotics: Science and Systems (RSS) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.15607/RSS.2019.XV.019>)

**方法 / Method**

机载深度相机估计局部表面法线，全向倾转旋翼将固定探头按法向对准，并可沿表面移动。

Onboard depth sensing estimates the surface normal, and an omnidirectional tiltrotor aligns a fixed probe and moves it along the surface.

**实验证据 / Evidence** · 真机实验 / Hardware

真机推滑及混凝土接触检测验证了面向检查工具的位姿与接触控制。

Physical push-and-slide and concrete inspection trials evaluated contact and tool alignment using a fixed probe.

[推力矢量与全向作业姿态 / Thrust vectoring and omnidirectional work](#m-thrust) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-bodie2019inspection)

<a id="p-pickrrt19"></a>

### 2019 · 基于采样的空中取放运动规划 / Sampling-based Motion Planning for Aerial Pick-and-Place

Hyoin Kim, Hoseong Seo, Jongchan Kim, H. Jin Kim · IEEE/RSJ IROS · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS40897.2019.8967922>)

**方法 / Method**

从起点和终点分别生长快速探索随机树（RRT*），在满足部分状态约束的多个途经构型中选择连接两棵树的路径。

A bidirectional RRT* planner merges start and goal trees through candidate waypoints satisfying partially specified states, selecting the merge by whole-path cost.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

论文在仿真和实物空中取放任务中验证给定抓取或放置途经条件的轨迹。

Simulation and physical aerial pick-and-place trials tested trajectories through partially specified pickup or placement waypoints.

[约束采样与树搜索 / Constrained sampling and tree search](#m-sampling) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pickrrt19)

<a id="p-tognon2018control"></a>

### 2018 · 面向任务约束空中操作的控制感知运动规划 / Control-Aware Motion Planning for Task-Constrained Aerial Manipulation

Marco Tognon, Elisabetta Cataldi, Hermes Amadeus Tello Chavez, Gianluca Antonelli, Juan Cortés, Antonio Franchi · IEEE Robotics and Automation Letters · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/LRA.2018.2803206>)

**方法 / Method**

在低维任务空间采样，并运行二阶逆运动学与动力学跟踪器预测全身轨迹，剔除碰撞或跟踪误差超限的路径。

The planner samples in task space and rolls out inverse differential kinematics and dynamics-based tracking to reject colliding or poorly tracked whole-body paths.

**实验证据 / Evidence** · 仿真 / Simulation

六旋翼加两关节臂在管道表面巡检仿真中保持探头垂直并沿表面运动。

A simulated hexarotor with a two-joint arm moves a probe along a pipe while maintaining its normal orientation.

[约束采样与树搜索 / Constrained sampling and tree search](#m-sampling) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-tognon2018control)

<a id="p-passive18"></a>

### 2018 · 基于无源性的空中机械臂顺应控制 / Passive Compliance Control of Aerial Manipulators

Min Jun Kim, Ribin Balachandran, Marco De Stefano, Konstantin Kondak, Christian Ott · IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/IROS.2018.8593718>)

**方法 / Method**

在机体坐标系表达末端顺应运动，并用无源性观测器与控制器管理机体端能量，使欠驱动平台与无源环境稳定交互。

End-effector compliance is defined in the fuselage frame and time-domain passivity control manages energy at the vehicle to stabilize interaction with passive environments.

**实验证据 / Evidence** · 仿真 / Simulation

论文给出稳定性分析，并以六自由度机械臂与悬浮基座的数值仿真验证。

The stability analysis is accompanied by numerical tests of a floating vehicle with a six-degree-of-freedom arm.

[阻抗、导纳与无源交互 / Impedance, admittance and passive interaction](#m-impedance) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-passive18)

<a id="p-morph18"></a>

### 2018 · 二维多连杆变形多旋翼的建模、控制与全身空中操作 / Transformable multirotor with two-dimensional multilinks: Modeling, control, and whole-body aerial manipulation

Moju Zhao et al. · International Journal of Robotics Research · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1177/0278364918801639>)

**方法 / Method**

把相连的旋翼机身本身当作夹爪，在力闭合约束下搜索兼顾悬停推力和关节转矩的包围构型。

Articulated rotor links act as the gripper, with a grasp-shape search balancing hover thrust and joint torques under a force-closure constraint.

**实验证据 / Evidence** · 真机实验 / Hardware

真机在空中变形并包围、搬运不同物体，抓持依靠二维可变形机身。

Hardware demonstrations used planar body reconfiguration to envelop and carry different objects.

[变构机身与包络抓取 / Morphing bodies and enveloping grasps](#m-morph) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-morph18)

<a id="p-uncalib17"></a>

### 2017 · 无人机空中操作的无标定视觉伺服 / Uncalibrated Visual Servo for Unmanned Aerial Manipulation

Angel Santamaria-Navarro, Patrick Grosch, Vincenzo Lippiello, Joan Solà, Juan Andrade-Cetto · IEEE/ASME Transactions on Mechatronics 22(4), 1610–1621 · 期刊 / Journal · [原文 / Primary source](<https://doi.org/10.1109/TMECH.2017.2682283>)

**方法 / Method**

按优先级依次处理避碰、腕端相机的图像伺服以及臂重心和关节构型，伺服律在线间接估计相机焦距。

Collision avoidance precedes wrist-camera image servoing and arm-posture tasks in a hierarchy that estimates focal length indirectly online.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真和实物试验比较各任务启用或停用时的表现并考察焦距标定误差。

Simulations and physical experiments assess activation of the individual tasks and sensitivity to focal-length calibration errors.

[图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [任务优先级与冗余运动分配 / Task priorities and redundancy resolution](#m-priority) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-uncalib17)

<a id="p-multirobot16"></a>

### 2016 · 多台空中机械臂的协调运动实验 / Experiments on coordinated motion of aerial robotic manipulators

G. Muscio et al. · IEEE International Conference on Robotics and Automation (ICRA) · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA.2016.7487252>)

**方法 / Method**

集中层给出各臂末端参考，单机层以零空间任务优先级分配运动，底层控制器跟踪各自的指令。

A centralized layer assigns tool references, local null-space controllers allocate motion, and low-level controllers track the commands.

**实验证据 / Evidence** · 真机实验 / Hardware

两架装备六自由度机械臂的多旋翼参与实物协调运动试验。

The coordinated-motion experiments used two physical multirotors carrying six-DoF arms.

[任务优先级与冗余运动分配 / Task priorities and redundancy resolution](#m-priority) · [多机末端协调与共载控制 / Multi-robot tool coordination and shared-load control](#m-multi) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-multirobot16)

<a id="p-q3-lee-2015"></a>

### 2015 · 未知载荷下空中机械臂的在线参数估计与控制 / Control of an aerial manipulator using on-line parameter estimator for an unknown payload

Hyeonbeom Lee, Suseong Kim, H. Jin Kim · IEEE CASE · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/CoASE.2015.7294098>)

**方法 / Method**

将未知载荷写入机臂动力学参数，在线估计质量相关项，并把估计值输入无源性控制器。

An online estimator identifies payload terms in the parameterized base–arm dynamics and feeds them to a passivity-based controller.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者在仿真中比较参数估计器，并用六旋翼和两关节臂验证了未知末端载荷下的飞行。

Estimator comparisons in simulation were complemented by a hexacopter flight with a two-joint arm and unknown tip payload.

[质量、质心与惯性参数辨识 / Payload mass, center-of-mass and inertia estimation](#m-payload) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-lee-2015)

<a id="p-priority14"></a>

### 2014 · 空中操作的多任务优先级控制 / Task Priority Control for Aerial Manipulation

Angel Santamaria-Navarro, Vincenzo Lippiello, Juan Andrade-Cetto · IEEE SSRR · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/SSRR.2014.7017672>)

**方法 / Method**

将腕端相机的视觉对准列为首要速度任务，利用其余运动自由度调整臂重心方向并改善可操作性和关节余量。

Wrist-camera visual alignment has first priority, and remaining motion freedom aligns arm mass with gravity and improves manipulability and joint-limit margins.

**实验证据 / Evidence** · 仿真 / Simulation

论文以 ROS 仿真展示四旋翼与机械臂同时执行视觉和姿态任务。

A ROS simulation demonstrates concurrent visual and posture tasks for a quadrotor and arm.

[任务优先级与冗余运动分配 / Task priorities and redundancy resolution](#m-priority) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-priority14)

<a id="p-thomas2014ibvs"></a>

### 2014 · 面向空中抓取与栖停的图像视觉伺服 / Toward Image Based Visual Servoing for Aerial Grasping and Perching

Justin Thomas, Giuseppe Loianno, Koushil Sreenath, Vijay Kumar · IEEE ICRA · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA.2014.6907149>)

**方法 / Method**

在矢状面内把单目图像中圆柱的两条边界作为平坦输出，在图像空间规划轨迹并用二阶动力学控制接近。

The two visible edges of a cylinder serve as flat outputs for sagittal-plane trajectory planning and second-order image-based control.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

仿真和实飞检验了圆柱抓取，实飞中偏航与侧向运动由外部动捕辅助稳定。

Cylinder grasps were evaluated in simulation and flight, with external motion capture stabilizing yaw and lateral motion in the flight test.

[图像与位姿视觉伺服 / Image- and pose-based visual servoing](#m-servo) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-thomas2014ibvs)

[返回方法目录 / Back to families](#families) · [仓库首页 / Repository home](../)
