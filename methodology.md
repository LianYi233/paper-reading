# 检索与证据判读 · Search and interpretation of evidence

**检索截止日为 2026-12-07。** 这是一份按科学问题编排的选择性文献图谱。纳入依据是论文能否回答一段具体问题，例如如何把树冠影像连到实物样品、如何检查最后一段伸臂轨迹，以及如何测量提离后的飞行恢复。检索为非穷尽式，条目数量反映本图谱的选择范围。

**Search cutoff: 7 December 2026.** This selective atlas organizes primary research around three linked questions. A paper qualifies by informing a specific step, such as linking a crown image to a physical sample, checking the final arm-extension path or measuring flight recovery after lift-off. The search is non-exhaustive. Record counts describe this collection.

[三问与实验 / Questions and experiments](questions.md) · [文献索引 / Paper index](papers.md) · [结构化证据 / Evidence CSV](evidence.csv)

## 检索与筛选 · Search and selection

围绕三问的中英文表述及下列关键词族，查找期刊原文、会议论文集、arXiv 版本和作者项目页，再循原文参考文献、同名论文的正式版本和实验室发表记录补查。英文题名用于核对出处，中文题名便于按问题检索。优先采用可核实的正式发表信息，保留只有预印本记录的相关工作并注明版本类型。

Searches used Chinese and English formulations of the questions and the term families below. Sources included journal articles, conference proceedings, arXiv manuscripts and author project pages. Reference lists, archival versions of manuscripts and laboratory publication records supplied additional leads. Original titles anchor source checks and Chinese titles support topic searches. Entries use verified publication details where available and identify preprints by type.

| 问题 · Question | 中文关键词族 | English term families |
|---|---|---|
| Q1 接近与预测 / Approach and prediction | 单木树冠、冠层取样、影像与样点配准、枝条或果实跟踪、遮挡、无人机自运动、旋翼下洗 | individual crowns, canopy sampling, image-to-sample registration, branch or fruit tracking, occlusion, ego-motion, rotor wash |
| Q2 定向可达 / Directional reachability | 飞行机械臂、移动基座、接近方向、整机规划、关节限位、扫掠净空、推力余量 | aerial manipulator, floating base, approach direction, whole-body planning, joint limits, swept volume, thrust margin |
| Q3 接触与承载 / Contact and load transfer | 空中接触、力跟踪、顺应控制、抓取提离、载荷质量、质心偏置、抓后恢复 | aerial physical interaction, force tracking, compliance, grasp and lift, payload mass, center-of-mass offset, post-grasp recovery |

筛选时保留能确定实验对象、方法或比较条件，并对某一问有可说明贡献的论文。与某一环节相关的遥感与地面机器人论文可以提供对照。独立的遥感分类、一般导航和语言指令任务只有在原文能与三问的一个具体变量对应时才纳入。相同工作以正式版本为主记录，预印本与项目页可帮助核对装置、实验或版本沿革。

Selection requires an identifiable system, method or comparison and a concrete contribution to a question. Remote sensing and ground robotics can supply supporting evidence for a particular step. Standalone image classification, general navigation and language-conditioned tasks enter only when the paper informs a variable in these questions. For multiple versions of one work, the archival publication is the primary record. Manuscripts and project pages help verify apparatus, experiments and publication history.

## 证据适用到哪一步 · What each study establishes

| 实际研究对象 · Setting | 从原文核对的事实 · What to check |
|---|---|
| 遥感与实物配准 / Remote sensing and sample registration | 树冠、像元或样地是何种尺度？样本怎样与影像对应？ / Identify the unit of analysis and the method linking image pixels, crowns or plots to physical samples. |
| 取样平台 / Field sampling platform | 记录取样器、操作者、样本类型和评价单位。一次成功取样支持现场可行性；自动选枝或近场姿态预测需各自的测量。 / Record the sampler, operator, sample and unit of evaluation. A successful collection establishes field feasibility. Autonomous part selection and near-field pose prediction need their own measurements. |
| 仿真 / Simulation | 记录接触、风扰、载荷和传感模型，以及控制器可知的真值；同一算法另有实飞时，分开报告两组条件。 / Identify contact, wind, payload and sensor models and any ground truth supplied to the controller. Report flight tests separately when a study includes both settings. |
| 固定工具或夹具 / Fixed tool or gripper | 明确机体能提供的自由度、夹具能否开合、探杆是否有主动关节。机体施加法向力和手臂调整接触位姿是两类不同的能力。 / Check the aircraft’s actuation, gripper closure and active tool joints. A body-generated normal force and an arm-driven change in contact pose test different capabilities. |
| 有源关节臂实飞 / Flights with an actuated arm | 核对臂的自由度、关节在试验中是否活动、载荷与事件触发方式，以及外部动捕、机载反馈、遥操作分别承担什么。 / Check the arm DoFs, joints actually moved, payload, event triggers and respective roles of motion capture, onboard feedback and teleoperation. |

**Q1 的配对原文。** Gravel 等用高分辨率无人机影像绘制和分割单木树冠，再用 DeLeaves 采集选定树冠顶部的受光叶样，将影像光谱与实测叶性状配准。Charron 等介绍取样工具和野外作业。两者共同给出树冠选样与物理取样之间的实证联系。把目标细化到某一枝段后，仍要单独验证接近期间的误关联、枝段世界坐标误差和接触时刻预测区间。[Gravel et al., 2026](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al., 2020](https://doi.org/10.1139/juvs-2020-0005)

**A primary-source pair for Q1.** Gravel and colleagues mapped and segmented individual crowns in high-resolution drone imagery, sampled sunlit foliage near selected crown tops with DeLeaves and linked imaging spectra to measured foliar traits. Charron and colleagues describe the sampling tool and its field use. Together the papers connect crown selection to physical sampling. Extending the task to a particular branch segment requires measurements of identity switches, world-frame position error and uncertainty at the expected contact time. [Gravel et al., 2026](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al., 2020](https://doi.org/10.1139/juvs-2020-0005)

## 论文结论、适用边界与待验问题 · Findings, limits and hypotheses

- **论文报告的结果 / Reported finding.** 每项数值跟随原文的对象、单位、比较基线及试验阶段。Baraban 等测量抓后估计参数的上升时间；Yadav 等用全过程高度 RMS 误差比较控制器。要比较提离后的飞行恢复时间，需另外标记提离事件并约定稳定误差带。 / Keep each number with its measured variable, unit, baseline and phase. Baraban and colleagues report the rise time of an estimated parameter after pickup. Yadav and colleagues compare height RMS errors over the whole task. Measuring post-detachment flight recovery requires an aligned event time and a settling band. [Baraban et al., 2020](https://doi.org/10.23919/ACC45564.2020.9147517) · [Yadav et al., 2025](https://doi.org/10.1109/TMECH.2024.3457806)
- **适用边界 / Boundary.** `author-reported` 表示原作者明确指出的局限或后续问题。`editorial` 是编者根据装置、观测量、仿真假设或比较条件给出的阅读判断。 / An `author-reported` boundary attributes a limitation or future direction to the authors. An `editorial` boundary records a judgment based on the apparatus, observables, simulation assumptions or comparisons.
- **研究假设与诊断实验 / Hypothesis and diagnostic test.** 三问中的假设、对照设计与指标是供检验的研究建议。第一问用独立目标真值分辨视差和实际位移；第二问用实际接触结果检查可达性误判；第三问按接触、提离和释放对齐力、末端位姿和飞行状态。 / The hypotheses, controls and metrics are proposed tests. Q1 uses independent target measurements to separate parallax from real motion. Q2 checks reachability decisions against contact outcomes. Q3 aligns force, tool pose and flight state at touch, detachment and release.
- **主题关系与问题衔接 / Topic links and handoffs.** 图中的主题边是编者归纳的关联。三问间的箭头标明下一问接收什么信息。判定引用关系需查原文参考文献，判定因果效应需查具有相应对照的试验。 / Topic edges express editorial associations. Arrows between questions show which output enters the following question. The source reference list establishes citation links, while causal claims require comparisons designed for that purpose.

## 数据与更新 · Records and updates

`type` 标明期刊、会议或预印本等出版类型。`scope` 标明直接空中操作、邻域研究或方法迁移，实验环境还需查阅该条目的摘要和边界。`boundaryKind` 标记边界判断的归属，`checked` 记录条目核对日期。主数据包含论文、主题、问题及其联系，静态页面与 CSV 供逐条审核。

The `type` field records the publication category. The `scope` field identifies direct aerial, adjacent or transfer evidence. The finding and boundary describe the experimental setting. The `boundaryKind` field attributes the limit, and `checked` records the verification date. The primary data hold papers, topics, questions and their links. Static pages and the CSV support record-by-record review.

更新条目时，核对题名、作者、出处、发表阶段和原始链接，在中英文摘要中保留同一组实验条件与单位。修改主数据后在仓库根目录运行导出与校验。 / To update an entry, verify its original title, authors, venue, publication status and source link. Keep conditions and units aligned in both languages. After editing the primary data, regenerate exports and validate from the repository root.

```bash
python3 validate.py --export
python3 validate.py
```

[主数据 / Primary data](data.json) · [历史快照 / Historical snapshot](https://github.com/LianYi233/paper-reading/tree/1ab68a2c728a4699113074b8ed2a3cfdf8f8577e)
