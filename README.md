# 飞行机械臂研究图谱 · Aerial Manipulator Research Atlas

**从辨认目标，到决定能否伸臂，再到带载恢复。** 以无人机接近树冠、取下一段枝样为例，飞行机械臂依次面对三个问题。前一问给出的估计和条件决定后一问从哪里开始。

**From identifying a target to extending the arm and recovering with a load.** Consider an aircraft approaching a tree crown and collecting a branch sample. Each question passes an estimate or an operating condition to the next.

[打开交互图谱 / Open the interactive atlas](https://lianyi233.github.io/paper-reading/) · [静态科学问题页 / Research questions](questions.md) · [文献索引 / Paper index](papers.md) · [证据表 / Evidence CSV](evidence.csv)

**本版收录 43 篇**，含 23 篇期刊论文、15 篇会议论文和 5 篇预印本，其中 21 篇的目录年份为 2026。较上一版新增 28 篇，另有 15 篇按三问重新归类。 / **43 papers** cover 23 journal articles, 15 conference papers and 5 preprints. The index dates 21 of them to 2026. This edition adds 28 papers and reclassifies 15 retained from the previous edition.

| 科学问题 · Research question | 传递的结果 · Output |
|---|---|
| **Q1 飞行接近中的目标状态辨识与预测** · 接近中看到的运动有多少来自相机、遮挡或目标本身？接触时目标在哪里？ / How much of the observed motion comes from the camera, an occluder or the target? Where will the target be at contact? | **目标状态预测及其不确定性** / Predicted target state and its uncertainty |
| **Q2 移动基座约束下的定向接触可达性** · 给定这个预测，机体与机械臂能以要求的方向接触目标，并给旋翼和连杆留出足够净空吗？ / Given that prediction, can the tool reach the target from the required direction with clearance for rotors and links? | **可行的接近位姿与伸臂条件** / Feasible approach poses and conditions for arm extension |
| **Q3 接触与载荷变化下的机臂协同** · 目标从原支撑脱离、重量转移到夹具时，机体和机械臂怎样维持接触并恢复飞行状态？ / As the object detaches and the gripper takes its weight, how should the base and arm maintain contact and recover in flight? | **接触稳定与抓后恢复策略** / Strategies for stable contact and post-grasp recovery |

## 从取样位置到抓后恢复 · From sample location to recovery

```mermaid
flowchart TD
    crown["树冠候选 / Candidate crown"] --> predict["Q1 预测接触状态 / Predict target state"]
    local["近景与机体位姿 / Local views and base pose"] --> predict
    predict -->|"预测区间 / Prediction interval"| reach{"Q2 定向接触可达？ / Is directed contact feasible?"}
    geometry["方向、净空与臂展 / Direction, clearance and reach"] --> reach
    reach -->|"重观测或换位 / Reobserve or reposition"| local
    reach -->|"可行位姿与伸臂窗口 / Feasible pose and extension window"| control["Q3 协调机臂 / Coordinate base and arm"]
    control --> contact["接触期间 / During contact"]
    control --> lift["提离支撑后 / After detachment"]
    contact --> force["峰值力与末端漂移 / Peak force and tool drift"]
    lift --> recovery["高度损失与恢复时间 / Height loss and settling time"]
```

**为什么从树冠开始？** Gravel 等先用高分辨率无人机影像绘制单木树冠，再用装有 DeLeaves 的无人机在选定树冠顶部采集受光叶样，并将性状测量与成像光谱像元对应。Charron 等给出了这种工具在实地取得冠层枝样的证据。树冠与像元可以支持选树。一架主动机械臂要精确碰到某段摆动的枝条，还需要沿最后一段接近轨迹确认部位并估计其运动。[Gravel et al., 2026](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al., 2020](https://doi.org/10.1139/juvs-2020-0005)

**Why start at the crown?** Gravel and colleagues mapped individual crowns from high-resolution drone images, collected sunlit foliage near selected crown tops with a DeLeaves-equipped UAV, and matched foliar traits to imaging-spectroscopy pixels. Charron and colleagues documented field sampling with the tool. Crown-to-pixel matching supports tree selection. Reaching a moving branch with an actuated arm also requires identifying the intended part and estimating its motion on final approach. [Gravel et al., 2026](https://doi.org/10.1080/07038992.2025.2608440) · [Charron et al., 2020](https://doi.org/10.1139/juvs-2020-0005)

## 如何使用 · Using the atlas

- **按问题阅读。** 静态问题页列出各问的输入、输出、研究假设、对照实验和指标。在交互图谱中点选相应主题可查关联论文。 / **Start with a question.** The static questions page describes the handoffs, hypotheses, proposed comparisons and measures. Select a topic in the interactive graph to see its supporting papers. [科学问题 / Questions](questions.md)
- **按证据核对。** 文献索引记录每篇论文的对象、方法、结果和适用条件。CSV 适合排序、检索与复核，JSON 保留主题和问题的关联。 / **Check the evidence.** Each paper entry identifies the system, method, result and conditions tested. Use the CSV to sort records or the JSON to follow links to questions and topics. [文献 / Papers](papers.md) · [CSV](evidence.csv) · [JSON](data.json)
- **查看筛选与版本。** 检索截至 2026-12-07。方法页说明如何识别实地采样、仿真和机臂实飞证据；旧版 VLA 专题与候选问题保存在固定提交中。 / **Check scope and history.** The search cutoff is 7 December 2026. The methods distinguish field sampling, simulation and flight with actuated arms. The earlier VLA atlas and its candidate questions are archived at a fixed commit. [方法 / Methods](methodology.md) · [历史快照 / Historical snapshot](https://github.com/LianYi233/paper-reading/tree/1ab68a2c728a4699113074b8ed2a3cfdf8f8577e)

在仓库根目录运行以下命令即可本地预览。网页从同一目录读取主数据。 / To preview the site, serve the repository root. The interface reads its data from the same directory.

```bash
python3 -m http.server 8000
```

[本地预览 / Local preview](http://localhost:8000/) · [网页源文件 / Web entry file](index.html)

交互图谱的呈现形式参考了以下开源项目。 / The following open-source project inspired the interactive graph format. [robot-arm-research-atlas](https://github.com/xwangrs/robot-arm-research-atlas)
