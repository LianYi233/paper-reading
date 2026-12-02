# 飞行机械臂 VLA 研究图谱
# Unmanned Aerial Manipulator · VLA Research Atlas

**研究对象 / Scope:** 无人机搭载机械臂的空中精细操作。只保留跨尺度操作视觉、语言子任务、接触反馈与飞行—机械臂局部协同；删除独立遥感表征、跨视角地理定位与纯导航路线。
Fine aerial manipulation with UAV-mounted arms: cross-scale operation vision, language subgoals, contact feedback and local flight–arm coordination. Standalone remote sensing, geolocalization and pure navigation are excluded.

**更新 / Updated:** 2026-12-02

本版 29 篇文献（13 篇直接空中操作研究），12 个技术主题，5 个独立候选问题。候选问题五选一，不是一个项目的五项研究内容。
29 papers, 13 directly aerial, 12 technical topics and five standalone research alternatives. Choose one, not all five.

[五个候选科学问题 / Five research alternatives](questions.md)

## 交互式图谱 / Interactive atlas

- 中文与英文界面切换；论文题名、贡献、阅读提示均中英对照。
- 双语搜索，按研究路线、发表年份和文献类型筛选。
- 拖动节点、滚轮缩放、平移、重置与展开；节点布局保存在浏览器。
- 点击技术主题或候选科学问题，查看关联文献、证据链接、评价指标与诊断实验。
- 主题连线属于编辑归纳的技术关联，而非真实引用网络；候选问题为待验证假设。

Switch languages; browse and search the graph; filter by topic, year and publication type; drag, zoom and pan; inspect sources and testable questions. Graph links are thematic, not citation or causal edges.

**GitHub Pages:** 若尚未开启，请在本仓库 **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**。发布后通过 `https://lianyi233.github.io/paper-reading/` 访问。该地址只有在 Pages 启用并发布成功后才可用。  
If Pages is not configured, enable branch deployment from `main` and `/ (root)`. The website URL becomes available after successful publishing.

[静态文献索引 / Literature index](papers.md) · [证据表 / Evidence CSV](evidence.csv) · [结构化数据 / JSON](data.json) · [检索与维护规范 / Methodology](methodology.md)

## 本地运行 / Local preview

```bash
git clone https://github.com/LianYi233/paper-reading.git
cd paper-reading
python3 -m http.server 8000
```

打开 http://localhost:8000/ 。无需安装依赖、CDN、后端或构建工具。通过 HTTP 读取 JSON，因此不建议直接双击 HTML。  
Open http://localhost:8000/. No packages, backend, CDN or build required; use HTTP to load the JSON.

## 文件结构 / File structure

| 文件 / File | 内容 / Purpose |
|---|---|
| `index.html` | 双语网页结构 / UI markup |
| `styles.css` | 响应式样式与图谱配色 / Responsive styles |
| `app.js` | 交互式 SVG 图谱、筛选与证据详情 / Graph, filters and details |
| `data.json` | 主题、文献、关系及科学问题的主数据 / Canonical data |
| `evidence.csv` | 文献证据导出 / Evidence export |
| `questions.md` | 五个独立候选问题、研究边界、诊断实验 / Five alternatives and scope boundaries |
| `papers.md` | GitHub 可直接阅读的双语文献索引 / Markdown fallback |
| `methodology.md` | 检索、分类与证据维护标准 / Curation standards |
| `validate.py` | 数据引用、重复 ID 与导出一致性校验 / Data validation |

```bash
python3 validate.py
```

## 证据声明 / Evidence statement

这是主题式公开文献索引，不是系统综述或完备引用数据库。论文摘要、期刊/会议页面与作者项目页是本版主要依据。所有阅读提示均是编辑归纳，除明确标记作者报告的限制外，不应引用为作者原话。预印本状态可能变化。未进行全面逐篇全文核查，正式引用前请核对原文及版本。不包含未公开实验数据、申请书或个人信息。

This is a curated thematic atlas, not a systematic review or a complete citation database. Abstracts, publisher pages and author project pages support this snapshot. Reading boundaries are editorial unless explicitly marked author-reported. Preprint status can change; consult the current original paper before citing. No unpublished data or proposal is included.

界面思路参考 [robot-arm-research-atlas](https://github.com/xwangrs/robot-arm-research-atlas) 的交互式研究图谱；网页代码、数据模型与文献归纳为本项目独立实现。  
Interface inspiration: the interactive research-atlas format of the linked project; this implementation and curation are independent.
