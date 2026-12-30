"use strict";

const $ = id => document.getElementById(id);
const words = {
  roles:["语言与恢复","Language & recovery"],rolesTitle:["语言在什么时候介入，失败后谁来纠正？","Where is language used and who handles failures?"],
  toRoles:["比较语言、执行与失败恢复 →","Compare language, execution and recovery →"],
  axislanguage:["语言用在哪里","Language use"],axisrecovery:["纠错与恢复","Correction and recovery"],axisexecutor:["动作执行","Execution"],
  roleTitle:["论文与场景","Study and setting"],roleGuide:["怎样读这些标签","Reading the labels"],
  ground:["地面对照","Ground comparison"],air:["空中作业","Aerial"],airOnly:["仅空中作业","Aerial studies only"],
  groundNote:["含地面对照，详见论文卡。地面验证不能直接外推到飞行操作。","Ground comparisons are marked on paper cards. Transfer to aerial operation requires separate tests."],
  compare:["三维分类","Three-axis view"],compareTitle:["联合机臂动作学习与相关方法","Joint base–arm learning and related approaches"],
  axistraining:["训练信号","Training signal"],axisaction:["动作接口","Action interface"],axisarchitecture:["系统架构","Architecture"],
  caseTitle:["论文与配置","Study and configuration"],jointOnly:["仅直接联合输出","Direct joint outputs only"],
  jointCase:["直接联合输出","Direct joint outputs"],otherCase:["相关配置","Related configuration"],externalCase:["延伸阅读","Further reading"],
  caseDetailsTitle:["配置详情","Configuration details"],caseCount:["配置","Configurations"],anyValue:["全部","All"],inMap:["查看图谱论文卡","Open paper in atlas"],
  toCompare:["按训练信号、动作接口和系统架构对照 →","Compare training, outputs and architecture →"],
  readings:["更多证据与代码","Evidence and code"],backCompare:["↑ 返回分类","↑ Back to table"],
  updates:["本次新增","New additions"], fresh:["新增","Added"], freshPaper:["本次收录","Added this update"],
  freshMethod:["新增方法","New method"], freshLink:["新增关联","New connection"],
  keyUpdates:["橙底为新方法 · + 为新增论文数 · 橙线为新增关联","Orange fill: new method · + papers added · Orange line: new link"],
  updateIntro:["按图谱收录时间标记，发表及修订时间见论文卡。一个方法可以关联多篇论文，同一篇论文也可支持多个方法。","Highlights mark the date added to this atlas. See each paper for its publication or revision date. One paper can inform several methods."],
  updateOther:["查看科学问题图的全部新增文献 ↗","See all additions in Research questions ↗"],
  title: ["低空作业机械臂方法图谱", "Aerial Manipulation Method Atlas"],
  other: ["科学问题图谱", "Research questions"], docs: ["文档版", "Markdown edition"],
  vector: ["导出当前布局 SVG", "Export layout as SVG"], filters: ["搜索与筛选", "Search and filter"], search: ["搜索方法或论文", "Find a method or paper"],
  placeholder: ["名称、作者、关键词…", "Name, author, keyword…"], clear: ["清除筛选", "Clear filters"],
  settings: ["实验条件", "Evidence setting"], all: ["全部实验条件", "All settings"],
  hardware: ["真机实验", "Hardware"], mixed: ["仿真与真机", "Simulation and hardware"],
  simulation: ["仿真", "Simulation"], fielddata: ["实采数据", "Field data"],
  journal: ["期刊", "Journal"], conference: ["会议", "Conference"], preprint: ["预印本", "Preprint"],
  families: ["方法分支", "Method families"], methods: ["具体方法", "Methods"], publications: ["论文", "Papers"],
  map: ["方法图谱", "Method map"], index: ["论文索引", "Paper index"],
  hierarchy:["层级","Hierarchy"], combined:["组合使用","Used together"], comparison:["方法对照","Method comparison"],
  legend:["连线图例","Connection key"],
  strategy:["协同方法类别","Coordination mechanism"], strategyClasses:["三类协同方法","Three coordination mechanisms"],
  scientific:["核心科学问题","Core scientific question"], rationale:["问题的来源","Why coordination is difficult"],
  classify:["分类依据","Classification criterion"], inputs:["输入","Inputs"], outputs:["输出与协同机制","Outputs and coordination"],
  training:["策略与训练信号","Policy and training signal"], actions:["动作接口","Action interface"],
  jointAdded:["已有论文补入联合分支","Existing studies newly linked to joint policies"],
  revision:["原文修订","Revised publication"], fullEvidence:["查看正文证据 ↗","Full-text evidence ↗"],
  extended:["延伸阅读 · 不计入本图篇数","Further reading · outside the paper count"],
  companion:["配套模块或策略","Companion module or policy"],
  architectureTitle:["按系统架构浏览","Browse by architecture"],
  directSubset:["直接联合输出的空中研究","Aerial studies with direct joint outputs"],
  directNote:["以下只统计同一策略输出飞行和操作目标的空中主配置，每篇计一次。","This subset counts one aerial configuration per study where a single policy predicts flight and manipulation targets."],
  guide:["怎样区分学习方法","Reading the training signal"],
  arm:["机体＋臂关节","Base + arm joints"], gripper:["机体＋夹爪","Base + gripper"],
  chooseOutput:["按策略输出筛选","Filter by policy output"], allOutput:["全部","All"],
  frontier:["待研究的问题","Research questions"], visualQuestion:["视觉理解的研究接口","Connection to visual understanding"],
  skillQuestion:["操作技能的研究接口","Connection to skill transfer"], candidate:["拟研究方向","Candidate direction"],
  evidencePapers:["支持这条关联的论文","Evidence for this connection"], linked:["连接的方法","Connected methods"],
  familyLinks:["分支间关联","Connections between families"], within:["本分支内的方法关联","Connections within this family"],
  returnNode:["返回所选节点","Back to selected node"], relation:["方法关联","Method connection"],
  comparisons:["专题对照","Compare approaches"], resources:["相关研究","Related research"],
  cross: ["显示方法之间的联系", "Show related methods"], detail: ["节点详情", "Node details"],
  mapTitle: ["低空作业机械臂", "Aerial manipulation"],
  graphHeading: ["深度学习与具身智能方法总图", "Deep learning and embodied AI methods"],
  help: ["拖动节点调整位置，拖动连线调整弯曲方向。点击可查看详情，布局保存在此浏览器。", "Drag a node to move it or a line to bend it. Click for details. This browser remembers your layout."],
  reset: ["恢复默认布局","Reset layout"], shared: ["共用技术索引","Shared techniques"],
  sharedEntry: ["共用技术","Shared technique"], output: ["归类依据与直接输出","Decision output and classification"],
  sharedIntro: ["同一种训练或评测技术可以用于不同的作业决策。选一项查看对应的方法和论文。","Select a training or evaluation technique to see the decisions it supports and the papers that use it."],
  oldIndex: ["专题索引","Topic index"],
  jump: ["查看所选节点详情 ↓", "Read selected node ↓"], back: ["↑ 返回图谱", "↑ Back to map"],
  skip: ["跳到图谱", "Skip to map"], out: ["缩小", "Zoom out"], zoom: ["放大", "Zoom in"],
  fit: ["适应", "Fit"], full: ["全屏", "Full screen"], exit: ["退出全屏", "Exit full screen"],
  family: ["方法分支", "Method family"], method: ["研究方法", "Method"], paper: ["研究论文", "Publication"],
  how: ["方法原理", "How it works"], read: ["比较这些工作时看什么", "What to compare"],
  approach: ["论文采用的方法", "Method in this work"], evidence: ["实验与证据范围", "Experiments and evidence"],
  sources: ["代表论文", "Representative papers"], original: ["阅读原文 ↗", "Read the source ↗"],
  related: ["关联方法", "Related methods"], routes: ["本文涉及的方法", "Methods in this paper"],
  path: ["图中位置", "Map location"], updated: ["更新", "Updated"], match: ["检索结果", "Search results"],
  none: ["没有符合条件的结果。", "No results match these filters."],
  matched: ["匹配", "Matches"], overview: ["全图", "Overview"],
  summary: ["先按飞行与观测、末端操作、机臂协同定位问题。联合机臂学习按系统架构分支，论文卡标明训练信号和实验条件。", "Browse flight and observation, tool use or coordinated manipulation. Joint learning branches by architecture. Paper cards identify training signals and experimental settings."],
  start: ["按方法阅读", "Explore by method"], popular: ["按论文阅读", "Browse publications"],
  chosen: ["当前阅读路径", "Current reading path"], missing: ["此条目未收录在当前的学习方法图谱中。", "This entry is outside the current learning-method atlas."],
  failed: ["图谱暂时无法载入。", "The map could not be loaded."], roots: ["全部方法分支", "All method families"],
  linkCount:["方法间联系","Method connections"], resource:["相关资源","Related resources"]
};
let english = false;
try { english = localStorage.getItem("uam-methods-locale") === "en"; } catch {}
const t = key => words[key]?.[english ? 1 : 0] ?? key;
const label = obj => english ? obj.en : obj.zh;
const translated = (obj, stem) => obj[stem + (english ? "En" : "Zh")];
const paperTitle = p => english ? p.title : p.zh;
const author = p => Array.isArray(p.authors) ? p.authors.join(", ") : p.authors;
const prefixes = {family:"f", method:"m", paper:"p", technique:"s", strategy:"g"};
const earlierFamilies = {
  perception:["作业目标感知","Perception for manipulation"], reasoning:["语言任务推理","Language-based task reasoning"],
  demonstration:["模仿学习与生成策略","Imitation and generative policies"], learning:["强化学习与机臂协同","Reinforcement learning and coordination"],
  "aerial-vla":["空中视觉语言动作","Aerial VLA"], evaluation:["训练数据与策略评测","Training data and policy evaluation"]
};
const isNew = obj => !!obj && obj.added===data.updated;
const addedWorks = () => data.papers.filter(isNew);
const updateTag = key => element("span","update-tag",t(key));
const collatePapers = (a,b) => Number(isNew(b))-Number(isNew(a)) || b.year - a.year || a.title.localeCompare(b.title);
let data, families, methods, papers, techniques, strategies, familyMethods, paperMethods, graph;
let current = {kind:"root", id:"", familyId:"", methodId:""};
let page = "map";
let selectedRelation = null;
let filtered = null;
let expandedFallback = false;
const docsUrl = "https://github.com/LianYi233/paper-reading/blob/main/methods/README.md";

function element(tag, cls, value) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (value !== undefined) e.textContent = value;
  return e;
}
function urlFor(kind, id = "", via = "") {
  if (kind === "root") return "#overview";
  if (kind === "index") return "#papers";
  const hash = "#" + prefixes[kind] + "-" + encodeURIComponent(id);
  if (kind === "paper" && via && paperMethods.get(id)?.some(m => m.id === via) && paperMethods.get(id)[0]?.id !== via) {
    return hash + "?via=" + encodeURIComponent(via);
  }
  return hash;
}
function link(href, value, cls) {
  const a = element("a", cls, value);
  a.href = href;
  return a;
}
function itemLink(kind, obj, via, cls) {
  const a=link(urlFor(kind, obj.id, via), kind === "paper" ? paperTitle(obj) : label(obj), cls || "detail-link");
  if(isNew(obj)) a.prepend(updateTag("fresh"));
  return a;
}
function indexes() {
  const index = arr => new Map(arr.map(v => [v.id,v]));
  families = index(data.families);
  methods = index(data.methods);
  papers = index(data.papers);
  techniques = index(data.shared);
  strategies = index(data.strategies);
  familyMethods = new Map(data.families.map(f => [f.id,[]]));
  paperMethods = new Map(data.papers.map(p => [p.id,[]]));
  for (const m of data.methods) {
    familyMethods.get(m.family).push(m);
    for (const id of m.papers) paperMethods.get(id).push(m);
  }
}
function samePair(a,b,x,y) {return (a===x && b===y) || (a===y && b===x);}
function currentMethod(id) {
  if (!id || methods.has(id) || techniques.has(id)) return id;
  const replacement=data.legacyMethods?.[id];
  return replacement?.length===1 ? replacement[0] : id;
}
function relationUrl(rel, base=location.hash || "#overview") {
  const [path,search=""] = base.split("?");
  const params = new URLSearchParams(search);
  if (rel) params.set("edge",[rel.kind==="family"?"F":"M",rel.a,rel.b].join("."));
  else params.delete("edge");
  return (path || "#overview") + (params.size ? "?"+params : "");
}
function relationFromHash() {
  const raw = new URLSearchParams(location.hash.split("?")[1] || "").get("edge");
  if (!raw) return null;
  const [prefix,left,right] = raw.split(".");
  const isFamily = prefix==="F";
  const [a,b]=isFamily ? [left,right] : [left,right].map(currentMethod);
  const catalog = isFamily ? families : methods;
  if ((!isFamily && prefix!=="M") || !catalog.has(a) || !catalog.has(b) || a===b) return null;
  const rows = data.links.filter(row=>isFamily ?
    samePair(methods.get(row.a).family,methods.get(row.b).family,a,b) : samePair(row.a,row.b,a,b));
  return rows.length ? {kind:isFamily?"family":"method",a,b,rows} : null;
}
function selectRelation(rel) {
  $("show-links").checked=true;
  go(relationUrl(rel));
}
function readRoute() {
  const raw = location.hash.slice(1);
  const cut = raw.indexOf("?");
  const path = cut < 0 ? raw : raw.slice(0,cut);
  const params = new URLSearchParams(cut < 0 ? "" : raw.slice(cut+1));
  const root = {kind:"root",id:"",familyId:"",methodId:""};
  if (path === "compare" || path === "roles") return {page:path,state:root};
  if (path === "techniques") return {page:"techniques",state:root};
  if (path === "updates") return {page:"updates",state:root};
  if (path === "papers") return {page:"index", state:root};
  if (!path || path === "overview" || path === "content") return {page:"map",state:root};
  const prefix = path.slice(0,2);
  let id = "";
  try { id = decodeURIComponent(path.slice(2)); } catch { return {page:"missing", state:root}; }
  if(prefix==="m-" && ["joint-il","rl"].includes(id))
    return {page:"map",state:{kind:"strategy",id:"joint-policy",familyId:"coordination",methodId:"",training:id==="rl"?"rl":"il"}};
  if(prefix==="m-")id=currentMethod(id);
  if (prefix === "f-" && families.has(id)) return {page:"map",state:{kind:"family",id,familyId:id,methodId:""}};
  if (prefix === "m-" && methods.has(id)) return {page:"map",state:{kind:"method",id,familyId:methods.get(id).family,methodId:id}};
  if ((prefix==="s-" || prefix==="m-") && techniques.has(id)) return {page:"map",state:{...root,kind:"technique",id}};
  const previous = prefix==="f-" ? data.legacyFamilies?.[id] : prefix==="m-" ? data.legacyMethods?.[id] : null;
  if (Array.isArray(previous) && previous.length) return {page:"map",state:{...root,kind:"collection",id,previous,oldFamily:prefix==="f-"}};
  if (prefix === "g-" && strategies.has(id)) return {page:"map",state:{kind:"strategy",id,familyId:strategies.get(id).family,methodId:""}};
  if (prefix === "p-" && papers.has(id)) {
    const parents = paperMethods.get(id);
    const m = parents.find(p => p.id === currentMethod(params.get("via"))) || parents[0];
    return {page:"map",state:{kind:"paper",id,familyId:m?.family || "",methodId:m?.id || ""}};
  }
  return {page:"missing",state:root};
}
function fullscreenTarget() {return $("workspace") || $("content");}
function isFull() {return !!(document.fullscreenElement || document.webkitFullscreenElement || expandedFallback);}
function translateShell() {
  const stringIds = {
    "site-title":"title",other:"other",markdown:"docs","vector-map":"vector","filter-title":"filters","search-label":"search",clear:"clear",
    "setting-label":"settings","links-label":"cross",overview:"map",compare:"compare",roles:"roles",papers:"index",
    "shared-index":"shared","reset-layout":"reset","key-updates":"keyUpdates","key-hierarchy":"hierarchy","key-combined":"combined","key-comparison":"comparison",
    "graph-title":"graphHeading","graph-description":"help","inspector-label":"detail","jump-details":"jump",
    "back-to-map":"back",fit:"fit",skip:"skip"
  };
  for (const [id,key] of Object.entries(stringIds)) if ($(id)) $(id).textContent = t(key);
  $("vector-map").href = english ? "overview-en.svg" : "overview.svg";
  $("site-subtitle").textContent = words.title[english ? 0 : 1];
  $("site-subtitle").lang = english ? "zh-CN" : "en";
  $("language").textContent = english ? "中文" : "English";
  $("language").lang = english ? "zh-CN" : "en";
  $("search").placeholder = t("placeholder");
  for (const option of $("setting").options) option.textContent = t(option.value || "all");
  for (const [id,key] of [["zoom-out","out"],["zoom-in","zoom"],["fit","fit"],["fullscreen",isFull()?"exit":"full"]]) {
    $(id).title = t(key);
    $(id).setAttribute("aria-label", t(key));
  }
  $("fullscreen").setAttribute("aria-pressed",String(isFull()));
  $("relation-legend").setAttribute("aria-label",t("legend"));
  $("resources").setAttribute("aria-label",t("resource"));
  $("views").setAttribute("aria-label",t("map"));
  $("graph-tools").setAttribute("aria-label",t("map"));
  document.documentElement.lang = english ? "en" : "zh-CN";
  if(data){
    const count=addedWorks().length;
    $("updates").hidden=!count;
    $("updates").textContent=t("updates")+" · "+count;
    $("key-updates").parentElement.hidden=!count;
  }
  if (data) $("foot-date").textContent = t("updated") + " · " + [data.updated,data.taxonomyUpdated].filter(Boolean).sort().pop();
}
function getMatches() {
  const normalize = s => String(s).normalize("NFKC").toLocaleLowerCase();
  const tokens = normalize($("search").value).trim().split(/\s+/).filter(Boolean);
  const setting = $("setting").value;
  if (!tokens.length && !setting && page!=="updates") return null;
  const matches = values => {
    const s = normalize(values.join(" "));
    return tokens.every(v => s.includes(v));
  };
  const settingPapers = data.papers.filter(p => (page!=="updates" || isNew(p)) && (!setting || p.setting === setting));
  const allowed = new Set(settingPapers.map(p => p.id));
  const exactFamilies = data.families.filter(f => tokens.length && matches([f.id,f.en,f.zh]));
  const selectedMethods = data.methods.filter(m => {
    const f = families.get(m.family);
    return m.papers.some(id => allowed.has(id)) && matches([m.id,m.zh,m.en,m.outputZh,m.outputEn,...data.shared.filter(s=>s.methods.includes(m.id)).flatMap(s=>[s.zh,s.en]),...data.strategies.filter(s=>s.methods.includes(m.id)).flatMap(s=>[s.zh,s.en]),m.howZh,m.howEn,m.readZh,m.readEn,f.en,f.zh]);
  });
  const selectedPapers = settingPapers.filter(p => matches([
    p.id,p.year,p.title,p.zh,p.authors,p.venue,p.type,p.setting,p.methodZh,p.methodEn,p.evidenceZh,p.evidenceEn,
    p.baseZh,p.baseEn,p.trainZh,p.trainEn,p.training,p.policyZh,p.policyEn,p.interfaceZh,p.interfaceEn,
    ...(p.transfer?words.ground:words.air),...data.roles.rows.filter(r=>r.id===p.id).flatMap(r=>[
      r.name,r.zh,r.en,...caseAxes.roles.flatMap(k=>r[k].flatMap(v=>[data.roles[k][v].en,data.roles[k][v].zh]))
    ]),
    ...paperMethods.get(p.id).flatMap(m => [m.en,m.zh,families.get(m.family).en,families.get(m.family).zh])
  ]));
  const selectedTopics = tokens.length && page!=="updates" ? data.shared.filter(s =>
    s.papers.some(id=>allowed.has(id)) && matches([s.id,s.zh,s.en,s.descZh,s.descEn,
      ...(s.external||[]).flatMap(r=>[r.title,r.zh,r.en])])) : [];
  const ids = new Set([...selectedMethods,...selectedPapers].map(row => row.id));
  for (const p of selectedPapers) for (const m of paperMethods.get(p.id)) {ids.add(m.id);ids.add(m.family);}
  for (const m of selectedMethods) ids.add(m.family);
  for (const topic of selectedTopics) for (const id of topic.methods) ids.add(id);
  const selectedFamilies = exactFamilies.filter(f => familyMethods.get(f.id).some(m => m.papers.some(id => allowed.has(id))));
  for (const f of selectedFamilies) ids.add(f.id);
  return {families:selectedFamilies, methods:selectedMethods, papers:selectedPapers, topics:selectedTopics, ids};
}
function sidebar() {
  const results = $("search-results");
  results.replaceChildren();
  const cleanUpdate=page==="updates" && !$("search").value.trim() && !$("setting").value;
  results.hidden = !filtered || cleanUpdate;
  $("clear").disabled = results.hidden;
  $("clear").hidden = results.hidden;
  if (results.hidden) return;
  results.append(element("h3","",t("match")));
  if (!filtered.families.length && !filtered.methods.length && !filtered.papers.length && !filtered.topics.length) {
    results.append(element("p","muted",t("none")));
    return;
  }
  for (const [kind,key,items] of [["family","families",filtered.families],["technique","shared",filtered.topics],["method","methods",filtered.methods],["paper","publications",filtered.papers]]) {
    if (!items.length) continue;
    results.append(element("h4","",t(key)+" · "+items.length));
    for (const obj of items) results.append(itemLink(kind,obj,current.methodId,"sidebar-result"));
  }
}
function detailHeader(parent, key, name, subtitle) {
  const type = element("p","detail-kicker",t(key));
  const heading = element("h2","detail-title",name);
  parent.append(type,heading);
  if (subtitle && subtitle !== name) {
    const second = element("p","detail-subtitle",subtitle);
    second.lang = english ? "zh-CN" : "en";
    parent.append(second);
  }
}
function addSection(parent, title, content) {
  const section = element("section","detail-section");
  section.append(element("h3","",title), typeof content === "string" ? element("p","",content) : content);
  parent.append(section);
}
function listing(items, make) {
  const ul = element("ul","detail-list");
  for (const item of items) {
    const li = element("li");
    li.append(...make(item)); ul.append(li);
  }
  return ul;
}
function pMeta(p) {
  return element("small","meta",[p.transfer && t("ground"),p.year,p.venue,t(p.setting)].filter(Boolean).join(" · "));
}
function allPapers(items,via) {
  return listing([...items].sort(collatePapers),p => {
    const row=[itemLink("paper",p,typeof via==="function" ? via(p) : via),pMeta(p)];
    if(via==="vla-base" && p.baseZh) row.push(element("p","muted",translated(p,"base")));
    if(p.policyZh) row.push(element("small","meta policy-info",label(data.comparison.training[p.training])+" · "+translated(p,"policy")),
      element("small","meta",t("actions")+" · "+translated(p,"interface")));
    return row;
  });
}
function otherLabel(row) {return english ? row.zh : row.en;}
function breadcrumbs() {
  const nav = element("nav","breadcrumbs");
  nav.setAttribute("aria-label",t("path"));
  nav.append(link("#overview",t("overview")));
  const levels = [];
  if (current.familyId) levels.push(itemLink("family",families.get(current.familyId)));
  const group = current.kind==="strategy" ? strategies.get(current.id) : data.strategies.find(s=>s.methods.includes(current.methodId));
  if(group) levels.push(itemLink("strategy",group));
  if (current.methodId) levels.push(itemLink("method",methods.get(current.methodId)));
  for (const a of levels) {
    const divider = element("span","", "›");
    divider.setAttribute("aria-hidden","true");
    nav.append(divider,a);
  }
  return nav;
}
function readingLinks() {
  return listing([itemLink("strategy",strategies.get("joint-policy")),
    itemLink("technique",techniques.get("recovery-evidence")),link("#roles",t("toRoles"),"detail-link"),
    link("#compare",t("toCompare"),"detail-link"),itemLink("technique",techniques.get("agent-vla"))],a=>[a]);
}
function overviewCard(parent) {
  detailHeader(parent,"overview",t("mapTitle"),words.mapTitle[english?0:1]);
  parent.append(element("p","",t("summary")));
  const numbers = element("dl","atlas-counts");
  for (const [key,n] of [["families",families.size],["methods",methods.size],["publications",papers.size],["linkCount",data.links.length]]) {
    const group=element("div"); group.append(element("dt","",t(key)),element("dd","",n)); numbers.append(group);
  }
  parent.append(numbers,element("small","muted",t("groundNote")));
  if(addedWorks().length)parent.append(link("#updates",data.updated+"  ·  "+t("updates")+" "+addedWorks().length+"  →","update-note"));
  addSection(parent,t("comparisons"),readingLinks());
  const directory = listing(data.families, f => [itemLink("family", f)]);
  directory.id = "family-list";
  addSection(parent,t("families"),directory);
  addSection(parent,t("popular"),link("#papers",t("index")+" →","detail-link"));
}
function coordinationScience(parent) {
  const q=data.coordinationQuestion;
  addSection(parent,t("scientific"),translated(q,"question"));
  addSection(parent,t("rationale"),translated(q,"reason"));
  addSection(parent,t("classify"),translated(q,"classification"));
  addSection(parent,t("visualQuestion"),translated(q,"visual"));
  addSection(parent,t("skillQuestion"),translated(q,"skill"));
  addSection(parent,t("candidate"),translated(q,"hypothesis"));
  addSection(parent,t("evidencePapers"),allPapers(q.papers.map(id=>papers.get(id)),null));
}
function familyCard(parent,f) {
  detailHeader(parent,"family",label(f),otherLabel(f));
  parent.append(element("p","",translated(f,"desc")));
  const children=familyMethods.get(f.id),groups=data.strategies.filter(s=>s.family===f.id);
  if(groups.length) {
    addSection(parent,t("strategyClasses"),listing(groups,s=>[itemLink("strategy",s),element("p","muted",translated(s,"output"))]));
    coordinationScience(parent);
  } else {
    addSection(parent,t("methods")+" · "+children.length,listing(children,m=>[itemLink("method",m),element("small","meta",m.papers.length+" "+t("publications"))]));
  }
  const intra=data.links.filter(row=>methods.get(row.a).family===f.id && methods.get(row.b).family===f.id);
  if (intra.length) addSection(parent,t("within")+" · "+intra.length,listing(intra,row=>[relationAnchor(row),element("small","meta",t(row.kind))]));
}
function jointPapers(parent,s) {
  const items=s.focal.map(id=>papers.get(id));
  const result=element("div","interface-list");
  result.id="joint-studies";
  result.setAttribute("aria-live","polite");
  const block=element("div");
  block.append(element("p","muted",t("directNote")));
  function filter(id,caption,keys,field) {
    const select=element("select","interface-select");
    select.id=id;select.setAttribute("aria-controls",result.id);
    const title=element("label","",t(caption));title.htmlFor=id;
    for(const key of keys) {
      const count=items.filter(p=>key===keys[0]||p[field]===key).length;
      const name=key==="all"?t("anyValue"):field==="training"?label(data.comparison.training[key]):t(key);
      select.add(new Option(name+" · "+count,key));
    }
    block.append(title,select);
    return select;
  }
  const training=filter("training-filter","axistraining",["all","il","rl"],"training");
  const output=filter("interface-filter","chooseOutput",["allOutput","arm","gripper"],"actuation");
  const params=new URLSearchParams(location.hash.split("?")[1]);
  const initial=current.training||params.get("training");
  if(["il","rl"].includes(initial)) training.value=initial;
  if(["arm","gripper"].includes(params.get("output"))) output.value=params.get("output");
  const render=()=>{
    const selected=items.filter(p=>(training.value==="all"||p.training===training.value) &&
      (output.value==="allOutput"||p.actuation===output.value));
    result.replaceChildren(element("small","meta",t("publications")+" · "+selected.length+" / "+items.length),
      selected.length?allPapers(selected,p=>s.methods.find(k=>methods.get(k).papers.includes(p.id))):element("p","",t("none")));
  };
  const update=()=>{
    delete current.training;
    if(training.value==="all")params.delete("training");else params.set("training",training.value);
    if(output.value==="allOutput")params.delete("output");else params.set("output",output.value);
    history.replaceState(null,"","#g-joint-policy"+(params.size?"?"+params:""));
    render();
  };
  training.onchange=output.onchange=update;
  render();
  block.append(result);
  addSection(parent,t("directSubset")+" · "+items.length,block);
}
function strategyCard(parent,s) {
  detailHeader(parent,"strategy",label(s),otherLabel(s));
  parent.append(element("p","",translated(s,"desc")));
  if(s.id==="task-coordination") parent.append(link("#roles",t("toRoles"),"compare-link"));
  if(s.id!=="joint-policy") {
    addSection(parent,t("inputs"),translated(s,"input"));
    addSection(parent,t("outputs"),translated(s,"output"));
  }
  addSection(parent,s.id==="joint-policy"?t("architectureTitle"):t("methods"),listing(s.methods.map(id=>methods.get(id)),m=>{
    const row=[itemLink("method",m)];
    if(s.id==="joint-policy") {
      const ground=m.papers.filter(pid=>papers.get(pid).transfer).length;
      const scope=[m.papers.length>ground && t("air")+" "+(m.papers.length-ground),ground>0 && t("ground")+" "+ground].filter(Boolean);
      row.push(element("small","meta",scope.join(" · ")+" · "+translated(m,"output")));
    }
    return row;
  }));
  if(s.id==="joint-policy") parent.append(link("#compare",t("toCompare"),"compare-link"));
  if(s.relatedTopics) addSection(parent,t("comparisons"),listing(s.relatedTopics,id=>[itemLink("technique",techniques.get(id))]));
  if(s.guideZh) {
    const note=element("details","training-guide");
    note.append(element("summary","",t("guide")),element("p","",translated(s,"guide")));
    parent.append(note);
  }
  if(s.id==="joint-policy") {
    const note=element("details","training-guide");
    note.append(element("summary","",t("inputs")+" · "+t("outputs")),
      element("p","",translated(s,"input")),element("p","",translated(s,"output")));
    parent.append(note);
    jointPapers(parent,s);
  }
  else addSection(parent,t("sources"),allPapers(s.papers.map(id=>papers.get(id)),null));
  addSection(parent,t("frontier"),translated(s,"gap"));
}
function relationAnchor(row, caption, base) {
  const pairName=caption || [label(methods.get(row.a)),label(methods.get(row.b))].join(" ↔ ");
  const result=link(relationUrl({kind:"method",a:row.a,b:row.b},base),pairName,"detail-link relation-ref");
  if(isNew(row))result.prepend(updateTag("freshLink"));
  return result;
}
function relationCard(parent,rel) {
  const isFamily=rel.kind==="family";
  const catalog=isFamily?families:methods;
  const title=[label(catalog.get(rel.a)),label(catalog.get(rel.b))].join(" ↔ ");
  detailHeader(parent,isFamily?"familyLinks":"relation",title,"");
  if (isFamily) {
    addSection(parent,t("related")+" · "+rel.rows.length,listing(rel.rows,row=>[
      relationAnchor(row,undefined,urlFor("method",row.a)),
      element("small","meta",t(row.kind)),
      element("p","muted",label(row))
    ]));
  } else {
    const row=rel.rows[0];
    if(isNew(row))parent.append(updateTag("freshLink"));
    parent.append(element("strong","relation-type "+row.kind,t(row.kind)),element("p","",label(row)));
    addSection(parent,t("evidencePapers"),allPapers(row.refs.map(id=>papers.get(id)),current.methodId));
    addSection(parent,t("linked"),listing([catalog.get(rel.a),catalog.get(rel.b)],m=>[itemLink("method",m),element("small","meta",label(families.get(m.family)))]));
  }
  parent.append(link(relationUrl(null),t("returnNode"),"detail-link"));
}
function methodCard(parent,m) {
  detailHeader(parent,"method",label(m),otherLabel(m));
  if(isNew(m))parent.append(updateTag("freshMethod"));
  const example=m.papers.find(pid=>data.roles.rows.some(r=>r.id===pid));
  if(example) parent.append(link("#roles?case="+example,t("toRoles"),"compare-link"));
  const strategy=data.strategies.find(s=>s.methods.includes(m.id));
  if(strategy) addSection(parent,t("strategy"),itemLink("strategy",strategy));
  addSection(parent,t("output"),translated(m,"output"));
  addSection(parent,t("how"),translated(m,"how"));
  addSection(parent,t("read"),translated(m,"read"));
  if(m.id==="vla-base")parent.append(link("#compare?architecture=base",t("toCompare"),"compare-link"));
  const sources=m.papers.map(id=>papers.get(id));
  addSection(parent,t("sources")+" · "+sources.length,allPapers(sources,m.id));
  const tags=data.shared.filter(x=>x.methods.includes(m.id));
  if(tags.length) addSection(parent,t("shared"),listing(tags,x=>[itemLink("technique",x)]));
  const related = data.links.filter(row=>row.a===m.id || row.b===m.id);
  if (related.length) addSection(parent,t("related"),listing(related,row=>{
    const next = methods.get(row.a===m.id ? row.b : row.a);
    return [itemLink("method",next),element("p","muted",label(row)),relationAnchor(row,t("evidencePapers")+" · "+row.refs.length)];
  }));
}
function paperCard(parent,p) {
  detailHeader(parent,"paper",paperTitle(p),english?p.zh:p.title);
  if(isNew(p)) parent.append(link("#updates",t("freshPaper")+" · "+p.added,"update-note"));
  parent.append(pMeta(p),element("p","muted",author(p)+" · "+t(p.type)));
  const source = link(p.url,t("original"),"source-link");source.target="_blank";source.rel="noopener noreferrer";
  parent.append(source);
  if(p.evidenceUrl) {
    const evidence=link(p.evidenceUrl,t("fullEvidence"),"full-evidence");
    evidence.target="_blank"; evidence.rel="noopener noreferrer";
    parent.append(evidence);
  }
  if(data.roles.rows.some(row=>row.id===p.id))
    parent.append(link("#roles?case="+p.id,t("toRoles"),"compare-link"));
  if(data.comparison.rows.some(row=>row.paper===p.id))
    parent.append(link("#compare?case="+p.id,t("toCompare"),"compare-link"));
  if(p.policyZh) {
    addSection(parent,t("training"),translated(p,"policy"));
    addSection(parent,t("actions"),translated(p,"interface"));
  }
  if(p.baseZh) addSection(parent,t("companion"),translated(p,"base"));
  if(p.trainZh) addSection(parent,t("training"),translated(p,"train"));
  addSection(parent,t("approach"),translated(p,"method"));
  addSection(parent,t("evidence"),translated(p,"evidence"));
  showReadings(parent,p);
  const shared=data.shared.filter(row=>row.papers.includes(p.id));
  if(shared.length) addSection(parent,t("shared"),listing(shared,row=>[itemLink("technique",row)]));
  addSection(parent,t("routes"),listing(paperMethods.get(p.id),m=>[itemLink("method",m),element("small","meta",label(families.get(m.family)))]));
}
function groupedMethodLinks(parent, ids) {
  for(const f of families.values()) {
    const selected=familyMethods.get(f.id).filter(m=>ids.includes(m.id));
    if(selected.length) addSection(parent,label(f),listing(selected,m=>[itemLink("method",m)]));
  }
}
function techniqueCard(parent, row) {
  detailHeader(parent,"sharedEntry",label(row),otherLabel(row));
  parent.append(element("p","",translated(row,"desc")));
  if(["language-feedback","agent-vla","recovery-evidence"].includes(row.id)) parent.append(link("#roles",t("toRoles"),"compare-link"));
  if(row.external) parent.append(link("#compare?case="+row.external[0].id,t("toCompare"),"compare-link"));
  if(row.external) addSection(parent,t("extended"),listing(row.external,r=>{
    const a=link(r.url,r.title+" ↗","detail-link");
    a.target="_blank";a.rel="noopener noreferrer";
    return [a,element("p","muted",label(r))];
  }));
  if(row.groups) {
    for(const group of row.groups) {
      addSection(parent,label(group)+" · "+group.papers.length,listing(group.papers,id=>{
        const p=papers.get(id), role=data.roles.rows.find(r=>r.id===id);
        return [link(urlFor("paper",id),role.name,"detail-link"),pMeta(p),element("p","muted",label(role))];
      }));
    }
  }
  groupedMethodLinks(parent,row.methods);
  if(!row.groups) addSection(parent,t("sources"),allPapers(row.papers.map(id=>papers.get(id)),null));
}
function drawInspector(resetScroll) {
  const panel=$("detail-content");
  const fragment=document.createDocumentFragment();
  if (selectedRelation) {
    relationCard(fragment,selectedRelation);
  } else if(page==="updates") {
    detailHeader(fragment,"updates",data.updated,t("updateIntro"));
    const subset=filtered.papers;
    const refs=new Set(subset.map(p=>p.id));
    const unfiltered=!$("search").value.trim() && !$("setting").value;
    const freshMethods=data.methods.filter(m=>isNew(m)&&(unfiltered||m.papers.some(id=>refs.has(id))));
    const links=data.links.filter(row=>isNew(row)&&(unfiltered||row.refs.some(id=>refs.has(id))));
    addSection(fragment,t("publications")+" · "+subset.length,subset.length ? listing(subset,p=>[itemLink("paper",p),pMeta(p)]) : t("none"));
    if(unfiltered) {
      for(const [field,key] of [["jointSince","jointAdded"],["revised","revision"]]){
        const rows=data.papers.filter(p=>p[field]===data.updated);
        if(rows.length)addSection(fragment,t(key),listing(rows,p=>[itemLink("paper",p),pMeta(p)]));
      }
      addSection(fragment,t("comparisons"),readingLinks());
    }
    if(freshMethods.length)addSection(fragment,t("freshMethod")+" · "+freshMethods.length,listing(freshMethods,m=>[itemLink("method",m)]));
    if(links.length)addSection(fragment,t("freshLink")+" · "+links.length,listing(links,r=>[relationAnchor(r)]));
    fragment.append(link("../?new=1",t("updateOther"),"update-note"));
  } else if(page==="techniques") {
    detailHeader(fragment,"index",t("shared"),"");
    fragment.append(element("p","",t("sharedIntro")),listing(data.shared,row=>[itemLink("technique",row)]));
  } else if(current.kind==="technique") {
    techniqueCard(fragment,techniques.get(current.id));
  } else if(current.kind==="collection") {
    const names=current.oldFamily && earlierFamilies[current.id];
    detailHeader(fragment,"oldIndex",names ? names[english?1:0] : t("related"),"");
    groupedMethodLinks(fragment,current.previous);
  } else if (page==="index") {
    detailHeader(fragment,"index",t("index"),"");
    const subset=filtered?.papers || data.papers;
    addSection(fragment,t("publications")+" · "+subset.length,subset.length ? allPapers(subset,null) : t("none"));
  } else if (page==="missing") {
    fragment.append(element("p","",t("missing")),link("#overview",t("map")));
  } else {
    if (current.kind!=="root") fragment.append(breadcrumbs());
    if (current.kind==="paper") paperCard(fragment,papers.get(current.id));
    else if (current.kind==="method") methodCard(fragment,methods.get(current.id));
    else if (current.kind==="family") familyCard(fragment,families.get(current.id));
    else if (current.kind==="strategy") strategyCard(fragment,strategies.get(current.id));
    else overviewCard(fragment);
  }
  panel.replaceChildren(fragment);
  if (resetScroll) {panel.scrollTop=0; $("inspector").scrollTop=0;}
  const h=panel.querySelector(".detail-title");
  document.title=(h && current.kind!=="root" ? h.textContent+" · " : "")+t("title");
}
const caseAxes = {
  compare:["training","action","architecture"],
  roles:["language","recovery","executor"]
};
const tabular = () => page==="compare" || page==="roles";
function caseLabel(row) {
  return page==="roles" ? row.platform : isJointCase(row)?"jointCase":row.ref?"externalCase":"otherCase";
}
function rowCaption(row) {
  if(page!=="roles") return t(caseLabel(row));
  const p=papers.get(row.id);
  return t(row.platform)+" · "+t(row.setting || p?.setting || "externalCase");
}
function isJointCase(row) {
  return row.paper===row.id && strategies.get("joint-policy").focal.includes(row.id);
}
function caseValues(row,key) {
  const source=page==="roles"?data.roles:data.comparison;
  return [row[key]].flat().map(value=>label(source[key][value]));
}
function showReadings(parent,paper) {
  if (!paper.readings) return;
  addSection(parent,t("readings"),listing(paper.readings,r=>{
    const a=link(r.url,label(r)+" ↗","detail-link");
    a.target="_blank";a.rel="noopener noreferrer";
    return [a];
  }));
}
function caseDetails(row) {
  const parent=$("detail-content");
  parent.replaceChildren();
  $("inspector").scrollTop=0;
  if(!row) {
    parent.append(element("p","",t("none")),link("#"+page,t("clear"),"detail-link"));
    return;
  }
  const id=page==="roles"?row.id:(row.paper||row.ref);
  const p=papers.get(id);
  const ref=!p && data.shared.flatMap(s=>s.external||[]).find(s=>s.id===id);
  detailHeader(parent,caseLabel(row),row.name);
  if(page==="roles" && p) parent.append(pMeta(p));
  parent.append(element("p","",label(row)));
  const meta=element("div");
  for(const key of caseAxes[page]) for(const name of caseValues(row,key)) meta.append(element("span","badge",name));
  parent.append(meta);
  const source=link((p||ref).url,t("original"),"source-link");
  source.target="_blank";source.rel="noopener noreferrer";
  parent.append(source);
  const alternative=page==="roles" ? data.comparison.rows.find(r=>r.id===id) : data.roles.rows.find(r=>r.id===id);
  const otherView=()=>{if(alternative) parent.append(page==="roles" ? link("#compare?case="+id,t("toCompare"),"detail-link") : link("#roles?case="+id,t("toRoles"),"detail-link"));};
  if(ref) {
    if(row.evidenceUrl) {
      const a=link(row.evidenceUrl,t("fullEvidence"),"detail-link");
      a.target="_blank";a.rel="noopener noreferrer";parent.append(a);
    }
    otherView();
    addSection(parent,t("extended"),label(ref));
    const topic=data.shared.find(s=>s.external?.includes(ref));
    parent.append(itemLink("technique",topic));
    return;
  }
  if(row.evidenceUrl || p.evidenceUrl) {
    const full=link(row.evidenceUrl || p.evidenceUrl,t("fullEvidence"),"full-evidence");
    full.target="_blank";full.rel="noopener noreferrer";parent.append(full);
  }
  otherView();
  parent.append(link(urlFor("paper",p.id),t("inMap")+" →","detail-link"));
  if(isJointCase(row)) {
    addSection(parent,t("training"),translated(p,"policy"));
    addSection(parent,t("actions"),translated(p,"interface"));
  }
  if(p.baseZh && (page==="roles" || row.architecture?.includes("base"))) addSection(parent,t("companion"),translated(p,"base"));
  if(p.trainZh) addSection(parent,t("training"),translated(p,"train"));
  addSection(parent,t("approach"),translated(p,"method"));
  addSection(parent,t("evidence"),translated(p,"evidence"));
  showReadings(parent,p);
}
function drawComparison() {
  const roles=page==="roles", axes=caseAxes[page];
  const panel=$("compare-panel"), c=roles?data.roles:data.comparison;
  const base="#"+page;
  const scopeKey=roles?"air":"joint";
  const inScope=roles ? r=>r.platform==="air" : isJointCase;
  panel.dataset.view=page;
  const params=new URLSearchParams(location.hash.split("?")[1]);
  const limited=params.get("scope")===scopeKey;
  const title=element("h2","",t(roles?"rolesTitle":"compareTitle"));title.id="compare-title";
  const header=element("header","compare-head");
  header.append(title,element("p","",label(c.guide)));
  const guide=element("details","training-guide");
  guide.append(element("summary","",t(roles?"roleGuide":"guide")),element("p","",roles?label(c.boundary):translated(strategies.get("joint-policy"),"guide")));
  header.append(guide);
  const fields=element("div","compare-filters");
  function change(key,value,id) {
    if(value) params.set(key,value);else params.delete(key);
    params.delete("case");
    history.replaceState(null,"",params.size?base+"?"+params:base);
    drawComparison();
    $(id).focus({preventScroll:true});
  }
  const selects={};
  for(const key of axes) {
    const wrap=element("label","",t("axis"+key));
    const select=element("select");select.id="axis-"+key;
    select.add(new Option(t("anyValue"),""));
    for(const [id,value] of Object.entries(c[key])) select.add(new Option(label(value),id));
    if (Object.hasOwn(c[key],params.get(key))) select.value=params.get(key);
    select.onchange=()=>change(key,select.value,select.id);
    selects[key]=select;
    wrap.append(select);fields.append(wrap);
  }
  const check=element("input");check.type="checkbox";check.id=scopeKey+"-only";check.checked=limited;
  check.onchange=()=>change("scope",check.checked?scopeKey:"",check.id);
  const scope=element("label","toggle-row");
  scope.append(check,element("span","",t(roles?"airOnly":"jointOnly")+" · "+c.rows.filter(inScope).length));
  const filteredRows=c.rows.filter(r=>(!limited||inScope(r)) && axes.every(k=>!selects[k].value || [r[k]].flat().includes(selects[k].value)));
  const selected=filteredRows.find(r=>r.id===params.get("case"))||filteredRows[0];
  const status=element("div","compare-status");
  const count=element("span","",t(roles?"publications":"caseCount")+" "+filteredRows.length+" / "+c.rows.length);
  count.setAttribute("role","status");
  status.append(scope,count,link("#"+page,t("clear")));
  header.append(fields,status);
  panel.replaceChildren(header);
  const table=element("table","cases");
  const head=table.createTHead().insertRow();
  for(const name of [t(roles?"roleTitle":"caseTitle"),...axes.map(k=>t("axis"+k))]) {
    const th=element("th","",name);th.scope="col";head.append(th);
  }
  const body=table.createTBody();
  for(const row of filteredRows) {
    const tr=body.insertRow(), th=element("th");th.scope="row";
    const pick=element("button","case-button",row.name);pick.type="button";
    pick.dataset.case=row.id;
    pick.setAttribute("aria-pressed",String(row===selected));
    th.append(pick,element("small","",rowCaption(row)));
    tr.append(th);
    for(const key of axes) {
      const td=tr.insertCell();td.dataset.label=t("axis"+key);
      for(const name of caseValues(row,key)) td.append(element("span","case-"+key,name));
    }
    tr.onclick=()=>{
      table.querySelector('button[aria-pressed="true"]')?.setAttribute("aria-pressed","false");
      pick.setAttribute("aria-pressed","true");
      params.set("case",row.id);
      history.replaceState(null,"",base+"?"+params);
      caseDetails(row);mobileDetails();
    };
  }
  panel.append(filteredRows.length?table:element("p","no-cases",t("none")));
  caseDetails(selected);
  document.title=t(page)+" · "+t("title");
}
function draw(resetScroll = false) {
  if (!data) return;
  const route=readRoute();
  current=route.state;page=route.page;
  const comparing=tabular();
  $("compare-panel").hidden=!comparing;
  $("sidebar").hidden=$("map-panel").hidden=$("vector-map").hidden=comparing;
  for(const id of Object.keys(caseAxes)) $(id).setAttribute("aria-pressed",String(page===id));
  $("inspector-label").textContent=t(comparing?"caseDetailsTitle":"detail");
  $("back-to-map").textContent=t(comparing?"backCompare":"back");
  $("skip").textContent=t(comparing?page:"skip");
  if(comparing) {
    for(const id of ["overview","papers","shared-index","updates"]) $(id).setAttribute("aria-pressed","false");
    drawComparison();
    return;
  }
  selectedRelation=relationFromHash();
  if (selectedRelation) $("show-links").checked=true;
  $("relation-legend").hidden=!$("show-links").checked;
  filtered=getMatches();
  sidebar(); drawInspector(resetScroll);
  const ids=current.kind==="technique" ? techniques.get(current.id).methods : current.kind==="strategy" ? strategies.get(current.id).methods : current.previous;
  let matches=filtered?.ids || null;
  if(ids && !selectedRelation) {
    const scoped=ids.filter(id=>!matches || matches.has(id));
    matches=new Set(scoped.flatMap(id=>[id,methods.get(id).family]));
  }
  graph.render(data,{...current,english,updates:page==="updates",showLinks:$("show-links").checked,selectedRelation,matches});
  $("updates").setAttribute("aria-pressed",String(page==="updates"));
  $("overview").setAttribute("aria-pressed",String(page!=="updates" && page!=="index" && page!=="techniques" && current.kind!=="technique"));
  $("shared-index").setAttribute("aria-pressed",String(page==="techniques" || current.kind==="technique"));
  $("papers").setAttribute("aria-pressed",String(page==="index"));
  const family = families.get(current.familyId);
  const method = methods.get(current.methodId);
  const trail=[t("overview"),family && label(family),method && label(method)].filter(Boolean);
  $("graph-foot").textContent = filtered ? t("matched")+" · "+t("methods")+" "+filtered.methods.length+" · "+t("publications")+" "+filtered.papers.length+(filtered.topics.length?" · "+t("shared")+" "+filtered.topics.length:"")
    : (trail.length>1 ? trail.join(" › ") : data.families.length+" "+t("families")+" · "+data.methods.length+" "+t("methods")+" · "+data.papers.length+" "+t("publications"));
}
function scrollToPanel(id) {
  const target=$(id);
  target.focus({preventScroll:true});
  target.scrollIntoView({block:"start",behavior:"auto"});
}
function mobileDetails() {
  if (window.matchMedia("(max-width: 734px)").matches) scrollToPanel("inspector");
}
function go(href,userSelected=true) {
  const active = document.activeElement;
  const fromDetails = $("detail-content").contains(active);
  const fromList = $("search-results").contains(active);
  if (href!==location.hash) history.pushState(null,"",href);
  draw(true);
  if(tabular()) {
    if(fromDetails) scrollToPanel("compare-panel");
    return;
  }
  if (fromDetails) $("inspector").focus({preventScroll:true});
  else if (fromList) {
    const replacement = [...document.querySelectorAll("#search-results a")].find(a => a.hash === href);
    replacement?.focus({preventScroll:true});
  }
  if (userSelected && (page!=="map" || current.kind!=="root")) mobileDetails();
}
function setFull(active) {
  expandedFallback = active;
  fullscreenTarget().classList.toggle("is-expanded",active);
  document.body.classList.toggle("has-expanded-map",active);
}
async function fullscreen() {
  const target=fullscreenTarget();
  if (expandedFallback) setFull(false);
  else if (document.fullscreenElement || document.webkitFullscreenElement) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) await Promise.resolve(exit.call(document)).catch(()=>{});
  } else {
    const request=target.requestFullscreen || target.webkitRequestFullscreen;
    if (request) {try {await Promise.resolve(request.call(target));} catch {setFull(true);}}
    else setFull(true);
  }
  onFull();
}
function onFull() {
  translateShell();
  window.requestAnimationFrame(()=>graph?.refresh?.());
}
document.addEventListener("click",e=>{
  const a=e.target.closest?.('a[href^="#"]');
  if (!data || !a || e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  if (!/^#(?:[fmpsg]-|(?:compare|roles)(?:\?|$)|overview(?:\?|$)|updates(?:\?|$)|papers(?:\?|$)|techniques(?:\?|$))/.test(a.hash)) return;
  if (a.hash.includes("edge=")) $("show-links").checked=true;
  e.preventDefault();go(a.hash,a.hash!=="#overview");
});
for (const id of ["zoom-in","zoom-out","fit","reset-layout","fullscreen","overview","compare","roles","papers","updates","shared-index","jump-details","back-to-map","skip"]) {
  $(id).addEventListener("click",e=>{
    e.preventDefault();
    if (id==="jump-details") return scrollToPanel("inspector");
    if (id==="back-to-map" || id==="skip") return scrollToPanel(tabular()?"compare-panel":"map-panel");
    if (!graph) return;
    if (id==="zoom-in" || id==="zoom-out") graph.zoom(id==="zoom-in"?1.25:0.8);
    else if (id==="fit") graph.fit();
    else if (id==="reset-layout") graph.resetLayout();
    else if (id==="compare" || id==="roles") go("#"+id);
    else if (id==="updates") go("#updates");
    else if (id==="shared-index") go("#techniques");
    else if (id==="fullscreen") fullscreen();
    else go(id==="overview"?"#overview":"#papers",id==="papers");
  });
}
$("vector-map").addEventListener("click",e=>{
  if(!graph || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const xml=AtlasFigure.serialize($("graph"),data,english,$("show-links").checked);
  const url=URL.createObjectURL(new Blob([xml],{type:"image/svg+xml;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download=english?"Aerial-manipulation-methods.svg":"低空作业机械臂方法图谱.svg";
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
});
function changeSearch(){draw();}
$("search").addEventListener("compositionend",changeSearch);
$("search").addEventListener("input",e=>{if(!e.isComposing)changeSearch();});
$("search").addEventListener("keydown",e=>{if(e.key==="Escape"){$("search").value="";draw();}});
$("clear").addEventListener("click",()=>{$("search").value="";$("setting").value="";draw();$("search").focus();});
$("setting").addEventListener("change",changeSearch);
$("show-links").addEventListener("change",()=>{
  if (!$("show-links").checked && selectedRelation) history.replaceState(null,"",relationUrl(null));
  draw();
});
$("language").addEventListener("click",()=>{
  english=!english;
  try {localStorage.setItem("uam-methods-locale",english?"en":"zh");} catch {}
  translateShell();draw();
});
document.addEventListener("fullscreenchange",onFull);
document.addEventListener("webkitfullscreenchange",onFull);
document.addEventListener("keydown",e=>{if(e.key==="Escape" && expandedFallback){setFull(false);onFull();}});
window.addEventListener("hashchange",()=>draw(true));
translateShell();
fetch("field.json?v=20261230d",{cache:"no-cache"}).then(response=>{
  if (!response.ok) throw Error("HTTP "+response.status);
  return response.json();
}).then(value=>{
  data=value;indexes();
  graph=new MethodGraph.Graph($("graph"),(kind,id)=>go(urlFor(kind,id,current.methodId),kind!=="root"),selectRelation);
  translateShell();draw();
  if (!tabular() && (page!=="map" || current.kind!=="root")) mobileDetails();
}).catch(()=>{
  $("detail-content").replaceChildren(element("p","",t("failed")),link(docsUrl,t("docs")));
  $("graph-foot").textContent=t("failed");
});
