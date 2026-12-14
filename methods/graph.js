/* One persistent SVG map for the aerial manipulation methods atlas. */
(() => {
  "use strict";

  const ns = "http://www.w3.org/2000/svg";
  const colors = ["#276655", "#4b658e", "#865b3c", "#716087", "#236d7d", "#7b564a"];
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

  function roundCorners(points) {
    const path = points.filter(([x,y],i) => !i || x!==points[i-1][0] || y!==points[i-1][1]);
    let d = "M"+path[0].join(",");
    for (let i=1;i<path.length-1;i++) {
      const [x,y]=path[i], prev=path[i-1], next=path[i+1];
      const first=Math.hypot(prev[0]-x,prev[1]-y), last=Math.hypot(next[0]-x,next[1]-y);
      const r=Math.min(11,first/2,last/2);
      d+=" L"+[x+(prev[0]-x)*r/first,y+(prev[1]-y)*r/first].join(",");
      d+=" Q"+[x,y].join(",")+" "+[x+(next[0]-x)*r/last,y+(next[1]-y)*r/last].join(",");
    }
    return d+" L"+path[path.length-1].join(",");
  }

  const groupWidth=238, horizontalGap=63, outer=40, rowGap=59;
  const methodWidth=202, headerHeight=40, methodFont=15, headerFont=16;

  function layoutMap(data,groupMethods,columns,en) {
    const grouped=new Map(data.families.map(f=>[f.id,(data.strategies||[]).filter(s=>s.family===f.id)]));
    const hasStrategies=(data.strategies||[]).length>0;
    const columnWidth=hasStrategies?190:groupWidth;
    const gap=hasStrategies?46:horizontalGap;
    const leafColumns=data.families.reduce((sum,f)=>sum+Math.max(1,grouped.get(f.id).length),0);
    const count=hasStrategies?leafColumns:columns;
    const w=2*outer+count*columnWidth+(count-1)*gap;
    const root={kind:"root",id:"",label:en?"Aerial manipulation":"低空作业机械臂",x:w/2,y:28,w:213,h:37,color:"#264f49"};
    const groups=[],strategies=[],methods=new Map(),dividers=[];
    const width=hasStrategies?174:methodWidth;
    const methodData=new Map(data.methods.map(m=>[m.id,m]));
    let column=0;
    function placeMethods(parent,items) {
      let y=parent.top+parent.h+9;
      for(const m of items) {
        const label=en?m.en:m.zh, lines=wrap(label,width-18,methodFont,560,6);
        const h=Math.max(33,lines.length*(methodFont+2)+8);
        const node={id:m.id,kind:"method",family:parent.family||parent.id,strategy:parent.kind==="strategy"?parent.id:"",
          label,lines,color:parent.color,x:parent.x+4,y:y+h/2,w:width,h,group:parent,row:parent.row,column:parent.column};
        methods.set(m.id,node);parent.children.push(node);y+=h+7;
      }
      parent.bottom=y+3;
    }
    for(const [fi,f] of data.families.entries()) {
      const subgroups=grouped.get(f.id), span=Math.max(1,subgroups.length);
      const center=column+(span-1)/2, row=hasStrategies?0:Math.floor(column/columns);
      const leftColumn=hasStrategies?column:column%columns;
      const x=outer+columnWidth/2+(hasStrategies?center:leftColumn)*(columnWidth+gap);
      const top=row?dividers[row-1].bottom+rowGap:77;
      const color=colors[fi%colors.length], label=en?f.en:f.zh;
      const lines=wrap(label,columnWidth-22,headerFont,700,4),h=Math.max(headerHeight,lines.length*(headerFont+2)+12);
      const group={id:f.id,kind:"family",label,lines,color,x,y:top+h/2,w:columnWidth,h,top,row,column:leftColumn,children:[]};
      groups.push(group);
      if(subgroups.length) {
        const subTop=top+h+19;
        for(const [si,item] of subgroups.entries()) {
          const sx=outer+columnWidth/2+(column+si)*(columnWidth+gap);
          const name=en?item.en:item.zh, rows=wrap(name,columnWidth-18,methodFont,700,5);
          const sh=Math.max(36,rows.length*(methodFont+2)+12);
          const sub={id:item.id,kind:"strategy",family:f.id,label:name,lines:rows,color,x:sx,y:subTop+sh/2,
            w:columnWidth,h:sh,top:subTop,row,column:column+si,children:[]};
          placeMethods(sub,item.methods.map(id=>methodData.get(id)).filter(Boolean));
          strategies.push(sub);group.children.push(sub);
        }
        group.bottom=Math.max(...group.children.map(s=>s.bottom));
      } else placeMethods(group,groupMethods.get(f.id));
      if(!dividers[row])dividers[row]={top,bottom:group.bottom};
      else dividers[row].bottom=Math.max(dividers[row].bottom,group.bottom);
      column+=span;
    }
    return {w,h:dividers.at(-1).bottom+32,root,groups,strategies,methods,dividers,columns:count};
  }

  function getLane(pool,key,lo,hi) {
    const lanes=pool.get(key) || [];
    let n=lanes.findIndex(parts=>parts.every(([a,b])=>hi+4<a || lo>b+4));
    if(n<0){n=lanes.length;lanes.push([]);}
    lanes[n].push([lo,hi]);
    pool.set(key,lanes);
    return n;
  }

  // Each method has explicit attachment points on either side. Vertical routes
  // stay in the gutters. Long horizontal connections use the space between
  // rows, so no line runs across another method label.
  function wirePaths(layout,links) {
    const top=layout.dividers[0].top, bounds=layout.dividers;
    const routes=links.map(row=>({a:layout.methods.get(row.a),b:layout.methods.get(row.b),row}));
    const ports=new Map(), sides=new Map();
    function side(node,sign){return node.column+"|"+sign;}
    function addPort(r,node,peer,sign,end) {
      const key=node.id+"|"+sign;
      if (!ports.has(key)) ports.set(key,[]);
      ports.get(key).push({r,node,peer,sign,end});
    }
    routes.forEach(r=>{
      const {a,b}=r;
      if(a.column===b.column) {
        const left=sides.get(side(a,-1))||0,right=sides.get(side(a,1))||0;
        const sign=(a.column===0 && right+1>=left) || (a.column!==layout.columns-1 && left<right) ? -1 : 1;
        // The outer edge of the last group is also an uncrowded routing lane.
        r.from=r.to=sign;
        sides.set(side(a,sign),(sides.get(side(a,sign))||0)+1);
      } else {
        r.from=Math.sign(b.column-a.column);r.to=-r.from;
      }
      addPort(r,a,b,r.from,"start");addPort(r,b,a,r.to,"end");
    });
    for(const entries of ports.values()) {
      entries.sort((a,b)=>a.peer.y-b.peer.y || a.peer.column-b.peer.column || a.peer.id.localeCompare(b.peer.id));
      entries.forEach(({r,node,sign,end},i)=>{
        const spread=Math.min(node.h-10,(entries.length-1)*7.5);
        const delta=entries.length>1?(i/(entries.length-1)-.5)*spread:0;
        r[end]=[node.x+sign*node.w/2,node.y+delta];
      });
    }
    const vertical=new Map(), horizontal=new Map();
    function rail(node,sign,offset) {
      // First tracks sit just outside each group; the two edges of a shared
      // gutter have their own tracks. The outer gutters also take fan-out.
      return node.group.x+sign*(node.group.w/2+7+offset);
    }
    const longRoutes=routes.filter(r=>r.a.column===r.b.column || Math.abs(r.a.column-r.b.column)>1)
      .sort((a,b)=>Math.abs(a.a.y-a.b.y)-Math.abs(b.a.y-b.b.y));
    for(const r of longRoutes) {
      const [x1,y1]=r.start,[x2,y2]=r.end;
      if(r.a.column===r.b.column) {
        r.lanes=[getLane(vertical,side(r.a,r.from),Math.min(y1,y2),Math.max(y1,y2))];
        continue;
      }
      // Use the nearest clear row boundary. Between two rows there is exactly
      // one such channel. For two nodes in one row, select its nearer edge.
      const above=Math.min(r.a.row,r.b.row), below=Math.max(r.a.row,r.b.row);
      let band=below;
      if(above===below) {
        const row=bounds[above], mean=midpoint(y1,y2);
        band=mean-row.top <= row.bottom-mean ? above : above+1;
      }
      const center=band===0 ? top-20 : band===bounds.length ? bounds.at(-1).bottom+15
        : midpoint(bounds[band-1].bottom,bounds[band].top);
      r.band=band;
      r.horizontalLane=getLane(horizontal,band,Math.min(x1,x2),Math.max(x1,x2));
      r.lanes=[getLane(vertical,side(r.a,r.from),Math.min(y1,center),Math.max(y1,center)),
        getLane(vertical,side(r.b,r.to),Math.min(y2,center),Math.max(y2,center))];
      r.bridge=center;
    }
    for(const r of routes) {
      const [x1,y1]=r.start,[x2,y2]=r.end;
      if(!r.lanes) {
        const dx=x2-x1;
        // Adjacent columns share a clear gutter over the full height, including
        // at the boundary between two rows.
        r.d="M"+[x1,y1]+" C"+[x1+dx*.64,y1]+" "+[x2-dx*.64,y2]+" "+[x2,y2];
        continue;
      }
      const offset=(node,sign,track)=>{
        const n=vertical.get(side(node,sign)).length;
        return track*Math.min(5,18/Math.max(1,n-1));
      };
      const l1=rail(r.a,r.from,offset(r.a,r.from,r.lanes[0]));
      if(r.lanes.length===1) {r.d=roundCorners([[x1,y1],[l1,y1],[l1,y2],[x2,y2]]);continue;}
      const l2=rail(r.b,r.to,offset(r.b,r.to,r.lanes[1]));
      const n=horizontal.get(r.band).length;
      const diff=Math.min(5,(r.band===0 || r.band===bounds.length ? 16:34)/Math.max(1,n-1));
      const y=r.bridge+(r.horizontalLane-(n-1)/2)*diff;
      r.d=roundCorners([[x1,y1],[l1,y1],[l1,y],[l2,y],[l2,y2],[x2,y2]]);
    }
    return routes;
  }
  function hierarchyPaths(layout) {
    const routes=[], root=layout.root;
    function connectChildren(parent) {
      for(const [i,child] of parent.children.entries()) {
        if(child.kind==="strategy") {
          const x=parent.x+((i+.5)/parent.children.length-.5)*parent.w*.7;
          const bottom=parent.y+parent.h/2, top=child.y-child.h/2, center=midpoint(bottom,top);
          routes.push({a:parent,b:child,d:"M"+[x,bottom]+" C"+[x,center]+" "+[child.x,center]+" "+[child.x,top]});
          connectChildren(child);
          continue;
        }
        const left=parent.x-parent.w/2, gap=18/(parent.children.length+1);
        const lane=left+3+(parent.children.length-1-i)*gap;
        const top=parent.y+parent.h/2, targetX=child.x-child.w/2+25, targetY=child.y-child.h/2;
        routes.push({a:parent,b:child,d:roundCorners([[lane,top],[lane,targetY-4],[targetX,targetY-4],[targetX,targetY]])});
      }
    }
    for(const [i,f] of layout.groups.entries()) {
      const x=root.x+((i+.5)/layout.groups.length-.5)*root.w*.74, y=root.y+root.h/2;
      const top=f.y-f.h/2, center=midpoint(y,top);
      routes.push({a:root,b:f,d:"M"+[x,y]+" C"+[x,center+5]+" "+[f.x,center-5]+" "+[f.x,top]});
      connectChildren(f);
    }
    return routes;
  }
  function nodeShape(n) {
    const g=svgEl("g",{class:"mg-node mg-"+n.kind,role:"button",tabindex:"0",focusable:"true",
      "data-id":n.id,"data-kind":n.kind,"aria-label":n.label,
      transform:"translate("+(n.x-n.w/2)+","+(n.y-n.h/2)+")"});
    g.style.setProperty("--node-color",n.color);
    if (n.family) g.dataset.family=n.family;
    if (n.strategy) g.dataset.strategy=n.strategy;
    g.append(svgEl("title",{},n.label));
    g.append(svgEl("rect",{class:"mg-box",width:n.w,height:n.h,rx:n.kind==="root"?n.h/2:n.kind==="method"?6:8}));
    const fontSize=n.kind==="family"?headerFont:n.kind==="root"?16:methodFont;
    const rows=n.lines||[n.label], centered=n.kind!=="method";
    const lines=svgEl("text",{class:"mg-label","font-size":fontSize,"font-weight":n.kind==="method"?560:700,
      "text-anchor":centered?"middle":"start"});
    const x=centered ? n.w/2 : 9, step=fontSize+2;
    rows.forEach((row,i)=>lines.append(svgEl("tspan",{x,y:n.h/2-(rows.length-1)*step/2+fontSize*.33+i*step},row)));
    g.append(lines);
    return g;
  }

  function edgeShape(route,en,structural) {
    const {a,b}=route;
    const key=structural ? "h:"+a.id+"|"+b.id : pairKey(a.id,b.id);
    const caption=structural ? a.label+" → "+b.label : [a.label+" ↔ "+b.label,
      route.row.kind==="comparison"?(en?"Method comparison":"方法对照"):(en?"Used together":"组合使用"),
      en?route.row.en:route.row.zh].join(" · ");
    const g=svgEl("g",{class:structural?"mg-hierarchy":"mg-association",tabindex:"0",role:"button",focusable:"true",
      "aria-label":caption,"data-key":key,"data-a":a.id,"data-b":b.id,"data-kind":structural?"hierarchy":"method"});
    if(structural)g.style.setProperty("--node-color",b.color);
    else {g.dataset.count="1";g.dataset.relationType=route.row.kind;}
    g.append(svgEl("title",{},caption),svgEl("path",{class:structural?"mg-edge mg-branch mg-wire":"mg-edge is-cross mg-wire",d:route.d}),
      svgEl("path",{class:"mg-wire-target",d:route.d}));
    return g;
  }

  const storageKey="uam-atlas-layout-v1";
  const itemSelector=".mg-association,.mg-hierarchy,.mg-node";
  const nodeKey=(node)=>node.kind+":"+node.id;
  const shiftFor=(store,key)=>store.get(key)||{x:0,y:0};
  function readLayout(signature,previousSignature,validNodeKeys,validEdgeKeys) {
    const nodes=new Map(), edges=new Map();
    try {
      const saved=JSON.parse(localStorage.getItem(storageKey));
      if(saved?.signature===signature || saved?.signature===previousSignature) {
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
        this.signature=previous+(ancestry?"|strategies="+ancestry:"");
        const nodeKeys=new Set(["root:",...data.families.map(f=>"family:"+f.id),...data.methods.map(m=>"method:"+m.id),...[...this.strategies.keys()].map(id=>"strategy:"+id)]);
        const edgeKeys=new Set([...data.links.map(r=>pairKey(r.a,r.b)),...data.families.map(f=>"h:|"+f.id),
          ...data.methods.map(m=>"h:"+(this.methodStrategies.get(m.id)||m.family)+"|"+m.id),
          ...[...this.strategies.values()].map(s=>"h:"+s.family+"|"+s.id)]);
        this.edits=readLayout(this.signature,previous,nodeKeys,edgeKeys);
      }
      this.state=state;
      const size=this.svg.getBoundingClientRect(), en=!!state.english;
      // The same column arrangement is preserved when rotating a phone or
      // switching language, so customized geometry remains recognizable.
      const columns=Math.min(3,data.families.length);
      if(fresh || this.layoutKey!==en) {
        const focused=this.svg.contains(document.activeElement)?document.activeElement.closest(itemSelector):null;
        this.layoutKey=en;
        const layout=layoutMap(data,this.groupMethods,columns,en);
        this.layout=layout;
        this.svg.setAttribute("aria-label",en?"Aerial manipulation learning methods and connections":"低空作业机械臂学习方法及其关联总图");
        const nodes=svgEl("g",{class:"mg-nodes"});
        const branches=svgEl("g",{class:"mg-edges"});
        const wires=svgEl("g",{class:"mg-associations"});
        this.shapes=new Map();this.edges=new Map();this.incident=new Map();
        for(const n of [layout.root,...layout.groups,...layout.strategies,...layout.methods.values()]) {
          const el=nodeShape(n),key=nodeKey(n);
          this.shapes.set(key,{n,el});this.incident.set(key,[]);nodes.append(el);
        }
        this.svg.replaceChildren(branches,wires,nodes);
        const register=(route,structural)=>{
          const g=edgeShape(route,en,structural);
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
      if(this.edits.nodes.size || this.edits.edges.size) {
        left=Infinity;top=Infinity;right=-Infinity;bottom=-Infinity;
        const include=(x,y,x2,y2)=>{left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x2);bottom=Math.max(bottom,y2);};
        for(const [key,{n}] of this.shapes){
          const o=shiftFor(this.edits.nodes,key);
          include(n.x+o.x-n.w/2,n.y+o.y-n.h/2,n.x+o.x+n.w/2,n.y+o.y+n.h/2);
        }
        for(const e of this.edges.values()){
          const b=e.path.getBBox();include(b.x,b.y,b.x+b.width,b.y+b.height);
        }
        left-=24;top-=24;right+=24;bottom+=24;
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
