import { mkdir, readFile, writeFile } from "node:fs/promises";
import PptxGenJS from "pptxgenjs";
import JSZip from "jszip";

const seeds = JSON.parse(await readFile(new URL("../lib/template-seeds-2026-12-16.json", import.meta.url), "utf8"));
const out = new URL("../public/templates/files/", import.meta.url);
const white = "FFFFFF";
const sans = "Liberation Sans", serif = "Liberation Serif", mono = "Liberation Mono";
const bold = { bold: true }, center = { align: "center" }, right = { align: "right" };
const roman = { fontFace: serif }, display = { ...roman, bold: true }, code = { fontFace: mono };

// Sheet coordinates are points. All illustrations are collections of PowerPoint
// shapes. Keep parts such as the clock hands individually selectable.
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
function balance(value) {
  const cuts = [...value.matchAll(/ /g)].map(m=>m.index);
  if (!cuts.length) return value;
  const split = cuts.reduce((a,b)=>Math.abs(a-value.length/2)<Math.abs(b-value.length/2)?a:b);
  return value.slice(0,split)+"\n"+value.slice(split+1);
}
function footer(s, color) {
  const {deck,page,index} = s;
  txt(s,deck.shortName,44,500,344,22,11,color,bold);
  if (deck.categorySlug==="education" || page.items?.flat().some(v=>v.includes("*"))) {
    const note = deck.categorySlug==="education" ? "* Example times for practice" : "* Illustrative sample figures";
    txt(s,note,390,499,366,24,12,color,{ ...bold,...center });
  }
  txt(s,"0"+(index+1)+" / 08",790,500,126,22,11,color,{ ...right,...bold,charSpacing:1.4 });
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

// A pair of fluted tapers, a color sample and a case ledger.
function candles(s) {
  const { index:n, page:p, deck:{dark:plum, soft:paper, accent:gold} } = s;
  const rose = "DD7E86", fig = "90405A", apricot = "FF9C62", dim = "57334A";
  const night = [0,3,7].includes(n), fg = night?paper:plum;
  s.slide.background = { color:night?plum:paper };
  function taper(x, y, h, r, wax, shadow, lit) {
    group(s,"Fluted candle",()=>{
      const top = y-h;
      if (lit) {
        path(s,gold,[[x,top-7],[x-r*1.2,top-25,x+3,top-37,x+4,top-67],[x+r,top-35,x+r*0.85,top-12,x,top-7]]);
        oval(s,x,top-20,r*0.28,13,paper);
      }
      rule(s,x,top,x-1,top-13,lit?fig:plum,2);
      path(s,wax,[[x-r,y],[x-r,top+18],[x-r,top+6,x-4,top],[x+3,top],[x+r,top+7,x+r,top+18],[x+r,y]]);
      for (let j=-1;j<=1;j++) rect(s,x+r*j*0.56-r*0.09,top+24,r*0.18,h-24,shadow);
      rect(s,x-r-5,y-9,r*2+10,14,lit?gold:plum);
      rect(s,x-4,y+4,8,21,lit?gold:plum);
      oval(s,x,y+27,r+15,5,lit?gold:plum);
    });
  }
  function glint(x,y,r,c) {
    path(s,c,[[x,y-r],[x+2,y-1,x+r*0.67,y],[x+2,y+1,x,y+r],[x-2,y+1,x-r*0.67,y],[x-2,y-1,x,y-r]]);
  }
  if (n===0 || n===7) {
    disc(s,715,247,194,dim);
    oval(s,715,419,176,20,"1B101E");
    taper(659,387,259,28,apricot,"D55343",true);
    taper(775,387,190,28,rose,fig,true);
    for (const [x,y,r] of [[595,212,12],[713,159,18],[830,102,10],[854,304,15],[601,320,6]]) glint(x,y,r,gold);
    label(s,p.eyebrow,53,55,416,gold);
    rule(s,54,98,152,98,gold,2);
    txt(s,balance(p.title),50,n?114:105,469,n?110:199,n?45:76,paper,display);
    txt(s,p.body,54,n?231:306,416,98,n?18:22,paper);
    if (n) p.items.forEach(([k,v],i)=>{
      label(s,k,54+216*i,362,204,gold);
      txt(s,v,54+216*i,386,205,42,21,paper,roman);
    });
  } else if (n===2 || n===5) {
    label(s,p.eyebrow,55,34,850,fig,center);
    txt(s,p.title,35,62,890,68,48,plum,{ ...display,...center });
    txt(s,p.body,119,137,722,63,18,plum,center);
    p.items.forEach(([k,v],i)=>{
      const x = 192+288*i;
      if (n===2) {
        for (const j of i===2?[-3,-1,1,3]:[-1,1]) {
          const warm = i===0 || (i===2&&j<0);
          taper(x+j*(i===2?27:30),322,92,i===2?10:13,warm?apricot:fig,warm?"D55941":rose,false);
        }
      } else {
        disc(s,x,284,55,[apricot,rose,plum][i]);
        glint(x,284,37,i===2?gold:plum);
        if (i<2) rule(s,x+72,284,x+216,284,fig,1.3);
      }
      label(s,k,x-111,370,222,fig,center);
      txt(s,v,x-120,395,240,43,26,plum,{ ...center,...display });
    });
  } else if (n===3) {
    label(s,p.eyebrow,57,57,340,gold);
    txt(s,balance(p.title),54,106,414,117,44,paper,display);
    txt(s,p.body,57,248,375,132,18,paper);
    rect(s,495,54,407,392,paper);
    frame(s,507,66,383,368,fig);
    glint(698,111,25,fig);
    p.items.forEach(([k,v],i)=>{
      const y=149+86*i;
      rule(s,535,y,861,y,fig,i===2?2:0.6);
      label(s,k,540,y+30,164,fig);
      txt(s,v,705,y+3,150,71,40,plum,{ ...display,...right });
    });
  } else {
    rect(s,0,0,343,474,night?dim:"F5D8C7");
    const warm = n!==6;
    for (const j of [-1,1]) taper(173+j*42,364,j<0||n!==1?238:150,19,warm?apricot:fig,warm?"CC5840":rose,false);
    if (n===4) {
      rect(s,70,245,205,52,paper);
      frame(s,75,250,195,42,fig);
      glint(173,271,17,fig);
    }
    label(s,p.eyebrow,400,53,500,fig);
    txt(s,balance(p.title),397,91,515,119,43,plum,display);
    txt(s,p.body,400,221,475,90,18,plum);
    p.items.forEach(([k,v],i)=>{
      const y=340+i*54;
      rule(s,400,y,886,y,fig);
      label(s,k,400,y+15,183,fig);
      txt(s,v,592,y+4,294,42,24,plum,{ ...roman,...right });
    });
  }
  footer(s,fg);
}

// A rigid suitcase with a handle, ribs and changeable voting tags.
function trip(s) {
  const { index:n,page:p,deck:{ dark:ink,soft:lilac,accent:lime } } = s;
  const purple="5B37CB", pink="FF9AB7";
  const dark = [0,3,5].includes(n);
  const fg = dark?white:ink, bg = dark?ink:lilac;
  s.slide.background = { color:bg };
  function check(x,y,r,fill,mark) {
    disc(s,x,y,r,fill);
    rule(s,x-r*0.51,y,x-r*0.12,y+r*0.4,mark,r*0.19);
    rule(s,x-r*0.12,y+r*0.4,x+r*0.52,y-r*0.37,mark,r*0.19);
  }
  function luggage(x,y,k,c) {
    group(s,"Travel case",()=>{
      for (const j of [28,195]) disc(s,x+j*k,y+264*k,15*k,dark?lilac:ink);
      frame(s,x+73*k,y-51*k,78*k,80*k,dark?lilac:ink,10*k);
      draw(s,"roundRect",x,y,224*k,260*k,c);
      for (let j=0;j<5;j++) rect(s,x+(31+j*39)*k,y+22*k,6*k,214*k,ink,{ fill:{color:ink,transparency:77} });
      rect(s,x,y+124*k,k*224,21*k,ink);
      rect(s,x+81*k,y+115*k,62*k,39*k,white);
      rect(s,x+94*k,y+125*k,36*k,19*k,ink);
    });
  }
  if (n===0 || n===7) {
    if (n) rect(s,0,0,960,474,lime);
    luggage(607,153,1.04,n?pink:purple);
    group(s,"Vote sticker",()=>check(814,179,78,n?purple:lime,n?white:ink));
    label(s,p.eyebrow,49,56,478,n?ink:lime);
    txt(s,n?"Fund a live\ndeparture":"Which weekend\nworks?",45,101,540,159,65,fg,bold);
    txt(s,p.body,49,277,460,99,n?18:23,fg);
    if (n) p.items.forEach(([k,v],i)=>{
      label(s,k,49+240*i,389,210,ink);
      txt(s,v,49+240*i,412,224,40,21,ink,bold);
    });
    else for (let i=0;i<4;i++) disc(s,59+29*i,429,9,i===3?pink:lime);
  } else if (n===3) {
    const [total,votes] = p.items.map(a=>Number.parseInt(a[1]));
    label(s,p.eyebrow,47,43,424,lime);
    txt(s,balance(p.title),44,83,413,116,42,white,bold);
    txt(s,p.body,47,213,378,118,18,lilac);
    p.items.forEach(([k,v],i)=>{
      label(s,k,47+i*190,368,175,lilac);
      txt(s,v,45+i*190,386,180,72,52,i?lime:white,bold);
    });
    for (let i=0;i<total;i++) {
      const x=531+(i%4)*104,y=128+Math.floor(i/4)*120;
      group(s,"Traveler reply",()=>{
        if (i<votes) check(x,y,43,lime,ink);
        else {
          disc(s,x,y,43,purple);
          disc(s,x,y,10,lilac);
        }
      });
    }
  } else if (n===4) {
    rect(s,0,0,960,219,ink);
    label(s,p.eyebrow,47,36,840,lime);
    txt(s,p.title,44,67,883,68,46,white,bold);
    txt(s,p.body,47,137,773,63,18,white);
    p.items.forEach(([k,v],i)=>{
      const x=48+i*447;
      group(s,"Booking pass",()=>{
        rect(s,x,263,418,154,i?pink:lime);
        rule(s,x+113,268,x+113,412,ink,1.5,"dash");
        for (const y of [263,417]) disc(s,x+113,y,11,lilac);
        if (i===0) check(x+55,340,32,ink,lime);
        else {
          frame(s,x+27,308,58,64,ink,4);
          rect(s,x+25,319,62,7,ink);
          for (const a of [37,70]) rect(s,x+a,300,5,17,ink);
          for (let j=0;j<3;j++) rect(s,x+37+j*14,342,9,9,ink);
        }
      });
      label(s,k,x+143,293,244,ink);
      txt(s,v,x+141,319,258,64,27,ink,bold);
    });
  } else if (n===2 || n===5) {
    label(s,p.eyebrow,48,32,610,dark?lime:purple);
    txt(s,p.title,45,58,884,73,43,fg,bold);
    txt(s,p.body,48,130,798,66,19,fg);
    p.items.forEach(([k,v],i)=>{
      const x=47+447*i;
      const color=i===0?lime:pink;
      path(s,color,[[x,226],[x+345,226],[x+419,326],[x+345,426],[x,426]]);
      disc(s,x+355,326,13,bg);
      label(s,k,x+30,273,290,ink);
      txt(s,v,x+28,302,314,62,31,ink,bold);
      rule(s,x+31,387,x+294,387,ink,2,"dash");
    });
  } else {
    luggage(99,148,0.96,n===6?pink:purple);
    label(s,p.eyebrow,407,48,491,purple);
    txt(s,balance(p.title),404,82,509,113,40,ink,bold);
    txt(s,p.body,407,198,472,94,18,ink);
    p.items.forEach(([k,v],i)=>{
      const y=319+i*71;
      rect(s,405,y,491,60,i?ink:white);
      label(s,k,424,y+19,178,i?lime:purple);
      txt(s,v,603,y+5,272,50,22,i?white:ink,{ ...right,...bold });
    });
  }
  footer(s,fg);
}

// A wooden train grows from a single piece to a full shop-window display.
function workshop(s) {
  const { page:p,index:n,deck:{dark:pine,accent:mustard,soft:milk} } = s;
  const terracotta="C1432B", mint="9DDACA", wood="D68547";
  const night = [0,5,7].includes(n), fg = night?milk:pine;
  s.slide.background = { color:night?pine:milk };
  function car(x,y,k,type) {
    const color = [terracotta,mustard,mint][type];
    const block = (a,b,w,h,c)=>rect(s,x+a*k,y+b*k,w*k,h*k,c);
    group(s,["Wooden engine","Passenger coach","Freight wagon"][type],()=>{
      block(0,111,238,10,wood);
      block(8,107,222,23,wood);
      if (!type) {
        block(80,65,144,44,mustard);
        block(16,16,88,93,color);
        block(8,5,104,15,wood);
        block(37,35,46,47,pine);
        block(172,32,28,34,color);
        block(165,24,42,11,wood);
        disc(s,x+135*k,y+84*k,14*k,color);
      } else if (type===1) {
        block(14,27,210,82,color);
        block(9,17,220,14,wood);
        for (let j=0;j<4;j++) block(29+j*48,43,35,38,pine);
      } else {
        block(14,64,210,45,color);
        block(7,57,224,10,wood);
        for (const a of [29,190]) block(a,67,9,42,wood);
      }
      for (const a of [55,184]) {
        disc(s,x+a*k,y+131*k,31*k,pine);
        disc(s,x+a*k,y+131*k,26*k,wood);
        disc(s,x+a*k,y+131*k,19*k,milk);
        disc(s,x+a*k,y+131*k,8*k,terracotta);
      }
    });
  }
  function track(y) {
    rect(s,0,y,960,5,night?milk:pine);
    for (let j=0;j<23;j++) rect(s,5+j*42,y+5,26,7,wood);
  }
  if (n===0 || n===7) {
    label(s,p.eyebrow,49,40,830,mustard);
    txt(s,n?p.title:"The little wooden\nrailway",45,75,n?875:566,n?78:149,n?45:61,fg,bold);
    txt(s,p.body,n?49:607,n?159:105,n?804:300,n?62:100,n?19:22,fg);
    if (n) {
      car(555,239,1.3,0);
      p.items.forEach(([k,v],i)=>{
        const y=249+62*i;
        label(s,k,49,y+12,122,mustard);
        txt(s,v,203,y,295,46,23,milk,bold);
      });
    } else {
      car(44,254,1.22,2);
      car(334,254,1.22,1);
      car(624,254,1.22,0);
    }
    track(n?449:451);
  } else if (n===4) {
    label(s,p.eyebrow,48,39,652,pine);
    txt(s,p.title,44,76,842,73,45,pine,bold);
    txt(s,p.body,48,153,765,67,18,pine);
    p.items.forEach(([k,v],i)=>{
      const y=246+i*71;
      disc(s,62,y+26,12,[terracotta,mustard,pine][i]);
      label(s,k,90,y+15,196,pine);
      txt(s,v,289,y+1,209,50,24,pine,bold);
    });
    car(540,222,1.45,0);
    for (const x of [522,904]) rule(s,x,217,x,456,pine,1.3,"dash");
    rule(s,522,453,904,453,pine,2);
  } else if (n===2 || n===5) {
    label(s,p.eyebrow,46,32,650,fg);
    txt(s,p.title,44,58,883,70,44,fg,bold);
    txt(s,p.body,47,132,824,62,18,fg);
    p.items.forEach(([k,v],i)=>{
      const x = 66+i*302;
      car(x,205,0.94,n===5?2-i:i);
      label(s,k,x-14,391,250,fg,center);
      txt(s,v,x-15,415,252,43,23,fg,{ ...center,...bold });
    });
    track(357);
  } else {
    rect(s,0,0,396,471,n===3?mint:n===1?"F0D7B2":mustard);
    if (n===3) {
      const [total,signed] = p.items.map(a=>Number.parseInt(a[1]));
      for (let j=0;j<total;j++) {
        const y=62+j*69;
        rect(s,60,y,277,57,j<signed?pine:milk);
        disc(s,88,y+28,10,mint);
        rect(s,241,y+10,86,37,[wood,mustard,terracotta,mint,wood][j]);
      }
    } else {
      car(40,130,1.32,n===1?0:2);
      rect(s,20,343,358,9,pine);
    }
    label(s,p.eyebrow,444,44,456,pine);
    txt(s,balance(p.title),442,79,471,105,37,pine,bold);
    txt(s,p.body,444,188,456,98,18,pine);
    p.items.forEach(([k,v],i)=>{
      const y=302+i*56;
      rule(s,444,y,901,y,pine);
      label(s,k,444,y+15,178,pine);
      txt(s,v,623,y+2,276,46,n===3?29:21,pine,{ ...bold,...right });
    });
  }
  footer(s,fg);
}

// A tea counter with a sealable cup, tapioca pearls and a stamped return card.
function boba(s) {
  const { index:n,page:p,deck:{dark:ink,accent:berry,soft:orchid} } = s;
  const cream="FFF5DC", pink="FF89BD", tea="F4AC77", ice="FFE6E8";
  const bg = [1,4,7].includes(n)?cream:orchid;
  s.slide.background = { color:bg };
  function cup(x,y,k) {
    const pt = nodes=>nodes.map(v=>v.map((a,i)=>a*k+(i%2?y:x)));
    group(s,"Bubble tea",()=>{
      path(s,pink,pt([[91,82],[135,0],[155,11],[114,88]]),ink,4*k);
      path(s,cream,pt([[8,85],[212,85],[188,315],[32,315]]),ink,5*k);
      path(s,tea,pt([[21,126],[122,139,199,126],[180,305],[40,305]]));
      for (const [a,b,r] of [[69,161,15],[124,180,-18],[158,153,11]]) {
        rect(s,x+(a-15)*k,y+(b-15)*k,30*k,30*k,ice,{ rotate:r });
      }
      for (let j=0;j<3;j++) for (let i=0;i<5;i++) {
        const u=x+(54+27*i+(j%2)*9)*k, v=y+(235+j*27+(i%2)*4)*k;
        disc(s,u,v,12*k,ink);
        disc(s,u-3*k,v-3*k,2.5*k,pink);
      }
      rect(s,x,y+73*k,220*k,21*k,pink,{ line:{ color:ink,width:5*k } });
      rule(s,x+37*k,y+145*k,x+44*k,y+209*k,white,k*6);
    });
  }
  function stamp(x,y,r,c) {
    group(s,"Loyalty stamp",()=>{
      for (let i=0;i<14;i++) {
        const a=i*Math.PI/7;
        disc(s,x+Math.cos(a)*r*0.78,y+Math.sin(a)*r*0.78,r*0.22,c);
      }
      disc(s,x,y,r*0.82,c);
      disc(s,x,y,r*0.65,cream);
      disc(s,x-r*0.19,y-4,r*0.08,c);
      disc(s,x+r*0.19,y-4,r*0.08,c);
      path(s,c,[[x-r*0.34,y+5],[x,y+0.55*r,x+r*0.34,y+5],[x,y+0.87*r,x-r*0.34,y+5]]);
    });
  }
  if (n===0) {
    disc(s,694,260,211,pink);
    cup(562,62,1.22);
    stamp(821,368,77,ink);
    label(s,p.eyebrow,52,66,433,berry);
    txt(s,"Back for\nboba",46,99,468,224,89,ink,bold);
    txt(s,p.body,53,338,408,80,23,ink);
    for (let i=0;i<6;i++) disc(s,61+30*i,447,9,i%2?berry:ink);
  } else if (n===3) {
    rect(s,42,39,876,425,cream,{ line:{ color:ink,width:3 } });
    for (const x of [42,918]) disc(s,x,222,21,orchid);
    label(s,p.eyebrow,83,65,620,berry);
    txt(s,p.title,81,96,670,72,42,ink,bold);
    stamp(817,126,58,berry);
    rule(s,84,222,876,222,ink,2,"dash");
    p.items.forEach(([k,v],i)=>{
      label(s,k,83+i*273,247,235,berry);
      txt(s,v,80+i*273,271,244,79,54,ink,bold);
    });
    txt(s,p.body,83,363,777,69,18,ink);
  } else if (n===7) {
    rect(s,0,0,960,467,ink);
    cup(616,57,1.14);
    stamp(830,369,59,berry);
    label(s,p.eyebrow,50,43,477,pink);
    txt(s,balance(p.title),46,81,488,104,41,cream,bold);
    txt(s,p.body,50,192,477,89,18,cream);
    p.items.forEach(([k,v],i)=>{
      const y=293+i*47;
      rule(s,50,y,508,y,pink,1.1,"dash");
      label(s,k,50,y+10,170,pink);
      txt(s,v,218,y+1,289,40,21,cream,{ ...right,...bold });
    });
  } else if (n===5) {
    label(s,p.eyebrow,50,38,490,berry);
    txt(s,p.title,46,66,853,70,44,ink,bold);
    txt(s,p.body,50,141,772,63,19,ink);
    for (let j=0;j<2;j++) {
      rect(s,92-j*37,233+j*35,301,163,j?cream:pink,{ line:{color:ink,width:3} });
      if (j) {
        for (let a=0;a<2;a++) stamp(139+131*a,349,47,a?ink:berry);
      }
    }
    p.items.forEach(([k,v],i)=>{
      const y=223+i*80;
      disc(s,466,y+34,10,berry);
      if (i<2) rule(s,466,y+34,466,y+114,berry,2);
      label(s,k,498,y+23,125,berry);
      txt(s,v,617,y+9,282,49,24,ink,{...bold,...right});
    });
  } else if (p.items.length===3) {
    label(s,p.eyebrow,48,31,864,berry,center);
    txt(s,p.title,33,62,894,71,43,ink,{ ...center,...bold });
    txt(s,p.body,96,136,768,61,18,ink,center);
    rect(s,53,222,854,219,cream,{ line:{ color:ink,width:3 } });
    p.items.forEach(([k,v],i)=>{
      const x=196+284*i;
      if (i) rule(s,x-142,240,x-142,423,berry,1.6,"dash");
      stamp(x,287,42,i===1?ink:berry);
      label(s,k,x-119,345,238,berry,center);
      txt(s,v,x-134,366,268,47,23,ink,{ ...bold,...center });
    });
  } else {
    disc(s,213,239,175,pink);
    cup(118,89,0.93);
    stamp(298,376,45,berry);
    label(s,p.eyebrow,429,50,456,berry);
    txt(s,balance(p.title),425,81,499,112,38,ink,bold);
    txt(s,p.body,429,194,458,100,18,ink);
    p.items.forEach(([k,v],i)=>{
      const y=316+i*68;
      disc(s,440,y+24,9,berry);
      label(s,k,469,y+13,127,berry);
      txt(s,v,603,y,290,49,22,ink,{ ...bold,...right });
      rule(s,429,y+54,892,y+54,ink,1.3);
    });
  }
  footer(s,ink);
}

// Chess club stationery. A knight, a rook and separate practice boards.
function chess(s) {
  const { deck:{dark:navy,accent:blue,soft:sky}, page:p,index:n } = s;
  const ochre="FFC553", corn="A5C2FC";
  const deep=[0,2,7].includes(n), fg=deep?white:navy;
  s.slide.background = { color:deep?blue:sky };
  function squares(x,y,a,rows,cols,c1,c2) {
    group(s,"Board squares",()=>{
      for (let j=0;j<rows;j++) for (let i=0;i<cols;i++) rect(s,x+a*i,y+a*j,a,a,(i+j)%2?c1:c2);
    });
  }
  function knight(x,y,k,fill,eye) {
    const local = points=>points.map(node=>node.map((a,i)=>a*k+(i%2?y:x)));
    group(s,"Chess knight",()=>{
      path(s,fill,local([[24,196],[35,153,85,131,89,95],[64,107],[41,136],[9,124],[2,104],[55,44],[63,5],[87,29],[139,18,190,70,179,196]]));
      path(s,eye,local([[104,42],[160,55,165,115,163,144],[150,98,139,68,104,42]]));
      disc(s,x+75*k,y+60*k,6*k,eye);
      disc(s,x+23*k,y+107*k,3*k,eye);
      rect(s,x+20*k,y+202*k,164*k,13*k,fill);
      path(s,fill,local([[20,221],[184,221],[197,240],[6,240]]));
    });
  }
  function rook(x,y,k,fill) {
    group(s,"Chess rook",()=>{
      path(s,fill,[[0,0],[40,0],[40,35],[75,35],[75,0],[115,0],[115,35],[150,35],[150,0],[190,0],
        [190,71],[160,89],[166,187],[24,187],[30,89],[0,71]].map(([a,b])=>[x+a*k,y+b*k]));
      rect(s,x+13*k,y+193*k,k*164,14*k,fill);
      rect(s,x,y+213*k,k*190,k*17,fill);
    });
  }
  if (!n) {
    squares(540,0,105,4,4,navy,blue);
    knight(590,28,1.52,ochre,navy);
    label(s,p.eyebrow,53,52,455,white);
    txt(s,"Lunchtime\nchess club",48,102,475,184,76,white,display);
    txt(s,p.body,53,303,418,82,23,white);
    rect(s,0,419,960,12,ochre);
  } else if (n===2) {
    label(s,p.eyebrow,47,39,340,ochre);
    txt(s,balance(p.title),44,87,371,119,41,white,display);
    txt(s,p.body,47,218,345,147,18,white);
    p.items.forEach(([k,v],i)=>{
      const x=434+i*249;
      squares(x,76,28,8,8,corn,sky);
      if (i) rook(x+52,110,0.65,navy);
      else knight(x+49,110,0.65,navy,sky);
      label(s,k,x,331,224,ochre,center);
      txt(s,v,x,356,224,52,23,white,{ ...bold,...center });
    });
  } else if (n===3 || n===5) {
    label(s,p.eyebrow,47,33,640,blue);
    txt(s,p.title,44,66,890,73,47,navy,display);
    txt(s,p.body,47,143,785,64,18,navy);
    p.items.forEach(([k,v],i)=>{
      const x=48+288*i;
      rect(s,x,245,288,173,i===1?white:navy);
      const color=i===1?navy:white;
      label(s,k,x+23,270,243,color);
      txt(s,v,x+22,304,246,77,n===3?48:28,color,display);
    });
    squares(48,418,27,1,32,corn,blue);
  } else {
    const x=n===7?52:411;
    const pieceX=n===7?608:85;
    squares(pieceX-36,81,41,8,8,deep?navy:corn,deep?blue:sky);
    if (n===4) rook(pieceX+27,126,1.06,navy);
    else knight(pieceX+22,117,1.05,deep?ochre:blue,deep?navy:white);
    label(s,p.eyebrow,x,49,449,deep?ochre:blue);
    txt(s,balance(p.title),x-3,85,490,110,40,fg,display);
    txt(s,p.body,x,203,453,98,18,fg);
    p.items.forEach(([k,v],i)=>{
      const y=332+i*61;
      rect(s,x,y+12,13,13,deep?ochre:blue);
      label(s,k,x+28,y+8,163,fg);
      txt(s,v,x+191,y-5,265,48,22,fg,{ ...bold,...right });
    });
  }
  footer(s,fg);
}

// A calibrated scale and movable duration bars share the report's baseline.
function sales(s) {
  const {index:n,page:p,deck:{accent:yellow,dark:black,soft:fog}}=s;
  const bg = n===0?yellow:[2,3,7].includes(n)?black:fog;
  const fg = bg===black?white:black;
  s.slide.background={ color:bg };
  function ruler(x,y,w,h,fill,count) {
    group(s,"Elapsed days scale",()=>{
      rect(s,x,y,w,h,fill);
      for (let j=0;j<=count;j++) {
        rect(s,x+12+j*(w-26)/count,y,2,j%6===0?h*0.67:j%3===0?h*0.43:h*0.22,fill===black?white:black);
      }
    });
  }
  if (n===0) {
    label(s,p.eyebrow,45,42,516,black,code);
    txt(s,p.title,38,88,890,145,106,black,{ ...bold,charSpacing:-2 });
    txt(s,p.body,48,242,790,59,25,black);
    ruler(46,336,867,105,black,48);
  } else if (n===3) {
    label(s,p.eyebrow,48,28,515,yellow,code);
    txt(s,p.title,44,58,867,65,42,white,bold);
    txt(s,p.body,48,124,791,58,18,white);
    const days=p.items.map(a=>Number.parseInt(a[1]));
    const max=Math.max(...days);
    label(s,"Calendar days",196,193,480,yellow,code);
    ruler(184,221,614,25,fog,max);
    p.items.forEach(([k,v],i)=>{
      const y=269+i*66, color=i===1?yellow:fog;
      label(s,k,47,y+9,134,color,code);
      rect(s,196,y,588*days[i]/max,39,color);
      txt(s,v,800,y-6,111,49,27,color,{ ...bold,...code,...right });
    });
  } else if (n===2 || n===5) {
    label(s,p.eyebrow,49,39,564,n===2?yellow:black,code);
    txt(s,p.title,45,78,882,77,47,fg,bold);
    txt(s,p.body,49,158,786,65,19,fg);
    const gap=855/(p.items.length-1);
    ruler(42,356,876,67,yellow,36);
    p.items.forEach(([k,v],i)=>{
      const x=53+gap*i, pos=i===0?{}:i===p.items.length-1?right:center;
      const left = i===0?x:i===p.items.length-1?x-260:x-130;
      label(s,k,left,257,260,fg,{ ...code,...pos });
      txt(s,v,left,278,260,52,26,fg,{ ...bold,...pos });
      path(s,fg,[[x-9,333],[x+9,333],[x,349]]);
    });
  } else if (n===6) {
    label(s,p.eyebrow,48,38,517,black,code);
    txt(s,p.title,45,72,877,65,45,black,bold);
    txt(s,p.body,48,134,790,71,19,black);
    p.items.forEach(([k,v],i)=>{
      const y=251+i*104;
      label(s,k,48,y,216,black,code);
      txt(s,v,48,y+20,277,49,25,black,bold);
      ruler(360,y+8,431,52,i?yellow:black,18);
      if (i) draw(s,"rightArrow",793,y+8,110,52,black);
      else rect(s,794,y,8,68,black);
    });
  } else {
    ruler(0,0,960,41,yellow,48);
    label(s,p.eyebrow,49,77,441,fg,code);
    txt(s,balance(p.title),44,119,439,121,41,fg,bold);
    txt(s,p.body,48,254,394,130,19,fg);
    p.items.forEach(([k,v],i)=>{
      const x=502, y=102+i*170;
      rule(s,x,y,913,y,fg,2);
      rect(s,x,y+15,18,18,yellow,{ line:{color:black,width:1.5} });
      label(s,k,x+35,y+13,353,fg,code);
      txt(s,v,x,y+45,407,72,32,fg,bold);
    });
  }
  footer(s,fg);
}

// Minutes affect both hands. Each hand is a separate native line with a
// descriptive selection-pane name, independent of the dial beneath it.
function clockLesson(s) {
  const {page:p,index:n,deck:{dark:blue,accent:orange,soft:mint}}=s;
  const sun="FFD44A", teal="0A665E";
  const bg=[0,7].includes(n)?sun:n===3?blue:mint;
  s.slide.background={ color:bg };
  const fg=n===3?white:blue;
  function dial(x,y,r,h,m) {
    const polar=(t,a)=>[x+Math.sin(t*2*Math.PI)*r*a,y-Math.cos(t*2*Math.PI)*r*a];
    group(s,"Practice dial",()=>{
      disc(s,x+5,y+8,r,teal);
      disc(s,x,y,r,blue);
      disc(s,x,y,r*0.935,white);
      for (let i=0;i<60;i++) {
        const [u,v]=polar(i/60,0.855);
        disc(s,u,v,r*(i%5?0.009:0.032),i%5?"70ABA2":blue);
      }
      for (let i=1;i<=12;i++) {
        const [u,v]=polar(i/12,0.695);
        txt(s,String(i)+"*",u-r*0.16,v-r*0.105,r*0.32,r*0.21,r*0.128,blue,{ ...center,...bold });
      }
    });
    function hand(name,angle,length,width,color) {
      const [u,v]=polar(angle,length);
      const w=Math.abs(x-u), z=Math.abs(y-v);
      draw(s,"line",Math.min(x,u),Math.min(y,v),w,z,color,{ objectName:name,
        flipV:(u-x)*(v-y)<0,line:{color,width:r*width} });
    }
    hand("Short hour hand",(h+m/60)/12,0.39,0.066,blue);
    hand("Long minute hand",m/60,0.56,0.038,orange);
    disc(s,x,y,0.085*r,blue);
    disc(s,x,y,0.04*r,sun);
  }
  if (n===0) {
    dial(704,248,200,3,30);
    label(s,p.eyebrow,49,75,409,blue);
    txt(s,p.title,43,137,461,129,80,blue,bold);
    txt(s,p.body,49,276,396,98,23,blue);
    for (let j=0;j<3;j++) rule(s,47,417+j*10,236+j*32,417+j*10,blue,3);
  } else if (n===3) {
    label(s,p.eyebrow,47,22,866,sun,center);
    txt(s,p.title,40,46,880,55,34,white,{ ...center,...bold });
    txt(s,p.body,91,109,778,56,18,white,center);
    p.items.forEach(([k,v],i)=>{
      const x=266+i*428;
      dial(x,287,111,3,i*30);
      label(s,k,x-134,416,268,sun,center);
      txt(s,v,x-135,437,270,42,26,white,{ ...center,...bold });
    });
    draw(s,"rightArrow",432,270,96,36,sun);
  } else if (n===5) {
    dial(733,189,138,6,30);
    label(s,p.eyebrow,48,45,487,teal);
    txt(s,balance(p.title),45,76,504,110,41,blue,bold);
    txt(s,p.body,48,203,469,111,19,blue);
    p.items.forEach(([k,v],i)=>{
      const x=46+i*293;
      rect(s,x,366,277,102,i===1?sun:white);
      label(s,k,x+19,379,231,blue);
      txt(s,v,x+18,398,245,52,21,blue,bold);
    });
  } else {
    const time=[null,[3,0],[3,30],null,[5,30],null,[7,30],[9,30]][n];
    const swap=n===1 || n===4;
    dial(swap?234:724,245,185,...time);
    const x=swap?488:48;
    label(s,p.eyebrow,x,48,398,blue);
    txt(s,balance(p.title),x-2,85,427,112,36,blue,bold);
    txt(s,p.body,x,201,408,101,18,blue);
    p.items.forEach(([k,v],i)=>{
      const y=332+i*63;
      const c=n===1 && i===0?orange:blue;
      rule(s,x,y,x+413,y,blue,1.2);
      label(s,k,x,y+19,148,c);
      txt(s,v,x+148,y+5,264,49,24,c,{ ...bold,...right });
    });
  }
  footer(s,fg);
}

// The midline crosses the same vertical center in every study. Moving the sky
// boundary changes the code. The tree in the uncertain study covers the crossing.
function horizon(s) {
  const {index:n,page:p,deck:{dark:ink,accent:rust,soft:linen}}=s;
  const lake="528AA4", hills="214D58", mist="BBD7DD", sand="E6B285";
  s.slide.background = { color:linen };
  function study(x,y,w,h,ratio,guide=false,obscured=false) {
    const Y=y+ratio*h;
    group(s,"Landscape study",()=>{
      rect(s,x,y,w,h,mist);
      disc(s,x+w*0.7,y+0.175*h,Math.min(w*0.064,h*0.115),"FFEAAB");
      rect(s,x,Y,w,y+h-Y,lake);
      path(s,hills,[[x,Y],[x+w*0.15,Y-h*0.27],[x+w*0.28,Y-h*0.05],[x+w*0.42,Y]]);
      path(s,sand,[[x,y+h],[x,y+h*0.81],[x+w*0.47,y+h*0.94],[x+w,y+h*0.73],[x+w,y+h]]);
      path(s,rust,[[x+w*0.27,y+h],[x+w*0.8,y+h*0.78],[x+w,y+h*0.84],[x+w,y+h]]);
      path(s,ink,[[x,y+h],[x,y+h*0.74],[x+w*0.55,y+h]]);
      for (const [px,ph] of (obscured?[[0.5,0.78],[0.56,0.57]]:[[0.1,0.5],[0.15,0.38]])) {
        const u=x+px*w, base=y+0.92*h;
        rect(s,u-w*0.004,base-ph*h*0.6,w*0.008,ph*h*0.61,ink);
        oval(s,u,base-ph*h*0.62,Math.min(w*0.046,h*0.09),ph*h*0.38,ink);
      }
      if (guide) {
        rule(s,x,y+h*0.5,x+w,y+h*0.5,ink,2.2);
        rule(s,x+w*0.5,y,x+w*0.5,y+h,ink,2.2);
        rule(s,x,y+h*0.5,x+w,y+h*0.5,white,1.6,"dash");
        rule(s,x+w*0.5,y,x+w*0.5,y+h,white,1.8,"dash");
        if (!obscured) {
          disc(s,x+w*0.5,Y,5.8,ink);
          disc(s,x+w*0.5,Y,4,white);
        }
      }
    });
  }
  if (!n) {
    label(s,p.eyebrow,49,26,850,rust);
    txt(s,p.title,45,56,872,95,67,ink,roman);
    txt(s,p.body,50,151,825,51,21,ink);
    study(0,222,960,257,0.53);
  } else if (n===2 || n===3 || n===5) {
    label(s,p.eyebrow,49,30,441,rust);
    txt(s,p.title,46,59,887,65,44,ink,display);
    txt(s,p.body,49,128,797,64,18,ink);
    const w=p.items.length===2?417:270;
    p.items.forEach(([k,v],i)=>{
      const x=49+i*(w+27);
      study(x,218,w,154,n===5?0.59:i===0?0.34:0.62,n!==5 || i>0,n===5 || i===2);
      if (n===5 && i===2) {
        disc(s,x+w/2,309,15,"FFEAAB");
        txt(s,"?",x+w/2-12,295,24,28,17,ink,{...bold,...center});
      }
      label(s,k,x,386,w,rust);
      txt(s,v,x-1,408,w,49,27,ink,display);
    });
  } else {
    const left=n===1 || n===6;
    const x=left?481:49, pic=left?45:543;
    frame(s,pic,51,370,393,ink);
    study(pic+16,67,338,361,n===6?0.39:0.58,n!==1,n===1 || n===7);
    if (n===6) {
      frame(s,pic+38,96,294,203,white,3);
      frame(s,pic+38,96,294,203,rust,1.5);
      rule(s,pic+38,197,pic+332,197,rust,2);
    }
    label(s,p.eyebrow,x,52,407,rust);
    txt(s,balance(p.title),x-2,91,437,114,37,ink,display);
    txt(s,p.body,x,216,419,99,18,ink);
    p.items.forEach(([k,v],i)=>{
      const y=338+i*55;
      rule(s,x,y,x+412,y,rust);
      label(s,k,x,y+16,159,rust);
      txt(s,v,x+158,y+4,254,45,22,ink,{ ...right,...roman });
    });
  }
  footer(s,ink);
}

// A place setting introduces a fictional recall, followed by paired source notes.
function meals(s) {
  const {deck:{dark:ink,soft:mint,accent:green},page:p,index:n}=s;
  const celery="BDE5CC", toast="F6BA76", crust="8B4734", lavender="DCD9FF";
  s.slide.background={ color:n===0?mint:white };
  function setting(x,y,r,food=false) {
    group(s,"Place setting",()=>{
      disc(s,x,y,r,green);
      disc(s,x,y,r*0.97,white);
      disc(s,x,y,r*0.8,celery);
      disc(s,x,y,r*0.775,mint);
      const a=x-r*1.21, b=x+r*1.21;
      for (let j=-1;j<=1;j++) rect(s,a+(0.065*j-0.016)*r,y-0.68*r,0.032*r,0.36*r,ink);
      oval(s,a,y-0.34*r,0.081*r,0.116*r,ink);
      rect(s,a-r*0.027,y-r*0.35,0.054*r,1.09*r,ink);
      oval(s,b,y-r*0.42,0.127*r,0.234*r,ink);
      rect(s,b-0.027*r,y-0.33*r,0.054*r,1.07*r,ink);
    });
    if (food) group(s,"Slice of toast",()=>{
      for (const [k,c] of [[1,crust],[0.83,toast]]) {
        path(s,c,[[ -39,39],[-39,-11],[-60,-14,-55,-56,0,-51],[55,-56,60,-14,39,-11],[39,39],
          [38,44,30,44],[-30,44],[-38,44,-39,39]].map(v=>v.map((a,i)=>a*k*r/100+(i%2?y:x))));
      }
      for (const [u,v] of [[-17,-20],[-7,-23],[11,19],[20,10]]) disc(s,x+u*r/100,y+v*r/100,r*0.025,crust);
    });
  }
  function field(k,v,x,y,w,h,color) {
    rect(s,x,y,w,h,color);
    label(s,k,x+20,y+13,w-38,ink);
    txt(s,v,x+20,y+35,w-36,h-43,22,ink,bold);
  }
  if (!n) {
    rect(s,0,0,427,467,celery);
    setting(212,235,142,true);
    label(s,p.eyebrow,476,83,437,green);
    txt(s,"A blank on\nthe meal form",473,137,456,152,59,ink,bold);
    txt(s,p.body,477,305,407,85,21,ink);
  } else if (p.items.length===3) {
    label(s,p.eyebrow,48,35,729,green);
    txt(s,p.title,45,67,872,65,41,ink,bold);
    txt(s,p.body,48,136,820,70,19,ink);
    p.items.forEach(([k,v],i)=>{
      const x=48+292*i;
      if (i===2) {
        disc(s,x+137,278,54,lavender);
        txt(s,"?",x+84,230,106,96,49,ink,{ ...center,...bold });
      } else setting(x+137,278,54,i===(n===2?0:1));
      field(k,v,x,359,273,90,[mint,mint,lavender][i]);
    });
  } else if (n===1 || n===3 || n===6) {
    rect(s,0,0,960,263,mint);
    label(s,p.eyebrow,49,34,610,green);
    txt(s,p.title,46,75,657,68,38,ink,bold);
    txt(s,p.body,49,144,602,88,18,ink);
    setting(790,133,95,n!==1);
    p.items.forEach(([k,v],i)=>{
      const x=49+i*443;
      rule(s,x,315,x+417,315,green,2.6);
      label(s,k,x,330,410,green);
      txt(s,v,x,359,414,68,30,ink,bold);
    });
  } else {
    rect(s,0,0,35,475,green);
    label(s,p.eyebrow,75,57,465,green);
    txt(s,balance(p.title),73,97,403,112,37,ink,bold);
    txt(s,p.body,75,225,385,132,19,ink);
    setting(709,119,78,n===7);
    p.items.forEach(([k,v],i)=>field(k,v,516,236+i*109,393,94,i?lavender:mint));
  }
  footer(s,ink);
}

// A dialogue test bench. Branching connectors encode different next actions.
function chatbot(s) {
  const {deck:{dark:night,accent:mint,soft:ice},page:p,index:n}=s;
  const panel="203449", cobalt="3664DD", lilac="C9B6FF", clay="FFA87F";
  const light=n===2 || n===5;
  const fg=light?night:ice, bg=light?ice:night;
  s.slide.background={ color:bg };
  function prompt(x,y,w,h,c,answer=false) {
    path(s,c,answer?
      [[x,y],[x+w,y],[x+w,y+h+20],[x+w-25,y+h],[x,y+h]]:
      [[x,y],[x+w,y],[x+w,y+h],[x+25,y+h],[x,y+h+20]]);
  }
  function typing(x,y,w,h,c,answer) {
    group(s,"Conversation turn",()=>{
      prompt(x,y,w,h,c,answer);
      for (let j=0;j<3;j++) disc(s,x+w/2+(j-1)*w*0.17,y+h/2,h*0.105,night);
    });
  }
  if (n===0 || n===7) {
    for (let j=0;j<14;j++) for (let i=0;i<13;i++) {
      if (j===0 || j===13 || i===0 || i===12) disc(s,578+i*27,55+j*28,2.4,lilac);
    }
    typing(534,114,259,125,mint,false);
    typing(689,275,229,112,lilac,true);
    label(s,p.eyebrow,49,56,470,mint,code);
    txt(s,n?balance(p.title):"Are you\nopen?",45,n?91:80,492,n?117:202,n?39:78,white,bold);
    txt(s,p.body,49,n?211:294,448,113,n?18:22,ice);
    if (n) p.items.forEach(([k,v],i)=>{
      const y=347+i*54;
      label(s,k,49,y+9,155,mint,code);
      txt(s,v,176,y,301,42,21,white,bold);
    });
  } else if (light) {
    label(s,p.eyebrow,46,33,844,night,code);
    txt(s,p.title,43,63,882,73,40,night,bold);
    txt(s,p.body,46,138,818,67,18,night);
    if (n===2) {
      rect(s,479,222,2,46,night);
      rect(s,185,255,590,2,night);
      for (let j=0;j<3;j++) rect(s,185+j*294,255,2,46,night);
    } else rule(s,123,275,821,275,cobalt,3,"dash");
    p.items.forEach(([k,v],i)=>{
      const x=49+i*294;
      if (n===5) disc(s,x+137,275,10,cobalt);
      rect(s,x,300,274,136,[lilac,mint,clay][i]);
      label(s,k,x+19,319,236,night,code);
      txt(s,v,x+18,346,240,66,28,night,bold);
    });
  } else if (n===3) {
    label(s,p.eyebrow,47,39,570,mint,code);
    txt(s,p.title,43,72,877,66,42,white,bold);
    txt(s,p.body,47,144,803,58,18,ice);
    const [total,match]=p.items.map(a=>Number.parseInt(a[1]));
    group(s,"Prompt outcomes",()=>{
      for (let j=0;j<total;j++) {
        const x=49+j*57;
        rect(s,x,247,50,68,j<match?mint:clay);
        if (j>=match) rule(s,x+10,305,x+40,257,night,4);
      }
    });
    p.items.forEach(([k,v],i)=>{
      const x=49+i*290;
      label(s,k,x,350,263,ice,code);
      txt(s,v,x-2,372,264,79,46,[ice,mint,clay][i],{ ...bold,...code });
    });
  } else {
    label(s,p.eyebrow,46,57,425,mint,code);
    txt(s,balance(p.title),43,91,407,130,37,white,bold);
    txt(s,p.body,46,229,391,131,18,ice);
    rect(s,466,43,450,415,panel);
    p.items.forEach(([k,v],i)=>{
      const x=490+i*49, y=94+i*170;
      prompt(x,y,352,115,i?(n===6?clay:lilac):mint,i===1);
      label(s,k,x+18,y+15,313,night,code);
      txt(s,v,x+18,y+43,324,54,23,night,bold);
    });
  }
  footer(s,fg);
}

// Cut-paper theater. The same cast can be moved independently across the screen.
function puppets(s) {
  const {index:n,page:p,deck:{dark:ink,accent:fire,soft:glow}}=s;
  s.slide.background={ color:ink };
  function hare(x,y,k,closed=false) {
    group(s,"Hare silhouette",()=>{
      const cut = vertices=>path(s,ink,vertices.map(v=>v.map((a,i)=>a*k+(i%2?y:x))));
      disc(s,x+22*k,y+156*k,20*k,ink);
      cut([[12,196],[24,127,65,141,78,102],[91,59,132,72,149,90],[161,101,171,102,162,112],
        [153,123,130,121,122,127],[115,151,122,171,132,185],[160,184,162,198],[13,198]]);
      oval(s,x+51*k,y+160*k,37*k,44*k,ink,40);
      cut([[90,85],[94,43,60,7,48,2],[28,30,64,78,90,99]]);
      if (closed) cut([[99,83],[95,41,64,2,49,1],[47,37,77,81,94,101]]);
      else cut([[102,86],[86,38,109,4,125,1],[143,18,132,63,110,92]]);
      disc(s,x+133*k,y+96*k,4.8*k,glow);
      disc(s,x+134*k,y+95*k,2*k,ink);
    });
  }
  function owl(x,y,k) {
    group(s,"Owl silhouette",()=>{
      const cut = vertices=>path(s,ink,vertices.map(v=>v.map((a,i)=>a*k+(i%2?y:x))));
      oval(s,x+73*k,y+97*k,63*k,80*k,ink);
      cut([[3,0],[40,19],[99,19],[143,0],[130,80],[73,116],[15,75]]);
      for (const a of [42,104]) {
        disc(s,x+a*k,y+61*k,25*k,glow);
        disc(s,x+a*k,y+63*k,12*k,ink);
        disc(s,x+(a+4)*k,y+59*k,3*k,glow);
      }
      path(s,glow,[[x+65*k,y+87*k],[x+81*k,y+87*k],[x+73*k,y+102*k]]);
      for (let j=0;j<3;j++) for (let i=0;i<3;i++) {
        const u=x+(51+i*21)*k, v=y+(113+j*14)*k;
        path(s,glow,[[u-7*k,v],[u,v+4*k],[u+7*k,v],[u,v+9*k]]);
      }
      rect(s,x+49*k,y+169*k,k*11,k*17,ink);
      rect(s,x+85*k,y+169*k,k*11,k*17,ink);
    });
  }
  function scene(x,y,w,h,kind) {
    rect(s,x,y,w,h,fire);
    disc(s,x+w*0.65,y+h*0.44,Math.min(w*0.32,h*0.41),glow);
    const base = y+h*0.92;
    path(s,ink,[[x,base-8],[x+w*0.41,base+5],[x+w,base-h*0.06],[x+w,y+h],[x,y+h]]);
    if (kind!=="owl") hare(x+w*0.07,base-h*0.56,h*0.003,kind==="closed");
    if (kind==="duet" || kind==="owl") {
      const u=x+w*(kind==="duet"?0.59:0.35);
      const v=y+h*0.18, k=h*(kind==="duet"?0.0025:0.0031);
      path(s,ink,[[u-13,v+181*k],[x+w,v+163*k],[x+w,v+195*k],[u+15,v+191*k]]);
      owl(u,v,k);
    }
  }
  if (n===0) {
    rect(s,0,0,960,470,fire);
    disc(s,677,234,212,glow);
    path(s,ink,[[0,432],[235,412],[416,447],[660,409],[960,428],[960,473],[0,473]]);
    path(s,ink,[[636,286],[822,266],[960,204],[960,278],[751,283],[657,292]]);
    hare(392,221,1.16);
    owl(680,88,1.04);
    label(s,p.eyebrow,49,48,424,ink);
    txt(s,"After\nsundown",44,99,400,188,74,ink,display);
    txt(s,p.body,49,292,331,92,21,ink,roman);
  } else if (n===2 || n===3) {
    label(s,p.eyebrow,50,31,736,glow);
    txt(s,p.title,47,60,883,67,41,glow,display);
    p.items.forEach(([k,v],i)=>{
      const x=48+i*443;
      scene(x,143,420,190,n===3?(i?"hare":"closed"):(i?"owl":"hare"));
      label(s,k,x,349,169,fire);
      txt(s,v,x+161,337,259,46,23,glow,{ ...right,...roman });
    });
    txt(s,p.body,48,399,829,72,18,glow);
  } else if (n===4 || n===5) {
    label(s,p.eyebrow,47,34,760,fire);
    txt(s,p.title,45,63,881,70,46,glow,display);
    txt(s,p.body,48,137,817,60,18,glow);
    p.items.forEach(([k,v],i)=>{
      const x=48+293*i;
      scene(x,222,277,145,n===5?["hare","owl","duet"][i]:["closed","hare","duet"][i]);
      label(s,k,x,379,264,fire);
      txt(s,v,x,399,272,49,25,glow,roman);
    });
  } else {
    const left=n===6;
    const x=left?498:47;
    scene(left?34:481,50,443,390,n===1?"hare":"duet");
    label(s,p.eyebrow,x,54,407,fire);
    txt(s,balance(p.title),x-2,94,419,108,39,glow,display);
    txt(s,p.body,x,202,397,110,18,glow);
    p.items.forEach(([k,v],i)=>{
      const y=333+i*56;
      rule(s,x,y,x+401,y,fire,1.2);
      label(s,k,x,y+13,139,fire);
      txt(s,v,x+138,y+4,263,42,22,glow,{ ...right,...roman });
    });
  }
  footer(s,glow);
}

// The recurrence diagrams use rows of occurrences. A filled marker is an
// edit target. A ring records a custom room that must survive a series change.
function recurring(s) {
  const {index:n,page:p,deck:{dark:ink,accent:red,soft:blush}}=s;
  const grape="6A44A0", lilac="E7DEFA", coral="FF725B";
  s.slide.background={color:n===0?blush:white};
  function tick(x,y,k) {
    rule(s,x-7*k,y,x-2*k,y+5*k,white,k*3);
    rule(s,x-2*k,y+5*k,x+7*k,y-5*k,white,k*3);
  }
  function calendar(x,y,k,selected,exception=-1) {
    group(s,"Repeating calendar",()=>{
      const block=(a,b,w,h,c)=>rect(s,x+a*k,y+b*k,w*k,h*k,c);
      block(10,12,351,287,ink);
      block(0,0,351,287,white);
      frame(s,x,y,351*k,287*k,ink,2*k);
      block(0,0,351,58,red);
      for (let a=0;a<5;a++) {
        disc(s,x+(45+a*65)*k,y+k*28,10*k,blush);
        block(40+65*a,-18,10,49,ink);
      }
      for (let j=0;j<4;j++) for (let i=0;i<7;i++) {
        const u=20+i*45,v=78+j*48;
        block(u,v,39,39,i===4?lilac:blush);
        if (i===4) {
          disc(s,x+(u+19.5)*k,y+(v+19.5)*k,k*13.5,selected.includes(j)?red:grape);
          if (j===exception) disc(s,x+(u+19.5)*k,y+(v+19.5)*k,k*8,white);
          else if (selected.includes(j)) tick(x+(u+19.5)*k,y+(v+19.5)*k,k);
        }
      }
    });
  }
  function events(x,y,active,ring=-1) {
    group(s,"Weekly occurrences",()=>{
      rect(s,x,y-1,285,2,ink);
      for (let j=0;j<4;j++) {
        const a=x+95*j;
        disc(s,a,y,22,active.includes(j)?red:grape);
        if (j===ring) disc(s,a,y,13,white);
        else if (active.includes(j)) tick(a,y,1.55);
      }
    });
  }
  if (n===0 || n===7) {
    calendar(530,107,1.06,[1],n===7?3:-1);
    label(s,p.eyebrow,47,57,450,red);
    txt(s,n?balance(p.title):"Just this\nFriday",43,95,456,n?113:184,n?42:78,ink,bold);
    txt(s,p.body,48,n?211:296,431,111,n?18:23,ink);
    if (n) p.items.forEach(([k,v],i)=>{
      label(s,k,48+i*213,365,207,red);
      txt(s,v,48+i*213,385,210,51,21,ink,bold);
    });
  } else if (n===2 || n===6) {
    label(s,p.eyebrow,48,38,770,red);
    txt(s,p.title,44,76,882,68,44,ink,bold);
    txt(s,p.body,48,147,791,61,18,ink);
    p.items.forEach(([k,v],i)=>{
      const y=267+94*i;
      label(s,k,49,y+9,164,red);
      txt(s,v,217,y-5,294,49,25,ink,bold);
      events(570,y+21,n===2?(i?[1,2,3]:[1]):(i?[1,3]:[1]),n===6?2:-1);
    });
    label(s,n===6?"Ring marks a custom room":"Check marks show changes",498,431,425,grape,center);
  } else if (n===3 || n===5) {
    label(s,p.eyebrow,47,44,498,red);
    txt(s,p.title,45,77,868,66,40,ink,bold);
    txt(s,p.body,48,148,780,70,18,ink);
    p.items.forEach(([k,v],i)=>{
      const x=49+i*292, y=n===3?264:280-i*22;
      const c=[ink,grape,red][i];
      rect(s,x,y,265,50,c);
      for (const j of [30,235]) rect(s,x+j,y-10,6,24,coral);
      rect(s,x,y+50,265,114,i===1?lilac:blush);
      label(s,k,x,y+16,265,white,center);
      txt(s,v,x+7,y+60,251,89,n===3?47:25,ink,{ ...center,...bold });
    });
  } else {
    calendar(57,119,1.01,n===1?[1]:[1,2,3],n===4?0:-1);
    label(s,p.eyebrow,464,53,444,red);
    txt(s,balance(p.title),461,95,451,108,36,ink,bold);
    txt(s,p.body,464,200,433,104,18,ink);
    p.items.forEach(([k,v],i)=>{
      const y=332+i*58;
      rule(s,464,y,905,y,grape);
      label(s,k,464,y+15,132,grape);
      txt(s,v,595,y+2,310,48,21,ink,{ ...right,...bold });
    });
  }
  footer(s,ink);
}

const designs = {
  "business-plan": candles, "pitch-deck": trip, "company-profile": workshop, marketing: boba,
  "project-proposal": chess, "sales-report": sales, education: clockLesson, "thesis-defense": horizon,
  medical: meals, "artificial-intelligence": chatbot, portfolio: puppets, "product-roadmap": recurring,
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
