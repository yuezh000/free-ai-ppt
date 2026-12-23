import { mkdir, readFile, writeFile } from "node:fs/promises";
import JSZip from "jszip";
import PptxGenJS from "pptxgenjs";

const batch = JSON.parse(await readFile(new URL("../lib/template-seeds-2026-12-15.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const sans = "Liberation Sans", serif = "Liberation Serif", mono = "Liberation Mono";
const bold = { bold: true }, center = { align: "center" }, right = { align: "right" };
const book = { fontFace: serif }, display = { ...book, ...bold }, machine = { fontFace: mono };
const white = "FFFFFF";
const groups = new WeakMap();

// Work in points on a 960 × 540 sheet. Keep all type live and every drawn element native.
function bounds(x, y, w, h) {
  return { x: x / 72, y: y / 72, w: w / 72, h: h / 72 };
}
function shape(s, kind, x, y, w, h, color, props = {}) {
  groups.get(s).count++;
  s.addShape(kind, { ...bounds(x,y,w,h), line: { transparency: 100 }, fill: { color }, ...props });
}
function rect(s, x, y, w, h, color, props) {
  shape(s, "rect", x, y, w, h, color, props);
}
function oval(s, x, y, rx, ry, color, rotate = 0) {
  shape(s, "ellipse", x-rx, y-ry, 2*rx, 2*ry, color, { rotate });
}
function dot(s, x, y, radius, color) {
  oval(s, x, y, radius, radius, color);
}
function line(s, x, y, xx, yy, color, width = 1, dashType = "solid") {
  shape(s, "line", Math.min(x,xx), Math.min(y,yy), Math.abs(xx-x), Math.abs(yy-y), color,
    { flipV: (xx-x)*(yy-y)<0, line: { color, width, dashType } });
}
function frame(s, x, y, w, h, color, width = 1) {
  rect(s, x,y,w,h, color, { fill: { color, transparency: 100 }, line: { color, width } });
}
// A segment has a destination, optionally preceded by one or two control points.
function path(s, color, nodes, outline, weight = 1) {
  const xs = nodes.flatMap(node=>node.filter((_,i)=>i%2===0));
  const ys = nodes.flatMap(node=>node.filter((_,i)=>i%2===1));
  const x = Math.min(...xs), y = Math.min(...ys);
  const points = nodes.map(a=>{
    const pt = { x: (a.at(-2)-x)/72, y: (a.at(-1)-y)/72 };
    if (a.length > 2) pt.curve = { type: "quadratic", x1:(a[0]-x)/72, y1:(a[1]-y)/72 };
    if (a.length === 6) Object.assign(pt.curve,{ type:"cubic", x2:(a[2]-x)/72, y2:(a[3]-y)/72 });
    return pt;
  });
  points.push({ close: true });
  shape(s,"custGeom",x,y,Math.max(...xs)-x,Math.max(...ys)-y,color,
    { points, ...(outline ? { line:{color:outline,width:weight} } : {}) });
}
function text(s, value, x, y, w, h, size, color, style = {}) {
  groups.get(s).count++;
  s.addText(value,{ ...bounds(x,y,w,h), fontFace:sans, fontSize:size, color, margin:0, valign:"middle",
    paraSpaceBefore:0, paraSpaceAfter:0, objectName:value.replaceAll("\n"," "), ...style });
}
function cap(s, value, x, y, w, color, style) {
  text(s, value.toUpperCase(), x,y,w,21,11.5,color,{ ...bold, charSpacing:1.3, ...style });
}
function wrapTitle(title) {
  const mid = title.length / 2;
  const spaces = [...title.matchAll(/ /g)].map(m=>m.index);
  if (!spaces.length) return title;
  const split = spaces.reduce((a,b)=>Math.abs(mid-a)<Math.abs(mid-b)?a:b);
  return title.slice(0,split)+"\n"+title.slice(split+1);
}
function footer(s, d, n, color) {
  text(s,d.shortName,44,500,398,23,11,color,bold);
  if (d.slides[n].items?.flat().some(a=>a.includes("*"))) {
    text(s,"* Illustrative sample figures",457,498,340,25,12,color,{ ...right, ...bold });
  }
  text(s,`0${n+1} / 08`,810,500,106,23,11,color,{ ...right,...bold,charSpacing:1.2 });
}

// Preserve a single drag handle for illustrations such as the classroom cat.
// PptxGenJS serializes a flat shape tree. Wrap only our named, contiguous ranges
// in DrawingML groups with identity transforms, keeping their children editable.
function group(s, name, draw) {
  const state = groups.get(s);
  const start = state.count;
  draw();
  if (state.count > start+1) state.ranges.set(start, { name, end:state.count });
}
function groupXml(xml, state) {
  const spans = [...xml.matchAll(/<p:sp>[\s\S]*?<\/p:sp>/g)];
  if (spans.length !== state.count) throw new Error("Unexpected slide tree");
  let id = state.count + 2;
  for (const [start, { name, end }] of [...state.ranges].reverse()) {
    const from = spans[start].index, to = spans[end-1].index + spans[end-1][0].length;
    const children = xml.slice(from,to);
    const boxes = [...children.matchAll(/<a:off x="(-?\d+)" y="(-?\d+)"\s*\/>\s*<a:ext cx="(\d+)" cy="(\d+)"\s*\/>/g)]
      .map(m=>m.slice(1).map(Number));
    if (boxes.length !== end-start || !/^[\w -]+$/.test(name)) throw new Error("Invalid group " + name);
    const x = Math.min(...boxes.map(b=>b[0])), y = Math.min(...boxes.map(b=>b[1]));
    const w = Math.max(...boxes.map(b=>b[0]+b[2]))-x, h = Math.max(...boxes.map(b=>b[1]+b[3]))-y;
    const off = `x="${x}" y="${y}"`, ext = `cx="${w}" cy="${h}"`;
    const wrapped = `<p:grpSp><p:nvGrpSpPr><p:cNvPr id="${id++}" name="${name}"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>`
      + `<p:grpSpPr><a:xfrm><a:off ${off}/><a:ext ${ext}/><a:chOff ${off}/><a:chExt ${ext}/></a:xfrm></p:grpSpPr>`
      + children + "</p:grpSp>";
    xml = xml.slice(0,from) + wrapped + xml.slice(to);
  }
  return xml;
}

// A tuning fork and playable black-key groupings anchor the mobile route book.
function tuning(s,d,p,n) {
  const { dark:ink, soft:paper, accent:red } = d;
  const peach = "F5B891", brass = "D48849";
  function keys(x,y,w,h,count,highlight) {
    group(s,"Piano keyboard",()=>{
      const a = w/count;
      rect(s,x,y,w,h,ink);
      for (let j=0;j<count;j++) {
        rect(s,x+1+j*a,y+1,a-2,h-3,j===highlight?peach:paper);
        if (j && ![0,3].includes(j%7)) rect(s,x+j*a-a*0.3,y,a*0.61,h*0.62,ink);
      }
      rect(s,x,y-5,w,6,red);
    });
  }
  function fork(x,y,k,c) {
    group(s,"Tuning fork",()=>{
      const pts = [[-50,0],[-33,0],[-33,104],[-33,150,33,150,33,104],[33,0],[50,0],[50,104],
        [50,143,25,152,8,155],[8,220],[-8,220],[-8,155],[-25,152,-50,143,-50,104]];
      path(s,c,pts.map(a=>a.map((v,j)=>v*k+(j%2?y:x))));
      dot(s,x,y+222*k,14*k,c);
    });
  }
  if (!n) {
    s.background = { color:ink };
    dot(s,750,197,141,red);
    dot(s,750,197,119,"B53250");
    fork(750,73,1.05,paper);
    line(s,50,77,555,77,brass,1.5);
    cap(s,p.eyebrow,50,43,500,peach);
    text(s,p.title,46,106,573,106,83,paper,book);
    text(s,wrapTitle(p.body),51,226,516,77,25,peach,{ ...book,italic:true });
    keys(0,367,960,114,21,5);
    footer(s,d,n,paper);
    return;
  }
  const reverse = [3,7].includes(n);
  const base = reverse ? ink : paper, fg = reverse ? paper : ink, spot = reverse ? peach : red;
  s.background = { color:base };
  cap(s,p.eyebrow,47,35,490,spot);
  line(s,47,67,912,67,reverse?brass:red,1.1);
  if (n===4) {
    text(s,p.title,44,88,830,62,43,ink,display);
    text(s,p.body,47,155,730,67,19,ink);
    rect(s,47,253,864,186,ink);
    fork(131,269,0.64,peach);
    p.items.forEach(([k,v],i)=>{
      const y = 268+i*52;
      cap(s,k,228,y+10,225,peach);
      text(s,v,493,y,361,41,25,paper,{ ...book,...right });
      if (i<2) line(s,226,y+47,857,y+47,"785063");
    });
  } else if ([1,6].includes(n)) {
    text(s,wrapTitle(p.title),44,95,416,116,40,fg,display);
    text(s,p.body,47,218,385,128,19,fg);
    keys(47,379,366,66,14,n+3);
    const rows = p.items.length;
    rect(s,492,96,419,362,white);
    rect(s,492,96,8,362,red);
    p.items.forEach(([k,v],i)=>{
      const y = 277+(i-(rows-1)/2)*103;
      cap(s,k,533,y-38,325,red);
      text(s,v,532,y-13,346,44,29,ink,book);
      if (i<rows-1) line(s,531,y+47,874,y+47,"D8B99F");
    });
  } else {
    text(s,p.title,43,81,885,66,43,fg,display);
    text(s,p.body,47,148,764,66,18.8,fg);
    if (n===3) {
      p.items.forEach(([k,v],i)=>{
        const x = 47+i*292;
        rect(s,x,257,278,175,i===2?peach:paper);
        cap(s,k,x+18,277,242,i===2?ink:red);
        text(s,v,x+15,314,249,82,57,ink,display);
      });
    } else if (n===5) {
      keys(47,247,862,85,21,10);
      p.items.forEach(([k,v],i)=>{
        const x = 47+i*288;
        line(s,x+144,332,x+144,367,red,1.4);
        dot(s,x+144,369,4,red);
        cap(s,k,x,379,288,red,center);
        text(s,v,x,403,288,44,25,ink,{...display,...center});
      });
    } else {
      if (n===7) fork(854,253,0.78,peach);
      const spacing = n===7?245:295;
      p.items.forEach(([k,v],i)=>{
        const x = 47+i*spacing, y = 248+28*i;
        keys(x,y,spacing-30,58,7,i*2+1);
        cap(s,k,x,y+66,spacing-28,spot);
        text(s,v,x,y+90,spacing-15,41,25,fg,display);
      });
    }
  }
  footer(s,d,n,fg);
}

// The two garment tags follow the pair from its listing to the exchange desk.
function swap(s,d,p,n) {
  const { dark:ink, soft:lilac, accent:purple } = d;
  const acid = "DFF785", pink = "FF97AD", violet = "7754CD";
  function garment(x,y,a,skirt,c) {
    const at = nodes=>nodes.map(pt=>pt.map((v,i)=>v*a+(i%2?y:x)));
    if (skirt) {
      path(s,c,at([[-48,-57],[48,-57],[86,55],[0,75,-86,55]]));
      rect(s,x-49*a,y-66*a,98*a,14*a,ink);
      for (let i=-2;i<=2;i++) line(s,x+i*15*a,y-44*a,x+i*28*a,y+51*a,ink,1.7*a);
    } else {
      path(s,c,at([[-61,-55],[-24,-76],[24,-76],[61,-55],[93,32],[64,46],[42,-3],[43,67],
        [-43,67],[-42,-3],[-64,46],[-93,32]]));
      path(s,ink,at([[-23,-76],[0,-39],[23,-76],[0,-84]]));
      path(s,white,at([[-20,-76],[-31,-50],[-7,-37],[0,-44]]));
      path(s,white,at([[20,-76],[31,-50],[7,-37],[0,-44]]));
      line(s,x,y-42*a,x,y+64*a,ink,2*a);
      for (let i=0;i<4;i++) dot(s,x+7*a,y+(-26+i*24)*a,3*a,white);
      for (const j of [-1,1]) rect(s,x+(j<0?-37:12)*a,y-15*a,25*a,18*a,white);
    }
  }
  function tag(x,y,w,h,i,title,desc,bg) {
    group(s,i?"Skirt tag":"Jacket tag",()=>{
      path(s,i?pink:acid,[[x+32,y],[x+w-32,y],[x+w,y+36],[x+w,y+h],[x,y+h],[x,y+36]]);
      dot(s,x+w/2,y+29,11,ink);
      dot(s,x+w/2,y+29,6,bg);
      garment(x+w/2,y+h*0.46,Math.min(w/241,h/340),i,i?purple:violet);
      if (title) {
        line(s,x+8,y+h-87,x+w-8,y+h-87,ink,1,"dash");
        cap(s,title,x+5,y+h-75,w-10,ink,center);
        text(s,desc,x+5,y+h-52,w-10,38,20,ink,{ ...bold,...center });
      }
    });
  }
  const deep = [0,2,5,7].includes(n), bg = deep?purple:lilac, fg = deep?white:ink;
  s.background = { color:bg };
  if (!n) {
    cap(s,p.eyebrow,48,59,388,acid);
    text(s,"Closet\nswap",43,104,407,218,88,white,bold);
    text(s,wrapTitle(p.body),49,355,389,76,23,white);
    line(s,562,0,562,109,white,1.6);
    line(s,787,0,787,46,white,1.6);
    tag(458,102,208,350,0,"Offer","Denim jacket",bg);
    tag(683,41,208,350,1,"Wanted","Pleated skirt",bg);
    dot(s,675,229,36,white);
    shape(s,"leftRightArrow",649,210,52,38,ink);
  } else if ([4,6].includes(n)) {
    cap(s,p.eyebrow,45,43,510,purple);
    text(s,p.title,43,81,870,67,38,ink,bold);
    text(s,p.body,45,153,805,71,19,ink);
    p.items.forEach(([k,v],i)=>{
      const x = 44+i*449;
      path(s,i?pink:acid,[[x,345],[x+59,252],[x+422,252],[x+422,438],[x+59,438]]);
      dot(s,x+58,345,14,ink);
      dot(s,x+58,345,7,lilac);
      cap(s,k,x+106,301,275,ink);
      text(s,v,x+104,326,289,57,29,ink,bold);
    });
  } else if ([1,2].includes(n)) {
    cap(s,p.eyebrow,45,50,395,deep?acid:purple);
    text(s,wrapTitle(p.title),43,105,398,124,36,fg,bold);
    text(s,p.body,45,239,365,156,19,fg);
    [0,1].forEach(i=>{
      const x = 448+234*i, y = 62+62*i;
      line(s,x+111,0,x+111,y+30,fg,1.5);
      tag(x,y,222,330,i,...p.items[i],bg);
    });
  } else if (n===3) {
    cap(s,p.eyebrow,47,43,490,purple);
    text(s,p.title,44,80,874,60,37,ink,bold);
    text(s,p.body,47,145,804,66,19,ink);
    const [total,completed] = p.items.map(([,v])=>parseInt(v,10));
    group(s,"One tag per reservation",()=>{
      for (let i=0;i<total;i++) {
        const x = 47+(i%10)*46, y = 248+Math.floor(i/10)*68;
        path(s,i<completed?purple:pink,[[x,y+10],[x+10,y],[x+25,y],[x+35,y+10],[x+35,y+54],[x,y+54]]);
        dot(s,x+17.5,y+12,4,lilac);
      }
    });
    p.items.forEach(([k,v],i)=>{
      const y = 236+i*69;
      if (i) dot(s,575,y+29,9,i===1?purple:pink);
      cap(s,k,602,y+18,198,ink);
      text(s,v,805,y,100,53,34,ink,{ ...bold,...right });
    });
  } else {
    cap(s,p.eyebrow,47,43,490,deep?acid:purple);
    text(s,p.title,44,81,880,62,39,fg,bold);
    text(s,p.body,47,145,807,68,18.5,fg);
    p.items.forEach(([k,v],i)=>{
      const x = 46+i*295, y = 244+(i%2)*34;
      const color = [acid,pink,white][i];
      path(s,color,[[x,y+36],[x+32,y],[x+272,y],[x+272,y+177],[x,y+177]]);
      dot(s,x+36,y+34,9,bg);
      line(s,x+66,y+6,x+66,y+172,ink,1,"dash");
      cap(s,k,x+81,y+36,186,ink);
      text(s,v,x+79,y+62,186,75,n===3?49:21.4,ink,bold);
    });
  }
  footer(s,d,n,fg);
}

// Low lake horizon for the company introduction, then overhead boats for the outing brief.
function kayak(s,d,p,n) {
  const { dark:pine, soft:mist, accent:orange } = d;
  const sky = "FFE1AD", lake = "157B83", foam = "A6E5D7", teal = "0C5B61", yellow = "FFD245";
  function boat(x,y,k,c,tilt=1) {
    group(s,"Kayak and paddle",()=>{
      const hull = [[0,-112],[50,-36,28,64,0,112],[-28,64,-50,-36,0,-112]];
      const at = a=>a.map((v,i)=>v*k+(i%2?y:x));
      path(s,c,hull.map(at),pine,1.1);
      oval(s,x,y+3*k,17*k,30*k,pine);
      oval(s,x,y-2*k,12*k,21*k,teal);
      for (const a of [-1,1]) {
        line(s,x-12*k,y+a*46*k,x+12*k,y+a*46*k,pine,1.6*k);
        line(s,x-9*k,y+a*55*k,x+9*k,y+a*55*k,pine,1.6*k);
      }
      line(s,x-62*k,y+tilt*31*k,x+62*k,y-tilt*31*k,pine,3*k);
      for (const a of [-1,1]) oval(s,x+a*61*k,y-a*tilt*30.5*k,18*k,6*k,pine,tilt<0?27:333);
    });
  }
  function shore(y) {
    group(s,"Lake and headlands",()=>{
      dot(s,733,y-96,73,"FF793C");
      path(s,"79BDB2",[[0,y-33],[224,y-80],[342,y-44],[447,y-87],[523,y-67],[653,y-126],
        [772,y-61],[886,y-181],[960,y-115],[960,y+12],[0,y+12]]);
      path(s,teal,[[0,y-99],[132,y-47],[256,y-55],[418,y-7],[712,y-21],[845,y-87],[960,y-109],[960,y+10],[0,y+10]]);
      rect(s,0,y,960,540-y,lake);
      path(s,pine,[[0,y-56],[135,y-19],[337,y+27],[0,y+42]]);
      path(s,pine,[[960,y-57],[806,y-10],[757,y+17],[960,y+23]]);
      for (let i=0;i<12;i++) {
        const x = 16+14*i, base = y-44+4*i, h = 28+(i*31%45);
        path(s,pine,[[x-14,base],[x,base-h],[x+14,base]]);
        rect(s,x-2,base-6,4,20,pine);
      }
      for (let i=0;i<6;i++) {
        const x=851+i*18, base=y-4-i*8;
        path(s,pine,[[x-14,base],[x,base-43-i%2*26],[x+14,base]]);
      }
      for (let j=0;j<17;j++) {
        const x = 34+(j*137)%847, v = y+53+(j*35)%104;
        line(s,x,v,x+32+(j%4)*12,v,foam,1.1);
      }
      for (let j=0;j<7;j++) line(s,661+(j%3)*16,y+9+j*8,750-j*6,y+9+j*8,sky,2.2);
    });
  }
  if (n===0 || n===7) {
    s.background = { color:sky };
    shore(n?336:316);
    cap(s,p.eyebrow,44,38,580,pine);
    text(s,p.title,41,65,813,79,n?43:62,pine,bold);
    text(s,p.body,45,143,535,72,n?18:22,pine);
    if (!n) {
      boat(566,388,0.87,yellow,-1);
      boat(679,417,0.71,"FF9250");
    } else {
      p.items.forEach(([k,v],i)=>{
        const x=55+i*295;
        rect(s,x-10,382,275,87,pine);
        cap(s,k,x+10,393,230,foam);
        text(s,v,x+10,413,234,41,23,white,bold);
      });
    }
    footer(s,d,n,white);
    return;
  }
  const wide = [2,5].includes(n);
  s.background = { color:wide?mist:pine };
  if (n===4) {
    cap(s,p.eyebrow,46,45,520,foam);
    text(s,p.title,43,82,865,65,40,white,bold);
    text(s,p.body,46,150,725,80,19,white);
    path(s,teal,[[0,271],[421,327,592,225,960,264],[960,469],[0,469]]);
    line(s,366,363,597,363,foam,2,"dash");
    p.items.forEach(([k,v],i)=>{
      const x=i?616:62;
      boat(i?848:107,364,0.75,i?yellow:"FF9954",i?-1:1);
      cap(s,k,x+(i?0:102),330,202,foam);
      text(s,v,x+(i?0:102),352,212,45,22,white,bold);
    });
  } else if (wide) {
    cap(s,p.eyebrow,43,30,852,teal,center);
    text(s,p.title,30,59,900,64,38,pine,{...center,...bold});
    text(s,p.body,104,124,752,64,18.2,pine,center);
    rect(s,0,217,960,253,foam);
    if (n===5) line(s,152,314,805,314,teal,1.7,"dash");
    p.items.forEach(([k,v],i)=>{
      const cx = 188+292*i;
      if (n===2) {
        oval(s,cx,300,86,53,"81D3C7");
        boat(cx+(i-1)*13,301,0.65,[orange,yellow,white][i],i===1?-1:1);
      } else {
        dot(s,cx,314,55,teal);
        boat(cx,314,0.54,[white,orange,yellow][i],i===1?-1:1);
      }
      cap(s,k,cx-124,382,248,teal,center);
      text(s,v,cx-142,405,284,43,25,pine,{ ...bold,...center });
    });
  } else {
    rect(s,0,0,442,486,mist);
    cap(s,p.eyebrow,44,47,355,teal);
    text(s,wrapTitle(p.title),43,83,375,123,34,pine,bold);
    text(s,p.body,44,211,352,126,18.8,pine);
    path(s,"8ED7C8",[[0,392],[120,336,242,421,442,371],[442,486],[0,486]]);
    path(s,lake,[[0,445],[179,382,280,472,442,410],[442,486],[0,486]]);
    const len = p.items.length;
    p.items.forEach(([k,v],i)=>{
      const y=248+(i-(len-1)/2)*(len===3?141:180);
      if (n===3) {
        text(s,v,477,y-45,135,86,48,white,{...bold,...center});
        cap(s,k,640,y-10,270,foam);
        const portion = parseInt(v,10)/parseInt(p.items[0][1],10);
        rect(s,638,y+25,233,8,teal);
        rect(s,638,y+25,233*portion,8,i?yellow:foam);
      } else {
        oval(s,551,y,75,64,teal);
        boat(551,y,0.63,i?yellow:"FF9954",i?-1:1);
        cap(s,k,660,y-36,253,foam);
        text(s,v,660,y-13,269,52,24,white,bold);
      }
    });
  }
  footer(s,d,n,wide?pine:white);
}

// A perfume counter. Flacons sit on a line of reflected light, like a shop display.
function perfume(s,d,p,n) {
  const { dark:wine, soft:rose, accent:berry } = d;
  const gold = "F4C179", pearl = "FFFAF3", colors = ["F8B05F","FA8699","CA695E"];
  function bottle(x,b,k,i) {
    group(s,["Citrus flacon","Rose flacon","Cedar flacon"][i],()=>{
      const y = b-73*k, c = colors[i], a = i===1?1.22:1;
      const box=(u,v,w,h,fill)=>rect(s,x+u*k,y+v*k,w*k,h*k,fill);
      box(-21,-96*a,42,54,gold);
      box(-16,-94*a,8,41,pearl);
      if (i===1) oval(s,x,y-115*k,44*k,22*k,gold);
      else box(-29,-122,58,34,i===0?berry:n===0?gold:wine);
      box(-26,-91*a,52,8,berry);
      if (i===0) {
        oval(s,x,y+6*k,68*k,67*k,c);
        oval(s,x-39*k,y-22*k,6*k,18*k,pearl,31);
      } else if (i===1) {
        const coords = [[-52,73],[-52,-61],[-26,-81],[26,-81],[52,-61],[52,73]];
        path(s,c,coords.map(([u,v])=>[x+u*k,y+v*k]));
        box(-44,-52,4,115,rose);
        box(40,-52,4,115,berry);
      } else {
        box(-64,-57,128,130,c);
        for (let j=0;j<12;j++) box(-60+j*10.5,-54,2.3,122,"E18A77");
        box(-62,-56,124,5,gold);
      }
      box(-37,-17,74,54,pearl);
      box(-27,-9,54,1.2,berry);
      dot(s,x,y+10*k,7.7*k,wine);
      box(-27,29,54,1.2,berry);
    });
  }
  const dark = [0,3,6].includes(n), bg = dark?wine:pearl, fg = dark?pearl:wine, label = dark?gold:berry;
  s.background = { color:bg };
  if (!n || n===2) {
    cap(s,p.eyebrow,130,21,700,label,center);
    text(s,p.title,48,44,864,81,n?48:65,fg,{ ...book,...center,italic:true });
    text(s,p.body,121,126,718,58,n?18:20,fg,center);
    if (!n) {
      oval(s,480,429,337,31,"5F233F");
      line(s,137,430,823,430,gold,1.4);
    }
    [0,1,2].forEach(i=>{
      const x=480+(i-1)*(n?274:204);
      bottle(x,n?372:430,(n?0.83:1.15)*(i===1?1:0.8),i);
      if (n) {
        cap(s,p.items[i][0],x-111,390,222,berry,center);
        text(s,p.items[i][1],x-119,411,238,47,25,wine,{ ...book,...center });
      }
    });
  } else if ([3,5].includes(n)) {
    cap(s,p.eyebrow,54,43,853,label,center);
    text(s,p.title,35,73,890,72,43,fg,{ ...book,...center });
    text(s,p.body,118,150,724,70,19,fg,center);
    line(s,63,260,897,260,label);
    p.items.forEach(([k,v],i)=>{
      const x=195+i*285;
      if (n===3) {
        cap(s,k,x-131,302,262,gold,center);
        text(s,v,x-124,331,248,84,58,pearl,{ ...book,...center });
        if (i<2) line(s,x+142,284,x+142,426,gold,0.7);
      } else {
        dot(s,x,260,10,berry);
        dot(s,x,260,5,pearl);
        cap(s,k,x-122,297,244,berry,center);
        text(s,v,x-132,327,264,60,27,wine,{ ...book,...center,italic:true });
        rect(s,x-44,402,88,9,colors[i]);
      }
    });
    line(s,63,451,897,451,label);
  } else {
    const left = n===4 || n===7;
    const x=left?398:56, cx=left?190:766;
    rect(s,cx-134,150,268,303,dark?rose:"FCD9D6");
    dot(s,cx,150,134,dark?rose:"FCD9D6");
    oval(s,cx,390,102,14,"EAADA6");
    bottle(cx,391,1.32,n===1?0:n===7?1:2);
    cap(s,p.eyebrow,x,45,469,label);
    text(s,wrapTitle(p.title),x-2,74,500,107,39,fg,{ ...book,italic:true });
    text(s,p.body,x,190,478,98,18.5,fg);
    const count=p.items.length;
    p.items.forEach(([k,v],i)=>{
      const y=305+i*(count===3?55:72);
      line(s,x,y,x+477,y,label,0.75);
      cap(s,k,x,y+14,190,label);
      text(s,v,x+189,y+4,288,47,n===4?31:23.5,fg,{ ...book,...right });
    });
  }
  footer(s,d,n,fg);
}

// A bird painted across a shopfront, with the doorway and the notice outside the work.
function mural(s,d,p,n) {
  const { dark:blue, soft:cream, accent:paint } = d;
  const aqua = "61D7C0", ochre = "FFBD29", ink = "121946";
  function bird(x,y,w,c) {
    const v = [[0,33],[9,17,34,14,46,30],[61,-1,84,-1,100,3],[78,9,65,24,53,47],
      [63,56],[49,53],[39,59],[43,49],[29,29,16,28,0,33]];
    path(s,c,v.map(q=>q.map((a,i)=>a*w/100+(i%2?y:x))));
  }
  function facade(x,y,k,show) {
    group(s,"Shopfront with removable panels",()=>{
      const b=(a,t,w,h,c)=>rect(s,x+a*k,y+t*k,w*k,h*k,c);
      b(0,0,562,266,blue);
      b(9,9,544,43,cream);
      for (let i=0;i<16;i++) b(12+i*34,11,17,39,paint);
      b(14,67,398,179,show?aqua:"E4DFCE");
      if (show) {
        dot(s,x+302*k,y+151*k,66*k,ochre);
        path(s,paint,[[14,211],[100,94,232,262,412,166],[412,246],[14,246]]
          .map(q=>q.map((v,i)=>v*k+(i%2?y:x))));
        bird(x+44*k,y+82*k,k*139,blue);
        bird(x+198*k,y+145*k,k*86,cream);
        bird(x+320*k,y+83*k,k*57,blue);
      }
      for (let i=1;i<=3;i++) b(13+i*100,67,3,179,blue);
      b(431,67,113,199,cream);
      b(439,75,97,143,ink);
      b(453,101,69,49,white);
      b(462,111,51,6,paint);
      b(462,125,37,4,blue);
      b(462,135,41,4,blue);
      dot(s,x+524*k,y+197*k,k*6,ochre);
      b(-8,266,578,8,ink);
    });
  }
  s.background = { color:cream };
  if (!n) {
    rect(s,0,0,960,239,blue);
    cap(s,p.eyebrow,45,33,500,aqua);
    text(s,p.title,42,62,884,86,64,cream,bold);
    text(s,p.body,45,149,838,47,22,white);
    rect(s,0,239,960,175,paint);
    facade(199,205,1,true);
  } else if ([1,4].includes(n)) {
    cap(s,p.eyebrow,45,42,396,blue);
    text(s,wrapTitle(p.title),42,72,449,111,35,ink,bold);
    text(s,p.body,45,197,386,113,18.7,ink);
    rect(s,478,0,482,487,n===1?ochre:aqua);
    facade(507,137,0.753,n===4);
    p.items.forEach(([k,v],i)=>{
      rect(s,45,341+i*58,9,44,i?paint:blue);
      cap(s,k,67,352+i*58,148,blue);
      text(s,v,210,341+i*58,245,44,19,ink,bold);
    });
  } else if ([2,5,7].includes(n)) {
    rect(s,0,0,960,207,blue);
    cap(s,p.eyebrow,45,21,510,aqua);
    text(s,p.title,43,50,882,61,39,cream,bold);
    text(s,p.body,45,110,789,76,18.5,white);
    p.items.forEach(([k,v],i)=>{
      const x=45+294*i;
      rect(s,x,240,276,211,[aqua,ochre,"FF9272"][i]);
      if (n===2) bird(x+37,263+i*8,119-i*11,ink);
      else {
        rect(s,x+23,266,133,26,blue);
        line(s,x+155,279,x+179,279,ink,4);
        line(s,x+179,279,x+179,303,ink,4);
        line(s,x+179,303,x+94,303,ink,4);
        rect(s,x+89,302,11,30,ink);
      }
      cap(s,k,x+23,350,246,ink);
      text(s,v,x+22,375,243,54,23.3,ink,bold);
    });
  } else {
    rect(s,0,0,385,482,n===3?ochre:aqua);
    bird(42,45,126,blue);
    cap(s,p.eyebrow,43,155,305,ink);
    text(s,wrapTitle(p.title),41,189,325,100,32,ink,bold);
    text(s,p.body,43,293,309,152,18,ink);
    const len=p.items.length;
    p.items.forEach(([k,v],i)=>{
      const y = 235+(i-(len-1)/2)*129;
      line(s,436,y-48,905,y-48,blue,2);
      cap(s,k,437,y-10,194,blue);
      text(s,v,631,y-39,275,78,n===3?42:23,ink,{ ...bold,...right });
    });
  }
  footer(s,d,n,ink);
}

// Retail receipt paper, a shopping basket and the arithmetic of a store review.
function basket(s,d,p,n) {
  const { dark:ink, accent:green, soft:paper } = d;
  const lemon = "E1F66C", jade = "98CE9D";
  function slip(x,y,w,h) {
    const teeth=20;
    const bottom=Array.from({length:teeth*2+1},(_,i)=>[x+w-i*w/(2*teeth),y+h-(i%2)*8]);
    path(s,white,[[x,y],[x+w,y],...bottom]);
    const widths=[1,3,2,2,5,1,1,4,6,3,3,1,5,2,1,1,6,4,2,1,5,3,3,1,2,6,3,2];
    let sx=x+(w-widths.reduce((sum,num)=>sum+num+3,0))/2;
    widths.forEach((v,i)=>{
      rect(s,sx,y+h-52,v,22+(i%5===0?5:0),ink);
      sx+=v+3;
    });
  }
  function cart(x,y,a) {
    group(s,"Market basket",()=>{
      const coords = [[-109,-27],[109,-27],[83,83],[-83,83]];
      path(s,green,coords.map(([u,v])=>[x+a*u,y+a*v]));
      rect(s,x-124*a,y-45*a,248*a,28*a,ink);
      for (const j of [-1,1]) {
        line(s,x+j*66*a,y-31*a,x+j*17*a,y-99*a,green,13*a);
        dot(s,x+j*66*a,y-31*a,6*a,lemon);
      }
      for (let j=-2;j<=2;j++) rect(s,x+(j*30-6)*a,y,12*a,60*a,white);
    });
  }
  const reverse = [0,3,7].includes(n);
  s.background={ color:reverse?ink:paper };
  const fg=reverse?white:ink, key=reverse?lemon:green;
  if (n===0) {
    slip(565,24,342,451);
    cart(736,240,1.07);
    cap(s,p.eyebrow,47,59,462,lemon,{ ...machine,charSpacing:1.9 });
    text(s,"Units per\ntransaction",41,121,522,177,66,white,bold);
    text(s,wrapTitle(p.body),46,324,458,74,23,jade);
    line(s,47,430,491,430,lemon,2,"dash");
  } else if ([1,4,6].includes(n)) {
    cap(s,p.eyebrow,46,45,602,key,machine);
    text(s,p.title,44,78,881,68,37,ink,bold);
    text(s,p.body,46,153,774,72,18.6,ink);
    p.items.forEach(([k,v],i)=>{
      const y=252+100*i;
      rect(s,46,y,864,92,i?white:ink);
      cap(s,k,67,y+33,231,i?green:lemon,machine);
      if (n===4) {
        const amount = parseFloat(v);
        const top = Math.max(...p.items.map(([,v])=>parseFloat(v)));
        rect(s,298,y+34,348*(amount/top),25,i?green:lemon);
      } else {
        line(s,307,y+45,507,y+45,i?green:jade,1.5,"dash");
      }
      text(s,v,526,y+12,355,63,n===4?44:26,i?ink:white,{ ...machine,...right,...bold });
    });
  } else if (n===5) {
    cap(s,p.eyebrow,46,38,565,key,machine);
    text(s,p.title,44,77,881,64,39,ink,bold);
    text(s,p.body,46,146,790,65,18.6,ink);
    p.items.forEach(([k,v],i)=>{
      const x=45+i*294;
      slip(x,245,279,209);
      cap(s,k,x+16,271,243,green,{ ...machine,...center });
      text(s,v,x+9,299,261,61,23,ink,{ ...bold,...center });
      line(s,x+17,372,x+262,372,green,1,"dash");
    });
  } else {
    cap(s,p.eyebrow,45,41,402,key,machine);
    text(s,wrapTitle(p.title),43,81,397,122,36,fg,bold);
    text(s,p.body,45,220,n===7?380:372,132,19,fg);
    if (n===2) cart(103,413,0.43);
    else line(s,46,406,388,406,key,2,"dash");
    slip(459,31,451,434);
    p.items.forEach(([k,v],i)=>{
      const y=72+104*i;
      cap(s,k,492,y,381,green,machine);
      text(s,v,490,y+23,386,52,n===3?39:23,ink,{...machine,...bold,...right});
      line(s,489,y+85,876,y+85,green,1.3,"dash");
    });
  }
  footer(s,d,n,fg);
}

// Pip and the box are separate moveable groups. Layer the box in front for "in".
function position(s,d,p,n) {
  const { dark:ink, soft:milk, accent:rust } = d;
  const blue = "6091E5", green = "9AE0C1", apricot = "FFB55E", fur = "F88137";
  function cat(x,y,a) {
    group(s,"Pip the cat",()=>{
      const draw=(c,nodes)=>path(s,c,nodes.map(q=>q.map((v,j)=>a*v+(j%2?y:x))));
      const eye=(u,v,k,c)=>dot(s,x+u*a,y+v*a,k*a,c);
      const stroke=(u,v,w,h,c,k)=>line(s,x+u*a,y+v*a,x+w*a,y+h*a,c,k*a);
      draw(fur,[[18,-20],[62,-15,61,-47,49,-65],[41,-80,60,-88,68,-73],[95,-21,58,3,12,-4]]);
      oval(s,x,y-42*a,41*a,48*a,fur);
      oval(s,x,y-36*a,22*a,35*a,milk);
      draw(fur,[[-51,-107],[-47,-172],[-14,-145],[18,-145],[47,-172],[52,-103]]);
      for (const i of [-1,1]) draw(rust,[[40*i,-156],[28*i,-142],[42*i,-132]]);
      oval(s,x,y-107*a,55*a,43*a,fur);
      for (let i=-1;i<=1;i++) draw(rust,[[i*14-5,-146],[i*14+5,-146],[i*13,-129+(i?0:5)]]);
      for (const i of [-1,1]) {
        eye(21*i,-111,8,ink);
        eye(21*i+2,-114,2.7,white);
        oval(s,x+i*10*a,y-90*a,14*a,11*a,milk);
        oval(s,x+i*23*a,y-8*a,17*a,9*a,apricot);
        stroke(30*i,-96,64*i,-100,ink,1.6);
        stroke(30*i,-91,62*i,-85,ink,1.6);
      }
      draw(ink,[[-7,-99],[7,-99],[0,-91]]);
    });
  }
  function box(x,y,a,open=false) {
    group(s,"The box",()=>{
      rect(s,x-66*a,y-78*a,132*a,78*a,blue);
      rect(s,x-72*a,y-93*a,144*a,20*a,ink);
      if (open) {
        for (const i of [-1,1]) {
          path(s,"4678D5",[[x,y-92*a],[x+i*72*a,y-92*a],[x+i*88*a,y-65*a],[x+i*17*a,y-65*a]]);
        }
      } else rect(s,x-16*a,y-78*a,32*a,27*a,green);
      line(s,x-58*a,y-9*a,x+58*a,y-9*a,ink,1.4);
    });
  }
  function scene(mode,x,y,k) {
    oval(s,x,y+4*k,(mode==="beside"?148:88)*k,9*k,"F3D6BB");
    if (mode==="in") {
      cat(x,y-24*k,k);
      box(x,y,k,true);
    } else if (mode==="on") {
      box(x,y,k);
      cat(x,y-93*k,k);
    } else {
      cat(x-83*k,y,k*0.86);
      box(x+69*k,y,k);
    }
  }
  s.background={ color:milk };
  if (!n) {
    dot(s,705,248,197,apricot);
    dot(s,705,249,174,milk);
    scene("in",705,420,1.66);
    cap(s,p.eyebrow,48,65,403,rust);
    text(s,"Where is\nPip?",44,114,437,204,78,ink,bold);
    text(s,p.body,49,331,393,92,22,ink);
  } else if (n===2) {
    cap(s,p.eyebrow,45,21,870,rust,center);
    text(s,p.title,45,46,870,61,38,ink,{...bold,...center});
    text(s,p.body,170,107,620,64,18.5,ink,center);
    p.items.forEach(([k,v],i)=>{
      const x=181+i*299;
      scene(k,x,368,0.7);
      text(s,k,x-119,387,238,49,33,rust,{...bold,...center});
      text(s,v,x-134,438,268,32,18,ink,center);
    });
  } else if (n===4 || n===5) {
    cap(s,p.eyebrow,46,40,521,rust);
    text(s,p.title,43,73,875,62,38,ink,bold);
    text(s,p.body,46,145,522,131,19,ink);
    if (n===4) scene("beside",751,273,1.04);
    else {
      cat(658,263,0.93);
      box(831,263,0.86);
    }
    p.items.forEach(([k,v],i)=>{
      const x=45+294*i;
      rect(s,x,319,276,133,[green,apricot,"B2D9FF"][i]);
      cap(s,k,x+12,336,252,ink,center);
      text(s,v,x+5,362,266,66,26,ink,{ ...bold,...center });
    });
  } else {
    const mode = n===1?"beside":n===3?"on":n===6?"beside":"in";
    cap(s,p.eyebrow,45,39,432,rust);
    text(s,wrapTitle(p.title),43,76,426,109,35.5,ink,bold);
    text(s,p.body,45,197,402,112,19,ink);
    dot(s,698,238,195,n===7?apricot:green);
    scene(mode,698,mode==="on"?397:360,mode==="beside"?1.22:mode==="on"?1.19:1.55);
    p.items.forEach(([k,v],i)=>{
      const y=337+i*62;
      rect(s,45,y,403,53,i?ink:"F6DABB");
      cap(s,k,60,y+15,147,i?green:ink);
      text(s,v,199,y+4,230,43,19.5,i?white:ink,{...bold,...right});
    });
  }
  footer(s,d,n,ink);
}

// A silent screening room. The title cards are newly written examples.
function film(s,d,p,n) {
  const { dark:black, soft:ivory, accent:bronze } = d;
  const brass="F0BD76", gray="403E38";
  function reel(x,y,r) {
    group(s,"Film reel",()=>{
      dot(s,x,y,r,black);
      dot(s,x,y,r*0.91,brass);
      dot(s,x,y,r*0.86,gray);
      for (let j=0;j<6;j++) {
        const angle = j*Math.PI/3;
        dot(s,x+r*0.57*Math.cos(angle),y+r*0.57*Math.sin(angle),r*0.23,black);
      }
      dot(s,x,y,r*0.22,brass);
      dot(s,x,y,r*0.10,black);
    });
  }
  function sprockets(y,bg) {
    group(s,"Film perforations",()=>{
      for (let i=0;i<30;i++) rect(s,7+32*i,y,18,10,bg);
    });
  }
  function card(x,y,w,h,caption) {
    group(s,"Intertitle frame",()=>{
      rect(s,x,y,w,h,black);
      frame(s,x+9,y+9,w-18,h-18,brass,1.4);
      frame(s,x+14,y+14,w-28,h-28,ivory,0.6);
      for (const y0 of [y+14,y+h-14]) shape(s,"diamond",x+w/2-12,y0-6,24,12,brass);
    });
    text(s,caption,x+24,y+20,w-48,h-40,30,ivory,{ ...book,italic:true,...center });
  }
  const dark=[0,3,5].includes(n), fg=dark?ivory:black, key=dark?brass:bronze;
  s.background = { color:dark?black:ivory };
  if (!n) {
    sprockets(14,ivory);
    sprockets(468,ivory);
    path(s,ivory,[[235,231],[922,59],[922,431],[235,288]]);
    group(s,"Projector housing",()=>{
      rect(s,54,204,159,127,gray);
      rect(s,186,235,57,48,brass);
      rect(s,230,220,14,77,gray);
      for (let j=0;j<3;j++) rect(s,73,256+j*15,73,5,brass);
      line(s,117,330,72,403,brass,8);
      line(s,139,330,187,403,brass,8);
    });
    reel(84,166,65);
    reel(204,146,75);
    cap(s,p.eyebrow,420,170,479,bronze,center);
    text(s,p.title,370,196,541,85,55,black,{ ...book,...center });
    text(s,wrapTitle(p.body),470,282,387,62,20,black,{ ...book,...center,italic:true });
  } else if ([2,7].includes(n)) {
    cap(s,p.eyebrow,47,35,866,bronze,center);
    text(s,p.title,47,63,866,68,43,black,{ ...display,...center });
    text(s,p.body,120,136,720,75,19,black,center);
    p.items.forEach(([k,v],i)=>{
      const x = 45+446*i;
      card(x,246,423,157,v);
      cap(s,k,x+6,420,411,bronze,center);
    });
  } else if (n===3 || n===5) {
    sprockets(14,brass);
    cap(s,p.eyebrow,47,58,850,key);
    text(s,p.title,45,85,860,64,42,fg,book);
    text(s,p.body,47,159,769,76,18.7,ivory);
    if (n===3) {
      p.items.forEach(([k,v],i)=>{
        const x=47+i*296;
        cap(s,k,x,272,259,brass,center);
        text(s,v,x,296,259,78,48,ivory,{ ...display,...center });
        const count = parseInt(v,10);
        for (let j=0;j<count;j++) rect(s,x+129-count*12+j*24,395,16,24,brass);
      });
    } else {
      line(s,167,365,794,365,brass);
      p.items.forEach(([k,v],i)=>{
        const x=177+i*303;
        reel(x,315,52);
        cap(s,k,x-126,379,252,key,center);
        text(s,v,x-129,401,258,41,24,fg,{ ...book,...center });
      });
    }
    sprockets(463,brass);
  } else {
    rect(s,0,0,345,480,black);
    reel(171,122,72);
    cap(s,p.eyebrow,28,244,289,brass,center);
    text(s,wrapTitle(p.title),22,276,301,133,31,ivory,{ ...book,...center });
    text(s,p.body,396,50,501,111,20,black);
    const count=p.items.length;
    p.items.forEach(([k,v],i)=>{
      const y=189+i*(count===3?89:117);
      line(s,394,y,897,y,bronze);
      cap(s,k,396,y+28,189,bronze);
      text(s,v,606,y+14,289,48,24,black,{...book,...right,italic:true});
    });
  }
  footer(s,d,n,fg);
}

// A qualitative listening history. The decorative sound marks carry no measurements.
function hearing(s,d,p,n) {
  const { dark:ink, accent:indigo, soft:ice } = d;
  const cyan = "92ECD8", lilac = "B7B8FF";
  function speech(x,y,scale,col) {
    group(s,"Spoken words",()=>{
      [12,28,19,49,73,42,18,28,58,83,37,22,13].forEach((h,i)=>{
        const cx=x+(i-6)*10*scale;
        line(s,cx,y-h*0.5*scale,cx,y+h*0.5*scale,col,4.5*scale);
      });
    });
  }
  function headset(x,y,k) {
    group(s,"Headphones",()=>{
      const pts = [[-127,58],[-127,-17],[-127,-187,127,-187,127,-17],
        [127,58],[108,58],[108,-17],[108,-161,-108,-161,-108,-17],[-108,58]];
      path(s,ink,pts.map(v=>v.map((a,i)=>a*k+(i%2?y:x))));
      for (const i of [-1,1]) {
        oval(s,x+i*113*k,y+45*k,37*k,56*k,indigo);
        oval(s,x+i*93*k,y+45*k,22*k,61*k,ink);
        rect(s,x+(i===1?108:-127)*k,y-26*k,19*k,21*k,"41BBA0");
      }
    });
    speech(x,y+31*k,0.87*k,indigo);
  }
  const dark = [2,5].includes(n), fg = dark?white:ink, key=dark?cyan:indigo;
  s.background={ color:dark?ink:ice };
  if (!n) {
    dot(s,707,250,191,cyan);
    headset(707,260,1.1);
    cap(s,p.eyebrow,47,64,450,indigo);
    text(s,"Listening\nin a crowd",43,118,464,173,66,ink,bold);
    text(s,p.body,47,316,407,73,22,ink);
    line(s,48,425,168,425,indigo,4);
  } else if (n===2 || n===7) {
    cap(s,p.eyebrow,46,39,854,key,center);
    text(s,p.title,34,65,892,66,36,fg,{ ...bold,...center });
    text(s,p.body,109,131,742,80,18.5,fg,center);
    p.items.forEach(([k,v],i)=>{
      const x=56+439*i, y=249+22*i;
      const bg=i?lilac:cyan;
      path(s,bg,[[x+22,y],[x+378,y],[x+402,y,x+402,y+24],[x+402,y+125],[x+402,y+147,x+380,y+147],
        [x+88,y+147],[x+44,y+179],[x+44,y+147],[x+23,y+147],[x,y+147,x,y+123],[x,y+24],[x,y,x+22,y]]);
      cap(s,k,x+25,y+25,338,ink);
      text(s,v,x+24,y+51,358,66,25,ink,bold);
    });
  } else if (n===3 || n===5) {
    cap(s,p.eyebrow,46,37,402,key);
    text(s,wrapTitle(p.title),44,85,382,117,33.5,fg,bold);
    text(s,p.body,46,213,n===3?376:363,145,18.5,fg);
    speech(131,409,1.33,key);
    if (n===5) line(s,483,126,483,394,cyan,2.2);
    p.items.forEach(([k,v],i)=>{
      const y=65+i*133;
      rect(s,519,y,386,114,i===2?cyan:white);
      dot(s,483,y+57,14,n===5?cyan:indigo);
      dot(s,483,y+57,6,n===5?ink:ice);
      cap(s,k,542,y+17,331,ink);
      text(s,v,540,y+44,339,49,23,ink,bold);
    });
  } else {
    cap(s,p.eyebrow,46,38,724,indigo);
    text(s,p.title,44,68,876,67,35,ink,bold);
    text(s,p.body,46,143,774,75,18.5,ink);
    headset(175,357,0.84);
    p.items.forEach(([k,v],i)=>{
      const y=250+i*109;
      rect(s,361,y,551,99,i?white:indigo);
      cap(s,k,385,y+39,179,i?indigo:cyan);
      text(s,v,560,y+19,326,62,22,i?ink:white,{...bold,...right});
    });
  }
  footer(s,d,n,fg);
}

// An inspection tray with separate editable fruit and detection frames.
function fruit(s,d,p,n) {
  const { dark:ink, soft:lime, accent:red } = d;
  const leaf="147C48", lemon="F6C84F", green="B6E73E", chalk="FCFFF6";
  function piece(x,y,k,isPear) {
    group(s,isPear?"Pear":"Apple",()=>{
      const at=nodes=>nodes.map(a=>a.map((v,i)=>v*k+(i%2?y:x)));
      const pear=[[0,-61],[31,-61,23,-23,43,-4],[80,40,42,77,0,75],[-48,75,-76,40,-43,-4],[-23,-23,-31,-61,0,-61]];
      const apple=[[0,-38],[-44,-58,-86,-24,-52,39],[-29,80,-24,56,0,59],[26,56,27,76,49,43],
        [89,-21,43,-59,0,-38]];
      path(s,isPear?lemon:red,at(isPear?pear:apple),ink,1.3);
      const h = isPear?58:36;
      line(s,x,y-h*k,x-6*k,y-(h+23)*k,ink,5*k);
      path(s,leaf,at([[0,-h-6],[7,-h-33,39,-h-33,46,-h-26],[33,-h-2,10,-h-5,0,-h-6]]));
      oval(s,x-36*k,y+(isPear?20:-9)*k,5*k,12*k,isPear?chalk:"FF9688",27);
    });
  }
  function detection(x,y,w,h,c) {
    group(s,"Detection box",()=>{
      frame(s,x,y,w,h,c,1.4);
      for (const i of [0,1]) for (const j of [0,1]) {
        rect(s,x+i*w-4.5,y+j*h-4.5,9,9,c);
      }
    });
  }
  function grid(x,y,w,h) {
    group(s,"Inspection grid",()=>{
      for (let j=0;j<=w;j+=32) line(s,x+j,y,x+j,y+h,"D4E5AA",0.7);
      for (let j=0;j<=h;j+=32) line(s,x,y+j,x+w,y+j,"D4E5AA",0.7);
    });
  }
  s.background={ color:lime };
  if (n===0 || n===2) {
    grid(0,0,960,480);
    if (!n) {
      rect(s,0,0,447,475,ink);
      cap(s,p.eyebrow,42,52,375,green,machine);
      text(s,"Fruit\nsorting",39,113,395,182,78,chalk,bold);
      text(s,p.body,44,321,355,89,22,chalk);
      piece(591,173,1.49,false);
      piece(804,315,1.42,true);
      detection(481,65,216,216,ink);
      detection(716,178,189,256,ink);
    } else {
      rect(s,0,0,960,171,ink);
      cap(s,p.eyebrow,44,17,781,green,machine);
      text(s,p.title,43,41,860,56,35,chalk,bold);
      text(s,p.body,45,98,762,60,18,white);
      p.items.forEach(([k,v],i)=>{
        const x=280+i*407;
        piece(x,302,1.12,i);
        detection(x-93,190,186,209,ink);
        cap(s,k,x-115,412,230,ink,{...machine,...center});
        text(s,v,x-131,435,262,42,23,ink,{ ...bold,...center });
      });
    }
  } else if ([1,6].includes(n)) {
    grid(483,56,416,416);
    cap(s,p.eyebrow,44,44,423,ink,machine);
    text(s,wrapTitle(p.title),42,80,405,116,35,ink,bold);
    text(s,p.body,45,203,391,112,18.5,ink);
    piece(664,264,1.53,true);
    piece(n===1?757:703,281,1.52,false);
    detection(549,114,319,283,red);
    p.items.forEach(([k,v],i)=>{
      rect(s,46,341+i*63,393,55,i?ink:green);
      cap(s,k,59,357+i*63,136,i?green:ink,machine);
      text(s,v,189,345+i*63,236,44,20,i?white:ink,{ ...right,...bold });
    });
  } else if (n===5) {
    cap(s,p.eyebrow,46,34,444,ink,machine);
    text(s,p.title,44,67,874,53,37,ink,bold);
    text(s,p.body,46,128,699,71,18.5,ink);
    p.items.forEach(([k,v],i)=>{
      const x=181+i*295, gap=[68,50,26][i];
      rect(s,x-135,230,270,170,chalk);
      piece(x-gap,317,0.88,true);
      piece(x+gap,320,0.88,false);
      cap(s,k,x-135,412,270,ink,{...center,...machine});
      text(s,v,x-135,434,270,37,21,ink,{...center,...bold});
    });
  } else {
    rect(s,0,0,384,478,ink);
    cap(s,p.eyebrow,42,42,304,green,machine);
    const heading = n===3 ? p.title.replace(" need","\nneed") : n===7 ? p.title.replace(" a recorded","\na recorded") : wrapTitle(p.title);
    text(s,heading,40,87,321,133,29.5,chalk,bold);
    text(s,p.body,42,226,n===4?295:309,161,18,white);
    p.items.forEach(([k,v],i)=>{
      const y=51+139*i;
      if (n===3) {
        const total = parseInt(p.items[0][1],10);
        cap(s,k,430,y,314,ink,machine);
        text(s,v,748,y-18,153,60,36,ink,{ ...machine,...right,...bold });
        for (let j=0;j<total;j++) rect(s,430+j*9.5,y+56,6.8,27,
          j < parseInt(v,10) ? i===2?red:ink : "C6D490");
      } else {
        piece(499,y+55,0.56,i%2);
        detection(454,y+2,90,103,ink);
        cap(s,k,584,y+15,312,ink,machine);
        text(s,v,583,y+38,328,47,24,ink,bold);
      }
    });
  }
  footer(s,d,n,ink);
}

// The lead lines are strokes on individual panes. The line study switches off their colors.
function glass(s,d,p,n) {
  const { dark:lead, soft:ivory, accent:teal } = d;
  const gold="F9C74C", coral="F07455", blue="2851A2", sea="23AF9A", frost="C1EBE6";
  const palette=[blue,teal,sea,frost,gold,coral,gold,frost,sea,teal,blue];
  function panel(cx,cy,r,type,study=false) {
    group(s,["Diamond arch","Sunburst fanlight","Slender sidelight"][type],()=>{
      const weight=r*0.034;
      const pane=(pts,c)=>path(s,study?ivory:c,pts.map(([x,y])=>[cx+r*x,cy+r*y]),lead,weight);
      const arc=(i,rad)=>[-Math.cos(i*Math.PI/11)*rad,-Math.sin(i*Math.PI/11)*rad];
      if (type!==2) {
        for (let j=0;j<11;j++) {
          pane([arc(j,1),arc(j+0.5,1),arc(j+1,1),arc(j+1,0.73),arc(j,0.73)],palette[j]);
          pane([arc(j,0.73),arc(j+1,0.73),arc(j+1,0.28),arc(j,0.28)],j%2?gold:frost);
          pane([[0,0],arc(j,0.28),arc(j+1,0.28)],coral);
        }
      }
      if (type===1) return;
      if (type===2) {
        for (let j=0;j<4;j++) {
          const y=-1+j*0.72;
          pane([[-0.37,y],[0.37,y],[0.37,y+0.72],[-0.37,y+0.72]],j%2?teal:blue);
          pane([[0,y],[0.37,y+0.36],[0,y+0.72],[-0.37,y+0.36]],j%2?gold:frost);
          pane([[0,y+0.18],[0.18,y+0.36],[0,y+0.54],[-0.18,y+0.36]],j%2?coral:sea);
        }
        return;
      }
      for (let j=0;j<6;j++) {
        const y=j*0.31;
        for (const a of [-1,1]) pane([[a,y],[0.75*a,y],[0.75*a,y+0.31],[a,y+0.31]],j%2?teal:blue);
      }
      for (const a of [-1,1]) {
        pane([[0,0],[0.75*a,0],[0.75*a,0.93]],a>0?sea:frost);
        pane([[0,1.86],[0.75*a,1.86],[0.75*a,0.93]],a>0?frost:sea);
      }
      [0.75,0.55,0.35,0.16].forEach((w,i)=>pane([[0,0.93-w*1.24],[w,0.93],[0,0.93+w*1.24],[-w,0.93]],
        [gold,ivory,frost,coral][i]));
    });
  }
  const dark=[0,2,7].includes(n), fg=dark?ivory:lead, spot=dark?gold:teal;
  s.background={ color:dark?lead:ivory };
  if (!n) {
    cap(s,p.eyebrow,47,64,374,gold);
    text(s,"Light in\npieces",44,111,399,185,79,ivory,book);
    text(s,p.body,47,335,372,79,23,frost,{ ...book,italic:true });
    panel(692,182,144,0);
    panel(494,232,115,2);
    panel(890,232,115,2);
  } else if (n===2 || n===4) {
    cap(s,p.eyebrow,45,22,870,spot,center);
    text(s,p.title,32,46,896,62,38,fg,{...book,...center});
    text(s,p.body,109,112,742,65,18.4,fg,center);
    const l=p.items.length;
    p.items.forEach(([k,v],i)=>{
      const x=480+(i-(l-1)/2)*(l===3?290:346);
      if (n===4) panel(x,268,68,0,i===0);
      else panel(x,i===1?361:265,i===1?120:68,i);
      cap(s,k,x-130,407,260,spot,center);
      text(s,v,x-139,430,278,41,25,fg,{...book,...center});
    });
  } else if (n===3 || n===5) {
    cap(s,p.eyebrow,46,34,581,teal);
    text(s,p.title,42,68,893,64,39,lead,book);
    text(s,p.body,46,140,769,73,19,lead);
    p.items.forEach(([k,v],i)=>{
      const x=182+i*296;
      if (n===3) {
        path(s,[blue,sea,gold][i],[[x-113,260],[x+113,260],[x+78,345],[x-78,345]],lead,4);
        line(s,x,260,x+43,345,lead,3);
      } else if (i===0) {
        frame(s,x-95,251,190,94,lead,3);
        line(s,x-95,298,x+95,298,lead,1.2,"dash");
        line(s,x,251,x,345,lead,1.2,"dash");
      } else panel(x,344,95,1,i===1);
      cap(s,k,x-133,367,266,teal,center);
      text(s,v,x-135,390,270,50,26,lead,{...book,italic:true,...center});
    });
  } else {
    rect(s,0,0,371,474,dark?ivory:lead);
    panel(187,176,131,n===6?2:0);
    cap(s,p.eyebrow,421,52,467,spot);
    text(s,wrapTitle(p.title),418,83,494,105,42,fg,book);
    text(s,p.body,420,198,469,102,18.7,fg);
    p.items.forEach(([k,v],i)=>{
      const y=329+i*67;
      line(s,420,y,907,y,spot);
      cap(s,k,421,y+21,170,spot);
      text(s,v,601,y+6,303,52,24,fg,{ ...book,...right,italic:true });
    });
  }
  footer(s,d,n,fg);
}

// Sheets in a revision stack make the difference between previewing and copying visible.
function history(s,d,p,n) {
  const { dark:navy, soft:sky, accent:blue } = d;
  const apricot="FF9256", light="8FBDF8", corn="FFD28A";
  function page(x,y,w,c,ribbon,variant=0) {
    group(s,["Saved revision","Working draft","Restored copy"][variant],()=>{
      const at=nodes=>nodes.map(([u,v])=>[x+w*u,y+w*v]);
      path(s,c,at([[0,0],[0.76,0],[1,0.24],[1,1.23],[0,1.23]]),navy,Math.max(1,w/105));
      path(s,light,at([[0.76,0],[0.76,0.24],[1,0.24]]),navy,Math.max(1,w/105));
      path(s,ribbon,at([[0.13,0],[0.32,0],[0.32,0.39],[0.225,0.32],[0.13,0.39]]));
      const lengths=[[0.73,0.45,0.6,0.74],[0.47,0.74,0.55,0.68],[0.73,0.45,0.6,0.74]];
      lengths[variant].forEach((len,i)=>rect(s,x+w*0.13,y+w*(0.55+i*0.14),w*len,w*0.051,i===1?blue:navy));
    });
  }
  function copySeal(x,y,r) {
    group(s,"Create a copy",()=>{
      dot(s,x,y,r,apricot);
      line(s,x-r*0.53,y,x+r*0.53,y,navy,0.19*r);
      line(s,x,y-r*0.53,x,y+r*0.53,navy,0.19*r);
    });
  }
  const dark = !n || n===5;
  const fg=dark?white:navy;
  s.background={ color:dark?blue:sky };
  if (!n) {
    cap(s,p.eyebrow,47,60,425,corn);
    text(s,"Version\nhistory",42,115,431,180,75,white,bold);
    text(s,p.body,47,328,390,81,23,white);
    page(484,44,234,light,navy,0);
    page(555,104,234,sky,corn,1);
    page(629,164,234,white,apricot,2);
    copySeal(854,414,59);
  } else if (n===2 || n===5) {
    cap(s,p.eyebrow,44,35,453,dark?corn:blue);
    text(s,p.title,42,65,880,64,38,fg,bold);
    text(s,p.body,45,140,775,64,18.6,fg);
    line(s,123,323,817,323,dark?light:blue,2.4,"dash");
    p.items.forEach(([k,v],i)=>{
      const x=180+i*294;
      page(x-54,228,108,[light,sky,white][i],[navy,corn,apricot][i],i);
      if (i===2) copySeal(x+54,349,24);
      cap(s,k,x-128,388,256,dark?corn:blue,center);
      text(s,v,x-143,411,286,45,22.5,fg,{ ...bold,...center });
    });
  } else if ([1,4,6].includes(n)) {
    cap(s,p.eyebrow,46,44,382,blue);
    text(s,wrapTitle(p.title),43,86,423,128,33.5,navy,bold);
    text(s,p.body,45,217,387,129,19,navy);
    line(s,45,400,402,400,blue,2.5);
    p.items.forEach(([k,v],i)=>{
      const y=61+i*212;
      rect(s,480,y,432,188,i?white:navy);
      page(512,y+34,94,i?sky:white,i?apricot:light,i);
      cap(s,k,635,y+54,250,i?blue:corn);
      text(s,v,634,y+79,259,54,21.5,i?navy:white,bold);
    });
  } else if (n===3) {
    cap(s,p.eyebrow,46,42,568,blue);
    text(s,p.title,42,74,879,69,37,navy,bold);
    text(s,p.body,45,151,760,74,19,navy);
    const [total,success] = p.items.map(([,v])=>parseInt(v,10));
    rect(s,45,260,248,183,navy);
    cap(s,p.items[0][0],54,282,230,corn,center);
    text(s,p.items[0][1],54,306,230,94,58,white,{...center,...bold});
    group(s,"One page per restore attempt",()=>{
      for (let j=0;j<total;j++) {
        const x=328+j*37;
        rect(s,x,276,31,63,j<success?blue:apricot);
        path(s,sky,[[x+18,276],[x+31,276],[x+31,289]]);
      }
    });
    p.items.slice(1).forEach(([k,v],i)=>{
      const x=328+(i?success*37:0), w=(i?total-success:success)*37-6;
      line(s,x,352,x+w,352,navy,1.4);
      cap(s,k,x,365,w,navy,center);
      text(s,v,x,385,w,52,30,navy,{ ...bold,...center });
    });
  } else {
    rect(s,0,0,382,476,blue);
    page(52,68,187,light,navy);
    page(138,161,187,white,apricot,2);
    copySeal(307,381,37);
    cap(s,p.eyebrow,430,44,421,blue);
    text(s,wrapTitle(p.title),427,79,469,101,36,navy,bold);
    text(s,p.body,430,188,468,103,18,navy);
    p.items.forEach(([k,v],i)=>{
      const y=310+i*55;
      line(s,430,y,905,y,blue,1);
      cap(s,k,430,y+14,145,blue);
      text(s,v,597,y+5,307,40,21,navy,{ ...bold,...right });
    });
  }
  footer(s,d,n,fg);
}

const renderers = {
  "business-plan": tuning, "pitch-deck": swap, "company-profile": kayak, marketing: perfume,
  "project-proposal": mural, "sales-report": basket, education: position, "thesis-defense": film,
  medical: hearing, "artificial-intelligence": fruit, portfolio: glass, "product-roadmap": history,
};
const requested = new Set(process.argv.slice(2));
const decks = batch.filter(d=>!requested.size || requested.has(d.slug));
if (requested.size && requested.size !== decks.length) throw new Error("Unknown template");
await mkdir(output,{ recursive:true });
for (const deck of decks) {
  if (deck.slides.length !== 8 || deck.slides.slice(1).some(p=>![2,3].includes(p.items?.length))) {
    throw new Error("Invalid slide sequence in " + deck.slug);
  }
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = deck.description;
  pptx.theme = { headFontFace:deck.fonts.includes(serif) ? serif : sans, bodyFontFace:sans, lang:"en-US" };
  const pages = deck.slides.map((p,n)=>{
    const slide = pptx.addSlide();
    groups.set(slide,{ count:0, ranges:new Map() });
    renderers[deck.categorySlug](slide,deck,p,n);
    return groups.get(slide);
  });
  const zip = await JSZip.loadAsync(await pptx.write({ outputType:"nodebuffer" }));
  for (const [i,state] of pages.entries()) {
    const file = `ppt/slides/slide${i+1}.xml`;
    zip.file(file,groupXml(await zip.file(file).async("string"),state));
  }
  await writeFile(new URL(deck.slug+".pptx",output),await zip.generateAsync({ type:"nodebuffer", compression:"DEFLATE" }));
  console.log("Created " + deck.slug);
}
