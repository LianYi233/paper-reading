# 低空作业机器人研究图谱 · Aerial Manipulator Research Atlas

**低空作业机器人的机臂协同抓取 · Coordinated aerial grasping**

**总问题**　从空中发现目标到把它稳稳提起，机器人怎样认准夹持部位、选好抓取位置和方向，并在目标重量转由飞机承担时既稳住机身又抓牢目标？

**Central question**　From sighting a target overhead to lifting it clear, how can an aerial robot locate the grasp site, choose where and from which direction to grasp, and keep both the aircraft stable and the object secure as its weight transfers to the robot?

[打开交互图谱 / Explore the atlas](https://lianyi233.github.io/paper-reading/) · [三个科学问题与对照实验 / Questions and experiments](questions.md) · [文献索引 / Paper index](papers.md) · [检索与证据判读 / Methods](methodology.md)

```mermaid
flowchart TD
    core["低空作业机器人的机臂协同抓取 / Coordinated aerial grasping"]
    core --> q1["Q1 操作部位定位 / Grasp-site localization"]
    core --> q2["Q2 抓前选择接近方向和位姿 / Pregrasp approach and pose"]
    core --> q3["Q3 带载稳定提离 / Stable lifting under load"]
    q1 --> instance["从指定树冠找到夹持部位 / Locate the grasp site in the crown"]
    q2 --> margin["预留夹持和退出空间 / Leave room to grasp and withdraw"]
    q3 --> motion["承重时稳住机身、夹牢物体 / Steady the aircraft and retain the object"]
```

## 三个科学问题 · Three research questions

以从指定树冠中取一颗果实为例。第一问在接近中确定夹爪该落在哪里。第二问在接触前选定机身位置、朝向和手臂姿态，检查夹爪能否伸入和退出，以及旋翼、机身、手臂会不会碰到枝叶。第三问从夹稳、开始承重时起，研究重量逐渐转移到夹爪后，怎样减少机身下沉或倾斜，同时把果实留在夹爪内。 / Consider picking a fruit in a designated crown. Q1 identifies where the fingers should close. Before contact, Q2 selects the aircraft position and heading and the arm posture, checking that the fingers can enter and withdraw while the rotors, body and arm avoid branches. Q3 starts from an established grasp and asks how to limit aircraft sag or tilt and retain the fruit as the gripper takes its weight.

| 科学问题 · Question | 可检验的判断 · What to test |
|---|---|
| **Q1 飞行接近中操作部位的逐级定位** / **Coarse-to-fine localization of the grasp site during aerial approach.** 飞近后枝果细节更清楚，树冠却逐渐退出视野。怎样认准同一颗果实，找到夹爪应落的位置？ / As the crown leaves view and fruit details emerge, how can the robot retain the intended fruit’s identity and locate the grasp site? | 分开记录目标认错的比例、认对目标后的定位误差，以及估计区间的覆盖率。 / Report identity errors, localization error given correct identity, and uncertainty coverage. |
| **Q2 面向抓取的接近方向与作业位姿选择** / **Choosing the approach direction and working pose for a grasp.** 同一颗果实从两侧都够得着，从哪侧伸入、机身停在哪里，才能为合爪和取出果实留出空间？ / If a fruit is within reach from either side, which approach and base pose leave room for finger closure and withdrawal? | 固定目标与夹具，改变停位和接近方向，记录抓取前预测可行、实际路径却受阻的比例，并测量旋翼、机身和手臂到周围障碍物的最近距离。 / Hold the target and gripper fixed. Vary the starting pose and direction. Measure false predictions of a clear path and the smallest distance from the robot’s parts to surrounding obstacles. |
| **Q3 载荷变化下的机臂协同与稳定提离** / **Base–arm coordination for stable lifting under changing loads.** 物体离开支撑时，质量和重心位置会怎样影响机身下沉、倾斜和物体在夹爪内的滑移？ / As support transfers to the gripper, how do mass and center-of-mass position affect aircraft sag, tilt and object slip? | 从同一已夹稳状态开始，分别改变物体质量和内部配重位置。在相同抓取部位、初始夹持条件及提离目标下，比较机身补偿与机臂共同调节。记录最大高度与姿态偏差、物体相对夹爪的滑移量及提离后的留持率。 / Start from a matched secure grasp and vary mass and internal ballast position independently. Compare flight compensation alone with coordinated flight and arm control at the same grasp site, initial grip and lift goal. Measure peak altitude and attitude errors, object slip relative to the fingers and retention after lift. |

## 申请书定位 · Proposal focus

**建议题目为《视觉引导的低空作业机器人机臂协同抓取研究》。** 此处的低空作业机器人指配备多关节机械臂与夹爪的多旋翼飞行器。冠层遥感确定候选区域，飞行接近提供近景夹持部位，抓前规划利用定位误差为夹爪和机体预留活动空间。抓后以这个构型为起点，研究物体开始由机械臂托举时的飞行与夹持稳定性。

**Proposed focus: visually guided base–arm coordination for aerial grasping.** The robot is a multirotor with an articulated arm and gripper. Crown-scale imagery supplies a candidate region, and close views localize the grasp site. Pregrasp planning allows for localization error when selecting the space needed by the fingers and aircraft. That configuration then sets the initial conditions for studying flight and grip stability as the arm takes the weight.

**VLA 在哪一层参与？** 语言与视觉策略可用于识别指定目标、选择候选作业位姿，以及在抓持建立后发出提离或暂缓提离的短时参考动作。由飞控与关节控制器协调跟踪这些参考，并利用机身运动和夹持状态的反馈补偿载荷变化。第二问比较同一控制器执行不同候选位姿的几何可行性。第三问固定给定目标和抓持起点，在同一姿态稳定控制器上改变载荷补偿方式，以分辨机臂联合补偿带来的贡献。 [Flying Hand](https://lecar-lab.github.io/flying_hand/) · [AIR-VLA+](https://arxiv.org/abs/2606.12859) · [FlyAware](https://doi.org/10.1109/LRA.2026.3662562) · [AM-Bench](https://ambench.github.io/)

**Role of a VLA.** A vision-language-action policy can identify the instructed target, propose a working pose and issue a short-horizon lift or hold reference once a grasp is established. Flight and joint controllers track the reference and can compensate for changing load using aircraft-motion and grip observations. Q2 compares the geometry of candidate poses under the same controller. Q3 fixes the target and grasp start, varies load compensation around a common flight stabilizer, and measures the contribution of coordinated compensation.

## 证据覆盖到哪一步 · What the evidence covers

- **由远及近的部位定位。** Gravel 等把树冠尺度影像与无人机采得的冠顶叶样配准；DeLeaves 的实地记录还说明桨流会使枝条摆动。两项工作提供了选树与取样的实证联系。定位指定枝段则需沿接近过程核对部位身份和空间误差。 / Crown-scale imagery has been linked to drone-collected foliage, and field sampling has documented rotor-wash-induced branch motion. Locating a particular branch segment adds two measurable requirements, maintaining its identity and estimating its position on approach. [Gravel et al.](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al.](https://doi.org/10.1139/juvs-2020-0005)
- **接触前的作业位姿。** Zhang 等观察到接近方向会影响工具是否先撞到物体。AeroGrab 在遮挡或抓取不可行时增加观测视角，并结合逆运动学与全机碰撞检查筛选抓取动作。这里关注它们在接触前能排除哪些有障碍的进入或退出路径。 / Zhang and colleagues observed how approach direction affects tool–object collisions. AeroGrab gathers additional views when occlusion or limited reach obstructs a grasp, then checks candidate grasps for inverse kinematics and whole-body collision. These studies inform precontact checks on entry and withdrawal. [Zhang et al.](https://doi.org/10.1109/TMECH.2025.3550562) · [AeroGrab](https://aerograb.github.io/)
- **开始承重时的稳定性。** Yadav 等用带两关节臂的四旋翼比较拾取、带载移动机械臂和释放全过程的高度跟踪误差。FlyAware 结合抓前视觉估计与抓后传感更新载荷相关惯性参数，并在真机抓取和运输中验证控制效果。这些结果为载荷补偿提供对照。本图谱进一步提出在同一次提离中同步测量机身姿态与物体相对夹指的滑移，检验飞得更稳时能否也夹得更稳。 / Yadav and colleagues compared altitude tracking through pickup, arm motion under load and release on a quadrotor with a two-joint arm. FlyAware combines visual estimates before grasping with sensor updates after grasping and evaluates inertia-aware control in physical grasping and transport. These results provide baselines for load compensation. The proposed lift experiment pairs aircraft attitude with motion of the object relative to the fingers to test whether improvements in flight stability also improve retention. [Yadav et al.](https://doi.org/10.1109/TMECH.2024.3457806) · [FlyAware](https://doi.org/10.1109/LRA.2026.3662562)

## 近期基准与系统 · Recent benchmarks and systems

| 工作 · Study | 实际检验的问题 · What was tested |
|---|---|
| HUGE-Bench · ECCV 2026 | 在四个实景数字孪生中评估八类多阶段飞行轨迹，包括巡检和避障。可借鉴过程指标评估接近阶段。 / Eight multistage flight tasks across four digital twins provide process metrics for inspection and approach. [论文 / Paper](https://link.springer.com/chapter/10.1007/978-3-032-37167-6_21) |
| AIR-VLA 与 AIR-VLA+ · Jianli Sun et al. | AIR-VLA 以仿真四旋翼和七关节臂评估高层规划与低层动作。后续 AIR-VLA+ 在该基准检验机体与臂的级联动作解码。 / AIR-VLA evaluates planning and action on a simulated quadrotor with a seven-joint arm. AIR-VLA+ tests cascaded base and arm action decoders on that benchmark. [AIR-VLA](https://proceedings.mlr.press/v306/sun26an.html) · [AIR-VLA+](https://arxiv.org/abs/2606.12859) |
| AeroManip-VLA 与 AM-Bench | 前者自动生成仿真示范，含固定夹爪及三关节臂两种构型。后者在 12 项任务上研究机型、控制接口和策略，并以真机检验选定的物理效应与采摘流程。 / AeroManip-VLA generates simulated demonstrations for fixed-gripper and three-joint-arm platforms. AM-Bench studies embodiment, interface and policy across 12 tasks and reports selected hardware tests. [AeroManip-VLA](https://arxiv.org/abs/2609.36915) · [AM-Bench](https://ambench.github.io/) |
| AirVLA · Tucker et al. | 真机采用四旋翼机腹夹爪，比较载荷引导对拾放的影响。Weixiang Guo 等的跨点系统另在带关节臂的飞行平台验证。 / Tucker and colleagues evaluated payload guidance on a real gripper-equipped quadrotor. Weixiang Guo and colleagues tested cross-site execution on an articulated aerial manipulator. [Tucker et al.](https://arxiv.org/abs/2603.25038) · [Weixiang Guo et al.](https://arxiv.org/abs/2609.39670) |

## 文献范围与版本 · Coverage and editions

文献检索截至 **2026 年 12 月 7 日**。共收录 **47 篇文献**，含 23 篇期刊论文、16 篇会议论文、8 篇预印本，其中 25 篇的目录年份为 2026。**12 月 8 日**更新图谱结构，明确第二问的抓前几何条件与第三问的抓后承重过程。 / The literature search closed on **7 December 2026**. The 47 papers comprise 23 journal articles, 16 conference papers and 8 preprints, with 25 dated 2026 in the index. The **8 December** revision clarifies the pregrasp geometry of Q2 and the load-transfer phase of Q3. [12 月 7 日版本 / 7 December edition](https://github.com/LianYi233/paper-reading/tree/7af236b712f6a401b9fc7b9b04e924230099811d)

## 阅读与本地预览 · Reading and local preview

静态问题页与文献索引可直接在仓库中阅读。CSV 便于排序；JSON 保存问题、主题和论文之间的关系。交互网页需从同一目录加载 JSON。在本版目录运行下列命令即可预览。 / Read the static questions and paper index in the repository. The CSV supports sorting, and the JSON records relationships among questions, topics and papers. To view the interactive graph, serve this directory so the page can load its data. [证据表 / CSV](evidence.csv) · [主数据 / JSON](data.json)

```bash
python3 -m http.server 8000
```

[打开本地预览 / Open the local preview](http://localhost:8000/) · [交互设计参考 / Graph design reference](https://xwangrs.github.io/robot-arm-research-atlas/)
