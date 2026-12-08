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

  // Put collaborating branches near each other. Try assignments within each
  // displayed row, keeping curated row order; data order breaks ties.
  function orderFamilies(data,columns,owners) {
    const strength=new Map();
    for (const {a,b} of data.links) {
      const key=pairKey(owners.get(a),owners.get(b));
      strength.set(key,(strength.get(key)||0)+1);
    }
    let candidates=[[]];
    for(let start=0;start<data.families.length;start+=columns) {
      const row=data.families.slice(start,start+columns);
      let options=[[]];
      for (const f of row) options=options.flatMap(list=>
        Array.from({length:list.length+1},(_,i)=>[...list.slice(0,i),f,...list.slice(i)]));
      candidates=candidates.flatMap(prev=>options.map(batch=>prev.concat(batch)));
    }
    let bestScore=Infinity,best=data.families;
    for (const candidate of candidates) {
      let score=0;
      for(let i=0;i<candidate.length;i++) {
        score+=Math.abs(i-data.families.indexOf(candidate[i]))*.025;
        for(let j=0;j<i;j++) {
          const dx=Math.abs(i%columns-j%columns), dy=Math.floor(i/columns)-Math.floor(j/columns);
          const weight=strength.get(pairKey(candidate[i].id,candidate[j].id)) || 0;
          score+=weight*(dx+dy+dy*.18+Math.max(0,dx-1)*1.8);
        }
      }
      if(score<bestScore) {best=candidate;bestScore=score;}
    }
    return best;
  }

  function layoutMap(data,groupMethods,owners,columns,en) {
    const ordered=orderFamilies(data,columns,owners);
    const w=2*outer+columns*groupWidth+(columns-1)*horizontalGap;
    const root={kind:"root",id:"",label:en?"Aerial manipulation":"低空作业机械臂",x:w/2,y:28,w:213,h:37,color:"#264f49"};
    const groups=[], methods=new Map(), dividers=[];
    let nextY=77;
    for(let offset=0;offset<ordered.length;offset+=columns) {
      const bandStart=nextY, first=groups.length;
      for(const [column,f] of ordered.slice(offset,offset+columns).entries()) {
        const x=outer+groupWidth/2+column*(groupWidth+horizontalGap);
        const color=colors[data.families.indexOf(f)%colors.length];
        const label=en?f.en:f.zh;
        const lines=wrap(label,groupWidth-22,headerFont,700,4);
        const hh=Math.max(headerHeight,lines.length*(headerFont+2)+12);
        const group={id:f.id,kind:"family",label,lines,color,x,y:bandStart+hh/2,w:groupWidth,h:hh,
          top:bandStart,row:Math.floor(offset/columns),column,children:[]};
        let y=bandStart+hh+9;
        for(const m of groupMethods.get(f.id)) {
          const label=en?m.en:m.zh;
          const lines=wrap(label,methodWidth-18,methodFont,560,6);
          const h=Math.max(33,lines.length*(methodFont+2)+8);
          const node={id:m.id,kind:"method",family:f.id,label,lines,color,x:x+4,y:y+h/2,
            w:methodWidth,h,group,row:group.row,column};
          methods.set(m.id,node);
          group.children.push(node);
          y+=h+7;
        }
        group.bottom=y+3;
        groups.push(group);
      }
      const bottom=Math.max(...groups.slice(first).map(f=>f.bottom));
      dividers.push({top:bandStart,bottom});
      nextY=bottom+rowGap;
    }
    return {w,h:dividers[dividers.length-1].bottom+32,root,groups,methods,dividers,columns};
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
      return node.group.x+sign*(groupWidth/2+7+offset);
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
  function familyBackdrop(f) {
    const g=svgEl("g",{class:"mg-region","data-id":f.id,"aria-hidden":"true"});
    g.style.setProperty("--node-color",f.color);
    const x=f.x-f.w/2;
    g.append(svgEl("rect",{class:"mg-region-base",x,y:f.top,width:f.w,height:f.bottom-f.top,rx:11}),
      svgEl("rect",{class:"mg-region-wash",x,y:f.top,width:f.w,height:f.bottom-f.top,rx:11}));
    return g;
  }

  function hierarchy(layout) {
    const tree=svgEl("g",{class:"mg-edges","aria-hidden":"true"});
    const root=layout.root, bus=layout.dividers[0].top-13;
    const add=(d,color)=>{
      const p=svgEl("path",{class:"mg-edge mg-branch",d});
      if(color)p.style.setProperty("--node-color",color);
      tree.append(p);
    };
    add("M"+root.x+","+(root.y+root.h/2)+" V"+bus);
    // A single spine outside the family regions connects all row headers.
    const spine=12;
    for(const [i,band] of layout.dividers.entries()) {
      const row=layout.groups.filter(f=>f.row===i), y=band.top-13;
      const left=layout.dividers.length>1 ? spine : Math.min(root.x,row[0].x);
      add("M"+left+","+y+" H"+Math.max(row.at(-1).x,i===0 ? root.x:0));
      for(const f of row) add("M"+f.x+","+y+" V"+f.top);
    }
    if(layout.dividers.length>1) add("M"+spine+","+bus+" V"+(layout.dividers.at(-1).top-13));
    for(const f of layout.groups) {
      const x=f.x-f.w/2+10;
      const last=f.children.at(-1);
      if(!last)continue;
      add("M"+x+","+(f.top+f.h)+" V"+last.y,f.color);
      for(const m of f.children) add("M"+x+","+m.y+" H"+(m.x-m.w/2),f.color);
    }
    return tree;
  }

  function nodeShape(n) {
    const g=svgEl("g",{class:"mg-node mg-"+n.kind,role:"button",tabindex:"0",focusable:"true",
      "data-id":n.id,"data-kind":n.kind,"aria-label":n.label,
      transform:"translate("+(n.x-n.w/2)+","+(n.y-n.h/2)+")"});
    g.style.setProperty("--node-color",n.color);
    if (n.family) g.dataset.family=n.family;
    g.append(svgEl("title",{},n.label));
    g.append(svgEl("rect",{class:"mg-box",width:n.w,height:n.h,rx:n.kind==="root"?n.h/2:n.kind==="method"?6:8}));
    if(n.kind==="family") g.append(svgEl("rect",{class:"mg-header-fill",x:0,y:n.h-8,width:n.w,height:8}));
    const fontSize=n.kind==="family"?headerFont:n.kind==="root"?16:methodFont;
    const rows=n.lines||[n.label], centered=n.kind!=="method";
    const lines=svgEl("text",{class:"mg-label","font-size":fontSize,"font-weight":n.kind==="method"?560:700,
      "text-anchor":centered?"middle":"start"});
    const x=centered ? n.w/2 : 9, step=fontSize+2;
    rows.forEach((row,i)=>lines.append(svgEl("tspan",{x,y:n.h/2-(rows.length-1)*step/2+fontSize*.33+i*step},row)));
    g.append(lines);
    return g;
  }

  function relationShape(r,en) {
    const type=r.row.kind, key=pairKey(r.a.id,r.b.id);
    const caption=[r.a.label+" ↔ "+r.b.label,type==="comparison"?(en?"Method comparison":"方法对照"):(en?"Used together":"组合使用"),en?r.row.en:r.row.zh].join(" · ");
    const g=svgEl("g",{class:"mg-association",tabindex:"0",role:"button",focusable:"true",
      "aria-label":caption,"data-key":key,"data-a":r.a.id,"data-b":r.b.id,"data-kind":"method","data-count":"1","data-relation-type":type});
    g.append(svgEl("title",{},caption),svgEl("path",{class:"mg-edge is-cross mg-wire",d:r.d}),
      svgEl("path",{class:"mg-wire-target",d:r.d}));
    return g;
  }

  class Graph {
    constructor(svg,onSelect,onRelation) {
      this.svg=svg;
      this.onSelect=onSelect;
      this.onRelation=onRelation;
      this.scale=1;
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
      this.associations=new Map(data.links.map(row=>[pairKey(row.a,row.b),{kind:"method",a:row.a,b:row.b,rows:[row]}]));
    }
    render(data,state) {
      const fresh=data!==this.data;
      if(fresh)this.index(data);
      this.state=state;
      const size=this.svg.getBoundingClientRect(),en=!!state.english;
      const maxColumns=size.width/Math.max(1,size.height)>=1.13 ? 3:2;
      const columns=Math.min(data.families.length,maxColumns);
      const key=columns+"|"+en;
      // Changing the selection only restyles existing objects. Nothing opens,
      // moves, or disappears in the graph when the inspector changes topic.
      if(fresh || this.layoutKey!==key) {
        const focused=this.svg.contains(document.activeElement) ? document.activeElement.closest(".mg-node,.mg-association") : null;
        const previous=this.bounds;
        const layout=layoutMap(data,this.groupMethods,this.owners,columns,en);
        this.layoutKey=key;
        this.bounds={w:layout.w,h:layout.h};
        this.svg.setAttribute("aria-label",en?"All aerial manipulation learning methods and their connections":"低空作业机械臂学习方法及其关联总图");
        const regions=svgEl("g",{class:"mg-regions"});
        const nodes=svgEl("g",{class:"mg-nodes"});
        const wires=svgEl("g",{class:"mg-associations"});
        nodes.append(nodeShape(layout.root));
        for(const f of layout.groups) {
          regions.append(familyBackdrop(f));
          nodes.append(nodeShape(f),...f.children.map(nodeShape));
        }
        for(const route of wirePaths(layout,data.links))wires.append(relationShape(route,en));
        this.svg.replaceChildren(regions,hierarchy(layout),wires,nodes);
        this.nodeElements=[...nodes.children];
        this.wireElements=[...wires.children];
        this.regionElements=[...regions.children];
        this.wireLayer=wires;
        if(!previous || this.scale===1)this.fit();
        else {
          this.cx=this.cx/previous.w*this.bounds.w;
          this.cy=this.cy/previous.h*this.bounds.h;
          this.updateView();
        }
        if(focused) {
          const elem=focused.classList.contains("mg-node")
            ? this.nodeElements.find(n=>n.dataset.kind===focused.dataset.kind && n.dataset.id===focused.dataset.id)
            : this.wireElements.find(w=>w.dataset.key===focused.dataset.key);
          elem?.focus({preventScroll:true});
        }
      }
      this.svg.classList.toggle("mg-compact",size.width<540);
      this.wireLayer.style.display=state.showLinks ? "" : "none";
      this.svg.classList.toggle("mg-network",state.showLinks);
      for(const n of this.nodeElements) {
        const selected=n.dataset.kind===state.kind && n.dataset.id===state.id;
        n.classList.toggle("is-selected",selected);
        n.classList.toggle("is-muted",!!state.matches && n.dataset.kind!=="root" && !state.matches.has(n.dataset.id));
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
      let activeMethod="",activeGroup="",edgeKey="",paper="";
      if(target?.classList.contains("mg-association"))edgeKey=target.dataset.key;
      else if(target?.dataset.kind==="method")activeMethod=target.dataset.id;
      else if(target?.dataset.kind==="family")activeGroup=target.dataset.id;
      else if(!target && !rel) {
        if(state.kind==="method")activeMethod=state.id;
        if(state.kind==="family")activeGroup=state.id;
        if(state.kind==="paper")paper=state.id;
      }
      if(activeMethod)nodes.add(activeMethod);
      if(activeGroup){
        groupIDs.add(activeGroup);
        for(const m of this.groupMethods.get(activeGroup)||[])nodes.add(m.id);
      }
      if(paper)for(const m of this.data.methods)if(m.papers.includes(paper))nodes.add(m.id);
      for(const w of this.wireElements) {
        const {a,b,key}=w.dataset;
        const active=key===edgeKey || (!target && this.selectedWire(w,rel))
          || activeMethod===a || activeMethod===b
          || !!activeGroup && (this.owners.get(a)===activeGroup || this.owners.get(b)===activeGroup);
        w.classList.toggle("is-neighbor",!!active);
        if(active){
          activeWires.add(key);
          if(!activeGroup){nodes.add(a);nodes.add(b);}
        }
      }
      for(const id of nodes)groupIDs.add(this.owners.get(id));
      this.svg.classList.toggle("mg-tracing",activeWires.size>0 || nodes.size>0);
      for(const n of this.nodeElements)n.classList.toggle("mg-neighbor",nodes.has(n.dataset.id) || groupIDs.has(n.dataset.id));
      for(const g of this.regionElements)g.classList.toggle("mg-region-active",groupIDs.has(g.dataset.id));
    }
    refresh(){if(this.data && this.state)this.render(this.data,this.state);}
    fit() {
      if(!this.bounds)return;
      this.scale=1;this.cx=this.bounds.w/2;this.cy=this.bounds.h/2;this.updateView();
    }
    updateView() {
      const w=this.bounds.w/this.scale,h=this.bounds.h/this.scale;
      const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);
      this.cx=clamp(this.cx,w/2,this.bounds.w-w/2);
      this.cy=clamp(this.cy,h/2,this.bounds.h-h/2);
      this.svg.setAttribute("viewBox",[this.cx-w/2,this.cy-h/2,w,h].map(v=>v.toFixed(3)).join(" "));
      this.svg.classList.toggle("mg-zoomed",this.scale>1.001);
      this.svg.dispatchEvent(new CustomEvent("methodgraphview",{detail:{scale:this.scale}}));
    }
    zoom(factor,anchor) {
      if(!this.bounds)return;
      const next=Math.max(1,Math.min(7,this.scale*factor));
      if(anchor){
        const ratio=this.scale/next;
        this.cx=anchor.x+(this.cx-anchor.x)*ratio;
        this.cy=anchor.y+(this.cy-anchor.y)*ratio;
      }
      this.scale=next;this.updateView();
    }
    point(e) {
      const transform=this.svg.getScreenCTM();
      if(!transform)return {x:this.cx,y:this.cy};
      const point=this.svg.createSVGPoint();
      point.x=e.clientX;point.y=e.clientY;
      return point.matrixTransform(transform.inverse());
    }
    installInputs() {
      const item=".mg-association,.mg-node";
      const active=n=>{
        if(n.classList.contains("mg-association"))this.onRelation(this.associations.get(n.dataset.key));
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
        const step=(e.shiftKey ? .3 : .1)/this.scale;
        const actions={
          "+":()=>this.zoom(1.25),"=":()=>this.zoom(1.25),"-":()=>this.zoom(.8),"0":()=>this.fit(),Home:()=>this.fit(),
          ArrowLeft:()=>{this.cx-=this.bounds.w*step;this.updateView();},
          ArrowRight:()=>{this.cx+=this.bounds.w*step;this.updateView();},
          ArrowUp:()=>{this.cy-=this.bounds.h*step;this.updateView();},
          ArrowDown:()=>{this.cy+=this.bounds.h*step;this.updateView();}
        };
        if(actions[e.key]){e.preventDefault();actions[e.key]();}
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
          drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,origin:this.point(e)};
        } else if(pointers.size===2){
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
          const here=this.point(e);this.cx+=drag.origin.x-here.x;this.cy+=drag.origin.y-here.y;this.updateView();
        }
      });
      const stop=e=>{
        pointers.delete(e.pointerId);
        if(this.svg.hasPointerCapture(e.pointerId))this.svg.releasePointerCapture(e.pointerId);
        if(pointers.size<2)pinch=null;
        if(drag?.pointer===e.pointerId)drag=null;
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
