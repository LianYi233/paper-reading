# 低空作业机器人研究图谱 · Aerial Manipulator Research Atlas

**低空作业机器人的机臂协同抓取 · Coordinated aerial grasping**

**总问题**　从空中发现目标到近处抓取，机器人怎样找准夹持部位、选好作业位姿，并协调机身与机械臂完成夹持和提离？

**Central question**　As an aerial robot approaches a target seen from above, how can it locate the grasp site, choose a working pose, and coordinate its base and arm to grasp and lift the target?

[打开交互图谱 / Explore the atlas](https://lianyi233.github.io/paper-reading/) · [三个科学问题与对照实验 / Questions and experiments](questions.md) · [文献索引 / Paper index](papers.md) · [检索与证据判读 / Methods](methodology.md)

```mermaid
flowchart TD
    core["低空作业机器人的机臂协同抓取 / Coordinated aerial grasping"]
    core --> q1["Q1 操作部位定位 / Grasp-site localization"]
    core --> q2["Q2 作业位姿选择 / Working-pose selection"]
    core --> q3["Q3 机臂动作分配 / Base–arm motion allocation"]
    q1 --> instance["从指定树冠找到夹持部位 / Locate the grasp site in the crown"]
    q2 --> margin["留出夹持和提离的空间 / Leave room for grasp and lift"]
    q3 --> motion["决定何时移机、动臂或联动 / Move the base, arm or both"]
```

## 三个科学问题 · Three research questions

以指定树冠中的果实抓取为例，第一问给出目标身份、可夹持部位和定位误差。第二问判断哪些机体位置和手臂姿态能容纳这些误差，给出沿夹持、提离方向的可调整距离。第三问用这一余量与当前观测，决定对准、闭合、提离时飞行和伸臂各承担哪些动作。 / For a fruit in a designated crown, Q1 returns the target identity, grasp site and localization uncertainty. Q2 uses that uncertainty to select base and arm poses with enough adjustment range along the grasp and lift directions. Q3 uses that range and current observations to allocate motion as the robot aligns, closes the gripper and lifts.

| 科学问题 · Question | 可检验的判断 · What to test |
|---|---|
| **Q1 飞行接近中操作部位的逐级定位** / **Coarse-to-fine localization of the grasp site during aerial approach.** 飞近后枝果细节更清楚，树冠却逐渐退出视野。机器人怎样认准同一颗果实，找到夹爪应落的位置？ / As the crown leaves view and fruit details emerge, how can the robot retain the intended fruit's identity and locate the grasp site? | 分开记录目标认错的比例、认对目标后的定位误差，以及估计区间的覆盖率。 / Report target identity errors, localization error conditional on correct identification, and uncertainty coverage. |
| **Q2 抓取动作约束下的作业位姿选择** / **Choosing working poses for a constrained grasp sequence.** 机体从哪一侧接近、停在哪里，夹爪才有空间夹住果实并把它提出来？ / From which side and base pose can the fingers approach, close and lift the fruit clear? | 在相同末端起点与提离方向下改变机体停位和臂构型，测量可调整距离、错误放行率和提离率。 / Vary base and arm posture at the same initial tool pose and lift direction. Measure adjustment range, false feasible decisions and completed lifts. |
| **Q3 抓取过程中的机臂协同与动作分配** / **Base–arm coordination and motion allocation during grasping.** 对准、闭合与提离过程中，什么时候移动机体、什么时候单独动臂、什么时候需要联动？ / During alignment, closure and lift, when should the base move, when should the arm move, and when should they move together? | 在相同末端偏差、不同手臂余量下，比较单独动臂、机体换位与机臂联动，记录成功提离率、用时与各自运动量。 / Compare arm motion, base repositioning and coordinated motion at the same tool error but different remaining arm ranges. Measure lift success, time and movement of each subsystem. |

## 申请书定位 · Proposal focus

**建议题目为《视觉引导的低空作业机器人机臂协同抓取研究》。** 此处的低空作业机器人指配备多关节机械臂与夹爪的多旋翼飞行器。冠层遥感提供远景候选区域，近景观测提供夹持部位。拟检验部位定位在特定方向上的不确定性，以及当前机臂构型沿该方向所剩的调整距离，能否预测哪种作业姿态和动作分工有利于完成抓取。

**Proposed focus: visually guided base–arm coordination for aerial grasping.** Here the robot is a multirotor with an articulated arm and a gripper. Crown-scale imagery identifies a candidate region and close-range observations reveal the grasp site. Test whether directional grasp-site uncertainty and the remaining adjustment range predict which working poses and allocations of motion permit a successful grasp.

**VLA 在哪一层参与协同？** 任务策略读取指令、图像和机臂状态，选择重观测、动臂、移机或联动，并给出短时位姿目标。飞控和关节控制器跟踪这些目标。可在同等示范预算、初始状态和扰动下比较经典视觉伺服与全身控制、仅输出末端目标的策略、直接预测机体和关节目标的策略、显式考虑定位误差与调整余量的策略。若画面相同而指令要求抓取不同目标，另行比较有无语言输入时的目标选对率。[Flying Hand](https://lecar-lab.github.io/flying_hand/) · [AIR-VLA+](https://arxiv.org/abs/2606.12859) · [全身 VLA 真机系统 / Whole-body VLA on hardware](https://arxiv.org/abs/2609.39670) · [AM-Bench](https://ambench.github.io/)

**Where does the VLA contribute?** The task policy reads instructions, images and robot state, chooses a new view, an arm adjustment, a base move or coordinated motion, and specifies short-horizon pose targets. Flight and joint controllers track these targets. Match demonstration budgets across learned policies and match initial states and disturbances across all methods. Compare visual servoing with whole-body control, an end-effector-only policy, direct base-and-joint prediction, and a policy conditioned on uncertainty and adjustment range. When identical images admit different instructed targets, separately test target choice with and without language.

## 证据覆盖到哪一步 · What the evidence covers

- **由远及近的部位定位。** Gravel 等把树冠尺度影像与无人机采得的冠顶叶样配准；DeLeaves 的实地记录还说明桨流会使枝条摆动。两项工作提供了选树与取样的实证联系。定位指定枝段则需沿接近过程核对部位身份和空间误差。 / Crown-scale imagery has been linked to drone-collected foliage, and field sampling has documented rotor-wash-induced branch motion. Locating a particular branch segment adds two measurable requirements, maintaining its identity and estimating its position on approach. [Gravel et al.](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al.](https://doi.org/10.1139/juvs-2020-0005)
- **抓取全过程的位姿选择。** Zhang 等在空中抓取中观察到接近方向会影响工具是否先撞到物体；AeroGrab 在遮挡或抓取不可行时增加观测视角，并用逆运动学与整机碰撞检查筛选抓取动作。 / Zhang and colleagues show how approach direction changes the outcome of a grasp. AeroGrab gathers additional views when occlusion or limited reach obstructs a grasp, then tests candidates using inverse kinematics and whole-body collision checks. [Zhang et al.](https://doi.org/10.1109/TMECH.2025.3550562) · [AeroGrab](https://aerograb.github.io/)
- **抓取中的机臂协同。** Yadav 等记录了抓取、带载移动机械臂、释放的全过程高度误差。Weixiang Guo 等用实测执行进度对齐预测动作，在跨点取瓶浇花的真机试验中完成 2/5 次。两种评价分别回答了轨迹跟踪与整项任务能否完成。 / Yadav and colleagues measured height tracking through pickup, arm motion under load and release. Weixiang Guo and colleagues aligned action predictions to measured progress and completed two of five physical bottle-to-plant watering trials. The studies measure different outcomes, continuous tracking and whole-task completion. [Yadav et al.](https://doi.org/10.1109/TMECH.2024.3457806) · [Weixiang Guo et al.](https://arxiv.org/abs/2609.39670)

## 近期基准与系统 · Recent benchmarks and systems

| 工作 · Study | 实际检验的问题 · What was tested |
|---|---|
| HUGE-Bench · ECCV 2026 | 在四个实景数字孪生中评估八类多阶段飞行轨迹，包括巡检和避障。可借鉴过程指标评估接近阶段。 / Eight multistage flight tasks across four digital twins provide process metrics for inspection and approach. [论文 / Paper](https://link.springer.com/chapter/10.1007/978-3-032-37167-6_21) |
| AIR-VLA 与 AIR-VLA+ · Jianli Sun et al. | AIR-VLA 以仿真四旋翼和七关节臂评估高层规划与低层动作。后续 AIR-VLA+ 在该基准检验机体与臂的级联动作解码。 / AIR-VLA evaluates planning and action on a simulated quadrotor with a seven-joint arm. AIR-VLA+ tests cascaded base and arm action decoders on that benchmark. [AIR-VLA](https://proceedings.mlr.press/v306/sun26an.html) · [AIR-VLA+](https://arxiv.org/abs/2606.12859) |
| AeroManip-VLA 与 AM-Bench | 前者自动生成仿真示范，含固定夹爪及三关节臂两种构型。后者在 12 项任务上研究机型、控制接口和策略，并以真机检验选定的物理效应与采摘流程。 / AeroManip-VLA generates simulated demonstrations for fixed-gripper and three-joint-arm platforms. AM-Bench studies embodiment, interface and policy across 12 tasks and reports selected hardware tests. [AeroManip-VLA](https://arxiv.org/abs/2609.36915) · [AM-Bench](https://ambench.github.io/) |
| AirVLA · Tucker et al. | 真机采用四旋翼机腹夹爪，比较载荷引导对拾放的影响。Weixiang Guo 等的跨点系统另在带关节臂的飞行平台验证。 / Tucker and colleagues evaluated payload guidance on a real gripper-equipped quadrotor. Weixiang Guo and colleagues tested cross-site execution on an articulated aerial manipulator. [Tucker et al.](https://arxiv.org/abs/2603.25038) · [Weixiang Guo et al.](https://arxiv.org/abs/2609.39670) |

## 文献范围与版本 · Coverage and editions

文献检索截至 **2026 年 12 月 7 日**。共收录 **47 篇文献**，含 23 篇期刊论文、16 篇会议论文、8 篇预印本，其中 25 篇的目录年份为 2026。**12 月 8 日**更新图谱结构和第三问的表述。 / The literature search closed on **7 December 2026**. The 47 papers comprise 23 journal articles, 16 conference papers and 8 preprints, with 25 dated 2026 in the index. The **8 December** revision reorganizes the graph and refines Q3. [12 月 7 日版本 / 7 December edition](https://github.com/LianYi233/paper-reading/tree/7af236b712f6a401b9fc7b9b04e924230099811d)

## 阅读与本地预览 · Reading and local preview

静态问题页与文献索引可直接在仓库中阅读。CSV 便于排序；JSON 保存问题、主题和论文之间的关系。交互网页需从同一目录加载 JSON。在本版目录运行下列命令即可预览。 / Read the static questions and paper index in the repository. The CSV supports sorting, and the JSON records relationships among questions, topics and papers. To view the interactive graph, serve this directory so the page can load its data. [证据表 / CSV](evidence.csv) · [主数据 / JSON](data.json)

```bash
python3 -m http.server 8000
```

[打开本地预览 / Open the local preview](http://localhost:8000/) · [交互设计参考 / Graph design reference](https://xwangrs.github.io/robot-arm-research-atlas/)
