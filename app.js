"use strict";

const $ = (id) => document.getElementById(id);
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function svg(tag, attrs = {}, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
}
const state = { lang: "zh", group: "all", year: "all", type: "all", query: "", addedOnly: false, tab: "graph", selected: null, paper: null, zoom: 1, tx: 0, ty: 0, expanded: false, sort: "new" };
try { state.lang = localStorage.getItem("ers-lang") === "en" ? "en" : "zh"; } catch {}
const tr = (zh, en) => state.lang === "zh" ? zh : en;
const alt = (zh, en) => state.lang === "zh" ? en : zh;
const primary = n => tr(n.zh, n.en);
const secondary = n => alt(n.zh, n.en);
const tField = (n, field) => tr(n[field + "Zh"], n[field + "En"]);
const typeNames = { journal: ["期刊", "Journal"], conference: ["会议", "Conference"], preprint: ["预印本", "Preprint"], perspective: ["观点", "Perspective"] };
const scopeNames = { aerial: ["空中操作", "Aerial manipulation"], transfer: ["迁移对照", "Transfer comparator"], adjacent: ["邻域对照", "Adjacent work"] };
const W = 876, H = 386, NW = 292, NH = 47, QW = 241, QH = 104, RW = 187, RH = 128;
const branchSpacing = 209;
const layoutKey = "aerial-manipulator-coordination-v1";
let data, topics, groups, papers, questions;
let positions = {}, defaults = {}, nodes = {}, links = [], clusters = {}, drag = null;
const byId = items => Object.fromEntries(items.map(item => [item.id, item]));
const handoffs = () => data.handoffs || [];
const isCore = id => id === data.centralQuestion.id;
// This flag tracks the atlas update, independently of publication year or revision.
const added = p => p.added === data.updated;
const addedLabel = count => tr("本次新增 " + count + " 篇", count + " added this update");
const additionsFirst = (a, b) => Number(added(b)) - Number(added(a));
const nodeSize = id => isCore(id) ? [RW, RH] : questions[id] ? [QW, QH] : [NW, NH];
function searchIn(parts) {
  const query = state.query.toLowerCase();
  if (!query) return true;
  const core = data.centralQuestion;
  return [core.zh, core.en].some(label => label.toLowerCase() === query)
    || parts.join(" ").toLowerCase().includes(query);
}
function matchedPapers() {
  return data.papers.filter(p =>
    (!state.addedOnly || added(p)) &&
    (state.group === "all" || p.topics.some(id => topics[id].group === state.group)) &&
    (state.year === "all" || String(p.year) === state.year) &&
    (state.type === "all" || p.type === state.type) &&
    searchIn([p.title, p.zh, p.authors, p.venue, p.year, p.summaryZh, p.summaryEn, p.boundaryZh, p.boundaryEn,
      ...p.topics.flatMap(id => [topics[id].zh, topics[id].en])])
  );
}
function visibleNodes(matches) {
  const ids = new Set(), matchingPapers = new Set(matches.map(p => p.id));
  const canMatchText = !state.addedOnly && state.year === "all" && state.type === "all";
  for (const topic of data.topics) {
    if (state.group !== "all" && topic.group !== state.group) continue;
    if ((canMatchText && searchIn([topic.zh, topic.en, topic.descZh, topic.descEn, topic.metricZh, topic.metricEn])) ||
        matches.some(p => p.topics.includes(topic.id))) ids.add(topic.id);
  }
  for (const q of data.questions) {
    if (state.group !== "all" && q.group !== state.group) continue;
    const words = [q.zh, q.en, q.titleZh, q.titleEn, q.descZh, q.descEn, q.scopeZh, q.scopeEn, q.testZh, q.testEn, q.outputZh, q.outputEn,
      ...(q.evidenceBlocks || []).flatMap(block => [block.zh, block.en])];
    if ((canMatchText && searchIn(words)) || q.papers.some(id => matchingPapers.has(id)) || q.topics.some(id => ids.has(id))) ids.add(q.id);
  }
  if (ids.size) ids.add(data.centralQuestion.id);
  return ids;
}
function questionNumber(id) { return data.questions.findIndex(q => q.id === id) + 1; }
function questionLabel(id) {
  const number = questionNumber(id);
  return tr("子问题 " + number, "Research question " + number);
}
function buildLayout() {
  let old = {};
  try { old = JSON.parse(localStorage.getItem(layoutKey) || "{}") || {}; } catch {}
  defaults[data.centralQuestion.id] = { x: 10, y: (H - RH) / 2 };
  data.questions.forEach((q, index) => {
    const top = 13 + index * branchSpacing;
    defaults[q.id] = { x: 253, y: top + (152 - QH) / 2 };
    q.topics.forEach((id, j) => { defaults[id] = { x: 562, y: top + j * 53 }; });
  });
  for (const [id, fallback] of Object.entries(defaults)) {
    const p = old[id];
    const [w, h] = nodeSize(id);
    positions[id] = p && Number.isFinite(p.x) && Number.isFinite(p.y)
      && p.x >= 0 && p.x + w <= W && p.y >= 0 && p.y + h <= H ? { ...p } : { ...fallback };
  }
}
function saveLayout() {
  try { localStorage.setItem(layoutKey, JSON.stringify(positions)); } catch {}
}
const measure = document.createElement("canvas").getContext("2d");
function svgLines(text, width, font) {
  measure.font = font + ' Inter, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  const tokens = text.match(/[\u3400-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u3400-\u9fff\u3000-\u303f\uff00-\uffef]+|\s+/gu) || [];
  const lines = [];
  let line = "";
  for (const token of tokens) {
    const next = line + token;
    if (line.trim() && measure.measureText(next.trimEnd()).width > width) {
      lines.push(line.trim());
      line = token.trimStart();
    } else { line = next; }
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}
function putLines(parent, lines, x, y, cls, lineHeight) {
  lines.forEach((line, i) => parent.append(svg("text", { x, y: y + i * lineHeight, class: cls }, line)));
}
function graphNode(n) {
  const core = isCore(n.id), isQ = Boolean(questions[n.id]);
  const [w, h] = nodeSize(n.id);
  const color = core ? "#234856" : groups[n.group].color;
  const prefix = core ? tr("总问题", "Overarching question") : isQ ? questionLabel(n.id) : "";
  const g = svg("g", { class: "node" + (core ? " core" : isQ ? " question" : ""), tabindex: 0, role: "button",
    "aria-label": (prefix ? prefix + " · " : "") + primary(n), "data-node": n.id });
  g.append(svg("title", {}, primary(n) + " / " + secondary(n)));
  g.append(svg("rect", { class: "node-bg", width: w, height: h, stroke: color }));
  if (!core) g.append(svg("rect", { class: "bar", x: 1, y: 6, width: 4, height: h - 12, fill: color }));
  if (core || isQ) {
    g.append(svg("text", { x: 13, y: 19, class: "question-tag", fill: core ? "#b7dfdc" : color }, prefix));
    const main = svgLines(primary(n), w - 28, core ? "650 15px" : "650 14px"), sub = svgLines(secondary(n), w - 28, "11px");
    putLines(g, main, 13, 40, "node-label", 16);
    putLines(g, sub, 13, 42 + main.length * 16, "node-alt", 13);
  } else {
    const lines = svgLines(primary(n), w - 50, "650 13px");
    const sub = svgLines(secondary(n), w - 50, "10px");
    const y = lines.length + sub.length > 2 ? 13 : 20;
    putLines(g, lines, 13, y, "node-label", 13);
    putLines(g, sub, 13, y + lines.length * 13 + 1, "node-alt", 11);
    g.append(svg("circle", { cx: w - 19, cy: 23, r: 10, fill: color, "fill-opacity": .13 }));
    g.append(svg("text", { x: w - 19, y: 23, class: "count-text", fill: color }));
    g.append(svg("rect", { x: w - 33, y: 27, width: 28, height: 16, rx: 6, class: "added-marker" }));
    g.append(svg("text", { x: w - 19, y: 35, class: "count-text added-marker", fill: "white" }));
  }
  g.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    e.stopPropagation();
    startDrag(e, n.id);
  });
  g.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectNode(n.id); }
  });
  return g;
}
function drawGraph() {
  links = []; nodes = {}; clusters = {};
  const cl = $("clusters"), edgeLayer = $("links"), nl = $("nodes");
  cl.replaceChildren(); edgeLayer.replaceChildren(); nl.replaceChildren();
  data.questions.forEach((q, i) => {
    const cluster = svg("rect", { x: 244, y: 8 + i * branchSpacing, width: 620, height: 163, rx: 11, class: "stage-cluster" });
    cl.append(cluster);
    clusters[q.group] = cluster;
  });
  const edges = [
    ...data.questions.map(q => ({ a: data.centralQuestion.id, b: q.id, kind: "branch" })),
    ...data.questions.flatMap(q => q.topics.map(id => ({ a: q.id, b: id, kind: "membership" }))),
    ...data.edges.map(e => ({ ...e, kind: "theme" })),
    ...handoffs().map(e => ({ ...e, kind: "handoff" }))
  ];
  edges.forEach(e => {
    const path = svg("path", { class: "edge " + e.kind, "marker-end": e.kind === "handoff" ? "url(#handoff-arrow)" : e.kind === "theme" ? "url(#arrow)" : "" });
    if (e.kind === "branch") path.style.stroke = groups[questions[e.b].group].color;
    if (e.zh) path.append(svg("title", {}, tr(e.zh, e.en)));
    edgeLayer.append(path);
    links.push({ e, path });
  });
  for (const n of [data.centralQuestion, ...data.questions, ...data.topics]) { const g = graphNode(n); nl.append(g); nodes[n.id] = g; }
  updateGeometry();
}
function updateGeometry() {
  for (const [id, g] of Object.entries(nodes)) g.setAttribute("transform", "translate(" + positions[id].x + " " + positions[id].y + ")");
  for (const { e, path } of links) {
    const a = positions[e.a], b = positions[e.b];
    const [aw, ah] = nodeSize(e.a), [bw, bh] = nodeSize(e.b);
    let d;
    if (e.kind === "handoff") {
      const down = b.y >= a.y, port = e.a === "q1" ? .38 : .64;
      const x = a.x + aw * port, endX = b.x + bw * port;
      const y = down ? a.y + ah + 2 : a.y - 2, endY = down ? b.y - 4 : b.y + bh + 4, middle = (y + endY) / 2;
      d = 'M' + x + ',' + y + ' C' + x + ',' + middle + ' ' + endX + ',' + middle + ' ' + endX + ',' + endY;
    } else if (e.kind === "membership" || e.kind === "branch") {
      const sx = a.x + aw, sy = a.y + ah / 2, tx = b.x, ty = b.y + bh / 2, middle = (sx + tx) / 2;
      d = 'M' + sx + ',' + sy + ' C' + middle + ',' + sy + ' ' + middle + ',' + ty + ' ' + tx + ',' + ty;
    } else if (topics[e.a].group === topics[e.b].group || Math.abs(a.y - b.y) < 130) {
      const sx = a.x + aw * .80, sy = a.y + ah, tx = b.x + bw * .80, ty = b.y - 2;
      d = 'M' + sx + ',' + sy + ' L' + tx + ',' + ty;
    } else {
      const sx = a.x + aw, tx = b.x + bw, sy = a.y + ah / 2, ty = b.y + bh / 2, rail = Math.max(sx, tx) + 14;
      d = 'M' + sx + ',' + sy + ' H' + rail + ' V' + ty + ' H' + (tx + 2);
    }
    path.setAttribute("d", d);
  }
}
function transform() {
  $("world").setAttribute("transform", "translate(" + state.tx + " " + state.ty + ") scale(" + state.zoom + ")");
  $("graph-scale").textContent = Math.round(state.zoom * 100) + "%";
}
function fit() {
  const r = $("graph").getBoundingClientRect();
  if (!r.width || !r.height) return;
  state.zoom = Math.min(1.65, (r.width - 16) / W, (r.height - 16) / H);
  state.tx = (r.width - W * state.zoom) / 2;
  state.ty = (r.height - H * state.zoom) / 2;
  transform();
}
function zoomAt(factor, x, y) {
  const z = Math.max(.20, Math.min(3, state.zoom * factor));
  state.tx = x - (x - state.tx) * z / state.zoom;
  state.ty = y - (y - state.ty) * z / state.zoom;
  state.zoom = z; transform();
}
function startDrag(e, id = null) {
  $("graph").setPointerCapture(e.pointerId);
  drag = { id, pointer: e.pointerId, x: e.clientX, y: e.clientY, ox: id ? positions[id].x : state.tx, oy: id ? positions[id].y : state.ty, moved: false };
  $("graph").classList.add("dragging");
}
$("graph").addEventListener("pointerdown", e => { if (e.button === 0) startDrag(e); });
$("graph").addEventListener("pointermove", e => {
  if (!drag || drag.pointer !== e.pointerId) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
  drag.moved = true;
  if (drag.id) {
    const [w, h] = nodeSize(drag.id);
    positions[drag.id] = { x: Math.max(0, Math.min(W - w, drag.ox + dx / state.zoom)), y: Math.max(0, Math.min(H - h, drag.oy + dy / state.zoom)) };
    updateGeometry();
  } else { state.tx = drag.ox + dx; state.ty = drag.oy + dy; transform(); }
});
function endDrag(e) {
  if (!drag || drag.pointer !== e.pointerId) return;
  const d = drag; drag = null; $("graph").classList.remove("dragging");
  if ($("graph").hasPointerCapture(e.pointerId)) $("graph").releasePointerCapture(e.pointerId);
  if (d.id && d.moved) saveLayout();
  if (d.id && !d.moved && e.type === "pointerup") selectNode(d.id);
}
$("graph").addEventListener("pointerup", endDrag);
$("graph").addEventListener("pointercancel", endDrag);
$("graph").addEventListener("wheel", e => {
  e.preventDefault();
  const r = $("graph").getBoundingClientRect();
  zoomAt(Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });
function highlight(matches, visible, counts) {
  const related = new Set();
  links.forEach(({ e, path }) => {
    const incident = e.a === state.selected || e.b === state.selected;
    const show = e.kind === "handoff" ? $("show-handoffs").checked : e.kind !== "theme" || incident;
    path.style.display = show ? "" : "none";
    if (!show) return;
    if (incident) { related.add(e.a); related.add(e.b); }
    const dim = !visible.has(e.a) || !visible.has(e.b) || (state.selected && !incident);
    path.classList.toggle("highlight", incident); path.classList.toggle("dim", Boolean(dim));
  });
  Object.entries(nodes).forEach(([id, n]) => {
    if (topics[id]) {
      const { total, fresh } = counts[id];
      n.classList.toggle("has-additions", fresh > 0);
      n.querySelector("circle").setAttribute("cy", fresh ? 14 : 23);
      const count = n.querySelector(".count-text");
      count.setAttribute("y", fresh ? 14 : 23);
      count.textContent = total;
      n.querySelector("text.added-marker").textContent = "+" + fresh;
      const name = primary(topics[id]) + (fresh ? " · " + addedLabel(fresh) : "");
      n.setAttribute("aria-label", name);
      n.querySelector("title").textContent = name + " / " + secondary(topics[id]);
    }
    n.classList.toggle("dim", !visible.has(id) || Boolean(state.selected && state.selected !== id && !related.has(id)));
    n.classList.toggle("selected", id === state.selected);
    n.setAttribute("aria-pressed", String(id === state.selected));
  });
  Object.entries(clusters).forEach(([group, n]) => n.classList.toggle("dim", state.group !== "all" && group !== state.group));
  $("match-count").textContent = tr(matches.length + " 篇匹配文献 · " + visible.size + " 个节点", matches.length + " matching papers · " + visible.size + " nodes");
}
function showSelectedDetail() {
  if (innerWidth <= 980 || (state.tab === "graph" && innerWidth <= 1239)) {
    $("details").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function selectNode(id) {
  if (state.expanded) toggleWide();
  state.selected = id; state.paper = null;
  refresh();
  showSelectedDetail();
}
function selectPaper(id) {
  state.paper = id; renderDetail(matchedPapers());
  showSelectedDetail();
}
function button(label, cls, action) {
  const node = el("button", cls, label); node.type = "button"; node.onclick = action; return node;
}
function chip(id) {
  const n = topics[id] || questions[id];
  return button(primary(n), "chip", () => selectNode(id));
}
function paperMeta(p) {
  const m = el("div", "meta");
  if (added(p)) m.append(el("span", "tag added-tag", tr("本次新增", "Added") + " · " + p.added));
  m.append(el("span", "tag", tr(...scopeNames[p.scope])), el("span", "tag " + p.type, tr(...typeNames[p.type])), el("span", "", p.year + " · " + p.venue));
  return m;
}
function paperSource(p, supporting = false) {
  const label = supporting ? tr("实验与补充原文 ↗", "Supporting source ↗") : tr("阅读原文 ↗", "Read paper ↗");
  const a = el("a", "paper-link", label);
  a.href = supporting ? p.evidenceUrl : p.url; a.target = "_blank"; a.rel = "noopener noreferrer"; return a;
}
function paperCard(p, compact = false) {
  const c = el("article", compact ? "smallcard" : "result-card");
  if (added(p)) c.classList.add("added-paper");
  const h = el(compact ? "h4" : "h3");
  h.append(button(tr(p.zh, p.title), "title-link", () => selectPaper(p.id)));
  c.append(paperMeta(p), h, el("p", "alt", alt(p.zh, p.title)));
  if (!compact) c.append(el("p", "", tField(p, "summary")), paperSource(p));
  return c;
}
function section(root, title, copy, cls = "bodycopy") {
  root.append(el("h3", "", title), el("p", cls, copy));
}
function paperList(root, ids) {
  for (const id of ids) {
    const p = papers[id];
    if (p) root.append(paperCard(p, true));
  }
}
function renderMobile(visible, counts) {
  const root = $("mobile-graph"); root.replaceChildren();
  if (visible.has(data.centralQuestion.id)) {
    const core = button("", "mobile-core", () => selectNode(data.centralQuestion.id));
    core.append(el("span", "detail-kicker", tr("总问题", "Overarching question")), el("strong", "", primary(data.centralQuestion)));
    core.setAttribute("aria-pressed", String(isCore(state.selected))); root.append(core);
  }
  data.questions.forEach(q => {
    if (!visible.has(q.id)) return;
    const stage = el("section", "mobile-stage");
    stage.style.setProperty("--branch", groups[q.group].color);
    stage.append(el("span", "detail-kicker", questionLabel(q.id)), button(primary(q), "mobile-question" + (state.selected === q.id ? " chosen" : ""), () => selectNode(q.id)));
    q.topics.filter(id => visible.has(id)).forEach(id => {
      const { total, fresh } = counts[id];
      const choice = button(primary(topics[id]), "mobile-topic" + (state.selected === id ? " chosen" : ""), () => selectNode(id));
      choice.append(el("span", "n", total));
      if (fresh) choice.append(el("span", "tag added-tag", "+" + fresh));
      stage.append(choice);
    });
    root.append(stage);
  });
  if (!root.childElementCount) root.append(el("p", "empty", tr("没有匹配节点。", "No matching nodes.")));
}
function renderDetail(matches) {
  const root = $("detail-content"); root.replaceChildren();
  $("details").scrollTop = 0;
  if (state.paper) {
    const p = papers[state.paper];
    root.append(button(tr("← 返回", "← Back"), "text-button", () => { state.paper = null; renderDetail(matchedPapers()); }));
    root.append(el("p", "detail-kicker", tr("论文证据", "Paper evidence")), el("h2", "", tr(p.zh, p.title)), el("p", "alt", alt(p.zh, p.title)), paperMeta(p));
    root.append(el("p", "fine", Array.isArray(p.authors) ? p.authors.join(", ") : p.authors));
    section(root, tr("方法与结果", "Methods and findings"), tField(p, "summary"));
    const boundaryName = p.boundaryKind === "author-reported" ? tr("作者报告的范围或限制", "Author-reported scope or limitation") : tr("编者的证据解读", "Editorial assessment of the evidence");
    section(root, boundaryName, tField(p, "boundary"), "evidence-note");
    if (p.checked) root.append(el("p", "fine", tr("核对日期 ", "Checked ") + p.checked));
    const sources = el("div", "paper-sources");
    sources.append(paperSource(p));
    if (p.evidenceUrl && p.evidenceUrl !== p.url) sources.append(paperSource(p, true));
    root.append(sources);
    root.append(el("h3", "", tr("关联主题", "Related topics")));
    p.topics.forEach(id => root.append(chip(id)));
    const qs = data.questions.filter(q => q.papers.includes(p.id));
    const citedByCore = data.centralQuestion.papers.includes(p.id);
    if (qs.length || citedByCore) {
      root.append(el("h3", "", tr("关联问题", "Related questions")));
      if (citedByCore) root.append(button(primary(data.centralQuestion), "chip", () => selectNode(data.centralQuestion.id)));
      qs.forEach(q => root.append(chip(q.id)));
    }
    return;
  }
  const n = topics[state.selected] || questions[state.selected];
  if (!n) {
    const visible = visibleNodes(matches);
    if (!visible.size) {
      root.append(el("p", "empty", tr("当前筛选条件下没有研究问题。", "No questions match these filters.")));
      return;
    }
    if (isCore(state.selected)) {
      root.append(el("p", "detail-kicker", tr("总问题", "Overarching question")), el("h2", "", primary(data.centralQuestion)),
        el("p", "bodycopy", tField(data.centralQuestion, "desc")));
      section(root, tr("研究对象与范围", "System and scope"), tField(data.centralQuestion, "scope"));
      section(root, tr("协同验证", "Testing coordination"), tField(data.centralQuestion, "test"));
    } else {
      const additions = matches.filter(added);
      if (additions.length) {
        root.append(el("h2", "added-heading", addedLabel(additions.length)));
        if (state.addedOnly) {
          paperList(root, additions.map(p => p.id));
          return;
        }
        const list = el("div", "added-preview");
        additions.forEach(p => list.append(button(tr(p.zh, p.title), "citation-link", () => selectPaper(p.id))));
        root.append(list);
      }
      root.append(el("h2", "", tr("以枝果抓取为例", "A canopy grasping example")));
    }
    for (const q of data.questions.filter(q => visible.has(q.id))) {
      const card = el("div", "guide-question");
      card.style.setProperty("--branch", groups[q.group].color);
      card.append(el("p", "detail-kicker", questionLabel(q.id)), button(primary(q), "title-link", () => selectNode(q.id)), el("p", "bodycopy", tField(q, "title")));
      root.append(card);
    }
    if (isCore(state.selected)) {
      root.append(el("h3", "", tr("机臂协同的代表研究", "Research on base–arm coordination")));
      paperList(root, data.centralQuestion.papers.filter(id => matches.some(p => p.id === id)).sort((a, b) => additionsFirst(papers[a], papers[b])));
    }
    return;
  }
  const isQ = Boolean(questions[n.id]);
  root.append(el("p", "detail-kicker", isQ ? questionLabel(n.id) : primary(groups[n.group])), el("h2", "", primary(n)), el("p", "alt", secondary(n)));
  if (isQ) {
    root.append(button(tr("← 返回总问题", "← Overarching question"), "text-button", () => selectNode(data.centralQuestion.id)));
    root.append(el("p", "question-statement", tField(n, "title")));
    section(root, tr("工作假设", "Working hypothesis"), tField(n, "desc"));
    section(root, tr("研究范围", "Scope"), tField(n, "scope"));
    const blocks = n.evidenceBlocks?.filter(block => !state.addedOnly || block.papers.some(id => matches.some(p => p.id === id)));
    if (blocks?.length) {
      root.append(el("h3", "", tr("文献依据", "Evidence from the literature")));
      blocks.forEach(block => {
        const box = el("div", "evidence-block"); box.append(el("p", "bodycopy", primary(block)));
        for (const id of block.papers || []) {
          const p = papers[id]; if (!p || (state.addedOnly && !matches.includes(p))) continue;
          const cite = button(tr(p.zh, p.title), "citation-link", () => selectPaper(id));
          if (added(p)) cite.prepend(el("span", "tag added-tag", tr("新增", "Added")));
          box.append(cite);
        }
        root.append(box);
      });
    }
    section(root, tr("验证实验", "Diagnostic experiment"), tField(n, "test"));
    section(root, tr("研究输出", "Research output"), tField(n, "output"), "stage-output");
    const next = handoffs().find(e => e.a === n.id);
    if (next) root.append(chip(next.b));
    root.append(el("h3", "", tr("研究主题", "Research topics")));
    n.topics.forEach(id => root.append(chip(id)));
  } else {
    root.append(el("p", "bodycopy", tField(n, "desc")));
    section(root, tr("评价指标", "Evaluation metrics"), tField(n, "metric"));
    const edges = data.edges.filter(e => e.a === n.id || e.b === n.id);
    if (edges.length) {
      root.append(el("h3", "", tr("主题关联", "Thematic relations")));
      edges.forEach(e => {
        const id = e.a === n.id ? e.b : e.a;
        const entry = el("div", "relation-item"); entry.append(chip(id), el("span", "fine", primary(e))); root.append(entry);
      });
    }
    const q = data.questions.find(q => q.topics.includes(n.id));
    if (q) { root.append(el("h3", "", tr("所属问题", "Research question"))); root.append(chip(q.id)); }
  }
  const pp = matches.filter(p => isQ ? n.papers.includes(p.id) : p.topics.includes(n.id)).sort((a, b) => additionsFirst(a, b) || b.year - a.year);
  root.append(el("h3", "", tr("匹配文献", "Matching papers") + " (" + pp.length + ")")); paperList(root, pp.map(p => p.id));
}
function renderLists(matches, visible) {
  const pp = [...matches].sort((a, b) => {
    if (state.sort === "title") return a.title.localeCompare(b.title);
    return (state.sort === "old" ? a.year - b.year : b.year - a.year || additionsFirst(a, b)) || a.title.localeCompare(b.title);
  });
  const rp = $("paper-results"); rp.replaceChildren();
  if (!pp.length) rp.append(el("p", "empty", tr("当前筛选条件下没有文献。", "No papers match these filters.")));
  pp.forEach(p => rp.append(paperCard(p)));
  const rq = $("question-results"); rq.replaceChildren();
  for (const q of data.questions.filter(q => visible.has(q.id))) {
    const card = el("article", "result-card question-card"); card.style.setProperty("--branch", groups[q.group].color);
    card.append(el("p", "detail-kicker", questionLabel(q.id)), el("h3", "", primary(q)), el("p", "alt", secondary(q)), el("p", "question-statement", tField(q, "title")),
      el("p", "", tField(q, "desc")), el("p", "stage-output", tr("研究输出 · ", "Research output · ") + tField(q, "output")),
      button(tr("查看研究边界、实验与文献", "Inspect scope, experiment and literature"), "", () => selectNode(q.id)));
    rq.append(card);
  }
  if (!rq.childElementCount) rq.append(el("p", "empty", tr("当前筛选条件下没有问题。", "No questions match these filters.")));
}
function renderFilters() {
  const routes = $("routes"); routes.replaceChildren();
  const all = { id: "all", zh: "全部分支", en: "All branches", color: "#7a8d98" };
  for (const g of [all, ...data.groups]) {
    const active = state.group === g.id;
    const btn = button("", "route" + (active ? " active" : ""), () => {
      state.group = g.id; state.selected = null; state.paper = null; renderFilters(); refresh();
    });
    const dot = el("span", "dot"); dot.style.background = g.color;
    const count = data.papers.filter(p => (!state.addedOnly || added(p)) && (g.id === "all" || p.topics.some(id => topics[id].group === g.id))).length;
    btn.append(dot, el("span", "", primary(g)), el("span", "n", count));
    btn.setAttribute("aria-pressed", String(active)); routes.append(btn);
  }
  const fill = (id, options) => {
    const select = $(id); select.replaceChildren();
    for (const [value, label] of [["all", tr("全部", "All")], ...options]) select.add(new Option(label, value));
    select.value = state[id];
  };
  fill("year", [...new Set(data.papers.map(p => p.year))].sort((a, b) => b - a).map(y => [String(y), String(y)]));
  fill("type", Object.entries(typeNames).filter(([type]) => data.papers.some(p => p.type === type)).map(([type, name]) => [type, tr(...name)]));
}
const labels = {
  "field-atlas": ["学习方法总图", "Learning methods map"],
  language: ["English", "中文"], readlink: ["文献索引", "Literature index"],
  "tab-graph": ["研究图谱", "Knowledge graph"], "tab-papers": ["文献库", "Literature"], "tab-questions": ["科学问题", "Research questions"],
  "filter-title": ["探索图谱", "Explore atlas"], "search-label": ["关键词", "Keywords"], "year-label": ["年份", "Year"], "type-label": ["类型", "Type"],
  "route-label": ["研究分支", "Research branches"], clear: ["清除", "Clear"], "legend-title": ["图例", "Legend"],
  "legend-1": ["核心问题的两个分支", "Branches of the overarching question"], "legend-2": ["分支下的研究主题", "Topics within a branch"], "legend-3": ["主题的文献数", "Papers on the topic"],
  "graph-title": ["机臂协同与两个研究分支", "Coordination and two research branches"], "graph-help": ["选择科学问题或主题，查看实验和文献。", "Select a question or topic to explore its experiments and sources."],
  "handoff-toggle-label": ["显示视觉与动作的双向联系", "Show vision–action feedback"], "return-graph": ["↑ 返回图谱", "↑ Back to graph"],
  fit: ["适应", "Fit"], reset: ["重置", "Reset"], "papers-title": ["双语文献库", "Bilingual literature library"],
  "papers-help": ["选择论文查看研究方法、证据及实验边界。", "Select a paper for its methods, findings and experimental scope."],
  "questions-title": ["机臂协同的两个子问题", "Two questions about base–arm coordination"], "questions-help": ["查看两项研究假设、对照实验及视觉与动作交换的信息。", "Explore each hypothesis, comparison and exchange between vision and action."],
  "footer-text": ["公开文献、研究假设与诊断实验", "Public literature, research hypotheses and diagnostic experiments"]
};
function languageUI() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = tField(data, "title"); $("title").textContent = document.title;
  $("subtitle").textContent = alt(data.titleZh, data.titleEn);
  for (const [id, pair] of Object.entries(labels)) $(id).textContent = tr(...pair);
  $("intro-title").textContent = primary(data.centralQuestion);
  $("intro-desc").textContent = tField(data.centralQuestion, "desc");
  $("updated").textContent = tr("更新 ", "Updated ") + data.updated;
  const nAdded = data.papers.filter(added).length;
  $("added-only").hidden = !nAdded;
  $("added-only").textContent = tr("只看本次新增", "Added only") + " · " + nAdded;
  $("added-only").title = tr("按图谱收录日期筛选，非论文发表日期", "Filters by date added to the atlas, regardless of publication date");
  if (nAdded) $("legend-3").textContent = tr("匹配文献数，+ 表示本次新增", "Matches, + added this update");
  $("search").placeholder = tr("论文、主题、作者…", "Papers, topics, authors…");
  $("method").textContent = primary(data.methodology);
  $("graph").setAttribute("aria-label", tr("一个核心问题、两个子问题及其研究主题", "An overarching question, two research questions and their topics"));
  $("sort").setAttribute("aria-label", tr("文献排序", "Sort papers"));
  for (const [i, pair] of [["最新优先", "Newest"], ["最早优先", "Oldest"], ["标题", "Title"]].entries()) $("sort").options[i].text = tr(...pair);
  for (const [id, pair] of Object.entries({ "zoom-in": ["放大", "Zoom in"], "zoom-out": ["缩小", "Zoom out"], fit: ["显示完整图谱", "Fit graph"], reset: ["恢复默认布局", "Reset layout"], expand: ["切换宽屏视图", "Toggle wide view"] })) {
    $(id).title = tr(...pair); $(id).setAttribute("aria-label", tr(...pair));
  }
  const m = $("metrics"); m.replaceChildren();
  [[data.papers.length, tr("论文", "Papers")], [data.papers.filter(p => p.year === 2026).length, tr("2026 年", "In 2026")],
    [data.topics.length, tr("研究主题", "Topics")], [data.questions.length, tr("科学问题", "Questions")]].forEach(([num, label]) => {
    const box = el("div", "metric"); box.append(el("strong", "", num), el("span", "", label)); m.append(box);
  });
  renderFilters(); drawGraph(); refresh();
}
function refresh() {
  const matches = matchedPapers(), visible = visibleNodes(matches);
  const counts = {};
  for (const t of data.topics) {
    const inTopic = matches.filter(p => p.topics.includes(t.id));
    counts[t.id] = { total: inTopic.length, fresh: inTopic.filter(added).length };
  }
  $("added-only").setAttribute("aria-pressed", String(state.addedOnly));
  highlight(matches, visible, counts); renderMobile(visible, counts); renderLists(matches, visible); renderDetail(matches);
  const handoffList = $("handoff-list"); handoffList.replaceChildren();
  const activeHandoffs = handoffs().filter(e => visible.has(e.a) && visible.has(e.b));
  handoffList.hidden = !$("show-handoffs").checked || !activeHandoffs.length;
  if (!handoffList.hidden) {
    activeHandoffs.forEach(e => {
      const item = el("li");
      item.append(el("strong", "", "Q" + questionNumber(e.a) + " → Q" + questionNumber(e.b)), document.createTextNode(primary(e)));
      handoffList.append(item);
    });
  }
}
$("show-handoffs").addEventListener("change", () => { if (data) refresh(); });
$("return-graph").addEventListener("click", () => {
  const graphNode = nodes[state.selected] || nodes[data.centralQuestion.id];
  const target = innerWidth <= 760 ? document.querySelector(".mobile-question.chosen, .mobile-topic.chosen") || document.querySelector(".mobile-core") : graphNode;
  if (target) target.focus({ preventScroll: true });
  $("graph-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});
function goTab(tab) {
  const returnToGraph = state.tab !== tab && tab === "graph"; state.tab = tab;
  document.querySelector(".workspace").classList.toggle("graph-view", tab === "graph");
  for (const t of ["graph", "papers", "questions"]) {
    $(t + "-panel").hidden = t !== tab;
    $("tab-" + t).classList.toggle("active", t === tab);
    $("tab-" + t).setAttribute("aria-pressed", String(t === tab));
  }
  if (tab !== "graph" && state.expanded) toggleWide();
  if (returnToGraph) requestAnimationFrame(fit);
}
function toggleWide() {
  state.expanded = !state.expanded;
  document.querySelector(".workspace").classList.toggle("expanded", state.expanded);
  $("expand").textContent = state.expanded ? "↙" : "⛶"; $("expand").setAttribute("aria-pressed", String(state.expanded)); requestAnimationFrame(fit);
}
for (const id of ["year", "type", "sort", "search"]) $(id).addEventListener(id === "search" ? "input" : "change", e => {
  if (!data) return;
  if (id === "search") state.query = e.target.value.trim(); else state[id] = e.target.value;
  if (id !== "sort") { state.selected = null; state.paper = null; }
  refresh();
});
function setAddedOnly(enabled) {
  state.addedOnly = enabled;
  state.selected = state.paper = null;
  const url = new URL(location.href);
  if (enabled) url.searchParams.set("new", "1"); else url.searchParams.delete("new");
  history.replaceState(null, "", url);
  renderFilters(); refresh();
}
$("added-only").onclick = () => setAddedOnly(!state.addedOnly);
$("clear").onclick = () => {
  state.group = state.year = state.type = "all"; state.query = ""; state.selected = state.paper = null;
  $("search").value = ""; setAddedOnly(false);
};
document.querySelectorAll("[data-tab]").forEach(n => n.onclick = () => goTab(n.dataset.tab));
$("language").onclick = () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  try { localStorage.setItem("ers-lang", state.lang); } catch {}
  languageUI();
};
$("fit").onclick = fit;
$("reset").onclick = () => { positions = structuredClone(defaults); saveLayout(); updateGeometry(); fit(); };
for (const [id, factor] of [["zoom-in", 1.25], ["zoom-out", .8]]) $(id).onclick = () => {
  const r = $("graph").getBoundingClientRect(); zoomAt(factor, r.width / 2, r.height / 2);
};
$("expand").onclick = toggleWide;
window.addEventListener("resize", () => { if (data && state.tab === "graph") fit(); });
async function init() {
  // GitHub Pages serves Markdown as source. Use the rendered main-branch
  // documentation there and keep local previews on their own version.
  if (location.hostname === "lianyi233.github.io") {
    for (const link of document.querySelectorAll('a[href$=".md"]')) {
      link.href = "https://github.com/LianYi233/paper-reading/blob/main/" + link.getAttribute("href");
    }
  }
  try {
    const res = await fetch("data.json", {cache: "no-cache"});
    if (!res.ok) throw Error("HTTP " + res.status);
    data = await res.json(); topics = byId(data.topics); groups = byId(data.groups); papers = byId(data.papers); questions = byId(data.questions);
    state.addedOnly = data.papers.some(added) && new URLSearchParams(location.search).get("new") === "1";
    buildLayout(); languageUI(); goTab("graph"); requestAnimationFrame(fit);
  } catch (error) {
    $("error").hidden = false;
    $("error").textContent = "无法载入图谱 / Unable to load atlas: " + error.message;
    console.error(error);
  }
}
init();
