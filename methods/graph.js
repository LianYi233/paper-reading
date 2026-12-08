/* Interactive SVG renderer for the aerial manipulation field atlas. */
(() => {
  "use strict";

  const ns = "http://www.w3.org/2000/svg";
  const colors = ["#397159", "#536f96", "#875f39", "#336f83", "#78618a", "#39766b", "#8b6537", "#545f96", "#865c61", "#446b71"];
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

  const pairKey = (kind,a,b) => kind + ":" + [a,b].sort().join("|");
  const mid = (a,b) => (a+b)/2;

  // Round orthogonal routes in the clear channels beside and between cards.
  function roundedRoute(points) {
    const path = points.filter(([x,y],i) => !i || x!==points[i-1][0] || y!==points[i-1][1]);
    let d = "M"+path[0].join(",");
    for (let i=1;i<path.length-1;i++) {
      const [x,y]=path[i], before=path[i-1], after=path[i+1];
      const first=Math.hypot(before[0]-x,before[1]-y);
      const last=Math.hypot(after[0]-x,after[1]-y);
      const r=Math.min(13,first/2,last/2);
      const enter=[x+(before[0]-x)*r/first,y+(before[1]-y)*r/first];
      const leave=[x+(after[0]-x)*r/last,y+(after[1]-y)*r/last];
      d+=" L"+enter.join(",")+" Q"+x+","+y+" "+leave.join(",");
    }
    return d+" L"+path[path.length-1].join(",");
  }

  function indexAssociations(data,methods) {
    const pairs=new Map();
    for (const row of data.links) {
      const a=methods.get(row.a).family,b=methods.get(row.b).family;
      if (a===b) continue;
      const key=pairKey("family",a,b);
      if (!pairs.has(key)) pairs.set(key,{a,b,kind:"family",rows:[]});
      pairs.get(key).rows.push(row);
    }
    return [...pairs.values()];
  }

  // Preview up to three external methods. Prefer peers connecting several children,
  // then different local endpoints. Selecting a child exposes its entire neighborhood.
  function externalPreview(rows,localIDs) {
    const peers=new Map();
    for (const row of rows) {
      const a=localIDs.has(row.a), b=localIDs.has(row.b);
      if (a===b) continue;
      const peer=a ? row.b:row.a, local=a ? row.a:row.b;
      if (!peers.has(peer)) peers.set(peer,[]);
      peers.get(peer).push(local);
    }
    const covered=new Set(), result=[];
    while (peers.size && result.length<3) {
      const ranked=[...peers].sort((a,b) => {
        const fresh=ids=>ids.filter(id=>!covered.has(id)).length;
        return fresh(b[1])-fresh(a[1]) || b[1].length-a[1].length || a[0].localeCompare(b[0]);
      });
      const [peer,local]=ranked[0];
      result.push(peer);
      for (const id of local) covered.add(id);
      peers.delete(peer);
    }
    return result;
  }

  // Cards use a pair of vertical columns. Spread ports by neighbor position so
  // separate associations remain traceable and individually selectable.
  function associationPaths(layout, relations, focus, width, compact) {
    const byId=new Map(layout.nodes.map(n=>[n.id,n]));
    const side=n=>n.x<width/2 ? -1:1;
    const pairs=relations.map(rel=>({...rel,u:byId.get(rel.a),v:byId.get(rel.b)}))
      .filter(r=>r.u && r.v);
    const ports=new Map();
    function register(r,n,other) {
      const sameSide=side(n)===side(other) && other!==focus && n!==focus;
      const outward = sameSide ? side(n) : Math.sign(other.x-n.x);
      const key=n.id+"|"+outward;
      if (!ports.has(key)) ports.set(key,[]);
      ports.get(key).push({r,n,other,outward});
    }
    for (const r of pairs) {register(r,r.u,r.v); register(r,r.v,r.u);}
    for (const entries of ports.values()) {
      entries.sort((a,b)=>a.other.y-b.other.y || a.other.id.localeCompare(b.other.id));
      entries.forEach(({r,n,outward},i)=>{
        const spread=Math.min(0.62*n.h,8.2*(entries.length-1));
        const offset=entries.length>1 ? (i/(entries.length-1)-0.5)*spread : 0;
        const port=[n.x+outward*n.w/2,n.y+offset];
        if (n===r.u) r.start=port; else r.end=port;
      });
    }
    const centerCards=layout.nodes.filter(n=>n.x===width/2);
    const usedBridges=[],sideLanes={left:[],right:[]};
    const calls=pairs.filter(r=>r.u!==focus && r.v!==focus);
    // Short links get first choice of a nearby channel.
    calls.sort((a,b)=>Math.abs(a.u.y-a.v.y)-Math.abs(b.u.y-b.v.y) || a.a.localeCompare(b.a));
    calls.forEach((r,i)=>{
      const [x1,y1]=r.start,[x2,y2]=r.end;
      if (side(r.u)===side(r.v)) {
        const lanes=side(r.u)<0?sideLanes.left:sideLanes.right;
        const low=Math.min(y1,y2)-6,high=Math.max(y1,y2)+6;
        let track=lanes.findIndex(busy=>busy.every(([lo,hi])=>high<lo || low>hi));
        if (track<0) {track=lanes.length;lanes.push([]);}
        lanes[track].push([low,high]); r.track=track;
        return;
      }
      const yGoal=mid(y1,y2);
      let bridge=yGoal, best=Infinity;
      for (let y=10;y<layout.h-8;y+=4) {
        if (centerCards.some(n=>Math.abs(y-n.y)<n.h/2+10)) continue;
        const traffic=usedBridges.reduce((n,b)=>n+Math.max(0,9-Math.abs(y-b))*7,0);
        const cost=Math.abs(y-yGoal)+traffic;
        if (cost<best) {best=cost;bridge=y;}
      }
      usedBridges.push(bridge);
      const sign=Math.sign(x2-x1), room=Math.min(29,Math.abs(x2-x1)/4);
      const bend=compact ? Math.min(room,5+(i%3)*2) : Math.min(room,10+(i%5)*3);
      const c1=x1+sign*bend,c2=x2-sign*bend;
      r.d=roundedRoute([[x1,y1],[c1,y1],[c1,bridge],[c2,bridge],[c2,y2],[x2,y2]]);
      r.badge=[mid(c1,c2),bridge];
    });
    for (const r of pairs) {
      const [x1,y1]=r.start,[x2,y2]=r.end;
      if (r.u===focus || r.v===focus) {
        const target = r.u===focus ? r.v : r.u;
        const childY = r.u===focus ? y2:y1;
        if (compact) {
          // The focus sits above a two-column list. Use a short independent
          // channel next to the hierarchy trunk to reach the related method.
          const s=side(target), rail=width/2+s*6;
          const start=focus.y+focus.h/2,end=target.x-s*target.w/2;
          r.d=roundedRoute([[rail,start],[rail,childY],[end,childY]]);
        } else {
          const gap=(x2-x1)*.6;
          r.d="M"+x1+","+y1+" C"+(x1+gap)+","+y1+" "+(x2-gap)+","+y2+" "+x2+","+y2;
        }
      } else if (r.track!==undefined) {
        const s=side(r.u), lanes=s<0?sideLanes.left:sideLanes.right;
        const edge=s<0?Math.min(x1,x2):width-Math.max(x1,x2);
        const step=Math.min(compact?4.5:7,Math.max(0,(edge-9)/lanes.length));
        const dist=Math.min(edge-3,7+(r.track+0.5)*step);
        const rail=s<0?edge-dist:width-edge+dist;
        r.d=roundedRoute([[x1,y1],[rail,y1],[rail,y2],[x2,y2]]);
        r.badge=[rail,mid(y1,y2)];
      }
      r.key=pairKey(r.kind,r.a,r.b);
    }
    return pairs;
  }

  class Graph {
    constructor(svg, onSelect, onRelation) {
      this.svg = svg;
      this.onSelect = onSelect;
      this.onRelation = onRelation;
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
      this.familyPairs=indexAssociations(data,this.methods);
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
      let focus = root, children, ancestors = [], relations = [];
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
        if (state.showLinks) {
          const localIDs=new Set(children.map(n=>n.id));
          for (const id of externalPreview(data.links,localIDs)) {
            const m=this.methods.get(id), other=methodNode(m), owner=this.families.get(m.family);
            other.relation=true;
            other.sub=en ? owner.en : owner.zh;
            children.push(other);
          }
        }
      } else {
        children = data.families.map(familyNode);
      }
      if (state.showLinks) {
        if (focus.kind==="root") {
          relations=this.familyPairs;
        } else {
          const visibleMethods=new Set([focus,...children].filter(n=>n.kind==="method").map(n=>n.id));
          relations=data.links.filter(row=>visibleMethods.has(row.a)&&visibleMethods.has(row.b))
            .map(row=>({kind:"method",a:row.a,b:row.b,rows:[row]}));
        }
      }
      const topology = [W,focus.kind,focus.id,children.map(c=>c.id).join(","),state.showLinks].join("|");
      const layout = compact ? this.compactLayout(W,focus,ancestors,children) : this.wideLayout(W,focus,ancestors,children);
      const priorFocus = this.svg.contains(document.activeElement) ? document.activeElement.closest(".mg-node,.mg-association") : null;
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
      const paths=associationPaths(layout,relations,focus,W,compact);
      this.associations=new Map(paths.map(r=>[r.key,{a:r.a,b:r.b,kind:r.kind,rows:r.rows}]));
      const associations=svgEl("g",{class:"mg-associations"});
      const topGroups=paths.filter(r=>r.kind==="family" && r.rows.length>1 && r.badge)
        .sort((a,b)=>b.rows.length-a.rows.length);
      const badges=[];
      for (const r of topGroups) {
        const [x,y]=r.badge;
        if (badges.length<5 && badges.every(b=>Math.hypot(b[0]-x,b[1]-y)>23)) {
          badges.push(r.badge);
          r.showBadge=true;
        }
      }
      for(const r of paths) associations.append(this.relationShape(r,en));
      this.svg.replaceChildren(edges,associations,nodes);
      this.svg.classList.toggle("mg-network",paths.length>0);
      this.svg.classList.toggle("mg-tall",!compact && layout.h>665);
      this.svg.style.setProperty("--mg-readable-height",Math.round(layout.h * Math.min(1,size.width/W))+"px");
      this.markRelation(state.selectedRelation || null);
      this.highlightNeighbors(null);
      this.bounds = {w:W,h:layout.h};
      if (this.topology !== topology) this.fit();
      else this.updateView();
      this.topology = topology;
      if (priorFocus) {
        const target = priorFocus.dataset.key
          ? [...associations.children].find(el=>el.dataset.key===priorFocus.dataset.key)
          : [...nodes.children].find(el=>el.dataset.kind===priorFocus.dataset.kind && el.dataset.id===priorFocus.dataset.id)
            || nodes.querySelector(".is-selected");
        target?.focus({preventScroll:true});
      }
    }
    wideLayout(w, focus, ancestors, children) {
      const rowCount = Math.ceil(children.length/2);
      const childW = this.state.showLinks ? 195 : 215;
      const inset = this.state.showLinks ? 41 : 14;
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
        Object.assign(node,{x:left ? inset+childW/2 : w-inset-childW/2, y, w:childW, h:node.kind==="paper" ? 72 : 65});
        if (!node.relation) edges.push({d:lineBetween(focus,node),color:node.color});
        nodes.push(node);
      }
      return {nodes, edges, h:firstY + fanH + (focus.kind === "method" ? 54 : 48)};
    }
    compactLayout(w, focus, ancestors, children) {
      const half=w/2, gap=this.state.showLinks?18:12, inset=this.state.showLinks?22:6;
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
      const lastChild=children.reduce((last,node,index)=>node.relation ? last:index,0);
      const spineEnd=start+Math.floor(lastChild/2)*step;
      edges.push({d:"M"+half+","+(top+focus.h/2)+" V"+spineEnd,ancestor:true});
      for(let i=0;i<children.length;i++) {
        const n=children[i],left=i%2===0,y=start+Math.floor(i/2)*step;
        Object.assign(n,{x:left ? inset+column/2 : w-inset-column/2, y,w:column,h:hChild});
        if (!n.relation) edges.push({d:"M"+half+","+y+" H"+(left ? half-gap : half+gap),color:n.color});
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
      if (!n.small) {
        const sub=wrap(n.sub,n.w-pad*2,10.6,400,1)[0] || "";
        group.append(svgEl("text",{"class":"mg-meta",x:textX,y:firstY+(rows.length-1)*lineHeight+16,"text-anchor":textAnchor},sub));
      }
      return group;
    }
    relationShape(rel,en) {
      const group=svgEl("g",{class:"mg-association","data-key":rel.key,"data-a":rel.a,"data-b":rel.b,
        "data-kind":rel.kind,"data-count":rel.rows.length,tabindex:"0",role:"button",focusable:"true"});
      const pair=rel.u.label+" ↔ "+rel.v.label;
      const type=rel.kind==="family" ? "aggregate" : rel.rows[0].kind || "";
      group.setAttribute("data-relation-type",type);
      const typeText=type==="combined" ? (en ? "Used together" : "同一研究中组合使用")
        : type==="comparison" ? (en ? "Method comparison" : "方法对照") : "";
      const info=rel.kind==="family"
        ? en ? rel.rows.length+" method connections" : rel.rows.length+" 条方法联系"
        : en ? rel.rows[0].en : rel.rows[0].zh;
      const caption=[pair,typeText,info].filter(Boolean).join(" · ");
      group.setAttribute("aria-label",caption);
      group.append(svgEl("title",{},caption));
      group.append(svgEl("path",{class:"mg-edge is-cross mg-wire",d:rel.d}));
      group.append(svgEl("path",{class:"mg-wire-target",d:rel.d}));
      if (rel.showBadge) {
        const [x,y]=rel.badge;
        group.append(svgEl("circle",{class:"mg-count-bg",cx:x,cy:y,r:7.5}));
        group.append(svgEl("text",{class:"mg-count",x,y:y+3.3,"text-anchor":"middle"},rel.rows.length));
      }
      return group;
    }
    markRelation(relation) {
      const key=relation && pairKey(relation.kind,relation.a,relation.b);
      for (const g of this.svg.querySelectorAll(".mg-association")) {
        g.classList.toggle("is-reading",g.dataset.key===key);
        g.setAttribute("aria-pressed",String(g.dataset.key===key));
      }
    }
    highlightNeighbors(target) {
      const id=target?.closest(".mg-node")?.dataset.id;
      const linkKey=target?.closest(".mg-association")?.dataset.key;
      const relatedNodes=new Set();
      for (const g of this.svg.querySelectorAll(".mg-association")) {
        const on=g.dataset.key===linkKey || id && (g.dataset.a===id || g.dataset.b===id);
        g.classList.toggle("is-neighbor",!!on);
        if(on){relatedNodes.add(g.dataset.a);relatedNodes.add(g.dataset.b);}
      }
      this.svg.classList.toggle("mg-tracing",relatedNodes.size>0);
      for (const n of this.svg.querySelectorAll(".mg-node")) n.classList.toggle("mg-neighbor",relatedNodes.has(n.dataset.id));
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
      const activate = n => {
        if (n.classList.contains("mg-association")) {
          const relation=this.associations.get(n.dataset.key);
          if (relation) {this.markRelation(relation);this.onRelation?.(relation);}
        } else this.onSelect(n.dataset.kind,n.dataset.id);
      };
      const graphItem=".mg-node,.mg-association";
      this.svg.addEventListener("pointerover",e=>this.highlightNeighbors(e.target.closest(graphItem)));
      this.svg.addEventListener("pointerout",e=>this.highlightNeighbors(e.relatedTarget?.closest?.(graphItem)));
      this.svg.addEventListener("focusin",e=>this.highlightNeighbors(e.target.closest(graphItem)));
      this.svg.addEventListener("focusout",e=>this.highlightNeighbors(e.relatedTarget?.closest?.(graphItem)));
      this.svg.addEventListener("click",e=>{
        if (suppressClick) {suppressClick=false;return;}
        const n=e.target.closest(graphItem);
        if(n) activate(n);
      });
      this.svg.addEventListener("keydown",e=>{
        const n=e.target.closest(graphItem);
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
      this.svg.addEventListener("dblclick",e=>{if(!e.target.closest(graphItem)) this.fit();});
    }
  }
  window.MethodGraph = {Graph};
})();
