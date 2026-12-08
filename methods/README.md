# 低空作业机械臂方法图谱 / Aerial Manipulation Method Atlas

[交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/methods/) · [仓库首页 / Repository home](../) · [方法目录 / Browse families](#families) · [论文索引 / Paper index](#studies)

[![低空作业机械臂学习方法总图 / Learning methods for aerial manipulation](overview.svg)](https://lianyi233.github.io/paper-reading/methods/)

[中文矢量全图](https://lianyi233.github.io/paper-reading/methods/overview.svg) · [Full figure in English](https://lianyi233.github.io/paper-reading/methods/overview-en.svg)

所有方法和它们之间的联系显示在同一张画布上。点选节点可以查看模型输入、动作输出和代表论文，点选连线可以阅读两种方法的关系。文献范围涵盖低空作业机械臂的深度学习、具身智能和视觉语言动作模型，以及支持飞行接近或主动观测的研究与评测。论文卡片分别注明了飞行器、云台、夹爪或多关节臂的动作和实验条件。

Every method and connection appears on one canvas. Select a node for model inputs, action outputs and representative papers, or a connection for the relationship between two methods. Coverage includes deep learning, embodied policies and vision–language–action models for aerial manipulation, alongside research and benchmarks for approach and active observation. Paper cards identify the controlled vehicle, gimbal, gripper or articulated arm and the setting used for evaluation.

**2026-12-08** · 6 个方法领域 / families · 21 种方法 / methods · 24 条文献 / publications · 36 条方法关联 / method connections

文献取自论文原文与作者项目页。年份依所引版本记录，出版类型与实验条件在论文卡片上分别标明。一篇研究可以在多个环节提供证据，13 篇归入多种方法，共形成 47 条方法与论文的对应关系。

Sources are original publications and author project pages. Years follow the cited records. Each paper card identifies publication type and experimental setting. 13 studies contribute to more than one method, giving 47 method–paper assignments.

图谱有 19 条同分支方法连线和 17 条跨分支方法连线。“组合使用”表示论文把两种做法用在同一系统或流程中。“方法对照”指出两种做法在输入、输出或求解方式上的区别。每条线都附有说明和论文卡片，可据此核对原文是否做过直接实验比较。

The graph contains 19 within-family and 17 cross-family method links. “Used together” connects approaches combined in a reported system or workflow. “Method comparison” identifies a difference in inputs, outputs or procedure. Each connection cites paper cards where readers can check whether the authors ran a head-to-head experiment.

<a id="families"></a>

## 方法目录 / Browse by family

- [作业目标感知 / Embodied perception](#f-perception) · 3 种方法 / methods · 4 篇论文 / papers
- [语言任务推理 / Language-guided reasoning](#f-reasoning) · 3 种方法 / methods · 4 篇论文 / papers
- [模仿学习与生成策略 / Imitation and generative policies](#f-demonstration) · 3 种方法 / methods · 4 篇论文 / papers
- [强化学习与机臂协同 / Whole-body reinforcement learning](#f-learning) · 3 种方法 / methods · 3 篇论文 / papers
- [空中视觉语言动作（VLA） / Aerial VLA policies](#f-aerial-vla) · 4 种方法 / methods · 11 篇论文 / papers
- [训练数据与策略评测 / Policy data and evaluation](#f-evaluation) · 5 种方法 / methods · 7 篇论文 / papers

### 对照阅读 / Comparative reading

从感兴趣的方法出发，先看它用什么信息、要求什么条件，再比较两篇工作的实验平台和实际任务。下列路径可以直接跳转到方法节点。

Start from the information a method uses and the assumptions it makes, then compare the platforms and tasks behind the evidence. These paths link directly to method entries.

- 比较飞行器带夹爪作业时的动作空间，以及加入多关节机械臂后策略需要联合预测的动作。 Compare the actions of a gripper-equipped aircraft with the joint and base actions predicted for an articulated aerial manipulator. [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · [飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper)
- 看飞行接近策略如何决定停下，再读基准如何定义成功到达。 Read how an approach policy decides to stop, then check how the benchmark measures arrival. [语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation)
- 从场景中的语言目标追踪到局部机臂动作，比较逐层决策和动作预测各自使用的信息。 Trace a language goal from a scene to local whole-body actions and compare the inputs used at each level. [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · [场景图定位作业点 / Scene-graph task grounding](#m-scene-graph)

<a id="f-perception"></a>

## 作业目标感知 / Embodied perception

从空中观测和语言描述中找出物体，定位手可以抓在哪里、物体可以放在哪里。

Use aerial observations and language to locate a target, a graspable part or a placement site.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-perception)

**分支内导航 / Methods in this family**

- [语言目标与抓点定位 / Target and grasp grounding](#m-site)
- [主动观察与抓姿筛选 / Active grasp viewpoints](#m-active)
- [目标图像引导的放置 / Visual goals for placement](#m-vlm-placement)

<a id="m-site"></a>

### 语言目标与抓点定位 / Target and grasp grounding

AeroGrab 根据场景短语和物体描述定位目标，抓取网络从目标区域的 RGB-D 观测生成候选抓姿。AERMANI-VLM 用分割掩膜和深度为抓取或放置技能提供位置。

AeroGrab grounds a scene and object description, then proposes grasps from the target region in the RGB-D observation. AERMANI-VLM supplies positions to pick and place skills using masks and depth.

**比较时关注 / What to compare**

比较语言描述定位的是环境、物体还是抓取部位，以及深度怎样把二维掩膜转换为可执行的空间目标。

Check which part of a description identifies the scene, object or grasp site, and how depth turns an image mask into a spatial target.

**代表工作 / Representative studies**

- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

**关联方法 / Related methods**

- [主动观察与抓姿筛选 / Active grasp viewpoints](#m-active) · **组合使用 / Used together**. AeroGrab 用候选抓点的可达性决定当前观测是否足够，反馈可触发再观察。 AeroGrab uses grasp feasibility to decide whether the current view suffices or another observation is needed.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [目标图像引导的放置 / Visual goals for placement](#m-vlm-placement) · **方法对照 / Method comparison**. 语言和深度既可用于寻找物体上的抓点，也可落到环境中的放置点。两种空间参照和评价误差不同。 Language and depth can localize a site on an object for grasping or a site in the scene for release. The spatial references and errors differ.
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [视觉语言模型选择技能 / Visual skill selection](#m-skill-call) · **组合使用 / Used together**. AERMANI-VLM 选出抓取或放置技能后，将掩膜和深度恢复的位置作为该技能的目标。 After AERMANI-VLM selects pick or place, mask and depth estimates supply the target position for that skill.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-site) · [返回目录 / Families](#families)

<a id="m-active"></a>

### 主动观察与抓姿筛选 / Active grasp viewpoints

当前视角无法提供可行抓取时，移动机体复观目标，再按机械臂可达性及机身避碰条件排序。

The aircraft moves to reveal further grasp candidates and ranks them for arm reach and whole-body collision clearance.

**比较时关注 / What to compare**

看下一视角由哪项判断触发，以及候选姿态检查是否包括旋翼和机身。

Identify what triggers a new view and which parts of the vehicle enter collision checks.

**代表工作 / Representative studies**

- 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

**关联方法 / Related methods**

- [语言目标与抓点定位 / Target and grasp grounding](#m-site) · **组合使用 / Used together**. AeroGrab 用候选抓点的可达性决定当前观测是否足够，反馈可触发再观察。 AeroGrab uses grasp feasibility to decide whether the current view suffices or another observation is needed.
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view) · **方法对照 / Method comparison**. ActiveFly 为回答问题获取视角，AeroGrab 为露出可抓部位改变视角。两者都主动移动相机，选择下一次观察的依据不同。 ActiveFly seeks views that support an answer. AeroGrab seeks views that expose a reachable grasp site. Their criteria for moving the camera differ.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [反馈驱动的程序修订 / Program repair from feedback](#m-task-program) · **方法对照 / Method comparison**. AeroGrab 主动换视角寻找可行抓姿。Fly-by-Code 的诊断程序在仿真中换视角，用于核实先前执行是否成功。 AeroGrab changes viewpoint to find feasible grasps. Fly-by-Code changes viewpoint during simulated diagnosis to verify an earlier task outcome.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-active) · [返回目录 / Families](#families)

<a id="m-vlm-placement"></a>

### 目标图像引导的放置 / Visual goals for placement

由语言和场景图像生成放置标记或完成后的场景，再用深度恢复放置点、物体姿态或可执行轨迹。

An edited image depicts a placement marker or a completed scene. Depth and geometry recover a placement point, object pose or executable path.

**比较时关注 / What to compare**

比较模型输出的几何量、后续规划器和实机释放误差，尤其区分预测落点与直接输出机臂动作。

Compare the predicted geometry, downstream planner and physical release error. A predicted placement point differs from direct arm or vehicle action.

**代表工作 / Representative studies**

- 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
- 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)

**关联方法 / Related methods**

- [语言目标与抓点定位 / Target and grasp grounding](#m-site) · **方法对照 / Method comparison**. 语言和深度既可用于寻找物体上的抓点，也可落到环境中的放置点。两种空间参照和评价误差不同。 Language and depth can localize a site on an object for grasping or a site in the scene for release. The spatial references and errors differ.
  - 2026 · [AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators](#p-aermaniplace26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · **方法对照 / Method comparison**. 一种方法让模型给出放置后的视觉目标，再规划三维轨迹；另一种让局部策略直接预测机身、关节和夹爪动作。 One system predicts a visual goal and plans a 3D path. The other directly decodes local base, joint and gripper action chunks.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vlm-placement) · [返回目录 / Families](#families)

<a id="f-reasoning"></a>

## 语言任务推理 / Language-guided reasoning

从一个语言目标确定作业地点、选择下一项技能，或利用执行反馈修改任务程序。

Ground a goal in a worksite, choose a skill from current observations or revise a program using execution feedback.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-reasoning)

**分支内导航 / Methods in this family**

- [场景图定位作业点 / Scene-graph task grounding](#m-scene-graph)
- [视觉语言模型选择技能 / Visual skill selection](#m-skill-call)
- [反馈驱动的程序修订 / Program repair from feedback](#m-task-program)

<a id="m-scene-graph"></a>

### 场景图定位作业点 / Scene-graph task grounding

把语言目标对应到地图中的物体实例，在对象附近找到可进入操作的区域，再调用局部机臂策略。

Resolve a language goal to an object instance in a mapped scene, find a feasible region around it and hand control to a local whole-body skill.

**比较时关注 / What to compare**

核对地图怎样获得，并分别看找对物体、到达合适位姿和完成局部操作的成功率。

Check how the map is obtained and distinguish object grounding, feasible arrival and local execution outcomes.

**代表工作 / Representative studies**

- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

**关联方法 / Related methods**

- [视觉语言模型选择技能 / Visual skill selection](#m-skill-call) · **方法对照 / Method comparison**. 两种系统都把长指令拆成可执行步骤。一种在地图中选物体与作业区域，另一种根据当前图像和历史决定下一项离散技能。 Both decompose instructions. One selects a mapped object and worksite. The other chooses a discrete skill from current views and execution history.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · **组合使用 / Used together**. 场景图把指令定位到对象和作业点，局部全身 VLA 接管后联合预测机身、关节与夹爪动作。 A scene graph grounds the instruction to an object and worksite. There a local whole-body VLA predicts base, joint and gripper actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · **组合使用 / Used together**. 跨作业点实验证明阶段可能各自失败。论文分别统计语言定位、跨区飞行、进入操作条件和局部技能结果。 Cross-site experiments score grounding, transfer, handoff and local skills separately to identify where execution fails.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-scene-graph) · [返回目录 / Families](#families)

<a id="m-skill-call"></a>

### 视觉语言模型选择技能 / Visual skill selection

AERMANI-VLM 结合指令、当前画面和执行历史，从预定义技能中选择下一步。ActiveFly 把问题先分解成观察动作，再由策略控制机体和云台采集证据。

AERMANI-VLM selects a predefined skill using the instruction, current view and execution history. ActiveFly turns a question into an observation plan before a vehicle-and-gimbal policy acquires evidence.

**比较时关注 / What to compare**

记录上层模型可以选择的动作，以及各项技能接收的参数、执行反馈和终止条件。

Identify the available high-level actions and the parameters, feedback and stopping conditions used by each skill.

**代表工作 / Representative studies**

- 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)

**关联方法 / Related methods**

- [场景图定位作业点 / Scene-graph task grounding](#m-scene-graph) · **方法对照 / Method comparison**. 两种系统都把长指令拆成可执行步骤。一种在地图中选物体与作业区域，另一种根据当前图像和历史决定下一项离散技能。 Both decompose instructions. One selects a mapped object and worksite. The other chooses a discrete skill from current views and execution history.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [反馈驱动的程序修订 / Program repair from feedback](#m-task-program) · **方法对照 / Method comparison**. AERMANI-VLM 在执行时从技能库选择动作。Fly-by-Code 生成调用机器人接口的程序，另写诊断程序检查失败后再修改。 AERMANI-VLM selects skills during execution. Fly-by-Code writes a program that calls robot APIs and uses a separate diagnostic program to investigate failures.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- [语言目标与抓点定位 / Target and grasp grounding](#m-site) · **组合使用 / Used together**. AERMANI-VLM 选出抓取或放置技能后，将掩膜和深度恢复的位置作为该技能的目标。 After AERMANI-VLM selects pick or place, mask and depth estimates supply the target position for that skill.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
- [机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view) · **组合使用 / Used together**. ActiveFly 先根据问题生成观察计划，再由动作模型预测机体和云台运动，以获得回答所需的画面。 ActiveFly converts a question to a viewing plan. Its action model then moves the vehicle and gimbal to acquire images needed for the answer.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-skill-call) · [返回目录 / Families](#families)

<a id="m-task-program"></a>

### 反馈驱动的程序修订 / Program repair from feedback

语言模型生成调用机器人接口的任务程序。执行结果含糊时，模型另外生成观察或交互探查程序，在仿真中补充证据后修订原程序。

A language model writes a task program that calls robot APIs. When outcomes are ambiguous, it writes a separate program for visual inspection or interaction probes in simulation, then revises the task.

**比较时关注 / What to compare**

区分产生诊断信息的仿真过程与最终程序的实机执行，并比较误报完成和整次任务成功。

Distinguish simulated diagnosis from physical execution of the resulting program, and compare false completion with mission success.

**代表工作 / Representative studies**

- 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)

**关联方法 / Related methods**

- [视觉语言模型选择技能 / Visual skill selection](#m-skill-call) · **方法对照 / Method comparison**. AERMANI-VLM 在执行时从技能库选择动作。Fly-by-Code 生成调用机器人接口的程序，另写诊断程序检查失败后再修改。 AERMANI-VLM selects skills during execution. Fly-by-Code writes a program that calls robot APIs and uses a separate diagnostic program to investigate failures.
  - 2026 · [AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models](#p-aermanivlm26)
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
- [主动观察与抓姿筛选 / Active grasp viewpoints](#m-active) · **方法对照 / Method comparison**. AeroGrab 主动换视角寻找可行抓姿。Fly-by-Code 的诊断程序在仿真中换视角，用于核实先前执行是否成功。 AeroGrab changes viewpoint to find feasible grasps. Fly-by-Code changes viewpoint during simulated diagnosis to verify an earlier task outcome.
  - 2026 · [Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback](#p-flybycode)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-program) · [返回目录 / Families](#families)

<a id="f-demonstration"></a>

## 模仿学习与生成策略 / Imitation and generative policies

从示范学会操作动作，再让生成的轨迹适应飞行平台的运动能力和抓后的载荷。

Learn motion from demonstrations, then adapt sampled trajectories to flight dynamics and payloads.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-demonstration)

**分支内导航 / Methods in this family**

- [视觉示范与动作模仿 / Visuomotor imitation](#m-imitation)
- [跨本体示范迁移 / Cross-embodiment transfer](#m-guided)
- [物理约束引导动作采样 / Physics-guided sampling](#m-physics)

<a id="m-imitation"></a>

### 视觉示范与动作模仿 / Visuomotor imitation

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

- [跨本体示范迁移 / Cross-embodiment transfer](#m-guided) · **组合使用 / Used together**. 手持示范训练视觉扩散策略，部署到飞行平台时，控制器给出的跟踪代价进一步调整同一策略的动作样本。 Handheld demonstrations train the diffusion policy. During airborne deployment, controller tracking costs steer that policy’s action samples.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [物理约束引导动作采样 / Physics-guided sampling](#m-physics) · **组合使用 / Used together**. 同一扩散策略先从动作示范拟合，再在推理时利用飞行器可跟踪的运动范围引导采样。 The diffusion policy is learned from demonstrations, and then its action sampling is steered by the trackability of the target aircraft.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **组合使用 / Used together**. 生成器提供带状态、图像和动作标签的操作示范，后续比较在这些轨迹上学习的视觉策略与 VLA。 The generator supplies manipulation demonstrations with states, images and actions. Visuomotor and language-conditioned policies learn from these trajectories.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · **方法对照 / Method comparison**. 两者都从示范学动作块。局部全身 VLA 还读取语言并输出机体与关节指令；户外插入系统的扩散策略输出工具运动供全身控制器跟踪。 Both learn action sequences from demonstrations. The language-conditioned whole-body policy issues base and arm targets, while the outdoor insertion policy predicts tool motion for a whole-body controller.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-imitation) · [返回目录 / Families](#families)

<a id="m-guided"></a>

### 跨本体示范迁移 / Cross-embodiment transfer

UMI-on-Air 从手持夹爪轨迹学习空中作业所需的工具动作。π, But Make It Fly 从地面机械臂数据预训练的 π₀ 出发，用空中任务数据适配模型。

UMI-on-Air learns tool motion from handheld-gripper trajectories. π, But Make It Fly adapts a model pretrained on fixed-base manipulation to aerial data.

**比较时关注 / What to compare**

记录源示范和目标平台各自能执行的动作，以及迁移后如何处理飞行器的跟踪误差与载荷。

Identify the action spaces of the source demonstrations and target platform, then examine tracking errors and payloads after transfer.

**代表工作 / Representative studies**

- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

**关联方法 / Related methods**

- [视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · **组合使用 / Used together**. 手持示范训练视觉扩散策略，部署到飞行平台时，控制器给出的跟踪代价进一步调整同一策略的动作样本。 Handheld demonstrations train the diffusion policy. During airborne deployment, controller tracking costs steer that policy’s action samples.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [物理约束引导动作采样 / Physics-guided sampling](#m-physics) · **组合使用 / Used together**. 手持示范的扩散策略和地面操作预训练的 π₀ 都迁移到飞行平台。前者以跟踪代价引导采样，后者让采样符合载荷约束。 Both transfer learned actions to flight. UMI-on-Air steers diffusion by tracking cost, while π, But Make It Fly steers sampling using payload constraints.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-guided) · [返回目录 / Families](#families)

<a id="m-physics"></a>

### 物理约束引导动作采样 / Physics-guided sampling

在动作生成过程中引入平台跟踪代价或载荷物理约束，调整扩散或流匹配给出的动作样本。

Shape diffusion or flow-based action samples with platform tracking costs or payload constraints during generation.

**比较时关注 / What to compare**

辨别引导来自轨迹可跟踪性还是载荷约束；两种系统采用的操作机构不同。

Identify guidance from trackability versus payload physics, and compare the physical end effectors.

**代表工作 / Representative studies**

- 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

**关联方法 / Related methods**

- [视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · **组合使用 / Used together**. 同一扩散策略先从动作示范拟合，再在推理时利用飞行器可跟踪的运动范围引导采样。 The diffusion policy is learned from demonstrations, and then its action sampling is steered by the trackability of the target aircraft.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
- [跨本体示范迁移 / Cross-embodiment transfer](#m-guided) · **组合使用 / Used together**. 手持示范的扩散策略和地面操作预训练的 π₀ 都迁移到飞行平台。前者以跟踪代价引导采样，后者让采样符合载荷约束。 Both transfer learned actions to flight. UMI-on-Air steers diffusion by tracking cost, while π, But Make It Fly steers sampling using payload constraints.
  - 2026 · [UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies](#p-umionair)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper) · **组合使用 / Used together**. π, But Make It Fly 将载荷约束加入动作采样，影响的是抓起物体时给飞控的动作，而语言条件与机腹夹爪接口仍由同一策略使用。 In π, But Make It Fly, payload-aware sampling shapes the actions passed to flight control while the same policy uses language and a body-mounted gripper interface.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-physics) · [返回目录 / Families](#families)

<a id="f-learning"></a>

## 强化学习与机臂协同 / Whole-body reinforcement learning

用任务奖励学习机身与关节怎样配合，并研究观测不完整、惯性变化时的策略执行。

Learn to coordinate vehicle and arm motion under task rewards, partial observations and changing dynamics.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-learning)

**分支内导航 / Methods in this family**

- [奖励驱动的机臂控制 / Whole-body RL control](#m-rl)
- [特权教师与视觉蒸馏 / Visual policy distillation](#m-teacher)
- [强化策略与动力学补偿 / RL with dynamics compensation](#m-residual)

<a id="m-rl"></a>

### 奖励驱动的机臂控制 / Whole-body RL control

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

- [特权教师与视觉蒸馏 / Visual policy distillation](#m-teacher) · **组合使用 / Used together**. 教师用特权状态和奖励学习抓取，学生再依赖腕部、机身点云和本体反馈复现动作；两阶段共享同一机臂任务。 A teacher learns the grasp from rewards and privileged states. A student reproduces it using body and wrist point clouds and proprioception.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
- [强化策略与动力学补偿 / RL with dynamics compensation](#m-residual) · **组合使用 / Used together**. Pratap Singh 等的学习外环产生联合动作，内环估计执行期间出现的未知动力学误差。 In Pratap Singh and colleagues’ design, the learned outer loop requests joint action while the inner estimator compensates dynamics errors.
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **组合使用 / Used together**. AeroManip-VLA 先用奖励训练空中操作子技能，再由专家按任务阶段编排子技能生成供模仿的轨迹。 In AeroManip-VLA, reward-trained aerial subskills are sequenced by a task expert to produce trajectories for imitation.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-rl) · [返回目录 / Families](#families)

<a id="m-teacher"></a>

### 特权教师与视觉蒸馏 / Visual policy distillation

先让教师策略读取仿真完整状态，再训练仅依赖可部署观测及历史的学生复现行为。

Distill a teacher with access to simulator state into a student restricted to deployable observations and history.

**比较时关注 / What to compare**

检查学生仍使用的状态量，区分仿真锁定物体、原生接触和真机保持抓持。

Check student inputs and distinguish virtual attachment, native contact and physical grasp retention.

**代表工作 / Representative studies**

- 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)

**关联方法 / Related methods**

- [奖励驱动的机臂控制 / Whole-body RL control](#m-rl) · **组合使用 / Used together**. 教师用特权状态和奖励学习抓取，学生再依赖腕部、机身点云和本体反馈复现动作；两阶段共享同一机臂任务。 A teacher learns the grasp from rewards and privileged states. A student reproduces it using body and wrist point clouds and proprioception.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
- [强化策略与动力学补偿 / RL with dynamics compensation](#m-residual) · **方法对照 / Method comparison**. 教师蒸馏让依赖有限观测的学生复现抓取。另一项工作把飞行中的动力学误差交给内环估计器，两者处理的未知量和所需监督不同。 Distillation teaches a student to grasp from partial observations. An alternative RL system estimates dynamics errors during flight. They address different unknowns using different supervision.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **方法对照 / Method comparison**. 策略蒸馏传递的是教师行为；专家轨迹生成管线还能产生带阶段标签、供多种下游策略复用的数据。 Distillation transfers teacher behavior, while expert-data pipelines can also export labeled trajectories for different downstream policies.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-teacher) · [返回目录 / Families](#families)

<a id="m-residual"></a>

### 强化策略与动力学补偿 / RL with dynamics compensation

强化学习外环从六自由度末端目标产生机臂联合指令，内环在跟踪时估计并补偿由快速臂运动或载荷造成的未知动力学变化。

An RL outer policy maps six-dimensional tool targets to vehicle and arm commands. An inner estimator compensates for dynamics changes from arm motion or payloads during tracking.

**比较时关注 / What to compare**

用相同外环在不同内环和载荷下的实验，判断末端跟踪误差改善属于策略还是执行环节。

Compare inner loops and payloads with the same outer policy to identify where tracking accuracy changes.

**代表工作 / Representative studies**

- 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

**关联方法 / Related methods**

- [奖励驱动的机臂控制 / Whole-body RL control](#m-rl) · **组合使用 / Used together**. Pratap Singh 等的学习外环产生联合动作，内环估计执行期间出现的未知动力学误差。 In Pratap Singh and colleagues’ design, the learned outer loop requests joint action while the inner estimator compensates dynamics errors.
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)
- [特权教师与视觉蒸馏 / Visual policy distillation](#m-teacher) · **方法对照 / Method comparison**. 教师蒸馏让依赖有限观测的学生复现抓取。另一项工作把飞行中的动力学误差交给内环估计器，两者处理的未知量和所需监督不同。 Distillation teaches a student to grasp from partial observations. An alternative RL system estimates dynamics errors during flight. They address different unknowns using different supervision.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty](#p-rlest26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-residual) · [返回目录 / Families](#families)

<a id="f-aerial-vla"></a>

## 空中视觉语言动作（VLA） / Aerial VLA policies

比较图像和指令如何映射到不同动作，包括机臂联合动作、夹爪开闭、飞行航点和观察视角。

Compare the action spaces predicted from images and language, including arm and base targets, gripper commands, flight waypoints and camera motion.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-aerial-vla)

**分支内导航 / Methods in this family**

- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla)
- [飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper)
- [语言引导的接近与停止 / Approach and stop actions](#m-vla-flight)
- [机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view)

<a id="m-vla"></a>

### 机身与机械臂联合解码 / Joint base and arm decoding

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

- [目标图像引导的放置 / Visual goals for placement](#m-vlm-placement) · **方法对照 / Method comparison**. 一种方法让模型给出放置后的视觉目标，再规划三维轨迹；另一种让局部策略直接预测机身、关节和夹爪动作。 One system predicts a visual goal and plans a 3D path. The other directly decodes local base, joint and gripper action chunks.
  - 2026 · [AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow](#p-aeroplaceflow26)
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [场景图定位作业点 / Scene-graph task grounding](#m-scene-graph) · **组合使用 / Used together**. 场景图把指令定位到对象和作业点，局部全身 VLA 接管后联合预测机身、关节与夹爪动作。 A scene graph grounds the instruction to an object and worksite. There a local whole-body VLA predicts base, joint and gripper actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper) · **方法对照 / Method comparison**. 机腹夹爪可用飞行器运动把夹爪送到目标；带关节臂的策略还要分配机体与手臂动作。三种工作的输出自由度与实机证据不同。 Body-mounted grippers rely on base motion for reach. With an articulated arm, the policy can allocate motion to the joints as well. Compare output dimensions and hardware evidence.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · **组合使用 / Used together**. AIR-VLA+ 在 AIR-VLA 任务上检验级联动作解码。基准给出比较所用的指令与场景，模型定义怎样分配机臂动作。 AIR-VLA+ tests its cascaded action decoder on AIR-VLA. The benchmark defines instructions and scenarios, while the decoder specifies how actions are allocated.
  - 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin) · **组合使用 / Used together**. 机身和腕部相机沿同一条合成轨迹生成观测，训练局部 π₀.₅ 预测同步的机身与关节动作。 Body and wrist observations are synthesized along the same trajectory to train a local π₀.₅ policy to predict coordinated vehicle and joint actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · **方法对照 / Method comparison**. 两者都从示范学动作块。局部全身 VLA 还读取语言并输出机体与关节指令；户外插入系统的扩散策略输出工具运动供全身控制器跟踪。 Both learn action sequences from demonstrations. The language-conditioned whole-body policy issues base and arm targets, while the outdoor insertion policy predicts tool motion for a whole-body controller.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control](#p-zhanwild)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla) · [返回目录 / Families](#families)

<a id="m-vla-gripper"></a>

### 飞行夹爪动作预测 / Flying-gripper actions

用图像和语言确定抓取动作。较小的动作接口只判断夹爪开闭，较大的接口还给出供飞控跟踪的相对位姿及夹爪动作。

Images and language specify the grasp. Interfaces range from a binary gripper decision to a relative tool pose plus a gripper command tracked by flight control.

**比较时关注 / What to compare**

看夹爪是否固定在机腹，动作是否接入实机闭环；预测对一次开闭与成功完成一次空中取放需要不同证据。

Check how the gripper is mounted and whether its policy was in the physical loop. Command accuracy and complete aerial pick-and-place are different endpoints.

**代表工作 / Representative studies**

- 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

**关联方法 / Related methods**

- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · **方法对照 / Method comparison**. 机腹夹爪可用飞行器运动把夹爪送到目标；带关节臂的策略还要分配机体与手臂动作。三种工作的输出自由度与实机证据不同。 Body-mounted grippers rely on base motion for reach. With an articulated arm, the policy can allocate motion to the joints as well. Compare output dimensions and hardware evidence.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- [语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · **方法对照 / Method comparison**. 飞到目标附近与夹爪在正确时刻闭合需要不同的输出。对照两篇工作的实飞结果时，可查清实际进入飞行闭环的是哪项动作。 Arriving near an object and closing the gripper at the right instant require different outputs. Compare which decisions actually reached the physical flight loop.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment](#p-aerovlaplusxu26)
- [物理约束引导动作采样 / Physics-guided sampling](#m-physics) · **组合使用 / Used together**. π, But Make It Fly 将载荷约束加入动作采样，影响的是抓起物体时给飞控的动作，而语言条件与机腹夹爪接口仍由同一策略使用。 In π, But Make It Fly, payload-aware sampling shapes the actions passed to flight control while the same policy uses language and a body-mounted gripper interface.
  - 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-gripper) · [返回目录 / Families](#families)

<a id="m-vla-flight"></a>

### 语言引导的接近与停止 / Approach and stop actions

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

- [机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view) · **方法对照 / Method comparison**. 到达策略输出机体位移与停止信号；主动观察或构图还需要控制相机朝向，同一飞行位置可以产生不同的作业结果。 Arrival policies predict vehicle motion and stopping. Observation and framing also depend on camera orientation at that position.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper) · **方法对照 / Method comparison**. 飞到目标附近与夹爪在正确时刻闭合需要不同的输出。对照两篇工作的实飞结果时，可查清实际进入飞行闭环的是哪项动作。 Arriving near an object and closing the gripper at the right instant require different outputs. Compare which decisions actually reached the physical flight loop.
  - 2026 · [DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation](#p-dronevla26)
  - 2026 · [AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment](#p-aerovlaplusxu26)
- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · **组合使用 / Used together**. HUGE-Bench 的目标接近、道路和建筑巡检采用不同终点与过程指标。读策略结果时可沿此边查看每个指标实际测了什么。 HUGE-Bench evaluates target approach, road and building inspection using task-specific stages and endpoints.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin) · **组合使用 / Used together**. HUGE-Bench 将数字场景中的飞行轨迹与图像、子任务标注配对，以训练并评测识别、接近和停止。 HUGE-Bench pairs digital-twin flight trajectories with views and subtask labels to train and evaluate recognition, approach and stopping.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-flight) · [返回目录 / Families](#families)

<a id="m-vla-view"></a>

### 机体与云台主动观测 / Vehicle and gimbal actions

由问题、观测指令或构图要求生成机体和相机的动作序列，下一帧观测再进入策略。

A question, observation instruction or framing request determines vehicle and camera actions, with subsequent views fed back to the policy.

**比较时关注 / What to compare**

检查是否分别控制云台和机体，以及任务以获取问题所需信息、满足画面构图还是到达位置计分。

Check independent gimbal and vehicle control, and whether evaluation measures information acquisition, framing or arrival.

**代表工作 / Representative studies**

- 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
- 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)

**关联方法 / Related methods**

- [主动观察与抓姿筛选 / Active grasp viewpoints](#m-active) · **方法对照 / Method comparison**. ActiveFly 为回答问题获取视角，AeroGrab 为露出可抓部位改变视角。两者都主动移动相机，选择下一次观察的依据不同。 ActiveFly seeks views that support an answer. AeroGrab seeks views that expose a reachable grasp site. Their criteria for moving the camera differ.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments](#p-singh2026aerograb)
- [视觉语言模型选择技能 / Visual skill selection](#m-skill-call) · **组合使用 / Used together**. ActiveFly 先根据问题生成观察计划，再由动作模型预测机体和云台运动，以获得回答所需的画面。 ActiveFly converts a question to a viewing plan. Its action model then moves the vehicle and gimbal to acquire images needed for the answer.
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
- [语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · **方法对照 / Method comparison**. 到达策略输出机体位移与停止信号；主动观察或构图还需要控制相机朝向，同一飞行位置可以产生不同的作业结果。 Arrival policies predict vehicle motion and stopping. Observation and framing also depend on camera orientation at that position.
  - 2026 · [AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control](#p-aerovlaxu26)
  - 2026 · [ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception](#p-activefly26)
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · **组合使用 / Used together**. UAV-CinePilot 同时给出机体和云台的动作，并分别检查运镜达成、主体在画和指定构图。 UAV-CinePilot pairs vehicle-and-gimbal controls with separate measures of camera motion, subject retention and requested framing.
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-view) · [返回目录 / Families](#families)

<a id="f-evaluation"></a>

## 训练数据与策略评测 / Policy data and evaluation

比较专家轨迹和真实场景数据的生成方式，再按作业阶段、机器人动作接口和任务结果检验策略。

Compare how expert trajectories and scene data are generated, then evaluate policies by task stage, action interface and outcome.

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#f-evaluation)

**分支内导航 / Methods in this family**

- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert)
- [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin)
- [跨本体策略对照评测 / Matched embodiment evaluation](#m-modular)
- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation)
- [分阶段任务评测 / Task-stage metrics](#m-task-metrics)

<a id="m-expert"></a>

### 脚本与策略生成示范 / Scripted and RL demonstrations

在并行仿真中用脚本或学得的子技能生成轨迹，按阶段、接触或成功事件筛选。

Generate simulated trajectories with scripts or learned subskills and filter using contact, stage or success events.

**比较时关注 / What to compare**

检查示范生成在哪些构型运行，下游策略训练和评测用了哪些任务。

Check which embodiments generated demonstrations and which tasks trained and evaluated downstream policies.

**代表工作 / Representative studies**

- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

**关联方法 / Related methods**

- [特权教师与视觉蒸馏 / Visual policy distillation](#m-teacher) · **方法对照 / Method comparison**. 策略蒸馏传递的是教师行为；专家轨迹生成管线还能产生带阶段标签、供多种下游策略复用的数据。 Distillation transfers teacher behavior, while expert-data pipelines can also export labeled trajectories for different downstream policies.
  - 2026 · [部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations](#p-partialgrasp26)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · **组合使用 / Used together**. AeroManip-VLA 将强化学习子技能与任务规则合成的示范用于策略评测，轨迹上的事件还能把失败定位到具体阶段。 AeroManip-VLA evaluates policies using demonstrations generated from RL skills and task rules, with events that localize failures to task stages.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · **组合使用 / Used together**. AeroManip-VLA 生成专家示范时记录事件，后续可用同一事件定义定位策略失败环节。 AeroManip-VLA logs events during expert data generation and reuses event definitions to locate policy failures.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [跨本体策略对照评测 / Matched embodiment evaluation](#m-modular) · **组合使用 / Used together**. AM-Bench 在可独立配置机体与控制器的任务中提供脚本专家，能把数据生成条件与待评估策略的配置对应起来。 AM-Bench supplies scripted experts on tasks with configurable platforms and controllers, allowing demonstration conditions to be paired with policy tests.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin) · **方法对照 / Method comparison**. 真实场景重建提供多视角画面与碰撞几何。强化学习专家和脚本提供操作动作；两种数据生成途径对接触与视觉的覆盖不同。 Reconstructed scenes provide views and collision geometry. RL experts and scripts provide manipulation actions. These data pipelines cover visual conditions and contact in different ways.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [奖励驱动的机臂控制 / Whole-body RL control](#m-rl) · **组合使用 / Used together**. AeroManip-VLA 先用奖励训练空中操作子技能，再由专家按任务阶段编排子技能生成供模仿的轨迹。 In AeroManip-VLA, reward-trained aerial subskills are sequenced by a task expert to produce trajectories for imitation.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · **组合使用 / Used together**. 生成器提供带状态、图像和动作标签的操作示范，后续比较在这些轨迹上学习的视觉策略与 VLA。 The generator supplies manipulation demonstrations with states, images and actions. Visuomotor and language-conditioned policies learn from these trajectories.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-expert) · [返回目录 / Families](#families)

<a id="m-digital-twin"></a>

### 真实场景合成观测 / Scene-based synthetic views

用真实场景重建渲染轨迹沿途的相机画面。HUGE-Bench 把三维高斯与碰撞网格对齐，其他工作用高斯场景补充飞行数据或合成机身与手腕视角。

Render camera observations along trajectories in reconstructed scenes. HUGE-Bench aligns Gaussian splats to a collision mesh. Other systems synthesize navigation data or paired body and wrist views.

**比较时关注 / What to compare**

分别核对视觉观测、飞行轨迹与接触动力学的来源，以及模型是在数字场景还是真实机器人上评测。

Check the sources of images, flight trajectories and contact dynamics, and where evaluation takes place.

**代表工作 / Representative studies**

- 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- 2026 · [让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation](#p-pifly)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

**关联方法 / Related methods**

- [语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · **组合使用 / Used together**. HUGE-Bench 将数字场景中的飞行轨迹与图像、子任务标注配对，以训练并评测识别、接近和停止。 HUGE-Bench pairs digital-twin flight trajectories with views and subtask labels to train and evaluate recognition, approach and stopping.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · **组合使用 / Used together**. 机身和腕部相机沿同一条合成轨迹生成观测，训练局部 π₀.₅ 预测同步的机身与关节动作。 Body and wrist observations are synthesized along the same trajectory to train a local π₀.₅ policy to predict coordinated vehicle and joint actions.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **方法对照 / Method comparison**. 真实场景重建提供多视角画面与碰撞几何。强化学习专家和脚本提供操作动作；两种数据生成途径对接触与视觉的覆盖不同。 Reconstructed scenes provide views and collision geometry. RL experts and scripts provide manipulation actions. These data pipelines cover visual conditions and contact in different ways.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-digital-twin) · [返回目录 / Families](#families)

<a id="m-modular"></a>

### 跨本体策略对照评测 / Matched embodiment evaluation

固定任务后独立更换本体、控制器或策略，用成对的条件比较定位系统性能差异。

Hold the task fixed and vary the embodiment, controller or policy independently for matched comparisons.

**比较时关注 / What to compare**

核查四种机臂配置和理想末端参照的含义，并区分仿真交叉比较与少量实机验证。

Differentiate the four aerial platforms from the idealized tool reference and hardware checks from simulator comparisons.

**代表工作 / Representative studies**

- 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

**关联方法 / Related methods**

- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · **组合使用 / Used together**. AM-Bench 在可切换本体、控制器和动作接口的仿真中评测包括 π₀ 系列在内的策略，以配对设置分辨系统差异。 AM-Bench tests policies including the π₀ family in a modular simulator with matched embodiment, controller and action-interface conditions.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **组合使用 / Used together**. AM-Bench 在可独立配置机体与控制器的任务中提供脚本专家，能把数据生成条件与待评估策略的配置对应起来。 AM-Bench supplies scripted experts on tasks with configurable platforms and controllers, allowing demonstration conditions to be paired with policy tests.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-modular) · [返回目录 / Families](#families)

<a id="m-vla-evaluation"></a>

### 动作接口与任务评测 / Action-interface evaluation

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

- [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · **组合使用 / Used together**. AIR-VLA+ 在 AIR-VLA 任务上检验级联动作解码。基准给出比较所用的指令与场景，模型定义怎样分配机臂动作。 AIR-VLA+ tests its cascaded action decoder on AIR-VLA. The benchmark defines instructions and scenarios, while the decoder specifies how actions are allocated.
  - 2026 · [AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots](#p-airvlaplus)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- [语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · **组合使用 / Used together**. HUGE-Bench 的目标接近、道路和建筑巡检采用不同终点与过程指标。读策略结果时可沿此边查看每个指标实际测了什么。 HUGE-Bench evaluates target approach, road and building inspection using task-specific stages and endpoints.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
- [机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view) · **组合使用 / Used together**. UAV-CinePilot 同时给出机体和云台的动作，并分别检查运镜达成、主体在画和指定构图。 UAV-CinePilot pairs vehicle-and-gimbal controls with separate measures of camera motion, subject retention and requested framing.
  - 2026 · [UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?](#p-cinepilot26)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **组合使用 / Used together**. AeroManip-VLA 将强化学习子技能与任务规则合成的示范用于策略评测，轨迹上的事件还能把失败定位到具体阶段。 AeroManip-VLA evaluates policies using demonstrations generated from RL skills and task rules, with events that localize failures to task stages.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [跨本体策略对照评测 / Matched embodiment evaluation](#m-modular) · **组合使用 / Used together**. AM-Bench 在可切换本体、控制器和动作接口的仿真中评测包括 π₀ 系列在内的策略，以配对设置分辨系统差异。 AM-Bench tests policies including the π₀ family in a modular simulator with matched embodiment, controller and action-interface conditions.
  - 2026 · [AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning](#p-ambench)
- [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · **组合使用 / Used together**. 导航的终点、操作任务的阶段完成和带语言的综合评分对应不同评测量；这些基准给出了各自的指标定义。 Navigation endpoints, manipulation-stage completion and composite language-task scores quantify different outcomes. Each benchmark defines its own metrics.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-vla-evaluation) · [返回目录 / Families](#families)

<a id="m-task-metrics"></a>

### 分阶段任务评测 / Task-stage metrics

按空间、语义或长程指令分组，或标注释放、意外接触等事件，以识别任务在哪一段失败。

Group instructions by spatial, semantic or long-horizon demands, or label events to locate the stage of failure.

**比较时关注 / What to compare**

综合得分、阶段成功率、整次任务成功率有不同分母，跨论文比较时应保留原指标。

Composite scores, stage success and end-to-end success use different denominators. Retain the original metrics.

**代表工作 / Representative studies**

- 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
- 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)
- 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)

**关联方法 / Related methods**

- [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · **组合使用 / Used together**. 导航的终点、操作任务的阶段完成和带语言的综合评分对应不同评测量；这些基准给出了各自的指标定义。 Navigation endpoints, manipulation-stage completion and composite language-task scores quantify different outcomes. Each benchmark defines its own metrics.
  - 2026 · [HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks](#p-huge2026)
  - 2026 · [AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation](#p-airvla)
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · **组合使用 / Used together**. AeroManip-VLA 生成专家示范时记录事件，后续可用同一事件定义定位策略失败环节。 AeroManip-VLA logs events during expert data generation and reuses event definitions to locate policy failures.
  - 2026 · [AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations](#p-aeromanipvla)
- [场景图定位作业点 / Scene-graph task grounding](#m-scene-graph) · **组合使用 / Used together**. 跨作业点实验证明阶段可能各自失败。论文分别统计语言定位、跨区飞行、进入操作条件和局部技能结果。 Cross-site experiments score grounding, transfer, handoff and local skills separately to identify where execution fails.
  - 2026 · [从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation](#p-wholebodyvla2026)

[交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#m-task-metrics) · [返回目录 / Families](#families)

<a id="studies"></a>

## 论文与实验证据 / Studies and experimental evidence

每篇论文只列一次。方法链接可返回对应的分支，原文链接指向期刊、会议、预印本或作者项目页。

Each paper appears once below. Method links lead back to the relevant branches. Source links open the publication or author project page.

<a id="p-activefly26"></a>

### 2026 · ActiveFly-Bench：为回答问题而规划观察视角及机体与云台动作 / ActiveFly-Bench: Aligning Embodied Question Answering with Vision-Language-Action for Aerial Embodied Perception

Weichen Zhang et al. · arXiv:2607.10180 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2607.10180>)

**方法 / Method**

视觉语言模型根据问题与初始画面生成观察计划，VLA 根据计划、当前图像和机体状态输出细粒度机体与云台动作，再用取得的观测序列作答。

A VLM plans an observation from a question and initial image. A VLA uses the plan, current view and UAV state to control the aircraft and gimbal, then the accumulated views support the answer.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

基准同时收录仿真与室内外实采轨迹，并分别评估问答、观察行为规划和细粒度控制。作者还在地面计算与飞行器协作的真机系统上部署了 ActiveFly。

Simulation and real indoor/outdoor trajectories support separate evaluations of answering, observation planning and motion control. The authors also deployed ActiveFly on a physical UAV with ground–air collaborative computation.

[视觉语言模型选择技能 / Visual skill selection](#m-skill-call) · [机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-activefly26)

<a id="p-zhanwild"></a>

### 2026 · 机载感知、策略学习与全身控制的户外空中操作 / Aerial Manipulation in the Wild with Onboard Perception, Policy Learning, and Whole-Body Control

Yuanzhu Zhan et al. · arXiv:2609.30521 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.30521>)

**方法 / Method**

室内示范训练的扩散策略给出工具运动，机载激光惯性里程计和全身预测控制器支持户外执行。

An indoor-trained diffusion policy proposes tool motion, with onboard lidar–inertial odometry and whole-body predictive control for outdoor execution.

**实验证据 / Evidence** · 真机实验 / Hardware

实体平台的插入任务包括五次室内与三次室外试验。

The physical insertion evaluation includes five indoor and three outdoor trials.

[视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-zhanwild)

<a id="p-aerialdialogue26"></a>

### 2026 · AerialVLA：根据导航进度主动发问的无人机对话导航 / AerialVLA: A Vision-Language-Action Model for Aerial Navigation with Online Dialogue

Jinyu Chen, Hongyu Li, Zongheng Tang, Xiaoduo Li, Wenjun Wu, Si Liu · AAAI 2026 · 会议 / Conference · [原文 / Primary source](<https://ojs.aaai.org/index.php/AAAI/article/view/38878>)

**方法 / Method**

融合带地理位置的历史俯视观测与对话，根据估计的任务进度决定继续移动或发问，导航动作预测三维航点增量。

A georegistered history of overhead observations and dialogue informs progress estimation, which alternates between querying and predicting three-dimensional waypoint increments.

**实验证据 / Evidence** · 仿真 / Simulation

UNOD 导航评测以语言模型扮演回答询问的指挥员，成功条件是停止在目标邻域。该方法提供在线澄清指令的对照，任务终点为航迹终点。

In the UNOD navigation protocol, a language model plays the commander who answers queries, and success is stopping near the destination. The study provides a dialogue and trajectory-endpoint comparison.

[语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerialdialogue26)

<a id="p-aermaniplace26"></a>

### 2026 · AERMANI-PLACE：由图像标记生成空中放置点 / AERMANI-PLACE: Language Guided Object Placement with Aerial Manipulators

Sarthak Mishra, Ritama Sanyal, Rishabh Dev Yadav, Wei Pan, Spandan Roy · arXiv:2606.14531 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.14531>)

**方法 / Method**

图像编辑模型按语言指令在场景图上标出放置位置。系统用深度将标记转换为三维坐标，在局部检查碰撞后规划下降和释放动作。输出为释放点，末端朝向没有单独预测。

An image editor marks the instructed placement location. Depth lifts the marker to metric coordinates, local collision checks refine it, and a top-down approach releases the object. The model specifies a release point rather than a full tool orientation.

**实验证据 / Evidence** · 真机实验 / Hardware

100 个室内任务评估放置点预测，作者报告成功率 87%。四自由度臂四旋翼在 25 次实体放置中完成 18 次；两组实验的分母和评价阶段不同。

The authors report 87% placement success on a 100-task indoor test set. A quadrotor with a four-DoF arm completed 18 of 25 physical placements. The two figures refer to separate evaluations.

[目标图像引导的放置 / Visual goals for placement](#m-vlm-placement) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermaniplace26)

<a id="p-aermanivlm26"></a>

### 2026 · AERMANI-VLM：用结构化提示选择空中取放技能 / AERMANI-VLM: Structured Prompting and Reasoning for Aerial Manipulation with Vision Language Models

Sarthak Mishra, Rishabh Dev Yadav, Avirup Das, Saksham Gupta, Wei Pan, Spandan Roy · IEEE/RSJ IROS 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2511.01472>)

**方法 / Method**

预训练 VLM 读取机载画面、语言指令、执行历史和技能清单，每轮选一个离散技能。分割和深度估计给出抓取或放置位置，再由底层控制器执行。

A pretrained VLM uses onboard imagery, instructions, execution history and a skill list to choose one discrete skill per cycle. Segmentation and depth supply grasp or placement locations to the controllers that execute the skill.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者在仿真和室内真机上验证多步取放，展示从搜索紫色杯子一直到放上木桌的过程。被评估的是视觉语言模型指导的技能调用，飞行和机械臂的连续动作由预定义技能实现。

Simulation and indoor hardware tests cover multistep pick-and-place, including searching for a purple cup and placing it on a wooden table. The evaluated model selects skills. Their implementations provide continuous flight and manipulation commands.

[语言目标与抓点定位 / Target and grasp grounding](#m-site) · [视觉语言模型选择技能 / Visual skill selection](#m-skill-call) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aermanivlm26)

<a id="p-singh2026aerograb"></a>

### 2026 · 面向杂乱环境空中抓取的统一框架 / AeroGrab: A Unified Framework for Aerial Grasping in Cluttered Environments

Shivansh Pratap Singh, Naveen Sudheer Nair, Samaksh Ujjawal, Sarthak Mishra, Soham Patil, Rishabh Dev Yadav, Spandan Roy · IEEE/RSJ IROS 2026 (author project) · 会议 / Conference · [原文 / Primary source](<https://aerograb.github.io/>)

**方法 / Method**

语言指令先定位场景与目标，抓取网络根据各视角的目标区域预测六自由度抓姿，再按机械臂可达性和整机碰撞条件筛选。

A language query identifies the scene and target. A grasp network proposes six-degree-of-freedom grasps from the target region in each view, filtered for arm reach and whole-body collisions.

**实验证据 / Evidence** · 真机实验 / Hardware

作者报告了杂乱桌面、经窗口接近目标和货架取物三种实机实验。

Hardware trials covered cluttered tabletops, approaches through windows, and objects on shelves.

[语言目标与抓点定位 / Target and grasp grounding](#m-site) · [主动观察与抓姿筛选 / Active grasp viewpoints](#m-active) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-singh2026aerograb)

<a id="p-aeromanipvla"></a>

### 2026 · AeroManip-VLA：用强化学习生成示范，训练和评测空中操作的视觉语言动作策略 / AeroManip-VLA: Scalable Vision-Language-Action Learning for Aerial Manipulation with RL-Generated Demonstrations

Rui Huang, Yanlin Mu, Lidong Li, Yucong Wang, Zichen Yan, Lin Zhao · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.36915>)

**方法 / Method**

并行物理仿真中组合强化学习子技能和专家规则生成示范，随后根据接触、掉落等事件筛选轨迹与分析失败。

Parallel physics simulation combines RL skills with expert rules, then filters trajectories and diagnoses failures from contact and drop events.

**实验证据 / Evidence** · 仿真 / Simulation

示范涉及下置夹爪和前伸关节臂两种构型；公开的策略对比分数集中于杂货取放任务。

Data generation covers an underslung gripper and a front-mounted articulated arm. Reported policy comparisons focus on grocery pick-and-place.

[脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeromanipvla)

<a id="p-aeroplaceflow26"></a>

### 2026 · AeroPlace-Flow：由语言描述的放置终态恢复三维物体轨迹 / AeroPlace-Flow: Language-Grounded Object Placement for Aerial Manipulators via Visual Foresight and Object Flow

Sarthak Mishra, Rishabh Dev Yadav, Naveen Nair, Wei Pan, Spandan Roy · IEEE/RSJ IROS 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2603.07744>)

**方法 / Method**

根据语言与 RGB-D 观测生成放置后的目标图像，恢复物体接触区域和三维几何，再优化持物轨迹以避开障碍。控制器协调机体和关节，跟踪由物体轨迹得到的末端参考。

A language instruction and RGB-D views condition an edited goal image. The system recovers contact geometry, optimizes a collision-aware trajectory for the held object, and tracks the derived tool references through coordinated base and joint motion.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

四旋翼搭载三自由度臂，在动捕室内对已抓稳的物体做放置实验；20 次中 15 次落在 5 厘米容差内。该数字衡量从持物状态开始的放置，不包含寻找并抓起物体。

A quadrotor with a three-DoF arm placed an already grasped object in a motion-capture lab. Fifteen of twenty attempts finished within 5 cm. The measured task starts with a held object and excludes initial search and grasp.

[目标图像引导的放置 / Visual goals for placement](#m-vlm-placement) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aeroplaceflow26)

<a id="p-aerovlaplusxu26"></a>

### 2026 · AeroVLA+：双视角飞行策略的机载推理与实地检验 / AeroVLA+: A Minimalist End-to-End Vision-Language-Action Framework for UAV Navigation with Onboard Deployment

Peng Xu, Chengcheng Wang, Linbo Wang, Xiaoheng Deng, Shaohua Wan · arXiv:2612.03001 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2612.03001>)

**方法 / Method**

沿用 AeroVLA 的双视角、粗方位提示与飞行／停止接口，比较提示粒度与描述扰动，并把量化后的策略部署到 Jetson Orin NX。

Building on AeroVLA’s dual views, coarse bearing hints and motion/stop interface, this work tests prompt perturbations and deploys a quantized policy on a Jetson Orin NX.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

预先记录目标 GNSS 坐标，动作由操作员确认。两个实地环境共 16 次试飞，9 次在目标水平距离 5 米内由模型发起停止并悬停；该指标衡量目标接近。

Target coordinates were registered before flight and actions required operator confirmation. In 9 of 16 field trials, the policy issued a stop within 5 m horizontally and the aircraft hovered. This measures approach and stopping.

[语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerovlaplusxu26)

<a id="p-aerovlaxu26"></a>

### 2026 · AeroVLA：利用前视与下视图像控制目标接近及停止 / AeroVLA: A Vision-Language-Action Model for UAV Navigation via Minimalist End-to-End Control

Peng Xu, Zhengnan Deng, Jiayan Deng, Zonghua Gu, Shaohua Wan · ECCV 2026 · 会议 / Conference · [原文 / Primary source](<https://xupeng23.github.io/AeroVLA/>)

**方法 / Method**

将前视、下视图像拼接，结合目标描述与粗方向提示，自回归输出前进、高度和偏航增量，并预测降落触发信号。早期预印本名为 AerialVLA。

A front/down image mosaic, target description and coarse bearing cue condition autoregressive predictions of forward, vertical and yaw increments plus a landing trigger. The preprint used the name AerialVLA.

**实验证据 / Evidence** · 仿真 / Simulation

原论文在 TravelUAV 已见与未见场景进行仿真比较，动作接口指向飞行器。项目页的连续控制演示也在仿真中运行。

The original work compares policies in seen and unseen TravelUAV environments. Its actions command the aircraft, and the continuous-control demonstration also runs in simulation.

[语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-aerovlaxu26)

<a id="p-airvlaplus"></a>

### 2026 · AIR-VLA+：用级联动作解码器与非对称混合专家协调飞行和机械臂操作 / AIR-VLA+: Decoupling Movement and Manipulation via Cascaded Dual-Action Decoders with Asymmetric MoE for Aerial Robots

Jianli Sun et al. · arXiv · Jun · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.12859>)

**方法 / Method**

流匹配架构先解码机械臂运动，再以手臂特征和夹爪相对物体的视觉线索生成飞行动作。

A flow-matching architecture decodes manipulation first, then conditions flight actions on arm features and gripper–object visual cues.

**实验证据 / Evidence** · 仿真 / Simulation

论文在 AIR-VLA 仿真任务上比较双解码器及特征融合方式，报告的综合评分与任务成功率含义不同。

The decoder and fusion comparisons are on simulated AIR-VLA tasks. The aggregate benchmark score is distinct from task success.

[机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvlaplus)

<a id="p-airvla"></a>

### 2026 · AIR-VLA：面向空中操作的视觉语言动作系统 / AIR-VLA: Vision-Language-Action Systems for Aerial Manipulation

Sun et al. · ICML · 会议 / Conference · [原文 / Primary source](<https://proceedings.mlr.press/v306/sun26an.html>)

**方法 / Method**

建立带语言指令及人工遥操作示范的物理仿真任务，用空间、语义和长程任务分别评估 VLA 与 VLM。

A physics-based suite with language instructions and human demonstrations evaluates VLA and VLM capabilities across spatial, semantic and long-horizon tasks.

**实验证据 / Evidence** · 仿真 / Simulation

ICML 论文报告 3,000 条仿真示范，评测覆盖机体运动、操作和高层规划。

The ICML paper reports 3,000 simulated demonstrations and evaluations of vehicle motion, manipulation and high-level planning.

[机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-airvla)

<a id="p-ambench"></a>

### 2026 · AM-Bench：模块化空中操作策略学习仿真基准 / AM-Bench: A Modular Simulation Suite and Benchmark for Aerial Manipulation Policy Learning

Wang et al. · CoRL · 会议 / Conference · [原文 / Primary source](<https://ambench.github.io/>)

**方法 / Method**

在相同任务上分别更换本体、动作接口、底层控制器和策略，结合脚本专家与分阶段成功条件开展配对比较。

Matched tasks vary embodiment, action interface, low-level controller and policy, alongside scripted experts and stage-specific success criteria.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

四种机臂配置、12 项任务的主要对比来自仿真。论文另以实机核验部分物理效应与学习流程。

The main comparisons across four aerial platforms and 12 tasks are simulated. Hardware validates selected physical effects and one learning pipeline.

[脚本与策略生成示范 / Scripted and RL demonstrations](#m-expert) · [跨本体策略对照评测 / Matched embodiment evaluation](#m-modular) · [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-ambench)

<a id="p-dronevla26"></a>

### 2026 · DroneVLA：从语言和图像预测空中夹爪开闭 / DroneVLA: VLA-Based Aerial Manipulation

Fawad Mehboob, MoniJesu Wonders James, Amir Atef Habel, Jeffrin Sam, Miguel Altamirano Cabrera, Dzmitry Tsetserukou · HRI Companion 2026, 1135–1139 · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1145/3776734.3794572>)

**方法 / Method**

机载 RGB 图像和目标指令输入轻量策略，由它预测机腹单自由度夹爪的开或闭。空间定位、接近航迹及面向人的运动另由感知与规划控制模块处理。

A lightweight policy reads an onboard RGB frame and target instruction and predicts an open or close command for a belly-mounted one-DoF gripper. Separate perception, planning and control modules handle positioning and approach.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

Unity 中的 10 次测试均预测对夹爪开闭。真实飞行评估了定位与导航；作者明确夹爪 VLA 未接入实机飞控闭环，此处没有实飞抓取或人机递交成功率。

The binary command was correct in ten Unity checks. Physical trials assessed localization and navigation. The authors state that the gripper VLA was outside the real flight loop, so no closed-loop physical grasp or handover rate was measured.

[飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-dronevla26)

<a id="p-flybycode"></a>

### 2026 · Fly-by-Code 空中操作的主动查看与物理探测 / Fly-by-Code: Embodied Coding Agents for Aerial Manipulation with Active Visual and Physical Feedback

Jaewoo Lee et al. · arXiv:2610.12549 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.12549>)

**方法 / Method**

语言模型生成任务程序，并在仿真中另写观察或探查程序，补充执行证据后修改任务程序。

A coding agent generates a task program and separate simulated viewing or probing programs, then revises the task program from the additional evidence.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

六项仿真任务有成组反馈对照，经修订的程序还在实机演示了多阶段操作。

Paired feedback comparisons span six simulated tasks. Revised programs also execute multistage interactions on hardware.

[反馈驱动的程序修订 / Program repair from feedback](#m-task-program) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flybycode)

<a id="p-wholebodyvla2026"></a>

### 2026 · 从局部全身视觉语言动作策略到跨场景作业点的空中操作 / From Local Whole-Body VLA Behaviors to Scene-Scale Aerial Manipulation

Weixiang Guo, Rui Jin et al. · arXiv · Sep · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2609.39670>)

**方法 / Method**

场景图确定作业对象与可接近区域。合成示范训练的 π₀.₅ 同时读取机身和手腕图像，联合预测机体、手臂和夹爪动作，再按实测进度对齐动作段。

A scene graph identifies objects and feasible approach regions. A π₀.₅ policy trained on synthetic demonstrations reads body and wrist views, predicts joint base, arm and gripper actions, and aligns action chunks to measured progress.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

五类跨作业点任务在仿真中合计 21/50 成功；实体取瓶浇花任务为 2/5。系统使用已配准地图。

The system completed 21/50 simulated multi-site missions and 2/5 physical bottle-to-watering trials using a registered map.

[场景图定位作业点 / Scene-graph task grounding](#m-scene-graph) · [机身与机械臂联合解码 / Joint base and arm decoding](#m-vla) · [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin) · [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-wholebodyvla2026)

<a id="p-q3-deshmukh-2026"></a>

### 2026 · 基于强化学习的欠驱动空中机械臂末端全局位姿控制 / Global End-Effector Pose Control of an Underactuated Aerial Manipulator via Reinforcement Learning

Shlok Deshmukh, Javier Alonso-Mora, Sihao Sun · IEEE ICRA · 会议 / Conference · [原文 / Primary source](<https://doi.org/10.1109/ICRA57385.2026.11696202>)

**方法 / Method**

仿真中训练 PPO 策略输出机体加速度、角速度和关节目标，由增量非线性动态逆姿态控制和关节 PID 跟踪。

A PPO policy supplies base acceleration, body rates and joint targets to an incremental nonlinear dynamic inversion attitude controller and a joint PID loop.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

两自由度差动臂四旋翼完成带载位姿跟踪和推箱实飞，载荷下仍有末端位姿误差。

Flight tests on a quadrotor with a differential two-DoF arm cover loaded pose tracking and pushing. Residual pose errors persist under load.

[奖励驱动的机臂控制 / Whole-body RL control](#m-rl) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-q3-deshmukh-2026)

<a id="p-huge2026"></a>

### 2026 · HUGE-Bench：低空巡检、测绘和目标接近的高层指令评测 / HUGE-Bench: A Benchmark for High-Level UAV Vision-Language-Action Tasks

Jingyu Guo et al. · ECCV 2026 · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2603.19822>)

**方法 / Method**

用真实场景配准的 3D 高斯与网格重建生成带子任务标注的飞行轨迹，对 OpenVLA、π₀、π₀.₅ 等策略分别检验目标识别、路径阶段完成与飞行避碰。

Aligned Gaussian splats and meshes of real sites support subtask-labeled flights and tests of OpenVLA, π₀ and π₀.₅ on process completion, terminal accuracy and collision avoidance.

**实验证据 / Evidence** · 仿真 / Simulation

四个数字孪生场景、八类任务包含道路与建筑巡检。Landing 在目标上方降至指定高度并悬停。另采集的 500 条真机建筑巡检轨迹用于训练数据对照，策略统一在仿真中评测。

Four digital twins and eight tasks include road and building inspection. Landing ends in a hover above the target. A training-data comparison uses 500 real inspection flights and evaluates all learned policies in simulation.

[语言引导的接近与停止 / Approach and stop actions](#m-vla-flight) · [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin) · [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · [分阶段任务评测 / Task-stage metrics](#m-task-metrics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-huge2026)

<a id="p-rlest26"></a>

### 2026 · 以强化学习与内环动力学估计控制不确定条件下的空中操作 / Reinforcement Learning with Inner-loop Dynamics Estimator for Aerial Manipulation under Uncertainty

Shivansh Pratap Singh et al. · arXiv:2606.16621 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2606.16621>)

**方法 / Method**

强化学习外环将六自由度末端目标映射为机臂联合指令，内环估计动力学误差并在跟踪时补偿。

An RL outer loop maps six-DoF tool targets to whole-body commands. An inner dynamics estimator compensates tracking errors.

**实验证据 / Evidence** · 真机实验 / Hardware

四旋翼搭载三自由度臂，在不同载荷下与 RL 加 PID、RL 加增量动态逆等内环进行了实机对比。

A quadrotor with a three-DoF arm was tested under varying loads against RL with PID and RL with INDI plus PID.

[奖励驱动的机臂控制 / Whole-body RL control](#m-rl) · [强化策略与动力学补偿 / RL with dynamics compensation](#m-residual) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-rlest26)

<a id="p-cinepilot26"></a>

### 2026 · UAV-CinePilot：用指令驱动飞行与云台协同完成航拍构图 / UAV-CinePilot: Can Embodied Foundation Models Master Autonomous Aerial Cinematography?

Xiangdong Li, Jianli Sun, Sibing Wei, Siyao Liu, Changtao Miao, Jian Di, Deyi Ji, Yonglin Tian · arXiv:2611.39384 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2611.39384>)

**方法 / Method**

把航拍指令、视觉历史和机体状态映射到六维动作块，联合预测机体三向位移与偏航、云台俯仰与相对偏航。分项度量运镜完成、主体在画和指定构图。

Filming instructions, image history and vehicle state condition six-dimensional action chunks for base translation and yaw plus gimbal pitch and yaw. Metrics separate camera motion, subject retention and requested framing.

**实验证据 / Evidence** · 仿真 / Simulation

九种策略在十幅仿真地图共用 2,460 个闭环测试案例。即使主体仍在画面中，指定构图也可能随运动丢失；验证对象是机体与相机。

Nine policies share 2,460 closed-loop test cases across ten simulated maps. Subjects can remain visible even when the requested framing is lost. The tested embodiment is an aircraft with a camera gimbal.

[机体与云台主动观测 / Vehicle and gimbal actions](#m-vla-view) · [动作接口与任务评测 / Action-interface evaluation](#m-vla-evaluation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-cinepilot26)

<a id="p-umionair"></a>

### 2026 · UMI-on-Air：将手持示教技能迁移到空中机械臂 / UMI-on-Air: Embodiment-Aware Guidance for Embodiment-Agnostic Visuomotor Policies

Harsh Gupta et al. · ICRA 2026 · 会议 / Conference · [原文 / Primary source](<https://umi-on-air.github.io/>)

**方法 / Method**

从手持夹爪示范学习扩散策略，在推理时用目标平台的轨迹跟踪代价梯度调整动作采样。

A diffusion policy learns from handheld demonstrations. At inference, gradients of the target controller’s tracking cost guide the action samples.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

作者比较多种仿真任务，并在带四关节臂的六旋翼上测试插销及柠檬取放，实飞用动捕定位。

Simulation studies span several tasks. Physical insertion and lemon pick-and-place use a four-joint arm on a hexarotor with motion capture.

[视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · [跨本体示范迁移 / Cross-embodiment transfer](#m-guided) · [物理约束引导动作采样 / Physics-guided sampling](#m-physics) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-umionair)

<a id="p-partialgrasp26"></a>

### 2026 · 部分可见条件下全身协同的空中抓取与提离 / Whole-Body Aerial Grasping and Lifting via Partial Visual Observations

Jiaye Jin et al. · arXiv:2610.00404 · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2610.00404>)

**方法 / Method**

特权状态教师通过奖励学习抓取与提离，再将行为蒸馏到只读取双视角点云、观测历史和本体状态的循环学生策略。

A privileged-state teacher learns grasp and lift by RL. A recurrent student imitates its behavior from dual-view point clouds, history and proprioception.

**实验证据 / Evidence** · 仿真 / Simulation

主要结果使用仿真锁定与载荷模型。跨模拟器补充试验包括原生接触，文中没有报告实机抓持保持率。

Main trials use virtual latching and a payload model. Additional cross-simulator tests include native contact. Physical retention rates were not reported.

[奖励驱动的机臂控制 / Whole-body RL control](#m-rl) · [特权教师与视觉蒸馏 / Visual policy distillation](#m-teacher) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-partialgrasp26)

<a id="p-pifly"></a>

### 2026 · 让π飞起来：物理引导的VLA空中迁移 / π, But Make It Fly: Physics-Guided Transfer of VLA Models to Aerial Manipulation

Tucker et al. · arXiv · Mar · 预印本 / Preprint · [原文 / Primary source](<https://arxiv.org/abs/2603.25038>)

**方法 / Method**

以地面操作预训练的 π₀ 为起点，加入数字场景的导航训练和载荷约束引导的流匹配动作采样。

A ground-pretrained π₀ policy adds navigation training on reconstructed scenes and payload-guided flow sampling for aerial interaction.

**实验证据 / Evidence** · 仿真与真机 / Simulation and hardware

实飞使用机腹夹持装置，体现的是飞行器带夹爪的迁移；装置没有独立的多关节手臂。

Physical tests use a body-mounted gripper. The transfer concerns a flying gripper without an independently articulated arm.

[跨本体示范迁移 / Cross-embodiment transfer](#m-guided) · [物理约束引导动作采样 / Physics-guided sampling](#m-physics) · [飞行夹爪动作预测 / Flying-gripper actions](#m-vla-gripper) · [真实场景合成观测 / Scene-based synthetic views](#m-digital-twin) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-pifly)

<a id="p-flyinghand"></a>

### 2025 · Flying Hand：末端中心的飞行机械臂遥操作及策略学习 / Flying Hand: End-Effector-Centric Framework for Versatile Aerial Manipulation Teleoperation and Policy Learning

He et al. · RSS · 会议 / Conference · [原文 / Primary source](<https://arxiv.org/abs/2504.10334>)

**方法 / Method**

操作者或模仿策略指定工具运动，全身模型预测控制器把同一参考分解为飞行和关节指令。

A human or imitation policy commands tool motion. A whole-body predictive controller converts the same reference into flight and joint commands.

**实验证据 / Evidence** · 真机实验 / Hardware

全驱六旋翼配四自由度臂完成多种实物操作，论文分别演示遥操作和策略执行。

Experiments use a fully actuated hexarotor with a four-DoF arm and report both teleoperated and policy-driven tasks.

[视觉示范与动作模仿 / Visuomotor imitation](#m-imitation) · [交互视图 / Interactive view](https://lianyi233.github.io/paper-reading/methods/#p-flyinghand)

[返回方法目录 / Back to families](#families) · [仓库首页 / Repository home](../)
