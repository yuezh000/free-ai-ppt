import {
  generateTemplateBatch, serif, mono, white, bold, center, right, serifBold, italic, code,
} from "./template-canvas.mjs";

await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-19.json", import.meta.url), {
  "business-plan": barbershop,
  "pitch-deck": splitBill,
  "company-profile": plantLease,
  marketing: openCall,
  "project-proposal": trailMap,
  "sales-report": hourly,
  education: polygons,
  "thesis-defense": refrain,
  medical: homeAccess,
  "artificial-intelligence": voiceReview,
  portfolio: hats,
  "product-roadmap": undoSend,
});

// A salon mirror, upholstered chair and chrome footrest, all drawn in profile.
function barbershop(s) {
  const { n, slide, page, ink, paper, a, art, box, line, tag, title, body, pair, footer } = s;
  const mint = "9DD4BD", trim = "E6A944", red = "E85237";
  function chair(x,y,k,color) {
    art("Hydraulic barber chair",x,y,k,({box,line,dot,oval,path,curve})=>{
      oval(178,331,146,11,ink);
      box(139,252,47,60,ink);
      box(146,257,23,55,white);
      box(169,257,7,55,mint);
      path(trim,[[119,294],[204,294],[215,309],[260,317],[260,327],[65,327],[65,317],[110,309]],ink,4);
      line(78,318,245,318,white,3);
      path(ink,[[207,229],[230,221],[292,281],[333,273],[339,291],[281,305]]);
      line(255,255,287,290,white,3);
      for (let i=0; i<4; i++) line(295+i*10,287-i*2,299+i*10,298-i*2,trim,3);
      box(97,215,133,51,ink);
      box(108,242,110,9,mint);
      path(color,[[56,79],[109,68],[140,192],[248,192],[271,192,271,229,250,231],
        [112,231],[80,229,79,192,56,79]],ink,5);
      path(ink,[[39,54],[68,47],[82,86],[53,94]]);
      path(color,[[23,34],[20,13,43,10],[86,4],[97,6,101,19],[106,37],[109,49,91,53],
        [39,63],[28,62,23,34]],ink,5);
      line(36,28,91,17,paper,4);
      curve([[78,91],[100,164],[103,181,129,183]],paper,3);
      line(130,201,247,201,paper,3);
      path(trim,[[80,142],[103,140],[129,201],[213,201],[216,145],[234,145],[229,219],[117,219]],ink,4);
      path(ink,[[67,126],[245,126],[252,131,251,151],[66,151],[60,140,67,126]]);
      line(78,134,238,134,mint,3);
      dot(112,210,14,ink); dot(112,210,7,white);
      line(122,248,67,280,ink,6); dot(62,282,9,ink);
    });
  }
  function tiles(x,y,count,side) {
    art("Floor tiles",x,y,1,({box})=>{
      for(let i=0;i<count;i++) box(i*side,(i%2)*side,side,side,ink);
    });
  }
  slide.background={color:paper};
  if(n===0) {
    box(0,0,960,18,ink);
    s.path(mint,[[537,449],[537,217],[537,4,883,4,883,217],[883,449]],ink,4);
    s.line(758,148,808,98,white,5); s.line(785,151,815,121,white,3);
    chair(533,99,.98,red);
    tiles(0,448,48,20);
    tag(48,70,434,a);
    line(48,107,462,107,ink,2); line(48,114,462,114,ink,1);
    title(44,132,470,168,73,ink,serifBold,3);
    body(49,322,394,82,23,ink);
  } else {
    box(0,0,960,13,ink);
    tag(43,34,520,a); tiles(782,35,12,11);
    title(40,68,883,65,44,ink,serifBold);
    if(n===2 || n===5) {
      body(43,132,845,72,19,ink);
      page.items.forEach((_,i)=>{
        const x=41+301*i;
        if(i) line(x-10,230,x-10,456,ink,1);
        if(n===2) chair(x+58,224,.46,[mint,red,trim][i]);
        else art(["Opening clock","Queue log","Cash drawer"][i],x+65,228,1,({dot,box,line,path})=>{
          if(i===0) {
            dot(74,74,68,ink); dot(74,74,60,mint); dot(74,74,51,paper);
            for(let j=0;j<12;j++) {
              const t=j*Math.PI/6;
              line(74+42*Math.sin(t),74-42*Math.cos(t),74+48*Math.sin(t),74-48*Math.cos(t),ink,2);
            }
            line(74,74,46,74,ink,6); line(74,74,74,31,ink,5); dot(74,74,7,red);
          } else if(i===1) {
            box(23,11,103,131,red,ink,4);box(34,24,81,105,paper,ink,2);
            box(52,5,43,23,trim,ink,3);
            for(let j=0;j<4;j++){
              const y=48+j*20;
              dot(48,y,4,ink);line(60,y,103-j*5,y,ink,2);
            }
          } else {
            box(50,8,62,49,white,ink,3);line(60,18,100,18,ink,2);line(60,26,91,26,ink,2);
            path(trim,[[25,37],[126,37],[145,101],[4,101]],ink,4);
            box(4,101,141,37,ink);box(15,108,119,22,mint);box(53,115,42,6,ink);
            for(let j=0;j<10;j++) box(33+j%5*18,52+22*Math.floor(j/5),12,12,ink);
          }
        });
        pair(i,x,396,278,ink,{align:"center",caption:a,size:24,fontFace:serif});
      });
    } else if(n===3 || n===4) {
      body(43,139,833,77,20,ink);
      box(42,256,876,188,ink);
      const col=876/page.items.length;
      page.items.forEach((_,i)=>{
        if(i) s.text(n===4?"→":i===1?"−":"=",22+i*col,327,40,61,37,mint,center);
        pair(i,51+i*col,287,col-18,paper,{align:"center",caption:mint,size:52,fontFace:serif,gap:32});
      });
      tiles(42,444,73,12);
    } else {
      box(42,160,341,302,n===6?trim:mint);
      chair(73,174,.81,n===7?trim:red);
      body(423,149,477,137,21,ink);
      page.items.forEach((_,i)=>{
        const y=294+i*90;
        line(426,y,914,y,ink,1);
        pair(i,427,y+9,460,ink,{caption:a,size:26,fontFace:serif});
      });
    }
  }
  footer(ink);
}

// A torn check sits beneath a divided pizza. Each wedge can be moved separately.
function splitBill(s) {
  const {n,slide,page,ink,a,paper,art,box,tag,title,body,pair,footer,line,dot}=s;
  const yellow="FFCE4D", olive="81C986", crust="DA7B35";
  function slice(x,y,k,angle,extra=false) {
    const r=angle*Math.PI/180;
    const p=(u,v)=>[u*Math.cos(r)-v*Math.sin(r),u*Math.sin(r)+v*Math.cos(r)];
    art("Pizza wedge",x,y,k,({path,curve,dot,oval})=>{
      path(yellow,[p(3,0),p(160,-65),[...p(188,0),...p(160,65)]],ink,3.5);
      path(crust,[p(143,-58),p(160,-65),[...p(188,0),...p(160,65)],p(143,58),[...p(165,0),...p(143,-58)]],ink,3);
      curve([p(157,-42),[...p(166,-26),...p(165,-10)]],paper,3);
      for (const [u,v] of [[69,1],[119,-22],[114,26]]) {
        dot(...p(u,v),15,a,ink,2.6);
        dot(...p(u-4,v+4),3,paper);
      }
      if(extra) {
        oval(...p(135,5),6.5,13,olive,ink,2,angle+25);
        oval(...p(93,-22),6,9,olive,ink,2,angle-25);
      }
    });
  }
  function pizza(x,y,k,gap=false) {
    dot(x,y,188*k,white,ink,3*k);
    dot(x,y,178*k,paper,ink,2*k);
    for(let i=0;i<8;i++){
      const pull=gap && !i?38*k:0;
      slice(x+pull*.707,y-pull*.707,k,45*i-45,i%2===0);
    }
  }
  function slip(x,y,w,h) {
    const z=w/20;
    art("Paper receipt",x,y,1,({path,line})=>{
      const teeth=Array.from({length:21},(_,i)=>[w-i*z,h-(i%2)*9]);
      path(ink,[[7,7],[w+7,7],...teeth.map(([u,v])=>[u+7,v+7])]);
      path(white,[[0,0],[w,0],...teeth],ink,2);
      for(let i=15;i<w-14;i+=12) line(i,22,i+6,22,ink,1.5);
    });
  }
  function drink(x,y,k) {
    art("Soda cup",x,y,k,({line,path,box,dot})=>{
      line(64,53,80,6,ink,6);
      path(olive,[[8,49],[104,49],[91,168],[21,168]],ink,4);
      box(1,36,110,17,white,ink,4);
      dot(56,104,25,white,ink,3);dot(56,104,11,a);
    });
  }
  slide.background={color:n===0||n===3?a:paper};
  if(!n) {
    slip(48,46,455,413);
    tag(78,98,382,ink,code);
    title(77,143,409,165,54,ink,bold,3);
    body(79,317,362,89,21,ink);
    pizza(720,259,1.05,true);
  } else if(n===3 || n===7) {
    tag(41,34,408,ink,code);
    title(40,92,430,146,43,ink,bold,n===3?3:undefined);
    body(42,214,393,164,20,ink);
    slip(493,41,410,423);
    page.items.forEach(([label,value],i)=>{
      const y=111+i*(n===3?103:144);
      s.label(label,527,y,335,ink,code);
      s.text(value,525,y+22,338,62,n===3?41:36,ink,code);
      line(527,y+90,871,y+90,ink,1);
    });
  } else {
    tag(42,27,670,ink,code);
    title(40,59,885,66,40,ink);
    body(43,127,844,73,19,ink);
    if(n===2 || n===5) {
      for(let i=0;i<3;i++){
        const x=43+300*i;
        box(x+4,225,264,240,ink);
        box(x,220,264,240,i===1?yellow:white,ink,2);
        if(n===2 && i===0) drink(x+89,235,.73);
        else if(i===1) pizza(x+132,296,.35,true);
        else if(n===5 && !i) slice(x+67,339,.78,-35,true);
        else {
          slip(x+81,244,95,99);
          for(let j=0;j<3;j++) line(x+94,282+j*12,x+163-j*9,282+j*12,ink,2);
        }
        pair(i,x+10,379,244,ink,{align:"center",size:22});
      }
    } else {
      const x=55;
      if(n===1) {
        drink(x+103,241,1.15);
        slice(x+497,404,1.33,205,true);
      } else if(n===4) {
        pizza(x+157,333,.69);
        slip(x+343,240,164,183);
        for(let j=0;j<4;j++)line(x+363,302+23*j,x+480-j*10,302+23*j,ink,3);
      } else {
        slice(x+8,370,1.2,-12,true);
        slice(x+484,356,1.2,190);
        s.text("?",x+210,263,74,112,72,ink,{...bold,...center});
      }
      page.items.forEach((_,i)=>{
        const y=236+i*123;
        box(614,y,300,97,i?yellow:olive,ink,2);
        pair(i,631,y+15,270,ink,{size:24});
      });
    }
  }
  footer(ink);
}

// Botanical silhouettes use different leaf habits for the floor, counter and shelf.
function plantLease(s) {
  const {n,slide,page,ink,paper,a,tag,title,body,pair,footer,art,line,box}=s;
  const ivory="FFFAF0", clay="D76940", olive="95AF56", green="37694E";
  function plant(x,y,k,style) {
    art(["Floor tree","Desk bowl","Shelf vine"][style],x,y,k,({path,line,curve,oval,box})=>{
      function leaf(u,v,du,dv,w,c) {
        const tip=[u+du,v+dv], r=Math.hypot(du,dv);
        const at=(t,g)=>[u+du*t-dv/r*w*g,v+dv*t+du/r*w*g];
        path(c,[[u,v],[...at(.25,-1),...at(.7,-1),...tip],[...at(.74,.93),...at(.26,1.1),u,v]]);
        line(u,v,...at(.78,0),c===olive?ink:olive,1.35);
      }
      if(style===0) {
        curve([[143,281],[151,206,113,114,161,26]],ink,5);
        for(const [u,v,du,dv,w,c] of [[142,236,114,-83,44,green],[137,206,-124,-58,44,ink],
          [136,164,115,-73,39,olive],[133,136,-115,-82,48,green],[141,95,96,-72,40,ink],
          [152,61,-63,-59,23,olive],[140,248,-83,-19,30,olive]]) leaf(u,v,du,dv,w,c);
      } else if(style===1) {
        for(let i=0;i<9;i++) {
          const t=(i-4)*.345;
          leaf(133,275,Math.sin(t)*132,-Math.cos(t)*(i%2===0?160:116),37,[ink,green,olive][i%3]);
        }
      } else {
        for(let i=0;i<4;i++) {
          const u=i*54+50;
          curve([[133,271],[133,207,u,204,u,154]],ink,3);
          leaf(u,160,i>1?29:-27,-68+i*6,29,i%2?green:olive);
          leaf(u,182,i>1?-28:32,-24,19,ink);
        }
      }
      oval(134,365,120,10,"D9BBB5");
      if(style===1){
        path(a,[[26,263],[241,263],[232,399,36,399,26,263]]);
        line(42,300,225,300,paper,4);
      } else {
        path(style?ink:clay,[[61,256],[207,256],[191,358],[181,371,85,371,77,358]]);
        box(55,251,158,24,style?green:a);
        for(let j=0;j<5;j++) line(99+j*17,285,101+j*16,352,paper,2);
      }
      if(style===2) {
        for(const side of [-1,1]) {
          const u=134+side*95;
          curve([[131,254],[u,202,u,253,u,329]],green,3);
          for(let i=0;i<4;i++) leaf(u,255+i*21,side*(i%2===0?34:-24),29,15,i%2?green:olive);
        }
      }
    });
  }
  slide.background={color:n===0||n===4?paper:ivory};
  if(!n) {
    box(0,415,960,69,ivory);
    plant(52,20,1.13,0);plant(222,151,.81,1);plant(682,236,.6,2);
    tag(451,59,433,a);
    title(445,108,482,104,66,ink,italic);
    body(452,221,399,79,22,ink);
    line(465,329,659,329,a,1.7);
  } else if(n===2||n===5) {
    tag(42,25,876,a,center);
    title(37,50,886,62,42,ink,{...italic,...center});
    body(90,115,780,68,19,ink,center);
    box(0,363,960,121,paper);
    page.items.forEach((_,i)=>{
      const x=45+292*i;
      plant(x+65,183,.52,(i+(n===5?1:0))%3);
      pair(i,x,391,286,ink,{caption:a,size:23,align:"center",fontFace:serif});
    });
  } else if(n===3) {
    box(0,0,339,481,paper);
    plant(25,31,1.11,0);
    tag(378,38,491,a);
    title(375,74,547,108,40,ink,serifBold);
    body(378,180,527,112,19,ink);
    page.items.forEach(([key,value],i)=>{
      const y=300+i*56;
      line(380,y,914,y,a);
      s.label(key,380,y+15,196,a);
      s.text(value,599,y+7,311,40,25,ink,{...serifBold,...right});
    });
  } else {
    const left=n===1||n===6, x=left?414:48, px=left?39:582;
    if(n!==4) box(px,43,333,419,paper);
    else box(px,43,333,419,ivory);
    plant(px+37,58,.97,n===1?1:n===6?2:0);
    tag(x,48,475,a);
    title(x-3,80,507,114,42,ink,italic);
    body(x,203,489,119,20,ink);
    line(x,345,x+490,345,a,1.3);
    page.items.forEach((_,i)=>pair(i,x+i*252,367,242,ink,{caption:a,size:22,fontFace:serif}));
  }
  footer(ink);
}

// Festival posters alternate a loudspeaker with strips of campaign copy.
function openCall(s) {
  const {n,slide,page,ink,a,paper,tag,title,body,pair,footer,line,box,art}=s;
  const orchid="8D43B6",cream="FFFAF3";
  function horn(x,y,k) {
    art("Festival loudspeaker",x,y,k,({path,line,oval,dot})=>{
      path(orchid,[[91,183],[155,169],[194,310],[154,333],[134,322]],ink,6);
      path(a,[[127,209],[163,189],[181,235],[164,242]],ink,5);
      path(cream,[[21,138],[100,116],[135,219],[51,241],[25,241,11,209,7,166],[9,144,21,138]],ink,7);
      line(26,162,41,212,orchid,11);
      path(paper,[[80,123],[299,6],[361,245],[114,226]],ink,7);
      path(orchid,[[102,191],[334,165],[362,245],[114,226]]);
      line(114,225,362,245,ink,7);
      oval(331,126,62,125,a,ink,7,-15);
      oval(331,126,45,104,ink,null,0,-15);
      path(cream,[[286,103],[325,84],[348,86,365,153,339,159],[309,162]]);
      oval(334,122,14,38,paper,ink,5,-14);
      dot(92,185,21,ink);dot(92,185,9,a);
      line(144,114,241,66,cream,7);
    });
  }
  function rays(x,y,k,color) {
    art("Sound bursts",x,y,k,({line})=>{
      for(let i=-1;i<=1;i++) line(7,i*31,63-(i?10:0),i*58,color,10);
    });
  }
  const dark=[0,2,5,7].includes(n);
  const fg=dark?cream:ink;
  slide.background={color:dark?ink:n===3?a:paper};
  if(!n) {
    box(44,52,320,35,a);tag(59,58,288,ink,code);
    title(39,101,490,207,78,cream,bold,2);
    body(44,318,400,106,22,paper);
    horn(448,89,1.02);rays(866,188,1,a);
    line(42,470,918,470,paper,3);
  } else if(n===2 || n===5) {
    tag(43,31,695,a,code);rays(861,60,.64,paper);
    title(40,75,856,69,42,fg);
    body(43,153,796,75,20,fg);
    page.items.forEach(([key,value],i)=>{
      const x=40+i*19,y=254+i*76;
      box(x,y,832,66,[a,cream,paper][i]);
      s.label(key,x+27,y+21,220,ink,code);
      s.text(value,x+284,y+4,484,56,33,ink,bold);
      s.path(ink,[[x+776,y+20],[x+806,y+33],[x+776,y+46]]);
    });
  } else if(n===3) {
    tag(42,32,704,ink,code);
    title(40,79,875,62,43,ink);
    body(42,139,806,84,20,ink);
    page.items.forEach((_,i)=>{
      const x=42+297*i;
      box(x,257,278,191,ink);
      for(let j=0;j<8;j++) {
        box(x+11+j*33,267,23,12,a);box(x+11+j*33,425,23,12,a);
      }
      pair(i,x+12,305,254,cream,{caption:paper,align:"center",size:36,gap:35});
    });
  } else {
    tag(45,36,555,dark?a:ink,code);
    title(41,84,488,122,43,fg);
    body(44,211,460,136,20,fg);
    page.items.forEach((_,i)=>{
      const x=43+245*i;
      box(x,373,231,86,i?a:dark?paper:ink);
      pair(i,x+14,382,207,i||dark?ink:white,{size:20});
    });
    if(n===4) {
      box(566,82,349,374,ink);
      horn(600,141,.67);
      rays(861,205,.58,a);
      s.label("Call for entries",591,386,301,a,{...code,...center,charSpacing:1});
    } else {
      horn(531,125,.87);
      rays(886,201,.72,dark?a:ink);
    }
  }
  footer(fg);
}

// A fictitious loop connects a gate and a footbridge. Solid and broken
// paths remain distinguishable in grayscale. No geographic data is used.
function trailMap(s) {
  const {n,slide,page,ink,paper,a,tag,title,body,pair,footer,box,line,art}=s;
  const water="7BC8DE", wood="286955", field="B9D6A5", sun="F5BC38";
  function map(x,y,k,mode) {
    art("Riverside park diagram",x,y,k,({path,box,curve,line,dot})=>{
      box(0,0,423,356,paper);
      path(field,[[0,0],[194,0],[167,65,64,74,104,140],[136,199,56,239,0,231]]);
      path(field,[[156,356],[191,288,282,324,301,246],[315,207,367,187,423,209],[423,356]]);
      const stream=[[235,0],[235,93,129,99,183,178],[237,250,261,272,261,356]];
      curve(stream,water,29);
      curve(stream,white,1.5);
      const loop=[[77,289],[107,228,16,116,146,126],[204,132,228,39,322,64],
        [407,86,316,138,359,194],[390,252,300,290,227,263],[168,239,159,324,77,289]];
      curve(loop,white,13);curve(loop,mode==="old"?ink:a,7);
      for(let j=0;j<6;j++) {
        const u=353+j*9,v=183-j*14;
        line(u,v,u+5,v-9,mode==="old"?ink:wood,5);
      }
      for(const [u,v] of [[37,56],[76,32],[96,86],[47,209],[301,159],[337,286],[377,259],[174,308]]) {
        line(u,v+6,u,v+23,ink,4);
        path(wood,[[u-16,v+10],[u-8,v-4],[u-13,v-4],[u,v-30],[u+13,v-4],[u+8,v-4],[u+16,v+10]]);
      }
      dot(76,287,16,ink);dot(76,287,7,sun);
      if(mode!=="old") {
        for(const j of [-10,10]) line(159,120+j,211,111+j,ink,4);
        for(let step=0;step<6;step++)line(164+step*8,113-step*1.4,164+step*8,126-step*1.4,ink,2.4);
        for(const j of [-10,10]) line(213,257+j,269,277+j,ink,4);
        for(let step=0;step<6;step++)line(221+step*8,252+step*2.9,216+step*8,266+step*2.9,ink,2.4);
      }
      if(mode==="test"||mode==="old"){
        dot(353,182,34,null,ink,3);dot(353,182,25,null,ink,1.5);
        line(376,205,409,238,ink,9);
      }
    });
  }
  function key(x,y,i){
    if(!i) line(x,y,x+70,y,a,6);
    if(i===1) for(let j=0;j<4;j++) line(x+j*19,y,x+12+j*19,y,wood,5);
    if(i===2) {
      for(const d of [-8,8])line(x,y+d,x+70,y+d,ink,3);
      for(let j=0;j<7;j++)line(x+5+j*10,y-8,x+5+j*10,y+8,ink,2);
    }
  }
  slide.background={color:white};
  if(!n) {
    box(0,0,960,482,ink);
    box(446,45,477,402,white);
    map(452,51,1.1,"new");
    tag(43,64,367,sun,code);
    title(39,103,389,163,66,white,bold,2);
    body(43,271,348,88,22,paper);
    s.label("Gate to footbridge",43,409,340,sun,code);
  } else if(n===2) {
    tag(43,32,632,a,code); title(40,62,880,64,38,ink);
    map(44,144,.92,"new");
    body(468,127,436,112,19,ink);
    page.items.forEach((_,i)=>{
      const y=240+74*i;
      key(471,y+33,i); pair(i,575,y+3,328,ink,{size:20,caption:a});
    });
  } else if(n===3||n===5) {
    box(0,0,960,219,paper);
    tag(43,24,790,a,code);title(40,57,876,67,40,ink);
    body(43,123,850,73,19,ink);
    line(76,297,670,297,wood,3);
    page.items.forEach((_,i)=>{
      const x=76+i*297;
      s.dot(x,297,19,ink);s.dot(x,297,9,sun);
      pair(i,x-9,346,239,ink,{size:n===3?38:26,caption:a,gap:30});
      if(i<2)line(x+222,330,x+222,444,wood);
    });
  } else {
    const x=n===6?44:514;
    const paperX=n===6?490:42;
    map(paperX,74,1,n===1?"old":n===4?"test":"new");
    tag(x,40,397,a,code);
    title(x-3,76,403,121,36,ink);
    body(x,196,396,144,19,ink);
    page.items.forEach(([label,value],i)=>{
      const y=352+i*58;
      line(x,y,x+396,y,wood);
      s.label(label,x,y+14,149,wood);
      s.text(value,x+138,y+7,259,40,18,ink,{...bold,...right});
    });
  }
  footer(ink,"Concept map only");
}

// Hourly values are read directly from the marked evidence. The cover and
// comparison page use the same zero baseline and relative column heights.
function hourly(s) {
  const {n,slide,page,ink,a,paper,box,line,tag,title,body,pair,footer}=s;
  const steel="45616A", teal="65D5D6", gray="B0C7CD";
  const values=s.deck.slides[3].items.map(row=>Number(row[1].slice(1,-1)));
  const max=Math.max(...values);
  function bars(x,y,w,h,labels) {
    const step=w/3, width=step*.69;
    for(let i=0;i<=4;i++) line(x,y-i*h/4,x+w,y-i*h/4,steel,1);
    for (let i=0;i<3;i++) {
      const mid=x+step*(i+.5), lift=h*values[i]/max;
      box(mid-width/2,y-lift,width,lift,i===1?a:teal);
      if(labels) {
        const [time,value]=page.items[i];
        s.text(time,mid-step/2,y+6,step,37,18,paper,{...center,...code});
        s.text(value,mid-step/2,y-lift-39,step,36,21,white,{...center,...code});
      }
    }
    line(x,y,x+w,y,paper,2.4);
  }
  const dark=[0,3,4,6].includes(n),fg=dark?paper:ink;
  const rule=dark?steel:ink;
  slide.background={color:dark?ink:paper};
  function ticks(y) {
    for(let j=0;j<=60;j++) line(42+j*14.6,y,42+j*14.6,y+(j%5===0?17:7),rule,j%5===0?2:1);
  }
  if(!n) {
    ticks(41);
    tag(42,98,402,a,code);
    title(37,135,467,177,72,paper,code,2);
    body(44,347,405,88,22,white);
    bars(501,435,407,301,false);
  } else if(n===3) {
    tag(43,29,628,a,code);
    title(40,69,881,64,39,white,code);
    line(43,144,916,144,steel);
    body(41,202,294,199,20,paper);
    bars(379,416,537,194,true);
  } else if(n===4) {
    tag(42,36,702,a,code);
    title(41,77,878,69,38,paper,code);
    body(43,153,820,82,19,white);
    page.items.forEach((_,i)=>{
      const x=42+i*454;
      box(x,275,422,171,i?a:paper);
      pair(i,x+29,305,364,ink,{size:51,fontFace:mono,gap:31});
    });
  } else if(n===2 || n===5) {
    tag(43,29,721,ink,code);
    title(40,65,885,67,37,ink,code);
    body(42,130,856,81,20,ink);
    page.items.forEach((_,i)=>{
      const x=42+294*i;
      box(x,252,280,191,ink);
      for(let j=0;j<19;j++) line(x+14+j*14,263,x+14+j*14,263+(j%3?8:17),gray);
      if(n===2){
        s.text(["$","#","÷"][i],x+24,285,227,65,46,a,code);
      } else {
        for(let j=0;j<3;j++) box(x+25+j*72,312,64,12,j<=i?a:steel);
      }
      pair(i,x+24,359,246,white,{size:24,caption:teal,fontFace:mono});
    });
    line(42,467,911,467,ink,1.5);
  } else {
    ticks(29);
    tag(42,71,655,dark?a:ink,code);
    title(40,111,890,78,36,fg,code);
    line(42,204,917,204,rule,2);
    body(43,223,352,187,20,fg);
    page.items.forEach(([label,value],i)=>{
      const y=221+i*117;
      box(439,y+7,9,77,i===1?(dark?a:ink):teal);
      s.label(label,467,y+2,438,dark?gray:steel,code);
      s.text(value,466,y+25,452,46,26,fg,bold);
    });
    line(42,469,917,469,rule,2);
  }
  footer(fg,n===0?"Illustrative hourly pattern":"");
}

// Classroom pieces can be taken apart to close a gap or replace a curved edge.
function polygons(s) {
  const {n,slide,page,ink,a,paper,art,line,dot,box,tag,title,body,pair,footer}=s;
  const pink="FF847F", mint="67D4C6", blue="8DA5F6";
  function piece(x,y,k,kind,color,face=false) {
    const points={
      gap:[[148,163],[24,163],[106,18],[191,163],[185,163]],
      triangle:[[190,163],[24,163],[106,18]],
      house:[[16,80],[100,14],[184,80],[184,165],[16,165]],
      arch:[[16,80],[100,-44,184,80],[184,165],[16,165]],
      dent:[[10,18],[192,18],[143,91],[192,164],[10,164]],
      square:[[19,10],[180,10],[180,170],[19,170]],
    }[kind];
    art("Sorting piece "+kind,x,y,k,({path,curve,dot,oval})=>{
      if(kind==="gap") {
        curve(points,ink,8);dot(148,163,10,pink,ink,3);dot(185,163,7,ink);
      } else {
        path(color,points,ink,7);
        if(face) {
          const v=kind==="triangle"?114:93;
          for(const u of [78,121]) {
            oval(u,v,11,16,white,ink,3);oval(u-2,v,5,8,ink);
          }
          curve([[88,v+21],[101,v+37,113,v+20]],ink,4);
        } else if(kind==="triangle") dot(148,163,9,pink,ink,3);
        else for(const v of points) dot(v.at(-2),v.at(-1),6.5,paper,ink,2.8);
      }
    });
  }
  slide.background={color:paper};
  if(!n) {
    tag(49,40,862,ink,center);
    title(38,76,884,96,68,ink,{...bold,...center});
    piece(85,192,1.24,"house",pink,true);piece(360,193,1.24,"triangle",a,true);
    piece(630,200,1.21,"dent",mint,true);
    body(40,421,880,59,22,ink,center);
    for(const x of [62,893]) {
      line(x-14,110,x+14,110,ink,5);
      line(x,96,x,124,ink,5);
    }
  } else {
    box(0,0,960,14,n%2?mint:a);
    tag(43,31,873,ink,center);title(41,61,878,62,40,ink,{...bold,...center});
    body(75,124,810,75,19,ink,center);
    if(n===2 || n===5) {
      page.items.forEach((_,i)=>{
        const x=47+i*296;
        if(n===5 && i===1)piece(x+53,213,.82,"gap",white);
        else piece(x+53,213,.82,(n===2?["triangle","house","dent"]:["square","gap","arch"])[i],[a,pink,mint][i]);
        pair(i,x,397,273,ink,{align:"center",size:22});
      });
    } else if(n===6) {
      piece(92,205,1.42,"dent",blue);
      line(295,334,402,334,ink,2);dot(295,334,8,paper,ink,3);
      page.items.forEach((_,i)=>{
        box(438,231+i*117,427,98,i?mint:white,ink,3);
        pair(i,459,245+i*117,383,ink,{size:23});
      });
    } else {
      page.items.forEach((_,i)=>{
        const x=61+435*i;
        if(n===7) {
          box(x,216,397,161,white,ink,2);
          for(let r=0;r<5;r++) for(let j=0;j<12;j++) dot(x+34+30*j,236+30*r,2,"8D8EB0");
        } else {
          piece(x+95,202,1.03,(n===3?["house","arch"]:["gap","triangle"])[i],i?mint:a);
          if(i && n===4) line(x+249,370,x+286,370,pink,5);
        }
        pair(i,x,394,397,ink,{size:23,align:"center"});
      });
      if(n===4) {
        line(429,304,522,304,ink,5); s.path(ink,[[518,291],[540,304],[518,317]]);
      }
    }
  }
  footer(ink);
}

// The bell line is typeset twice. Its surrounding verse is the variable.
function refrain(s) {
  const {n,slide,page,ink,a,paper,tag,title,body,pair,text,footer,line,box,dot,art}=s;
  const blue="334593", sea="737BCD", peach="FBD1A8";
  function tide(x,y,k,repeat) {
    art("Harbor current",x,y,k,({curve})=>{
      for(let i=0;i<repeat;i++) {
        const v=i*8;
        curve([[0,v+29],[64,v-3,112,v-6,175,v+25],[244,v+57,294,v+51,351,v+24],
          [417,v-7,448,v+45,480,v+29]],i%3===0?peach:sea,i%3===0?2.8:1.8);
      }
    });
  }
  function bell(x,y,k) {
    art("Brass harbor bell",x,y,k,({path,dot,oval,line,curve})=>{
      dot(104,32,22,null,peach,9);
      dot(104,187,24,a);
      path(a,[[16,175],[55,147,41,109,52,80],[69,28,139,28,156,80],
        [167,109,153,147,192,175],[192,184],[16,184]]);
      path(peach,[[55,156],[78,126,56,79,97,60],[84,97,98,117,87,156]]);
      oval(104,181,92,9,paper);
      line(36,165,170,165,ink,3);
      for(const j of [0,1]){
        const dx=j*10;
        curve([[35-dx,64],[6-dx,88,12-dx,120,21-dx,132]],peach,3);
        curve([[173+dx,64],[202+dx,88,196+dx,120,187+dx,132]],peach,3);
      }
    });
  }
  const night=[0,2,7].includes(n);
  const fg=night?paper:ink;
  slide.background={color:night?ink:paper};
  if(!n){
    tag(42,42,876,peach,center);
    bell(392,77,.84);
    title(37,265,886,95,73,paper,{...italic,...center});
    body(55,357,850,52,21,peach,center);
    tide(0,416,1,4); tide(480,416,1,4);
  } else if(n===2 || n===4) {
    tag(43,33,864,night?a:blue,center);
    title(40,71,880,75,43,fg,{...serifBold,...center});
    body(95,148,770,83,20,fg,center);
    line(480,267,480,433,night?sea:blue,1);
    page.items.forEach(([label,verse],i)=>{
      const x=30+i*466;
      s.label(label,x,260,434,night?peach:blue,center);
      text(verse,x,306,434,55,31,fg,{...italic,...center});
      if(n===2) text("The bell calls me.",x,358,434,56,31,a,{...italic,...center});
      else {dot(x+216,403,4,blue);line(x+150,403,x+200,403,blue);line(x+232,403,x+282,403,blue);}
    });
  } else if(n===3 || n===5) {
    tag(45,37,824,blue);
    title(43,81,875,72,43,ink,serifBold);
    body(45,159,819,86,20,ink);
    box(0,282,960,199,ink);
    const col=879/page.items.length;
    page.items.forEach((_,i)=>{
      if(i)line(40+i*col,320,40+i*col,439,sea);
      pair(i,48+i*col,324,col-16,paper,{align:"center",size:n===3?51:29,caption:peach,fontFace:serif,gap:35});
    });
  } else {
    box(0,0,313,480,night?blue:ink);
    bell(55,80,.98);
    tide(0,322,.65,14);
    tag(363,40,552,night?a:blue);
    title(359,82,558,118,42,fg,italic,n===1?3:undefined);
    body(362,203,527,130,20,fg);
    line(363,356,908,356,night?a:blue);
    page.items.forEach((_,i)=>pair(i,363+i*274,384,255,fg,{size:22,fontFace:serif,caption:night?peach:blue}));
  }
  footer(fg,n===0?"An original sample poem":"Invented text for discussion");
}

// The interview sketch shows the reported building, never a prescribed route.
function homeAccess(s) {
  const {n,slide,page,ink,paper,a,art,tag,title,body,pair,footer,line,box,dot}=s;
  const wall="AABEF4", side="6987D4", coral="FF835D", blue="3151A3";
  function building(x,y,k,kind) {
    art(["Entry steps","Lift doors","Courtyard gate"][kind],x,y,k,({box,line,path,dot})=>{
      if(kind===0) {
        path(wall,[[8,312],[227,245],[394,278],[185,355]]);
        path(ink,[[229,16],[360,47],[360,268],[229,238]]);
        path(blue,[[229,16],[177,36],[177,254],[229,238]]);
        path(paper,[[250,57],[337,77],[337,238],[250,220]]);
        path(side,[[257,65],[328,81],[328,222],[257,208]]);
        dot(315,150,6,white);
        for(let j=3;j>=0;j--){
          const u=18+j*49,v=285-j*29;
          path(blue,[[u+155,v+29],[u+206,v+12],[u+206,327-j*17],[u+155,344-j*17]],ink,1.5);
          path(side,[[u,v],[u+155,v+29],[u+155,v+59],[u,v+30]],ink,1.5);
          path(white,[[u,v],[u+51,v-17],[u+206,v+12],[u+155,v+29]],ink,2);
        }
        for(let j=0;j<3;j++){
          const u=31+j*71,v=285-j*42;
          line(u,v,u,v-109,ink,6);
        }
        line(22,186,202,80,ink,13);line(22,186,202,80,coral,8);
      } else if(kind===1) {
        box(53,40,265,279,blue);box(75,82,220,237,ink);
        box(82,89,99,230,wall);box(189,89,99,230,wall);
        box(326,158,28,77,ink);dot(340,178,7,coral);dot(340,212,7,paper);
        path(white,[[163,68],[174,53],[185,68]]);
        path(white,[[194,53],[205,68],[216,53]]);
        line(32,322,372,322,ink,6);
      } else {
        box(40,54,43,262,blue);box(312,54,43,262,blue);
        for(let j=0;j<10;j++){
          const u=97+j*22,v=90-Math.sin(j*Math.PI/9)*41;
          box(u,v,9,300-v,side);
          path(ink,[[u-5,v+2],[u+4,v-18],[u+13,v+2]]);
        }
        box(82,118,232,14,ink);box(82,249,232,14,ink);
        box(176,163,42,31,coral,ink,2);dot(197,178,5,ink);
        line(20,316,381,316,ink,5);
      }
    });
  }
  slide.background={color:n===0||n===3?paper:white};
  if(!n) {
    box(0,0,960,24,ink);
    tag(42,89,389,a);
    title(38,140,388,163,62,ink,bold,2);
    body(43,315,347,90,24,ink);
    building(425,38,1.24,0);
  } else if(n===2||n===5) {
    tag(43,28,720,a);
    title(40,58,882,65,37,ink);
    body(43,125,844,73,19,ink);
    if(n===2) {
      building(81,212,.46,0);
      art("Shared hall",383,216,.48,({box,path,line})=>{
        box(0,0,390,311,wall);box(131,76,128,159,side);
        path(ink,[[0,311],[131,235],[259,235],[390,311]]);
        path(blue,[[0,0],[131,76],[259,76],[390,0]]);
        box(157,111,76,124,paper);line(157,112,157,235,ink,5);
        line(131,76,131,235,ink,4);line(259,76,259,235,ink,4);
      });
      building(680,217,.45,1);
    } else {
      line(177,302,765,302,blue,4);
      for(let i=0;i<3;i++) {
        const x=177+i*294;
        dot(x,302,73,paper);dot(x,302,64,white,blue,2);
        box(x-24,266,48,70,paper,ink,2);box(x-13,260,26,12,coral,ink,1.5);
        for(let q=0;q<3;q++) line(x-14,289+13*q,x+14,289+13*q,q<=i?ink:wall,3);
      }
    }
    page.items.forEach((_,i)=>pair(i,40+294*i,393,276,ink,{caption:blue,size:22,align:"center"}));
  } else if(n===3 || n===6) {
    tag(43,36,648,a);
    title(40,69,883,68,39,ink);
    body(43,144,827,88,20,ink);
    page.items.forEach((_,i)=>{
      const x=42+453*i;
      box(x,266,421,179,i?white:ink,ink,2);
      if(i) for(let j=0;j<14;j++)line(x+21+27*j,283,x+32+27*j,283,a,3);
      else line(x+20,283,x+400,283,coral,3);
      pair(i,x+26,307,362,i?ink:white,{size:35,caption:i?a:paper,gap:35});
    });
  } else {
    box(0,0,360,480,paper);
    building(19,84,.816,n===4?2:n===7?1:0);
    tag(403,37,508,a);
    title(401,70,509,116,39,ink,bold,n===1?3:n===4?2:undefined);
    body(403,180,502,136,19,ink);
    line(403,348,912,348,blue,1);
    page.items.forEach((_,i)=>pair(i,403+260*i,372,252,ink,{caption:blue,size:21}));
  }
  footer(ink,"Fictional case for discussion");
}

// A ribbon and a stage curtain supply two visual cues for the same spelling.
function voiceReview(s) {
  const {n,slide,page,ink,a,paper,box,line,art,tag,title,body,text,pair,footer}=s;
  const violet="6042CD",hot="FD72BC", mint="9FE9CD";
  function bow(x,y,k) {
    art("Knotted ribbon",x,y,k,({path,curve})=>{
      path(hot,[[136,69],[118,144,78,167,56,194],[102,189],[117,218],[163,77]],ink,5);
      path(hot,[[132,84],[143,151,182,188,215,213],[218,180],[258,172],[198,146,169,107,161,67]],ink,5);
      for(const side of [-1,1]) {
        const p=(a,b)=>[149+a*side,b];
        path(hot,[p(0,67),[...p(105,-6),...p(110,1),...p(133,33)],
          [...p(147,59),...p(141,115),...p(122,126)],[...p(95,144),...p(18,99),...p(0,96)]],ink,5);
        curve([p(4,85),[...p(78,76),...p(120,89),...p(120,126)]],ink,4);
        curve([p(22,68),[...p(60,43),...p(89,34)]],white,4);
      }
      path(a,[[124,65],[147,51,172,62],[180,98],[153,114,126,101]],ink,5);
    });
  }
  function stage(x,y,k) {
    art("Curtain call",x,y,k,({path,box,dot,line,oval})=>{
      box(5,9,282,194,violet,ink,4);
      path(a,[[131,16],[176,16],[244,190],[39,190]]);
      oval(141,190,102,16,a);
      for(const sign of [-1,1]){
        const p=(a,b)=>[146+a*sign,b];
        path(hot,[p(2,10),p(144,10),p(144,207),p(85,207),[...p(84,176),...p(110,150),...p(106,117)],
          [...p(72,108),...p(27,64),...p(2,10)]],ink,4);
        line(...p(98,119),...p(142,119),ink,5);
      }
      line(126,184,140,123,ink,10);line(140,123,153,184,ink,10);
      line(140,127,185,105,ink,17);dot(197,110,14,ink);
      line(169,115,166,157,ink,6);
    });
  }
  const dark=[0,3,6].includes(n);
  const fg=dark?white:ink;
  slide.background={color:dark?ink:paper};
  if(!n) {
    tag(43,37,731,a,code);
    title(36,86,890,114,82,white,code);
    body(44,194,868,53,23,paper);
    box(42,285,876,167,a);
    bow(66,298,.62);
    stage(709,299,.61);
    text("bow",258,278,438,165,126,ink,{...bold,...center});
  } else if(n===1||n===2) {
    tag(42,25,822,violet,code);
    title(39,59,887,69,40,ink);
    body(41,127,845,76,20,ink);
    for(let i=0;i<2;i++){
      const x=42+i*452;
      box(x,241,422,204,i?mint:a,ink,2);
      if(!i)bow(x+14,279,.51);
      else stage(x+15,279,.52);
      const [k,v]=page.items[i];
      text(k,x+184,286,230,48,21,ink,code);
      text(v,x+184,340,231,53,24,ink,bold);
    }
  } else if(n===3||n===5) {
    tag(44,28,825,dark?a:violet,code);
    title(41,65,879,69,39,fg);
    body(43,137,830,77,19,fg);
    page.items.forEach((_,i)=>{
      const x=42+294*i;
      box(x,251,273,197,[mint,hot,a][i]);
      if(n===5) {
        for(let j=0;j<3;j++) s.dot(x+33+j*25,289,8,j===i?ink:null,ink,2);
      }
      pair(i,x+22,n===3?288:328,236,ink,{size:n===3?51:21,gap:32,fontFace:mono});
    });
  } else {
    box(0,0,385,477,dark?hot:violet);
    if(n===6)stage(39,125,1.05);
    else bow(37,128,1.04);
    tag(422,37,473,dark?a:violet,code);
    title(419,77,497,121,39,fg,bold,n===6?3:2);
    body(422,196,470,142,19,fg);
    page.items.forEach(([k,v],i)=>{
      const y=350+i*58;
      line(422,y,911,y,dark?paper:violet,1.3);
      s.label(k,422,y+14,170,dark?a:violet,code);
      text(v,605,y+6,305,38,22,fg,{...bold,...right});
    });
  }
  footer(fg,n===0?"Paired reading prompts":"");
}

// A hat block in profile, with interchangeable crowns, brim widths and trim.
function hats(s) {
  const {n,slide,page,ink,paper,a,tag,title,body,pair,footer,art,line,box}=s;
  const sky="B9DCE3", rust="B54432",gold="EEB965", rose="B16577";
  function hat(x,y,k,trim,width,color,head) {
    art(head?"Hat on display form":"Occasion hat",x,y,k,({path,oval,curve,dot,line})=>{
      const shadow=color===ink?rose:ink;
      if(head) {
        path("E2B488",[[110,145],[126,195,126,224,103,244],[104,276],[91,294],[215,294],
          [189,273,189,249,201,230],[236,233,243,223,240,199],[258,196],[237,162],[230,116]],ink,2);
        path(paper,[[134,162],[205,154],[211,188,207,214,179,230],[165,241,165,276,193,292],
          [102,292],[138,266,137,227,134,162]]);
        oval(151,297,81,9,ink);oval(151,291,72,7,gold);
      }
      const left=160-width, right=160+width, rise=trim?45:9;
      path(shadow,[[left,136+rise],[left-3,193+rise,right-6,193-rise,right,136-rise],
        [219,93,70,114,left,136+rise]]);
      path(color,[[left,136+rise],[left,109+rise,91,99,116,95],[189,81,285,55,right,136-rise],
        [right-15,168-rise,63,199,left,136+rise]],ink,2.4);
      path(color,[[80,132],[82,75,70,30,136,22],[224,6,222,51,237,110],
        [203,139,134,147,80,132]],ink,2.4);
      curve([[100,72],[104,33,128,39,162,31]],color===sky?white:gold,3);
      path(shadow,[[81,98],[129,109,187,105,227,80],[237,110],[211,135,135,149,80,132]],ink,1);
      curve([[88,123],[147,135,194,121,230,105]],gold,3);
      const u=trim?172:105,v=trim?118:122;
      path(rust,[[u,v],[u-69,v-38,u-65,v+13,u-9,v+7],[u-32,v+39],[u+6,v+21],[u+1,v+6],
        [u+63,v-2,u+48,v-46,u,v]],ink,2);
      dot(u,v,12,gold,ink,2);
      if(!trim){
        path(rust,[[u-3,v-8],[u-66,86,4,41,48,16],[80,20,94,68,u-3,v-8]]);
        curve([[u,v],[69,55,56,40,48,25]],paper,2);
        line(u-22,85,u-27,59,paper,1.8);
      }
    });
  }
  const dark=[0,4,7].includes(n),fg=dark?paper:ink;
  slide.background={color:dark?ink:paper};
  if(!n) {
    s.oval(680,244,211,228,sky);
    hat(463,48,1.34,false,154,a,true);
    tag(47,77,406,a);
    title(43,126,454,107,76,paper,italic);
    line(49,255,427,255,gold);
    body(49,277,389,103,23,paper);
  } else if(n===2||n===5) {
    tag(46,27,868,ink,center);
    title(40,61,880,62,41,ink,{...center,...italic});
    body(79,127,802,68,19,ink,center);
    const w=880/page.items.length;
    page.items.forEach((_,i)=>{
      const x=40+i*w;
      if(i)line(x,216,x,447,rose);
      const k=n===2 ? .88 : .74;
      hat(x+w/2-160*k,216,k,n===2&&i===1,n===2&&i?121:153,[a,sky,ink][i],false);
      pair(i,x+4,395,w-8,ink,{fontFace:serif,align:"center",size:23});
    });
  } else if(n===3 || n===6) {
    tag(45,39,576,ink);
    title(42,78,880,70,44,ink,serifBold);
    body(45,144,817,85,20,ink);
    line(45,252,915,252,ink);
    page.items.forEach((_,i)=>{
      const x=45+448*i;
      hat(x,285,.65,i===1,i===1?115:151,i===1?sky:a,false);
      pair(i,x+229,309,186,ink,{fontFace:serif,size:26,gap:33});
    });
  } else {
    const reverse=n===4;
    const x=reverse?43:466, hx=reverse?537:45;
    box(hx,39,377,418,sky);
    hat(hx+8,65,1.125,n===1,n===1?122:154,n===4?a:ink,true);
    tag(x,54,432,dark?a:ink);
    title(x-3,92,447,114,43,fg,italic,n===1?2:undefined);
    body(x,216,433,116,20,fg);
    line(x,357,x+435,357,dark?gold:ink,1.3);
    page.items.forEach((_,i)=>pair(i,x+216*i,381,211,fg,{size:21,fontFace:serif,caption:dark?a:ink}));
  }
  footer(fg);
}

// Envelope folds expose the message only in the recoverable draft state.
function undoSend(s) {
  const {n,slide,page,a,ink,paper,tag,title,body,pair,footer,box,art,line,dot}=s;
  const orange="FD723E", butter="FFECA5", pale="A1C6FF";
  function envelope(x,y,k,state) {
    art("Mail "+state,x,y,k,({path,box,line,curve,dot})=>{
      const open=state==="draft", back=state==="hold"?butter:orange;
      if(open)path(orange,[[5,106],[150,9],[295,106]],ink,4);
      box(5,106,290,171,back,ink,4);
      if(open) {
        box(37,49,226,173,white,ink,4);
        for(let i=0;i<3;i++)line(61,74+24*i,234-i*36,74+24*i,a,6);
      }
      path(state==="hold" ? "FFD981":"FF9B6D",[[5,106],[149,196],[295,106],[295,277],[5,277]],ink,4);
      path(back,[[5,277],[126,185],[150,168,174,185],[295,277]],ink,4);
      if(!open)path(back,[[5,106],[295,106],[161,209],[149,218,137,209]],ink,4);
      if(state==="hold") {
        dot(257,254,53,white,ink,4);dot(257,254,42,a);
        for(const j of [-1,1])box(250+j*13,233,14,41,white);
      } else if(state==="sent") {
        dot(256,254,52,a,ink,4);
        line(230,252,249,272,white,8);line(249,272,284,232,white,8);
      } else if(state==="return") {
        curve([[33,83],[90,-3,243,6,263,87]],a,14);
        path(a,[[10,94],[29,31],[73,90]]);
      }
    });
  }
  function arrow(x,y,k){
    art("Undo arrow",x,y,k,({path,curve})=>{
      curve([[17,92],[84,-16,252,31,275,135]],a,22);
      path(a,[[0,120],[6,26],[85,88]]);
    });
  }
  slide.background={color:n===0 || n===6?paper:white};
  if(!n){
    envelope(516,96,1.32,"closed");arrow(531,38,1.25);
    tag(43,81,435,a,code);
    title(38,157,462,107,76,ink,bold);
    body(45,269,400,83,22,ink);
    for(let i=0;i<5;i++)box(46+69*i,406,58,10,i<3?a:pale);
  } else if(n===2||n===5) {
    tag(42,26,724,a,code);
    title(39,55,884,65,40,ink);
    body(42,124,825,73,19,ink);
    if(n===5) line(171,292,779,292,a,4);
    page.items.forEach((_,i)=>{
      const x=43+i*295;
      if(n===5)dot(x+139,293,90,paper,white,7);
      envelope(x+59,n===2&&i===1?209:191,.53,(n===2?["hold","draft","sent"]:["hold","return","sent"])[i]);
      pair(i,x,398,276,ink,{caption:a,align:"center",size:22});
    });
  } else if(n===3) {
    box(0,0,397,482,a);
    tag(38,41,336,butter,code);
    title(36,90,325,146,39,white);
    body(39,248,307,201,19,white);
    page.items.forEach(([key,v],i)=>{
      const y=63+136*i;
      envelope(446,y-12,.337,["hold","draft","closed"][i]);
      s.label(key,581,y+37,192,a);
      s.text(v,760,y+10,145,72,40,ink,{...right,...code});
      line(440,y+112,909,y+112,pale,1.5);
    });
  } else {
    const x=n===1||n===7?42:435,ex=x===42?585:57;
    tag(x,40,460,a,code);
    title(x-3,82,481,115,40,ink,bold,n===4||n===6?3:n===1?2:undefined);
    body(x,202,463,126,19.5,ink);
    page.items.forEach((_,i)=>{
      const u=x+i*238;
      box(u,358,221,96,i?a:ink);
      pair(i,u+15,374,198,white,{caption:butter,size:20});
    });
    dot(ex+153,253,177,n===6?white:paper);
    envelope(ex+11,n===1||n===6?72:123,.95,n===1?"closed":n===4?"draft":n===6?"hold":"return");
    if(n===1)s.text("?",ex+117,99,94,74,58,ink,{...bold,...center});
  }
  footer(ink);
}
