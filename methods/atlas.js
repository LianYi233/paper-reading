"use strict";

const $ = id => document.getElementById(id);
const ui = {
  title:["低空作业机械臂方法图谱","Aerial Manipulation Method Atlas"], other:["科学问题图谱","Research questions"], docs:["文档版","Markdown edition"],
  graph:["方法图谱","Method map"], papers:["论文索引","Publication index"], search:["检索","Search"], placeholder:["方法、论文、作者…","Methods, papers, authors…"],
  clear:["清除","Clear"], skip:["跳到图谱","Skip to atlas"], resourceNav:["相关资源","Related resources"], viewNav:["浏览视图","Browse views"],
  allMethods:["方法全景","Method landscape"], root:["低空作业机械臂","Aerial manipulation"], browse:["从方法家族进入具体技术，再沿原始论文查看采用的方案与验证条件。","Follow each family to its methods, primary publications and experimental evidence."],
  familyN:["方法家族","Families"], methodN:["具体方法","Methods"], paperN:["论文","Publications"], byFamily:["方法家族","Method families"],
  methodList:["该家族的方法","Methods in this family"], how:["方法原理","How it works"], read:["阅读要点","What to examine"], evidence:["实验与证据范围","Validation and evidence"], used:["论文采用的方法","Method in this work"],
  sources:["代表论文","Representative publications"], routes:["在图谱中的方法归属","Method connections in this atlas"], related:["跨分支联系","Cross-branch connections"], original:["阅读原文 ↗","Read the source ↗"],
  loc:["当前位置","Breadcrumb"], updated:["更新","Updated"], allSet:["全部实验条件","All settings"], setting:["实验条件","Evidence setting"], nfound:["没有符合条件的条目。","No entries match."],
  results:["搜索结果","Search results"], resultsInfo:["匹配方法名称、方法原理、论文标题、作者及论文中的方法摘要。","Matches method names and explanations, publication titles, authors and method summaries."], methods:["具体方法","Methods"], helpIndex:["按年份浏览原始论文，选择一篇查看其方法、验证条件和关联分支。","Browse sources by year. Select a publication to review its method, validation and links to the map."],
  sorted:["按年份由近及远","Newest first"], missing:["未找到此节点","Atlas node not found"], recover:["返回方法全景","Return to the method landscape"], loadError:["图谱数据暂时无法读取。","Atlas data could not be loaded."], searchFor:["检索词","Search term"],
  journal:["期刊","Journal"],conference:["会议","Conference"],preprint:["预印本","Preprint"],hardware:["真机实验","Hardware"], simulation:["仿真","Simulation"], mixed:["仿真与真机","Simulation and hardware"], fielddata:["实采数据","Field data"],
  methodsMatched:["匹配的方法","Matching methods"], papersMatched:["匹配的论文","Matching publications"], nodeFamily:["方法家族","Method family"], nodeMethod:["具体方法","Method"], nodePaper:["论文","Publication"], familyReturn:["所属家族","Method family"], counts:["图谱规模","Atlas coverage"], paperCount:["篇论文","papers"]
};
let english = false;
try { english = localStorage.getItem("uam-methods-locale") === "en"; } catch {}
let data;
let families, methods, papers, byFamily, byPaper;
let query = "";
let activeSetting = "";
const main = $("content");
const palette = ["#39725a","#748640","#336b78","#7b6851","#6c5f88","#386e64","#977546","#496f87","#805d5a"];
const activeIndex = () => english ? 1 : 0;
const t = key => ui[key]?.[activeIndex()] || key;
const txt = (obj, key) => obj[key + (english ? "En" : "Zh")] || obj[key + (english ? "Zh" : "En")] || "";
const label = obj => english ? (obj.en || obj.zh) : (obj.zh || obj.en);
const altLabel = obj => english ? obj.zh : obj.en;
const paperTitle = p => english ? p.title : (p.zh || p.title);
const authorText = p => Array.isArray(p.authors) ? p.authors.join(", ") : (p.authors || "");
const nodeHash = (kind, id) => "#" + kind + "-" + encodeURIComponent(id);
const familyHash = obj => nodeHash("f", obj.id);
const methodHash = obj => nodeHash("m", obj.id);
const paperHash = obj => nodeHash("p", obj.id);
function el(tag, cls, value) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (value !== undefined && value !== "") e.textContent = value;
  return e;
}
function anchor(href, value, cls) {
  const a = el("a", cls, value);
  a.href = href;
  return a;
}
function sectionTitle(title, level = "h2") { return el(level, "", title); }
function section(title) {
  const box = el("section", "block");
  box.append(sectionTitle(title));
  return box;
}
function subName(node, text) {
  if (!text) return;
  const sub = el("small", "", text);
  sub.lang = english ? "zh-CN" : "en";
  node.append(sub);
}
function makeIndexes() {
  const index = values => new Map(values.map(x => [x.id, x]));
  families = index(data.families);
  methods = index(data.methods);
  papers = index(data.papers);
  byFamily = new Map(data.families.map(f => [f.id, []]));
  byPaper = new Map(data.papers.map(p => [p.id, []]));
  for (const m of data.methods) {
    byFamily.get(m.family)?.push(m);
    for (const id of m.papers) byPaper.get(id)?.push(m);
  }
}
function localize() {
  document.documentElement.lang = english ? "en" : "zh-CN";
  $("site-title").textContent = t("title");
  $("site-subtitle").textContent = ui.title[1 - activeIndex()];
  $("site-subtitle").lang = english ? "zh-CN" : "en";
  $("language").textContent = english ? "中文" : "English";
  $("language").lang = english ? "zh-CN" : "en";
  for (const [id,key] of [["skip","skip"],["other","other"],["markdown","docs"],["nav-graph","graph"],["nav-papers","papers"],["search-label","search"],["clear","clear"]]) $(id).textContent = t(key);
  $("views").setAttribute("aria-label", t("viewNav"));
  $("resources").setAttribute("aria-label", t("resourceNav"));
  $("search").placeholder = t("placeholder");
  if (data) $("foot-date").textContent = t("updated") + " · " + data.updated;
}
function title(name, subtitle) {
  const h = sectionTitle(name, "h1");
  const p = el("p", "subtitle", subtitle || "");
  p.lang = english ? "zh-CN" : "en";
  return [h,p];
}
function metrics(items) {
  const dl = el("dl", "metrics");
  dl.setAttribute("aria-label", t("counts"));
  for (const [key,count] of items) {
    const box = el("div"); box.append(el("dt","",t(key)),el("dd","",count)); dl.append(box);
  }
  return dl;
}
function crumbs(items) {
  const nav = el("nav","crumbs");
  nav.setAttribute("aria-label",t("loc"));
  for (const [i,[href,name]] of items.entries()) {
    if (i) { const s = el("span","","›"); s.setAttribute("aria-hidden","true"); nav.append(s); }
    const item = href ? anchor(href, name) : el("span","",name);
    if (!href) item.setAttribute("aria-current","page");
    nav.append(item);
  }
  return nav;
}
function readingLayout(family) {
  const layout = el("div","reading");
  const article = el("article");
  const nav = el("nav","reading-nav");
  nav.setAttribute("aria-label",t("byFamily"));
  nav.append(sectionTitle(t("byFamily")));
  for (const f of data.families) {
    const a = anchor(familyHash(f), label(f));
    if (family && f.id === family.id) a.setAttribute("aria-current","true");
    nav.append(a);
  }
  layout.append(article,nav);
  main.append(layout);
  return article;
}
function overview() {
  const top = el("div","titleline");
  const intro = el("div");
  intro.append(sectionTitle(t("allMethods"),"h1"),el("p","lead",t("browse")));
  top.append(intro,metrics([["familyN",families.size],["methodN",methods.size],["paperN",papers.size]]));
  const root = el("div","root",t("root"));
  subName(root,ui.root[1-activeIndex()]);
  const forest = el("div","forest");
  const columns = Math.min(3, data.families.length);
  const size = Math.ceil(data.families.length / columns);
  for (let column = 0; column < columns; column++) {
    const list = el("ul","limb");
    for (const [offset,f] of data.families.slice(column*size,(column+1)*size).entries()) {
      const item = el("li");
      const card = el("section","family-card");
      card.style.setProperty("--accent",palette[(column*size+offset)%palette.length]);
      const h = el("h2");
      const a = anchor(familyHash(f),label(f),"family-name");
      subName(a,altLabel(f)); h.append(a); card.append(h);
      const twigs = el("ul","method-twigs");
      for (const m of byFamily.get(f.id)) {
        const li = el("li","method-twig"); const link = anchor(methodHash(m));
        link.append(el("span","",label(m)));
        const count = el("span","count",m.papers.length);
        count.setAttribute("aria-label",m.papers.length+" "+t("paperCount"));
        link.append(count); li.append(link); twigs.append(li);
      }
      card.append(twigs); item.append(card); list.append(item);
    }
    forest.append(list);
  }
  main.append(top,root,forest);
}
function methodList(items, details) {
  const list = el("ul","method-list");
  for (const m of items) {
    const li = el("li"); const a = anchor(methodHash(m),label(m),"heading-link dual-title");
    subName(a, altLabel(m)); li.append(a);
    if (details) li.append(el("p","long",txt(m,"how")));
    list.append(li);
  }
  return list;
}
function sorted(items) {
  return [...items].sort((a,b) => b.year - a.year || a.title.localeCompare(b.title));
}
function evidenceLabel(key) {return ui[key] ? t(key) : key;}
function byline(p) {
  const row = el("div","eyeline");
  row.append(el("span","",p.year));
  if (p.venue) row.append(el("span","",p.venue));
  if (p.setting) row.append(el("span","tag",evidenceLabel(p.setting)));
  return row;
}
function paperList(items) {
  const ul = el("ul","paper-list");
  for (const p of sorted(items)) {
    const li = el("li"); const a = anchor(paperHash(p),paperTitle(p),"heading-link");
    li.append(byline(p),a);
    if (!english && p.zh && p.zh !== p.title) {const en = el("p","",p.title); en.lang="en"; li.append(en);}
    ul.append(li);
  }
  return ul;
}
function familyView(f) {
  main.append(crumbs([["#overview",t("graph")],[null,t("nodeFamily")]]));
  const article = readingLayout(f);
  article.append(...title(label(f),altLabel(f)),el("p","lead",txt(f,"desc")));
  const children = byFamily.get(f.id);
  const list = section(t("methodList")+" · "+children.length);
  list.append(methodList(children,true));
  article.append(list);
}
function methodView(m) {
  const f = families.get(m.family);
  main.append(crumbs([["#overview",t("graph")],[familyHash(f),label(f)],[null,t("nodeMethod")]]));
  const article = readingLayout(f);
  article.append(...title(label(m),altLabel(m)));
  for (const key of ["how","read"]) {
    const box = section(t(key)); box.append(el("p","long",txt(m,key))); article.append(box);
  }
  const items = m.papers.map(id=>papers.get(id)).filter(Boolean);
  const list = section(t("sources")+" · "+items.length);
  list.append(paperList(items)); article.append(list);
  const linked = data.links.filter(conn=>conn.a===m.id || conn.b===m.id);
  if (!linked.length) return;
  const box = section(t("related"));
  const ul = el("ul","connection-list");
  for (const row of linked) {
    const next = methods.get(row.a===m.id ? row.b : row.a);
    if (!next) continue;
    const li = el("li"); const family = families.get(next.family);
    li.append(el("div","eyeline",label(family)),anchor(methodHash(next),label(next)),el("p","long",label(row)));
    ul.append(li);
  }
  box.append(ul); article.append(box);
}
function paperView(p) {
  main.append(crumbs([["#overview",t("graph")],["#papers",t("papers")],[null,t("nodePaper")]]));
  const article = readingLayout();
  const names = title(paperTitle(p), english ? p.zh : p.title);
  article.append(byline(p),...names);
  if (p.type || p.authors) {
    const row = el("div","paper-byline");
    if (p.type) row.append(el("span","tag",t(p.type)));
    if (p.authors) row.append(el("span","",authorText(p)));
    article.append(row);
  }
  if (/^https?:\/\//i.test(p.url)) {
    const a = anchor(p.url,t("original"),"source-link"); a.target="_blank"; a.rel="noopener noreferrer"; article.append(a);
  }
  for (const [key,body] of [["used",txt(p,"method")],["evidence",txt(p,"evidence")]]) {
    const box = section(t(key)); box.append(el("p","long",body)); article.append(box);
  }
  const box = section(t("routes"));
  const list = el("ul","connection-list");
  for (const m of byPaper.get(p.id)) {
    const f = families.get(m.family);
    const li = el("li"); const route = el("div","eyeline"); route.append(anchor(familyHash(f),label(f)));
    li.append(route,anchor(methodHash(m),label(m))); list.append(li);
  }
  box.append(list); article.append(box);
}
function indexPage() {
  main.append(sectionTitle(t("papers"),"h1"),el("p","lead",t("helpIndex")));
  const opts = el("div","tools");
  const lab = el("label","",t("setting")); lab.htmlFor="setting";
  const select = el("select"); select.id="setting";
  const add = (value,name) => { const o = el("option","",name); o.value=value; select.append(o); };
  add("",t("allSet"));
  for (const s of [...new Set(data.papers.map(x=>x.setting).filter(Boolean))]) add(s,evidenceLabel(s));
  select.value = activeSetting;
  const list = el("div");
  const count = el("span","eyeline");
  const refresh = () => {
    const items = data.papers.filter(p=>!activeSetting || p.setting===activeSetting);
    count.textContent = items.length+" "+t("paperCount")+" · "+t("sorted");
    list.replaceChildren(paperList(items));
  };
  select.addEventListener("change",() => { activeSetting=select.value; refresh(); });
  opts.append(lab,select,count); main.append(opts,list); refresh();
}
function searchPage() {
  main.append(sectionTitle(t("results"),"h1"),el("p","lead",t("resultsInfo")));
  const words=query.normalize("NFKC").toLocaleLowerCase().trim().split(/\s+/);
  const matches = values => {
    const joined=values.join(" ").normalize("NFKC").toLocaleLowerCase();
    return words.every(w=>joined.includes(w));
  };
  const ms=data.methods.filter(m=>{
    const f=families.get(m.family);
    return matches([m.zh,m.en,m.howZh,m.howEn,m.readZh,m.readEn,f.zh,f.en]);
  });
  const ps=data.papers.filter(p=>matches([p.title,p.zh,authorText(p),p.year,p.venue,p.methodZh,p.methodEn,p.evidenceZh,p.evidenceEn,evidenceLabel(p.setting)]));
  if (!ms.length && !ps.length) {main.append(el("p","notice",t("nfound")));return;}
  if (ms.length) {
    const box=section(t("methodsMatched")+" · "+ms.length); box.append(methodList(ms,false)); main.append(box);
  }
  if (ps.length) {
    const box=section(t("papersMatched")+" · "+ps.length); box.append(paperList(ps)); main.append(box);
  }
}
function getRoute() {
  try {return decodeURIComponent(location.hash.slice(1));} catch {return "";}
}
function draw() {
  if (!data) return;
  main.replaceChildren();
  $("clear").hidden=!query;
  const route=getRoute();
  const inIndex=route==="papers" || route.startsWith("p-");
  for (const [id,current] of [["nav-papers",inIndex],["nav-graph",!inIndex]]) {
    const a=$(id);
    if (!query && current) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  }
  if (query) searchPage();
  else if (!route || route==="overview" || route==="content") overview();
  else if (route==="papers") indexPage();
  else if (route.startsWith("f-") && families.has(route.slice(2))) familyView(families.get(route.slice(2)));
  else if (route.startsWith("m-") && methods.has(route.slice(2))) methodView(methods.get(route.slice(2)));
  else if (route.startsWith("p-") && papers.has(route.slice(2))) paperView(papers.get(route.slice(2)));
  else {main.append(sectionTitle(t("missing"),"h1"),anchor("#overview",t("recover")));}
  const name=main.querySelector("h1")?.textContent;
  document.title=name ? name+" · "+t("title") : t("title");
}
function clearQuery() {query="";$("search").value="";}
function onInput() {query=$("search").value.trim(); draw();}
$("search").addEventListener("input",e=>{if(!e.isComposing)onInput();});
$("search").addEventListener("compositionend",onInput);
$("search").addEventListener("keydown",e=>{if(e.key==="Escape"){clearQuery();draw();}});
$("clear").addEventListener("click",()=>{clearQuery();draw();$("search").focus();});
$("language").addEventListener("click",()=>{
  english=!english;
  try {localStorage.setItem("uam-methods-locale",english?"en":"zh");} catch {}
  localize(); draw();
});
$("skip").addEventListener("click",e=>{e.preventDefault();main.focus();});
document.addEventListener("click",e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!query || !a || a.id==="skip" || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
  clearQuery(); if(a.hash===location.hash) draw();
});
window.addEventListener("hashchange",()=>{clearQuery();draw();window.scrollTo(0,0);main.focus({preventScroll:true});});
localize();
fetch("field.json").then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(value=>{
  data=value;makeIndexes();localize();draw();
}).catch(()=>{
  main.replaceChildren(el("p","notice",t("loadError")),anchor("https://github.com/LianYi233/paper-reading/blob/main/methods/README.md",t("docs")));
});
