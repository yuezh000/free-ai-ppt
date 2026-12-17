import { mkdir, readFile, writeFile } from "node:fs/promises";
import PptxGenJS from "pptxgenjs";
import JSZip from "jszip";

const seeds = JSON.parse(await readFile(new URL("../lib/template-seeds-2026-12-17.json", import.meta.url), "utf8"));
const out = new URL("../public/templates/files/", import.meta.url);
const white = "FFFFFF";
const sans = "Liberation Sans", serif = "Liberation Serif", mono = "Liberation Mono";
const bold = { bold: true }, center = { align: "center" }, right = { align: "right" };
const roman = { fontFace: serif }, display = { ...roman, bold: true }, code = { fontFace: mono };

// Sheet coordinates are points. All illustrations are collections of PowerPoint
// shapes. Keep parts such as the moon phases individually selectable.
function box(x, y, w, h) {
  if (![x,y,w,h].every(Number.isFinite) || x < -0.01 || y < -0.01 || w < 0 || h < 0 || x+w > 960.01 || y+h > 540.01) {
    throw new Error("Invalid bounds " + [x,y,w,h].join(", "));
  }
  return { x:x/72, y:y/72, w:w/72, h:h/72 };
}
function draw(s, type, x, y, w, h, color, extra = {}) {
  s.count++;
  s.slide.addShape(type, { ...box(x,y,w,h), line:{ transparency:100 }, fill:{ color }, ...extra });
}
function rect(s, x, y, w, h, color, props) {
  draw(s,"rect",x,y,w,h,color,props);
}
function frame(s, x, y, w, h, color, width = 1) {
  rect(s,x,y,w,h,color,{ line:{ color, width }, fill:{ color, transparency:100 } });
}
function oval(s, x, y, rx, ry, color, rotate = 0) {
  draw(s,"ellipse",x-rx,y-ry,2*rx,2*ry,color,{ rotate });
}
function disc(s, x, y, r, color) {
  oval(s,x,y,r,r,color);
}
function rule(s, x, y, u, v, color, width = 1, dashType = "solid") {
  draw(s,"line",Math.min(x,u),Math.min(y,v),Math.abs(u-x),Math.abs(v-y),color,
    { flipV:(u-x)*(v-y)<0, line:{ color, width, dashType } });
}
// Each vertex may have a leading quadratic or a pair of cubic control points.
function path(s, color, vertices, edge, width = 1) {
  const xs = vertices.flatMap(v=>v.filter((_,i)=>i%2===0));
  const ys = vertices.flatMap(v=>v.filter((_,i)=>i%2===1));
  const x = Math.min(...xs), y = Math.min(...ys);
  const points = vertices.map(v=>{
    const pt = { x:(v.at(-2)-x)/72, y:(v.at(-1)-y)/72 };
    if (v.length>2) pt.curve = { type:"quadratic", x1:(v[0]-x)/72, y1:(v[1]-y)/72 };
    if (v.length===6) Object.assign(pt.curve,{ type:"cubic", x2:(v[2]-x)/72, y2:(v[3]-y)/72 });
    return pt;
  });
  points.push({ close:true });
  draw(s,"custGeom",x,y,Math.max(...xs)-x,Math.max(...ys)-y,color,
    { points, ...(edge ? { line:{ color:edge, width } } : {}) });
}
function txt(s, value, x, y, w, h, size, color, style = {}) {
  s.count++;
  s.slide.addText(value,{ ...box(x,y,w,h), margin:0, color, fontFace:sans, fontSize:size,
    valign:"middle", paraSpaceBefore:0, paraSpaceAfter:0, objectName:value.replaceAll("\n"," "), ...style });
}
function label(s, value, x, y, w, color, style = {}) {
  txt(s,value.toUpperCase(),x,y,w,22,11.5,color,{ ...bold, charSpacing:1.25, ...style });
}
// Serialize contiguous ranges as named, non-nested DrawingML groups. Equal
// child and parent coordinates preserve absolute positions during grouping.
function group(s, name, paint) {
  const first = s.count;
  paint();
  if (s.count>first+1) s.groups.push({ first, end:s.count, name });
}
function groupShapes(xml, s) {
  const nodes = [...xml.matchAll(/<p:sp>[\s\S]*?<\/p:sp>/g)];
  if (s.count!==nodes.length) throw new Error("Unexpected PowerPoint shape tree");
  let limit = nodes.length;
  let id = nodes.length+2;
  for (const { first, end, name } of s.groups.reverse()) {
    if (end>limit || !/^[A-Za-z0-9 -]+$/.test(name)) throw new Error("Invalid group "+name);
    const start = nodes[first].index, stop = nodes[end-1].index+nodes[end-1][0].length;
    const children = xml.slice(start,stop);
    const boxes = [...children.matchAll(/<a:off x="(\d+)" y="(\d+)"\s*\/>\s*<a:ext cx="(\d+)" cy="(\d+)"\s*\/>/g)]
      .map(match=>match.slice(1).map(Number));
    if (boxes.length!==end-first) throw new Error("Cannot bound "+name);
    const x = Math.min(...boxes.map(b=>b[0])), y = Math.min(...boxes.map(b=>b[1]));
    const w = Math.max(...boxes.map(b=>b[0]+b[2]))-x, h = Math.max(...boxes.map(b=>b[1]+b[3]))-y;
    const origin = 'x="'+x+'" y="'+y+'"', extent = 'cx="'+w+'" cy="'+h+'"';
    const tags = '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="'+id+++'" name="'+name+'"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
      + '<p:grpSpPr><a:xfrm><a:off '+origin+'/><a:ext '+extent+'/><a:chOff '+origin+'/><a:chExt '+extent+'/></a:xfrm></p:grpSpPr>';
    xml = xml.slice(0,start)+tags+children+"</p:grpSp>"+xml.slice(stop);
    limit = first;
  }
  return xml;
}

// Local coordinates keep each illustration movable and resizable as a unit.
function illustration(s, name, x, y, scale, paint) {
  const point = a => a.map((v,i)=>(i%2?y:x)+v*scale);
  group(s,name,()=>paint({
    block:(u,v,w,h,c)=>rect(s,...point([u,v]),w*scale,h*scale,c),
    line:(u,v,a,b,c,t=1)=>rule(s,...point([u,v,a,b]),c,t*scale),
    ellipse:(u,v,rx,ry,c,rot=0)=>oval(s,...point([u,v]),rx*scale,ry*scale,c,rot),
    circle:(u,v,r,c)=>disc(s,...point([u,v]),r*scale,c),
    curve:(c,vs,edge,t=1)=>path(s,c,vs.map(point),edge,t*scale),
  }));
}
function ring(s, x, y, r, c, width = 2) {
  draw(s,"ellipse",x-r,y-r,2*r,2*r,c,{fill:{color:c,transparency:100},line:{color:c,width}});
}
function folio(s, color, note) {
  const {deck,page,index} = s;
  txt(s,deck.shortName,42,500,315,22,11.5,color,bold);
  const example = page.items?.some(pair=>pair.some(v=>v.includes("*")));
  if (note || example) txt(s,note || "* Illustrative sample figures",358,499,395,24,12,color,{ ...bold,...center });
  txt(s,"0"+(index+1)+" / 08",795,500,123,22,11.5,color,{ ...bold,...right,charSpacing:1 });
}
function title(s, x,y,w,h,size,ink,style=bold,split) {
  const t = split ? s.page.title.replace(split,split+"\n").replace(/ \n/g,"\n") : s.page.title;
  txt(s,t,x,y,w,h,size,ink,style);
}
function copy(s,x,y,w,h,size,ink,style) {
  txt(s,s.page.body,x,y,w,h,size,ink,style);
}
function tag(s,x,y,w,ink,style) {
  label(s,s.page.eyebrow,x,y,w,ink,style);
}
function pair(s,i,x,y,w,ink,opts={}) {
  const [k,v]=s.page.items[i];
  const {caption=ink,size=22,style=bold,align="left",gap=24}=opts;
  label(s,k,x,y,w,caption,{align});
  txt(s,v,x,y+gap,w,size*1.45,size,ink,{ ...style,align });
}
function columns(s,x,w,paint) {
  const width=w/s.page.items.length;
  s.page.items.forEach((_,i)=>paint(i,x+i*width,width));
}

// Print booth. The curtain parts to reveal a bench, strip slot and flash.
// Booking documents use a perforated edge and an itemized till receipt.
function booth(s) {
  const {index:n,deck:{accent:red,dark:ink,soft:paper},slide}=s;
  const wine="9C2634", gold="FFD161", peach="FF967D";
  const machine=(x,y,z,open)=>illustration(s,"Rental booth",x,y,z,({block,line,circle,curve})=>{
    block(11,14,324,340,ink);
    block(0,0,324,340,ink);block(2,2,320,336,paper);
    block(9,9,306,322,ink);
    block(21,22,282,47,red);
    for(let i=0;i<13;i++)circle(35+i*21.2,45,6,paper);
    block(21,82,201,236,wine);
    block(38,185,168,56,peach);
    block(38,246,168,18,paper);
    block(54,264,9,54,ink);block(180,264,9,54,ink);
    for(const side of [0,1]){
      const start=side?222:21, dir=side?-1:1, span=open?56:100;
      for(let i=0;i<5;i++){
        const a=start+dir*i*20,b=start+dir*i*span/5;
        curve(i%2?wine:red,[[a,82],[a+21*dir,82],[b+(span/5+1)*dir,305],[b+span/10*dir,319,b,305]]);
      }
    }
    block(235,82,68,236,gold);
    circle(269,119,24,ink);circle(269,119,16,paper);circle(269,119,11,ink);circle(273,115,3,white);
    block(247,186,44,13,ink);block(252,192,34,89,white);
    for(let i=0;i<3;i++){
      block(255,196+i*27,28,24,[wine,red,ink][i]);
      circle(268+i,205+i*27,5,paper);line(263,214+i*27,274,214+i*27,paper,6);
    }
  });
  const holes=(x,y,count,c)=>{for(let i=0;i<count;i++)disc(s,x+i*20,y,5.4,c);};
  slide.background={color:n===0||n===7?red:paper};
  if(n===0||n===7){
    rect(s,0,0,490,540,ink);
    tag(s,44,54,400,gold,code);
    title(s,43,n?102:129,420,162,n?51:67,paper,bold,n?"before ":"the ");
    if(!n){
      rule(s,45,324,430,324,red,4);
      copy(s,45,342,392,91,23,paper);
    }else{
      copy(s,44,268,416,110,18,paper);
      pair(s,0,44,401,192,gold,{size:18});pair(s,1,240,401,228,gold,{size:18});
    }
    machine(530,64,1.15,!n);
    rect(s,490,490,470,50,ink);folio(s,paper);return;
  }
  tag(s,43,36,780,wine,code);
  rule(s,44,71,916,71,ink,2);
  title(s,42,83,880,68,43,ink);
  if(n===3){
    copy(s,44,183,354,159,22,ink);
    rect(s,469,157,447,316,ink); holes(482,157,22,paper); holes(482,473,22,paper);
    s.page.items.forEach(([k,v],i)=>{
      const y=196+80*i,c=i===2?gold:paper;
      label(s,k,503,y+10,192,c,code);txt(s,v,693,y-6,187,56,34,c,{...code,...bold,...right});
      if(i<2)rule(s,503,y+61,882,y+61,paper,1,"dash");
    });
  }else if(n===2||n===5){
    copy(s,44,151,785,82,20,ink);
    columns(s,44,888,(i,x,w)=>{
      const c=[red,ink,wine][i], f=i===0?ink:paper;
      rect(s,x,258,w-16,200,i===0?gold:c);
      holes(x+10,258,14,paper);holes(x+10,458,14,paper);
      txt(s,["A","B","C"][i],x+19,272,w-60,72,50,f,{...code,...bold});
      pair(s,i,x+20,361,w-46,f,{size:21});
    });
  }else{
    if(n===4){
      machine(90,158,.63,true);
      draw(s,"rightArrow",40,405,126,40,wine);
      draw(s,"rightArrow",219,405,126,40,ink);
      disc(s,192,425,12,red);
    }else if(n===6){
      machine(45,159,.43,true);machine(203,294,.43,false);
    }else machine(46,166,.84,true);
    copy(s,381,167,516,115,20,ink);
    s.page.items.forEach(([k,v],i)=>{
      const y=307+76*i;
      rule(s,382,y,916,y,wine,1.5,"dash");
      label(s,k,382,y+20,176,wine,code); txt(s,v,557,y+11,357,42,24,ink,{...bold,...right});
    });
  }
  folio(s,ink);
}

// The match queue lives on an overhead clay court. A displaced ball marks
// which half of the schedule is in play.
function tennis(s) {
  const {index:n,deck:{accent:lime,dark:pine,soft:mint},slide}=s;
  const clay="C34D2C", turf="217D57";
  const court=(x,y,k,c,active)=>illustration(s,"Match court",x,y,k,({block,line,circle,curve})=>{
    block(0,0,396,240,c);
    for(const i of [20,46,194,220])line(20,i,376,i,white,2);
    for(const i of [20,376])line(i,20,i,220,white,2);
    for(const i of [102,294])line(i,46,i,194,white,2);
    line(102,120,294,120,white,2);
    line(198,11,198,229,pine,6);line(195,11,195,229,white,2);
    if(active){
      const u=active===1?134:317, v=active===1?83:153;
      circle(u+7,v+9,33,pine);circle(u,v,33,lime);
      for(const d of [1,-1])curve(white,[[u+23*d,v-23],[u+4*d,v-11,u+4*d,v+11,u+23*d,v+23],[u+26*d,v+20],[u+11*d,v+9,u+11*d,v-9,u+26*d,v-20]]);
    }
  });
  const useDark=[0,3,6,7].includes(n);
  const fg=useDark?white:pine,hi=useDark?lime:pine;
  slide.background={color:useDark?pine:mint};
  if(n===0){
    rect(s,0,0,960,21,lime);
    tag(s,46,59,405,lime,{italic:true});
    title(s,43,112,410,206,84,white,{...bold,italic:true},"Court ");
    copy(s,48,342,372,104,23,mint);
    court(460,62,1.14,clay,2);
    court(702,355,.53,turf,1);
    for(let i=0;i<3;i++)draw(s,"chevron",504+i*47,388,47,61,lime);
  }else if(n===3||n===5){
    tag(s,43,37,488,hi);title(s,42,78,878,69,47,fg,{...bold,italic:true});
    copy(s,44,148,801,84,21,fg);
    columns(s,42,892,(i,x,w)=>{
      const bg=n===3?[turf,lime,clay][i]:[pine,turf,lime][i];
      const color=bg===lime?pine:white;
      const start=n===3?263:255+(2-i)*16;
      rect(s,x,start,w-7,470-start,bg);
      rule(s,x+18,start+20,x+w-25,start+20,color,2);
      pair(s,i,x+19,start+43,w-40,color,{size:n===3?57:26,gap:37,style:{...bold,italic:true}});
    });
  }else if(n===2){
    tag(s,42,32,520,pine);title(s,42,68,875,70,47,pine,{...bold,italic:true});
    court(43,161,1.27,clay,1);
    copy(s,577,131,340,125,18,pine);
    s.page.items.forEach(([a,b],i)=>{
      const y=272+i*65;
      rect(s,578,y,338,55,i===2?pine:white);
      label(s,a,592,y+16,112,i===2?lime:pine);
      txt(s,b,694,y+8,207,38,20,i===2?white:pine,{...bold,...right});
    });
  }else{
    tag(s,43,45,395,hi);
    title(s,41,96,398,143,48,fg,{...bold,italic:true});
    copy(s,44,245,391,165,21,fg);
    court(463,61,1.14,n===1?clay:turf,n===6?0:n===7?2:1);
    if(n===6){
      disc(s,686,198,44,lime);
      rule(s,669,181,703,215,pine,8);rule(s,669,215,703,181,pine,8);
    }
    for(let i=0;i<2;i++){
      rect(s,463+i*230,351,221,103,i?lime:useDark?mint:pine);
      pair(s,i,479+i*230,370,192,i||useDark?pine:white,{size:19});
    }
  }
  folio(s,fg);
}

// Panoramic display tanks with independent bands of gravel, planted stems
// and fish. A separate visit register carries the evidence.
function aquarium(s) {
  const {index:n,deck:{accent:orange,dark:ink,soft:foam},slide}=s;
  const water="006572",aqua="4CCFC6",honey="FFDE97", coral="E9674C";
  const fish=(x,y,k,d,c)=>illustration(s,"Reef fish",x,y,k,({curve,ellipse,circle})=>{
    curve(c,[[d*-55,0],[d*-120,-57,d*-105,-17,d*-98,0],[d*-120,59,d*-106,36,d*-55,0]]);
    curve(coral,[[-37*d,-32],[-30*d,-61,24*d,-62,40*d,-27]]);
    curve(coral,[[-31*d,26],[-12*d,61,12*d,60,30*d,26]]);
    ellipse(0,0,75,43,c);
    for(const u of [-39,8]){
      const a=u*d,r=u<0?37:42;
      curve(foam,[[a,-r],[a-13*d,-12,a-13*d,14,a,r],[a+15*d,r+4],[a+3*d,12,a+3*d,-14,a+15*d,-r-4]]);
    }
    curve(coral,[[1*d,5],[-18*d,0,-30*d,15],[-4*d,24,1*d,5]]);
    circle(47*d,-8,10,ink);circle(50*d,-11,3,white);
  });
  const kelp=(x,y,k)=>illustration(s,"Sea grass",x,y,k,({curve})=>{
    for(const [dx,h,c] of [[-41,96,aqua],[12,140,foam],[44,74,aqua]]){
      curve(c,[[0,0],[dx-22,-h*.42,dx+21,-h*.6,dx,-h],[dx+46,-h*.59,dx,-h*.5,11,0]]);
    }
  });
  const bottom=(y)=>{
    path(s,water,[[0,y-10],[270,y-81,453,y+12,718,y-30],[849,y-40,912,y-16,960,y-14],[960,540],[0,540]]);
    [64,110,147,768,817,871].forEach((x,i)=>kelp(x,y-7-i%2*4,[.61,1.06,.46,.73,1.39,.82][i]));
    path(s,ink,[[0,y-28],[178,y+15,231,y-3,492,y-11],[700,y-26,819,y-50,960,y-8],[960,540],[0,540]]);
  };
  const bubbles=(x,y)=>{
    for(let i=0;i<5;i++)ring(s,x+i%2*14,y-24*i,3+(i%3)*2,aqua,1.4);
  };
  slide.background={color:n===0||n===7?ink:foam};
  if(n===0||n===7){
    bottom(481);bubbles(816,189);bubbles(n?96:205,n?242:342);
    tag(s,80,41,800,honey,center);
    title(s,43,79,874,104,n?58:77,white,{...display,...center});
    copy(s,163,184,634,n?80:53,n?19:23,foam,center);
    if(!n){
      fish(451,341,1.67,1,orange);fish(667,287,.8,-1,honey);fish(640,398,.53,-1,honey);fish(278,432,.40,1,orange);
    }else{
      fish(461,344,.96,1,orange);
      pair(s,0,144,296,215,honey,{align:"center"});pair(s,1,567,296,203,honey,{align:"center"});
    }
    folio(s,foam);return;
  }
  if(n===3||n===5){
    tag(s,44,36,680,water);title(s,42,70,877,60,43,ink,display);
    copy(s,44,132,805,85,20,ink);
    rect(s,0,243,960,297,ink);
    columns(s,46,876,(i,x,w)=>{
      if(i)rule(s,x,288,x,439,aqua,1);
      pair(s,i,x+10,300,w-20,white,{align:"center",size:n===3?56:27,caption:honey,style:display,gap:44});
    });
    fish(821,243,.54,-1,orange);
    folio(s,foam);return;
  }
  const left=n===1||n===4;
  const x=left?44:401,bx=left?604:0;
  rect(s,bx,0,356,478,ink);
  kelp(bx+73,472,.98);kelp(bx+228,472,1.03);kelp(bx+299,472,.6);
  bubbles(bx+286,156);fish(bx+159,151,1.23,1,orange);fish(bx+201,274,.67,-1,honey);
  tag(s,x,35,502,water);
  title(s,x-2,69,520,109,42,ink,display);
  copy(s,x,182,514,102,19,ink);
  const gap=n===2?55:73;
  s.page.items.forEach(([k,v],i)=>{
    const y=(n===2?299:310)+i*gap;
    rule(s,x,y,x+514,y,water,1);
    label(s,k,x,y+15,188,water);
    txt(s,v,x+193,y+7,315,39,23,ink,{ ...display,...right });
  });
  folio(s,ink);
}

// A cream rink poster with a high-top quad skate. Twin wheel hubs recur
// in the booking sequence, the stock decision and the split attendance count.
function rink(s) {
  const {index:n,deck:{accent:red,dark:blue,soft:butter},slide}=s;
  const teal="08726B", pink="FFADCB", milk="FFFDF3";
  const skate=(x,y,k,boot)=>illustration(s,"High top skate",x,y,k,({block,curve,circle,line})=>{
    block(42,200,193,33,blue);
    curve(red,[[223,207],[271,216],[261,245],[239,245]]);
    for(const a of [75,201]){
      circle(a,241,45,blue);circle(a,241,36,red);circle(a,241,21,butter);
      circle(a,241,11,blue);circle(a-3,238,3,white);
    }
    curve(boot,[[18,18],[135,18],[155,111,165,117,244,139],[276,149,290,190,248,201],[31,201],[5,178,17,145,18,120]],blue,6);
    block(19,38,115,14,red);
    for(let i=0;i<3;i++)line(130+i*7,66+i*19,100+i*6,73+i*19,blue,7);
    curve(teal,[[17,94],[68,151,112,166,183,137],[151,175,78,185,17,135]]);
    curve(red,[[16,119],[70,169,104,172,176,148],[132,190,69,196,16,153]]);
    line(21,196,259,196,blue,8);
    circle(56,85,23,blue);circle(56,85,17,pink);circle(56,85,7,blue);
  });
  const stripes=(x,y,w)=>{
    for(const [i,c] of [red,pink,teal].entries())rect(s,x,y+i*14,w,10,c);
  };
  slide.background={color:n===4||n===7?pink:butter};
  if(n===0){
    stripes(0,62,960);
    disc(s,691,273,195,red);disc(s,691,273,165,pink);
    tag(s,49,156,424,blue);
    title(s,40,181,473,118,95,blue,{...bold,italic:true});
    txt(s,s.page.body.replace("rink on","rink\non"),49,309,407,89,25,blue,bold);
    skate(516,91,1.27,milk);
    stripes(0,433,478);
  }else if(n===2||n===5){
    tag(s,48,38,700,blue);
    title(s,42,73,871,73,53,blue,{...bold,italic:true});
    copy(s,47,151,678,92,20,blue);
    skate(746,52,.56,milk);
    stripes(0,327,960);
    columns(s,66,828,(i,x,w)=>{
      const cx=x+w/2, c=[blue,teal,blue][i];
      disc(s,cx,348,115,c);disc(s,cx,348,102,i===1?milk:pink);
      disc(s,cx,293,12,c);
      pair(s,i,x+28,322,w-56,blue,{size:19,align:"center",gap:31});
    });
  }else if(n===3){
    rect(s,0,0,960,213,blue);
    tag(s,45,30,612,butter);title(s,42,61,874,70,46,milk,{...bold,italic:true});
    copy(s,45,126,844,72,19,milk);
    columns(s,42,876,(i,x,w)=>{
      const cx=x+w/2;
      disc(s,cx,343,111,blue);disc(s,cx,343,99,[milk,pink,butter][i]);
      pair(s,i,x+46,293,w-92,blue,{size:53,align:"center",style:{...bold,italic:true}});
    });
  }else{
    const flip=n===4||n===6, x=flip?455:45, u=flip?49:572;
    tag(s,x,45,457,blue);
    title(s,x-3,92,471,124,44,blue,{...bold,italic:true});
    copy(s,x,221,425,118,20,blue);
    stripes(flip?0:549,232,411);
    skate(u,100,1.2,n===4?butter:milk);
    [0,1].forEach(i=>{
      rect(s,x+i*235,375,223,88,blue);
      pair(s,i,x+14+i*235,389,201,milk,{size:19,caption:butter});
    });
  }
  folio(s,blue);
}

// The loan proposal uses a long instrument elevation and a hanging loan
// ticket. The horizontal frets and strings are editable separately.
function lending(s) {
  const {index:n,deck:{accent:gold,dark:ink,soft:paper},slide}=s;
  const wood="9D451E", rose="B53F42",cream="FFDB95",rim="EF8551";
  const uke=(x,y,k)=>illustration(s,"Concert ukulele",x,y,k,({block,line,curve,circle})=>{
    const shape=[[90,0],[127,0,137,24,166,23],[183,22,196,12,217,16],[292,26,292,174,217,184],[191,191,185,177,165,177],[131,178,125,200,90,200],[-28,200,-28,0,90,0]];
    curve(wood,shape.map(p=>p.map((v,i)=>i%2?v+9:v)),ink,3);
    curve(gold,shape,ink,3);
    circle(162,100,47,rose);circle(162,100,43,paper);circle(162,100,39,ink);
    block(55,60,17,80,wood);block(61,66,5,68,paper);
    block(207,77,327,46,wood);block(207,77,326,40,ink);
    for(let i=0;i<13;i++){
      const a=217+13*i+.92*i*i;
      line(a,78,a,116,cream,1.5);
    }
    for(const a of [265,328,403])circle(a,97,3,cream);
    block(517,77,6,40,paper);
    for(const a of [554,595]){
      block(a-3,54,6,85,rose);
      for(const v of [55,140]){circle(a,v,10,rose);circle(a,v,7,paper);}
    }
    curve(rim,[[524,77],[614,64],[630,72],[630,122],[614,131],[524,117]],ink,3);
    for(const [i,a] of [554,595,595,554].entries()){
      const b=[78,84,111,116][i];
      line(65,85+i*8.5,523,85+i*8.5,paper,1.8);
      line(523,85+i*8.5,a,b,ink,1.5);circle(a,b,4,ink);
    }
  });
  const staff=(x,y,w,c)=>{
    for(let i=0;i<5;i++)rule(s,x,y+i*9,x+w,y+i*9,c,.85);
  };
  const ticket=(i,x,y,w,h)=>{
    const c=i%2?ink:gold, f=i%2?white:ink;
    path(s,c,[[x,y+15],[x+17,y],[x+w-17,y],[x+w,y+15],[x+w,y+h],[x,y+h]]);
    disc(s,x+w/2,y+18,5,paper);
    rule(s,x+13,y+40,x+w-13,y+40,f,1,"dash");
    pair(s,i,x+12,y+56,w-24,f,{align:"center",size:n===3?37:21,style:display,gap:32});
  };
  const navy=n===0||n===7;
  slide.background={color:navy?ink:paper};
  if(navy){
    tag(s,44,39,830,gold,center);
    title(s,33,71,894,94,n?54:71,paper,{...display,...center});
    copy(s,102,163,756,n?68:49,21,paper,center);
    const v=n?333:319;
    staff(0,v,960,"939FB8");
    if(!n)uke(104,229,1.22);
    else{
      uke(65,297,.71);
      ticket(0,521,263,180,191);ticket(1,719,263,191,191);
      frame(s,719,263,191,191,cream);
    }
    folio(s,paper);return;
  }
  tag(s,43,33,680,wood);title(s,41,70,881,66,44,ink,display);
  if(n===2){
    copy(s,45,144,862,79,20,ink);
    rect(s,47,246,489,185,ink);
    rect(s,56,255,471,167,cream);
    uke(78,268,.65);
    s.page.items.forEach(([k,v],i)=>{
      const y=242+69*i;
      rule(s,561,y,916,y,wood,1,"dash");
      label(s,k,561,y+18,89,wood);
      txt(s,v,652,y+11,261,37,22,ink,{...display,...right});
    });
  }else if(n===3||n===5){
    copy(s,45,145,831,87,20,ink);
    staff(0,319,960,wood);
    columns(s,43,890,(i,x,w)=>ticket(i,x,246,w-16,212));
  }else{
    staff(0,246,464,wood);
    uke(65,201,.6);
    copy(s,480,164,436,158,21,ink);
    rule(s,44,357,916,357,wood,1);
    columns(s,45,876,(i,x,w)=>{
      oval(s,x+15,418,13,9,rose,-20);rule(s,x+27,417,x+27,378,rose,3);
      pair(s,i,x+56,379,w-64,ink,{size:25,style:display,caption:wood});
    });
  }
  folio(s,ink);
}

// Every credited unit has one filled square. The worked example drives
// both the labels and the geometry; reject a stale percentage or gap.
function quota(s) {
  const {index:n,deck:{dark:ink,accent:blue,soft:ice,slides},slide}=s;
  const value=v=>Number(v.replace(/%?\*$/,""));
  const [earned,target,rate]=slides[3].items.map(([,v])=>value(v));
  const gap=value(slides[4].items[0][1]);
  if(earned+gap!==target || 100*earned!==target*rate || target!==20)throw new Error("Check quota example");
  const panel=n===0||n===3||n===7, bg=panel?blue:ice, fg=panel?white:ink;
  const mint="75F4D1";
  const grid=(x,y,d,fill,border,count,short=false)=>group(s,"Unit register",()=>{
    for(let i=0;i<target;i++){
      const a=x+i%5*d,b=y+Math.floor(i/5)*d,size=d*.8;
      const filled=i<count;
      if(filled)rect(s,a,b,size,size,fill);
      else frame(s,a,b,size,size,border,short?5:2);
    }
  });
  slide.background={color:bg};
  if(n===0){
    tag(s,41,49,380,white,code);title(s,39,106,415,191,78,white,bold,"Quota ");
    copy(s,43,332,392,99,24,ice);
    grid(488,99,88,mint,white,earned);
  }else if(n===3){
    tag(s,42,33,450,white,code);title(s,40,69,885,77,48,white);
    copy(s,43,140,801,91,21,white);
    grid(45,246,58,mint,white,earned);
    [0,1].forEach(i=>pair(s,i,375,240+i*117,168,white,{size:43,style:{...bold,...code}}));
    rect(s,584,246,331,216,ink);pair(s,2,600,286,299,mint,{size:81,align:"center",style:bold,gap:21});
  }else if(n===5){
    tag(s,42,35,647,blue,code);title(s,40,68,887,76,46,ink);
    copy(s,43,142,782,84,20,ink);
    s.page.items.forEach(([k,v],i)=>{
      const y=240+i*76, x=43+i*46;
      rect(s,x,y,783,66,[ink,blue,ink][i]);
      label(s,k,x+24,y+22,280,white,code);
      rule(s,x+298,y+11,x+298,y+55,mint,2);
      txt(s,v,x+327,y+7,418,52,26,white,bold);
    });
  }else if(n===1||n===6){
    tag(s,43,42,800,blue,code);title(s,41,86,876,72,44,ink);
    copy(s,44,155,841,83,20,ink);
    columns(s,43,892,(i,x,w)=>{
      rect(s,x,263,w-17,198,i?blue:white);
      frame(s,x+30,297,33,33,i?white:blue,3);
      if(i)rect(s,x+36,303,21,21,mint);
      pair(s,i,x+28,358,w-68,i?white:ink,{size:29,style:bold,caption:i?white:blue,gap:25});
    });
  }else{
    tag(s,43,34,834,fg,code);
    title(s,41,75,891,69,45,fg);
    grid(560,167,72,panel?mint:blue,panel?white:n===4?ink:blue,earned,n===4);
    copy(s,43,160,452,122,21,fg);
    s.page.items.forEach(([k,v],i)=>{
      const y=311+74*i;
      rule(s,43,y,495,y,fg,1.3);
      if(n===2){
        if(!i)rect(s,46,y+20,27,27,blue);else frame(s,46,y+20,27,27,blue,2);
      }
      label(s,k,n===2?93:43,y+21,179,fg,code);
      txt(s,v,238,y+11,255,44,23,fg,{...bold,...right});
    });
  }
  folio(s,fg,[0,2,3,4,7].includes(n)?"* Illustrative unit grid and figures":undefined);
}

// Looking at the Moon with the bright limb on the right. The second
// half-ellipse moves from a crescent through a diameter to a gibbous disk.
function moon(s) {
  const {index:n,deck:{accent:glow,soft:mist,dark:plum},slide}=s;
  const night="514074", violet="8B78CA",chalk="FFFAE9",dust="EFBD60";
  const disk=(x,y,r,bend,craters=false)=>illustration(s,"Moon phase",x,y,r/100,({circle,curve})=>{
    circle(0,0,103,violet);circle(0,0,100,night);
    const t=100*bend;
    curve(glow,[[0,-100],[55.23,-100,100,-55.23,100,0],[100,55.23,55.23,100,0,100],
      [.5523*t,100,t,55.23,t,0],[t,-55.23,.5523*t,-100,0,-100]]);
    if(craters){
      for(const [a,b,d] of [[38,-46,11],[54,-23,6],[20,51,15],[47,58,6],[76,12,8]])circle(a,b,d,dust);
      if(bend<-.45)for(const [a,b,d] of [[-26,-54,16],[-41,-23,4],[-33,24,9]])circle(a,b,d,dust);
    }
  });
  const star=(x,y,r,c)=>path(s,c,[[x,y-r],[x+r*.2,y-r*.15],[x+r*.75,y],[x+r*.2,y+r*.15],[x,y+r],[x-r*.2,y+r*.15],[x-r*.75,y],[x-r*.2,y-r*.15]]);
  const rays=(x,y,r)=>group(s,"Lamp rays",()=>{
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,dx=Math.cos(a),dy=Math.sin(a);
      rule(s,x+dx*(r+7),y+dy*(r+7),x+dx*(r+20),y+dy*(r+20),glow,3);
    }
    disc(s,x,y,r,glow);
  });
  slide.background={color:plum};
  if(!n){
    tag(s,46,51,361,glow);
    title(s,43,103,455,193,65,chalk,display,"did ");
    copy(s,47,303,380,101,24,mist);
    disk(696,232,172,-.53,true);
    for(const [x,y,r] of [[488,96,15],[863,66,9],[483,293,10],[896,351,16],[611,428,10]])star(x,y,r,glow);
    [[413,429,.73],[478,429,.35],[543,429,0]].forEach(([x,y,t])=>disk(x,y,23,t));
  }else if(n===3||n===4||n===5){
    tag(s,44,30,866,glow,center);title(s,41,59,878,70,46,chalk,{...display,...center});
    copy(s,81,129,798,79,20,mist,center);
    columns(s,57,846,(i,x,w)=>{
      const u=x+w/2;
      if(n!==4)disk(u,299,74,(n===3?[.69,0,-.61]:[.79,.38,-.35])[i],i===2);
      else if(!i)rays(u,296,54);
      else if(i===1)disk(u,297,63,0);
      else{
        path(s,chalk,[[u-90,297],[u,197,u+90,297],[u,397,u-90,297]]);
        disc(s,u,297,44,violet);disc(s,u,297,24,plum);disc(s,u-9,288,7,white);
      }
      pair(s,i,x+7,393,w-14,chalk,{align:"center",size:25,style:display,caption:glow});
      if(n===5&&i<2)draw(s,"chevron",x+w-10,284,20,30,mist);
    });
  }else if(n===2){
    tag(s,44,31,425,glow);title(s,42,74,880,78,46,chalk,display);
    copy(s,45,148,790,74,20,mist);
    rays(98,312,36);
    for(const dy of [-30,0,30])rule(s,164,312+dy,250,312+dy,glow,2);
    // Light comes from the left in this side view. The Earth view has its
    // own orientation and the lit disk is smaller than a semicircle here.
    group(s,"Sunlit hemisphere",()=>{
      disc(s,350,312,73,night);
      path(s,glow,[[350,239],[309.7,239,277,271.7,277,312],[277,352.3,309.7,385,350,385]]);
    });
    rule(s,492,243,492,454,violet,1);
    disk(708,312,73,.55);
    pair(s,0,217,406,266,chalk,{align:"center",caption:glow});
    pair(s,1,568,406,280,chalk,{align:"center",caption:glow});
  }else{
    tag(s,45,46,458,glow);
    title(s,42,94,449,126,47,chalk,display);
    copy(s,45,242,440,138,21,mist);
    if(n===6){
      for(const x of [600,807]){
        rays(x-54,230,19);disc(s,x+15,230,27,violet);
        path(s,violet,[[x-12,299],[x-10,256,x+40,256,x+42,299]]);
        const raised=x===807;
        const y=raised?157:230;
        rule(s,x+18,274,x+65,y,violet,7);
        disc(s,x+69,y,17,raised?glow:night);
        ring(s,x+69,y,18,raised?glow:mist,1.2);
        if(raised)rule(s,x-34,215,x+50,165,glow,1.7,"dash");
      }
    }else{
      disk(604,218,83,.68);disk(810,218,83,-1,true);
      star(719,108,13,glow);star(685,320,9,mist);star(897,132,8,glow);
    }
    for(let i=0;i<2;i++)pair(s,i,506+i*207,388,192,chalk,{align:"center",caption:glow,size:21,style:display});
  }
  folio(s,mist);
}

// The frame is the unit of analysis. The same sound word is set at three
// offsets to demonstrate a gap, a tangency and a crossing.
function lettering(s) {
  const {index:n,deck:{accent:red,dark:ink,soft:stock},slide}=s;
  const pale="FFD8CE";
  const type={...bold,italic:true};
  const hatch=(x,y,w,h)=>{
    group(s,"Hatching",()=>{
      for(let j=0;j<w-h;j+=10)rule(s,x+j,y+h,x+j+h,y,ink,1.75);
    });
  };
  const panel=(x,y,w,h,kind)=>{
    const border=4,edge=x+w;
    rect(s,x,y,w,h,white);
    if(kind!=="open")frame(s,x,y,w,h,ink,border);
    if(kind==="open")hatch(x+8,y+h-25,w-10,16);
    const fs=h*.39;
    const rightEdge=edge+({gap:-24,touch:2.2,cross:w*.24,open:-20})[kind];
    // The horizontal offset includes the typeface's right side bearing.
    txt(s,"TAP",rightEdge-fs*2.28,y+h*.25,fs*2.28,h*.53,fs,red,{...bold,...right});
    for(let i=0;i<3;i++){
      const a=x+14+i*14;
      rule(s,a,y+17-i*1.5,a+11-i*5,y+29,ink,2.5);
    }
  };
  slide.background={color:stock};
  if(!n){
    rect(s,0,0,960,19,ink);
    tag(s,43,49,506,red);
    title(s,40,114,404,177,64,ink,display,"the ");
    copy(s,43,307,359,97,23,ink);
    hatch(43,429,351,20);
    rect(s,469,78,348,366,ink);
    panel(458,65,347,365,"cross");
    hatch(483,366,297,34);
  }else if(n===2||n===3){
    tag(s,44,32,630,red);
    title(s,42,66,879,75,44,ink,display);
    copy(s,44,136,856,86,19,ink);
    columns(s,44,890,(i,x,w)=>{
      const kind=["gap","touch","cross"][i];
      panel(x+7,245,206,121,kind);
      pair(s,i,x+7,386,w-24,ink,{size:n===3?32:22,style:n===3?type:display,caption:red});
    });
  }else if(n===5){
    rect(s,0,0,380,483,ink);tag(s,40,45,329,pale);
    title(s,39,82,308,162,41,white,display);
    copy(s,41,251,292,188,19,white);
    s.page.items.forEach((_,i)=>{
      const x=420+i*35,y=48+i*145;
      rect(s,x+7,y+8,417,113,ink);
      rect(s,x,y,417,113,i===1?pale:white);frame(s,x,y,417,113,ink,3);
      txt(s,["A","B","C"][i],x+18,y+13,72,84,58,red,type);
      pair(s,i,x+116,y+24,267,ink,{size:24,style:display});
    });
  }else{
    tag(s,44,43,720,red);hatch(544,44,390,18);
    title(s,41,80,887,72,46,ink,display);
    copy(s,44,163,358,219,21,ink);
    const kinds=({1:["gap","cross"],4:["gap","gap"],6:["touch","open"],7:["touch","cross"]})[n];
    for(let i=0;i<2;i++){
      const x=411+i*267;
      panel(x,196,200,142,kinds[i]);
      pair(s,i,x,367,247,ink,{size:21,style:display,caption:red});
    }
  }
  folio(s,ink);
}

// History taking. A cut orange places the fictional account in a kitchen.
// A ruled case note and broken date line preserve the unanswered fields.
function history(s) {
  const {index:n,deck:{accent:zest,dark:leaf,soft:ivory},slide}=s;
  const orange="D46825",sage="D5E7D9",fern="397A56",rust="923914";
  const fruit=(x,y,r)=>illustration(s,"Orange slice",x,y,r/100,({circle,curve})=>{
    circle(0,0,100,orange);circle(0,0,94,zest);circle(0,0,87,ivory);
    for(let i=0;i<9;i++){
      const a=i*2*Math.PI/9, v=(m,t)=>[m*Math.cos(a+t),m*Math.sin(a+t)];
      curve(i%3===0?"F78C35":zest,[
        v(12,.33),v(75,.035),[...v(92,.34),...v(75,.66)],v(12,.40)]);
      const [cx,cy]=v(63,.35);
      circle(cx,cy,3.2,"FFDC91");
    }
    circle(0,0,8,ivory);
  });
  const sprig=(x,y,k)=>illustration(s,"Citrus leaf",x,y,k,({curve,line})=>{
    curve(fern,[[0,0],[27,-91,91,-75,157,-68],[135,-16,82,19,0,0]]);
    line(1,0,117,-50,sage,2.2);
  });
  const hero=n===0||n===7;
  slide.background={color:hero?sage:ivory};
  if(hero){
    fruit(721,292,157);sprig(696,128,1.04);
    fruit(583,387,82);
    tag(s,44,65,479,rust);
    title(s,42,113,441,146,n?46:62,leaf,display,n?"question ":undefined);
    copy(s,45,266,n?423:369,n?109:90,n?19:22,leaf,roman);
    if(n)for(let i=0;i<2;i++)pair(s,i,45+i*212,395,204,leaf,{size:19,caption:rust});
    else rule(s,44,410,400,410,leaf,1.4);
  }else if(n===3||n===5){
    tag(s,44,38,580,rust);
    title(s,42,71,885,79,42,leaf,display);
    copy(s,44,153,748,84,20,leaf);
    fruit(860,198,44);
    const pos=[98,391,686];
    for(let i=0;i<3;i++){
      if(i>0)rule(s,pos[i-1]+17,305,pos[i]-17,305,leaf,2,n===3&&i===2?"dash":"solid");
      const uncertain=i===2&&n===3;
      disc(s,pos[i],305,16,uncertain?ivory:leaf);
      ring(s,pos[i],305,17,leaf,2);
      if(!uncertain)disc(s,pos[i],305,7,zest);
      pair(s,i,pos[i]-45,355,270,leaf,{size:23,style:display,caption:rust,gap:34});
    }
  }else if(n===2||n===6){
    tag(s,43,36,565,rust);
    title(s,40,78,881,70,45,leaf,display);
    copy(s,44,154,752,97,21,leaf);
    fruit(862,204,47);
    rect(s,46,284,870,170,sage);
    rule(s,479,315,479,421,leaf,1);
    for(let i=0;i<2;i++){
      pair(s,i,81+432*i,328,364,leaf,{size:28,style:display,caption:rust,gap:33});
    }
  }else{
    const onLeft=n===4,x=onLeft?371:44,u=onLeft?0:638;
    rect(s,u,0,322,477,sage);
    sprig(u+111,178,.97);
    fruit(u+156,282,111);
    tag(s,x,36,533,rust);
    title(s,x-2,79,542,112,42,leaf,display);
    copy(s,x,197,525,106,20,leaf);
    for(let i=0;i<2;i++){
      const y=320+66*i;
      rule(s,x,y,x+529,y,fern,.9);
      label(s,s.page.items[i][0],x,y+21,190,rust);
      txt(s,s.page.items[i][1],x+199,y+12,327,38,23,leaf,{...display,...right});
    }
  }
  folio(s,leaf,"Fictional case for discussion");
}

// Schematic traces use a fixed drawing, never a recording. A listening
// window moves from the signal to the blind review and the field trial.
function birds(s) {
  const {index:n,deck:{accent:lime,dark:moss,soft:light},slide}=s;
  const cyan="75E7D5",amber="FFC777",line="3A766D",deep="071B1C";
  const bird=(x,y,k)=>illustration(s,"Listening post bird",x,y,k,({curve,circle,line})=>{
    line(134,159,120,204,amber,5);line(161,161,149,204,amber,5);
    line(116,204,137,204,amber,5);line(145,204,166,204,amber,5);
    curve(amber,[[213,45],[271,54],[219,65]]);
    curve(lime,[[8,140],[94,98],[159,60,131,14,185,12],[225,9,235,48,224,72],
      [207,110,215,160,152,177],[103,190,104,147,73,148],[12,160],[42,145]]);
    curve(moss,[[44,130],[93,116,113,54,183,81],[157,143,93,147,44,130]]);
    curve(cyan,[[56,128],[108,100,133,90,155,90],[135,123,89,137,56,128]]);
    circle(196,43,12,deep);circle(200,39,4,white);
  });
  const waveform=(x,y,w,h,focus)=>{
    const amp=[.08,.14,.21,.28,.12,.08,.09,.18,.35,.46,.38,.22,.12,.08,.12,.17,.26,.45,.72,.65,.4,.24,.14,.28,.57,.91,.97,.76,.58,.8,.52,.33,.15,.12,.1,.07,.05,.11,.15,.33,.39,.48,.31,.21,.17,.12,.06,.1];
    const step=w/amp.length;
    group(s,"Illustrative sound trace",()=>{
      amp.forEach((v,i)=>{
        const active=i>=focus&&i<focus+11;
        rect(s,x+step*i,y-h*v*.5,step*.54,h*v,active?lime:cyan);
      });
    });
    frame(s,x+step*focus-4,y-h*.59,11*step+5,h*1.18,amber,2);
  };
  slide.background={color:moss};
  if(!n||n===7){
    rect(s,0,0,960,352,deep);
    tag(s,43,49,531,lime,code);
    title(s,40,97,544,126,n?47:76,white,bold);
    copy(s,45,235,504,90,n?19:23,light);
    bird(549,74,1.35);
    if(!n)waveform(44,421,875,95,22);
    else for(let i=0;i<2;i++)pair(s,i,45+440*i,386,409,white,{size:25,caption:lime,style:code});
  }else if(n===2||n===5){
    tag(s,44,31,816,lime,code);
    title(s,41,69,879,65,43,white);
    copy(s,44,137,798,76,20,light);
    waveform(47,293,862,104,n===2?21:8);
    columns(s,43,888,(i,x,w)=>{
      rule(s,x,381,x+w-24,381,i===1?amber:cyan,2);
      pair(s,i,x,395,w-21,white,{size:21,style:code,caption:lime});
    });
  }else if(n===3){
    tag(s,44,38,661,lime,code);title(s,42,76,877,76,44,white);
    rect(s,43,177,374,285,deep);
    copy(s,68,190,318,176,20,light);
    waveform(73,401,312,58,22);
    s.page.items.forEach(([k,v],i)=>{
      const y=177+i*98,c=[white,lime,amber][i];
      rule(s,475,y,917,y,line,1);
      label(s,k,476,y+32,260,c,code);
      txt(s,v,748,y+10,161,71,42,c,{...code,...bold,...right});
    });
  }else{
    tag(s,44,44,448,lime,code);
    title(s,40,86,484,134,47,white);
    copy(s,44,228,462,153,21,light);
    rect(s,546,32,371,331,deep);
    if(n===4){
      [0,1,2].forEach(i=>waveform(570,95+i*101,315,58,[22,4,34][i]));
    }else{
      bird(634,54,.96);
      waveform(573,297,315,60,n===6?11:22);
    }
    for(let i=0;i<2;i++){
      const x=44+i*446;
      rule(s,x,390,x+422,390,line,1.4);
      pair(s,i,x,401,419,white,{size:21,caption:i?amber:lime,style:code});
    }
  }
  folio(s,light,n===3?"* Illustrative counts and signal":n===7?undefined:"Illustrative signal");
}

// Character turnaround. A change of gaze, an envelope or a simplified shell
// changes the same editable figure without flattening the drawing.
function pip(s) {
  const {index:n,deck:{accent:pink,dark:plum,soft:paper},slide}=s;
  const lilac="BD9CEE",teal="8AE6BE",candy="FFC4D6",lemon="FFE49E";
  const courier=(x,y,k,pose="hello",stripe=true,mail=true)=>illustration(s,"Pip the snail",x,y,k,({curve,ellipse,circle,line})=>{
    ellipse(153,215,137,9,lilac);
    // The tail sweeps up into the head.
    curve(teal,[[4,195],[68,186,125,182,203,148],[210,64,302,64,307,135],
      [311,194,267,212,209,212],[134,212],[43,217,4,195]],plum,4);
    for(const i of [0,1]){
      const dx=pose==="seek"?17:pose==="leave"?-15:0;
      const a=235+i*44+dx+(i?10:-6), b=pose==="seek"?65-i*18:pose==="leave"?63+i*6:47-i*16;
      line(241+36*i,113,a,b,plum,5);
      circle(a,b,22,plum);circle(a,b,18,white);
      circle(a+(pose==="leave"?-7:6),b+(pose==="seek"?5:0),10,plum);
      circle(a+(pose==="leave"?-4:9),b+(pose==="seek"?1:-4),3,white);
    }
    ellipse(231,148,11,7,pink);ellipse(289,146,9,7,pink);
    curve(plum,[[248,136],[262,149,277,135],[264,161,248,136]]);
    circle(124,125,82,plum);circle(124,125,78,lemon);
    if(stripe){
      curve(plum,[[66,178],[26,40,193,14,191,125],[192,207,66,208,83,115],[94,73,165,75,161,122],
        [161,152,113,158,115,124],[117,104,141,108,139,122],[140,130,131,131,128,124],
        [127,146,157,135,152,116],[145,82,86,90,92,134],[98,192,192,178,181,111],[163,21,38,69,66,178]]);
    }
    if(mail){
      curve(pink,[[26,52],[126,15],[151,82],[51,119]],plum,4);
      line(26,52,97,80,plum,4);line(97,80,126,15,plum,4);
      circle(96,80,10,plum);circle(96,80,6,white);
    }
  });
  const stamp=(x,y,w)=>{
    rect(s,x,y,w,w,white);
    for(let i=0;i<=10;i++)for(const t of [0,1]){
      disc(s,x+i*w/10,y+t*w,w/36,paper);disc(s,x+t*w,y+i*w/10,w/36,paper);
    }
    frame(s,x+14,y+14,w-28,w-28,plum,1.2);
  };
  slide.background={color:paper};
  if(!n||n===7){
    rect(s,0,0,960,481,candy);
    disc(s,687,242,209,paper);
    tag(s,45,62,394,plum);
    title(s,42,103,416,n?138:183,n?48:73,plum,{...display,italic:true},n?"should ":"Pip ");
    copy(s,44,n?242:309,400,n?118:102,n?19:24,plum,roman);
    courier(485,89,1.34,n?"seek":"hello");
    if(n)for(let i=0;i<2;i++)pair(s,i,45+i*210,383,193,plum,{size:19});
  }else if(n===2||n===4||n===5){
    tag(s,43,31,874,plum,center);title(s,34,62,892,71,46,plum,{...display,...center,italic:true});
    copy(s,88,130,784,76,19,plum,center);
    columns(s,44,872,(i,x,w)=>{
      const pose=n===2?["seek","hello","leave"][i]:["leave","seek","hello"][i];
      if(n===5&&i===1){
        stamp(x+60,210,170);courier(x+84,256,.36,pose,false);
      }else courier(x+28,208,.74,pose,!(n===4&&i===0),n===4?i===2:n!==2||i!==2);
      pair(s,i,x+6,404,w-12,plum,{size:22,style:display,align:"center"});
    });
  }else if(n===3||n===6){
    tag(s,43,29,831,plum);title(s,41,62,866,73,46,plum,display);
    copy(s,44,136,835,78,20,plum);
    if(n===3){
      courier(119,210,.91);
      stamp(641,244,146);courier(664,281,.32,"hello",false);
    }else{
      stamp(154,208,198);courier(172,218,.52,"hello",false);
      stamp(605,208,198);courier(643,261,.4,"hello",false);
    }
    for(let i=0;i<2;i++)pair(s,i,77+i*454,419,368,plum,{size:20,align:"center",style:display});
  }else{
    tag(s,45,48,743,plum);
    title(s,42,94,428,122,43,plum,display);
    copy(s,44,232,399,125,20,plum);
    stamp(530,60,375);courier(571,138,.94,"seek");
    for(let i=0;i<2;i++)pair(s,i,45+i*226,390,220,plum,{size:21,style:display});
  }
  folio(s,plum);
}

// A saved garment is a persistent object, with a bookmark, variant swatches
// and a return path. The release plan follows its changing states.
function cart(s) {
  const {index:n,deck:{accent:purple,dark:ink,soft:lilac},slide}=s;
  const cloth="C5A9F8",red="F67E61",deepRed="A33425",peach="FFE4D9";
  const shirt=(x,y,k,c)=>illustration(s,"Saved shirt",x,y,k,({block,curve,line})=>{
    curve(c,[[0,49],[81,7],[113,7],[120,51,192,51,199,7],[232,7],
      [312,49],[278,127],[236,110],[236,252],[76,252],[76,110],[34,127]],ink,4);
    curve(purple,[[96,7],[115,7],[126,45,187,45,197,7],[215,7],[207,69,107,69,96,7]],ink,3);
    line(35,112,76,96,ink,2);line(277,112,236,96,ink,2);
    line(78,239,234,239,ink,2);
    block(168,87,46,42,lilac);line(168,94,214,94,ink,2);
  });
  const save=(x,y,k,c)=>illustration(s,"Bookmark",x,y,k,({curve,line})=>{
    curve(c,[[0,0],[58,0],[58,86],[29,62],[0,86]],ink,3);
    line(15,27,24,36,ink,4);line(24,36,45,16,ink,4);
  });
  const large=n===0||n===7;
  slide.background={color:large?purple:lilac};
  if(large){
    rect(s,0,0,483,540,ink);
    rect(s,535,68,371,375,white);
    rect(s,548,81,345,309,lilac);
    shirt(573,141,.87,cloth);
    save(819,68,.91,red);
    for(let i=0;i<3;i++)disc(s,575+i*32,416,10,[cloth,red,ink][i]);
    ring(s,575,416,14,ink,1.5);
    tag(s,45,55,389,peach);
    title(s,41,97,411,176,n?47:69,white,bold,n?"a ":"for ");
    copy(s,44,277,383,n?111:105,n?19:23,lilac);
    if(n)for(let i=0;i<2;i++)pair(s,i,44+i*213,400,200,peach,{size:19});
    folio(s,white);return;
  }
  tag(s,44,32,777,purple);
  title(s,41,66,879,76,42,ink);
  if(n===2||n===5){
    copy(s,44,140,804,85,20,ink);
    columns(s,44,900,(i,x,w)=>{
      rect(s,x,253,w-41,216,white);
      rect(s,x+9,262,w-59,110,i===1?peach:lilac);
      shirt(x+78,268,.36,cloth);
      if(i===(n===2?1:0))save(x+197,262,.55,red);
      if(i===2 || (n===5&&i===1)){
        disc(s,x+212,291,16,purple);
        rule(s,x+204,291,x+210,297,white,2.5);
        rule(s,x+210,297,x+220,285,white,2.5);
      }
      pair(s,i,x+14,385,w-67,ink,{align:"center",size:21,caption:purple});
      if(i<2)draw(s,"rightArrow",x+w-34,350,27,18,purple);
    });
  }else if(n===3){
    copy(s,44,141,791,77,20,ink);
    const values=s.page.items.map(([,v])=>Number(v.replace("*","")));
    if(values[0]!==values[1]+values[2]||values[0]!==16)throw new Error("Check restore example");
    group(s,"Restore attempts",()=>{
      for(let i=0;i<values[0];i++){
        const x=46+(i%8)*61,y=265+Math.floor(i/8)*93,ok=i<values[1];
        rect(s,x,y,52,82,ok?purple:red);
        if(ok){
          rule(s,x+13,y+43,x+21,y+51,white,4);
          rule(s,x+21,y+51,x+39,y+31,white,4);
        }else rule(s,x+12,y+41,x+40,y+41,ink,4);
      }
    });
    s.page.items.forEach(([k,v],i)=>{
      const y=236+i*76,c=i===2?deepRed:ink;
      rule(s,577,y,915,y,c,1.2);
      label(s,k,577,y+26,189,c);txt(s,v,765,y+10,144,55,33,c,{...bold,...right});
    });
  }else{
    rect(s,43,168,329,294,white);
    shirt(69,228,.72,cloth);
    if(n===6){
      disc(s,324,205,29,red);rule(s,308,205,340,205,ink,6);
    }else if(n===4)save(300,168,.8,red);
    else{
      rect(s,305,179,26,142,red);rect(s,331,179,24,112,peach);
      for(let i=0;i<4;i++)rule(s,307+i*7,321,307+i*7,333,red,2);
    }
    copy(s,414,164,503,111,20,ink);
    for(let i=0;i<2;i++){
      const y=300+i*86;
      rect(s,418,y,497,72,i?purple:white);
      label(s,s.page.items[i][0],437,y+24,185,i?white:purple);
      txt(s,s.page.items[i][1],625,y+13,266,46,22,i?white:ink,{...bold,...right});
    }
  }
  folio(s,ink);
}

const designs = {
  "business-plan": booth, "pitch-deck": tennis, "company-profile": aquarium, marketing: rink,
  "project-proposal": lending, "sales-report": quota,
  education: moon, "thesis-defense": lettering, medical: history,
  "artificial-intelligence": birds, portfolio: pip, "product-roadmap": cart,
};
const selection = new Set(process.argv.slice(2));
const decks = seeds.filter(d=>!selection.size || selection.has(d.slug));
if (selection.size && decks.length!==selection.size) throw new Error("Unknown template slug");
await mkdir(out,{ recursive:true });
for (const deck of decks) {
  if (deck.slides.length!==8 || deck.slides.slice(1).some(p=>![2,3].includes(p.items?.length))) {
    throw new Error("Invalid story for "+deck.slug);
  }
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = deck.description;
  pptx.theme = { headFontFace:deck.fonts.includes(serif)?serif:sans, bodyFontFace:sans, lang:"en-US" };
  const states = deck.slides.map((page,index)=>{
    const s = { deck, page, index, slide:pptx.addSlide(), count:0, groups:[] };
    designs[deck.categorySlug](s);
    return s;
  });
  const archive = await JSZip.loadAsync(await pptx.write({ outputType:"nodebuffer" }));
  for (const s of states) {
    const file = "ppt/slides/slide"+(s.index+1)+".xml";
    archive.file(file,groupShapes(await archive.file(file).async("string"),s));
  }
  await writeFile(new URL(deck.slug+".pptx",out),await archive.generateAsync({ type:"nodebuffer", compression:"DEFLATE" }));
  console.log("Created "+deck.slug);
}
