import { mkdir, readFile, writeFile } from "node:fs/promises";
import JSZip from "jszip";
import PptxGenJS from "pptxgenjs";

const batch = JSON.parse(await readFile(new URL("../lib/template-seeds-2026-12-18.json", import.meta.url), "utf8"));
const destination = new URL("../public/templates/files/", import.meta.url);
const sans = "Liberation Sans", serif = "Liberation Serif", mono = "Liberation Mono";
const white = "FFFFFF", bold = { bold:true }, center = { align:"center" }, right = { align:"right" };
const serifBold = { fontFace:serif, bold:true }, italic = { fontFace:serif, italic:true };
const code = { fontFace:mono, bold:true };

// All dimensions are points on a 960 x 540 sheet. Illustrator coordinates are
// local to each drawing. Even curved edges remain editable PowerPoint paths.
function bounds(x,y,w,h) {
  if (![x,y,w,h].every(Number.isFinite) || w<0 || h<0 || x<-.01 || y<-.01 || x+w>960.01 || y+h>540.01) {
    throw Error("Off page: "+[x,y,w,h].join(", "));
  }
  return { x:x/72, y:y/72, w:w/72, h:h/72 };
}

function drawing(state,dx=0,dy=0,k=1) {
  const X = x=>dx+x*k, Y = y=>dy+y*k;
  function shape(type,x,y,w,h,fill,stroke,width=1,extra={}) {
    state.slide.addShape(type,{
      ...bounds(X(x),Y(y),w*k,h*k),
      fill:fill ? {color:fill} : {color:white,transparency:100},
      line:stroke ? {color:stroke,width:width*k} : {color:white,transparency:100},
      ...extra,
    });
    state.count++;
  }
  function box(x,y,w,h,fill,edge,width) {
    shape("rect",x,y,w,h,fill,edge,width);
  }
  function oval(x,y,rx,ry,fill,edge,width,rotate=0) {
    shape("ellipse",x-rx,y-ry,rx*2,ry*2,fill,edge,width,{rotate});
  }
  function dot(x,y,r,fill,edge,width) {
    oval(x,y,r,r,fill,edge,width);
  }
  function line(x1,y1,x2,y2,color,width=1) {
    shape("line",Math.min(x1,x2),Math.min(y1,y2),Math.abs(x2-x1),Math.abs(y2-y1),
      null,color,width,{flipV:(x2-x1)*(y2-y1)<0});
  }
  // A node holds an endpoint preceded by zero, one or two control points.
  function path(fill,nodes,edge,width,close=true) {
    const values = nodes.flat();
    const xs = values.filter((_,i)=>!(i%2)), ys = values.filter((_,i)=>i%2);
    const x = Math.min(...xs), y = Math.min(...ys);
    const points = nodes.map(v=>{
      const pt = { x:(v.at(-2)-x)*k/72, y:(v.at(-1)-y)*k/72 };
      if (v.length>2) pt.curve = { type:"quadratic", x1:(v[0]-x)*k/72, y1:(v[1]-y)*k/72 };
      if (v.length===6) Object.assign(pt.curve,{type:"cubic",x2:(v[2]-x)*k/72,y2:(v[3]-y)*k/72});
      return pt;
    });
    if (close) points.push({close:true});
    shape("custGeom",x,y,Math.max(...xs)-x,Math.max(...ys)-y,fill,edge,width,{points});
  }
  function curve(nodes,edge,width=1) {
    path(null,nodes,edge,width,false);
  }
  return { box,oval,dot,line,path,curve };
}

function pageTools(slide,deck,n) {
  const page=deck.slides[n];
  const state={slide,deck,n,page,count:0,groups:[]};
  const {dark:ink,accent:a,soft:paper}=deck;
  function text(value,x,y,w,h,size,color,style={}) {
    slide.addText(value,{
      ...bounds(x,y,w,h),color,fontFace:sans,fontSize:size,margin:0,valign:"middle",
      paraSpaceBefore:0,paraSpaceAfter:0,objectName:value.replaceAll("\n"," "),...style,
    });
    state.count++;
  }
  function label(value,x,y,w,color,style={}) {
    text(value.toUpperCase(),x,y,w,22,11.5,color,{bold:true,charSpacing:1.1,...style});
  }
  function tag(x,y,w,color,style) {
    label(page.eyebrow,x,y,w,color,style);
  }
  function title(x,y,w,h,size,color,style=bold,breakAfter) {
    const words=page.title.split(" ");
    const title=breakAfter ? [words.slice(0,breakAfter).join(" "),words.slice(breakAfter).join(" ")].join("\n") : page.title;
    text(title,x,y,w,h,size,color,style);
  }
  function body(x,y,w,h,size,color,style) {
    text(page.body,x,y,w,h,size,color,style);
  }
  function pair(i,x,y,w,color,{size=23,caption=color,gap=25,align="left",fontFace=sans}={}) {
    const [key,value]=page.items[i];
    label(key,x,y,w,caption,{align});
    text(value,x,y+gap,w,size*1.4,size,color,{bold:true,align,fontFace});
  }
  function footer(color,note="") {
    text(deck.shortName,40,500,286,22,11.5,color,bold);
    const legend=JSON.stringify(page).includes("*") ? "* Illustrative figures only" : note;
    if (legend) text(legend,328,499,342,24,12,color,{...bold,...center});
    text("0"+(n+1)+" / 08",794,499,126,24,12,color,{...right,...bold,charSpacing:1});
  }
  function art(name,x,y,scale,paint) {
    const from=state.count;
    paint(drawing(state,x,y,scale));
    if (state.count>from+1) state.groups.push({name,from,to:state.count});
  }
  return Object.assign(state,drawing(state),{ink,a,paper,text,label,tag,title,body,pair,footer,art});
}

// DrawingML groups let an editor move a complete illustration or select a part.
// Identical child/parent offsets keep every point in its original position.
function groupedXml(xml,state) {
  const shapes=[...xml.matchAll(/<p:sp>[\s\S]*?<\/p:sp>/g)];
  if (shapes.length!==state.count) throw Error("Unexpected shape count");
  let id=state.count+2,limit=state.count;
  for (const {name,from,to} of state.groups.toReversed()) {
    if (!/^[a-zA-Z0-9 -]+$/.test(name) || to>limit) throw Error("Invalid group "+name);
    const first=shapes[from].index, last=shapes[to-1].index+shapes[to-1][0].length;
    const children=xml.slice(first,last);
    const boxes=[...children.matchAll(/<a:off x="(\d+)" y="(\d+)"\s*\/>\s*<a:ext cx="(\d+)" cy="(\d+)"\s*\/>/g)].map(m=>m.slice(1).map(Number));
    if (boxes.length!==to-from) throw Error("Missing bounds in "+name);
    const x=Math.min(...boxes.map(b=>b[0])), y=Math.min(...boxes.map(b=>b[1]));
    const w=Math.max(...boxes.map(b=>b[0]+b[2]))-x, h=Math.max(...boxes.map(b=>b[1]+b[3]))-y;
    const off='x="'+x+'" y="'+y+'"', ext='cx="'+w+'" cy="'+h+'"';
    const group='<p:grpSp><p:nvGrpSpPr><p:cNvPr id="'+id+++'" name="'+name+'"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
      +'<p:grpSpPr><a:xfrm><a:off '+off+'/><a:ext '+ext+'/><a:chOff '+off+'/><a:chExt '+ext+'/></a:xfrm></p:grpSpPr>';
    xml=xml.slice(0,first)+group+children+"</p:grpSp>"+xml.slice(last);
    limit=from;
  }
  return xml;
}

// Turf, concentric putting lines and a four-sail windmill. The test session
// uses the same run of turf as the cover, with clear and queued ball states.
function miniGolf(s) {
  const {slide,n,page,ink,a,paper,box,line,dot,oval,tag,title,body,pair,footer,art}=s;
  const cream="FFF8E2",green="17815F",mint="65C890";
  function course(x,y,k,queue=false) {
    art("Putting lane and mill",x,y,k,({oval,path,box,dot,line,curve})=>{
      const fairway=dy=>[[31,191+dy],[35,126+dy,207,93+dy,314,139+dy],[426,188+dy,397,261+dy,320,268+dy],
        [256,272+dy,219,357+dy,94,339+dy],[20,330+dy,4,262+dy,65,249+dy],[116,237+dy,25,226+dy,31,191+dy]];
      path(green,fairway(14));
      path(mint,fairway(0),cream,4);
      oval(283,218,65,23,green);
      oval(283,218,29,11,ink);
      line(283,218,283,64,ink,5);
      path(a,[[285,66],[351,87],[285,108]]);
      path(cream,[[100,115],[177,115],[198,229],[78,229]]);
      box(91,177,95,10,a);
      path(ink,[[118,229],[118,204],[118,175,157,175,157,204],[157,229]]);
      path(a,[[71,117],[137,46],[204,117]]);
      for(let i=0;i<4;i++) {
        const t=i*Math.PI/2+.58;
        const point=(u,v)=>[137+Math.cos(t)*u-Math.sin(t)*v,111+Math.sin(t)*u+Math.cos(t)*v];
        path(cream,[point(2,-3),point(99,-3),point(99,24),point(39,24),point(39,4),point(2,4)],ink,2.1);
        line(...point(44,10),...point(96,10),a,4);
      }
      dot(137,111,14,ink);dot(137,111,6,a);
      curve([[139,241],[153,273,237,279,265,230]],cream,2);
      const ball=(u,v,c)=>{oval(u+5,v+12,17,5,green);dot(u,v,13,c);dot(u-4,v-5,3,cream)};
      ball(155,265,white);
      if (queue) {ball(124,277,a);ball(93,288,white);}
    });
  }
  slide.background={color:n===0||n===7?ink:cream};
  if (!n || n===7) {
    course(452,37,1.15);
    tag(45,47,405,paper);
    title(42,95,425,185,n?50:57,cream,bold,2);
    body(45,285,387,110,n?19:23,paper);
    if (n) {
      line(45,400,428,400,mint,1.5);
      pair(0,45,411,186,cream,{size:19});pair(1,244,411,198,cream,{size:19});
    } else {
      for (let i=0;i<5;i++) dot(58+i*38,436,11,i===4?a:mint);
    }
    footer(paper);
    return;
  }
  tag(43,30,385,ink);line(42,64,918,64,ink,1.6);
  for(let i=1;i<=6;i++)dot(725+i*31,42,7,i===n?a:ink);
  title(40,77,876,68,43,ink);
  if (n===3) {
    body(43,169,309,183,20,ink);
    for(let i=0;i<8;i++) dot(55+34*i,407,9,i===7?a:green);
    box(392,163,526,304,ink);
    page.items.forEach(([key,value],i)=>{
      const y=181+i*89;
      if(i===2)line(418,y-2,889,y-2,mint,2);
      dot(444,y+42,19,i===2?a:paper);
      s.text(["+","−","="][i],424,y+17,40,46,24,ink,{...center,...bold});
      s.label(key,480,y+32,201,cream);
      s.text(value,689,y+9,192,62,34,i===2?paper:cream,{...right,...bold});
    });
  } else if (n===2 || n===5) {
    body(43,154,733,82,20,ink);
    box(41,258,878,206,paper);
    const c=ink;
    line(97,307,862,307,green,2);
    page.items.forEach((_,i)=>{
      const x=65+i*290;
      dot(x+36,307,20,i===2?a:green);
      oval(x+36,310,12,5,ink);
      line(x+36,309,x+36,271,ink,2);
      s.path(i===2?ink:a,[[x+37,271],[x+60,278],[x+37,285]]);
      pair(i,x+11,350,250,c,{size:25});
    });
  } else {
    course(526,139,.94,n===6);
    body(43,160,426,136,20.5,ink);
    page.items.forEach((it,i)=>{
      const y=312+i*78;
      box(42,y,443,66,i?paper:ink);dot(75,y+33,12,i?green:a);
      s.label(it[0],103,y+22,143,i?ink:cream);
      s.text(it[1],243,y+8,220,50,21,i?ink:cream,{...bold,...right});
    });
  }
  footer(ink);
}

// Baggage tags, parallel ribs, claim stubs and desk assignments.
function luggage(s) {
  const {slide,n,page,ink,a,paper,box,line,dot,text,label,tag,title,body,pair,footer,art}=s;
  const blue="2357CB",light="91C7FF",orange="FE7045";
  const bag=(x,y,k,strap)=>art("Hard shell suitcase",x,y,k,({box,oval,dot,line,path})=>{
    for (const u of [47,215]) {box(u-11,294,22,51,ink);dot(u,347,15,ink);dot(u,347,6,light);}
    box(92,8,11,78,ink);box(159,8,11,78,ink);box(84,2,95,19,ink);
    box(6,68,250,251,ink);oval(42,68,36,19,ink);oval(220,68,36,19,ink);box(42,49,178,20,ink);
    box(16,74,205,235,blue);box(222,74,24,235,"133789");box(28,57,186,24,blue);
    for(let i=0;i<5;i++) {const xx=36+i*37;box(xx,85,13,202,light);box(xx+7,85,9,202,"4679ED");}
    box(5,178,252,37,strap,ink,3);box(85,176,53,41,ink);box(91,182,41,29,strap);box(102,182,19,29,ink);
    line(166,13,214,51,ink,4);
    path(white,[[214,39],[275,66],[247,130],[186,105],[191,61]],ink,2);
    dot(211,56,5,ink);
    for(let i=0;i<6;i++) line(206+i*8,71+i*3,195+i*8,98+i*3,ink,i%2?2:5);
  });
  const belt=y=>art("Moving belt",0,y,1,({box,line})=>{
    box(0,0,960,46,ink);
    for(let i=0;i<32;i++)line(i*30+3,39,i*30+22,6,"42587E",5);
  });
  function stub(x,y,w,h,fill) {
    box(x,y,w,h,fill);
    for (const u of [x,x+w]) dot(u,y+h*.56,10,ink);
  }
  slide.background={color:!n||n===7?a:ink};
  if(!n || n===7) {
    tag(43,40,460,ink,code);
    title(40,n?70:93,508,170,n?52:69,ink,bold,2);
    body(45,n?226:268,425,n?96:122,n?20:24,ink);
    bag(570,17,1.1,a);
    belt(417);
    if(n) {
      pair(0,44,343,235,ink,{size:20});pair(1,284,343,234,ink,{size:20});
    } else {
      for(let i=0;i<9;i++) box(45+i*13,374,i%3===0?7:3,27,ink);
    }
    footer(ink);
    return;
  }
  box(0,0,960,12,a);
  tag(39,35,427,a,code);
  label("Arrivals   /   Claim desk",571,35,348,white,{...code,...right});
  title(38,76,881,62,41,white);
  if (n===3) {
    const [,accepted,pending]=page.items.map(([,value])=>parseInt(value,10));
    body(41,142,735,94,20,paper);
    const cell=864/(accepted+pending);
    for(let i=0;i<accepted+pending;i++){
      const x=43+i*cell;
      box(x,257,cell-6,67,i<accepted?a:blue);
      box(x+8,269,cell-22,9,i<accepted?ink:light);
      if(i<accepted){line(x+10,297,x+17,305,ink,3);line(x+17,305,x+31,287,ink,3);}
      else line(x+10,296,x+cell-16,296,white,3);
    }
    pair(1,43,355,236,white,{size:40,caption:a});pair(2,43+accepted*cell,355,218,white,{size:40,caption:light});
    pair(0,357,355,214,white,{size:40,align:"center"});
  } else if (n===4) {
    box(41,139,282,326,paper);
    bag(79,162,.79,a);
    body(371,151,516,108,21,paper);
    page.items.forEach((_,i)=>{
      stub(371+i*275,283,253,152,i?a:white);
      pair(i,394+i*275,325,205,ink,{size:24});
    });
  } else if (n===1||n===6) {
    box(40,165,415,276,paper);bag(62,189,.65,a);bag(248,189,.65,n===1?orange:a);
    box(40,422,415,21,blue);
    body(490,147,419,135,20,white);
    page.items.forEach((it,i)=>{
      const y=302+i*77;
      line(490,y,917,y,light);
      label(it[0],490,y+23,160,light,code);
      text(it[1],650,y+8,265,51,22,white,{...bold,...right});
    });
  } else {
    body(41,142,760,77,19.5,paper);
    const width=862/page.items.length;
    page.items.forEach((it,i)=>{
      const x=44+i*width;
      stub(x,249,width-9,204,i===0?a:white);
      pair(i,x+24,270,width-51,ink,{size:24});
      for(let j=0;j<18;j++)line(x+17+j*(width-42)/18,363,x+22+j*(width-42)/18,363,ink,1.1);
      for(let j=0;j<22;j++)box(x+24+j*6,392,[1,4,2,3,1][j%5],34,ink);
      box(x+width-69,394,31,28,ink);
      s.path(i===0?a:white,[[x+width-59,399],[x+width-45,408],[x+width-59,417]]);
    });
  }
  footer(white);
}

// An axonometric stack of labeled crates. Each delivery has two vertical
// faces, one lid and a paper slip that can be selected independently.
function office(s) {
  const {slide,n,page,ink,a,paper,box,line,text,label,tag,title,body,footer,art}=s;
  const kraft="DDAD6D",shade="A77448",pink="FFB78E";
  function crate(x,y,k,red=false) {
    art("Labeled moving crate",x,y,k,({path,box,line})=>{
      path(red?"FA7853":kraft,[[6,54],[139,92],[139,211],[6,173]],ink,2.6);
      path(red?a:shade,[[139,92],[221,48],[221,166],[139,211]],ink,2.6);
      path(red?pink:"F3D193",[[6,54],[88,10],[221,48],[139,92]],ink,2.6);
      path(ink,[[65,71],[147,27],[165,32],[83,76],[83,115],[65,110]]);
      path(paper,n===6?[[20,106],[58,117],[49,123],[57,130],[32,128],[38,140],[20,143]]:[[20,106],[58,117],[58,154],[20,143]],ink,1.5);
      line(27,118,49,124,ink,3);line(27,126,41,130,ink,2);
      for(const x of [161,185]){
        line(x,143,x,109,ink,5);
        path(ink,[[x-10,123],[x,101],[x+10,112]]);
      }
      line(151,157,202,130,ink,4);
      box(108,148,13,13,red?paper:a);
    });
  }
  function identifier(x,y,i,k=1) {
    for(let j=0;j<4;j++)box(x+j*11*k,y,8*k,23*k,j===i?a:ink);
  }
  slide.background={color:paper};
  if(!n) {
    box(0,0,314,153,a);tag(38,55,268,white);
    identifier(45,190,0);
    title(39,227,455,151,59,ink,bold,3);
    body(45,383,412,77,21,ink);
    crate(475,252,1);crate(693,225,1,true);crate(574,65,1.04);
    line(41,485,919,485,ink,2);
  } else {
    identifier(40,37,(n-1)%4);
    tag(102,37,505,ink);
    box(789,0,171,74,a);label("Move crew",791,27,165,white,center);
    title(38,87,882,69,42,ink);
    if(n===5) {
      body(42,155,771,84,20,ink);
      const shifts=[0,278,557];
      line(81,299,870,299,ink,4);
      page.items.forEach((_,i)=>{
        const x=42+shifts[i];
        if(i===1)crate(x+77,232,.58,true);
        else {
          box(x+119,278,42,42,ink);box(x+132,291,16,16,paper);
        }
        s.pair(i,x,375,279,ink,{size:25,align:"center"});
      });
    } else if(page.items.length===3) {
      body(42,158,796,76,20,ink);
      page.items.forEach(([key,value],i)=>{
        const x=40+i*297;
        box(x,266,281,197,i===1?ink:white);
        const c=i===1?white:ink;
        label(key,x+19,282,235,c);
        if(n===3){
          text(value,x+15,324,158,108,60,c,bold);crate(x+159,342,.48,i===1);
        } else {
          crate(x+153,257,.49,i===1);
          text(value,x+17,381,245,56,26,c,bold);
        }
        box(x,453,281,10,a);
      });
    } else {
      const even=n%2===0;
      const left=even?43:459, drawingX=even?598:73;
      box(drawingX-31,184,348,276,ink);
      if(n===1||n===7){
        art("Room plan",drawingX-13,198,1,({box,line})=>{
          box(1,2,310,244,paper);
          line(158,2,158,188,ink,5);
          line(1,188,110,188,ink,5);line(213,188,311,188,ink,5);
          for (let i=0;i<4;i++) {
            const x=25+(i%2)*154,y=24+Math.floor(i/2)*84;
            box(x,y,106,43,i%2?ink:a);
            box(x+33,y+48,40,16,i%2?ink:a);
          }
          line(94,217,210,217,a,5);
          s.path(a,[[drawingX+184,404],[drawingX+204,415],[drawingX+184,426]]);
        });
      } else crate(drawingX+33,189,1.16,n===6);
      body(left,166,452,133,20,ink);
      page.items.forEach(([key,value],i)=>{
        const y=316+74*i;
        line(left,y,left+454,y,ink,1.8);
        box(left,y+29,13,13,i===0?a:ink);label(key,left+27,y+25,176,ink);
        text(value,left+203,y+8,251,53,22,ink,{...bold,...right});
      });
    }
  }
  footer(ink);
}

// Points of a diamond sail pull a curved ribbon and its two-color bows.
function kites(s) {
  const {slide,n,page,ink,a,paper,box,dot,tag,title,body,footer,art}=s;
  const lemon="FFD646",violet="7453B6",blush="FF9DAD",cream="FFFAEE";
  const cloud=(x,y,k)=>art("Cloud",x,y,k,({dot,box})=>{
    dot(35,56,29,white);dot(78,44,41,white);dot(122,61,24,white);box(35,55,87,30,white);
  });
  const fly=(x,y,k,colors,stage=2)=>art("Kite and bows",x,y,k,({path,line,curve})=>{
    if(stage>=1) {
      curve([[163,251],[171,310,26,257,46,313],[54,351,167,317,125,392]],ink,2.6);
      for(const [u,v] of [[127,282],[49,298],[101,337]]) {
        path(colors[0],[[u,v],[u-17,v-12],[u-17,v+12]]);
        path(colors[1],[[u,v],[u+17,v-12],[u+17,v+12]]);
      }
    }
    const [top,l,r,end,j]=[[108,5],[3,114],[256,59],[163,251],[126,87]];
    [top,r,end,l].forEach((node,i)=>path(colors[i],[node,[r,end,l,top][i],j]));
    line(...top,...end,ink,2);line(...l,...r,ink,2);
    if(stage===2)path(white,[[120,54],[159,80],[134,121],[93,94]]);
  });
  slide.background={color:n===3?ink:paper};
  if(!n) {
    dot(770,195,165,lemon);
    cloud(366,23,.91);cloud(775,349,1.08);cloud(323,365,.9);
    fly(511,26,1.17,[a,ink,blush,violet]);
    fly(385,140,.39,[violet,lemon,a,cream],1);
    tag(46,47,250,ink);
    title(42,108,411,190,77,ink,serifBold,2);
    body(47,308,363,88,22,ink);
    footer(ink);
    return;
  }
  const light=n!==3;
  const color=light?ink:cream;
  tag(42,32,873,color,center);
  title(42,59,876,79,47,color,{...serifBold,...center});
  if(n===3) {
    body(86,139,784,84,19.5,color,center);
    const values=page.items.map(([,value])=>parseInt(value,10));
    page.items.forEach(([key,value],i)=>{
      const y=258+i*74, x=210+values[i]*34-26;
      s.label(key,36,y,145,cream,right);
      box(210,y+3,x-210,18,[lemon,blush,paper][i]);
      s.path([lemon,blush,paper][i],[[x,y-7],[x+26,y+12],[x,y+31]]);
      s.text(value,x+34,y-11,84,46,27,cream,serifBold);
    });
  } else if(page.items.length===3) {
    body(108,135,744,80,19,color,center);
    const hues=[[a,lemon,white,blush],[violet,blush,a,white],[lemon,violet,blush,a]];
    page.items.forEach((_,i)=>{
      const x=61+288*i;
      if(light)cloud(x+18,293,.75);
      fly(x+71,231,.41,hues[i],n===2?i:1);
      s.pair(i,x,403,260,color,{size:23,align:"center",fontFace:serif});
    });
  } else {
    const left=n===1||n===7?431:58, hero=left===431?78:602;
    dot(hero+123,282,131,n===6?white:lemon);
    cloud(hero+136,349,.95);
    fly(hero+14,145,.86,[a,violet,blush,cream],n===6?0:2);
    body(left,149,462,124,20,ink);
    page.items.forEach((_,i)=>{
      const x=left+242*i;
      const y=i?322:297;
      box(x,y,224,116,i?ink:cream);
      s.path(i?a:lemon,[[x+183,y],[x+224,y],[x+224,y+40]]);
      s.pair(i,x+15,y+29,194,i?white:ink,{size:21,fontFace:serif});
    });
  }
  footer(color);
}

// Infrastructure study. Spokes are true radial lines and the hose is a
// continuous open path. A section of the wheel serves as a scale reference.
function pump(s) {
  const {slide,n,page,ink,a,paper,box,line,text,label,tag,title,body,footer,art}=s;
  const steel="68767F";
  function station(x,y,k,full=true) {
    art("Station and hose",x,y,k,({box,line,path,curve,dot})=>{
      if(full) {
        dot(198,231,164,white,ink,18);
        dot(198,231,148,null,ink,2);
        for(let j=0;j<28;j++){
          const rad=Math.PI*j/14;
          line(198,231,198+147*Math.cos(rad),231+147*Math.sin(rad),ink,1.25);
        }
        dot(198,231,22,a,ink,4);dot(198,231,6,ink);
        line(341,194,357,190,ink,7);
      }
      curve([[354,191],[427,164,418,385,359,385],[318,385,316,261,285,268]],ink,8);
      box(342,183,23,12,a,ink,3);
      box(242,37,17,167,white,ink,4);
      box(176,10,149,31,ink);box(226,7,49,37,ink);
      path(a,[[216,135],[286,135],[286,379],[216,379]],ink,5);
      box(216,121,70,17,ink);
      box(225,147,9,217,white);
      box(257,166,29,48,ink);
      for(let i=0;i<3;i++)line(262,177+i*12,279,177+i*12,white,2);
      box(186,379,133,23,ink);box(239,354,23,35,ink);
      dot(250,283,31,white,ink,4);line(250,283,265,269,ink,4);dot(250,283,5,ink);
    });
  }
  function ticks(x,y,w) {
    for (let i=0;i<=w;i+=10)line(x+i,y,x+i,y+(i%50===0?14:6),ink,1);
  }
  slide.background={color:n===0||n===7?a:white};
  if(!n||n===7) {
    station(444,46,1.05);ticks(463,480,440);
    tag(39,36,395,ink,code);
    title(36,108,443,150,n?47:66,ink,bold,n?2:3);
    body(41,274,390,106,n?20:23,ink);
    if(n) {
      line(42,393,435,393,ink,2);
      s.pair(0,42,411,186,ink,{size:18});
      s.pair(1,233,411,201,ink,{size:18});
    } else {
      for(let i=0;i<13;i++) line(47+24*i,442,68+24*i,409,ink,11);
    }
  } else {
    box(0,0,960,84,a);
    tag(40,30,478,ink,code);ticks(517,34,400);
    title(39,96,876,65,40,ink);
    if(n===2 || n===5) {
      station(43,186,.68,n===2);
      if(n===5) {
        for(let j=0;j<3;j++)line(67+j*19,228,83+j*19,199,ink,6);
      }
      body(385,149,531,111,19.5,ink);
      page.items.forEach(([key,value],i)=>{
        const y=279+61*i;
        line(389,y,914,y,ink,1.5);box(390,y+16,26,26,a);
        label(key,431,y+19,183,ink,code);
        text(value,632,y+5,277,48,22,ink,{...bold,...right});
      });
    } else if(n===3) {
      body(42,164,772,78,19,ink);
      line(41,268,918,268,ink,2);
      page.items.forEach(([key,value],i)=>{
        const x=42+296*i;
        box(x,286,283,159,i===2?a:paper);
        label(key,x+18,305,239,ink,code);
        line(x+19,343,x+263,343,steel);
        text(value,x+17,354,253,72,41,ink,code);
        for(let z=0;z<3;z++)line(x+225+z*13,323,x+235+z*13,308,ink,4);
      });
    } else {
      box(42,177,347,295,paper);
      if(n===4){
        for(let i=0;i<2;i++){
          const y=198+i*136;
          box(61,y,306,112,white);
          box(73,y+11,96,90,ink);
          for(let j=0;j<(i?4:3);j++) {
            const x=188+j*41;
            s.curve([[x,y+81],[x,y+33],[x,y+18,x+23,y+18,x+23,y+33],[x+23,y+81]],ink,5);
          }
          box(176,y+79,179,9,a);
          text(page.items[i][0],76,y+11,90,83,17,white,{...bold,...center});
        }
      } else station(n===6?42:67,184,.675,n!==6);
      if(n===6){
        line(111,277,179,277,ink);line(111,277,111,231,ink);
        s.dot(111,230,26,a,ink,2);text("!",94,207,34,43,28,ink,{...bold,...center});
      }
      body(423,163,489,121,19.5,ink);
      page.items.forEach(([key,value],i)=>{
        const y=306+i*83;
        box(425,y,488,69,i===1?ink:paper);
        label(key,446,y+24,192,i===1?a:ink,code);
        text(value,624,y+11,269,48,22,i?white:ink,{...bold,...right});
      });
    }
  }
  footer(ink);
}

// A ledger laid out as one wide ruled table. The strip on the cover and
// the reconciliation chart both derive from the same illustrative amounts.
function sales(s) {
  const {slide,n,deck,page,ink,a,paper,box,line,dot,label,text,tag,title,body,pair,footer,art}=s;
  const berry="A52250",gold="ECAF39",rose="FFACBE";
  const amounts=deck.slides[3].items.map(([,v])=>Number(v.replace(/[$,*]/g,"")));
  const sum=amounts.reduce((u,v)=>u+v);
  const colors=[a,gold,"B18BCD"];
  function strip(x,y,w,h) {
    art("Revenue mix",x,y,1,({box,line})=>{
      let left=0;
      amounts.forEach((value,i)=>{
        const width=w*value/sum;
        box(left,0,width,h,colors[i]);
        if(i===2)for(let j=10;j<width-20;j+=11)line(left+j,h*.8,left+j+9,h*.2,ink,1.6);
        left+=width;
      });
    });
  }
  slide.background={color:!n||n===3?ink:paper};
  if(!n) {
    tag(43,40,365,rose,code);
    label("Customer mix   /   Paid orders",432,40,482,paper,{...right,...code});
    line(42,79,917,79,paper);
    title(40,100,886,116,87,paper,bold);
    body(46,227,635,85,23,paper);
    strip(43,355,874,70);
    const amountsLabels=deck.slides[3].items;
    let x=43;
    amountsLabels.forEach(([key],i)=>{
      const w=874*amounts[i]/sum;
      label(key,x,438,w,paper,code);x+=w;
    });
    footer(paper,"Illustrative revenue mix");
    return;
  }
  const dark=n===3||n===7,c=dark?paper:ink;
  if(n===7)slide.background={color:ink};
  tag(43,31,536,c,code);
  if(!dark)strip(689,33,224,16);
  line(43,66,918,66,c,1.5);
  title(40,79,876,64,41,c);
  if(n===6){
    body(44,165,407,128,20,ink);
    art("Guest receipt",550,163,1,({box,path,line})=>{
      box(0,0,331,278,white);
      for(let i=0;i<14;i++)path(white,[[i*23,278],[i*23+12,294],[i*23+23,278]]);
      for(let i=0;i<6;i++)line(24,76+i*12,208+i%3*37,76+i*12,ink,2);
      for(let j=0;j<32;j++)box(25+j*6,210,j%3?2:4,42,ink);
    });
    label("Guest sale",575,193,257,ink,code);
    text("?",794,341,62,96,58,berry,code);
    page.items.forEach((_,i)=>pair(i,44,303+i*83,430,ink,{size:25,fontFace:mono,caption:berry}));
  } else if(n===7) {
    body(43,156,766,84,20,paper);
    page.items.forEach((_,i)=>{
      const x=43+i*451;
      line(x,296,x+419,296,rose,3);
      pair(i,x,337,414,paper,{caption:rose,size:33,fontFace:mono});
    });
  } else if(dark) {
    body(43,148,777,78,19.5,white);
    strip(43,251,874,87);
    let x=43;
    page.items.forEach((_,i)=>{
      const w=874*amounts[i]/sum;
      pair(i,x,360,w,c,{size:32,caption:colors[i],fontFace:mono});
      x+=w;
    });
    line(43,463,918,463,paper);
  } else if(page.items.length===3) {
    body(43,175,312,207,21,ink);
    page.items.forEach(([key,value],i)=>{
      const y=163+i*99;
      box(398,y,520,88,white);
      box(398,y,19,88,colors[i]);
      label(key,434,y+33,171,berry,code);
      text(value,598,y+16,290,54,24,ink,{...bold,...right});
    });
  } else {
    body(43,150,769,84,20,ink);
    page.items.forEach((_,i)=>{
      const x=43+449*i;
      line(x,279,x+421,279,ink,2.5);
      dot(x+21,316,14,i===0?berry:gold);
      if(i===1)dot(x+21,316,6,paper);
      pair(i,x,350,415,ink,{size:32,caption:berry,fontFace:mono,gap:30});
      line(x,454,x+421,454,ink,1);
    });
  }
  footer(c);
}

// Picture clues. Independent, movable clues precede each joined word.
// The whole word is a single, editable text run with no inserted space.
function compounds(s) {
  const {slide,n,page,ink,a,paper,box,dot,line,tag,title,body,text,label,art,footer}=s;
  const red="DC4B21", green="17764F",blue="2570BF",peach="FFB49D",mint="95DCC3";
  function sun(x,y,k) {
    art("Sunny clue",x,y,k,({dot,path,curve})=>{
      for(let i=0;i<12;i++){
        const theta=Math.PI*i/6;
        const p=(r,t)=>[100+r*Math.cos(t),100+r*Math.sin(t)];
        path(a,[p(66,theta-.2),p(98,theta),p(66,theta+.2)]);
      }
      dot(100,100,59,a);dot(81,93,6,ink);dot(119,93,6,ink);
      curve([[82,113],[99,136,118,113]],ink,5);
    });
  }
  function flower(x,y,k) {
    art("Flower clue",x,y,k,({dot,path,line,curve})=>{
      line(96,89,96,223,green,10);
      path(green,[[95,206],[43,206,37,162],[92,162,95,206]]);
      path(green,[[96,184],[111,134,158,141],[154,180,96,184]]);
      for(let i=0;i<10;i++){
        const theta=i*Math.PI/5;
        dot(96+56*Math.cos(theta),82+56*Math.sin(theta),24,a);
      }
      dot(96,82,46,red);dot(82,78,4.5,ink);dot(110,78,4.5,ink);
      curve([[85,93],[95,105,107,93]],ink,4);
    });
  }
  function clue(key,x,y,k) {
    if(key==="sun")return sun(x,y,k);
    if(key==="flower")return flower(x+5*k,y-3*k,k);
    art("Clue "+key,x,y,k,({path,box,line,dot,curve,oval})=>{
      if(key==="rain"){
        dot(60,70,35,blue);dot(98,53,44,blue);dot(143,72,33,blue);box(60,72,82,33,blue);
        for(let i=0;i<4;i++)line(46+i*37,126,32+i*37,163,blue,10);
      } else if(key==="coat"){
        path(a,[[66,46],[17,75],[8,142],[45,148],[58,116],[58,184],[146,184],[144,116],[159,148],[193,142],[185,75],[133,46],[133,9,66,9,66,46]],ink,4);
        line(100,64,100,184,ink,4);
        for(let i=0;i<3;i++)dot(113,91+i*29,5,ink);
      } else if(key==="fish") {
        path(red,[[138,100],[195,58],[195,142]]);oval(87,100,76,48,blue);dot(46,91,11,white);dot(46,91,5,ink);
        path(mint,[[79,84],[116,100],[79,117]]);
      } else if(key==="star") {
        path(a,Array.from({length:10},(_,i)=>{
          const t=i*Math.PI/5-Math.PI/2,r=i%2?46:96;
          return [100+Math.cos(t)*r,100+Math.sin(t)*r];
        }),ink,3);
      } else if(key==="hat") {
        path(blue,[[38,124],[39,19,162,19,162,124]]);box(40,95,120,30,mint);
        oval(100,134,94,22,blue,ink,3);
      } else if(key==="raincoat"){
        path(a,[[45,178],[45,68],[74,48],[98,77],[129,48],[155,68],[155,178]],ink,5);
        line(98,77,98,178,ink,4);
      } else if(key==="ice cream"){
        path("D48550",[[48,86],[152,86],[100,195]],ink,4);dot(100,63,53,peach,ink,4);
        curve([[78,70],[100,87,122,70]],red,4);
      } else {
        throw Error("Missing word clue "+key);
      }
    });
  }
  slide.background={color:n===0?mint:paper};
  if(!n) {
    tag(42,43,402,ink);
    title(40,121,475,169,68,ink,bold,2);
    body(43,301,398,102,24,ink);
    sun(479,60,1.05);flower(668,135,1.42);
    dot(564,373,45,white);line(543,373,585,373,ink,9);line(564,352,564,394,ink,9);
  } else {
    tag(40,22,880,ink,center);
    title(35,54,890,67,44,ink,{...center,...bold});
    body(98,129,764,83,20,ink,center);
    if(n===7) {
      box(82,235,794,227,white);
      line(146,235,146,462,red,1.2);
      for(const y of [279,348,417])dot(112,y,9,paper,ink,1.2);
      for(let i=0;i<2;i++) {
        s.pair(i,218+i*302,248,224,ink,{align:"center",size:32});
      }
      text("+",452,271,58,54,38,ink,{...center,...bold});
      line(232,405,694,405,blue,3);
      line(723,405,819,339,red,20);
      s.path(ink,[[699,421],[715,397],[728,415]]);
    } else if(page.items.length===3) {
      page.items.slice(0,2).forEach(([key,value],i)=>{
        const x=45+i*275;
        box(x,233,211,225,i?peach:mint);
        clue(value,x+53,241,.51);
        label(key,x,368,211,ink,center);
        text(value,x,389,211,54,33,ink,{...center,...bold});
      });
      text("+",260,322,56,53,39,ink,{...center,...bold});
      text("=",535,322,65,53,39,ink,{...center,...bold});
      box(604,276,314,148,ink);pairWhole(604,312,314);
    } else {
      page.items.forEach(([key,value],i)=>{
        const x=115+i*392;
        box(x,237,336,220,i?peach:mint);
        clue(value,x+105,244,.59);label(key,x,381,336,ink,center);
        text(value,x,399,336,52,31,ink,{...center,...bold});
      });
      if(n!==6)text("+",452,315,54,62,40,ink,{...center,...bold});
    }
  }
  function pairWhole(x,y,w) {
    s.pair(2,x,y,w,white,{align:"center",size:35,caption:a});
  }
  footer(ink);
}

// The diagram is always seen from the house. There is no reversal of left
// and right when moving from the proscenium to the coding examples.
function dance(s) {
  const {slide,n,page,ink,a,paper,line,dot,oval,label,tag,title,body,art,pair,footer}=s;
  const plum="502C61",blush="F0A48D",orchid="925FAC",velvet="3C214F";
  function solo(x,y,k) {
    art("Dancer in flight",x,y,k,({dot,path,oval})=>{
      // Bent back foot, extended front leg, torso, arms, hair and skirt.
      path(ink,[[188,184],[155,210,107,230,69,247],[45,232,26,207,17,189],
        [8,178,5,187,11,202],[25,235,43,259,60,270],[73,280,147,254,205,227]]);
      path(ink,[[202,179],[254,173,300,199,340,217],[363,231,382,231,403,248],
        [419,260,411,267,391,260],[359,242,344,246,310,233],[234,219,196,224,182,214]]);
      path(ink,[[170,193],[201,155,161,126,196,87],[212,74,245,98,237,134],
        [222,153,236,166,253,188],[221,211]]);
      path(ink,[[201,87],[177,70,172,39,157,26],[149,15,152,6,161,10],
        [185,29,196,55,214,87]]);
      path(ink,[[224,103],[250,90,267,95,304,70],[335,50,356,52,368,35],
        [375,32,379,40,370,47],[346,67,332,61,310,84],[281,107,265,116,222,123]]);
      path(ink,[[211,95],[223,75],[237,78],[224,106]]);oval(235,63,19,25,ink);dot(216,48,11,ink);
      path("B03661",[[189,148],[225,149],[241,179,290,184,316,206],
        [251,199,192,252,111,206],[126,173,172,175,189,148]]);
      path("DA5F7B",[[189,148],[224,149],[207,188,177,209,111,206],[120,179,170,170,189,148]]);
    });
  }
  function stage(x,y,k,side) {
    art("Audience view",x,y,k,({box,line,dot,path})=>{
      box(0,0,297,145,velvet);box(22,23,253,106,orchid);
      box(29,28,239,93,ink);
      for(let j=0;j<8;j++)dot(48+j*29,149+Math.sin(j*Math.PI/7)*12,8,blush);
      if(side==="left"||side==="right"){
        const t=side==="left"?1:-1,o=t===1?3:294;
        line(o,72,o+t*92,72,a,7);
        path(a,[[o+t*90,54],[o+t*118,72],[o+t*90,90]]);
      } else if(side==="crop") {
        box(75,42,148,65,plum,paper,2);
        dot(148,76,10,blush);
      }
    });
  }
  slide.background={color:ink};
  if(!n || n===7) {
    s.path("946DB1",[[541,0],[860,0],[951,421],[455,421]]);
    oval(702,420,234,36,orchid);
    dot(704,251,179,a);
    solo(508,100,.98);
    tag(47,44,409,blush);
    title(45,103,454,162,n?49:62,paper,serifBold,n?3:2);
    body(48,n?256:280,385,n?105:111,21,paper);
    if(n) {
      line(49,384,447,384,blush);
      pair(0,49,402,191,paper,{size:20,caption:a});pair(1,266,402,190,paper,{size:20,caption:a});
    } else line(48,435,340,435,blush,2);
  } else {
    tag(42,31,503,blush);label("Dance studies",610,31,304,a,right);
    title(39,67,877,69,46,paper,serifBold);
    if(n===2||n===4) {
      body(42,139,803,81,19,paper);
      page.items.forEach((_,i)=>{
        const x=40+i*880/page.items.length,w=880/page.items.length;
        const side=n===2?["left","right","crop"][i]:["empty","left"][i];
        stage(x+(w-257)/2,241,.865,side);
        pair(i,x,400,w,paper,{align:"center",size:22,caption:a});
      });
    } else if(n===3||n===5) {
      body(43,177,329,210,21,paper);
      page.items.forEach(([key,value],i)=>{
        const y=173+i*99;
        line(419,y,915,y,orchid);
        label(key,420,y+32,137,blush);
        if(n===3){
          for(let j=0;j<parseInt(value,10);j++)dot(548+j*38,y+43,11,i===2?ink:a,a,2);
        }
        s.text(value,629,y+10,285,63,n===3?33:24,paper,{...serifBold,...right});
      });
    } else {
      stage(44,202,1.32,n===6?"crop":"left");
      body(477,135,437,145,20,paper);
      page.items.forEach((_,i)=>{
        line(479,298+i*91,918,298+i*91,orchid);
        pair(i,479,310+i*91,400,paper,{size:24,caption:a,fontFace:serif});
      });
    }
  }
  footer(paper,n===3?"":"Illustrative study design");
}

// Role play with three different speakers. A dotted rule, rather than a
// numeric default, marks a missing observation on the evidence page.
function interpreter(s) {
  const {slide,n,page,a,ink,paper,box,line,dot,path,text,tag,title,body,art,label,footer}=s;
  const coral="FA936F",blue="2362A2",mint="77D3C0",sky="BBDEFF";
  function profile(x,y,k,base,mirror=false) {
    art("Speaker in profile",x,y,k,({path,dot,curve})=>{
      const points=nodes=>nodes.map(row=>row.map((v,i)=>i%2?v:mirror?224-v:v));
      path(base,points([[15,249],[24,210,72,208,75,171],[1,113,54,18,117,18],[170,18,182,46,181,89],
        [196,116],[198,122,177,123,177,126],[174,142,180,163,163,166],[139,169,124,159,136,208],[174,249]]));
      path(ink,points([[31,96],[12,67,36,16,68,24],[73,1,140,4,156,23],[181,25,205,63,173,69],
        [142,72,127,40,118,79],[109,105,107,119,94,112],[86,141,75,160,52,152],[12,136,18,110,31,96]]));
      dot(mirror?71:153,95,5,ink);
      curve(points([[157,137],[168,141,176,135]]),ink,3);
      dot(mirror?128:96,112,14,base);
      curve(points([[89,112],[94,102,102,110]]),ink,2);
    });
  }
  function speech(x,y,w,h,fill,flip) {
    box(x,y,w,h,fill);
    const k=flip?x+w-37:x+37;
    path(fill,[[k,y+h-1],[k+(flip?-24:24),y+h-1],[k,y+h+19]]);
  }
  slide.background={color:n===0||n===7?paper:white};
  if(!n || n===7) {
    tag(45,44,350,a);
    title(42,111,406,141,n?48:61,ink,serifBold,n?3:2);
    body(45,261,366,104,20.5,ink);
    if(n) {
      s.pair(0,45,401,193,ink,{size:19,caption:a});s.pair(1,242,401,207,ink,{size:19,caption:a});
    }
    profile(466,149,1.06,coral);profile(679,149,1.06,mint,true);
    line(466,414,920,414,ink,2);
    speech(569,69,131,64,a,false);
    speech(718,52,117,60,blue,true);
    for(let i=0;i<3;i++) dot(604+i*29,100,6,white);
    line(742,83,809,83,white,4);
  } else {
    tag(44,32,415,a);label("Fictional encounter",515,32,403,a,right);
    line(43,65,918,65,mint,2);title(42,78,876,61,42,ink,serifBold);
    if(n===2 || n===5) {
      body(44,144,804,85,19.5,ink);
      page.items.forEach(([key,value],i)=>{
        const x=44+296*i,y=i===1?285:247;
        speech(x,y,274,99,[paper,a,sky][i],i===2);
        text(value,x+12,y+15,251,65,25,i===1?white:ink,{...center,...italic});
        label(key,x,y+131,275,ink,center);
      });
    } else if(n===3 || n===6) {
      body(43,167,326,195,20,ink);
      box(411,168,504,283,paper);
      page.items.forEach(([key,value],i)=>{
        const y=186+i*83;
        const unresolved=i===page.items.length-1;
        label(key,437,y+21,190,a);
        text(value,627,y+3,267,58,23,ink,{...bold,...right});
        if(unresolved)for(let j=0;j<52;j++)dot(441+j*8.7,y+66,1.4,a);
        else line(438,y+66,889,y+66,a);
      });
      if(n===6)text("Ask again during the role play.",438,372,446,57,20,a,italic);
    } else {
      profile(50,158,1.12,n===1?coral:mint);
      line(55,437,313,437,a,2);
      body(340,137,563,125,20,ink);
      page.items.forEach(([key,value],i)=>{
        const y=283+i*88;
        box(342,y,571,77,i?a:paper);
        label(key,364,y+28,182,i?white:a);
        text(value,564,y+8,322,60,25,i?white:ink,{...serifBold,...right});
        if(n===4&&!i)line(774,y+59,885,y+59,blue,2);
      });
    }
  }
  footer(ink,"Fictional case for discussion");
}

// A pair of harbor scenes built entirely from shapes. The crop changes the
// viewport of the same drawing. Only a retake changes the boat's position.
function photos(s) {
  const {slide,n,page,a,ink,paper,box,line,text,tag,title,body,art,label,pair,footer}=s;
  const sea="2657A3",sky="80C4FF",sun="FFE86C",orange="FA653F",base="24315A";
  function photo(x,y,k,mode="source") {
    const crop=mode==="crop", u=crop?24:0,v=crop?16:0;
    const boat=mode==="retake"?168:92;
    k*=300/(300-2*u);
    art("Harbor "+mode,x-u*k,y-v*k,k,({box,line,path,dot})=>{
      box(u,v,300-u*2,200-2*v,sky);
      dot(72,53,25,sun);
      box(u,128,300-u*2,72-v,sea);
      path(ink,[[179,133],[202,114],[239,106],[265,127],[265,134]]);
      path(white,[[213,116],[220,55],[239,55],[245,116]]);
      path(orange,[[215,94],[216,78],[241,78],[243,94]]);
      box(216,43,26,16,ink);box(220,46,18,9,sun);
      path(orange,[[210,42],[229,28],[248,42]]);
      box(224,103,9,13,ink);
      for(const [x,y,w] of [[45,138,30],[202,148,46],[57,167,66],[174,174,51],[131,159,20]])line(x,y,x+w,y,a,2);
      line(boat,80,boat,144,ink,3);
      path(white,[[boat-4,85],[boat-4,135],[boat-41,135]]);
      path(orange,[[boat+4,98],[boat+29,134],[boat+4,134]]);
      path(ink,[[boat-47,140],[boat+38,140],[boat+24,152],[boat-36,152]]);
      if(mode==="frame")box(24,16,252,168,null,white,2.3);
    });
  }
  function focus(x,y,w,h) {
    for(const v of [0,1])for(const u of [0,1]) {
      const px=x+u*w,py=y+v*h;
      line(px,py,px+(1-u*2)*21,py,a,3);line(px,py,px,py+(1-v*2)*21,a,3);
    }
  }
  slide.background={color:ink};
  if(!n || n===7) {
    tag(42,43,457,a,code);
    title(37,105,414,176,n?49:74,white,bold,n?2:1);
    body(43,281,378,132,20,paper);
    if(n){
      pair(0,43,413,188,white,{size:18,caption:a});pair(1,242,413,189,white,{size:18,caption:a});
    } else {
      for(let i=0;i<14;i++)box(45+22*i,447,12,9,i===8?a:base);
    }
    photo(458,52,1.04,"frame");photo(591,264,1.04,"crop");focus(581,254,332,228);
  } else {
    tag(42,27,472,a,code);label("Image pairs   /   QA",543,27,376,paper,{...code,...right});
    title(40,62,880,67,40,white);
    if(n===3) {
      body(42,157,334,198,20,paper);
      const values=page.items.map(([,value])=>parseInt(value,10));
      for(let i=0;i<values[0];i++){
        const x=439+i%8*58,y=170+Math.floor(i/8)*56;
        box(x,y,44,38,i<values[1]?a:orange);
        box(x+6,y+7,24,17,null,ink,2);
        box(x+13,y+14,24,17,i<values[1]?a:orange,ink,2);
      }
      page.items.forEach((_,i)=>pair(i,400+i*179,376,162,white,{caption:i===1?a:paper,align:"center",size:32,fontFace:mono}));
    } else if(n===4) {
      photo(43,169,1.28,"frame");focus(32,158,406,278);
      body(482,136,407,124,19.5,paper);
      page.items.forEach((_,i)=>{
        const y=284+i*90;
        line(481,y,914,y,sky);
        pair(i,482,y+12,411,white,{caption:a,fontFace:mono});
      });
    } else {
      body(42,126,791,84,19.5,paper);
      const three=page.items.length===3;
      const modes=n===2?["frame","crop","retake"]:n===5?["crop","source","retake"]:["source","retake"];
      page.items.forEach((it,i)=>{
        const x=three?44+i*296:115+i*396,k=three ? .86 : 1.04;
        if(n===5&&i===2) {
          box(x,230,258,172,base);
          for(let j=0;j<11;j++) {
            line(x+5+23*j,232,x+16+23*j,232,sky,2);
            line(x+5+23*j,400,x+16+23*j,400,sky,2);
          }
          s.dot(x+121,306,38,null,a,6);line(x+146,334,x+177,365,a,7);
          text("?",x+97,279,48,53,33,white,{...center,...bold});
        } else photo(x,three?230:215,k,modes[i]);
        if(i===1)focus(x-8,(three?230:215)-8,300*k+16,200*k+16);
        label(it[0],x,three?421:446,141,a,code);
        text(it[1],x+116,three?410:436,k*300-116,42,18,white,{...bold,...right});
      });
    }
  }
  footer(white);
}

// Paper theater with a central valley fold. Each flat silhouette has its
// own crease, light face and shadow face, including a hidden tail study.
function paperBook(s) {
  const {slide,n,page,ink,paper,a,line,dot,path,text,tag,title,body,pair,footer,art}=s;
  const rust="A6391B",sage="88B995",jade="35766C",lemon="F6C564",dark="112734";
  function spread(x,y,k,night=false,low=false) {
    art("Forest book spread",x,y,k,({path,line,dot})=>{
      const sheet=(j,c)=>path(c,[[8,246+j],[125,195+j],[231,230+j],[348,195+j],[469,246+j],
        [231,346+j]]);
      sheet(22,rust);sheet(15,"CFAC8C");sheet(9,paper);sheet(5,"E0C9A8");sheet(0,white);
      path("E8D7BE",[[231,230],[348,195],[469,246],[231,346]]);
      line(231,233,231,344,"AB745C",2);
      dot(304,96,72,night?paper:lemon);
      if(night)dot(324,81,58,dark);
      for(const [u,v,r] of [[119,51,1.1],[354,94,.85],[70,140,.7],[176,119,.77]]) {
        const pine=pts=>pts.map(([i,j])=>[u+i*r,v+j*r]);
        path(night?jade:sage,pine([[0,0],[-44,89],[-28,89],[-65,180],[0,180],[65,180],[28,89],[44,89]]));
        path(night?ink:jade,pine([[0,0],[0,180],[65,180],[28,89],[44,89]]));
        path(night?jade:ink,pine([[0,180],[65,180],[52,190]]));
      }
      path(a,[[263,249],[317,228],[328,189],[381,162],[358,223],[327,251],[269,270]]);
      path(white,[[328,189],[381,162],[358,223],[352,209],[337,218],[344,199]]);
      path(rust,[[206,241],[233,169],[270,212],[295,272],[241,289]]);
      path(a,[[171,267],[216,191],[240,206],[241,289]]);
      path(paper,[[207,217],[242,222],[241,272]]);
      const fox=pts=>pts.map(([i,j])=>[i,j+(low?25:0)]);
      path(a,fox([[156,81],[211,129],[251,129],[307,81],[292,187],[232,239],[168,187]]));
      path(rust,fox([[231,129],[251,129],[307,81],[292,187],[232,239]]));
      path(ink,fox([[168,101],[196,131],[174,143]]));
      path(ink,fox([[293,102],[268,131],[287,144]]));
      path(white,fox([[168,182],[212,190],[232,221],[251,190],[292,182],[232,240]]));
      for(const x of [203,261])dot(x,171+(low?25:0),5,ink);
      path(ink,fox([[222,219],[242,219],[232,231]]));
      path(jade,[[73,265],[105,223],[121,247],[152,214],[151,257],[195,241],[177,289]]);
      path(sage,[[109,270],[142,240],[151,257],[195,241],[177,289]]);
      path(jade,[[270,284],[296,242],[307,267],[336,234],[327,271],[360,253],[337,286]]);
    });
  }
  slide.background={color:n===5?dark:n===0?ink:paper};
  if(!n || n===2 || n===5 || n===7) {
    const c=n===0||n===5?paper:ink;
    spread(n?451:409,n?30:49,n ? .99 : 1.12,n===5);
    tag(41,43,383,c);
    title(40,104,367,139,!n?56:45,c,serifBold,2);
    body(42,255,346,n?153:111,n?18.5:22,c,n?{}:italic);
    if(!n) {
      line(43,425,334,425,lemon,1.7);
      dot(347,425,6,lemon);
    } else {
      page.items.forEach((_,i)=>{
        const w=862/page.items.length;
        pair(i,45+i*w,415,w,c,{align:"center",size:20,fontFace:serif});
      });
    }
    footer(c);
    return;
  }
  tag(42,36,557,rust);
  title(40,74,875,69,45,ink,serifBold);
  if(n===3) {
    body(43,142,814,84,19.5,ink);
    page.items.forEach((_,i)=>{
      const x=42+i*298;
      path([ink,jade,rust][i],[[x,284],[x+182,245],[x+269,282],[x+269,450],[x,450]]);
      path("FFFFFF",[[x+182,245],[x+182,282],[x+269,282]]);
      pair(i,x+27,315,226,white,{size:44,fontFace:serif});
    });
  } else {
    if(n===4) {
      art("Fold test",39,180,1,({path,line})=>{
        path(white,[[5,125],[180,50],[371,126],[196,218]],ink,2);
        path(lemon,[[86,124],[142,9],[225,40],[288,151],[184,188]]);
        path(a,[[142,9],[184,188],[86,124]]);
        line(184,188,225,40,rust,2);
        line(180,50,196,218,ink,1);
      });
    } else {
      spread(19,155,.84,false,n===6);
      if(n===6) {
        line(102,237,300,237,rust,2);
        for(let j=0;j<9;j++)line(106+j*23,222,106+j*23,231,rust,1);
      }
    }
    body(458,158,448,132,20,ink);
    page.items.forEach(([key,value],i)=>{
      const y=306+i*79;
      line(460,y,912,y,rust);
      text(key,461,y+10,171,49,21,rust,italic);
      text(value,635,y+10,277,49,23,ink,{...serifBold,...right});
    });
  }
  footer(ink);
}

// A split e-reader keeps the exact same highlight and page position in
// either theme. Double exposure is reserved for the cover and the decision.
function reader(s) {
  const {slide,n,page,ink,a,paper,box,dot,line,tag,title,body,art,pair,footer}=s;
  const violet="C1BFFF",blue="414A96",sun="F9B949",mint="7CE0CC",night="292951";
  function device(x,y,k,mode) {
    art("Reading surface "+mode,x,y,k,({box,line,dot,path})=>{
      box(0,0,257,327,ink,n===3?violet:ink,n===3?3:1);box(12,12,233,282,mode==="dark"?night:white);
      const half=(left,isDark)=>{
        const c=isDark?white:ink;
        const w=left?107:88,u=left?31:138;
        if(isDark)box(left?12:129,12,left?117:116,282,night);
        box(u,69,left?66:30,11,c);
        box(u,144,w,18,isDark?blue:"FFE09B");
        for(let i=0;i<8;i++) {
          const width=left?107:[79,46,79,78,61,78,77,30][i];
          line(u,101+i*17,u+width,101+i*17,c,4);
        }
        box(u,265,w,4,isDark?blue:violet);
        if(left)box(u,265,84,4,isDark?mint:a);
      };
      half(true,mode==="dark");half(false,mode!=="light");
      if(mode!=="dark"){
        dot(43,39,10,sun);
        for(let i=0;i<8;i++) {
          const theta=i*Math.PI/4;
          line(43+13*Math.cos(theta),39+13*Math.sin(theta),43+17*Math.cos(theta),39+17*Math.sin(theta),ink,1.5);
        }
      }
      if(mode!=="light") {dot(210,40,14,paper);dot(216,36,12,night);}
      if(mode==="device")path(violet,[[128,12],[151,12],[151,53],[139,44],[128,53]]);
      dot(128,309,6,violet);
    });
  }
  function switcher(x,y,on) {
    const c=on?mint:a;
    box(x+21,y,44,42,c);dot(x+21,y+21,21,c);dot(x+65,y+21,21,c);
    dot(x+(on?65:21),y+21,15,on?ink:white);
  }
  slide.background={color:n===3?ink:paper};
  if(!n || n===7) {
    box(493,0,467,490,a);dot(724,234,203,violet);
    device(577,39,1.16,"device");
    tag(42,44,404,ink);switcher(41,97,true);
    title(39,157,430,n?119:110,n?42:62,ink,bold,n?3:undefined);
    body(43,n?278:282,401,n?112:92,n?19:22,ink);
    if(n) {
      pair(0,42,413,185,ink,{caption:a,size:20});pair(1,244,413,213,ink,{caption:a,size:20});
    }
    footer(ink);
    return;
  }
  const c=n===3?white:ink;
  tag(43,31,490,n===3?mint:a);
  line(43,64,917,64,n===3?violet:ink,1.4);
  title(40,74,880,65,39,c);
  if(n===2||n===5) {
    body(43,135,813,73,19.5,c);
    page.items.forEach((_,i)=>{
      const x=43+296*i;
      device(x+68,221,.51,(n===2?["light","dark","device"]:["dark","device","light"])[i]);
      if(n===5&&i<2) {
        line(x+225,306,x+336,306,blue,2);
        s.path(blue,[[x+329,299],[x+341,306],[x+329,313]]);
      }
      pair(i,x,404,269,ink,{caption:a,size:22,align:"center"});
    });
  } else if(n===3) {
    body(43,154,370,188,20,white);
    device(449,157,.88,"dark");
    page.items.forEach((_,i)=>pair(i,722,159+i*102,187,white,{caption:mint,size:31}));
  } else {
    if(n===1) {
      device(41,171,.74,"dark");device(245,171,.74,"light");
    } else {
      box(41,157,391,308,n===6?violet:white);
      device(134,177,.82,n===6?"light":"dark");
    }
    body(476,145,438,142,20,ink);
    page.items.forEach((_,i)=>{
      const y=301+i*89;
      line(479,y,917,y,a);
      pair(i,479,y+12,312,ink,{caption:a,size:21});
      switcher(826,y+23,i===(n===4?0:1));
    });
  }
  footer(c);
}

const designs = {
  "business-plan":miniGolf, "pitch-deck":luggage, "company-profile":office, marketing:kites,
  "project-proposal":pump, "sales-report":sales,
  education:compounds, "thesis-defense":dance, medical:interpreter,
  "artificial-intelligence":photos, portfolio:paperBook, "product-roadmap":reader,
};
const requested=new Set(process.argv.slice(2));
const chosen=batch.filter(deck=>!requested.size||requested.has(deck.slug));
if(requested.size && chosen.length!==requested.size) throw Error("Unknown template slug");
await mkdir(destination,{recursive:true});
for (const deck of chosen) {
  const pptx=new PptxGenJS();
  pptx.layout="LAYOUT_WIDE";
  pptx.author="FreeAIPPT";
  pptx.title=deck.shortName;
  pptx.subject=deck.description;
  pptx.theme={headFontFace:deck.fonts.startsWith(serif)?serif:sans,bodyFontFace:sans,lang:"en-US"};
  if(deck.slides.length!==8) throw Error("Expected a cover and seven content slides");
  const pages=deck.slides.map((page,i)=>{
    try {
      if(i!==0 && ![2,3].includes(page.items?.length)) throw Error("Missing supporting detail");
      for(const value of [page.title,page.eyebrow,page.body,...(page.items||[]).flat()]) {
        if(/\d/.test(value.replace(/\d[\d,.]*\*/g,""))) throw Error("Unmarked sample number in "+value);
      }
      const state=pageTools(pptx.addSlide(),deck,i);
      designs[deck.categorySlug](state);
      return state;
    } catch (e) {
      throw Error(deck.slug+" slide "+(i+1)+": "+e.message,{cause:e});
    }
  });
  const zip=await JSZip.loadAsync(await pptx.write({outputType:"nodebuffer"}));
  for(const state of pages) {
    const path="ppt/slides/slide"+(state.n+1)+".xml";
    zip.file(path,groupedXml(await zip.file(path).async("string"),state));
  }
  await writeFile(new URL(deck.slug+".pptx",destination),await zip.generateAsync({type:"nodebuffer",compression:"DEFLATE"}));
  console.log("Created "+deck.slug);
}
