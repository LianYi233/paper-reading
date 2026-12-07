# 低空作业机器人研究图谱 · Aerial Manipulator Research Atlas

本项目中的“低空作业机器人”指配备多关节机械臂与夹爪的多旋翼飞行器。以枝果抓取为例，机器人先从俯视影像找到指定树冠，飞近后辨认目标果实及可夹持部位，再选择能完成夹持和提离的作业位姿。若闭合前夹爪偏离目标，该由手臂微调、机体换位，还是重新观察？这份图谱按这些决定组织空中操作文献。

Here, an aerial manipulator is a multirotor with an articulated arm and a gripper. In the running example, the robot locates a designated tree crown from above, identifies the fruit and a suitable grasp site on approach, then chooses a pose from which it can grasp and lift. If the fingers are misaligned before closure, should the arm adjust, the aircraft reposition, or the system look again? These decisions organize the atlas.

[科学问题与对照实验 / Questions and comparisons](questions.md) · [文献索引 / Paper index](papers.md) · [交互图谱入口文件 / Interactive atlas entry file](index.html) · [检索与证据判读 / Methods](methodology.md)

**47 篇文献**，23 篇期刊论文、16 篇会议论文、8 篇预印本，目录年份为 2026 的有 25 篇。相较 12 月 7 日的 43 篇版本，本版新增 4 篇。 / **47 papers** comprise 23 journal articles, 16 conference papers and 8 preprints. The index dates 25 to 2026. This revision adds four studies to the 43-paper edition of 7 December. [上一版 / Previous edition](https://github.com/LianYi233/paper-reading/tree/b1331f46b397d6a45b7de7e003d7e7e0bbf9a3af)

## 申请书定位 · Proposal focus

**建议题目为《视觉引导的低空作业机器人机臂协同抓取研究》。** 同一处夹爪偏差，有时能靠手臂微调消除，有时必须先移动机身。拟检验两项可测量的信息——抓取部位在特定方向上的定位不确定性，以及当前机臂构型沿该方向还能调整的距离——能否预测哪种分工更有利于完成抓取。两者都要随观察和动作更新。果实是一个验证对象，近景分辨夹持部位，冠层遥感提供远景候选区域。

**Proposed focus: visually guided base–arm coordination for aerial grasping.** The same gripper error can be corrected by moving the arm in one posture and require base motion in another. Test whether directional uncertainty in grasp-site location and the remaining adjustment range of the base–arm configuration predict which response will complete the grasp. Update both as the robot sees and moves. Fruit grasping provides a concrete test, with crown-scale imagery supplying a candidate region and close views resolving the grasp site.

**VLA 在哪一层参与协同？** 任务策略读取指令、图像和机臂状态，选择重观测、动臂、移机或联动，并给出短时位姿目标。飞控和关节控制器跟踪这些目标。可在同等示范预算、初始状态和扰动下比较经典视觉伺服与全身控制、仅输出末端目标的策略、直接预测机体和关节目标的策略、显式考虑定位误差与调整余量的策略。若画面相同而指令要求抓取不同目标，另行比较有无语言输入时的目标选对率。[Flying Hand](https://lecar-lab.github.io/flying_hand/) · [AIR-VLA+](https://arxiv.org/abs/2606.12859) · [全身 VLA 真机系统 / Whole-body VLA on hardware](https://arxiv.org/abs/2609.39670) · [AM-Bench](https://ambench.github.io/)

**Where does the VLA contribute?** The task policy reads instructions, images and robot state, chooses a new view, an arm adjustment, a base move or coordinated motion, and specifies short-horizon pose targets. Flight and joint controllers track these targets. Match demonstration budgets across learned policies and match initial states and disturbances across all methods. Compare visual servoing with whole-body control, an end-effector-only policy, direct base-and-joint prediction, and a policy conditioned on uncertainty and adjustment range. When identical images admit different instructed targets, separately test target choice with and without language.

## 三个科学问题 · Three research questions

| 科学问题 · Question | 输出与检验 · Output and test |
|---|---|
| **Q1 飞行接近中操作部位的逐级定位** / **Localizing the interaction part during approach.** 从远景中的候选物体到近景中的具体部位，换视角或短暂遮挡后怎样确认仍是同一目标？ / How does the aircraft keep the same object and part in view as scale, viewpoint and occlusion change? | 输出部位身份、三维位置及不确定性。按距离和可见度检验部位选对率与定位误差。 / Output the part identity, 3D location and uncertainty. Measure correct part selection and localization error by range and visibility. |
| **Q2 抓取动作约束下的作业位姿选择** / **Choosing a working pose for the grasp action.** 在哪些机体位姿与臂构型下，夹爪能够沿所需方向接近、闭合并撤出？ / Which base poses and arm configurations permit approach, closure and withdrawal along the required directions? | 输出可行的机体与末端位姿及动作余量。执行完整抓取，核对可行判断、最小净空和撤出结果。 / Output feasible base and tool poses with their margins. Check predicted feasibility, minimum clearance and withdrawal on complete grasps. |
| **Q3 连续操作中的机臂协同与在线纠偏** / **Coordinating the base and arm and correcting errors during execution.** 对准、接触、抓稳、提离之间，观察到的偏差何时需要调整手臂，何时需要移动机体？ / During alignment, contact, grasp and lift, which deviations call for an arm correction and which require base motion? | 输出下一步机臂动作及阶段转换依据。记录发现偏差的时间、实际纠正结果以及后续阶段能否继续。 / Output the next coordinated action and the conditions for advancing. Measure detection delay, recovery and completion after the correction. |

```mermaid
flowchart TD
    view["远景目标与近景细节 / Object and part views"] --> part["Q1 确认操作部位 / Locate the part"]
    part --> pose["Q2 选择作业位姿 / Select a working pose"]
    action["接近、闭合、撤出 / Approach, close, withdraw"] --> pose
    pose --> run["Q3 执行并监测 / Execute and monitor"]
    run -->|"局部偏差 / Local error"| adjust["机臂微调 / Adjust base and arm"]
    adjust --> run
    run -->|"净空不足 / Insufficient clearance"| pose
    run -->|"部位失配 / Part mismatch"| part
    run -->|"阶段条件满足 / Stage complete"| next["进入下一阶段 / Advance"]
```

## 证据覆盖到哪一步 · What the evidence covers

- **由远及近的部位定位。** Gravel 等把树冠尺度影像与无人机采得的冠顶叶样配准；DeLeaves 的实地记录还说明桨流会使枝条摆动。两项工作提供了选树与取样的实证联系。定位指定枝段则需沿接近过程核对部位身份和空间误差。 / Crown-scale imagery has been linked to drone-collected foliage, and field sampling has documented rotor-wash-induced branch motion. Locating a particular branch segment adds two measurable requirements, maintaining its identity and estimating its position on approach. [Gravel et al.](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al.](https://doi.org/10.1139/juvs-2020-0005)
- **抓取全过程的位姿选择。** Zhang 等在空中抓取中观察到接近方向会影响工具是否先撞到物体；AeroGrab 在遮挡或抓取不可行时增加观测视角，并用逆运动学与整机碰撞检查筛选抓取动作。 / Zhang and colleagues show how approach direction changes the outcome of a grasp. AeroGrab gathers additional views when occlusion or limited reach obstructs a grasp, then tests candidates using inverse kinematics and whole-body collision checks. [Zhang et al.](https://doi.org/10.1109/TMECH.2025.3550562) · [AeroGrab](https://aerograb.github.io/)
- **连续操作与纠偏。** Yadav 等记录了抓取、带载移动机械臂、释放的全过程高度误差。Weixiang Guo 等用实测执行进度对齐预测动作，在跨点取瓶浇花的真机试验中完成 2/5 次。两种评价分别回答了轨迹跟踪与整项任务能否完成。 / Yadav and colleagues measured height tracking through pickup, arm motion under load and release. Weixiang Guo and colleagues aligned action predictions to measured progress and completed two of five physical bottle-to-plant watering trials. The studies measure different outcomes, continuous tracking and whole-task completion. [Yadav et al.](https://doi.org/10.1109/TMECH.2024.3457806) · [Weixiang Guo et al.](https://arxiv.org/abs/2609.39670)

## 近期基准与系统 · Recent benchmarks and systems

| 工作 · Study | 实际检验的问题 · What was tested |
|---|---|
| HUGE-Bench · ECCV 2026 | 在四个实景数字孪生中评估八类多阶段飞行轨迹，包括巡检和避障。可借鉴过程指标评估接近阶段。 / Eight multistage flight tasks across four digital twins provide process metrics for inspection and approach. [论文 / Paper](https://link.springer.com/chapter/10.1007/978-3-032-37167-6_21) |
| AIR-VLA 与 AIR-VLA+ · Jianli Sun et al. | AIR-VLA 以仿真四旋翼和七关节臂评估高层规划与低层动作。后续 AIR-VLA+ 在该基准检验机体与臂的级联动作解码。 / AIR-VLA evaluates planning and action on a simulated quadrotor with a seven-joint arm. AIR-VLA+ tests cascaded base and arm action decoders on that benchmark. [AIR-VLA](https://proceedings.mlr.press/v306/sun26an.html) · [AIR-VLA+](https://arxiv.org/abs/2606.12859) |
| AeroManip-VLA 与 AM-Bench | 前者自动生成仿真示范，含固定夹爪及三关节臂两种构型。后者在 12 项任务上研究机型、控制接口和策略，并以真机检验选定的物理效应与采摘流程。 / AeroManip-VLA generates simulated demonstrations for fixed-gripper and three-joint-arm platforms. AM-Bench studies embodiment, interface and policy across 12 tasks and reports selected hardware tests. [AeroManip-VLA](https://arxiv.org/abs/2609.36915) · [AM-Bench](https://ambench.github.io/) |
| AirVLA · Tucker et al. | 真机采用四旋翼机腹夹爪，比较载荷引导对拾放的影响。Weixiang Guo 等的跨点系统另在带关节臂的飞行平台验证。 / Tucker and colleagues evaluated payload guidance on a real gripper-equipped quadrotor. Weixiang Guo and colleagues tested cross-site execution on an articulated aerial manipulator. [Tucker et al.](https://arxiv.org/abs/2603.25038) · [Weixiang Guo et al.](https://arxiv.org/abs/2609.39670) |

## 阅读与本地预览 · Reading and local preview

静态问题页与文献索引可直接在仓库中阅读。CSV 便于排序；JSON 保存问题、主题和论文之间的关系。交互网页需从同一目录加载 JSON。在本版目录运行下列命令即可预览。 / Read the static questions and paper index in the repository. The CSV supports sorting, and the JSON records relationships among questions, topics and papers. To view the interactive graph, serve this directory so the page can load its data. [证据表 / CSV](evidence.csv) · [主数据 / JSON](data.json)

```bash
python3 -m http.server 8000
```

[打开本地预览 / Open the local preview](http://localhost:8000/) · [交互设计参考 / Graph design reference](https://github.com/xwangrs/robot-arm-research-atlas)
