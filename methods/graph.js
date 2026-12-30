/* One persistent SVG map for the aerial manipulation methods atlas. */
(() => {
  "use strict";

  const ns = "http://www.w3.org/2000/svg";
  const colors = ["#5b8d7e", "#6b86a4", "#ab8764", "#8f7f9d", "#628d98", "#9c7b70"];
  const measure = document.createElement("canvas").getContext("2d");
  const font = 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
  function svgEl(tag, attributes, text) {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function wrap(text, width, size, weight, limit) {
    measure.font = weight + " " + size + "px " + font;
    // Prefer word boundaries in English; CJK can wrap between characters.
    const words = text.match(/[A-Za-z0-9À-žπ₀-₉]+(?:[.’'-][A-Za-z0-9À-žπ₀-₉]+)*|\s+|[^\s]/gu) || [];
    const rows = [];
    let line = "";
    for (const token of words) {
      let candidate = (line + token).trimStart();
      if (line.trim() && measure.measureText(candidate.trimEnd()).width > width) {
        rows.push(line.trimEnd());
        candidate = token.trimStart();
      }
      if (measure.measureText(candidate).width > width) {
        let part = "";
        for (const ch of candidate) {
          if (part && measure.measureText(part + ch).width > width) { rows.push(part); part = ""; }
          part += ch;
        }
        candidate = part;
      }
      line = candidate;
    }
    if (line.trim()) rows.push(line.trim());
    if (rows.length <= limit) return rows;
    const kept = rows.slice(0, limit);
    let last = kept[limit - 1];
    while (last && measure.measureText(last + "…").width > width) last = last.slice(0, -1);
    kept[limit - 1] = last.trimEnd() + "…";
    return kept;
  }
  const pairKey = (a,b) => [a,b].sort().join("|");
  const midpoint = (a,b) => (a+b)/2;

  const methodFont=11.75, headerFont=12.5;
  // Authored landmarks describe an asymmetric network, not a row/column grid.
  // A short deterministic collision pass gives longer translated labels room.
  const landmarks={
    "root:":[425,285],"family:flight":[245,175],"family:arm":[275,460],"family:coordination":[650,305],
    "strategy:task-coordination":[710,135],"strategy:ee-allocation":[615,510],"strategy:joint-policy":[985,399],
    "method:visual-align":[52,135],"method:arm-rejection":[440,193],
    "method:tip-state":[310,376],"method:force-learning":[505,535],
    "method:execution-prior":[748,714],"method:residual-mpc":[835,455],
    "method:vla-flight":[125,75],"method:clarify":[315,60],"method:next-view":[80,215],
    "method:vla-view":[175,300],"method:payload-flight":[465,100],"method:site":[80,390],
    "method:vla-gripper":[440,440],"method:imitation":[360,560],"method:vlm-placement":[105,510],
    "method:object-flow":[160,605],"method:scene-graph":[650,45],"method:active":[875,65],
    "method:task-constraints":[95,686],"method:failure-recovery":[1105,65],
    "method:skill-call":[960,160],"method:task-program":[875,250],"method:wholebody-map":[760,610],
    "method:physics":[550,625],"method:failure-diagnosis":[982,-15],
    "method:vla-direct":[1155,166],"method:vla-base":[1225,250],
    "method:agent-stack":[1250,345],"method:policy-monitor":[1245,443],
    "method:vlm-skills":[1200,547],"method:visual-policy":[1100,641]
  };
  function hash(text) {let n=2166136261;for(const c of text)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0;}
  function layoutMap(data,groupMethods,en) {
    const all=[],groups=[],strategies=[],methods=new Map();
    const added=new Set(data.papers.filter(p=>p.added===data.updated).map(p=>p.id));
    const make=(kind,item,color,parent)=>{
      const label=en?item.en:item.zh, size=kind==="root"?13:kind==="family"?headerFont:methodFont;
      const weight=kind==="method"?500:650;
      let max=kind==="method"?(en?146:138):kind==="root"?168:160;
      if(parent?.id==="joint-policy")max=166;
      let lines=wrap(label,max-20,size,weight,12);
      // Keep method abbreviations such as (BC/SFT) on a single line.
      if(en && lines.length>1 && / \([A-Z/]+\)$/.test(label)){
        const split=label.lastIndexOf(" (");
        lines=[...wrap(label.slice(0,split),max-20,size,weight,11),label.slice(split+1)];
      }
      // A small content-driven expansion avoids an isolated final CJK glyph.
      if(!en && kind==="method" && lines.length>1 && lines.at(-1).length===1) {
        max+=size+2;lines=wrap(label,max-20,size,weight,12);
      }
      measure.font=weight+" "+size+"px "+font;
      const w=Math.max(kind==="method"?72:94,Math.ceil(Math.max(...lines.map(s=>measure.measureText(s).width)))+20);
      const h=Math.max(kind==="root"?31:27,lines.length*(size+3)+12);
      const key=kind+":"+item.id, seed=landmarks[key];
      const angle=hash(key)/4294967295*Math.PI*2;
      const p=seed?[seed[0]*.82,seed[1]*.82]:[parent.x+Math.cos(angle)*150,parent.y+Math.sin(angle)*100];
      const n={id:item.id,kind,label,lines,color,x:p[0],y:p[1],w,h,size,weight,children:[],anchor:p};
      if(kind==="method"){
        n.newCount=item.papers.filter(id=>added.has(id)).length;
        n.newMethod=item.added===data.updated;
      }
      if(parent){n.family=kind==="family"?undefined:parent.family||parent.id;n.strategy=parent.kind==="strategy"?parent.id:"";parent.children.push(n);}
      all.push(n);return n;
    };
    const root=make("root",{id:"",zh:"低空作业机械臂",en:"Aerial manipulation"},"#315f58");
    const methodData=new Map(data.methods.map(m=>[m.id,m]));
    for(const [i,f] of data.families.entries()) {
      const group=make("family",f,colors[i%colors.length],root);groups.push(group);
      const children=(data.strategies||[]).filter(s=>s.family===f.id),assigned=new Set();
      for(const s of children){
        const sub=make("strategy",s,group.color,group);strategies.push(sub);
        for(const id of s.methods){const item=methodData.get(id);if(!item)continue;methods.set(id,make("method",item,group.color,sub));assigned.add(id);}
      }
      for(const m of groupMethods.get(f.id)||[])if(!assigned.has(m.id))methods.set(m.id,make("method",m,group.color,group));
    }
    // Keep a little breathing room between every pair of cards. Anchors keep
    // the characteristic branching shape stable across viewport sizes.
    for(let pass=0;pass<90;pass++) {
      if(pass<55)for(const n of all){n.x+=(n.anchor[0]-n.x)*.015;n.y+=(n.anchor[1]-n.y)*.015;}
      for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++) {
        const a=all[i],b=all[j],dx=b.x-a.x,dy=b.y-a.y;
        const ox=(a.w+b.w)/2+17-Math.abs(dx),oy=(a.h+b.h)/2+17-Math.abs(dy);
        if(ox<=0||oy<=0)continue;
        const aw=a.kind==="root"?4:a.kind==="family"?2:1,bw=b.kind==="root"?4:b.kind==="family"?2:1;
        if(ox<oy*1.25){const push=(ox+.1)*(dx<0?-1:1);a.x-=push*bw/(aw+bw);b.x+=push*aw/(aw+bw);}
        else {const push=(oy+.1)*(dy<0?-1:1);a.y-=push*bw/(aw+bw);b.y+=push*aw/(aw+bw);}
      }
    }
    const left=Math.min(...all.map(n=>n.x-n.w/2))-22,top=Math.min(...all.map(n=>n.y-n.h/2))-22;
    for(const n of all){n.x-=left;n.y-=top;}
    return {w:Math.max(...all.map(n=>n.x+n.w/2))+22,h:Math.max(...all.map(n=>n.y+n.h/2))+22,root,groups,strategies,methods,all};
  }
  function boundary(node,toward) {
    const dx=toward.x-node.x,dy=toward.y-node.y;
    const t=1/Math.max(Math.abs(dx)/(node.w/2+1),Math.abs(dy)/(node.h/2+1),.0001);
    return {x:node.x+dx*t,y:node.y+dy*t};
  }
  function cubicAt(p,t) {
    const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;
    return {x:a*p[0].x+b*p[1].x+c*p[2].x+d*p[3].x,y:a*p[0].y+b*p[1].y+c*p[2].y+d*p[3].y};
  }
  function smoothRoute(a,b,all,key,structural) {
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(1,Math.hypot(dx,dy)),nx=-dy/d,ny=dx/d;
    const sign=hash(key)%2?-1:1,base=Math.min(structural?24:38,d*.11);
    const candidates=[base*sign,-base*sign,0,55*sign,-55*sign,95*sign,-95*sign,145*sign,-145*sign,205*sign,-205*sign];
    let best=null,bestScore=Infinity;
    for(const bend of candidates){
      const c1={x:a.x+dx*.32+nx*bend,y:a.y+dy*.32+ny*bend};
      const c2={x:b.x-dx*.32+nx*bend,y:b.y-dy*.32+ny*bend};
      const p=[boundary(a,c1),c1,c2,boundary(b,c2)];
      let score=Math.abs(bend)*.13;
      for(let k=1;k<48;k++){
        const q=cubicAt(p,k/48);
        for(const n of all){
          if(n===a||n===b)continue;
          const ex=n.w/2+7-Math.abs(q.x-n.x),ey=n.h/2+7-Math.abs(q.y-n.y);
          if(ex>0&&ey>0)score+=120+Math.min(ex,ey)*3;
        }
      }
      if(score<bestScore){bestScore=score;best=p;}
    }
    const xy=p=>p.x.toFixed(2)+","+p.y.toFixed(2);
    return "M"+xy(best[0])+" C"+xy(best[1])+" "+xy(best[2])+" "+xy(best[3]);
  }
  function wirePaths(layout,links) {
    return links.map(row=>{const a=layout.methods.get(row.a),b=layout.methods.get(row.b);return {a,b,row,d:smoothRoute(a,b,layout.all,pairKey(a.id,b.id),false)};});
  }
  function hierarchyPaths(layout) {
    const routes=[];
    for(const a of layout.all)for(const b of a.children)routes.push({a,b,d:smoothRoute(a,b,layout.all,"h:"+a.id+"|"+b.id,true)});
    return routes;
  }

  function nodeShape(n,en) {
    const g=svgEl("g",{class:"mg-node mg-"+n.kind,role:"button",tabindex:"0",focusable:"true",
      "data-id":n.id,"data-kind":n.kind,"aria-label":n.label,
      transform:"translate("+(n.x-n.w/2)+","+(n.y-n.h/2)+")"});
    g.style.setProperty("--node-color",n.color);
    if (n.family) g.dataset.family=n.family;
    if (n.strategy) g.dataset.strategy=n.strategy;
    g.append(svgEl("title",{},n.label));
    g.append(svgEl("rect",{class:"mg-box",width:n.w,height:n.h,rx:n.kind==="root"?10:6}));
    if(n.kind!=="root")g.append(svgEl("rect",{class:"mg-accent",x:0,y:7,width:2,height:Math.max(7,n.h-14),rx:1}));
    const fontSize=n.size;
    const rows=n.lines||[n.label], centered=true;
    const lines=svgEl("text",{class:"mg-label","font-size":fontSize,"font-weight":n.weight,
      "text-anchor":centered?"middle":"start"});
    const x=centered ? n.w/2 : 10, step=fontSize+3;
    rows.forEach((row,i)=>lines.append(svgEl("tspan",{x,y:n.h/2-(rows.length-1)*step/2+fontSize*.33+i*step},row)));
    g.append(lines);
    if(n.newMethod)g.classList.add("mg-new");
    if(n.newCount){
      const message=n.label+(n.newMethod?(en?" · New method":" · 新增方法"):"")+(en?" · Papers added: ":" · 本次新增论文 ")+n.newCount;
      g.querySelector("title").textContent=message;
      g.setAttribute("aria-label",message);
      if(!n.newMethod)g.classList.add("mg-updated");
      const badge=svgEl("g",{class:"mg-count","pointer-events":"none",transform:"translate("+(n.w-16)+",-7)"});
      badge.append(svgEl("rect",{width:22,height:14,rx:6}),svgEl("text",{x:11,y:10.45,"font-size":10,"text-anchor":"middle","font-weight":700},"+"+n.newCount));
      g.append(badge);
    }
    return g;
  }

  function edgeShape(route,en,structural,updated) {
    const recent=!structural && route.row.added===updated;
    const {a,b}=route;
    const key=structural ? "h:"+a.id+"|"+b.id : pairKey(a.id,b.id);
    const caption=structural ? a.label+" → "+b.label : [a.label+" ↔ "+b.label,
      route.row.kind==="comparison"?(en?"Method comparison":"方法对照"):(en?"Used together":"组合使用"),
      en?route.row.en:route.row.zh].join(" · ");
    const g=svgEl("g",{class:structural?"mg-hierarchy":"mg-association",tabindex:"0",role:"button",focusable:"true",
      "aria-label":caption,"data-key":key,"data-a":a.id,"data-b":b.id,"data-kind":structural?"hierarchy":"method"});
    if(recent){
      g.classList.add("mg-recent");
      g.setAttribute("aria-label",(en?"Added link · ":"新增关联 · ")+caption);
    }
    if(structural)g.style.setProperty("--node-color",b.color);
    else {g.dataset.count="1";g.dataset.relationType=route.row.kind;}
    g.append(svgEl("title",{},caption),svgEl("path",{class:structural?"mg-edge mg-branch mg-wire":"mg-edge is-cross mg-wire",d:route.d}),
      svgEl("path",{class:"mg-wire-target",d:route.d}));
    return g;
  }

  const storageKey="uam-atlas-layout-v2-organic";
  const itemSelector=".mg-association,.mg-hierarchy,.mg-node";
  const nodeKey=(node)=>node.kind+":"+node.id;
  const shiftFor=(store,key)=>store.get(key)||{x:0,y:0};
  function readLayout(signature,validNodeKeys,validEdgeKeys) {
    const nodes=new Map(), edges=new Map();
    try {
      const saved=JSON.parse(localStorage.getItem(storageKey));
      if(saved?.signature===signature || saved?.signature?.startsWith("organic-1|")) {
        const valid=p=>p && Number.isFinite(p.x) && Number.isFinite(p.y);
        for(const [k,v] of Object.entries(saved.nodes||{}))if(validNodeKeys.has(k) && valid(v))nodes.set(k,v);
        for(const [k,v] of Object.entries(saved.edges||{})) {
          if(validEdgeKeys.has(k) && Array.isArray(v) && v.length && v.every((p,i)=>valid(p) && p.t>0 && p.t<1 && (!i || p.t>v[i-1].t)))edges.set(k,v);
        }
      }
    } catch {}
    return {nodes,edges};
  }

  function interpolateBend(bends,t) {
    let left={t:0,x:0,y:0},right={t:1,x:0,y:0};
    for(const p of bends || []) {if(p.t>=t){right=p;break;}left=p;}
    const f=(t-left.t)/(right.t-left.t);
    const blend=f*f*(3-2*f);
    return {x:left.x+(right.x-left.x)*blend,y:left.y+(right.y-left.y)*blend};
  }

  // Edits are stored relative to the authored curve, at fractions of arc
  // length. Nodes can subsequently move and the two endpoints remain attached.
  function pointOnRoute(edge,t,base,edits) {
    const a=edits.nodes.get(nodeKey(edge.a)),b=edits.nodes.get(nodeKey(edge.b));
    const bend=interpolateBend(edits.edges.get(edge.key),t);
    return {x:base.x+(a?.x||0)*(1-t)+(b?.x||0)*t+bend.x,
      y:base.y+(a?.y||0)*(1-t)+(b?.y||0)*t+bend.y};
  }

  class Graph {
    constructor(svg,onSelect,onRelation) {
      this.svg=svg;
      this.onSelect=onSelect;
      this.onRelation=onRelation;
      this.scale=1;this.autoFit=true;
      svg.classList.add("method-graph");
      svg.setAttribute("role","group");
      svg.setAttribute("preserveAspectRatio","xMidYMid meet");
      this.installInputs();
      if("ResizeObserver" in window) {
        this.observer=new ResizeObserver(()=>this.refresh());
        this.observer.observe(svg);
      } else window.addEventListener("resize",()=>this.refresh());
    }
    index(data) {
      this.data=data;
      this.groupMethods=new Map(data.families.map(f=>[f.id,data.methods.filter(m=>m.family===f.id)]));
      this.owners=new Map(data.methods.map(m=>[m.id,m.family]));
      this.strategies=new Map((data.strategies||[]).map(s=>[s.id,s]));
      this.methodStrategies=new Map((data.strategies||[]).flatMap(s=>s.methods.map(id=>[id,s.id])));
      this.associations=new Map(data.links.map(row=>[pairKey(row.a,row.b),{kind:"method",a:row.a,b:row.b,rows:[row]}]));
    }
    render(data,state) {
      const fresh=data!==this.data;
      if(fresh) {
        this.index(data);
        const previous=data.methods.map(m=>m.family+":"+m.id).sort().join(";");
        const ancestry=[...this.strategies.values()].map(s=>s.family+":"+s.id+":"+s.methods.join(",")).sort().join(";");
        this.signature="organic-1|"+previous+(ancestry?"|strategies="+ancestry:"");
        const nodeKeys=new Set(["root:",...data.families.map(f=>"family:"+f.id),...data.methods.map(m=>"method:"+m.id),...[...this.strategies.keys()].map(id=>"strategy:"+id)]);
        const edgeKeys=new Set([...data.links.map(r=>pairKey(r.a,r.b)),...data.families.map(f=>"h:|"+f.id),
          ...data.methods.map(m=>"h:"+(this.methodStrategies.get(m.id)||m.family)+"|"+m.id),
          ...[...this.strategies.values()].map(s=>"h:"+s.family+"|"+s.id)]);
        this.edits=readLayout(this.signature,nodeKeys,edgeKeys);
      }
      this.state=state;
      const size=this.svg.getBoundingClientRect(), en=!!state.english;
      // Authored landmarks stay consistent across viewport sizes. Only label
      // dimensions and small collision clearances differ between languages.
      if(fresh || this.layoutKey!==en) {
        const focused=this.svg.contains(document.activeElement)?document.activeElement.closest(itemSelector):null;
        this.layoutKey=en;
        const layout=layoutMap(data,this.groupMethods,en);
        this.layout=layout;
        this.svg.setAttribute("aria-label",en?"Aerial manipulation learning methods and connections":"低空作业机械臂学习方法及其关联总图");
        const nodes=svgEl("g",{class:"mg-nodes"});
        const branches=svgEl("g",{class:"mg-edges"});
        const wires=svgEl("g",{class:"mg-associations"});
        this.shapes=new Map();this.edges=new Map();this.incident=new Map();
        for(const n of [layout.root,...layout.groups,...layout.strategies,...layout.methods.values()]) {
          const el=nodeShape(n,en),key=nodeKey(n);
          this.shapes.set(key,{n,el});this.incident.set(key,[]);nodes.append(el);
        }
        this.svg.replaceChildren(branches,wires,nodes);
        const register=(route,structural)=>{
          const g=edgeShape(route,en,structural,data.updated);
          (structural?branches:wires).append(g);
          const path=g.querySelector(".mg-wire"), hit=g.querySelector(".mg-wire-target");
          const length=path.getTotalLength(), count=Math.max(6,Math.ceil(length/4));
          const base=Array.from({length:count+1},(_,i)=>path.getPointAtLength(length*i/count));
          const edge={...route,key:g.dataset.key,structural,g,path,hit,base,length};
          this.edges.set(edge.key,edge);
          this.incident.get(nodeKey(edge.a)).push(edge);
          this.incident.get(nodeKey(edge.b)).push(edge);
          this.drawEdge(edge);
        };
        hierarchyPaths(layout).forEach(r=>register(r,true));
        wirePaths(layout,data.links).forEach(r=>register(r,false));
        for(const key of this.shapes.keys())this.placeNode(key);
        this.nodeElements=[...nodes.children];this.wireElements=[...wires.children];this.wireLayer=wires;
        if(!this.bounds || this.autoFit)this.fit();else this.updateView();
        if(focused) {
          const restored=focused.classList.contains("mg-node")?this.shapes.get(focused.dataset.kind+":"+focused.dataset.id)?.el
            :this.edges.get(focused.dataset.key)?.g;
          restored?.focus({preventScroll:true});
        }
      }
      this.svg.classList.toggle("mg-compact",size.width<540);
      this.wireLayer.style.display=state.showLinks ? "" : "none";
      this.svg.classList.toggle("mg-network",state.showLinks);
      for(const n of this.nodeElements) {
        const selected=n.dataset.kind===state.kind && n.dataset.id===state.id;
        n.classList.toggle("is-selected",selected);
        const matches=state.matches && (state.matches.has(n.dataset.id) || n.dataset.kind==="strategy" && this.strategies.get(n.dataset.id)?.methods.some(id=>state.matches.has(id)));
        n.classList.toggle("is-muted",!!state.matches && n.dataset.kind!=="root" && !matches);
        n.setAttribute("aria-pressed",String(selected));
      }
      for(const w of this.wireElements) {
        const active=this.selectedWire(w,state.selectedRelation);
        w.classList.toggle("is-reading",active);
        w.classList.toggle("is-old",!!state.updates && !w.classList.contains("mg-recent"));
        w.setAttribute("aria-pressed",String(active));
      }
      this.highlight(null);
    }
    selectedWire(w,rel) {
      if(!rel)return false;
      const {a,b}=w.dataset;
      if(rel.kind==="method")return w.dataset.key===pairKey(rel.a,rel.b);
      return pairKey(this.owners.get(a),this.owners.get(b))===pairKey(rel.a,rel.b);
    }
    highlight(target) {
      if(!this.nodeElements)return;
      const state=this.state, rel=state.selectedRelation;
      const nodes=new Set(),activeWires=new Set(),groupIDs=new Set();
      let activeMethod="",activeGroup="",activeStrategy="",edgeKey="",paper="";
      if(target?.classList.contains("mg-association"))edgeKey=target.dataset.key;
      else if(target?.dataset.kind==="method")activeMethod=target.dataset.id;
      else if(target?.dataset.kind==="family")activeGroup=target.dataset.id;
      else if(target?.dataset.kind==="strategy")activeStrategy=target.dataset.id;
      else if(!target && !rel) {
        if(state.kind==="method")activeMethod=state.id;
        if(state.kind==="family")activeGroup=state.id;
        if(state.kind==="strategy")activeStrategy=state.id;
        if(state.kind==="paper")paper=state.id;
      }
      if(activeMethod)nodes.add(activeMethod);
      if(activeGroup){
        groupIDs.add(activeGroup);
        for(const m of this.groupMethods.get(activeGroup)||[])nodes.add(m.id);
      }
      const strategyMethods=new Set(this.strategies.get(activeStrategy)?.methods || []);
      for(const id of strategyMethods)nodes.add(id);
      if(paper)for(const m of this.data.methods)if(m.papers.includes(paper))nodes.add(m.id);
      for(const w of this.wireElements) {
        const {a,b,key}=w.dataset;
        const active=key===edgeKey || (!target && this.selectedWire(w,rel))
          || activeMethod===a || activeMethod===b || strategyMethods.has(a) || strategyMethods.has(b)
          || !!activeGroup && (this.owners.get(a)===activeGroup || this.owners.get(b)===activeGroup);
        w.classList.toggle("is-neighbor",!!active);
        if(active){
          activeWires.add(key);
          if(!activeGroup){nodes.add(a);nodes.add(b);}
        }
      }
      for(const id of nodes){groupIDs.add(this.owners.get(id));if(this.methodStrategies.has(id))groupIDs.add(this.methodStrategies.get(id));}
      this.svg.classList.toggle("mg-tracing",activeWires.size>0 || nodes.size>0);
      for(const n of this.nodeElements)n.classList.toggle("mg-neighbor",nodes.has(n.dataset.id) || groupIDs.has(n.dataset.id));

    }
    refresh(){if(this.data && this.state)this.render(this.data,this.state);}
    placeNode(key) {
      const {n,el}=this.shapes.get(key), offset=shiftFor(this.edits.nodes,key);
      el.setAttribute("transform","translate("+(n.x-n.w/2+offset.x)+","+(n.y-n.h/2+offset.y)+")");
    }
    drawEdge(edge) {
      const moved=this.edits.nodes.has(nodeKey(edge.a)) || this.edits.nodes.has(nodeKey(edge.b)) || this.edits.edges.has(edge.key);
      let d=edge.d;
      if(moved) {
        const bends=this.edits.edges.get(edge.key)||[];
        // Include the exact grabbed points as well as the regular samples.
        const count=edge.base.length-1, values=edge.base.map((p,i)=>({p,t:i/count}));
        for(const p of bends) {
          const idx=p.t*count,i=Math.floor(idx), f=idx-i;
          const l=edge.base[i],r=edge.base[Math.min(count,i+1)];
          values.push({p:{x:l.x+(r.x-l.x)*f,y:l.y+(r.y-l.y)*f},t:p.t});
        }
        values.sort((a,b)=>a.t-b.t);
        d=values.map(({p,t},i)=>{
          const q=pointOnRoute(edge,t,p,this.edits);
          return (i?"L":"M")+q.x.toFixed(2)+","+q.y.toFixed(2);
        }).join(" ");
      }
      edge.path.setAttribute("d",d);edge.hit.setAttribute("d",d);
    }
    moveNode(key,x,y) {
      this.edits.nodes.set(key,{x,y});this.placeNode(key);
      for(const edge of this.incident.get(key))this.drawEdge(edge);
    }
    prepareBend(edge,point) {
      let t=.5;
      if(point) {
        let best=Infinity;const count=edge.base.length-1;
        for(let i=1;i<count;i++) {
          const part=i/count,q=pointOnRoute(edge,part,edge.base[i],this.edits);
          const d=Math.hypot(q.x-point.x,q.y-point.y);
          if(d<best){t=part;best=d;}
        }
      }
      const bends=this.edits.edges.get(edge.key)||[];
      const existing=bends.find(p=>Math.abs(p.t-t)*edge.length<12);
      if(existing)return {t:existing.t,x:existing.x,y:existing.y};
      return {t,...interpolateBend(bends,t)};
    }
    moveBend(edge,t,x,y) {
      const bends=this.edits.edges.get(edge.key)||[];
      const index=bends.findIndex(p=>p.t===t);
      if(index>=0)bends[index]={t,x,y};
      else {bends.push({t,x,y});bends.sort((a,b)=>a.t-b.t);}
      this.edits.edges.set(edge.key,bends);this.drawEdge(edge);
    }
    persist() {
      try {localStorage.setItem(storageKey,JSON.stringify({signature:this.signature,nodes:Object.fromEntries(this.edits.nodes),edges:Object.fromEntries(this.edits.edges)}));} catch {}
    }
    resetLayout() {
      if(!this.layout)return;
      this.edits.nodes.clear();this.edits.edges.clear();
      try{localStorage.removeItem(storageKey);}catch{}
      for(const key of this.shapes.keys())this.placeNode(key);
      for(const edge of this.edges.values())this.drawEdge(edge);
      this.fit();
    }
    fit() {
      if(!this.layout)return;
      let left=0,top=0,right=this.layout.w,bottom=this.layout.h;
      {
        left=Infinity;top=Infinity;right=-Infinity;bottom=-Infinity;
        const include=(x,y,x2,y2)=>{left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x2);bottom=Math.max(bottom,y2);};
        for(const [key,{n}] of this.shapes){
          const o=shiftFor(this.edits.nodes,key);
          include(n.x+o.x-n.w/2,n.y+o.y-n.h/2,n.x+o.x+n.w/2,n.y+o.y+n.h/2);
        }
        for(const e of this.edges.values()){
          const b=e.path.getBBox();include(b.x,b.y,b.x+b.width,b.y+b.height);
        }
        left-=20;top-=20;right+=20;bottom+=20;
      }
      this.bounds={w:right-left,h:bottom-top};this.scale=1;this.autoFit=true;
      this.cx=(left+right)/2;this.cy=(top+bottom)/2;this.updateView();
    }
    updateView() {
      const w=this.bounds.w/this.scale,h=this.bounds.h/this.scale;
      this.svg.setAttribute("viewBox",[this.cx-w/2,this.cy-h/2,w,h].map(v=>v.toFixed(3)).join(" "));
      this.svg.classList.toggle("mg-zoomed",this.scale>1.001);
      this.svg.dispatchEvent(new CustomEvent("methodgraphview",{detail:{scale:this.scale}}));
    }
    zoom(factor,anchor) {
      if(!this.bounds)return;
      const next=Math.max(.2,Math.min(12,this.scale*factor));
      if(anchor){
        const ratio=this.scale/next;
        this.cx=anchor.x+(this.cx-anchor.x)*ratio;
        this.cy=anchor.y+(this.cy-anchor.y)*ratio;
      }
      this.scale=next;this.autoFit=false;this.updateView();
    }
    point(e) {
      const transform=this.svg.getScreenCTM();
      if(!transform)return {x:this.cx,y:this.cy};
      const point=this.svg.createSVGPoint();
      point.x=e.clientX;point.y=e.clientY;
      return point.matrixTransform(transform.inverse());
    }
    installInputs() {
      const item=itemSelector;
      const active=n=>{
        if(n.classList.contains("mg-association"))this.onRelation(this.associations.get(n.dataset.key));
        else if(n.classList.contains("mg-hierarchy")){const child=this.edges.get(n.dataset.key).b;this.onSelect(child.kind,child.id);}
        else this.onSelect(n.dataset.kind,n.dataset.id);
      };
      let moved=false,drag=null,pinch=null;
      const pointers=new Map();
      const center=([a,b])=>({clientX:midpoint(a.clientX,b.clientX),clientY:midpoint(a.clientY,b.clientY)});
      const distance=([a,b])=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
      this.svg.addEventListener("pointerover",e=>{if(!pointers.size && e.pointerType!=="touch")this.highlight(e.target.closest(item));});
      this.svg.addEventListener("pointerout",e=>{if(!pointers.size && e.pointerType!=="touch")this.highlight(e.relatedTarget?.closest?.(item));});
      this.svg.addEventListener("focusin",e=>this.highlight(e.target.closest(item)));
      this.svg.addEventListener("focusout",e=>this.highlight(e.relatedTarget?.closest?.(item)));
      this.svg.addEventListener("click",e=>{
        if(moved){moved=false;return;}
        const n=e.target.closest(item);
        if(n)active(n);
      });
      this.svg.addEventListener("keydown",e=>{
        const n=e.target.closest(item);
        if(n && (e.key==="Enter" || e.key===" ")) {e.preventDefault();active(n);return;}
        if(!this.bounds)return;
        const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
        if(n && e.shiftKey && dirs[e.key]) {
          e.preventDefault();
          const dist=(e.altKey?1:8)/this.scale, [dx,dy]=dirs[e.key].map(v=>v*dist);
          if(n.classList.contains("mg-node")){
            const key=n.dataset.kind+":"+n.dataset.id,p=shiftFor(this.edits.nodes,key);
            this.moveNode(key,p.x+dx,p.y+dy);
          } else {
            const edge=this.edges.get(n.dataset.key),p=this.prepareBend(edge,null);
            this.moveBend(edge,p.t,p.x+dx,p.y+dy);
          }
          this.autoFit=false;this.persist();return;
        }
        const step=.1/this.scale;
        const actions={
          "+":()=>this.zoom(1.25),"=":()=>this.zoom(1.25),"-":()=>this.zoom(.8),"0":()=>this.fit(),Home:()=>this.fit(),
          ArrowLeft:()=>{this.cx-=this.bounds.w*step;this.updateView();},
          ArrowRight:()=>{this.cx+=this.bounds.w*step;this.updateView();},
          ArrowUp:()=>{this.cy-=this.bounds.h*step;this.updateView();},
          ArrowDown:()=>{this.cy+=this.bounds.h*step;this.updateView();}
        };
        if(actions[e.key]){e.preventDefault();if(dirs[e.key])this.autoFit=false;actions[e.key]();}
      });
      this.svg.addEventListener("wheel",e=>{
        if(!this.bounds || !e.deltaY)return;
        if(this.svg.classList.contains("mg-compact") && !(e.ctrlKey || e.metaKey))return;
        e.preventDefault();this.zoom(Math.exp(-Math.sign(e.deltaY)*.12),this.point(e));
      },{passive:false});
      this.svg.addEventListener("pointerdown",e=>{
        if(!this.bounds || e.button!==0)return;
        pointers.set(e.pointerId,e);
        if(pointers.size===1){
          moved=false;
          const target=e.target.closest(item), origin=this.point(e);
          drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,origin};
          if(target?.classList.contains("mg-node")){
            drag.node=target.dataset.kind+":"+target.dataset.id;drag.initial=shiftFor(this.edits.nodes,drag.node);
          } else if(target) {
            drag.edge=this.edges.get(target.dataset.key);drag.bend=this.prepareBend(drag.edge,origin);
          }
        } else if(pointers.size===2){
          if(moved && (drag?.node || drag?.edge))this.persist();
          const pair=[...pointers.values()];
          pinch={distance:distance(pair),anchor:this.point(center(pair)),scale:this.scale};
          drag=null;moved=true;
          for(const p of pair)this.svg.setPointerCapture(p.pointerId);
        }
      });
      this.svg.addEventListener("pointermove",e=>{
        if(!pointers.has(e.pointerId))return;
        pointers.set(e.pointerId,e);
        if(pinch && pointers.size===2){
          const pair=[...pointers.values()];
          this.zoom((pinch.scale*distance(pair)/Math.max(1,pinch.distance))/this.scale,pinch.anchor);
          const here=this.point(center(pair));
          this.cx+=pinch.anchor.x-here.x;this.cy+=pinch.anchor.y-here.y;this.updateView();
        } else if(drag?.pointer===e.pointerId) {
          if(!moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
          if(!moved){
            moved=true;this.svg.classList.add("mg-dragging");this.svg.setPointerCapture(e.pointerId);
          }
          this.autoFit=false;
          const here=this.point(e),dx=here.x-drag.origin.x,dy=here.y-drag.origin.y;
          if(drag.node)this.moveNode(drag.node,drag.initial.x+dx,drag.initial.y+dy);
          else if(drag.edge)this.moveBend(drag.edge,drag.bend.t,drag.bend.x+dx,drag.bend.y+dy);
          else {this.cx-=dx;this.cy-=dy;this.updateView();}
        }
      });
      const stop=e=>{
        pointers.delete(e.pointerId);
        if(this.svg.hasPointerCapture(e.pointerId))this.svg.releasePointerCapture(e.pointerId);
        if(pointers.size<2)pinch=null;
        if(drag?.pointer===e.pointerId){if(moved && (drag.node||drag.edge))this.persist();drag=null;}
        if(!pointers.size)this.svg.classList.remove("mg-dragging");
      };
      this.svg.addEventListener("pointerup",stop);
      this.svg.addEventListener("pointercancel",stop);
      this.svg.addEventListener("pointerleave",e=>{if(!moved && !pinch)stop(e);});
      this.svg.addEventListener("dblclick",e=>{if(!e.target.closest(item))this.fit();});
    }
  }
  window.MethodGraph={Graph};
})();
