import {
  generateTemplateBatch, serif, mono, white, bold, serifBold, code, center, right, italic,
} from "./template-canvas.mjs";

async function build() {
  await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-24.json", import.meta.url), {
    "business-plan": studio,
    "pitch-deck": walker,
    "company-profile": chocolate,
    marketing: mittens,
    "project-proposal": cinema,
    "sales-report": planters,
    education: garden,
    "thesis-defense": river,
    medical: dressing,
    "artificial-intelligence": robot,
    portfolio: pelican,
    "product-roadmap": picker,
  });
}

const centered = { ...bold, ...center };
const headline = { ...serifBold, ...center };
const page = (s, color) => s.box(0, 0, 960, 540, color);
function pairs(s, x, y, width, color, style = {}) {
  const step = width / s.page.items.length;
  s.page.items.forEach((_, i) => s.pair(i, x + step * i, y, step, color, style));
}

// Reflection keeps both halves of a drawing editable, without rotating the text.
function mirror(d, width) {
  const path = nodes => nodes.map(row => row.map((v,i) => i % 2 ? v : width-v));
  return {
    box: (x,y,w,...rest) => d.box(width-x-w,y,w,...rest),
    oval: (x,y,...rest) => d.oval(width-x,y,...rest),
    dot: (x,y,...rest) => d.dot(width-x,y,...rest),
    line: (x,y,u,v,...rest) => d.line(width-x,y,width-u,v,...rest),
    path: (fill,points,...rest) => d.path(fill,path(points),...rest),
    curve: (points,...rest) => d.curve(path(points),...rest),
  };
}

// Rehearsal studio. The same pair of satin shoes becomes a movable hour.
function pointe(d) {
  const satin="FF9394", light="FFD0BD", fold="D34B5B";
  d.path(satin,[[17,2],[53,-4,77,22,77,57],[79,97,69,119,77,167],[86,215,116,249,95,282],
    [85,296,49,296,36,279],[24,261,1,171,0,126],[-1,83,-5,22,17,2]],fold,2);
  d.path(light,[[18,10],[5,24,5,92,14,130],[19,164,46,207,61,211],[33,143,62,80,52,39],[46,14,27,4,18,10]]);
  d.path("63233A",[[28,19],[48,11,66,32,66,64],[69,112,45,140,63,203],
    [37,181,19,135,16,92],[13,55,15,25,28,19]]);
  d.path(fold,[[10,116],[64,76],[62,99],[13,139]]);
  d.path(light,[[8,76],[68,120],[67,140],[9,94]]);
  d.curve([[17,174],[38,225,60,221,68,213],[74,230,91,249,90,259]],light,4);
  d.path(fold,[[34,271],[54,278,87,274,100,266],[100,296,47,305,34,271]]);
  d.line(44,267,38,245,light,3);
  d.curve([[53,209],[14,187,30,244,53,209],[79,187,94,226,53,209]],"FFF2E9",3);
  d.line(53,209,38,226,light,2);
  d.line(53,209,71,236,light,2);
}
function slippers(s,x,y,k) {
  s.art("Left pointe shoe",x,y,k,pointe);
  s.art("Right pointe shoe",x+110*k,y+20*k,k,d=>pointe(mirror(d,110)));
}
function studio(s) {
  const {n,ink,a,paper}=s;
  page(s,ink);
  if (!n || n===7) {
    s.art("Tied ribbons",515,0,1,d=>{
      d.curve([[48,0],[24,111,273,0,249,162]],"CA485E",18);
      d.curve([[271,0],[278,108,43,37,72,154]],a,16);
      d.curve([[75,0],[176,152,335,22,254,165]],"FFD0BD",4);
    });
    slippers(s,550,132,1.12);
    s.tag(48,70,460,a);
    s.title(47,102,492,184,n?53:74,paper,serifBold,2);
    s.body(50,289,445,105,21,paper);
    if(n) pairs(s,50,411,472,paper,{caption:a,size:20});
  } else {
    const booking=[1,5,6].includes(n);
    s.tag(44,27,540,a);
    s.title(42,54,880,65,45,paper,serifBold);
    s.body(45,127,n===5?741:852,63,19,paper);
    if (booking) {
      const days=["Mon","Tue","Wed","Thu","Fri"];
      days.forEach((day,i)=>{
        const x=45+175*i;
        s.label(day,x,208,166,a,center);
        for(let j=0;j<2;j++) {
          const y=239+j*66;
          const taken=n===1 ? i===2 && j===0 : !(i===4 && j===1) && !(n===6 && i===1);
          s.box(x,y,166,59,taken?"FDE3DA":"4C2A3B");
          if (taken) slippers(s,x+64,y+4,.16);
          else if(n===6 && i===1) s.text("Closed",x,y,166,59,14,paper,centered);
          else s.line(x+73,y+30,x+93,y+30,"B67887",1.5);
        }
      });
      s.line(45,393,910,393,"925166");
      pairs(s,45,410,870,paper,{size:24,caption:a});
    } else {
      s.page.items.forEach((pair,i)=>{
        const x=45+i*290;
        s.line(x,376,x+262,376,a,2);
        s.label(pair[0],x,244,263,a);
        s.text(pair[1],x,275,271,82,n===4?34:50,paper,serifBold);
        if(i!==2) s.text(n===4?"›":i===0?(n===2?"−":"÷"):"=",x+232,277,47,72,33,a,headline);
      });
      s.art("Sprung floor",0,410,1,d=>{
        d.box(0,0,960,67,"61303F");
        for(let i=0;i<12;i++) d.line(i*80,67,240+i*40,0,"995661",1.3);
        d.line(0,26,960,26,"995661");
        d.line(0,0,960,0,a,2);
      });
    }
  }
  s.footer(paper);
}

// A key hangs from a dog's mouth on the pitch cover. In the pilot ledger,
// each key is one return and a hollow ring is still waiting for a reply.
function key(d,x,y,r,ink,fill) {
  d.path(fill,[[x-r*.29,y+r*.75],[x+r*.29,y+r*.75],[x+r*.29,y+2*r],
    [x+r*.86,y+2*r],[x+r*.86,y+2.45*r],[x+r*.29,y+2.45*r],
    [x+r*.29,y+2.77*r],[x+r*.75,y+2.77*r],[x+r*.75,y+3.3*r],[x-r*.29,y+3.3*r]],ink,r*.13);
  d.dot(x,y,r,fill,ink,r*.14);
  d.dot(x,y,r*.38,ink);
}
function hound(d) {
  const ink="122832", red="DB602E", fur="AE411C", gold="FFD433";
  d.curve([[88,106],[69,78,19,101,4,29]],ink,17);
  d.curve([[88,106],[69,78,19,101,4,29]],fur,9);
  d.path(fur,[[98,136],[91,175],[73,210],[119,210],[128,201,115,191,103,190],
    [141,150],[328,164],[342,210],[384,210],[387,192,371,190,362,190],[365,132]],ink,5);
  d.path(red,[[72,137],[68,96,95,83,163,91],[222,99,289,99,345,74],
    [372,18,403,2,448,12],[479,20,475,48,490,51],[555,54],
    [549,103,509,106,462,101],[441,113,438,138,410,151],
    [406,191],[431,191,434,201,430,213],[386,213],[371,168],
    [283,173,237,159,158,169],[155,193],[184,191,180,215,174,215],[125,215],
    [111,177,72,177,72,137]],ink,5);
  d.line(339,74,423,141,ink,22);
  d.line(339,74,423,141,"2478A2",13);
  d.dot(385,126,12,gold,ink,4);
  d.path("6C2D29",[[407,19],[347,17,319,124,350,135],[381,145,417,44,407,19]],ink,5);
  d.curve([[360,108],[376,83,382,60,381,44]],red,4);
  d.oval(448,49,9,12,ink);
  d.dot(450,46,3,white);
  d.oval(544,58,15,12,ink);
  d.curve([[461,76],[471,91,499,87,525,81]],ink,4);
  d.curve([[507,82],[488,92,502,113,507,119],[530,110,529,90,521,83]],ink,4);
  key(d,509,138,23,ink,gold);
  d.line(507,114,507,134,ink,4);
  d.line(135,204,136,212,ink,3);
  d.line(399,204,399,211,ink,3);
}
function walker(s) {
  const {n,ink,a,paper}=s;
  page(s,paper);
  if(!n || n===7) {
    s.tag(45,24,870,ink,center);
    s.title(35,44,890,94,n?55:73,ink,centered);
    s.body(105,137,750,55,20,ink,center);
    if(n) {
      s.art("Agency mascot",47,251,.87,hound);
      s.box(589,225,320,230,a,ink,3);
      s.pair(0,615,248,278,ink,{size:35});
      s.line(615,338,878,338,ink,1.5);
      s.pair(1,615,353,278,ink,{size:23});
    } else {
      s.oval(473,445,335,17,"80DCCA");
      s.art("Walking the key home",140,193,1.15,hound);
    }
  } else if(n===3 || n===5) {
    s.tag(42,32,730,ink);
    s.title(40,65,880,66,44,ink);
    s.body(42,136,826,60,19,ink);
    if(n===3) {
      for(let i=0;i<24;i++) {
        const filled=i<21;
        s.art(filled?"Confirmed key":"Open key",70+i%8*61,228+Math.floor(i/8)*82,1,d=>
          key(d,0,0,14,ink,filled?a:paper));
        if(!filled) s.dot(70+i%8*61,392,5,paper,ink,1);
      }
      s.page.items.forEach((_,i)=>s.pair(i,629,218+i*82,260,ink,{size:27}));
    } else {
      s.art("Walking group",260,226,.75,hound);
      s.line(52,401,911,401,ink,3);
      pairs(s,52,414,855,ink,{align:"center"});
    }
  } else {
    s.tag(42,40,478,ink);
    s.title(40,80,467,115,43,ink,bold,n===2?3:undefined);
    s.body(43,211,427,136,21,ink);
    s.art("Dog walker",43,356,.55,hound);
    [0,1].forEach(i=>{
      const y=54+i*222;
      s.box(571,y+9,331,190,ink);
      s.box(564,y,331,190,i?white:a,ink,3);
      s.dot(579,y+94,9,paper,ink,3);
      s.pair(i,622,y+49,268,ink,{size:27,gap:34});
    });
    s.art("Paired key ring",490,123,1,d=>{
      d.curve([[89,25],[33,-9,-5,24,21,134],[7,249,45,284,89,247]],ink,5);
      key(d,25,142,25,ink,a);
    });
  }
  s.footer(ink);
}

// Chocolate reliefs use paired shadows and highlights to distinguish impressions.
function bloom(d,x,y,r,count,fill,stroke,weight) {
  for(let i=0;i<count;i++) {
    const turn=i*Math.PI*2/count;
    const p=(distance,angle)=>[x+Math.cos(turn+angle)*distance*r,y+Math.sin(turn+angle)*distance*r];
    const arc=Math.PI/count;
    d.path(fill,[p(.17,0),[...p(.76,-arc*1.65),...p(1,-arc*.8),...p(1,0)],
      [...p(1,arc*.8),...p(.76,arc*1.65),...p(.17,0)]],stroke,weight);
  }
  d.dot(x,y,r*.21,fill,stroke,weight);
}
function medal(s,x,y,scale,count=6,inset=false) {
  s.art(inset?"Recessed flower":"Raised flower",x,y,scale,d=>{
    const top="773D28", shade="461F14", edge="AD6240", glint="D99161";
    d.dot(0,7,100,"351910");
    d.dot(0,0,99,top,shade,3);
    d.dot(0,0,94,null,edge,3);
    d.dot(0,1,87,shade,glint,2);
    d.dot(0,3,82,top);
    for(let i=0;i<30;i++) {
      const t=i*Math.PI/15;
      d.dot(78*Math.cos(t),78*Math.sin(t),1.8,glint);
    }
    bloom(d,0,4,65,count,inset?edge:shade,null,0);
    bloom(d,0,-1,65,count,inset?shade:"985233",inset?shade:glint,1.2);
    d.dot(0,0,9,inset?top:edge);
  });
}
function chocolate(s) {
  const {n,ink,a,paper}=s, mint="8AC2B2", teal="0D4742";
  const night=!n || n===7;
  page(s,night?teal:paper);
  if(night) {
    s.box(23,20,914,462,null,a,1);
    s.tag(49,42,862,paper,center);
    s.title(48,67,864,75,n?48:64,paper,{...headline,italic:true});
    s.body(150,149,660,58,18,paper,center);
    if(!n) {
      medal(s,278,340,.98,12);
      medal(s,682,340,.98,6,true);
      medal(s,480,339,1.21);
    } else {
      s.art("Garden reference",480,338,1,d=>bloom(d,0,0,92,6,teal,a,2.5));
      s.pair(0,56,310,303,paper,{fontFace:serif,align:"center"});
      s.pair(1,601,310,303,paper,{fontFace:serif,align:"center"});
    }
  } else if(n===5 || n===6 || n===1) {
    s.box(0,0,424,480,teal);
    if(n===1) {
      s.art("Hotel courtyard flower",210,240,1,d=>{
        d.dot(0,0,167,null,mint,1);
        bloom(d,0,0,142,12,teal,a,2);
        bloom(d,0,0,91,6,mint,teal,2);
        d.dot(0,0,19,a);
      });
    } else {
      s.box(83,76,262,342,"082F2D");
      s.box(74,68,262,342,mint);
      s.box(86,80,238,318,null,teal,1);
      s.dot(205,237,107,teal);
      medal(s,205,233,.97);
      if(n===6) {
        s.box(87,81,80,265,mint);
        s.line(167,81,167,346,teal,1);
        s.line(143,236,103,236,ink,2);
        s.path(ink,[[101,236],[110,231],[110,241]]);
      }
      s.art("Sleeve stamp",205,369,1,d=>bloom(d,0,0,13,6,teal,null,0));
    }
    s.tag(468,61,440,teal);
    s.title(465,101,461,102,39,ink,serifBold);
    s.body(468,217,411,133,20,ink);
    s.line(468,365,888,365,teal);
    pairs(s,468,384,464,ink,{caption:teal,fontFace:serif,size:21});
  } else {
    s.tag(45,24,870,teal,center);
    s.title(40,51,880,58,45,ink,headline);
    s.body(94,110,772,64,18,ink,center);
    if(n===4) {
      s.art("Sketch",190,291,1,d=>bloom(d,0,0,77,6,paper,ink,1.5));
      s.box(380,191,200,200,mint);
      medal(s,480,288,.84,6,true);
      medal(s,770,288,.9);
    } else {
      medal(s,289,284,.97,n===3?12:6);
      medal(s,671,284,.97,6,n===2);
      s.line(480,204,480,369,a);
    }
    pairs(s,n===4?45:98,401,n===4?870:764,ink,{caption:teal,fontFace:serif,align:"center"});
  }
  s.footer(night?paper:ink);
}

// Knitwear. Herringbone stitches, striped cuffs and a continuous clothesline.
function mitten(s,x,y,k,flip=false,color=s.a) {
  s.art(flip?"Right mitten":"Left mitten",x,y,k,g=>{
    const d=flip?mirror(g,154):g, {ink,paper}=s;
    d.path(color,[[36,171],[7,129,-4,48,19,22],[40,-4,91,-4,108,28],
      [118,48,115,78,113,96],[130,69,148,63,156,83],
      [168,107,137,139,116,167],[111,180],[36,180]],ink,4);
    for(let row=0;row<3;row++) for(let i=0;i<7;i++) {
      const sx=23+i*13, sy=53+row*19+Math.abs(i-3)*3;
      const shade=(i+row)%2?paper:"FFAB67";
      d.line(sx-4,sy,sx,sy+7,shade,3.4);
      d.line(sx,sy+7,sx+4,sy,shade,3.4);
    }
    d.curve([[31,115],[58,127,78,128,104,117]],paper,5);
    d.box(26,161,98,45,"FF9666",ink,4);
    for(let i=0;i<8;i++) d.line(34+i*12,167,34+i*12,200,ink,3);
  });
}
function snow(s,x,y,r,c) {
  s.art("Snow star",x,y,1,d=>{
    for(let i=0;i<4;i++){
      const u=r*Math.cos(i*Math.PI/4),v=r*Math.sin(i*Math.PI/4);
      d.line(-u,-v,u,v,c,r/7);
    }
  });
}
function mittens(s) {
  const {n,ink,a,paper}=s, scarf="3457A3";
  page(s,paper);
  if(!n || n===7) {
    s.box(0,0,960,56,ink);
    s.tag(58,17,844,paper,center);
    s.title(40,71,880,81,n?58:66,ink,centered);
    s.body(107,151,746,58,20,ink,center);
    s.curve([[0,214],[360,332,610,332,960,214]],ink,3);
    [0,1,2,3].forEach(i=>{
      const x=165+210*i,y=[248,284,284,248][i];
      s.box(x-5,y-15,10,43,ink);
      mitten(s,x-67,y,n ? .72 : .82,i%2===1,i<2?a:scarf);
    });
    if(n) {
      s.box(0,440,960,48,ink);
      s.page.items.forEach(([label,value],i)=>s.text(label.toUpperCase()+"  /  "+value,40+i*453,440,430,48,17,paper,centered));
    }
  } else if(n===3 || n===4 || n===5) {
    s.tag(47,27,815,a);
    s.title(44,59,870,64,43,ink);
    s.body(47,127,850,64,19,ink);
    if(n===3) {
      for(let i=0;i<20;i++){
        const x=50+i%5*100, y=225+Math.floor(i/5)*62;
        s.art(i<15?"Redeemed voucher":"Open voucher",x,y,1,d=>{
          d.box(0,0,86,48,i<15?a:paper,a,2);
          d.dot(0,24,6,paper);
          d.dot(86,24,6,paper);
          d.line(62,4,62,44,i<15?paper:a,1.2);
          if(i<15) d.curve([[21,23],[31,33],[47,15]],paper,4);
        });
      }
      s.page.items.forEach((_,i)=>s.pair(i,637,223+84*i,242,ink,{size:29,caption:a}));
    } else {
      s.line(0,238,960,238,ink,2);
      for(let i=0;i<3;i++){
        const x=43+295*i;
        s.box(x,244,276,191,i===1?scarf:a);
        s.box(x+131,219,14,48,ink);
        s.pair(i,x,288,276,paper,{size:26,gap:40,align:"center"});
        snow(s,x+138,395,12,paper);
      }
    }
  } else {
    s.box(0,0,415,483,scarf);
    [[27,128],[380,418],[298,67],[99,400],[69,60],[375,154]].forEach(([x,y])=>snow(s,x,y,14,paper));
    if(n===6) mitten(s,98,97,1.34);
    else {
      mitten(s,39,100,n===2 ? .8 : 1);
      mitten(s,215,171,1,true);
      s.curve([[n===2?100:116,n===2?265:306],[113,392,304,461,289,376]],paper,3);
    }
    s.tag(459,64,440,a);
    s.title(456,103,464,108,42,ink);
    s.body(460,225,434,111,19,ink);
    s.line(460,367,909,367,a,2);
    pairs(s,460,387,464,ink,{caption:a,size:20});
  }
  s.footer(ink);
}

// Outdoor cinema. The landscape is drawn inside the screen, and the
// audience plan is read from the entrance toward the projection surface.
function cycle(d,ink,rim) {
  for(const x of [51,200]) {
    d.dot(x,103,47,null,rim,6);
    for(let k=0;k<6;k++) {
      const u=45*Math.cos(k*Math.PI/6),v=45*Math.sin(k*Math.PI/6);
      d.line(x-u,103-v,x+u,103+v,rim,1);
    }
    d.dot(x,103,5,rim);
  }
  d.path(null,[[51,103],[98,41],[121,103]],ink,8);
  d.path(null,[[121,103],[171,35],[98,41]],ink,8);
  d.line(200,103,163,11,ink,8);
  d.line(146,10,190,6,rim,7);
  d.line(121,103,87,17,ink,8);
  d.line(70,17,111,17,rim,10);
  d.dot(121,103,13,rim,ink,4);
  d.line(121,103,136,122,rim,4);
  d.line(128,122,147,122,rim,5);
}
function feature(d) {
  d.box(0,0,520,216,"FB8A65");
  d.dot(303,117,76,"FFDD7A");
  d.path("BD5366",[[0,160],[133,74],[209,136],[252,124],[384,172],[520,89],[520,216],[0,216]]);
  d.path("593565",[[0,114],[159,183],[182,162],[243,189],[388,104],[520,172],[520,216],[0,216]]);
  d.path("281B49",[[0,168],[214,209],[347,174],[388,191],[520,132],[520,216],[0,216]]);
  for(let i=0;i<3;i++) {
    const x=164+33*i,y=[54,37,68][i];
    d.curve([[x,y],[x+9,y,x+14,y+7],[x+18,y-3,x+26,y-4]],"281B49",3);
  }
}
function cinema(s) {
  const {n,ink,a,paper}=s;
  page(s,ink);
  if(!n || n===7) {
    s.tag(46,24,868,a,center);
    s.title(36,54,888,70,n?50:61,white,headline);
    s.body(114,123,732,56,19,paper,center);
    const k=n ? .79 : 1.08;
    const x=480-260*k;
    s.art("Outdoor screen",x,202,k,d=>{
      d.box(-8,-8,536,232,paper);
      feature(d);
      d.box(12,223,7,32,paper);
      d.box(501,223,7,32,paper);
    });
    for(const px of [22,782]) {
      s.art("Parked bike",px,n?303:368,n ? .61 : .55,d=>cycle(d,a,paper));
    }
    if(n) pairs(s,85,426,790,white,{size:19,align:"center",caption:a,gap:22});
    else s.line(29,478,931,478,"5F67A0",2);
  } else if([1,2,3].includes(n)) {
    s.tag(44,48,394,a);
    s.title(42,91,403,102,41,white,serifBold);
    s.body(44,197,370,121,19,paper);
    if(n===1) {
      s.art("View from back row",464,103,.87,d=>{
        d.box(-8,-8,536,232,paper);
        feature(d);
        d.box(72,178,376,24,ink);
        [86,142,204,229,291,335,383].forEach((x,i)=>d.box(x,187,[50,56,18,55,37,40,46][i],6,white));
      });
      s.art("Blocked caption",517,237,1.44,d=>cycle(d,a,white));
      pairs(s,43,385,399,white,{size:19,caption:a});
    } else {
      s.box(452,51,463,407,"29336B");
      s.box(532,86,307,6,a);
      s.label("Screen",532,99,307,paper,center);
      s.line(493,400,493,159,paper,2);
      s.path(paper,[[485,169],[493,149],[501,169]]);
      s.label("Entry",460,414,86,paper,center);
      for(let i=0;i<6;i++) {
        const x=535+i%3*94, y=161+Math.floor(i/3)*122;
        const flag=n===3 && i===5;
        s.art("Test seat",x,y,1,d=>{
          d.box(0,0,64,60,flag?a:paper);
          d.box(0,65,64,8,flag?a:paper);
          if(n===3 && !flag) d.curve([[16,29],[27,40],[49,16]],ink,5);
        });
        if(flag) s.text("?",x,y,64,59,24,ink,centered);
      }
      for(let j=0;j<3;j++) s.art("Side rack",815,165+j*79,.34,d=>cycle(d,a,paper));
      s.page.items.forEach((item,i)=>{
        s.label(item[0],45,337+41*i,155,a);
        s.text(item[1],209,333+41*i,205,29,17,white,bold);
      });
    }
  } else {
    s.tag(42,34,830,a);
    s.title(40,61,860,66,49,white,serifBold);
    s.body(44,136,853,62,19,paper);
    s.box(43,235,874,151,n===6?"29336B":a);
    if(n===6) {
      for(let i=0;i<6;i++) s.line(440+i*27,254,385+i*27,360,"7E96F3",4);
    }
    pairs(s,44,272,872,n===6?white:ink,{size:31,gap:32,align:"center"});
    for(let i=0;i<3;i++) s.art("Bike at dusk",130+i*296,397,.5,d=>cycle(d,a,white));
  }
  s.footer(paper);
}

// A shop shelf with three sizes of the same pot. Unit marks are discrete.
// The share comparison uses a fixed denominator across both rows.
function pot(s,x,y,k,size) {
  const {ink,a,paper}=s;
  s.art("Clay pot "+(size==="?"?"unknown":size),x,y,k,d=>{
    d.path("DB7040",[[-81,-130],[81,-130],[60,-8],[59,2,-60,2,-61,-8]],ink,3);
    d.path(a,[[54,-127],[81,-130],[60,-8],[60,-5,32,-2,20,-2]]);
    d.path(a,[[-80,-112],[80,-112],[78,-97],[-76,-91]]);
    d.box(-92,-143,184,34,"FC9657",ink,3);
    d.oval(0,-143,92,14,"FBAF67",ink,3);
    d.oval(0,-143,80,9,ink);
    d.line(-60,-88,-51,-23,"FFAA67",4);
    if(k>.5) d.dot(0,-54,24,paper,ink,2);
  });
  if(k>.5) s.text(size,x-19*k,y-76*k,38*k,44*k,24*k,ink,{...code,...center});
}
function planters(s) {
  const {ink,paper,a,n}=s;
  page(s,paper);
  if(!n || n===7) {
    s.box(0,0,960,158,ink);
    s.tag(42,17,855,"F6A572",{fontFace:mono});
    s.title(40,40,880,n?53:75,n?45:61,paper,bold);
    if(!n) s.body(43,108,872,36,19,paper);
    else {
      s.body(43,99,868,51,18,paper);
      pairs(s,44,193,507,ink,{size:23,fontFace:mono});
    }
    s.line(0,439,960,439,ink,5);
    s.box(0,447,960,20,ink);
    [0,1,2].forEach(i=>{
      const x=[155,442,771][i];
      if(n && i===1) {
        s.line(x-90,428,x+90,428,a,2);
        s.label("Check stock",x-90,370,180,a,center);
      } else pot(s,x,436,[.87,1.22,1.61][i],"SML"[i]);
    });
  } else if(n===1 || n===6) {
    s.tag(43,46,453,a,{fontFace:mono});
    s.title(41,92,432,109,44,ink);
    s.body(43,217,405,134,20,ink);
    s.line(43,380,447,380,ink,2);
    pairs(s,43,397,431,ink,{size:21,caption:a,fontFace:mono});
    s.box(491,33,433,438,ink);
    if(n===1) {
      pot(s,618,352,.74,"S");
      pot(s,796,352,1.09,"L");
      s.label("Shared receipt",496,391,420,paper,center);
    } else {
      pot(s,708,350,1.48,"?");
      s.label("Awaiting size code",496,391,420,paper,center);
    }
    s.line(512,354,903,354,paper,2);
  } else {
    s.tag(43,20,835,a,{fontFace:mono});
    s.title(41,50,875,61,43,ink);
    s.body(43,121,853,59,19,ink);
    s.box(44,201,872,270,white);
    const data={
      2:[[6,10,4],10],
      3:[[10,20],20],
      4:[[40,50],100],
      5:[[12,20,8],20],
    }[n];
    const [values,capacity]=data;
    values.forEach((value,i)=>{
      const y=241+i*(values.length===2?91:93), unit=480/capacity;
      s.label(s.page.items[i][0],values.length===3?137:69,y-10,122,ink,{fontFace:mono});
      if(values.length===3) pot(s,85,y+25,.27+i*.065,"SML"[i]);
      if(n===4) {
        s.box(242,y-14,480,30,"DFE7E2");
        s.box(242,y-14,value*unit,30,i===0?ink:a);
      } else {
        for(let j=0;j<capacity;j++) s.box(242+unit*j,y-14,unit-4,30,j<value?(i===1?ink:a):"E2E9E1");
      }
      s.text(s.page.items[i][1],747,y-26,133,52,31,ink,{...right,...code});
      if(i<values.length-1) s.line(62,y+41,882,y+41,"CDD5CA");
    });
    if (values.length===2) {
      s.box(44,382,872,89,ink);
      s.label(s.page.items[2][0],70,414,315,paper,{fontFace:mono});
      s.text(s.page.items[2][1],511,392,367,64,38,paper,{...right,...code});
    }
  }
  s.footer(ink);
}

// Each square and each outer edge is independently movable for the lesson.
function bug(s,x,y,k) {
  s.art("Garden visitor",x,y,k,d=>{
    const {ink,paper}=s;
    d.curve([[47,-28],[70,-35,75,-50,95,-51]],ink,4);
    d.curve([[47,28],[70,35,75,50,95,51]],ink,4);
    d.dot(95,-51,5,ink);
    d.dot(95,51,5,ink);
    d.oval(46,0,35,40,ink);
    for(let i=-1;i<=1;i++) for(const sign of [-1,1]) {
      d.curve([[-10+i*38,sign*25],[i*44-10,sign*61,i*47-5,sign*65]],ink,6);
    }
    d.oval(-10,0,68,58,"F44426",ink,4);
    d.line(-77,0,57,0,ink,5);
    for(const sign of [-1,1]) {
      d.dot(-49,sign*20,10,ink);
      d.dot(-14,sign*37,9,ink);
      d.dot(21,sign*18,12,ink);
      d.dot(63,sign*18,7,paper);
      d.dot(65,sign*17,3,ink);
    }
    d.curve([[-58,-31],[-42,-48,-34,-47]],"FFA590",5);
  });
}
function bed(s,x,y,cols,rows,u,fence=false) {
  const {ink,a}=s;
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) {
    s.art("Garden tile",x+i*u,y+j*u,u/80,d=>{
      d.box(0,0,80,80,(i+j)%2?"E6F79C":"CAEF81",ink,1.6);
      if(s.n===6 && i===1 && j===0) return;
      d.path("418052",[[40,45],[33,20,64,17],[62,43,40,45]]);
      d.path("2D5A36",[[40,55],[14,54,16,31],[40,30,40,55]]);
      d.line(40,62,40,40,ink,2);
    });
  }
  if (fence) {
    for(let i=0;i<cols;i++) for(const v of [y,y+rows*u]) s.line(x+i*u,v,x+(i+1)*u,v,a,5);
    for(let i=0;i<rows;i++) for(const h of [x,x+cols*u]) s.line(h,y+i*u,h,y+(i+1)*u,a,5);
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
      if(i===0 || j===0 || i===cols || j===rows) s.dot(x+i*u,y+j*u,4.5,white,a,2);
    }
  }
}
function garden(s) {
  const {ink,paper,a,n}=s;
  page(s,paper);
  if(!n) {
    s.tag(45,51,854,a,center);
    s.title(32,89,896,88,71,ink,centered);
    s.body(70,180,820,53,21,ink,center);
    bed(s,386,271,6,2,76,true);
    bug(s,215,344,1.38);
    for(let i=0;i<5;i++) s.dot(29+i*14,344,3,ink);
  } else {
    s.tag(45,20,870,a,center);
    s.title(35,50,890,61,43,ink,centered);
    s.body(n===2?162:94,118,n===2?636:772,62,19,ink,center);
    if(n===1) {
      bed(s,153,190,4,3,59);
      bed(s,521,219,6,2,59);
      s.label("A",211,369,120,a,center);
      s.label("B",638,369,120,a,center);
    } else if(n===2 || n===3 || n===6) {
      bed(s,366,207,4,3,57,n===3);
      if(n===6) {
        s.line(423,264,480,264,a,6);
        s.line(423,207,480,207,a,6);
        s.path(a,[[451,218],[441,231],[448,231],[448,250],[454,250],[454,231],[461,231]]);
      }
      bug(s,192,292,.84);
      for(let i=0;i<3;i++) s.dot(294+i*18,292,3,a);
      if(n===3) {
        s.label("Top",406,180,148,a,center);
        s.label("Side",613,276,118,a);
      } else {
        s.label(n===6?"Outside":"Row",620,n===2?224:199,177,ink);
        s.label(n===6?"Shared":"Row",620,n===2?281:256,177,ink);
        if(n===2) s.label("Row",620,338,177,ink);
      }
    } else if(n===4) {
      bed(s,326,216,6,2,78,true);
      bug(s,183,295,.85);
    } else {
      bed(s,88,278,12,1,65,n===7);
      bug(s,n===7?796:125,230,.49);
    }
    s.box(0,397,960,86,ink);
    pairs(s,48,408,864,paper,{align:"center",size:22,caption:"D7FA83"});
  }
  s.footer(ink);
}

// A fictional atlas. Every comparison holds the scale, point and type size
// fixed. The tangent example has its only contact at (267, 130).
function atlas(s,x,y,k,position,options={}) {
  const {ink,a}=s, rust="963F27";
  const course=options.touch
    ? [[293,0],[293,42,267,106,267,130],[267,176,305,182,195,260]]
    : options.newMap
      ? [[107,0],[277,40,308,75,231,131],[158,176,196,230,157,260]]
      : [[240,0],[221,58,139,51,211,130],[276,201,114,176,175,260]];
  s.art("River sheet",x,y,k,d=>{
    d.box(0,0,328,260,"FDFBF0",ink,.8);
    for(let i=0;i<5;i++){
      const h=7+i*6;
      d.curve([[0,52+h],[38,78+h,75,8+h,121,47+h],[163,77+h,145,4+h,174,0]],"D7CFAB",.7);
      d.curve([[7+h,260],[0+h,198,73+h,223,61+h,172],[58+h,155,115+h,161,125+h,211]],"D7CFAB",.7);
      d.curve([[211+h,260],[234+h,191,266+h,222,328,176+h]],"D7CFAB",.7);
    }
    for(let i=0;i<8;i++){
      d.line(0,18+i*32,6,18+i*32,ink,.6);
      d.line(322,18+i*32,328,18+i*32,ink,.6);
    }
    for(let i=0;i<10;i++) {
      d.line(20+i*32,0,20+i*32,6,ink,.6);
      d.line(20+i*32,254,20+i*32,260,ink,.6);
    }
    d.curve(course,"BEDBF0",10);
    d.curve(course,a,1.8);
    d.dot(145,130,5.4,white,ink,1.2);
    d.dot(145,130,3,ink);
    const north=options.touch?227:292;
    d.path(ink,[[north,21],[north+7,43],[north,39],[north-7,43]]);
    d.line(north,29,north,55,ink,1.2);
    d.box(14,236,18,4,ink);
    d.box(32,236,18,4,white,ink,.8);
    d.box(50,236,18,4,ink);
  });
  const u=position==="left"?23:156;
  if(options.box) s.box(x+u*k,y+113*k,111*k,34*k,null,rust,1.7*k);
  s.text(options.newMap?"Alder":"Ash Lea",x+u*k,y+113*k,111*k,34*k,18*k,ink,{...headline,charSpacing:1*k});
}
function river(s) {
  const {n,ink,paper,a}=s;
  page(s,paper);
  if(n===3 || n===5) {
    s.tag(45,20,864,a,center);
    s.title(45,45,870,55,41,ink,headline);
    s.body(87,101,786,54,18,ink,center);
    atlas(s,105,167,.89,"right",{box:n===3});
    atlas(s,563,167,.89,n===3?"left":"right",{box:n===3});
    pairs(s,22,410,916,ink,{size:20,caption:a,fontFace:serif,align:"center"});
  } else {
    s.box(17,23,4,437,a);
    s.tag(48,53,374,a);
    s.title(45,92,410,n?115:179,n?39:56,ink,serifBold,n===1?2:n===6?4:n===7?4:n?undefined:3);
    s.body(49,n===4?186:n?213:290,376,n?124:93,19,ink);
    if(n) {
      const top=n===4?331:372;
      s.line(49,top-14,407,top-14,ink,.8);
      s.page.items.forEach((pair,i)=>{
        s.label(pair[0],49,top+43*i,167,a);
        s.text(pair[1],215,top-4+43*i,223,30,19,ink,serifBold);
      });
    }
    atlas(s,469,61,1.38,"right",{box:n>1,touch:n===6,newMap:n===7});
    s.label(n===7?"Plate B":"Plate A",470,426,115,a);
    s.text(n===6?"Boundary detail":"Fictional study map",608,425,314,25,15,ink,{...italic,...right});
  }
  s.footer(ink);
}

// Clinical discussion. The drawing shows a dressing only, with no clinical image.
function patch(s,x,y,k,focus=false) {
  s.art("Dressing diagram",x,y,k,d=>{
    const {ink,a}=s, band="F2B896";
    d.path(band,[[63,0],[305,0],[389,0,389,135,305,135],[63,135],[-21,135,-21,0,63,0]],ink,3);
    for(const side of [0,1]) {
      for(let i=0;i<4;i++) for(let j=0;j<5;j++) {
        if(i===0 && (j===0 || j===4)) continue;
        d.dot(side?335-i*21:32+i*21,25+j*21,4,"AB655A");
      }
    }
    d.box(124,18,120,99,"FAD8BA",ink,2);
    d.box(128,14,120,99,white,ink,2);
    for(let i=0;i<9;i++) d.line(139+i*12,19,139+i*12,108,"D5CBE3",1.2);
    for(let i=0;i<8;i++) d.line(133,23+12*i,243,23+12*i,"D5CBE3",1.2);
    if(focus) d.box(22,12,89,112,null,a,6);
  });
}
function supply(s,foreign) {
  s.art("Supply slip",564,94,1,d=>{
    d.box(12,8,269,305,"BDAED1");
    d.box(0,0,269,305,white,s.ink,1.3);
    d.line(21,52,248,52,s.ink,1.3);
    d.line(21,151,248,151,s.ink,1);
    d.line(21,217,248,217,s.ink,1);
    d.box(90,-13,92,27,"FACDAE");
    if(foreign) {
      d.box(94,66,81,71,s.paper,s.ink,1.5);
      d.box(109,79,51,45,white,s.a,1);
    }
  });
  if(!foreign) patch(s,638,169,.34);
  s.label(foreign?"Other wrapper":"Supply note",581,113,230,s.ink,center);
  s.text(foreign?"Square pad":"Pad + tape",584,252,230,49,21,s.ink,centered);
  s.text(foreign?"Set aside":"Product unknown",580,321,239,51,18,s.a,centered);
}
function dressing(s) {
  const {n,ink,a,paper}=s;
  page(s,paper);
  if(!n) {
    s.box(0,0,960,262,ink);
    s.tag(46,38,868,"F8D9C3",center);
    s.title(37,78,886,92,70,white,headline);
    patch(s,245,180,1.28);
    s.body(142,381,676,75,23,ink,center);
  } else if(n===1 || n===4 || n===7) {
    s.tag(50,34,836,a);
    s.title(47,76,870,68,43,ink,serifBold);
    s.box(47,170,864,145,white);
    s.box(47,170,7,145,a);
    s.body(84,182,787,118,n===1?24:22,ink,n===1?italic:{});
    s.page.items.forEach((_,i)=>{
      const x=55+i*448;
      s.pair(i,x,369,410,ink,{caption:a,size:25});
    });
    s.line(479,363,479,441,a,1);
  } else {
    s.tag(44,53,417,a);
    s.title(41,91,443,109,41,ink,serifBold,n===2?3:undefined);
    s.body(45,210,n===2 || n===3 ? 432 : 418,119,20,ink);
    s.line(45,362,457,362,a,1.5);
    s.page.items.forEach(([key,value],i)=>{
      s.label(key,45,378+43*i,185,a);
      s.text(value,221,373+43*i,263,32,20,ink,bold);
    });
    if(n===2) {
      patch(s,515,168,1.08,true);
      s.line(585,172,585,123,a,2);
      s.label("Outer strip",487,91,196,ink,center);
      s.line(717,291,717,362,a,2);
      s.label("Center pad",615,373,204,ink,center);
    } else if(n===5) {
      s.box(544,105,320,260,white,ink,1);
      s.box(564,125,280,220,null,a,1.2);
      patch(s,589,156,.62);
      s.label("Original wrapper?",577,273,252,ink,center);
      s.text("Source to confirm",550,379,310,38,18,a,centered);
    } else supply(s,n===6);
  }
  s.footer(ink,n?"Fictional teaching case":"Discussion only");
}

// Overhead image test. Handle strip x=222..244, gap x=178..222.
// The left-facing view reflects the geometry and the point together.
function mug(s,x,y,k,view={}) {
  const {a,ink}=s, edge="90A9C6";
  s.art(view.left?"Mug facing left":"Mug facing right",x,y,k,g=>{
    const d=view.left?mirror(g,252):g;
    d.box(150,37,94,118,white);
    d.box(141,59,81,74,ink);
    d.dot(92,96,89,"D5E6F9");
    d.dot(92,96,77,ink);
    d.dot(92,96,71,"A0533D");
    d.dot(96,100,62,"532F29");
    d.curve([[46,100],[47,64,69,51,91,51]],"E89A5E",7);
    d.dot(120,129,7,"CD7955");
    d.dot(129,111,4,"CD7955");
    if(view.mark) {
      d.box(222,59,22,74,a);
      d.box(220,57,26,78,null,ink,2);
      d.box(217,54,32,84,null,a,2);
    }
    if(view.point) {
      const u=view.point==="hit"?233:200;
      d.dot(u,96,9,ink,white,2);
      d.dot(u,96,5,"FF674E");
    }
    if(view.blocked) {
      d.box(164,15,90,162,"4E6581",edge,2);
      for(let i=0;i<6;i++) d.line(166,23+i*24,252,43+i*24,edge,2);
    }
  });
}
function robot(s) {
  const {n,ink,a,paper}=s;
  page(s,ink);
  const field=(x,y,w,h)=>{
    s.art("Image plane",x,y,1,d=>{
      for(let i=20;i<w;i+=22) for(let j=20;j<h;j+=22) d.dot(i,j,1.2,"39526B");
      for(const u of [0,w]) for(const v of [0,h]) {
        d.line(u,v,u+(u===w?-24:24),v,a,3);
        d.line(u,v,u,v+(v===h?-24:24),a,3);
      }
    });
  };
  if(n===3 || n===5) {
    s.tag(39,24,862,a,{fontFace:mono});
    s.title(38,52,888,65,44,white);
    s.body(41,125,830,59,19,paper);
    if(n===3) {
      field(43,211,874,155);
      for(let i=0;i<5;i++) mug(s,64+i*172,231,.59,{mark:true,point:i===3?"gap":"hit"});
    } else {
      for(const [j,x] of [44,501].entries()) {
        field(x,214,412,151);
        for(let i=0;i<3;i++) mug(s,x+18+i*132,245,.44,{left:j===0});
      }
    }
    pairs(s,28,395,904,white,{caption:a,align:"center",fontFace:mono,size:25});
  } else {
    s.tag(44,55,418,a,{fontFace:mono});
    s.title(41,101,409,n?109:159,n?39:64,white,bold,[2,2,undefined,undefined,3,undefined,2,undefined][n]);
    s.body(44,n?225:274,n?379:402,121,20,paper);
    if(n) {
      s.line(44,366,418,366,"56738A");
      s.page.items.forEach(([key,value],i)=>{
        s.label(key,44,386+i*42,141,a,{fontFace:mono});
        s.text(value,187,382+i*42,254,30,18,white,code);
      });
    }
    field(475,62,437,388);
    const config=[{mark:true,point:"hit"},{point:"gap"},{mark:true},{},
      {left:true,mark:true},{},{blocked:true},{left:true}][n];
    mug(s,505,115,1.5,config);
    if(!n) {
      s.line(855,189,855,112,a,1.8);
      s.line(855,112,685,112,a,1.8);
      s.label("Target",579,101,98,a,right);
      s.line(857,336,857,390,a,1.8);
      s.dot(857,390,3,a);
    }
  }
  s.footer(paper,"Simulated image task");
}

// Collage cutouts. The poster and card keep the same silhouette but have
// different proportions. The tight proof deliberately trims only the bill.
function fish(d,x,y,color,eye) {
  d.path(color,[[x,y],[x+23,y-22],[x+49,y-16],[x+71,y],[x+49,y+16],
    [x+19,y+13],[x,y],[x-24,y+17],[x-19,y],[x-26,y-17]]);
  d.dot(x+51,y-3,3.5,eye);
}
function bird(s,x,y,k,part="all",trim=false) {
  const {ink,paper,a}=s;
  if(["all","wing"].includes(part)) s.art("Cut wing",x,y,k,d=>{
    d.path(ink,[[191,203],[297,144],[419,148],[470,123],[452,205],
      [388,270],[284,275],[202,243]]);
    d.path("126578",[[276,211],[411,171],[367,217],[321,238],[365,194]]);
    d.path("0A424E",[[331,249],[407,204],[383,236]]);
  });
  if(["all","neck"].includes(part)) s.art("Ivory neck",x,y,k,d=>{
    d.path(paper,[[139,77],[133,41],[155,12],[187,0],[233,7],[261,48],
      [263,90],[239,151],[245,181],[294,220],[349,253],[328,270],
      [257,272],[202,252],[177,216],[179,176],[209,92],[177,79]]);
    d.path("FCB485",[[143,48],[175,26],[215,39],[186,76],[138,77]]);
    d.dot(171,48,17,ink);
    d.dot(166,53,4,white);
    d.path("ECC991",[[256,73],[227,151],[241,179],[208,153]]);
  });
  if(["all","bill"].includes(part)) s.art("Orange bill",x,y,k,d=>{
    d.path("FC991B",[[140,55],[198,84],[129,140],...(trim?[[42,150],[42,119]]:[[6,154],[0,144]])]);
    d.path(a,[[185,83],[143,139],[95,175],[42,179],...(trim?[[42,150]]:[[5,160],[0,148]])]);
    d.path(ink,[[185,80],[184,90],...(trim?[[42,154],[42,150]]:[[0,151],[1,146]])]);
  });
}
function paperPrint(s,x,y,k,format="card",trim=false) {
  const h=format==="poster"?455:329, ocean="0D5969";
  const start=y+(h-329)*k;
  s.art(format==="poster"?"Poster paper":"Card stock",x,y,k,d=>{
    d.box(6,6,395,h,"D8B893");
    d.box(0,0,395,h,ocean);
    d.dot(282,format==="poster"?101:76,54,"FFCE35");
    d.path("146676",[[0,h-62],[155,h-27],[306,h-50],[395,h-81],[395,h],[0,h]]);
    d.path("74D9CE",[[0,h-62],[97,h-50],[182,h-17],[0,h-33]]);
    fish(d,64,h-94,s.a,s.ink);
  });
  bird(s,x+(trim?-32:16)*k,start+34*k,k*.77,"all",trim);
}

function pelican(s) {
  const {n,ink,paper,a}=s, ocean="0D5969";
  page(s,paper);
  if(n===0 || n===7) {
    s.path(ocean,[[423,0],[960,0],[960,487],[369,487],[425,312],[372,185]]);
    s.dot(802,115,79,"FFCE35");
    s.path("0B626D",[[439,389],[653,409],[960,366],[960,487],[369,487]]);
    s.path("74D9CE",[[414,349],[585,406],[867,450],[652,452],[405,400]]);
    bird(s,440,86,1.03);
    s.art("Catch",494,359,.85,d=>fish(d,0,0,a,ink));
    s.tag(38,47,320,ink);
    s.title(36,93,350,157,n?43:55,ink,{...serifBold,italic:true},2);
    s.body(39,256,308,123,19,ink);
    if(n) s.page.items.forEach(([key,value],i)=>{
      s.label(key,39,392+i*36,120,ink);
      s.text(value,150,389+i*36,220,28,17,ink,serifBold);
    });
  } else if(n===1 || n===5) {
    paperPrint(s,52,51,.85,"poster");
    paperPrint(s,237,243,.67);
    if(n===5) {
      s.box(222,428,297,42,ink);
      s.line(222,427,519,427,a,5);
    }
    s.tag(548,59,365,ink);
    s.title(546,99,377,109,42,ink,serifBold);
    s.body(548,219,362,131,19,ink);
    for(let j=0;j<2;j++) {
      s.label(s.page.items[j][0],549,381+j*41,158,ink);
      s.text(s.page.items[j][1],697,378+j*41,236,30,19,ink,serifBold);
    }
  } else {
    s.tag(48,19,840,ink);
    s.title(45,47,874,61,46,ink,serifBold);
    s.body(48,112,844,57,19,ink);
    if(n===4) {
      s.box(47,192,867,191,ocean);
      bird(s,-25,191,.65,"wing");
      bird(s,347,199,.64,"neck");
      bird(s,693,172,.94,"bill");
    } else if(n===3) {
      for(let j=0;j<2;j++) {
        s.box(49+j*442,191,409,194,"0D5969");
        s.art("Fish proof",189+442*j,287,2.64,d=>fish(d,0,0,j?a:"126B7B",ink));
      }
    } else if(n===2) {
      paperPrint(s,164,173,.485,"poster");
      paperPrint(s,569,173,.67);
    } else {
      paperPrint(s,124,179,.65,"card",true);
      paperPrint(s,570,179,.65);
    }
    pairs(s,38,408,884,ink,{align:"center",fontFace:serif,size:22});
  }
  s.footer(ink);
}

// Drawing app. The brush and preview are separate editable swatches.
function pipette(d) {
  const ink="1A1133";
  d.path(white,[[0,180],[5,151],[115,41],[140,66],[30,174]],ink,6);
  d.path("6031B4",[[7,173],[11,154],[76,89],[93,106],[27,168]]);
  d.path(ink,[[83,42],[101,24],[116,39],[151,4],[185,-20,204,17,181,40],
    [149,73],[163,87],[145,105]]);
  d.line(152,21,162,13,white,4);
  d.line(33,142,69,106,"B8A5F5",4);
}
function sampleGrid(s,x,y,u,clear=false) {
  const {a,ink}=s;
  const palette=["C8B3FF","9577DE",a,"F86554","FFBA48","FED3BA"];
  const pixels=["55534","53123","21214","10225","00135"];
  s.art("Drawing pixels",x,y,u,d=>{
    for(let j=0;j<5;j++) for(let i=0;i<5;i++) d.box(i,j,1,1,palette[Number(pixels[j][i])]);
    if(clear) {
      for(let i=0;i<4;i++) for(let j=0;j<4;j++) d.box(2+i*.25,2+j*.25,.25,.25,(i+j)%2?white:"BDB7D1");
    }
    d.box(2,2,1,1,null,ink,.1);
    d.box(2.08,2.08,.84,.84,null,white,.05);
  });
  const k=u*.013;
  s.art("Eyedropper",x+2.5*u,y+2.5*u-180*k,k,pipette);
}
function brush(s,x,y,color) {
  s.art("Paint stroke",x,y,1,d=>{
    d.curve([[0,38],[40,-25,87,-3,84,27],[80,81,169,15,181,21]],color,22);
    d.dot(0,38,11,color);
    d.dot(181,21,11,color);
  });
}
function picker(s) {
  const {n,ink,paper,a}=s, coral="F86554";
  page(s,paper);
  if(!n) {
    s.box(0,0,960,478,ink);
    s.tag(44,70,402,"FFBA48",{fontFace:mono});
    s.title(42,118,431,157,64,white,bold,2);
    s.body(45,293,380,104,21,paper);
    sampleGrid(s,504,43,78);
  } else if(n===5 || n===7) {
    s.tag(42,26,850,a,{fontFace:mono});
    s.title(40,54,884,67,45,ink);
    s.body(43,126,831,64,19,ink);
    if(n===5) {
      sampleGrid(s,104,230,29);
      s.art("Magnified pixel",450,288,1,d=>{
        d.line(37,46,93,87,ink,18);
        d.dot(0,0,68,white,ink,6);
        d.box(-38,-38,76,76,a);
      });
      [a,coral,"FFBA48"].forEach((color,i)=>{
        s.box(667+i*73,258,65,94,white,ink,2);
        s.box(675+i*73,267,49,52,color);
        s.line(678+i*73,336,717+i*73,336,ink,2);
      });
    } else {
      [a,coral].forEach((color,i)=>{
        s.box(48+i*448,225,415,150,white,ink,1.5);
        brush(s,166+i*448,275,color);
      });
    }
    pairs(s,34,408,892,ink,{caption:a,align:"center",size:23});
  } else {
    s.tag(43,27,836,a,{fontFace:mono});
    s.title(40,57,890,64,43,ink);
    s.body(43,125,847,63,19,ink);
    s.box(42,212,876,263,white,ink,2);
    s.line(328,212,328,475,ink,2);
    sampleGrid(s,83,241,41,n===6);
    if(n===1) {
      ["8D67DD","8059CE","7043C6",a,"6439B2","6933BF"].forEach((c,i)=>s.box(399+73*i,249,73,90,c));
      pairs(s,359,368,541,ink,{align:"center",size:20});
    } else if(n===6) {
      s.dot(471,341,68,paper,ink,3);
      s.line(423,293,519,389,ink,5);
      s.page.items.forEach((_,i)=>s.pair(i,620,259+97*i,263,ink,{size:22,caption:a}));
    } else {
      const applied=n===3;
      s.box(403,256,108,87,a);
      brush(s,668,273,applied?a:coral);
      s.pair(0,349,361,218,ink,{size:23,align:"center"});
      s.pair(1,643,361,233,ink,{size:23,align:"center"});
      if(applied) s.pair(2,523,269,133,ink,{size:16,align:"center",caption:a});
    }
  }
  s.footer(ink);
}

await build();
