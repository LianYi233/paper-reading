/* A standalone SVG of the full layout, including any manually moved items. */
(() => {
  "use strict";
  const ns="http://www.w3.org/2000/svg";
  const font="Inter, 'Noto Sans CJK SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  function el(tag,attrs,text) {
    const node=document.createElementNS(ns,tag);
    for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    if(text!==undefined) node.textContent=text;
    return node;
  }
  function caption(x,y,size,content,attrs={}) {
    return el("text",{x,y,"font-size":size,"font-family":font,fill:"#294a50",...attrs},content);
  }
  function serialize(source,data,en,showLinks) {
    // Measure chart coordinates, independent of the live pan and zoom.
    const measuring=source.cloneNode(true);
    measuring.removeAttribute("id");
    measuring.setAttribute("aria-hidden","true");
    measuring.style.cssText="position:fixed;left:-100000px;top:0;width:1200px;height:800px;pointer-events:none";
    measuring.classList.remove("mg-tracing");
    measuring.querySelectorAll(".is-old,.is-selected,.is-reading,.is-neighbor,.is-muted,.mg-neighbor,.mg-region-active").forEach(node=>{
      node.classList.remove("is-old","is-selected","is-reading","is-neighbor","is-muted","mg-neighbor","mg-region-active");
    });
    measuring.querySelectorAll(".mg-wire-target,.mg-hierarchy-target,.mg-handle,.mg-bend-handle").forEach(node=>node.remove());
    if(!showLinks) measuring.querySelector(".mg-associations")?.remove();
    document.body.append(measuring);
    try {
      const box=measuring.getBBox(), padding=20;
      const width=Math.max(760,Math.ceil(box.width+padding*2)), h=Math.ceil(box.height+padding*2);
      const picture=el("svg",{viewBox:`0 0 ${width} ${h+118}`,width,height:h+118,role:"img",
        "xml:lang":en?"en":"zh-CN","aria-labelledby":"figure-name figure-description"});
      const title=en?"Learning methods for aerial manipulation":"低空作业机械臂学习方法总图";
      const subtitle=en?"Grouped by the decision each method makes":"按方法直接决定的作业变量归类";
      const defs=el("defs",{}), dots=el("pattern",{id:"atlas-paper-dots",width:22,height:22,patternUnits:"userSpaceOnUse"});
      dots.append(el("circle",{cx:1,cy:1,r:.7,fill:"#b8cfca","fill-opacity":.55}));
      defs.append(dots);
      picture.append(el("title",{id:"figure-name"},title),el("desc",{id:"figure-description"},subtitle),
        defs,el("rect",{width:"100%",height:"100%",fill:"#f5f9f7"}),
        el("rect",{x:0,y:78,width,height:h,fill:"url(#atlas-paper-dots)"}),
        caption(22,35,20,title,{"font-weight":650}),
        caption(22,58,12,subtitle),el("line",{x1:22,x2:width-22,y1:73,y2:73,stroke:"#dbe6e1"}));
      const count=en?`${data.methods.length} methods · ${data.papers.length} papers`:`${data.methods.length} 种方法 · ${data.papers.length} 篇文献`;
      picture.append(caption(width-22,35,11,count,{"text-anchor":"end"}));
      const nAdded=data.papers.filter(p=>p.added===data.updated).length;
      if(nAdded)picture.append(caption(width-22,58,11,data.updated+" · "+(en?nAdded+" papers added": "本次收录 "+nAdded+" 篇"),{"text-anchor":"end",fill:"#a33e10","font-weight":650}));
      const drawing=el("g",{transform:`translate(${(width-box.width)/2-box.x},${78+padding-box.y})`});
      const props=["fill","fill-opacity","stroke","stroke-opacity","stroke-width","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","opacity"];
      const selector="g,path,line,rect,polyline,polygon,circle,ellipse,text,tspan";
      for(const child of measuring.children) drawing.append(child.cloneNode(true));
      const originals=measuring.querySelectorAll(selector);
      drawing.querySelectorAll(selector).forEach((node,index)=>{
        const style=getComputedStyle(originals[index]);
        node.removeAttribute("style");
        if(node.localName==="g") {
          if(style.opacity!=="1") node.setAttribute("opacity",style.opacity);
          if(style.display==="none") node.setAttribute("display","none");
        } else {
          for(const key of props) node.setAttribute(key,style.getPropertyValue(key));
          if(node.localName==="text" || node.localName==="tspan") {
            node.setAttribute("font-family",font);
            for(const key of ["font-size","font-weight","text-anchor"]) node.setAttribute(key,style.getPropertyValue(key));
          }
        }
        for(const key of ["tabindex","role","focusable","aria-pressed"]) node.removeAttribute(key);
      });
      picture.append(drawing);
      let x=22;
      const legends=[[en?"Hierarchy":"层级","#839b91","",118]];
      if(showLinks) legends.push([en?"Used together":"组合使用","#a36934","6 4",146],[en?"Method comparison":"方法对照","#527996","2 4",184]);
      for(const [name,color,dash,offset] of legends) {
        const y=h+96;
        picture.append(el("line",{x1:x,x2:x+22,y1:y-4,y2:y-4,stroke:color,"stroke-width":1.3,"stroke-dasharray":dash}),
          caption(x+31,y,11,name));
        x+=offset;
      }
      if(nAdded)picture.append(caption(x,h+96,11,en?"Orange: new methods & links · + papers added":"橙底为新方法 · 橙线为新增关联 · + 为新增论文数",{fill:"#a33e10"}));
      const site=el("a",{href:"https://lianyi233.github.io/paper-reading/methods/"});
      site.append(caption(width-22,h+96,11,en?"Interactive atlas ↗":"打开交互图谱 ↗",{"text-anchor":"end"}));
      picture.append(site);
      return new XMLSerializer().serializeToString(picture);
    } finally {measuring.remove();}
  }
  window.AtlasFigure={serialize};
})();
