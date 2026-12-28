import {
  generateTemplateBatch, white, bold, center, right, serifBold, serif, code, mono, italic,
} from "./template-canvas.mjs";

const headline = { ...serifBold, ...center };
const centered = { ...bold, ...center };
const flood = (s, color) => s.box(0, 0, 960, 540, color);

function captions(s, x, y, width, color, options = {}) {
  const cell = width / s.page.items.length;
  s.page.items.forEach((_, i) =>
    s.pair(i, x + cell * i, y, cell, color, { align: "center", ...options })
  );
}

function rotate(x, y, angle, radius) {
  return [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius];
}

function rays(d, x, y, count, r, length, color, weight) {
  for (let i = 0; i < count; i++) {
    const a = i * Math.PI * 2 / count;
    d.line(...rotate(x, y, a, r), ...rotate(x, y, a, r + length), color, weight);
  }
}

// The upper and lower parts of the shop mark belong to different screens.
const gold = "FFC644", coral = "FF674D", navy = "162842";
function sunset(d, x, y, k, layer = "both", offset = 0) {
  if (layer !== "sea") {
    const cy = y - offset;
    for (let i = 0; i <= 10; i++) {
      const theta = (i + 10) * Math.PI / 10;
      d.line(...rotate(x, cy, theta, 49*k), ...rotate(x, cy, theta, 59*k), gold, 4*k);
    }
    d.path(gold, [[x-40*k,cy],[x-40*k,cy-53*k,x+40*k,cy-53*k,x+40*k,cy]]);
  }
  if (layer === "sun") return;
  for (let i=0; i<3; i++) {
    const v = y+(i*12+10)*k;
    d.curve([[x-60*k,v],[x-40*k,v-13*k,x-24*k,v+13*k,x,v],
      [x+24*k,v-13*k,x+40*k,v+13*k,x+60*k,v]], coral, 6*k);
  }
}
function tee(s,x,y,k,changed=false) {
  s.art("Sunset club shirt",x,y,k,d=>{
    d.path(navy,[[136,0],[174,17,209,17,244,0],[316,23],[380,104],
      [316,159],[284,126],[284,338],[96,338],[96,126],[64,159],[0,104],[64,23]]);
    d.path("091829",[[96,126],[96,72],[119,155],[102,311],[96,338]]);
    d.path("263D5D",[[284,126],[284,68],[257,154],[278,303],[284,338]]);
    d.path("07101B",[[136,0],[148,64,232,64,244,0],[209,17,174,17,136,0]]);
    d.curve([[125,4],[145,78,237,71,255,4]],"576781",3);
    d.box(180,14,20,12,"FCEBD5");
    d.line(96,326,284,326,"576781",2);
    d.line(9,95,72,149,"576781",2);
    d.line(307,149,371,95,"576781",2);
    sunset(d,190,145,1, "both",changed ? 25:0);
  });
}
function screen(s,x,y,layer,k=1) {
  s.art("Screen "+layer,x,y,k,d=>{
    d.box(7,8,186,158,"BEAC99");
    d.box(0,0,186,158,"CF8749",navy,2);
    d.box(13,13,160,132,navy);
    for(let i=0;i<4;i++) d.dot(6+(i%2)*173,6+Math.floor(i/2)*145,2,navy);
    sunset(d,93,91,1,layer);
  });
}
function printer(s) {
  const {n,ink,a,paper}=s;
  flood(s,paper);
  if(!n || n===7) {
    s.box(0,0,960,481,a);
    s.box(23,23,914,435,paper);
    for (const y of [45,436]) for (const x of [47,913]) {
      s.line(x-8,y,x+8,y,ink,2);
      s.line(x,y-8,x,y+8,ink,2);
    }
    tee(s,66,77,.97);
    s.tag(487,77,432,ink);
    s.title(483,108,433,158,n?52:67,ink,bold,2);
    s.body(488,266,411,102,n?19:21,ink);
    if(n) captions(s,478,379,403,ink,{size:19});
    else {s.dot(504,394,13,gold);s.dot(539,394,13,a);s.dot(574,394,13,ink);}
  } else {
    s.tag(42,26,840,ink);
    s.title(40,51,882,65,44,ink);
    s.body(43,121,857,62,18.5,ink);
    if (n===2) {
      screen(s,96,202,"sun");
      screen(s,387,202,"sea");
      tee(s,674,192,.56);
      for (const x of [334,626]) {
        s.line(x-12,285,x+12,285,ink,4);
        if(x===334)s.line(x,273,x,297,ink,4);
        else s.line(x-12,276,x+12,276,ink,4);
      }
    } else if(n===5) {
      s.art("Screen storage by client",108,198,1,d=>{
        d.box(0,0,744,181,ink);
        for(let i=0;i<8;i++) {
          const x=19+i*89;
          d.box(x,14,80,153,"081729");
          d.box(x+15,20,50,147,"B2794B");
          d.box(x+21,20,38,145,i%2 ? a : gold);
          d.box(x+27,44,26,53,paper);
          for(let j=0;j<=Math.floor(i/2);j++) d.line(x+34,54+j*10,x+46,54+j*10,ink,3);
        }
      });
    } else if (n===1 || n===6) {
      for(const [i,x] of [75,510].entries()) {
        s.box(x,199,375,184,i?gold:a);
        if(n===6 && !i) screen(s,x+95,210,"sun");
        else tee(s,x+94,205,.505,n===6);
      }
    } else {
      s.art("Ten finished shirts",58,196,1,d=>{
        d.box(0,0,844,186,n===3?a:gold);
        for(let i=0;i<10;i++) {
          const x=38+(i%5)*162, y=13+Math.floor(i/5)*84;
          d.box(x,y,113,74,ink);
          d.curve([[x+36,y],[x+44,y+18,x+69,y+18,x+77,y]],"768398",3);
          sunset(d,x+56,y+45,.44);
        }
      });
    }
    s.line(43,403,917,403,ink,1.5);
    captions(s,44,412,872,ink,{size:25});
  }
  s.footer(ink);
}

// Touring cases share the same corner guards and recessed pulls at both scales.
const silver="BDD0E3", charcoal="131A26";
function flightCase(s,x,y,k,paint,name,casters=true) {
  s.art("Flight case "+name,x,y,k,d=>{
    if (casters) for(const cx of [47,265]){
      d.box(cx-10,207,20,27,silver);
      d.dot(cx,237,16,"030A13",silver,4);
      d.dot(cx,237,5,silver);
    }
    d.box(0,0,312,216,silver);
    d.box(10,10,292,196,paint);
    d.box(10,58,292,9,silver);
    d.line(0,68,312,68,charcoal,2);
    for (const cx of [40,272]) {
      d.box(cx-17,39,34,53,silver,charcoal,2);
      d.box(cx-11,48,22,30,charcoal);
      d.box(cx-6,52,12,22,silver);
    }
    for (const cx of [0,281]) for (const cy of [0,185]){
      d.box(cx,cy,31,31,"748DA4");
      d.dot(cx+15.5,cy+15.5,6,silver);
      d.dot(cx+15.5,cy+15.5,2,charcoal);
    }
    d.box(94,131,124,58,silver,charcoal,2);
    d.box(101,138,110,43,charcoal);
    d.curve([[114,149],[114,167],[198,167],[198,149]],silver,8);
    d.box(122,162,68,10,"647D95");
    for(let i=0;i<12;i++) d.dot(41+i*21,211,1.6,charcoal);
  });
  s.text(name,x+67*k,y+76*k,178*k,46*k,25*k,charcoal,{...code,...center});
}
function loadPlan(s, order) {
  const {ink,a}=s;
  s.art("Truck viewed from above",42,200,1,d=>{
    d.box(82,0,692,174,"60768C");
    d.box(93,10,681,154,"09111D");
    d.path(silver,[[0,35],[20,12],[72,12],[72,162],[20,162],[0,139]]);
    d.path(ink,[[7,38],[28,23],[28,151],[7,137]]);
    d.box(37,23,25,128,ink);
    d.box(774,13,100,148,"25354A");
    for(let i=0;i<5;i++) d.line(784+i*19,25,784+i*19,149,"536C82",3);
    d.curve([[800,64],[827,87],[800,110]],a,7);
    d.curve([[824,64],[851,87],[824,110]],a,7);
  });
  order.forEach((name,i)=>flightCase(s,160+217*i,218,.635,
    {RISER:a,LAMPS:"FFA868",CABLES:"94AFFE"}[name],name,false));
  s.label("Truck door",749,375,171,a,right);
}
function loadout(s) {
  const {n,ink,a,paper}=s;
  flood(s,ink);
  if (!n || n===7) {
    s.art("Loading ramp",0,0,1,d=>{
      d.box(0,452,960,6,"4F6478");
      for(let i=0;i<28;i++) d.path(i%2 ? a: "364354",[[21+i*33,465],[39+i*33,465],[28+i*33,480],[10+i*33,480]]);
    });
    flightCase(s,521,132,1.26,a,"RISER");
    s.tag(46,62,454,a,code);
    s.title(42,93,455,148,n?54:68,paper,bold,2);
    s.body(47,258,439,99,21,paper);
    if(n) captions(s,41,372,458,paper,{fontFace:mono,caption:a,size:20,align:"left"});
    else s.label("Crew preview",527,86,332,paper,code);
  } else {
    s.tag(42,22,500,a,code);
    s.title(40,48,887,60,43,paper);
    s.body(42,111,868,69,19,paper);
    if(n===1 || n===2) loadPlan(s,n===1?["RISER","CABLES","LAMPS"]:["CABLES","LAMPS","RISER"]);
    if(n===3) for(let i=0;i<8;i++) {
      const x=46+i*110, hit=i!==2&&i!==6, shade=hit?a:"FFA868";
      s.box(x,210,96,141,"233149");
      s.dot(x+48,270,29,shade);
      if(hit) s.curve([[x+34,270],[x+45,281],[x+62,257]],ink,6);
      else {
        s.line(x+35,257,x+61,283,ink,6);
        s.line(x+61,257,x+35,283,ink,6);
      }
      s.text(hit?"FIRST":"MOVE",x,306,96,24,15,shade,{...code,...center});
    }
    if(n===4 || n===6) {
      flightCase(s,109,202,.7,n===4?a:"FFA868","RISER");
      s.box(406,203,464,158,"263749");
      s.box(406,203,8,158,n===4?a:"FFA868");
      s.label(n===4?"Tour license":"Sequence status",441,224,397,paper,code);
      s.text(n===4?"FULL RUN":"PENDING",437,247,409,75,49,n===4?a:"FFA868",code);
      for(let i=0;i<23;i++)s.box(442+i*16,332,i%3?4:9,12,silver);
    }
    if(n===5) {
      ["LIST","PULL","REVIEW"].forEach((word,i)=>{
        flightCase(s,92+291*i,204,.7,[paper,a,"94AFFE"][i],word);
      });
    }
    s.line(42,405,918,405,"526481",1);
    captions(s,42,413,876,paper,{size:21,fontFace:mono,caption:a});
  }
  s.footer(paper);
}

// A wood sample book. The number of inlay pieces in each proof is countable.
const maple="E9A761", walnut="A95A35", bone="FFF2DC", spruce="17564F";
function rosette(d,x,y,r,count,wood,mapleBand=false,omitLast=false) {
  const k=r/100;
  d.dot(x,y,r,wood,"321E22",1.5*k);
  d.dot(x,y,96*k,bone,"321E22",3*k);
  d.dot(x,y,90*k,spruce);
  if(!mapleBand) {
    const step=2*Math.PI/count;
    for(let i=0;i<count-(omitLast?1:0);i++) {
      const a=step*i-Math.PI/2+step;
      d.path(bone,[rotate(x,y,a,89*k),rotate(x,y,a+step*.43,78*k),
        rotate(x,y,a,67*k),rotate(x,y,a-step*.43,78*k)]);
      d.dot(...rotate(x,y,a,78*k),count>15?2.5*k:4*k,walnut);
    }
  }
  d.dot(x,y,(mapleBand?86:65)*k,wood,"321E22",1.6*k);
  d.dot(x,y,58*k,"160F13","7D391F",2*k);
}
function face(s,x,y,k,wood) {
  s.art("Acoustic body and strings",x,y,k,d=>{
    d.path(wood,[[183,18],[265,1,346,20,331,104],[326,134,293,167,302,198],
      [310,232,373,255,366,332],[357,439,237,451,183,451],[120,451,13,438,3,332],
      [-5,254,57,230,64,198],[75,164,40,132,35,104],[20,22,102,1,183,18]],"54271F",5);
    for(let j=0;j<35;j++) {
      const x=81+6*j;
      d.curve([[x,38],[x+3,166,x-8,236,x+3,337],[x+7,379,x-2,398,x,419]],wood===maple?"D89950":"96472C",1.2);
    }
    d.path("71321F",[[262,224],[262,140,313,235,279,281],[252,318,247,267,262,224]]);
    rosette(d,183,191,81,12,wood);
    d.box(150,0,66,120,"392022");
    for(let i=0;i<7;i++) d.line(150,12+16*i,216,12+16*i,bone,1.2);
    d.dot(183,52,4,bone);
    d.path("422328",[[114,326],[252,326],[252,356],[215,352,183,365],[151,352,114,356]]);
    d.box(141,332,84,6,bone);
    for(let i=0;i<6;i++) {
      const x=158+i*10;
      d.line(x,0,x-4+i*1.6,346,i>2?"FFF2DC":"F4D1A7",1.3);
      d.dot(x-4+i*1.6,346,3,bone);
    }
  });
}
function luthier(s) {
  const {ink,n,a,paper}=s;
  flood(s,paper);
  if(!n||n===7) {
    s.box(0,0,456,482,spruce);
    face(s,39,0,1.02,maple);
    s.tag(499,63,425,a);
    s.line(499,100,914,100,a,1);
    s.title(496,117,425,148,n?49:62,ink,serifBold,2);
    s.body(499,282,402,110,20,ink);
    if(n)captions(s,495,407,433,ink,{size:19,caption:a,align:"left",fontFace:serif});
    else s.text("◇    ◇    ◇",498,399,368,42,23,a,serifBold);
  } else {
    s.tag(45,32,865,a,center);
    s.title(36,54,888,53,42,ink,headline);
    s.body(90,111,780,62,18,ink,center);
    if(n===5) {
      [maple,walnut].forEach((c,i)=>{
        const x=151+i*438;
        s.box(x-91,182,385,216,spruce);
        face(s,x+16,182,.46,c);
      });
    } else if(n===4){
      s.art("Flat inlay strip",54,243,1,d=>{
        d.box(0,0,418,79,maple);
        d.box(0,6,418,67,spruce);
        for(let i=0;i<6;i++){
          const x=34+70*i;
          d.path(paper,[[x,11],[x+28,39],[x,67],[x-28,39]]);
          d.dot(x,39,8,walnut);
        }
      });
      s.art("Circular inlay",698,287,1,d=>rosette(d,0,0,103,12,maple));
    } else {
      for(const i of [0,1]) {
        const wood=n===1&&i?walnut:maple;
        s.art(i?"Second proof":"First proof",60+i*438,180,1,d=>{
          d.box(0,0,401,216,wood);
          for(let j=0;j<22;j++) {
            const x=8+j*18;
            d.curve([[x,0],[x-7,80,x+10,153,x,216]],wood===maple?"D59046":"96472C",1.1);
          }
          rosette(d,200,108,98,n===3&&i===0?24:12,wood,n===2&&!i,n===6&&!i);
        });
      }
    }
    captions(s,42,407,876,ink,{size:25,fontFace:serif,caption:a});
  }
  s.footer(ink);
}

// Orchard promotion. A small fruit on the bottle doubles as a checkout token.
const leaf="203C23", limeade="C7EB44", blush="FEA6C4";
function pear(d,x,y,k,skin=limeade) {
  const points=a=>a.map(row=>row.map((v,i)=>(i%2?y:x)+v*k));
  d.path(skin,points([[56,23],[25,23,36,54,16,78],[-17,120,7,159,56,159],
    [105,159,129,120,96,78],[75,53,86,23,56,23]]),leaf,3*k);
  d.curve(points([[55,32],[55,18,64,9,73,5]]),leaf,6*k);
  d.path(leaf,points([[55,24],[32,29,22,20,17,1],[36,0,52,2,55,24]]));
  d.curve(points([[33,81],[21,97,12,112,22,130]]),"FFFEE9",6*k);
  for(const [u,v] of [[78,122],[90,108],[81,103],[68,133],[88,128],[72,112]])
    d.dot(x+u*k,y+v*k,1.5*k,leaf);
}
function bottle(s,x,y,k) {
  s.art("Orchard bottle",x,y,k,d=>{
    d.path("F6D242",[[51,33],[119,33],[119,72],[119,101,162,99,163,147],[163,348],
      [163,366,146,368],[24,368],[7,366,7,348],[7,147],[7,99,51,101,51,72]],leaf,5);
    d.box(48,8,74,32,leaf);
    for(let i=0;i<9;i++) d.line(53+i*8,13,53+i*8,33,"6A9566",2);
    d.line(53,61,116,61,leaf,3);
    d.curve([[29,143],[29,114,66,123,66,77]],"FFF6CA",9);
    d.box(9,156,152,163,"FFFBDF",leaf,3);
    pear(d,45,177,.74);
    d.line(30,342,141,342,"E19928",6);
  });
}
function cup(s,x,y,k) {
  s.art("Taster cup",x,y,k,d=>{
    d.path("FFFBE2",[[0,24],[151,24],[133,163],[121,182,30,182,18,163]],leaf,4);
    d.oval(75.5,24,75.5,22,"FFFBE2",leaf,4);
    d.oval(75.5,28,61,13,"F6CE4C");
    pear(d,43,57,.59);
  });
}
function orchard(s) {
  const {n,ink,a,paper}=s;
  flood(s,n===0?blush:paper);
  if(!n||n===7) {
    s.box(0,344,960,139,a);
    s.tag(50,65,513,ink);
    s.title(45,97,530,119,n?50:75,ink,serifBold);
    s.body(51,215,427,106,22,ink);
    s.oval(695,428,195,24,leaf);
    bottle(s,640,20,1.11);
    s.art("Ripe pear",537,241,1.18,d=>pear(d,0,0,1));
    cup(s,778,308,.674);
    if(n)captions(s,38,375,460,ink,{size:20});
    else s.text("Fresh from the orchard",50,386,412,56,28,ink,italic);
  } else {
    s.box(0,0,304,483,ink);
    s.tag(36,35,250,a);
    s.title(33,77,251,154,37,paper,serifBold);
    s.body(36,244,235,183,18,paper);
    if(n===3) {
      // Each card is independent so a presenter can change the tracked set.
      for(let i=0;i<40;i++) {
        s.art("Pear coupon",341+59*(i%10),40+80*Math.floor(i/10),.395,
          d=>pear(d,0,0,1,i<10?blush:a));
      }
      s.label("Pink cards returned with juice",328,353,604,ink,center);
    } else if (n===2 || n===5) {
      s.box(325,55,610,287,n===2?a:blush);
      if (n===2) cup(s,353,129,.93);
      bottle(s,569,75,.68);
      s.art("Return card",763,119,1.12,d=>pear(d,0,0,1,n===2?blush:a));
      if(n===5) {
        s.art("Invitation",343,142,1,d=>{
          d.box(0,0,164,113,paper,ink,3);
          d.curve([[0,0],[82,70],[164,0]],ink,3);
          d.dot(82,68,15,ink);
        });
      }
    } else if(n===4) {
      for(let i=0;i<3;i++)cup(s,368+i*185,75,.96);
      s.box(354,279,550,40,ink);
      s.box(354,279,550*90/140,40,blush);
      s.label("Host",372,288,220,ink);
      s.label("Supplies",739,288,153,paper,center);
    } else {
      s.dot(628,203,176,n===6?a:blush);
      bottle(s,555,44,.85);
      if(n===1) cup(s,719,228,.78);
      else {
        s.box(756,153,130,171,paper,ink,3);
        s.text("?",758,151,124,167,96,ink,headline);
      }
    }
    captions(s,319,400,627,ink,{size:20,caption:ink,fontFace:serif});
  }
  s.footer(ink);
}

// The station is a movable, unglazed viewing frame on a shared garden path.
const pollen="FFBD27", petal="5074D0", grass="197158", sky="D0F2F0";
function bloom(d,x,y,r,fill) {
  d.line(x,y,x,y+r*1.55,grass,r*.09);
  d.path(grass,[[x,y+r*1.45],[x-.12*r,y+r*.77,x-.79*r,y+r*.97],[x-.66*r,y+r*1.44,x,y+r*1.45]]);
  for(let i=0;i<11;i++){
    const angle=i*360/11;
    d.oval(...rotate(x,y,angle*Math.PI/180,.65*r),.4*r,.22*r,fill,null,0,angle);
  }
  d.dot(x,y,r*.45,"84443B");
  for(let i=0;i<9;i++) d.dot(...rotate(x,y,i*2*Math.PI/9,.27*r),.047*r,pollen);
  d.dot(x,y,.07*r,pollen);
}
function bee(s,x,y,k) {
  s.art("Bumblebee",x,y,k,d=>{
    const c="192D43";
    d.oval(60,40,25,44,white,c,3,-38);
    d.oval(91,39,24,42,white,c,3,20);
    d.curve([[73,62],[40,9]],"94D8DF",4);
    d.path(c,[[34,71],[1,93],[36,105]]);
    d.oval(78,89,61,43,pollen,c,4);
    for (const px of [40,75]) {
      const t=px===40?56:47;
      d.path(c,[[px,t],[px+14,t-6],[px+8,71,px+9,108,px+14,178-t+5],[px,178-t],
        [px-6,107,px-6,71,px,t]]);
    }
    d.dot(127,87,35,c);
    d.dot(141,79,7,white);
    d.dot(143,79,3,c);
    d.oval(126,95,6,4,"FF987D");
    d.curve([[121,57],[117,38,128,31]],c,3);
    d.curve([[136,56],[143,41,153,41]],c,3);
    d.dot(128,31,5,c);d.dot(153,41,5,c);
    for(const px of [66,89,109])d.curve([[px,123],[px-4,139],[px+5,139]],c,4);
  });
}
function windowFrame(s,x,y,k,scene) {
  s.art("View through frame",x,y,k,d=>{
    const rail="D89158";
    d.box(0,0,280,175,sky);
    d.box(0,139,280,36,"96D392");
    bloom(d,139,81,59,pollen);
    if(scene==="bend") bloom(d,76,109,42,petal);
    if(scene==="leaf")d.path(grass,[[36,165],[36,81,142,19,240,23],[216,135,150,170,36,165]]);
    if(scene==="leaf")d.line(54,157,204,49,"7BCB98",4);
    d.box(0,0,280,13,rail);
    d.box(0,162,280,13,rail);
    for(const u of [0,267]){
      d.box(u,0,13,175,rail);
      d.dot(u+6,6,2.4,s.ink);d.dot(u+6,168,2.4,s.ink);
    }
  });
}
function pollinators(s) {
  const {ink,n,paper}=s;
  flood(s,paper);
  if(!n||n===7) {
    s.art("School garden",0,0,1,d=>{
      d.path("ABDF99",[[0,402],[275,307,369,479,593,399],[800,318,900,370,960,354],[960,485],[0,485]]);
      bloom(d,660,269,132,pollen);
      bloom(d,858,373,71,petal);
      bloom(d,473,409,46,"FF8968");
      for(let i=0;i<15;i++){
        const x=478+i*30;
        d.path(grass,[[x-9,485],[x-14,462-(i%3)*11],[x+1,476],[x+14,451],[x+10,485]]);
      }
    });
    bee(s,734,37,.98);
    s.tag(45,47,511,ink);
    s.title(42,91,505,140,n?49:56,ink,bold,n?2:3);
    s.body(46,247,449,91,20,ink);
    if(n)captions(s,37,391,414,ink,{size:18});
    else s.curve([[488,152],[555,54,625,126,722,122]],ink,2);
  } else {
    s.box(0,0,960,118,ink);
    s.tag(42,13,800,paper);
    s.title(40,40,890,65,42,white);
    s.body(43,125,866,65,18.5,ink);
    if(n===1||n===3) {
      if(n===1) {
        s.art("Near and far",0,0,1,d=>{
          bloom(d,263,275,73,pollen);bloom(d,700,270,47,petal);
        });
        bee(s,344,209,.53);
      } else {
        windowFrame(s,120,207,1,"bend");windowFrame(s,558,207,1,"straight");
        for(let i=0;i<2;i++)for(let j=0;j<5;j++)s.dot(195+i*438+j*33,398,7,j<(2+i*2)?grass:paper,grass,2);
      }
    } else if(n===2||n===6) {
      windowFrame(s,119,199,1.15,n===2?"straight":"leaf");
      if(n===2) s.art("Marker sign",563,212,1,d=>{
        d.box(111,94,17,91,"AE6738");
        d.box(0,0,239,122,"FFF9DB",ink,3);
        bloom(d,120,47,38,pollen);
      });
      else windowFrame(s,542,199,1.15,"straight");
    } else {
      windowFrame(s,54,211,.94,"straight");
      if(n===4){
        s.box(377,247,206,93,"FFF9DB",ink,3);
        s.text("GOLD BLOOM",379,252,202,85,21,ink,centered);
        s.box(697,222,153,143,white,ink,2);
        for(let i=0;i<3;i++) s.line(719,246+20*i,828,246+20*i,ink,3);
        s.text("$60*",699,301,148,54,32,ink,centered);
      } else {
        bee(s,397,224,1);
        s.art("Class notes",708,209,1,d=>{
          d.box(0,0,133,179,white,ink,2);
          d.box(34,-5,65,15,ink);
          bloom(d,66,61,34,pollen);
          for(let j=0;j<3;j++)d.line(20,129+13*j,111,129+13*j,ink,2);
        });
      }
    }
    captions(s,42,414,876,ink,{size:21});
  }
  s.footer(ink);
}

// Each bakery counter is one invoice unit. A dotted ring is forgone revenue.
const grape="8744D9", crust="F9B146";
function bagel(s,x,y,r,fill,ground) {
  s.art(fill?"Bagel counter":"Revenue gap",x,y,r/100,d=>{
    if(!fill){
      for(let j=0;j<24;j++)d.dot(...rotate(0,0,j*Math.PI/12,96),4,"9977AB");
      return;
    }
    const base=fill===crust?"933F0F":"461258";
    d.oval(0,5,98,94,base,s.ink,3);
    d.oval(0,-4,98,91,fill,s.ink,3);
    for(let j=0;j<27;j++) {
      const a=j*2*Math.PI/27;
      const [cx,cy]=rotate(0,-4,a,49+(j%3)*13);
      d.oval(cx,cy,7,2.6,"FFF5D9",null,0,(j*115)%180);
    }
    d.oval(0,0,32,28,base,s.ink,2);
    d.oval(0,5,29,21,ground);
    d.curve([[-62,-46],[-49,-64,-32,-73,-6,-74]],fill===crust?"FFE2AB":"C59CF3",5);
  });
}
function bakery(s) {
  const {ink,n,a,paper}=s;
  flood(s,paper);
  if(!n||n===7){
    s.box(0,0,960,484,ink);
    for(let j=0;j<4;j++) {
      for(const x of [0,728]) {
        const y=64+111*j;
        bagel(s,x+62,y,45,j%2?grape:crust,ink);
        bagel(s,x+167,y,45,j%2?crust:grape,ink);
      }
    }
    s.tag(230,54,500,paper,center);
    s.title(229,114,502,151,n?47:66,crust,centered,n?3:2);
    s.body(267,282,426,91,20,paper,center);
    if(n) captions(s,246,394,468,white,{size:20,caption:crust});
    else s.label("Wholesale division",280,408,400,paper,{...code,...center});
  } else {
    s.box(0,0,960,50,ink);
    s.tag(42,14,604,paper,code);
    s.label("Bakery accounts",645,14,270,crust,{...code,...right});
    s.title(40,64,882,59,41,ink);
    s.body(43,122,865,68,18.5,ink);
    if(n>=2 && n<=4) {
      const dock=n===2?5:n===3?6:4;
      s.box(43,204,874,172,white,ink,2);
      for(let i=0;i<10;i++)bagel(s,101+84*i,273,36,i<dock?crust:n===4&&i>=8?null:a,white);
      s.line(59,327,900,327,"D5BCEB",1.5);
      s.label("Gold / Dock Café",70,339,270,ink);
      s.label("Purple / Other cafés",342,339,290,ink,center);
      s.label(n===4?"Dotted / Gap":"$100* per bagel",640,339,250,ink,right);
    } else if(n===1) {
      for(let i=0;i<5;i++) {
        bagel(s,108+(i%3)*75+(i>=3?325:0),273,33,crust,paper);
        bagel(s,695+51*i,273,23,crust,paper);
      }
      s.text("+",308,236,92,70,48,ink,centered);
      s.text("=",550,236,136,70,48,ink,centered);
      s.label("East",72,333,224,ink,center);
      s.label("West",401,333,148,ink,center);
      s.label("Combined",674,333,260,ink,center);
    } else if(n===5) {
      s.box(100,212,327,165,"D9A077",ink,3);
      s.box(109,221,309,147,white,ink,2);
      for(let i=0;i<6;i++)bagel(s,172+i%3*92,255+75*Math.floor(i/3),34,i%2?a:crust,white);
      s.box(560,203,286,187,white,ink,2);
      s.label("Route orders",582,221,244,ink,code);
      for(let i=0;i<4;i++) {
        s.box(583,261+i*27,13,13,null,ink,1.5);
        s.line(609,267+i*27,819,267+i*27,ink,1.5);
      }
    } else {
      ["DOCK WEST","NEW PAYER?"].forEach((v,i)=>{
        const x=90+i*436;
        s.box(x,210,340,152,white,ink,2);
        s.text(v,x+25,233,290,46,27,ink,code);
        for(let j=0;j<30;j++)s.box(x+26+j*7,305,j%4?2:5,31,ink);
        if(i)s.text("?",x+254,269,77,76,53,a,centered);
      });
    }
    captions(s,42,405,876,ink,{caption:"6222A6",size:26,fontFace:mono});
  }
  s.footer(ink);
}

// Read-aloud lesson. The speech and the speaker tag are separate text objects.
const jam="CE2F3D", violet="2C214B", melon="F6997C", cream="FFF8E9";
function mouse(s,x,y,k) {
  s.art("Moss the mouse",x,y,k,d=>{
    d.curve([[101,123],[16,100,69,176,21,167],[9,165,9,151,18,146]],violet,6);
    d.oval(133,120,60,43,"9486D4",violet,4);
    d.dot(126,60,44,"9486D4",violet,4);
    d.dot(126,60,29,melon);
    d.path("BDB6EF",[[149,47],[226,38,193,87,253,91],[213,157,130,139,129,89]],violet,4);
    d.dot(124,76,38,"BDB6EF",violet,4);
    d.dot(124,76,23,"FB9DAB");
    d.dot(192,78,8,violet);
    d.dot(194,75,2,white);
    d.dot(250,91,10,violet);
    d.oval(185,102,10,6,melon);
    d.curve([[206,105],[211,112,220,107]],violet,3);
    d.line(220,95,243,114,violet,2);
    d.line(221,95,251,106,violet,2);
    for(const px of [99,156])d.oval(px,160,18,7,melon,violet,3);
  });
}
function cat(s,x,y,k,awake) {
  s.art("Cat",x,y,k,d=>{
    d.path(melon,[[14,80],[28,0],[85,34],[136,34],[189,0],[205,80],
      [244,169,-23,169,14,80]],violet,4);
    d.path(jam,[[30,56],[36,19],[68,41]]);
    d.path(jam,[[154,42],[181,19],[189,55]]);
    for(const cx of [68,150]) {
      if(awake) {
        d.oval(cx,80,16,20,cream,violet,3);
        d.oval(cx,80,6,15,violet);
      } else d.curve([[cx-16,79],[cx,97,cx+16,79]],violet,4);
    }
    d.path(violet,[[99,92],[119,92],[109,103]]);
    d.curve([[90,104],[99,115,109,103],[119,115,128,104]],violet,3);
    for(let i=-1;i<=1;i++){
      d.line(45,103,0,103+i*11,violet,2);
      d.line(174,103,219,103+i*11,violet,2);
    }
  });
}
function speech(s) {
  const {n,ink,a,paper}=s;
  flood(s,paper);
  if(!n||n===7) {
    s.tag(36,28,888,ink,center);
    s.text("“",48,8,150,199,196,a,headline);
    s.text("”",756,8,149,199,196,a,headline);
    s.title(145,80,670,106,n?52:75,ink,headline);
    s.body(212,191,536,79,21,ink,center);
    s.line(38,456,922,456,ink,3);
    mouse(s,58,284,1.01);
    cat(s,650,302,1.06,!!n);
    if (n) {
      s.pair(0,338,280,288,ink,{fontFace:serif,align:"center"});
      s.pair(1,338,369,288,ink,{fontFace:serif,align:"center"});
    } else {
      s.text("Tiptoe!",293,269,287,90,48,a,{...italic,...center,bold:true});
    }
  } else {
    s.tag(46,28,855,ink);
    s.title(42,58,876,65,48,ink,serifBold);
    s.body(46,124,858,69,19,ink);
    if(n===3) {
      [0,1].forEach(i=>{
        const y=221+i*117;
        s.box(50,y,853,99,i?ink:cream);
        s.label(s.page.items[i][0],71,y+38,168,i?paper:a);
        s.text(s.page.items[i][1],255,y+8,618,80,42,i?white:ink,serifBold);
      });
    } else {
      const speakerFirst=n===5;
      for(const i of [0,1]){
        const x=44+442*i, spoken=i===(speakerFirst?1:0);
        s.box(x,217,426,124,spoken?cream:ink);
        s.pair(i,x+8,230,410,spoken?ink:white,{
          size:n===1?31:40,align:"center",caption:spoken?a:paper,gap:29,fontFace:serif
        });
        if(spoken) s.path(cream,[[x+208,328],[x+263,328],[x+245,366]]);
      }
      if(n===6) {
        cat(s,220,363,.87,true);
        mouse(s,593,359,.74);
      } else {
        mouse(s,speakerFirst?575:148,358,.75);
        if(n===1) cat(s,594,370,.77,false);
        else {
          const x=speakerFirst?185:631;
          s.text("“  ”",x,364,140,103,84,a,headline);
        }
      }
    }
  }
  s.footer(ink);
}

// Each shot keeps the start marker fixed relative to the end of the hull.
// The short vertical stroke marks the start and the filled disk the end.
const sea="1B5964", vermilion="E8442B", sailcloth="F7F0E2";
function sailboat(s,x,y,k,left=false) {
  s.art("Sailing boat",x,y,k,d=>{
    const p=nodes=>nodes.map(row=>row.map((v,i)=>i%2||!left?v:310-v));
    d.path(s.ink,p([[6,183],[39,217],[240,217],[305,183]]));
    d.path(white,p([[21,193],[290,193],[274,201],[29,201]]));
    d.path(white,p([[97,175],[157,13],[157,175]]));
    d.path(vermilion,p([[168,13],[168,175],[283,175],[259,100,229,50,168,13]]));
    d.path("F59056",p([[177,43],[177,164],[243,164]]));
    d.path(s.ink,p([[160,0],[164,0],[164,187],[160,187]]));
    d.path(s.ink,p([[55,176],[125,176],[125,186],[49,186]]));
    d.path(vermilion,p([[159,2],[119,13],[159,22]]));
  });
}
function shot(s,x,y,dir) {
  s.art("Shot matte",x,y,1,d=>{
    d.box(0,0,425,189,s.ink);
    d.box(8,9,409,111,"B8D9DB");
    d.dot(88,45,23,sailcloth);
    d.box(8,120,409,30,sea);
    for(let j=0;j<9;j++)d.line(17+j*43,130+(j%3)*6,42+j*43,130+(j%3)*6,"6CB5B7",2);
  });
  const end=dir===0?212:dir>0?307:114;
  const start=dir===0?212:dir>0?114:307;
  sailboat(s,x+end-75,y+21,.5,dir<0);
  s.line(x+start,y+169,x+end,y+169,sailcloth,2);
  s.line(x+start,y+159,x+start,y+179,sailcloth,3);
  s.dot(x+end,y+169,6,"FFA06D");
  if(dir)s.path("FFA06D",[[x+end,y+169],[x+end-12*dir,y+160],[x+end-12*dir,y+178]]);
}
function cinema(s) {
  const {ink,n,paper}=s;
  flood(s,ink);
  if(!n||n===7) {
    s.art("Coast",0,0,1,d=>{
      d.box(0,76,960,292,paper);
      d.box(0,326,960,91,sea);
      d.dot(789,152,47,"F4B558");
      d.path("A3C9C9",[[413,326],[534,267],[582,290],[640,258],[747,326]]);
      for(let i=0;i<12;i++) {
        const x=19+76*i;
        d.line(x,355+(i%3)*16,x+45,355+(i%3)*16,"8AC1C2",2);
      }
    });
    s.tag(45,26,858,paper,code);
    s.title(41,94,541,117,n?46:61,ink,serifBold,n?3:0);
    s.body(45,214,449,91,19.5,ink);
    sailboat(s,509,93,1.18);
    if(n)captions(s,47,428,870,paper,{size:19,caption:"FFAD78",gap:20,align:"left"});
    else {
      s.label("Start mark",43,445,160,paper,code);
      s.line(182,456,437,456,paper,2);
      s.line(182,446,182,466,paper,3);
      s.dot(437,456,6,"FFAD78");
      s.label("End position",465,445,219,paper,code);
    }
  } else {
    s.tag(44,19,617,"FFAC79",code);
    s.title(42,41,878,63,43,paper,serifBold);
    s.body(45,104,857,66,18.5,paper);
    if(n===3) {
      for(let i=0;i<8;i++){
        const x=42+i*111;
        s.box(x,220,99,142,i<5?paper:i<7?"FFAC79":"91BDC3");
        for(let j=0;j<2;j++){
          const dir=i===7&&j ? 0 : (i>=5 && j ? -1 : 1);
          const y=259+63*j;
          if(dir) {
            s.line(x+19,y,x+80,y,ink,5);
            const ex=x+(dir>0?82:17);
            s.path(ink,[[ex,y],[ex-dir*19,y-15],[ex-dir*19,y+15]]);
          } else s.dot(x+50,y,8,ink);
        }
      }
      s.label("Arrows show movement in shot order",45,373,870,paper,center);
    } else if (n===5) {
      for(let j=0;j<3;j++) {
        const x=48+j*293;
        s.box(x,199,269,182,paper);
        s.text(["A","B","A / B"][j],x+14,204,241,51,25,ink,code);
        for(let m=0;m<3;m++){
          s.line(x+17,259+m*36,x+252,259+m*36,"CDBFA9",1);
          const different=(j===1&&m===1);
          const v=j===2?["Agree","Replay","Agree"][m]:different?"Reversed":m===2?"Unclear":"Same";
          s.text(v,x+18,260+m*36,205,33,18,ink,code);
          s.dot(x+235,277+m*36,6,different||j===2&&m===1?vermilion:sea);
        }
      }
    } else {
      shot(s,43,181,1);
      if(n===1){
        s.box(498,190,409,141,"B8D9DB");
        s.text("?",498,189,409,141,87,ink,headline);
      } else shot(s,490,181,n===4?-1:n===6?0:1);
      s.box(478,180,2,190,"F08A64");
      s.label("Line begins at the upright mark and ends at the dot",45,377,870,paper,center);
    }
    captions(s,43,416,874,paper,{size:23,caption:"FFAC79",fontFace:serif});
  }
  s.footer(paper);
}

// Patient words, time and activity stay together. No value is interpolated
// between a recalled answer and the answer given during the visit.
const teal="165F70", scarlet="A73245", mist="E2F3EF";
function room(s,x,y,k,night) {
  s.art(night?"The recalled evening":"The interview chair",x,y,k,d=>{
    const bg=night?s.ink:mist;
    d.box(0,0,301,251,bg);
    d.box(142,22,127,103,night?"293E59":"A9DADB",night?mist:teal,3);
    if(night) {
      d.dot(234,54,20,"FFDF99");d.dot(226,47,20,"293E59");
      for(const [x,y] of [[160,44],[189,62],[243,96]]) d.dot(x,y,2.3,white);
    } else d.dot(233,58,20,"FCBD58");
    d.line(205,23,205,125,night?mist:teal,3);
    d.line(142,78,269,78,night?mist:teal,3);
    d.box(0,218,301,33,night?"456476":"ABD5CC");
    d.box(22,71,99,8,night?mist:teal);
    for(let i=0;i<5;i++) {
      const h=[31,42,39,46,32][i];
      d.box(29+i*17,71-h,14,h,[scarlet,"D19959",teal,"F47560","679F8F"][i]);
      d.box(31+i*17,60,10,2,white);
    }
    d.box(77,198,11,32,"623B37");
    d.box(220,198,11,32,"623B37");
    d.path(night?"4D7888":teal,[[69,189],[69,120],[69,83,99,83],[206,83],
      [238,83,238,125],[238,189]]);
    d.box(62,162,181,48,night?"6895A2":"488B8B");
    d.box(84,166,135,23,"92C6BC");
    d.box(45,146,38,62,"387678");d.box(223,146,38,62,"387678");
    d.oval(64,146,19,10,"5C9990");d.oval(242,146,19,10,"5C9990");
    if(night) {
      d.path("FF805E",[[123,139],[154,146],[189,139],[189,160],[154,166],[123,160]]);
      d.line(154,146,154,166,white,2);
    } else d.path("F5AF81",[[118,116],[165,116],[173,163],[126,163]]);
  });
}
function history(s) {
  const {ink,n,paper,a}=s;
  flood(s,white);
  s.box(0,0,960,9,a);
  if(!n||n===7){
    s.tag(42,49,865,a);
    s.title(39,80,886,79,n?44:58,ink,serifBold);
    s.body(43,166,870,65,19,ink);
    room(s,40,249,.91,false);room(s,645,249,.91,true);
    s.box(314,249,331,228,paper);
    if(n) {
      s.pair(0,339,284,285,ink,{caption:teal,size:22});
      s.pair(1,339,375,285,ink,{caption:teal,size:22});
    } else {
      s.label("Now",343,279,100,ink);
      s.label("Last night",469,279,144,ink,right);
      s.text("?",357,300,240,136,91,scarlet,headline);
      s.label("Time of the original note",330,425,296,ink,center);
    }
  } else {
    s.tag(45,44,438,a);
    s.label("Fictional case",663,44,250,a,right);
    s.title(41,80,873,68,44,ink,serifBold);
    s.body(45,152,865,72,19,ink);
    const unknown=n===1 || n===6;
    if(n===4||n===5) {
      room(s,44,249,.87,false);
      room(s,652,249,.87,true);
      s.box(318,249,324,218,paper);
      s.pair(0,344,279,273,ink,{size:23,caption:a});
      s.line(344,360,612,360,"ABC8C3",1.3);
      s.pair(1,344,381,273,ink,{size:23,caption:a});
    } else {
      if(unknown) {
        s.art("Undated intake slip",59,253,1,d=>{
          d.box(10,11,298,208,"A9D7D0");
          d.box(0,0,298,208,paper,a,1.6);
          d.box(81,-8,136,25,a);
          for(let j=0;j<5;j++)d.line(22,45+j*31,132,45+j*31,a,2);
        });
        s.text("?",211,276,134,152,86,scarlet,headline);
      } else room(s,49,244,.93,n===3);
      s.line(415,250,415,464,a,2);
      s.pair(0,451,257,431,ink,{fontFace:serif,size:31,caption:a});
      s.line(452,353,900,353,"AECBC5",1.6);
      s.pair(1,451,375,431,ink,{fontFace:serif,size:31,caption:unknown?scarlet:a});
    }
  }
  s.footer(ink,"Fictional case for discussion");
}

// The rabbit is drawn as paths, including the whiskers and the old matte.
// Its left ear can retain a fringe independently of the rest of the mask.
const mint="00E4C1", plum="8964EE", pink="FF5E99", shade="131526";
function bunny(s,x,y,k,mode="intact") {
  s.art("Rabbit "+mode,x,y,k,d=>{
    d.oval(102,88,35,92,white,mode==="fringe"?pink:shade,mode==="fringe"?13:3,-15);
    d.oval(192,88,35,92,white,shade,3,14);
    d.oval(102,89,18,68,"FFB7C9",null,0,-15);
    d.oval(192,89,18,68,"FFB7C9",null,0,14);
    d.path(white,[[90,149],[109,130,179,126,202,145],[241,163,266,226,231,254],
      [211,277,86,282,59,250],[28,220,49,167,90,149]],shade,3);
    for(const cx of [101,193]){
      d.oval(cx,205,10,15,shade);d.dot(cx+3,199,3.2,white);
      d.oval(cx,231,11,6,"FFB2BC");
    }
    d.path(pink,[[133,213],[133,204,161,204,161,213],[147,226]],shade,2);
    d.curve([[124,227],[134,241,147,224],[159,241,170,226]],shade,3);
    if(mode!=="missing") for(const i of [-1,0,1]) {
      d.curve([[73,222+7*i],[38,219+17*i,2,221+29*i]],shade,3.5);
      d.curve([[221,222+7*i],[256,219+17*i,292,221+29*i]],shade,3.5);
    }
  });
}
function target(s,x,y,w,h,color) {
  s.art("Review bounds",x,y,1,d=>{
    for (const u of [0,w]) for(const v of [0,h])
      d.curve([[u+(u?-18:18),v],[u,v],[u,v+(v?-18:18)]],color,3);
  });
}
function rabbit(s) {
  const {ink,n,paper,a}=s;
  flood(s,ink);
  if(!n || n===7) {
    s.box(463,0,497,482,plum);
    for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2===0)
      s.box(463+i*62,60*j,62,60,"997BFF");
    target(s,494,29,436,417,a);
    bunny(s,520,57,1.3);
    s.tag(42,63,419,a,code);
    s.title(40,102,408,155,n?54:62,white,bold,2);
    s.body(44,270,381,117,20,paper);
    if(n)captions(s,44,409,404,white,{align:"left",size:19,caption:a,fontFace:mono});
    else s.label("Review mode   /   Cutout",43,415,404,a,code);
  } else {
    s.tag(42,20,545,a,code);
    s.label("Mask inspection",582,20,336,paper,{...code,...right});
    s.title(40,45,881,60,40,white);
    s.body(43,108,866,66,18.5,paper);
    if(n===3) {
      for(let i=0;i<12;i++) {
        const x=45+i%6*146, y=185+Math.floor(i/6)*108;
        const bad=[4,7,10].includes(i);
        s.box(x,y,134,99,bad?"FFC3D9":a);
        bunny(s,x+19,y+8,.31,bad?"missing":"intact");
        s.box(x+111,y+5,18,18,ink);
        s.text(bad?"!":"+",
          x+111,y+4,18,19,15,bad?"FFC3D9":a,{...code,...center});
      }
    } else if (n===5) {
      for(const [i,color] of [paper,plum,mint].entries()){
        const x=45+i*294;
        s.box(x,186,279,204,color);
        bunny(s,x+44,202,.643);
        if(i===0) target(s,x+29,315,222,61,ink);
        if(i===2) {
          s.dot(x+239,223,24,ink);
          s.curve([[x+226,222],[x+236,233],[x+252,212]],mint,5);
        }
      }
    } else {
      for(let j=0;j<2;j++){
        const x=45+j*440, color=n===4?a:j===0?plum:a;
        const mode=n===1&&j?"missing":n===4&&!j?"fringe":"intact";
        s.box(x,183,425,212,color);
        if(n===6&&j===0) {
          s.box(x,183,144,212,ink);
          s.box(x+283,183,142,212,ink);
          bunny(s,x+117,196,.66,mode);
          s.box(x+90,183,54,212,ink);
          s.box(x+283,183,54,212,ink);
          target(s,x+144,183,139,212,pink);
        } else {
          bunny(s,x+117,196,.66,mode);
          if(n===4)target(s,x+135,189,87,106,ink);
          if(n===1)target(s,x+96,311,236,68,ink);
        }
      }
    }
    captions(s,42,411,876,paper,{caption:a,size:21,fontFace:mono});
  }
  s.footer(paper);
}

// Balloon patch. The border is laid with individual radial stitches.
// A heavy proof and a simplified pocket-size patch use independent pieces.
const aubergine="3C174A", thread="FF9660", linen="FFF1E6", lake="66D1C5";
function envelope(d,x,y,k,stage="stitch",basket="striped") {
  const nodes=arr=>arr.map(row=>row.map((v,i)=>(i%2?y:x)+k*v));
  const outline=[[0,-75],[49,-75,81,-35,67,6],[58,33,37,49,19,72],[-19,72],
    [-37,49,-58,33,-67,6],[-81,-35,-49,-75,0,-75]];
  d.path(stage==="outline"?null:thread,nodes(outline),aubergine,k*3);
  if(stage!=="outline"){
    d.path("DD365D",nodes([[0,-75],[40,-73,62,-8,15,71],[-15,71],[-62,-8,-40,-73,0,-75]]));
    d.path("FFCE52",nodes([[0,-75],[16,-56,22,-3,7,71],[-7,71],[-22,-3,-16,-56,0,-75]]));
    if(stage==="stitch") {
      for(let i=0;i<16;i++){
        const t=i*7-54;
        const offset=12-Math.pow((t+15)/24,2);
        d.line(x-k*offset,y+t*k,x+k*offset,y+(t-2)*k,linen,k*1.55);
      }
      for(const side of [-1,1]) {
        d.curve(nodes([[0,-74],[40*side,-73,62*side,-8,15*side,71]]),aubergine,1.4*k);
        for(let i=0;i<12;i++) {
          const t=i*7-44;
          const u=54-(t+20)**2/235;
          d.line(x+side*k*(u-3),y+(t-2)*k,x+side*k*(u+5),y+(t+2)*k,linen,1.8*k);
        }
      }
    }
  }
  d.line(x-14*k,y+71*k,x-10*k,y+86*k,aubergine,2*k);
  d.line(x+14*k,y+71*k,x+10*k,y+86*k,aubergine,2*k);
  const top=basket==="crowded"?73:86;
  d.path(aubergine,nodes([[-16,top],[16,top],[12,107],[-12,107]]));
  if(basket!=="solid") for(let j=top+4;j<106;j+=basket==="crowded"?3:6)
    d.line(x-11*k,y+j*k,x+11*k,y+j*k,thread,1.6*k);
}
function patch(s,x,y,k,basket="striped",pale=false) {
  s.art("Balloon patch "+basket,x,y,k,d=>{
    const border=pale?"F7E0CC":aubergine;
    d.dot(0,0,148,border);
    d.dot(0,0,135,lake);
    rays(d,0,0,108,136,10,pale?linen:"996181",3);
    d.dot(0,0,128,null,border,2.2);
    d.dot(0,-29,81,"FFDA8A");
    for(const side of [-1,1]){
      const dx=side*80, dy=side===-1?15:44;
      d.dot(dx,dy,18,linen);
      d.dot(dx-17,dy+4,12,linen);
      d.dot(dx+16,dy+3,13,linen);
      d.box(dx-17,dy,35,16,linen);
    }
    envelope(d,0,-16,1,"stitch",basket);
    for(let i=0;i<5;i++)d.line(-24+i*12,106,-18+i*12,106,aubergine,2.4);
  });
}
function balloon(s) {
  const {ink,n,paper,a}=s;
  flood(s,n===0||n===7?ink:paper);
  if(!n||n===7) {
    s.tag(40,50,448,a);
    s.title(39,94,429,158,n?54:65,paper,serifBold,2);
    s.body(44,270,413,113,20,paper);
    s.dot(705,248,225,"632C64");
    patch(s,705,248,1.39);
    if(n)captions(s,44,404,416,paper,{size:19,align:"left",caption:a});
    else for(let i=0;i<5;i++) {
      const x=46+i*66;
      s.art("Embroidery skein",x,395,1,d=>{
        d.box(0,0,47,56,paper);
        for(let j=0;j<13;j++)d.line(0,10+j*3,47,10+j*3,[a,"DD365D","FFCE52",lake,"9762AD"][i],2.75);
      });
    }
  } else {
    s.tag(44,21,868,ink,center);
    s.title(35,46,890,57,41,ink,headline);
    s.body(89,110,782,64,18.5,ink,center);
    if(n===4) {
      ["outline","panels","stitch"].forEach((mode,i)=>{
        s.art("Envelope "+mode,190+i*290,267,1,d=>{
          d.dot(0,20,106,"FADCC0");
          envelope(d,0,0,1.04,mode);
        });
      });
    } else if(n===5) {
      s.art("Festival tote",153,186,1,d=>{
        d.curve([[50,81],[50,-4,165,-4,165,81]],ink,13);
        d.box(0,55,215,160,"58B6AD",ink,3);
        d.box(15,155,185,53,lake,ink,2);
        for(let i=0;i<15;i++)d.line(22+i*12,161,29+i*12,161,ink,1);
      });
      patch(s,261,293,.28);
      s.art("Festival cap",552,211,1,d=>{
        d.path(thread,[[23,130],[23,-40,234,-40,235,130]],ink,3);
        d.curve([[69,129],[72,40,93,10,127,5],[153,12,180,39,184,129]],ink,2);
        d.path("DD365D",[[23,128],[235,128],[312,151,336,179,217,173],[64,158],[23,146]]);
        d.oval(127,5,12,6,ink);
      });
      patch(s,681,294,.239,"solid");
    } else if(n===6) {
      for(const [i,basket] of ["crowded","solid"].entries()){
        s.art("Basket "+basket,263+i*437,278,1,d=>envelope(d,0,0,1.12,"stitch",basket));
      }
    } else if(n===1){
      s.art("Cloud sketch",262,270,1,d=>envelope(d,0,0,1.17,"outline"));
      patch(s,698,290,.74);
    } else {
      for(let i=0;i<2;i++)patch(s,261+i*437,292,i&&n===2?.46:.75,
        n===2 && i?"solid":"striped",n===3&&!i);
    }
    captions(s,43,417,874,ink,{size:22,fontFace:serif});
  }
  s.footer(n===0||n===7?paper:ink);
}

// Whiteboard. A marker belongs to a participant until the host reveals
// the round. Only the visible number of markers changes between views.
const blue="4944D5", apricot="FFC59E", lilac="CCC7FF", ocean="9CE9E2";
function sticky(s,x,y,k,name,votes,locked=false) {
  const color=name==="Garden"?apricot:name==="Kitchen"?ocean:lilac;
  s.art("Note "+name,x,y,k,d=>{
    d.path("C3BFE1",[[7,8],[196,8],[196,124],[165,155],[7,155]]);
    d.path(color,[[0,0],[188,0],[188,117],[157,148],[0,148]]);
    d.path("FBFBFE",[[157,148],[157,117],[188,117]]);
    d.line(19,63,166,63,s.ink,1);
    for(let i=0;i<votes;i++)d.dot(36+i*40,99,15,blue,white,3);
    if(locked) {
      d.curve([[143,36],[143,5,163,5,163,36]],s.ink,4);
      d.box(137,31,32,24,s.ink);
      d.dot(153,41,3,white);
    }
  });
  s.text(name,x+17*k,y+13*k,(locked?110:158)*k,44*k,locked?24*k:29*k,s.ink,bold);
}
function pointer(s,x,y,k) {
  s.art("Voting cursor",x,y,k,d=>{
    d.path(s.ink,[[0,0],[65,46],[39,50],[55,80],[37,89],[22,58],[0,77]],white,3);
  });
}
function board(s,x,y,w,h) {
  s.art("Dotted canvas",x,y,1,d=>{
    d.box(0,0,w,h,white,"C8C7E7",1.5);
    for(let u=14;u<w;u+=30)for(let v=14;v<h;v+=30)
      d.dot(u,v,1.5,"D5D2E7");
  });
}
function voting(s) {
  const {n,ink,a,paper}=s;
  flood(s,paper);
  if(!n||n===7) {
    s.box(0,0,960,211,a);
    s.tag(30,20,900,white,center);
    s.title(32,46,896,77,54,white,centered);
    s.body(94,129,772,58,20,white,center);
    board(s,47,229,866,246);
    if(!n) {
      sticky(s,114,261,1.16,"Garden",1);
      sticky(s,373,261,1.16,"Kitchen",0);
      sticky(s,632,261,1.16,"Lounge",0);
      pointer(s,455,375,.88);
    } else {
      sticky(s,76,273,1.08,"Garden",2,true);
      sticky(s,315,273,1.08,"Kitchen",1,true);
      s.box(578,255,300,195,ink);
      s.pair(0,606,278,262,white,{size:21,caption:lilac});
      s.pair(1,606,361,262,white,{size:21,caption:lilac});
    }
  } else {
    s.tag(44,31,400,a);
    s.title(42,66,382,140,40,ink,bold,[0,3,3,3,0,0,2][n]);
    s.body(45,224,352,161,19,ink);
    board(s,438,34,479,433);
    if(n===3) {
      for(let i=0;i<10;i++){
        const x=466+(i%5)*87,y=89+Math.floor(i/5)*174;
        const ok=i!==4&&i!==8;
        s.box(x,y,72,129,ok?ocean:apricot);
        s.dot(x+36,y+50,22,ok?a:ink);
        if(ok) s.curve([[x+24,y+49],[x+33,y+58],[x+48,y+41]],white,5);
        else {s.box(x+28,y+42,5,17,white);s.box(x+39,y+42,5,17,white);}
        s.text(ok?"Done":"Open",x,y+82,72,31,17,ink,centered);
      }
    } else if(n===5) {
      for(let j=0;j<3;j++) {
        const y=75+j*133;
        if(j<2)s.line(499,y+30,499,y+165,a,3);
        s.dot(499,y+34,15,j===0?a:white,a,3);
        s.box(537,y,341,70,[lilac,apricot,ocean][j]);
        s.text(["Close a round","Check saved votes","Review exceptions"][j],557,y+2,311,65,23,ink,bold);
      }
    } else if(n===6) {
      sticky(s,566,56,1.14,"Garden",3,true);
      sticky(s,566,252,1.14,"Kitchen",3,true);
    } else {
      const preview=n===1;
      const states=n===4?[["Before",1,0],["After",0,1]]:
        preview?[["First vote",1,0],["Next vote",2,0]]:[["My view",0,1],["Result",2,1]];
      states.forEach(([label,x,y],i)=>{
        s.label(label,474,47+207*i,367,ink);
        sticky(s,474,75+207*i,1,"Garden",x,i&&n===2);
        sticky(s,685,75+207*i,1,"Kitchen",y,i&&n===2);
      });
      if(n===4)pointer(s,729,385,.6);
    }
    if(n===2 || n===4 || n===6) {
      s.pair(0,44,400,182,ink,{caption:a,size:20});
      s.pair(1,229,400,197,ink,{caption:a,size:20});
    } else if(n===1)captions(s,39,402,386,ink,{size:21,caption:a,align:"left"});
    else {
      s.line(42,388,402,388,a,2);
      captions(s,43,402,375,ink,{size:n===5?16:21,caption:a,align:"left"});
    }
  }
  s.footer(ink);
}

await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-26.json", import.meta.url), {
  "business-plan": printer,
  "pitch-deck": loadout,
  "company-profile": luthier,
  "marketing": orchard,
  "project-proposal": pollinators,
  "sales-report": bakery,
  "education": speech,
  "thesis-defense": cinema,
  "medical": history,
  "artificial-intelligence": rabbit,
  "portfolio": balloon,
  "product-roadmap": voting,
});
