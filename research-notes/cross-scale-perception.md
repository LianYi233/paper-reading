# 跨尺度感知：从遥感场景理解到飞行机械臂操作

Cross-scale Perception: From Remote Sensing to Aerial Manipulation

> 文献阅读导图 · 2026-12-01。基于公开论文及项目资料的主题式梳理，不是穷尽式综述。图中候选问题是待检验的研究问题，而非已经证实的文献空白。

## 1. 研究领域思维导图

```mermaid
mindmap
  root((跨尺度感知))
    A[遥感视觉理解]
      多尺度特征与小目标
        FPN 2017
        DOTA 2018
        R3Det 2021
      跨视角空间定位
        University-1652 2020
      全局到区域的视觉语言理解
        GeoChat 2024
    B[无人机视觉语言导航]
      高度与视角变化
        AerialVLN 2023
      高层指令与多阶段飞行
        HUGE-Bench 2026
      目标定位与主动观测
        地标关系与目标身份保持
    C[地面机器人精细操作]
      粗到细三维动作预测
        Act3D 2023
        ActiveVLA 2026
      任务条件化可供性
        SayCan 2022
        VoxPoser 2023
      主动视点选择
        Neural Graspness Field 2024
      历史相关视觉注意
        AVA-VLA 2026
    D[飞行机械臂]
      末端中心的全身控制
        Flying Hand 2025
      空中视觉语言动作模型
        AIR-VLA 2026
        Physics-guided AirVLA 2026
      本体策略控制解耦评测
        AM-Bench 2026
      物理交互与反馈
        视觉与力觉
        浮动基座与接触耦合
    E[交叉研究问题]
      语义可辨识性
        当前看到的是哪个目标
      几何可达性
        当前基座下能否接近
      物理可操作性
        能否稳定完成接触
      观测与操作的共同约束
        视点与工作空间
        接触反馈与状态更新
```

## 2. 从观测到操作：跨尺度的具体含义

```mermaid
flowchart LR
    A["广域航空观测<br/>地物与区域关系"] --> B["局部场景观测<br/>语言目标与实例定位"]
    B --> C["末端近景观测<br/>操作部位与相对位姿"]
    C --> D["物理接触<br/>力反馈与执行状态"]
    B --> E["飞行位姿与视点"]
    C --> F["机械臂工作空间与姿态"]
    E --> G["飞行—操作协调"]
    F --> G
    D --> G
    G -. "行动改变观测条件" .-> B
    G -. "调整接触和姿态" .-> C
    classDef vision fill:#e3f0fa,stroke:#5086b1,color:#173650
    classDef control fill:#e7f2e9,stroke:#65966b,color:#23462a
    classDef contact fill:#fcebdc,stroke:#bd8050,color:#643718
    class A,B,C vision
    class E,F,G control
    class D contact
```

三个容易混淆的尺度：

- **物理观测尺度**：飞行距离、高度、视角变化导致分辨率、视野和可见表面变化；不能等同于对同一图像进行数字缩放。
- **表征尺度**：场景级、区域级、实例级、部件级特征，以及由语义到局部几何的递进。
- **决策尺度**：高层任务、子任务、短时动作序列和高频底层控制；不应将时间尺度直接等同于视觉尺度。

## 3. 代表性文献索引

| 研究线 | 代表工作 | 与跨尺度问题的关系 |
| --- | --- | --- |
| 多尺度视觉基础 | [Feature Pyramid Networks (FPN), CVPR 2017](https://openaccess.thecvf.com/content_cvpr_2017/html/Lin_Feature_Pyramid_Networks_CVPR_2017_paper.html) | 在多个特征分辨率上建立语义表征 |
| 航空目标检测 | [DOTA, CVPR 2018](https://openaccess.thecvf.com/content_cvpr_2018/html/Xia_DOTA_A_Large-Scale_CVPR_2018_paper.html) | 航空图像中的目标尺寸、方向和形状变化 |
| 航空目标检测 | [R3Det, AAAI 2021](https://doi.org/10.1609/aaai.v35i4.16426) | 粗到细旋转目标回归与特征对齐 |
| 跨视角定位 | [University-1652, ACM MM 2020](https://sigmm.org/opentoc/MM2020-TOC-1) | 卫星、无人机和地面多视角地理定位 |
| 遥感视觉语言 | [GeoChat, CVPR 2024](https://openaccess.thecvf.com/content/CVPR2024/html/Kuckreja_GeoChat_Grounded_Large_Vision-Language_Model_for_Remote_Sensing_CVPR_2024_paper.html) | 全局、区域语义推理与语言指代定位 |
| 航空导航 | [AerialVLN, ICCV 2023](https://openaccess.thecvf.com/content/ICCV2023/html/Liu_AerialVLN_Vision-and-Language_Navigation_for_UAVs_ICCV_2023_paper.html) | 三维连续飞行、飞行高度与语言空间关系 |
| 航空高层 VLA | [HUGE-Bench, ECCV 2026](https://jingyu198.github.io/HUGE_Bench/) | 高层指令、多阶段轨迹与过程评测 |
| 语言与操作可供性 | [SayCan, 2022](https://say-can.github.io/) | 结合语言任务推理与机器人技能可行性 |
| 三维操作可供性 | [VoxPoser, CoRL 2023](https://proceedings.mlr.press/v229/huang23b.html) | 语言条件下构造三维可供性与约束价值图 |
| 粗到细操作 | [Act3D, CoRL 2023](https://act3d.github.io/) | 自适应分辨率三维特征场与末端位姿预测 |
| 主动感知 | [Neural Graspness Field, NeurIPS 2024](https://proceedings.neurips.cc/paper_files/paper/2024/hash/4364fef031fdf7bfd9d1c9c56b287084-Abstract-Conference.html) | 以抓取可行性预测的不确定性引导视点选择 |
| 主动感知 VLA | [ActiveVLA, CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Liu_ActiveVLA_Injecting_Active_Perception_into_Vision-Language-Action_Models_for_Precise_3D_CVPR_2026_paper.html) | 关键区域定位、主动选视点与三维局部放大 |
| 时序视觉注意 | [AVA-VLA, CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_AVA-VLA_Improving_Vision-Language-Action_models_with_Active_Visual_Attention_CVPR_2026_paper.html) | 利用历史信息对当前视觉特征动态加权 |
| 视觉触觉 VLA | [AT-VLA, CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/html/Li_AT-VLA_Adaptive_Tactile_Injection_for_Enhanced_Feedback_Reaction_in_Vision-Language-Action_CVPR_2026_paper.html) | 自适应触觉注入与快慢反馈流；触觉与直接力控仍须区分 |
| 飞行机械臂控制 | [Flying Hand, RSS 2025](https://lecar-lab.github.io/flying_hand/) | 末端中心接口与飞行平台—机械臂统一控制 |
| 空中 VLA | [AIR-VLA, ICML 2026](https://proceedings.mlr.press/v306/sun26an.html) | 浮动基座、多模态操作与长程任务基准 |
| 空中 VLA 迁移 | [π, But Make It Fly, 2026](https://airvla.github.io/) | 地面 VLA 迁移与载荷相关物理引导；与前一行 AIR-VLA 是不同工作 |
| 空中操作仿真 | [AM-Bench, 2026](https://ambench.github.io/) | 可独立配置任务、本体、策略、控制器和扰动 |

## 4. 候选交叉问题与阅读重点

| 问题 | 已有研究基础 | 下一步需要区分的现象 |
| --- | --- | --- |
| 跨视角目标身份保持 | GeoChat、University-1652、AerialVLN | 语义定位正确是否能持续转化为近景操作部位定位 |
| 观测—操作条件匹配 | ActiveVLA、Neural Graspness Field、Flying Hand | 更清晰的视点是否同时提供足够机械臂工作空间和控制裕度 |
| 语言子任务与物理状态对应 | SayCan、VoxPoser、HUGE-Bench | 子任务切换是否由实际可操作状态而非固定时序决定 |
| 接触反馈更新 | AT-VLA、AM-Bench | 如何区分视觉遮挡、基座运动、接触状态变化；何时需要修正观测或动作 |

以上是阅读问题，不代表这些方向没有相关研究。比较时应进一步核对论文全文的假设、动作空间、控制接口及消融设计。

## 5. 可复用的诊断实验思路

以公开空中抓放或果实采摘仿真任务为例，在目标和任务保持一致的条件下，独立改变初始观测距离、视角及机械臂姿态，检查下列因素：

| | 当前机械臂可达 | 当前机械臂不可达 |
| --- | --- | --- |
| 目标视觉证据充分 | A：可见且可达 | B：可见但需调整基座 |
| 目标视觉证据不足 | C：需要补充观测 | D：需要协调观测与位姿 |

“不可达”限定为当前基座位姿下的局部可达性，可通过逆运动学与碰撞检测验证。接触可行性需另行测量，不能由可达性直接推出。

评价指标可包括目标辨识正确率、跨视角实例匹配、位姿误差、可达性、接触与任务成功率、基座调整成本。将识别误差、几何约束和底层控制误差分开分析，有助于避免仅用最终成功率解释机制。

> HUGE-Bench 主要用于语言驱动的航空轨迹研究；AM-Bench 主要用于空中物理操作研究。两个基准中的独立结果不能自动证明连续的远距到近距跨尺度操作机制。

