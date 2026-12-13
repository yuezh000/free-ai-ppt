import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await readFile(new URL("../lib/template-seeds-2026-12-13.json", import.meta.url), "utf8"));
const files = new URL("../public/templates/files/", import.meta.url);
const W = 40 / 3, H = 7.5;
const sans = "Liberation Sans", serif = "Liberation Serif", mono = "Liberation Mono";
const white = "FFFFFF";
const bold = { bold: true }, center = { align: "center" }, right = { align: "right" };
const book = { fontFace: serif }, display = { ...book, ...bold };

// Shapes are separate editable objects, including each component of the drawings.
function shape(s, kind, x, y, w, h, fill, opts = {}) {
  s.addShape(kind, { x, y, w, h, fill: { color: fill }, line: { transparency: 100 }, ...opts });
}
function rect(s, x, y, w, h, fill) {
  shape(s, "rect", x, y, w, h, fill);
}
function oval(s, cx, cy, rx, ry, color, rotate = 0) {
  shape(s, "ellipse", cx - rx, cy - ry, rx * 2, ry * 2, color, { rotate });
}
function dot(s, cx, cy, r, color) {
  oval(s, cx, cy, r, r, color);
}
function line(s, ax, ay, bx, by, color, width = 1, dashType = "solid") {
  s.addShape("line", { x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(ax - bx), h: Math.abs(ay - by),
    flipV: (bx - ax) * (by - ay) < 0, line: { color, width, dashType } });
}
// Each segment ends at its last coordinate pair. Four and six numbers specify Bézier curves.
function path(s, fill, segments, objectName) {
  const xs = segments.flatMap(p => p.filter((_, i) => i % 2 === 0));
  const ys = segments.flatMap(p => p.filter((_, i) => i % 2 === 1));
  const x = Math.min(...xs), y = Math.min(...ys);
  const points = segments.map(p => {
    const pt = { x: p.at(-2) - x, y: p.at(-1) - y };
    if (p.length > 2) pt.curve = { type: "quadratic", x1: p[0] - x, y1: p[1] - y };
    if (p.length === 6) Object.assign(pt.curve, { type: "cubic", x2: p[2] - x, y2: p[3] - y });
    return pt;
  });
  points.push({ close: true });
  shape(s, "custGeom", x, y, Math.max(...xs) - x, Math.max(...ys) - y, fill, { points, objectName });
}
function type(s, text, x, y, w, h, fontSize, color, extra = {}) {
  s.addText(text, { x, y, w, h, fontFace: sans, fontSize, color, margin: 0, valign: "middle",
    paraSpaceAfter: 0, paraSpaceBefore: 0, objectName: text.replaceAll("\n", " "), ...extra });
}
function label(s, str, x, y, w, color, opts = {}) {
  type(s, str.toUpperCase(), x, y, w, 0.33, 11.5, color, { charSpacing: 1.45, ...bold, ...opts });
}
function split(text) {
  const cuts = [...text.matchAll(/ /g)].map(m => m.index);
  const cost = i => Math.abs(text.length / 2 - i) - (/[.?]/.test(text[i-1]) ? 8 : 0);
  const at = cuts.reduce((a, b) => cost(a) <= cost(b) ? a : b);
  return text.slice(0, at) + "\n" + text.slice(at + 1);
}
function folio(s, deck, n, ink) {
  type(s, deck.shortName, 0.61, 6.98, 5.6, 0.27, 10.5, ink, bold);
  if (deck.slides[n].items?.some(pair => pair.join("").includes("*"))) {
    type(s, "* Illustrative sample figures", 6.4, 6.95, 4.92, 0.33, 12, ink, { ...bold, ...right });
  }
  type(s, `0${n + 1} / 08`, 11.57, 6.97, 1.14, 0.28, 11, ink, { ...bold, ...right, charSpacing: 1.2 });
}

// A faceted climbing wall. The holds mark the route through the operating plan.
function bouldering(s, d, p, n) {
  const { dark: ink, accent: lime, soft } = d;
  const steel = "374254", red = "FC785E", slab = "4F5E73";
  function hold(x, y, r, c, angle) {
    oval(s, x, y + 0.05, r, 0.55 * r, ink, angle);
    oval(s, x, y, r, 0.55 * r, c, angle);
    dot(s, x, y, r * 0.12, ink);
  }
  const night = [0, 3, 5, 7].includes(n);
  s.background = { color: night ? ink : soft };
  if (!n) {
    path(s, steel, [[7.4,0],[W,0],[W,6.68],[8.35,6.68],[6.82,4.35],[8.1,2.3]], "Climbing wall");
    path(s, slab, [[7.4,0],[12,0],[8.1,2.3]], "Slab");
    path(s, "2B3547", [[8.1,2.3],[W,3.3],[8.35,6.68],[6.82,4.35]], "Overhang");
    path(s, slab, [[W,3.3],[W,6.68],[8.35,6.68]], "Return");
    for (let j=0; j<11; j++) for (let i=0; i<9; i++) dot(s, 8.32+i*0.57, 0.31+0.6*j, 0.026, "98A3B3");
    [[10.9,6,0.52,20],[9.45,5.25,0.38,-22],[8.16,4,0.5,62],[9.76,3.57,0.64,-27],
      [10.87,2.47,0.39,18],[10.18,1.04,0.55,-10],[12.14,4.71,0.5,-33],[11.81,1.23,0.31,54],
      [8.59,1.68,0.34,21],[8.49,5.86,0.24,40]].forEach(([x,y,r,a],i) => hold(x,y,r,i<6?lime:red,a));
    label(s, p.eyebrow, 0.72, 1.07, 6, lime);
    type(s, split(p.title), 0.64, 1.75, 6.6, 2.15, 64, white, bold);
    type(s, split(p.body), 0.72, 4.4, 5.67, 1.04, 21, soft);
    rect(s, 0.74, 5.94, 1.55, 0.15, lime);
  } else if (n===2 || n===7) {
    const pass = n===2;
    const fg = pass ? ink : lime;
    label(s, p.eyebrow, 0.78, 0.73, 10, fg);
    type(s, p.title, 0.72, 1.22, 11.91, 0.87, 39, pass ? ink : white, bold);
    type(s, split(p.body), 0.78, 2.36, 11.81, 0.94, 18, pass ? ink : soft);
    rect(s, 0.77, 3.97, 11.8, 2.15, pass ? ink : lime);
    p.items.forEach(([k,v],i) => {
      const x = 0.77 + i*3.93;
      if (i) {
        for (let j=0; j<8; j++) dot(s,x,4.02+j*0.29,0.06,pass?soft:ink);
      }
      hold(x+0.56,5,0.26,pass?lime:red,-50);
      label(s,k,x+1.1,4.47,2.66,pass?lime:ink);
      type(s,v,x+1.08,4.95,2.8,0.59,19,pass?white:ink,bold);
    });
  } else if (night) {
    label(s, p.eyebrow, 0.72, 0.61, 10, lime);
    type(s, p.title, 0.67, 1.08, 12.06, 0.8, 37, white, bold);
    type(s, split(p.body), 0.72, 2.08, 11.98, 0.8, 18, soft);
    p.items.forEach(([key,value],i) => {
      const x = 0.72+4.03*i, y = 4.27-(n===5 ? 0.38*i : 0);
      path(s, i===2 ? lime : steel, [[x,y+0.31],[x+0.45,y],[x+3.73,y],[x+3.73,6.42],[x,6.42]], "Plan step");
      label(s,key,x+0.32,y+0.5,3.25,i===2?ink:lime);
      type(s,value,x+0.3,y+0.98,3.28,0.77,n===3?39:22,i===2?ink:white,bold);
      hold(x+3.14,y,0.26,i===2?red:lime,-22);
    });
  } else {
    rect(s, 0, 0, 0.23, 6.72, ink);
    label(s,p.eyebrow,0.81,0.91,5.65,steel);
    type(s,split(p.title),0.76,1.65,5.9,1.68,40,ink,bold);
    type(s,p.body,0.81,3.85,5.49,1.8,19,ink);
    path(s,ink,[[7.18,0.61],[12.71,0.61],[12.71,5.92],[11.99,6.46],[7.18,6.46]],"Route panel");
    p.items.forEach(([k,v],i) => {
      const y=1.17+1.64*i;
      hold(7.93,y+0.42,0.35,i===1?red:lime,[35,-30,12][i]);
      label(s,k,8.68,y,3.73,lime);
      type(s,v,8.64,y+0.4,3.86,0.5,21,white,bold);
      if (i<2) line(s,8.68,y+1.18,12.12,y+1.18,slab);
    });
  }
  folio(s,d,n,night?white:ink);
}

// Birds-eye view of a parking lane. The open bay carries the offer.
function parking(s,d,p,n) {
  const { dark: blue, soft: ice, accent: orange } = d;
  const ink = "121D52", sky = "97B9FF";
  function car(x,y,c,k=1) {
    const unit = (dx,dy,w,h,fill,kind="rect") => shape(s,kind,x+dx*k,y+dy*k,w*k,h*k,fill);
    for (const i of [0.42,1.87]) unit(-0.06,i,1.49,0.35,ink,"roundRect");
    unit(0,0,1.37,2.67,c,"roundRect");
    unit(0.1,0.42,1.17,1.89,ink,"roundRect");
    unit(0.18,0.9,1.01,1.00,c,"roundRect");
    unit(0.13,0.09,0.27,0.1,white);
    unit(0.97,0.09,0.27,0.1,white);
    unit(0.13,2.47,0.27,0.09,"DB3D30");
    unit(0.97,2.47,0.27,0.09,"DB3D30");
  }
  s.background = { color: n===0 || n===7 ? blue : ice };
  if (!n) {
    label(s,p.eyebrow,1,0.51,W-2,white,center);
    type(s,p.title,0.2,0.96,W-0.4,1.25,71,white,{...bold,...center});
    type(s,p.body,0.33,2.38,W-0.66,0.56,20,white,center);
    for(let i=0;i<=5;i++) line(s,0.67+i*2.4,3.52,0.67+i*2.4,6.57,white,2.2);
    line(s,0.67,3.52,12.67,3.52,white,2.2);
    for(const i of [0,1,3,4]) car(1.18+i*2.4,3.75,i===1||i===4?sky:white);
    dot(s,6.67,5.05,0.75,orange);
    rect(s,6.24,4.96,0.86,0.18,ink);
    rect(s,6.58,4.62,0.18,0.86,ink);
  } else if (n===3) {
    label(s,p.eyebrow,0.78,0.62,10,blue);
    type(s,p.title,0.72,1.11,11.94,0.86,37,ink,bold);
    type(s,split(p.body),0.78,2.16,11.91,0.86,17.5,ink);
    const [total,clear,issues]=p.items.map(([,v])=>parseInt(v,10));
    if(clear+issues!==total) throw new Error("Check parking outcomes");
    for(let i=0; i<total; i++) {
      const x=0.78+(i%14)*0.85, y=3.43+Math.floor(i/14)*0.58;
      rect(s,x,y,0.73,0.45,i<clear?blue:orange);
      if(i>=clear) {
        line(s,x+0.26,y+0.12,x+0.47,y+0.33,ink,1.8);
        line(s,x+0.47,y+0.12,x+0.26,y+0.33,ink,1.8);
      }
    }
    p.items.forEach(([k,v],i)=>{
      const x=0.79+i*4.05;
      type(s,v,x,5.49,1.54,0.76,31,ink,bold);
      label(s,k,x+1.28,5.73,2.74,ink,{charSpacing:0.67});
    });
  } else if (p.items.length===2) {
    label(s,p.eyebrow,0.8,0.66,11.8,blue);
    type(s,p.title,0.74,1.12,12.04,0.82,36,ink,bold);
    type(s,split(p.body),0.8,2.16,11.78,0.88,17.5,ink);
    p.items.forEach(([k,v],i)=>{
      const x=0.79+6.02*i;
      rect(s,x,3.61,5.73,2.62,i?blue:white);
      car(x+0.48,3.94,i?white:orange,0.73);
      label(s,k,x+1.97,4.17,3.56,i?ice:blue);
      type(s,v,x+1.96,4.75,3.63,0.65,22,i?white:ink,bold);
    });
  } else {
    const color = n===7?white:ink;
    label(s,p.eyebrow,0.72,0.83,5.3,n===7?white:blue);
    type(s,split(p.title),0.67,1.7,5.63,1.65,36,color,bold);
    type(s,p.body,0.73,3.77,5.14,1.78,18,color);
    rect(s,6.64,0.63,5.96,5.92,n===7?ice:blue);
    p.items.forEach(([k,v],i)=>{
      const y=0.97+1.73*i, c=n===7?blue:white;
      line(s,6.96,y+1.63,12.26,y+1.63,n===7?blue:sky,1.4);
      dot(s,7.41,y+0.8,0.19,i===0?orange:sky);
      label(s,k,7.94,y+0.16,4.1,c);
      type(s,v,7.91,y+0.54,4.15,0.86,23,c,bold);
    });
  }
  folio(s,d,n,n===0||n===7?white:ink);
}

// A ferry elevation on a waterline. Interior pages alternate workshop records and client reviews.
function ferry(s,d,p,n) {
  const { dark: sea, soft: paper, accent: rust } = d;
  const mist = "9CC8C0", sun = "F7BD62";
  function vessel(x,y,k) {
    const part=(a,b,w,h,c)=>rect(s,x+a*k,y+b*k,w*k,h*k,c);
    const hull=(c,pts,name)=>path(s,c,pts.map(([a,b])=>[x+a*k,y+b*k]),name);
    part(5.85,0.12,0.048,1.15,sea);
    hull(rust,[[5.88,0.12],[6.68,0.26],[5.88,0.45]],"Flag");
    part(2.5,0.55,0.63,0.79,rust);
    part(2.5,0.53,0.63,0.14,sea);
    hull(white,[[4.1,1.21],[4.25,0.67],[6.98,0.67],[7.34,1.21]],"Wheelhouse");
    part(4.04,0.64,3.08,0.08,sea);
    for(let i=0;i<5;i++) part(4.44+i*0.51,0.8,0.39,0.31,sea);
    part(1.2,1.27,6.92,0.82,white);
    part(1.03,1.19,7.25,0.1,rust);
    for(let i=0;i<13;i++) part(1.49+0.49*i,1.48,0.33,0.35,sea);
    hull(sea,[[0,1.98],[7.97,1.98],[9.72,1.65],[9.13,2.53],[0.64,2.53]],"Hull");
    hull(rust,[[0.64,2.53],[9.13,2.53],[8.92,2.74],[0.92,2.74]],"Waterline");
    for(let i=0;i<4;i++) dot(s,x+(0.93+i*0.35)*k,y+2.25*k,0.07*k,paper);
  }
  s.background={color:paper};
  if (!n || n===7) {
    dot(s,10.71,2.39,1.48,sun);
    label(s,p.eyebrow,0.8,0.63,8,sea);
    type(s,p.title,0.71,1.06,9.2,1.14,n?48:64,sea,display);
    type(s,split(p.body),0.81,2.19,7.37,0.96,18,sea);
    rect(s,0,5.89,W,H-5.89,sea);
    vessel(1.09,2.92,1.1);
    if (!n) for(const [x,y,w] of [[0.85,6.31,3.61],[4.82,6.49,4.14],[9.64,6.18,2.77]]) line(s,x,y,x+w,y,mist,1.5);
    else p.items.forEach(([k,v],i)=>{
      label(s,k,0.8+i*4.1,6.04,3.64,mist,{fontSize:10});
      type(s,v,0.79+i*4.1,6.36,3.64,0.38,17,white,bold);
    });
  } else if (n===3 || n===5) {
    label(s,p.eyebrow,0.84,0.79,5.84,rust);
    type(s,split(p.title),0.76,1.43,5.63,1.47,34,sea,display);
    type(s,p.body,0.84,3.17,5.01,1.52,17.5,sea);
    vessel(0.87,5.1,0.49);
    rect(s,6.46,0.68,6.14,5.87,white);
    p.items.forEach(([k,v],i)=>{
      const y=1.01+i*1.81;
      dot(s,7.12,y+0.81,0.17,sea);
      dot(s,7.12,y+0.81,0.095,paper);
      label(s,k,7.64,y+0.63,2.24,sea,{charSpacing:0.5});
      type(s,v,9.43,y+0.23,2.84,1.09,n===3?35:18,sea,{...display,...right});
      if(i<2) line(s,6.81,y+1.67,12.24,y+1.67,mist,1.1);
    });
  } else if (p.items.length===2) {
    label(s,p.eyebrow,0.85,0.69,5.4,rust);
    type(s,split(p.title),0.78,1.25,6.05,1.64,38,sea,display);
    type(s,p.body,0.85,3.11,5.47,1.62,18,sea);
    vessel(0.86,5,0.54);
    line(s,0.74,6.49,6.35,6.49,sea,1.75);
    rect(s,7.04,0.71,5.48,5.8,sea);
    line(s,7.58,3.6,11.98,3.6,mist,1);
    p.items.forEach(([k,v],i)=>{
      const y=1.43+2.63*i;
      label(s,k,7.58,y,4.5,sun);
      type(s,v,7.56,y+0.47,4.66,0.85,28,white,display);
    });
  } else {
    label(s,p.eyebrow,0.71,0.59,6.9,rust);
    line(s,0.71,1.09,12.54,1.09,sea,1.5);
    type(s,p.title,0.65,1.39,12.07,0.86,39,sea,display);
    type(s,split(p.body),0.71,2.48,12.09,0.81,17.5,sea);
    p.items.forEach(([k,v],i)=>{
      const x=0.71+i*4.03;
      rect(s,x,4,3.82,0.64,sea);
      label(s,k,x+0.23,4.14,3.43,paper);
      type(s,v,x+0.17,4.89,3.65,0.88,25,sea,display);
      line(s,x,6.17,x+3.82,6.17,rust,2);
    });
  }
  folio(s,d,n,!n||n===7?white:sea);
}

// The club’s striped supporter scarf, shirt fronts and match programme.
function soccer(s,d,p,n) {
  const { dark: turf, soft: cream, accent: flare }=d;
  const grass="0D7056", lemon="DBF77C";
  function shirt(cx,y,k,c,trim) {
    const drawn=(a,b,w,h,fill)=>rect(s,cx+a*k,y+b*k,w*k,h*k,fill);
    path(s,c,[[-0.34,0],[-0.92,0.2],[-1.28,0.98],[-0.81,1.25],[-0.68,0.88],[-0.68,2.36],
      [0.68,2.36],[0.68,0.88],[0.81,1.25],[1.28,0.98],[0.92,0.2],[0.34,0],[0,0.18]]
      .map(([a,b])=>[cx+a*k,y+b*k]),"Club shirt");
    for(const a of [-0.43,0.25]) drawn(a,0.16,0.18,2.20,trim);
    oval(s,cx,y+0.08*k,0.33*k,0.2*k,trim);
    drawn(-0.6,1.02,1.2,0.42,turf);
    dot(s,cx+0.33*k,y+0.61*k,0.105*k,turf);
  }
  function scarf(y) {
    rect(s,0.66,y,12.02,1.47,flare);
    for (const x of [0.79,1.16,11.97,12.34]) rect(s,x,y,0.2,1.47,cream);
    for(let i=0;i<11;i++) {
      rect(s,0.34,y+0.04+i*0.13,0.32,0.055,i%2?cream:flare);
      rect(s,12.68,y+0.04+i*0.13,0.32,0.055,i%2?cream:flare);
    }
  }
  s.background={color: !n||n===7?turf:cream};
  if (!n) {
    label(s,p.eyebrow,0.62,0.49,12.09,lemon,center);
    for (const [cx,c,t] of [[4.32,cream,flare],[6.67,flare,cream],[9.02,lemon,grass]]) shirt(cx,1.25,0.83,c,t);
    scarf(3.55);
    type(s,p.title,1.36,3.72,10.61,1.06,52,turf,{...bold,...center,italic:true});
    type(s,p.body,0.8,5.52,11.73,0.68,20,cream,center);
  } else if (p.items.length===2) {
    rect(s,0,0,4.51,6.69,turf);
    shirt(2.25,1.27,1.42,n===4?lemon:flare,cream);
    label(s,p.eyebrow,0.37,5.45,3.77,cream,center);
    type(s,split(p.title),5.13,0.88,7.48,1.48,33,turf,{...bold,italic:true});
    type(s,p.body,5.17,2.64,7.16,1.32,18,turf);
    p.items.forEach(([k,v],i)=>{
      const y=4.53+0.93*i;
      line(s,5.13,y-0.15,12.5,y-0.15,turf,1.5);
      label(s,k,5.14,y,3.04,turf,{charSpacing:0.8});
      type(s,v,8.15,y-0.14,4.36,0.63,n===4?30:19,turf,{...right,...bold});
    });
  } else {
    const home=n===7, c=home?cream:turf;
    label(s,p.eyebrow,0.61,0.57,12.1,c,center);
    type(s,p.title,0.48,1.04,12.38,0.86,35,c,{...bold,...center,italic:true});
    type(s,split(p.body),0.73,2.1,11.87,0.91,17.5,c,center);
    if(n===3) {
      rect(s,0.76,3.65,11.83,2.6,turf);
      for (const x of [4.7,8.63]) line(s,x,4.04,x,5.85,cream);
    }
    p.items.forEach(([k,v],i)=>{
      const x=0.8+i*3.94;
      if (n===3) {
        label(s,k,x,4,3.83,lemon,center);
        type(s,v,x,4.53,3.83,1.22,55,cream,{...bold,...center});
      } else if(n===5) {
        line(s,x,4.36,x+3.93,4.36,turf,2);
        dot(s,x+1.91,4.36,0.34,turf);
        dot(s,x+1.91,4.36,0.21,flare);
        label(s,k,x,5.1,3.83,turf,center);
        type(s,v,x,5.56,3.83,0.56,21,turf,{...bold,...center});
      } else {
        shirt(x+1.91,3.57,0.59,[flare,home?lemon:turf,home?cream:grass][i],home?turf:i===1?lemon:white);
        label(s,k,x,5.34,3.83,c,center);
        type(s,v,x,5.79,3.83,0.53,20,c,{...bold,...center});
      }
    });
  }
  folio(s,d,n,!n||n===7?cream:turf);
}

// A pocket of seed packets. Each packet and each leaf can be relabeled or moved.
function library(s,d,p,n) {
  const { dark: plum, soft: pink, accent: pea } = d;
  const paper="FFF8DF", melon="FFA67F", moss="356137";
  function packet(x,y,k,fill,kind) {
    const card=(a,b,w,h,c)=>rect(s,x+a*k,y+b*k,w*k,h*k,c);
    card(0.08,0.09,2.1,2.86,plum);
    card(0,0,2.1,2.86,fill);
    path(s,paper,[[x,y],[x+2.1*k,y],[x+1.78*k,y+0.48*k],[x+0.32*k,y+0.48*k]],"Packet fold");
    line(s,x+0.21*k,y+0.66*k,x+1.89*k,y+0.66*k,plum,0.9,"dash");
    const cx=x+1.05*k, cy=y+1.54*k;
    dot(s,cx,cy+0.16*k,0.74*k,paper);
    if(kind===1) {
      for(let i=0;i<7;i++) {
        const a=i*2*Math.PI/7;
        oval(s,cx+0.34*k*Math.cos(a),cy+k*(0.15+0.34*Math.sin(a)),0.27*k,0.13*k,melon,360*i/7);
      }
      dot(s,cx,cy+0.15*k,0.25*k,plum);
    } else {
      line(s,cx,cy+0.64*k,cx,cy-0.23*k,moss,2.1*k);
      for(const i of [-1,1]) oval(s,cx+i*0.23*k,cy+k*(kind===0?0.04:0.26),0.33*k,0.15*k,moss,-i*42);
      oval(s,cx,cy-0.22*k,0.145*k,0.25*k,kind===0?pea:plum);
    }
    card(0.47,2.59,1.16,0.035,plum);
  }
  s.background={color:pink};
  if(!n) {
    label(s,p.eyebrow,0.72,0.87,6.5,plum);
    type(s,"The seed\nlibrary",0.66,1.56,6.33,2.48,71,plum,display);
    type(s,p.body,0.75,4.74,5.31,1,20,plum);
    packet(6.58,1.52,1.22,pea,0);
    packet(9.54,0.78,1.26,melon,1);
    packet(8.12,2.84,1.21,"EAC0F3",2);
    rect(s,6.22,5.21,6.54,1.22,plum);
    rect(s,8.58,5.55,1.8,0.51,paper);
    rect(s,8.97,5.75,1.02,0.11,plum);
  } else if (n===3 || n===7) {
    label(s,p.eyebrow,0.75,0.73,8.96,plum);
    type(s,p.title,0.71,1.11,11.91,0.85,38,plum,display);
    type(s,split(p.body),0.75,2.13,11.84,0.94,18,plum);
    rect(s,0.75,3.43,11.86,3.07,paper);
    packet(9.54,3.64,0.89,n===7?pea:melon,n===7?1:2);
    p.items.forEach(([k,v],i)=>{
      const y=3.86+i*0.84;
      oval(s,1.31,y+0.16,0.16,0.09,moss,-33);
      label(s,k,1.86,y,2.51,plum);
      line(s,4.15,y+0.18,5.49,y+0.18,moss,1,"dash");
      type(s,v,5.75,y-0.16,2.95,0.61,n===3?24:20,plum,{...display,...right});
    });
  } else if (p.items.length===2) {
    rect(s,0.68,0.57,11.95,5.97,paper);
    packet(1.14,1.54,1.37,n===1?melon:pea,n%3);
    label(s,p.eyebrow,4.87,1.01,7.25,moss);
    type(s,p.title,4.82,1.49,7.43,0.81,31,plum,display);
    type(s,p.body,4.88,2.51,7.06,1.41,17.5,plum);
    p.items.forEach(([k,v],i)=>{
      const y=4.49+0.85*i;
      oval(s,5.07,y+0.17,0.17,0.09,moss,-35);
      label(s,k,5.51,y,2.78,moss,{charSpacing:0.65});
      type(s,v,8.19,y-0.08,3.79,0.47,19,plum,{...bold,...right});
    });
  } else {
    label(s,p.eyebrow,0.63,0.57,12.09,plum,center);
    type(s,p.title,0.46,0.94,12.41,0.94,40,plum,{...display,...center});
    type(s,split(p.body),0.85,2,11.63,0.86,17.5,plum,center);
    rect(s,0.67,4.21,12,2.19,plum);
    p.items.forEach(([k,v],i)=>{
      const x=0.75+3.97*i;
      packet(x+1.36,3.13,0.53,[pea,melon,"EDBBFA"][i],i);
      label(s,k,x,4.96,3.81,pea,center);
      type(s,v,x,5.34,3.81,0.8,23,paper,{...display,...center});
    });
  }
  folio(s,d,n,plum);
}

// A camera, a case and the shared order that links them. The filled strip is 32 of 80.
function sales(s,d,p,n) {
  const { dark: ink, soft: pale, accent: rose }=d;
  const blush="FFA9C2";
  function camera(x,y,k) {
    rect(s,x+0.24*k,y+0.19*k,0.41*k,0.26*k,rose);
    rect(s,x+1.25*k,y,0.95*k,0.47*k,ink);
    shape(s,"roundRect",x,y+0.33*k,3.33*k,2.07*k,ink);
    rect(s,x,y+0.73*k,3.33*k,0.34*k,blush);
    [white,ink,rose,ink].forEach((c,i)=>dot(s,x+1.93*k,y+1.32*k,(0.91-i*0.19)*k,c));
    dot(s,x+2.13*k,y+1.11*k,0.12*k,white);
    dot(s,x+0.41*k,y+1.69*k,0.12*k,white);
  }
  function caseBag(x,y,k) {
    shape(s,"roundRect",x+0.83*k,y,1.36*k,1.06*k,ink);
    rect(s,x+1.08*k,y+0.22*k,0.86*k,0.6*k,white);
    shape(s,"roundRect",x,y+0.49*k,3*k,1.99*k,rose);
    rect(s,x,y+1.19*k,3*k,0.08*k,ink);
    shape(s,"roundRect",x+1.27*k,y+1.02*k,0.46*k,0.59*k,ink);
    rect(s,x+1.37*k,y+1.28*k,0.26*k,0.1*k,white);
  }
  function plus(x,y,r) {
    rect(s,x-r,y-r/4,r*2,r/2,rose);
    rect(s,x-r/4,y-r,r/2,r*2,rose);
  }
  s.background={color:white};
  if (!n) {
    rect(s,0,0,W,1.22,ink);
    label(s,p.eyebrow,0.69,0.43,11.92,white);
    camera(2.17,1.83,0.98);
    plus(6.68,3.11,0.39);
    caseBag(7.96,1.78,0.99);
    type(s,p.title,0.32,4.6,12.69,1.03,53,ink,{...bold,...center});
    type(s,p.body,0.71,5.82,11.91,0.55,20,ink,center);
  } else {
    label(s,p.eyebrow,0.72,0.57,10,ink);
    plus(12.38,0.76,0.19);
    line(s,0.72,1.13,12.62,1.13,ink,2);
    type(s,p.title,0.67,1.43,12.1,0.76,35,ink,bold);
    type(s,split(p.body),0.72,2.37,11.94,0.84,17.5,ink);
    if (n===3) {
      const [part,base,rate]=p.items.map(([,v])=>parseInt(v,10));
      if (part*100 !== base*rate) throw new Error("Check illustrative order counts");
      rect(s,0.73,3.89,11.87,0.48,pale);
      rect(s,0.73,3.89,11.87*part/base,0.48,rose);
      p.items.forEach(([k,v],i)=>{
        const x=0.73+4.23*i;
        label(s,k,x,4.83,3.35,ink);
        type(s,v,x-0.03,5.23,3.41,1.04,47,i===2?rose:ink,bold);
      });
    } else if (p.items.length===2) {
      p.items.forEach(([k,v],i)=>{
        const x=0.72+6*i;
        rect(s,x,3.77,5.84,2.39,i?ink:pale);
        dot(s,x+1.23,4.95,0.96,white);
        if((n===1 && i===1) || (n===2 && i===0) || n===6) {
          camera(x+0.47,4.52,0.27);
          caseBag(x+1.32,4.61,0.23);
        } else if(i) camera(x+0.49,4.41,0.44);
        else caseBag(x+0.61,4.39,0.42);
        label(s,k,x+2.47,4.35,3.27,i?pale:ink,{charSpacing:0.59});
        type(s,v,x+2.46,4.84,3.28,0.72,19,i?white:ink,bold);
      });
    } else if(n===5) {
      p.items.forEach(([k,v],i)=>{
        const x=0.72+i*4.05;
        if (i) plus(x-0.22,4.9,0.16);
        label(s,k,x,4.03,3.64,ink,center);
        type(s,v,x,4.68,3.64,0.66,21,ink,{...bold,...center});
        rect(s,x+0.28,5.9,3.08,0.09,rose);
      });
    } else {
      p.items.forEach(([k,v],i)=>{
        const y=3.72+i*0.91;
        rect(s,0.72,y,11.89,0.84,i===1?pale:ink);
        label(s,k,1.06,y+0.24,4,i===1?ink:white);
        type(s,v,5.86,y+0.12,6.38,0.57,20,i===1?ink:white,{...right,...bold});
      });
    }
  }
  folio(s,d,n,ink);
}

// Reflect every wing point around the fold. The spots stay independent for classroom use.
function symmetry(s,d,p,n) {
  const { dark: ink, accent: yellow, soft: sky }=d;
  const blue="1561CE", coral="FE7655";
  const wing = (cx,cy,k) => {
    for (const side of [-1,1]) {
      const x = a => cx+side*a*k, y = b => cy+b*k;
      const piece = (color,pts,name) => path(s,color,pts.map(row => row.map((v,i)=>i%2?y(v):x(v))),name);
      piece(coral,[[0,0],[1.52,-0.49,2.47,0.5,1.91,1.51],[1.33,2.4,0.29,1.7,0,0.37]],"Lower wing");
      piece(yellow,[[0,0.25],[0.22,-1.05,1.89,-2.31,2.35,-1.6],[2.96,-0.53,2.14,0.54,0,0.25]],"Upper wing");
      line(s,x(0),y(-0.75),x(0.47),y(-1.86),ink,2.7);
      dot(s,x(0.47),y(-1.86),0.095*k,ink);
      if(n===5 || (n===7 && side===1)) continue;
      const mismatch = side===1 && (n===1 || n===4);
      dot(s,x(n===6 && side===1 ? 1.05 : 1.79),y(mismatch?-0.43:-0.99),0.28*k,blue);
      dot(s,x(0.86),y(-0.22),0.17*k,ink);
      dot(s,x(1.17),y(0.96),0.28*k,white);
    }
    if(n===2 || n===4) {
      const y=cy-0.99*k;
      line(s,cx-1.5*k,y,cx+1.5*k,y,ink,1.4,"dash");
      if(n===4) {
        shape(s,"ellipse",cx+1.57*k,y-0.22*k,0.44*k,0.44*k,yellow,
          {line:{color:blue,width:2,dashType:"dash"},objectName:"Mirror target"});
      }
    }
    oval(s,cx,cy+0.12*k,0.19*k,1.19*k,ink);
    dot(s,cx,cy-0.94*k,0.28*k,ink);
    line(s,cx,cy-2.33*k,cx,cy+2.28*k,blue,1.8,"dash");
    line(s,cx,cy-1.18*k,cx,cy+1.25*k,white,1.8,"dash");
  };
  s.background={color:sky};
  if(!n) {
    dot(s,9.53,3.56,3.15,white);
    wing(9.53,3.67,1.14);
    label(s,p.eyebrow,0.71,1.01,5.58,ink);
    type(s,split(p.title),0.62,1.68,5.92,2.21,57,ink,bold);
    type(s,p.body,0.73,4.45,5.23,1.31,21,ink);
  } else {
    const flip=[2,4,6].includes(n);
    const a=flip?7.55:0.73, cx=flip?3.72:9.63;
    dot(s,cx,3.55,3.17,white);
    wing(cx,3.58,1.15);
    label(s,p.eyebrow,a,0.77,5.38,blue);
    type(s,p.title.length>17?split(p.title):p.title,a-0.03,1.31,5.34,1.4,31,ink,bold);
    type(s,p.body,a,2.92,5.01,1.58,17.5,ink);
    p.items.forEach(([k,v],i)=>{
      const y=4.89+i*(p.items.length===3?0.56:0.78);
      dot(s,a+0.17,y+0.17,0.13,[blue,coral,ink][i]);
      label(s,k,a+0.53,y,1.82,ink,{charSpacing:0.45,fontSize:10.5});
      type(s,v,a+2.27,y-0.07,3.02,0.47,n===3?21:16,ink,bold);
    });
  }
  folio(s,d,n,ink);
}

// A field collection with irregular specimen outlines and paired observation records.
function geology(s,d,p,n) {
  const { dark: ink, soft: sand, accent: sienna }=d;
  const shale="45635D", chalk="FFFAF0", ochre="D39651";
  function stone(cx,cy,k,c,angular=false) {
    const contour=angular
      ? [[-1,-0.22],[-0.48,-0.72],[0.47,-0.62],[0.97,-0.13],[0.71,0.55],[-0.49,0.72],[-0.97,0.35]]
      : [[-0.98,0.09],[-1.1,-0.51,-0.28,-0.94,0.34,-0.61],[1.32,-0.16,1.02,0.68,0.25,0.7],
        [-0.29,0.76,-0.95,0.61,-0.98,0.09]];
    path(s,c,contour.map(row=>row.map((v,i)=>(i%2?cy:cx)+k*v)),angular?"Faceted specimen":"Rounded specimen");
    for (const [x,y,r] of [[-0.31,0.27,0.04],[0.31,-0.27,0.08],[0.47,-0.12,0.034],[-0.14,0.16,0.023]]) {
      oval(s,cx+x*k,cy+y*k,r*k,0.55*r*k,sand,-20);
    }
  }
  s.background={color:sand};
  if(!n) {
    line(s,0.76,0.62,12.58,0.62,ink,1.2);
    label(s,p.eyebrow,0.79,0.87,5.77,sienna);
    type(s,"Pebbles at\nthe tide line",0.69,1.93,6.53,2.18,58,ink,book);
    type(s,p.body,0.79,4.66,5.68,1.07,19,ink);
    stone(8.34,2.13,1.38,shale);
    stone(11.48,1.82,0.84,sienna,true);
    stone(11.07,4.42,1.65,ink);
    stone(7.94,4.81,0.96,ochre,true);
    stone(9.03,5.82,0.48,sienna);
    line(s,0.76,6.52,12.58,6.52,ink);
  } else if(n===3) {
    label(s,p.eyebrow,0.76,0.67,6.58,sienna);
    type(s,p.title,0.72,1.12,11.87,0.8,40,ink,book);
    type(s,split(p.body),0.76,2.07,11.85,0.76,17.5,ink);
    p.items.forEach(([k,v],i)=>{
      const y=3.58+1.32*i;
      const [count,base]=v.match(/\d+/g).map(Number);
      label(s,k,0.79,y+0.34,1.35,sienna);
      for (let j=0;j<base;j++) {
        const x=2.38+j*0.43;
        dot(s,x,y+0.5,0.153,shale);
        if(j>=count) dot(s,x,y+0.5,0.119,sand);
      }
      type(s,v,10.2,y+0.11,2.35,0.72,25,ink,{...display,...right});
      line(s,0.77,y+1.07,12.55,y+1.07,ink);
    });
  } else if (n===5) {
    rect(s,0.67,0.61,5.05,5.85,chalk);
    stone(3.17,3.52,2.04,shale,true);
    shape(s,"ellipse",3.61,1.73,1.04,1.04,chalk,{fill:{color:chalk,transparency:100},line:{color:sienna,width:2.7}});
    label(s,p.eyebrow,6.32,0.94,6.11,sienna);
    type(s,split(p.title),6.29,1.32,6.31,1.34,34,ink,book);
    type(s,p.body,6.33,2.91,5.9,1.12,17.5,ink);
    p.items.forEach(([k,v],i)=>{
      const y=4.49+i*0.67;
      label(s,k,6.34,y,2.07,sienna);
      type(s,v,8.5,y-0.1,3.83,0.5,18,ink,{...bold,...right});
    });
  } else if (p.items.length===3) {
    label(s,p.eyebrow,0.72,0.59,7.19,sienna);
    type(s,p.title,0.68,1.05,12.04,0.86,38,ink,book);
    type(s,split(p.body),0.74,2.14,11.79,0.91,17.5,ink);
    p.items.forEach(([k,v],i)=>{
      const x=0.74+i*4;
      rect(s,x,3.45,3.79,3.01,chalk);
      stone(x+1.9,4.39,0.91,[sienna,shale,ochre][i],n===2?i===0:i===1);
      if(n===2&&i===2)rect(s,x+1.92,3.67,1.08,1.42,sand);
      label(s,k,x,5.28,3.79,sienna,center);
      type(s,v,x,5.67,3.79,0.55,21,ink,{...display,...center});
    });
  } else {
    const dark=n===7;
    rect(s,0.6,0.59,5.93,5.96,dark?shale:chalk);
    p.items.forEach(([k,v],i)=>{
      const y=1.31+i*2.67;
      stone(1.72,y+0.83,0.71,i?ochre:dark?chalk:sienna,i===1);
      label(s,k,2.81,y+0.13,3.36,dark?chalk:sienna);
      type(s,v,2.77,y+0.56,3.63,0.8,21,dark?white:ink,display);
    });
    line(s,1.02,3.59,6.1,3.59,dark?sand:shale);
    label(s,p.eyebrow,7.11,1.06,5.56,sienna);
    type(s,split(p.title),7.05,1.71,5.67,1.69,36,ink,book);
    type(s,p.body,7.11,3.87,5.37,1.76,18,ink);
    line(s,7.12,6.24,12.57,6.24,ink);
  }
  folio(s,d,n,ink);
}

// A dated notebook uses the same blank cell for an unknown day on every page.
function diary(s,d,p,n) {
  const { dark: ink, accent: teal, soft: mint }=d;
  const gold="F2BE60", fog="BCDCD9";
  function calendar(x,y,k) {
    const square=(a,b,w,h,c)=>rect(s,x+a*k,y+b*k,w*k,h*k,c);
    square(0.12,0.13,4.6,4.49,fog);
    square(0,0,4.6,4.49,white);
    square(0,0,4.6,0.91,teal);
    for(const i of [0.78,3.82]) {
      dot(s,x+i*k,y+0.49*k,0.2*k,ink);
      shape(s,"roundRect",x+(i-0.095)*k,y-0.33*k,0.19*k,0.88*k,gold);
    }
    for(let i=0;i<12;i++) {
      const a=0.33+(i%4), b=1.32+Math.floor(i/4)*1.02;
      square(a,b,0.83,0.82,i===6?gold:mint);
      if([1,4,8,10].includes(i))dot(s,x+(a+0.41)*k,y+(b+0.41)*k,0.139*k,teal);
      if(i===6)type(s,"?",x+a*k,y+b*k,0.83*k,0.82*k,29*k,ink,{...bold,...center});
    }
  }
  s.background={color:mint};
  if (!n) {
    calendar(0.83,1.32,1.12);
    label(s,p.eyebrow,6.85,1.22,5.6,teal);
    type(s,"Ankle pain\ndiary",6.79,1.91,5.95,1.96,53,ink,bold);
    type(s,p.body,6.85,4.23,5.47,1.35,19,ink);
    rect(s,6.85,6.01,1.13,0.095,teal);
  } else if (n===7) {
    rect(s,0.73,0.64,11.87,5.91,white);
    label(s,p.eyebrow,1.11,1.12,10.99,teal,center);
    type(s,p.title,1.11,1.6,10.99,0.91,35,ink,{...bold,...center});
    type(s,split(p.body),1.13,2.81,11.01,0.87,17.5,ink,center);
    p.items.forEach(([k,v],i)=>{
      const x=1.23+i*5.53;
      rect(s,x,4.15,5.27,1.9,i?gold:ink);
      label(s,k,x,4.51,5.27,i?ink:mint,center);
      type(s,v,x,4.99,5.27,0.6,21,i?ink:white,{...bold,...center});
    });
  } else if (p.items.length===3) {
    rect(s,0,0,W,2.21,ink);
    label(s,p.eyebrow,0.73,0.49,10.84,gold);
    type(s,p.title,0.7,1,12.05,0.84,35,white,bold);
    type(s,split(p.body),0.74,2.57,11.9,0.86,17.5,ink);
    if(n===3) {
      const [total,dated,missing]=p.items.map(([,v])=>parseInt(v,10));
      if(dated+missing!==total) throw new Error("Check diary entry counts");
      for(let i=0; i<total; i++) {
        const x=2.76+i*1.15;
        rect(s,x,3.68,0.92,0.76,white);
        rect(s,x,3.68,0.92,0.14,i<dated?teal:gold);
        if(i<dated) dot(s,x+0.46,4.13,0.093,teal);
        else type(s,"?",x,3.86,0.92,0.47,17,ink,{...bold,...center});
      }
    }
    for (let i=0; i<3; i++) {
      const [k,v]=p.items[i], x=0.74+i*4;
      if(n===3) {
        label(s,k,x,4.86,3.71,teal,center);
        type(s,v,x,5.27,3.71,0.97,40,ink,{...bold,...center});
        continue;
      }
      rect(s,x,4.15,3.78,2.18,white);
      rect(s,x,4.15,3.78,0.16,i===2?gold:teal);
      label(s,k,x+0.27,4.6,3.37,teal);
      type(s,v,x+0.25,5,3.37,0.96,21,ink,bold);
    }
  } else {
    calendar(0.81,1.82,0.85);
    rect(s,5.48,0.71,7.1,5.8,white);
    label(s,p.eyebrow,5.97,1.11,6.1,teal);
    type(s,split(p.title),5.94,1.61,6.26,1.15,28,ink,bold);
    type(s,p.body,5.97,2.9,6.02,1.39,16.5,ink);
    p.items.forEach(([k,v],i)=>{
      const y=4.65+i*0.77;
      line(s,5.98,y-0.14,12.07,y-0.14,fog,1);
      label(s,k,5.98,y,2.04,teal,{fontSize:10.3,charSpacing:0.42});
      type(s,v,8.04,y-0.08,4.04,0.48,17,ink,{...bold,...right});
    });
  }
  folio(s,d,n,ink);
}

// Editable in/out points. On the worked example the cursor spans exactly the indicated offset.
function captions(s,d,p,n) {
  const { dark: bg, accent: ice }=d;
  const amber="FF9563", muted="B1BFD4", panel="253347", code={fontFace:mono};
  function tracks(x,y,w,k,shift,onset=0.35) {
    for(let i=0; i<=24; i++) {
      const a=x+i*w/24;
      line(s,a,y,a,y+k*(i%4?0.09:0.22),muted,i%4?0.7:1.6);
    }
    for(let i=0;i<2;i++) {
      const z=y+(0.4+i*0.64)*k;
      const start=x+w*(onset+(i?shift:0));
      rect(s,x,z,w,0.51*k,panel);
      rect(s,x,z,w*(n===1 && i ? 0.41 : 0.28),0.51*k,i?amber:ice);
      rect(s,start,z,x+w*0.81-start,0.51*k,i?amber:ice);
      rect(s,x+w*0.86,z,w*0.14,0.51*k,i?amber:ice);
      if(n===6 && !i) rect(s,x+w*0.27,z+0.21*k,w*0.32,0.24*k,white);
    }
    const cursor=x+w*onset;
    line(s,cursor,y-0.08*k,cursor,y+1.76*k,white,1.7);
    path(s,white,[[cursor-0.12*k,y-0.17*k],[cursor+0.12*k,y-0.17*k],[cursor,y+0.05*k]],"Playhead");
  }
  s.background={color:bg};
  if (!n) {
    label(s,p.eyebrow,0.77,0.78,10.8,ice,code);
    type(s,p.title,0.69,1.36,11.96,1.24,65,white,bold);
    type(s,p.body,0.77,2.87,10.95,0.66,21,muted);
    tracks(0.78,4.22,11.79,1.23,0.17);
  } else if (p.items.length===2) {
    label(s,p.eyebrow,0.79,0.85,5.84,ice,code);
    type(s,split(p.title),0.73,1.57,5.67,1.47,31,white,bold);
    type(s,p.body,0.78,3.47,5.3,2.13,18,muted);
    tracks(6.82,1.56,5.75,1.05,n===4?0:0.13);
    p.items.forEach(([k,v],i)=>{
      const y=4.1+i*0.94;
      rect(s,6.82,y,0.12,0.55,i?amber:ice);
      label(s,k,7.24,y+0.09,1.72,i?amber:ice,{...code,charSpacing:0.35});
      type(s,v,8.89,y-0.05,3.65,0.57,18,white,{...bold,...right});
    });
  } else {
    label(s,p.eyebrow,0.75,0.59,9.5,ice,code);
    type(s,p.title,0.69,1.04,12.03,0.79,34,white,bold);
    type(s,split(p.body),0.75,2,11.95,0.87,17,muted);
    if(n===3) {
      const [speech,caption,offset]=p.items.map(([,v])=>Number(v.match(/\d+\.\d/)[0].replace(".","")));
      if(caption-speech!==offset) throw new Error("Check illustrative timing");
      // The full ruler covers twelve seconds, expressed here in tenths.
      tracks(0.75,3.49,11.84,0.71,offset/120,speech/120);
    } else {
      for(let i=0;i<3;i++) {
        const x=0.76+i*4.01;
        const c=[ice,amber,white][i];
        rect(s,x,3.64,3.63,0.67,panel);
        const active=[1.14,2.28,3.46][i];
        rect(s,x+0.09,3.74,active,0.47,c);
        for(let j=0;j<12;j++) {
          const a=x+0.11+j*0.31;
          line(s,a,4.38,a,j%3?4.46:4.6,muted,0.8);
        }
      }
    }
    p.items.forEach(([k,v],i)=>{
      const x=0.76+i*4.01;
      label(s,k,x,5.05,3.76,[ice,amber,muted][i],code);
      type(s,v,x-0.03,5.47,3.82,0.77,n===3?29:21,white,{...bold,...(n===3?code:{})});
    });
  }
  folio(s,d,n,white);
}

// A jewelry collection in separate gold rims, colored enamel fields and inset petals.
function enamel(s,d,p,n) {
  const { dark: wine, soft: lilac, accent: gold }=d;
  const ivory="FFFAE8", lagoon="006863", rose="B75974", pale="69D3B8";
  function jewel(x,y,r,c,kind) {
    if(kind==="pendant") {
      for(const sign of [-1,1]) line(s,x,y-r*1.21,x+sign*r*0.67,y-r*1.82,gold,1.7);
      dot(s,x,y-r*1.1,r*0.19,gold);
      dot(s,x,y-r*1.1,r*0.11,wine);
    } else if(kind==="drop") {
      dot(s,x,y-r*1.35,r*0.28,gold);
      dot(s,x,y-r*1.35,r*0.19,ivory);
      line(s,x,y-r,x,y-r*1.27,gold,2.6);
    }
    const stretch=kind==="brooch"?1.46:1;
    oval(s,x,y,r*stretch,r,gold);
    oval(s,x,y,r*stretch*0.93,r*0.93,c);
    for(let i=0;i<8;i++) {
      const angle=i*45, theta=angle*Math.PI/180;
      const a=x+0.46*r*Math.cos(theta)*stretch, b=y+0.46*r*Math.sin(theta);
      oval(s,a,b,0.31*r,0.13*r,gold,angle);
      oval(s,a,b,0.255*r,0.082*r,i%2?pale:ivory,angle);
    }
    dot(s,x,y,r*0.25,gold);
    dot(s,x,y,r*0.205,wine);
  }
  function piece(x,y,r,i) {
    if(i===1) for(const m of [-1,1]) jewel(x+m*r*0.61,y,r*0.5,lagoon,"drop");
    else jewel(x,y,r,lagoon,i===0?"pendant":"brooch");
  }
  const dark=[0,3,5,7].includes(n);
  const color=dark?ivory:wine;
  s.background={color:dark?wine:lilac};
  if(!n) {
    piece(9.84,4.07,2.12,0);
    label(s,p.eyebrow,0.83,1.16,6.07,gold);
    type(s,"Petal &\npool",0.72,1.83,6.41,2.55,78,ivory,{...book,italic:true});
    type(s,p.body,0.84,4.92,5.42,1.04,20,lilac);
  } else if(p.items.length===3 && n!==2) {
    label(s,p.eyebrow,0.8,0.48,11.73,dark?gold:wine,center);
    type(s,p.title,0.54,0.88,12.25,0.93,41,color,{...book,italic:true,...center});
    type(s,split(p.body),0.78,1.97,11.78,0.82,17.5,color,center);
    p.items.forEach(([k,v],i)=>{
      const cx=2.56+4.1*i;
      if(n===4) jewel(cx,4.14,0.91,[rose,lagoon,wine][i],"stud");
      else piece(cx,4.45,0.83,i);
      label(s,k,cx-1.85,5.56,3.7,dark?gold:wine,center);
      type(s,v,cx-1.85,5.99,3.7,0.48,19,color,{...book,...center});
    });
  } else {
    rect(s,0.65,0.62,5.39,5.95,dark?"4F2D53":wine);
    if(n===7) {
      jewel(3.34,2.51,0.92,rose,"brooch");
      piece(3.34,4.72,1.29,1);
    } else piece(3.34,n===2?4.13:3.78,n===2?1.75:1.56,n===2?0:n===6?2:1);
    label(s,p.eyebrow,6.72,0.95,5.83,dark?gold:wine);
    type(s,p.title,6.67,1.39,6.31,0.84,34,color,{...book,italic:true});
    type(s,p.body,6.73,2.53,5.65,1.49,17.5,color);
    p.items.forEach(([k,v],i)=>{
      const y=4.46+i*0.67;
      line(s,6.74,y-0.11,12.47,y-0.11,dark?gold:"C1A9C4",1.05);
      label(s,k,6.75,y,2.58,dark?gold:wine,{charSpacing:0.83});
      type(s,v,9.17,y-0.05,3.31,0.43,18,color,{...right,...display});
    });
  }
  folio(s,d,n,color);
}

// The indicator is a native switch. Its thumb follows the current rollout stage.
function preferences(s,d,p,n) {
  const { dark: ink, accent: violet, soft: peach }=d;
  const lilac="E8DCFF", orange="FF8858", muted="655C74";
  function toggle(x,y,w,on) {
    const r=w*0.27, c=on?violet:muted;
    rect(s,x+r,y,w-2*r,2*r,c);
    for(const a of [x+r,x+w-r]) dot(s,a,y+r,r,c);
    dot(s,on?x+w-r:x+r,y+r,r*0.79,white);
  }
  function bell(cx,cy,k) {
    dot(s,cx,cy-1.31*k,0.32*k,ink);
    dot(s,cx,cy+1.08*k,0.44*k,ink);
    path(s,orange,[[0,-1.32],[1.66,-1.32,0.82,0.4,1.58,0.82],[1.58,1.05],[-1.58,1.05],[-1.58,0.82],
      [-0.82,0.4,-1.66,-1.32,0,-1.32]].map(a=>a.map((v,i)=>(i%2?cy:cx)+v*k)),"Notification bell");
    rect(s,cx-1.58*k,cy+0.95*k,3.16*k,0.17*k,ink);
  }
  s.background={color:peach};
  if(!n) {
    dot(s,9.98,3.5,2.79,white);
    bell(9.98,3.02,1.06);
    toggle(8.59,4.49,2.79,true);
    label(s,p.eyebrow,0.71,1.27,6.35,violet);
    type(s,split(p.title),0.64,1.94,6.69,1.96,52,ink,bold);
    type(s,p.body,0.73,4.36,5.84,1.32,20,ink);
  } else if (n===5) {
    label(s,p.eyebrow,0.76,0.69,9.42,violet);
    type(s,p.title,0.7,1.15,11.82,0.8,34,ink,bold);
    type(s,split(p.body),0.76,2.15,11.83,0.89,18,ink);
    p.items.forEach(([k,v],i)=>{
      const x=0.75+i*3.98;
      if(i<2) line(s,x+2.1,4.23,x+3.7,4.23,muted,1.5,"dash");
      toggle(x,3.72,1.81,i===0);
      label(s,k,x,5.13,3.74,violet);
      type(s,v,x-0.02,5.54,3.8,0.57,21,ink,bold);
    });
  } else if (p.items.length===2) {
    label(s,p.eyebrow,0.73,0.93,5.84,violet);
    type(s,split(p.title),0.67,1.64,5.84,1.42,32,ink,bold);
    type(s,p.body,0.73,3.63,5.23,1.78,18,ink);
    rect(s,6.62,0.71,6.03,5.9,white);
    p.items.forEach(([k,v],i)=>{
      const y=1.75+2.36*i;
      label(s,k,7.15,y,3.66,violet);
      type(s,v,7.12,y+0.42,3.56,0.75,20,ink,bold);
      toggle(10.96,y+0.29,1.23,i===0 || n===4);
      if(i<p.items.length-1) line(s,7.15,y+1.44,12.12,y+1.44,lilac,1.5);
    });
  } else {
    label(s,p.eyebrow,0.72,0.59,10.9,violet);
    type(s,p.title,0.68,1.13,12.05,0.77,34,ink,bold);
    type(s,split(p.body),0.72,2.07,11.95,0.83,17.5,ink);
    p.items.forEach(([k,v],i)=>{
      const x=0.71+i*4;
      rect(s,x,3.48,3.85,2.88,i===0?ink:white);
      if(n===3) dot(s,x+0.5,4.12,0.17,[lilac,violet,orange][i]);
      else toggle(x+0.34,3.86,1.03,i<2 || n===2);
      label(s,k,x+0.34,4.76,3.35,i===0?lilac:violet);
      type(s,v,x+0.32,5.12,3.42,0.85,n===3?37:20,i===0?white:ink,bold);
    });
  }
  folio(s,d,n,ink);
}

const render = {
  "business-plan": bouldering, "pitch-deck": parking, "company-profile": ferry, marketing: soccer,
  "project-proposal": library, "sales-report": sales, education: symmetry, "thesis-defense": geology,
  medical: diary, "artificial-intelligence": captions, portfolio: enamel, "product-roadmap": preferences,
};
const requested = new Set(process.argv.slice(2));
const selection = decks.filter(d => !requested.size || requested.has(d.slug));
if (requested.size && requested.size !== selection.length) throw new Error("Unknown template slug");
await mkdir(files, { recursive: true });
for (const deck of selection) {
  if (deck.slides.length !== 8 || deck.slides.slice(1).some(p=>![2,3].includes(p.items?.length))) {
    throw new Error(`Invalid page sequence for ${deck.slug}`);
  }
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = deck.description;
  pptx.theme = { headFontFace: deck.fonts.includes(serif) ? serif : sans, bodyFontFace: sans, lang: "en-US" };
  deck.slides.forEach((p,n)=>render[deck.categorySlug](pptx.addSlide(),deck,p,n));
  await pptx.writeFile({ fileName: fileURLToPath(new URL(deck.slug + ".pptx",files)), compression: true });
}
