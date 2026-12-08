/* Interactive SVG renderer for the aerial manipulation field atlas. */
(() => {
  "use strict";

  const ns = "http://www.w3.org/2000/svg";
  const colors = ["#397159", "#536f96", "#875f39", "#336f83", "#78618a", "#39766b", "#8b6537", "#545f96", "#865c61"];
  const measure = document.createElement("canvas").getContext("2d");
  const font = 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
  const settings = {
    hardware: ["真机", "Hardware"], mixed: ["仿真与真机", "Sim + hardware"],
    simulation: ["仿真", "Simulation"], fielddata: ["实采数据", "Field data"]
  };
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
  function lineBetween(source, target, dir) {
    if (dir === "vertical") {
      const y1 = source.y + source.h / 2, y2 = target.y - target.h / 2;
      return "M" + source.x + "," + y1 + " C" + source.x + "," + (y1+y2)/2
        + " " + target.x + "," + (y1+y2)/2 + " " + target.x + "," + y2;
    }
    const sign = target.x < source.x ? -1 : 1;
    const x1 = source.x + sign * source.w/2, x2 = target.x - sign * target.w/2;
    const gap = (x2 - x1) * 0.63;
    return "M"+x1+","+source.y+" C"+(x1+gap)+","+source.y+" "+(x2-gap)+","+target.y+" "+x2+","+target.y;
  }

  class Graph {
    constructor(svg, onSelect) {
      this.svg = svg;
      this.onSelect = onSelect;
      this.scale = 1;
      this.widthSeen = 0;
      this.svg.classList.add("method-graph");
      this.svg.setAttribute("role", "group");
      this.svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      this.installInputs();
      if ("ResizeObserver" in window) {
        this.observer = new ResizeObserver(() => {
          const w = Math.round(this.svg.getBoundingClientRect().width);
          if (w > 0 && Math.abs(w - this.widthSeen) > 1 && this.data) this.refresh();
        });
        this.observer.observe(svg);
      } else {
        window.addEventListener("resize", () => this.refresh());
      }
    }
    index(data) {
      this.data = data;
      this.families = new Map(data.families.map(f => [f.id, f]));
      this.methods = new Map(data.methods.map(m => [m.id, m]));
      this.papers = new Map(data.papers.map(p => [p.id, p]));
      this.familyMethods = new Map(data.families.map(f => [f.id, data.methods.filter(m => m.family === f.id)]));
      this.paperMethods = new Map(data.papers.map(p => [p.id, data.methods.filter(m => m.papers.includes(p.id))]));
      this.palette = new Map(data.families.map((f,i) => [f.id,colors[i % colors.length]]));
    }
    render(data, state) {
      if (this.data !== data) this.index(data);
      this.state = state;
      const en = !!state.english;
      this.svg.setAttribute("aria-label", en ? "Interactive aerial manipulation method graph" : "低空作业机械臂交互方法图谱");
      const size = this.svg.getBoundingClientRect();
      this.widthSeen = Math.round(size.width);
      const compact = size.width > 0 && size.width < 560;
      const W = compact ? Math.max(284,Math.round(size.width)) : 700;
      const root = {kind:"root",id:"",label:en ? "Aerial manipulation" : "低空作业机械臂", sub:en ? "Method atlas" : "领域方法图谱",color:"#205943"};
      const familyNode = f => ({
        kind:"family",id:f.id,label:en ? f.en:f.zh,color:this.palette.get(f.id),
        sub: en ? this.familyMethods.get(f.id).length+" methods" : this.familyMethods.get(f.id).length+" 种方法"
      });
      const methodNode = m => ({
        kind:"method",id:m.id,label:en ? m.en:m.zh,color:this.palette.get(m.family),
        sub:en ? m.papers.length+(m.papers.length === 1 ? " paper" : " papers") : m.papers.length+" 篇论文"
      });
      const paperNode = (p,f) => ({
        kind:"paper",id:p.id,label:en ? p.title:p.zh,color:this.palette.get(f.id),
        sub:p.year+" · "+(settings[p.setting]?.[en?1:0] || p.setting)
      });

      let method = this.methods.get(state.methodId);
      if (state.kind === "method") method = this.methods.get(state.id);
      if (state.kind === "paper" && !method?.papers.includes(state.id)) {
        const owners = this.paperMethods.get(state.id) || [];
        method = owners.find(m => m.family === state.familyId) || owners[0];
      }
      let family = this.families.get(state.kind === "family" ? state.id : state.familyId);
      if (method && (state.kind === "method" || state.kind === "paper")) family = this.families.get(method.family);
      let focus = root, children, ancestors = [];
      if ((state.kind === "method" || state.kind === "paper") && method && family) {
        focus = methodNode(method);
        ancestors = [root,familyNode(family)];
        children = method.papers.map(id => paperNode(this.papers.get(id),family));
        if (state.showLinks) {
          for (const link of data.links) {
            const other = link.a === method.id ? link.b : link.b === method.id ? link.a : "";
            if (!other) continue;
            const m = this.methods.get(other), child = methodNode(m);
            child.relation = true;
            child.sub = en ? "Related method" : "关联方法";
            child.relationLabel = en ? link.en : link.zh;
            children.push(child);
          }
        }
      } else if (state.kind === "family" && family) {
        focus = familyNode(family);
        ancestors = [root];
        children = this.familyMethods.get(family.id).map(methodNode);
      } else {
        children = data.families.map(familyNode);
      }
      const topology = [W,focus.kind,focus.id,children.map(c=>c.id).join(",")].join("|");
      const layout = compact ? this.compactLayout(W,focus,ancestors,children) : this.wideLayout(W,focus,ancestors,children);
      const priorFocus = this.svg.contains(document.activeElement) ? document.activeElement.closest(".mg-node") : null;
      this.svg.classList.toggle("mg-compact",compact);
      this.svg.style.setProperty("--mg-ideal-height",layout.h+"px");
      const edges = svgEl("g",{"class":"mg-edges","aria-hidden":"true"});
      for (const edge of layout.edges) {
        const path = svgEl("path",{"class":"mg-edge"+(edge.cross?" is-cross":"")+(edge.ancestor?" is-ancestor":""),d:edge.d});
        if (edge.color) path.style.setProperty("--node-color",edge.color);
        edges.append(path);
      }
      const nodes = svgEl("g",{"class":"mg-nodes"});
      for (const n of layout.nodes) nodes.append(this.nodeShape(n,state,focus));
      this.svg.replaceChildren(edges,nodes);
      this.bounds = {w:W,h:layout.h};
      if (this.topology !== topology) this.fit();
      else this.updateView();
      this.topology = topology;
      if (priorFocus) {
        const target = [...nodes.children].find(el=>el.dataset.kind === priorFocus.dataset.kind && el.dataset.id === priorFocus.dataset.id)
          || nodes.querySelector(".is-selected");
        target?.focus({preventScroll:true});
      }
    }
    wideLayout(w, focus, ancestors, children) {
      const rowCount = Math.ceil(children.length/2);
      const childW = 215;
      const firstY = ancestors.length ? 144 : 68;
      const spacing = focus.kind === "method" ? 90 : 79;
      const fanH = Math.max(2,rowCount-1)*spacing;
      const middle = firstY + fanH/2;
      Object.assign(focus,{x:w/2,y:middle,w:163,h:80});
      const edges = [], nodes = [];
      for (let i=0; i<ancestors.length; i++) {
        const node = ancestors[i];
        Object.assign(node,{x:w/2,y:30+i*53,w:169,h:40,small:true});
        nodes.push(node);
        if (i) edges.push({d:lineBetween(ancestors[i-1],node,"vertical"),ancestor:true});
      }
      if (ancestors.length) edges.push({d:lineBetween(ancestors[ancestors.length-1],focus,"vertical"),ancestor:true});
      nodes.push(focus);
      for (let i=0; i<children.length; i++) {
        const node = children[i];
        // Balance both sides while preserving reading order within each column.
        const left = i < rowCount;
        const rows = left ? rowCount : children.length-rowCount;
        const row = left ? i : i-rowCount;
        const y = rows <= 1 ? middle : middle + (row-(rows-1)/2)*spacing;
        Object.assign(node,{x:left ? 14+childW/2 : w-14-childW/2, y, w:childW, h:node.kind==="paper" ? 72 : 65});
        edges.push({d:lineBetween(focus,node),cross:node.relation,color:node.color});
        nodes.push(node);
      }
      return {nodes, edges, h:firstY + fanH + (focus.kind === "method" ? 54 : 48)};
    }
    compactLayout(w, focus, ancestors, children) {
      const half = w/2, gap=12, inset=6;
      const column = Math.floor(half-inset-gap);
      const nodes = [],edges = [];
      for (let i=0;i<ancestors.length;i++) {
        const n = ancestors[i];
        Object.assign(n,{x:half,y:21+i*44,w:Math.min(200,w-48),h:34,small:true});
        if(i) edges.push({d:lineBetween(ancestors[i-1],n,"vertical"),ancestor:true});
        nodes.push(n);
      }
      const top=ancestors.length*44+39;
      Object.assign(focus,{x:half,y:top,w:Math.min(247,w-50),h:60});
      if(ancestors.length) edges.push({d:lineBetween(ancestors[ancestors.length-1],focus,"vertical"),ancestor:true});
      nodes.push(focus);
      const hChild = 74, step=hChild+10, start=top+focus.h/2 + 20 + hChild/2;
      const rows=Math.ceil(children.length/2);
      const lastY=start+(rows-1)*step;
      edges.push({d:"M"+half+","+(top+focus.h/2)+" V"+lastY,ancestor:true});
      for(let i=0;i<children.length;i++) {
        const n=children[i],left=i%2===0,y=start+Math.floor(i/2)*step;
        Object.assign(n,{x:left ? inset+column/2 : w-inset-column/2, y,w:column,h:hChild});
        edges.push({d:"M"+half+","+y+" H"+(left ? half-gap : half+gap),cross:n.relation,color:n.color});
        nodes.push(n);
      }
      return {nodes,edges,h:lastY+hChild/2+14};
    }
    nodeShape(n,state,focus) {
      const selected = state.kind === n.kind && (n.kind==="root" || state.id===n.id);
      const matches = state.matches;
      const dim = matches && n.kind!=="root" && !matches.has(n.id) && !matches.has(n.kind+":"+n.id);
      const names = ["mg-node","mg-"+n.kind];
      if (n===focus) names.push("is-hub");
      if (n.small) names.push("is-ancestor");
      if (n.relation) names.push("is-relation");
      if (selected) names.push("is-selected");
      if (dim && !selected) names.push("is-muted");
      const group = svgEl("g",{"class":names.join(" "),"data-kind":n.kind,"data-id":n.id,role:"button",tabindex:"0",focusable:"true",
        "aria-label":n.label+", "+n.sub,transform:"translate("+(n.x-n.w/2)+" "+(n.y-n.h/2)+")"});
      if (selected) group.setAttribute("aria-current","true");
      group.style.setProperty("--node-color",n.color);
      group.append(svgEl("title",{},n.label+" · "+n.sub+(n.relationLabel ? "\n"+n.relationLabel : "")));
      group.append(svgEl("rect",{"class":"mg-box",width:n.w,height:n.h,rx:n.small?7:9}));
      if (n.kind!=="root" && !n.small) {
        group.append(svgEl("rect",{"class":"mg-mark",x:1.5,y:10,width:3,height:n.h-20,rx:1.5}));
      }
      const smallWidth=n.w<168;
      const size = n.small ? 11.8 : n.kind==="paper" ? 12.5 : smallWidth ? 13 : 14;
      const weight = n.small ? 560 : 650;
      const pad = n.small ? 8 : 11;
      const lineHeight = size+3;
      const maxLines = n.small ? 2 : (n.kind==="paper" || n.h>=72 ? 3 : 2);
      const rows = wrap(n.label,n.w-pad*2-2,size,weight,maxLines);
      const subHeight=n.small ? 0 : 15;
      const center=n.kind==="root" || n.small || n===focus;
      const textX=center ? n.w/2 : pad+2;
      const textAnchor=center ? "middle" : "start";
      const titleHeight=rows.length*lineHeight;
      const firstY=(n.h-titleHeight-subHeight)/2+size;
      rows.forEach((r,i)=>group.append(svgEl("text",{"class":"mg-label",x:textX,y:firstY+i*lineHeight,
        "text-anchor":textAnchor,"font-size":size,"font-weight":weight},r)));
      if (!n.small) group.append(svgEl("text",{"class":"mg-meta",x:textX,y:firstY+(rows.length-1)*lineHeight+16,"text-anchor":textAnchor},n.sub));
      return group;
    }
    refresh() { if (this.data && this.state) this.render(this.data,this.state); }
    fit() {
      if (!this.bounds) return;
      this.scale=1;
      this.cx=this.bounds.w/2;
      this.cy=this.bounds.h/2;
      this.updateView();
    }
    updateView() {
      const w=this.bounds.w/this.scale,h=this.bounds.h/this.scale;
      this.svg.setAttribute("viewBox",[this.cx-w/2,this.cy-h/2,w,h].map(v=>v.toFixed(3)).join(" "));
      this.svg.classList.toggle("mg-zoomed",this.scale>1.01);
      this.svg.dispatchEvent(new CustomEvent("methodgraphview",{detail:{scale:this.scale}}));
    }
    zoom(factor,anchor) {
      if (!this.bounds) return;
      const newScale = Math.min(4,Math.max(.65,this.scale*factor));
      if (anchor) {
        const ratio=this.scale/newScale;
        this.cx=anchor.x+(this.cx-anchor.x)*ratio;
        this.cy=anchor.y+(this.cy-anchor.y)*ratio;
      }
      this.scale=newScale;
      this.updateView();
    }
    point(e) {
      const ctm=this.svg.getScreenCTM();
      if (!ctm) return {x:this.cx,y:this.cy};
      const pt=this.svg.createSVGPoint();
      pt.x=e.clientX;pt.y=e.clientY;
      return pt.matrixTransform(ctm.inverse());
    }
    installInputs() {
      let drag=null, suppressClick=false;
      const activate = n => this.onSelect(n.dataset.kind,n.dataset.id);
      this.svg.addEventListener("click",e=>{
        if (suppressClick) {suppressClick=false;return;}
        const n=e.target.closest(".mg-node");
        if(n) activate(n);
      });
      this.svg.addEventListener("keydown",e=>{
        const n=e.target.closest(".mg-node");
        if(n && (e.key==="Enter" || e.key===" ")) {e.preventDefault(); activate(n);return;}
        if(e.key==="+" || e.key==="=") {e.preventDefault();this.zoom(1.2);}
        if(e.key==="-") {e.preventDefault();this.zoom(1/1.2);}
        if(e.key==="0") {e.preventDefault();this.fit();}
      });
      this.svg.addEventListener("wheel",e=>{
        if (!this.bounds) return;
        // Leave ordinary vertical page scrolling to the browser on narrow screens.
        if (this.svg.classList.contains("mg-compact") && !(e.ctrlKey||e.metaKey)) return;
        e.preventDefault();
        this.zoom(Math.exp(-Math.sign(e.deltaY)*.10),this.point(e));
      },{passive:false});
      this.svg.addEventListener("pointerdown",e=>{
        if (e.button!==0 || !e.isPrimary || !this.bounds) return;
        suppressClick=false;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,origin:this.point(e),moved:false};
      });
      this.svg.addEventListener("pointermove",e=>{
        if(!drag || e.pointerId!==drag.id) return;
        if(!drag.moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5) return;
        if(!drag.moved){
          drag.moved=true;
          this.svg.classList.add("mg-dragging");
          this.svg.setPointerCapture(e.pointerId);
        }
        const here=this.point(e);
        this.cx+=drag.origin.x-here.x;
        this.cy+=drag.origin.y-here.y;
        this.updateView();
      });
      const stop=e=>{
        if(!drag || e.pointerId!==drag.id) return;
        suppressClick=drag.moved;
        drag=null;
        this.svg.classList.remove("mg-dragging");
        if(this.svg.hasPointerCapture(e.pointerId)) this.svg.releasePointerCapture(e.pointerId);
      };
      this.svg.addEventListener("pointerup",stop);
      this.svg.addEventListener("pointercancel",stop);
      this.svg.addEventListener("pointerleave",e=>{if(drag && !drag.moved) stop(e);});
      this.svg.addEventListener("dblclick",e=>{if(!e.target.closest(".mg-node")) this.fit();});
    }
  }
  window.MethodGraph = {Graph};
})();
