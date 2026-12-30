# 低空作业机械臂研究图谱 · Low-Altitude Aerial Manipulator Research Atlas

本仓库有两张可独立浏览的中英双语图谱。

> 🟠 **2026-12-30** · [科学问题图谱新增 5 篇 / Five additions to Research Questions](https://lianyi233.github.io/paper-reading/?new=1) · [语言、决策与恢复 / Language, decisions and recovery](https://lianyi233.github.io/paper-reading/methods/#roles) · [核验记录 / Evidence log](methodology.md#dec30)
>
> AERMANI-VLM 展示空中技能选择。四项地面研究分别提供视角选择、操作约束、部位验证和抓前纠错的对照。AeroGrab 与牛油果采摘沿用已有条目，更新实验证据。
>
> AERMANI-VLM demonstrates aerial skill selection. Four ground studies cover view selection, manipulation constraints, functional-site verification and corrections before grasping. Updated evidence for AeroGrab and avocado harvesting remains in the original records.

| 阅读入口 / Atlas | 内容 / Scope |
| --- | --- |
| [领域方法图谱 / Field methods atlas](https://lianyi233.github.io/paper-reading/methods/) · [文档版 / Markdown](methods/README.md) | 按飞行与观测、末端操作、机臂协同浏览学习方法。节点和连线可以自由拖动。 / Drag nodes and lines to explore flight, tool use and base–arm coordination. [矢量全图 / Full figure](https://lianyi233.github.io/paper-reading/methods/overview.svg) · [共用技术索引 / Shared techniques](https://lianyi233.github.io/paper-reading/methods/#techniques) |
| [科学问题图谱 / Research questions](https://lianyi233.github.io/paper-reading/) | 机臂协同、抓取技能泛化与面向抓取的无人机视觉理解。 / Explore base–arm coordination, grasp skill generalization and aerial perception for manipulation. |

[![低空作业机械臂的深度学习、具身智能与 VLA 方法总图](methods/overview.svg)](https://lianyi233.github.io/paper-reading/methods/)

[语言与恢复 / Language and recovery](https://lianyi233.github.io/paper-reading/methods/#roles) · [任务部位与路径约束 / Part and path constraints](https://lianyi233.github.io/paper-reading/methods/#m-task-constraints) · [失败核验与恢复决策 / Failure checks and recovery](https://lianyi233.github.io/paper-reading/methods/#m-failure-recovery)

方法图谱新增 6 篇，其中 2 篇涉及空中作业，4 篇提供地面对照。语言与恢复专题可按语言参与环节、纠错方式与执行模块筛选。两张图的收录范围和新增计数各自独立。

The methods atlas adds two aerial studies and four ground comparisons. Filter by language use, correction strategy and execution. Each atlas tracks its own scope and additions.

**核心问题 · 低空作业机械臂的机臂协同**  
在飞行与伸臂共同改变目标观测和动作可执行性的条件下，如何根据任务需求与执行反馈，选择并调整机体—机械臂的运动组合，使已学操作技能在新机位、新目标上可靠完成？

**Base–arm coordination in low-altitude aerial manipulation.** When flight and arm motion alter target observations and action feasibility, how can task requirements and execution feedback determine a base–arm motion combination that transfers a learned manipulation skill to new viewpoints and targets?

机臂协同的 11 种具体方法进一步按决策输出划分为三类，分别是作业条件与阶段协调、参考轨迹驱动的全身控制、联合机臂动作学习。每个方法节点归入一类，一套系统可组合多个模块。[科学问题与三类方法 / Scientific question and three coordination mechanisms](https://lianyi233.github.io/paper-reading/methods/#f-coordination)

**[联合机臂动作学习 / Learning joint base–arm actions](https://lianyi233.github.io/paper-reading/methods/#g-joint-policy) · 2026-12-29**

本图以同一策略是否同时给出飞行与操作指令作为收录条件。12 篇中，[监督模仿学习](https://lianyi233.github.io/paper-reading/methods/#m-joint-il) 8 篇，[强化学习](https://lianyi233.github.io/paper-reading/methods/#m-rl) 4 篇。按[动作接口](https://lianyi233.github.io/paper-reading/methods/#s-joint-interfaces)重看，9 篇含独立臂关节输出，3 篇为飞行与夹爪。每篇按所考察的联合策略计一次，另列[训练信号](https://lianyi233.github.io/paper-reading/methods/#s-training-signals)及谁在执行时调用策略。

The 12 studies include eight using action supervision and four using direct return optimization. Nine predict arm joint commands alongside flight. Three pair flight with gripper commands alone. Each study counts once by its focal joint policy. Runtime orchestration is indexed separately.

[打开交互图谱 / Interactive atlas](https://lianyi233.github.io/paper-reading/) · [两个子问题与实验 / Questions and experiments](questions.md) · [文献与适用范围 / Literature and scope](papers.md) · [检索方法 / Methods](methodology.md)

```mermaid
flowchart LR
    core["低空作业机械臂的机臂协同 / Base–arm coordination"]
    core --> arm["机械臂抓取技能的泛化 / Grasp skill generalization"]
    core --> view["无人机跨视角视觉理解 / Cross-view UAV perception"]
    arm --> skill["跨目标的抓取技能 / Grasping new objects"]
    arm --> transfer["固定基座到飞行基座的迁移 / Fixed-to-flying transfer"]
    arm --> robust["基座运动与载荷扰动 / Base motion and payload"]
    view --> identity["从俯视场景认准指定目标 / Target identity across views"]
    view --> viewpoint["为看清操作部位选择视角 / Viewpoint selection"]
    view --> geometry["从视觉判断哪里可以伸手 / Reachable grasp geometry"]
```

## 两个相互依赖的子问题 · Two interdependent questions

| 子问题 / Question | 怎么检验 / How to test it |
|---|---|
| **Q1 飞行基座下机械臂抓取技能的泛化**。已经知道要抓哪一个、抓在哪里时，换一个物体、机位或手臂起始姿态，已有技能还能否把夹爪对准并夹住？ / **Generalizing arm grasping skills on a flying base.** With the intended object and grasp site given, does the skill still work from a new base pose or arm configuration, or on an unseen object? | 固定视觉目标信息、示范量与动作预算，交叉留出物体和机位。用夹爪相对目标的误差、完成时间和闭环抓取成功率评价。 / Hold target information, demonstrations and action budgets fixed. Test held-out objects and base poses, and measure target-relative gripper error, time and grasp success. |
| **Q2 面向抓取的无人机跨视角视觉理解**。俯视时指定了一片树冠，侧视时出现几颗相似果实。飞行中怎样认准目标，并选一个能看清夹持部位、还能伸得进手臂的视角？ / **Cross-view UAV visual understanding for grasping.** How can the aircraft keep track of the intended object from overhead to close range and select a view that resolves a reachable grasp site? | 给定相同目标、局部执行器与观察预算，比较固定视角和主动换视角。分别统计目标选对率、选对后的抓点误差，以及从选定观测位置能否完成接近。 / Match the target, local controller and observation budget. Compare fixed and task-selected views. Score object identity, grasp-site error given correct identity, and feasibility of the approach. |

**两问怎样衔接。** 无人机向手臂提供目标身份、夹持部位、可接近方向和定位不确定性。手臂向无人机提供可达范围、预期伸臂方向和所需定位精度。例如，腕部即将挡住当前相机视野时，机体换到另一侧观察可能比继续向前飞更有用。 / **Information flows both ways.** Vision supplies identity, grasp-site pose, approach direction and uncertainty. The arm supplies reach, its planned approach and the accuracy it requires. Anticipating that the wrist will occlude the target can change the aircraft’s next viewpoint.

**恒定载荷下也能检验协同。** 让夹爪依次对准两个固定标记，全程保持外加载荷不变、目标位置已知。改变初始机位和伸臂方向，比较“先飞到位再伸臂”与机体、手臂协同跟踪的末端误差和机身偏转。抓取实验随后交叉改变观测策略与机臂执行策略，分别记录看错目标和认对后抓取失败。质量与重心变化放在后续扰动实验中。 / **Constant-load test.** Align the gripper with successive known markers while keeping the external load fixed. Compare sequential and coordinated tracking from different initial poses. In grasp trials, vary view selection and base–arm execution independently and distinguish wrong-object errors from failed execution on the correct object. Vary mass and center of mass in separate trials.

## 国内外研究与证据边界 · Selected work and its limits

| 方向与团队 / Area and teams | 已验证的能力及适用范围 / Demonstrated capability and scope |
|---|---|
| **国内 · 机械臂泛化**。复旦、同济等团队的 LIBERO-Plus；上海交大、港大等团队的 RoboTwin 2.0。 / **China · Arm generalization.** | LIBERO-Plus 将视角、臂的初始状态等七项变化分开测试。RoboTwin 2.0 在五种双臂本体、50 项任务上生成数据并评测环境变化。这些地面操作基准能用于设计留出条件。 / LIBERO-Plus isolates seven perturbations. RoboTwin 2.0 covers 50 tasks and five bimanual embodiments. Both inform ground-based controls for an aerial evaluation. [LIBERO-Plus · CVPR 2026](https://sylvestf.github.io/LIBERO-plus/) · [RoboTwin 2.0 · ICML 2026](https://proceedings.mlr.press/v306/chen26j.html) |
| **国内 · 空中观测与操作**。西北工业大学 MoRe-UAV；北京航空航天大学 CAPTURER。 / **China · Aerial perception and manipulation.** | MoRe-UAV 用航拍视频和指代表达考查移动视角中的目标身份。CAPTURER 在开阔环境中接近目标并调节关节抓取，给出局部感知与机臂动作连接的实飞案例。前者评测给定的视频，后者为预印本；在相似果实间依语言持续辨认目标仍需单独检验。 / MoRe-UAV evaluates referring expressions on moving-camera footage. CAPTURER demonstrates a local approach and grasp on a physical system in open terrain. Selecting among similar objects throughout an approach requires a distinct test. [MoRe-UAV · ACM MM 2026](https://doi.org/10.1145/3767308.3838660) · [CAPTURER · preprint 2026](https://arxiv.org/abs/2610.39119) |
| **国外 · 技能从示教到空中执行**。卡内基梅隆大学与斯坦福大学 UMI-on-Air；Physical Intelligence 的 π₀.₅。 / **International · Skill transfer.** | UMI-on-Air 用控制器的跟踪代价引导策略，在带四自由度臂的六旋翼上完成五次随机位置柠檬采摘中的四次。一次选中了未熟绿果，提供了可归因于目标选择的失败案例。π₀.₅ 的未见家庭测试则提供跨环境操作的地面对照。 / UMI-on-Air succeeded in four of five real lemon trials. One selected an unripe fruit. The trial series demonstrates transfer and documents a failure of target selection. π₀.₅ tests household manipulation in unseen homes. [UMI-on-Air · ICRA 2026](https://umi-on-air.github.io/) · [π₀.₅ · CoRL 2025](https://proceedings.mlr.press/v305/black25a.html) |
| **跨国合作 · 场景到局部全身控制** / **From scene to local whole-body control** | Jin 等由 LLM 编排，状态机核验交接后调用局部 VLA。表 V 的多房间仿真中，分层系统成功 48/50 次，整任务 VLA 为 13/50。真机跨房间浇水为 2/5，未设实机对照。 / An LLM plans and a state machine invokes a local VLA after handoff checks. In multi-room simulation the hierarchy achieved 48/50 versus 13/50 for a whole-task VLA. Physical cross-room watering reached 2/5 without a hardware comparison. [Jin et al. · v2](https://arxiv.org/abs/2609.39670v2) |

**选择基准。** AM-Bench 的柠檬采摘和多种控制接口适合测试机械臂泛化与机臂协同。AIR-VLA 提供空中操作的语言条件仿真示范。HUGE-Bench 的飞行任务可用于评估远景接近，其 Landing 终点为指定高度的悬停；实例身份、抓点和接触成功需要额外的近景标注与操作试验。 / **Benchmarks.** AM-Bench supports aerial grasping and controller comparisons. AIR-VLA provides language-conditioned simulated manipulation. HUGE-Bench is useful for distant approach, with its Landing task ending in a hover. Near-range identity, grasp-site error and physical contact need additional evaluation. [AM-Bench](https://ambench.github.io/) · [AIR-VLA](https://proceedings.mlr.press/v306/sun26an.html) · [HUGE-Bench](https://doi.org/10.1007/978-3-032-37167-6_21)

## 文献范围与使用 · Coverage and use

截至 **2026 年 12 月 30 日**，科学问题图谱收录 **90 篇**，其中 79 篇的目录年份在 2024–2026 年。按所引版本统计，期刊 32 篇、会议 33 篇、预印本 25 篇。两图按各自范围收录，同一研究可支持多个节点。 / **As of 30 December 2026**, the research questions atlas has **90 records**, including 79 indexed in 2024–2026. The cited versions comprise 32 journal articles, 33 conference papers and 25 preprints. Each atlas has its own scope. A study can inform several nodes. [文献索引 / Paper index](papers.md) · [证据表 / Evidence CSV](evidence.csv) · [图谱数据 / Data](data.json)

在仓库目录运行 `python3 -m http.server 8000` 可本地预览交互图，也可以直接阅读静态问题与文献页。 / For a local preview, run `python3 -m http.server 8000` in this directory. GitHub also renders the static questions and literature pages. [本地预览 / Local preview](http://localhost:8000/) · [交互形式参考 / Atlas design reference](https://xwangrs.github.io/robot-arm-research-atlas/)
