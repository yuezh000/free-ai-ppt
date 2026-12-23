import {
  generateTemplateBatch, white, bold, center, serifBold, italic, serif, code, mono,
} from "./template-canvas.mjs";

const centered = { ...bold, ...center };
const display = { ...serifBold, ...center };

await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-23.json", import.meta.url), {
  "business-plan": harvest,
  "pitch-deck": reissue,
  "company-profile": workshop,
  marketing: sunglasses,
  "project-proposal": pier,
  "sales-report": visits,
  education: phonics,
  "thesis-defense": arches,
  medical: calls,
  "artificial-intelligence": pianoRoll,
  portfolio: tiger,
  "product-roadmap": servings,
});

// Only the typesetting is shared. Each drawing has its own coordinate system
// so that its grouped parts can be moved together or edited individually.
function entries(s,x,y,w,color,options={}) {
  const step=w/s.page.items.length;
  s.page.items.forEach((_,i)=>s.pair(i,x+i*step,y,step-4,color,{align:"center",...options}));
}

// An illustrated produce circular. A count of crates stands for one week's
// stock. A hatched space on the short-harvest page is an unfilled request.
function harvest(s) {
  const {slide,n,ink,paper,a,art,box,tag,title,body,footer,line}=s;
  const cap="C77347", clay="8C3823", shade="E6BC83", olive="455F34", leaf="BACA87";
  function cluster(x,y,k) {
    art("Oyster mushrooms",x,y,k,g=>{
      g.oval(202,339,175,14,shade);
      for(const [x,y,dx,dy] of [[183,315,-172,-121],[195,301,190,-139],[183,329,-130,-32],[207,333,160,-8]]) {
        g.path(olive,[[x,y],[x+dx*.15,y+dy,x+dx,y+dy],[x+dx*.78,y+dy*.2,x,y]]);
        g.curve([[x,y],[x+.34*dx,y+dy*.56,x+.86*dx,y+dy*.88]],leaf,2);
      }
      for(const [cx,cy,r,hue] of [[167,62,117,clay],[283,137,113,cap],[90,192,86,a],[255,242,77,clay]]) {
        g.path(paper,[[cx-r,cy],[cx-14,cy+30,162,321,171,337],[218,337],[222,303,cx+47,cy+45,cx+r,cy]],ink,2);
        for(let i=-4;i<=4;i++) {
          g.curve([[cx+i*r/5,cy+6],[cx+i*r/5,cy+51,193+i*5,cy+(332-cy)*.65,193+i*4,331]],cap,1.6);
        }
        g.path(hue,[[cx-r,cy+5],[cx-r,cy-r*.52,cx-.38*r,cy-r*.51,cx,cy-r*.44],
          [cx+r*.46,cy-r*.65,cx+r,cy-r*.36,cx+r,cy],
          [cx+r*.73,cy+26,cx+r*.47,cy+25,cx+r*.18,cy+10],
          [cx-r*.34,cy+29,cx-r*.64,cy-4,cx-r,cy+5]],ink,2);
        g.curve([[cx-.69*r,cy-.11*r],[cx-.33*r,cy-.35*r,cx-.2*r,cy-.28*r,cx+.09*r,cy-.28*r]],shade,3);
      }
    });
  }
  function crate(x,y,k,tint,empty=false) {
    art(empty?"Unfilled order":"Restaurant crate",x,y,k,g=>{
      if(empty) {
        g.box(0,19,94,53,null,clay,1.5);
        for(let i=0;i<6;i++)g.line(5+14*i,67,17+14*i,25,cap,1.5);
        return;
      }
      for(let j=0;j<3;j++){
        g.box(13+29*j,10,8,22,paper,ink,1);
        g.oval(17+29*j,11,14,9,j===1?clay:cap,ink,1.4);
      }
      g.box(0,21,94,51,tint,ink,2);
      g.box(29,29,36,7,paper,ink,1);
      for(let j=0;j<2;j++)g.line(1,46+12*j,93,46+12*j,ink,1.4);
      for(const x of [9,85])g.line(x,21,x,72,ink,1.6);
    });
  }
  slide.background={color:paper};
  line(40,36,920,36,ink,1.3);
  line(40,482,920,482,ink,1.3);
  if(!n) {
    tag(47,60,407,clay);
    title(44,105,461,188,76,ink,serifBold,2);
    body(49,317,351,104,23,olive);
    cluster(461,56,1.13);
  } else if([2,3,5,6].includes(n)) {
    tag(40,47,880,clay,center);
    title(40,72,880,66,n===6?41:46,ink,display);
    body(126,133,708,66,18.5,ink,center);
    if(n===2) {
      for(let i=0;i<4;i++)crate(87+i%2*106,210+Math.floor(i/2)*77,.93,leaf);
      for(let i=0;i<4;i++)crate(381+Math.floor(i/2)*290+i%2*106,249,.93,i<2?shade:white);
    }
    if(n===6) for(let i=0;i<6;i++)crate(108+i*126,241,1.18,leaf,i===5);
    if(n===3||n===5) {
      for(let i=0;i<3;i++) {
        if(n===3)crate(119+i*290,236,1.46,[leaf,shade,leaf][i]);
        else if(i===1)cluster(417,218,.34);
        else if(i===2)for(let j=0;j<2;j++)crate(659+j*89,255,.85,leaf);
        else {
          box(120,227,131,108,white,ink,1.5);
          line(120,252,251,252,ink,2);
          for(let j=0;j<3;j++)line(137,270+j*22,223-j*13,270+j*22,clay,3);
        }
      }
      for(let i=0;i<2;i++)s.text(n===5?"›":i?"=":"−",295+290*i,245,80,71,46,clay,display);
    }
    line(44,371,916,371,clay);
    entries(s,44,390,872,ink,{fontFace:serif,size:28,caption:clay});
  } else {
    box(42,53,384,410,"F1E1BD");
    if(n===4) {
      for(let i=0;i<4;i++)crate(76+i%2*170,118+Math.floor(i/2)*153,1.54,i<2?leaf:white);
      line(63,246,405,246,olive,2);
    } else if(n===7) {
      cluster(83,74,.75);
      crate(90,181,3.05,leaf);
    } else cluster(57,91,.88);
    tag(468,68,434,clay);
    title(466,100,440,119,43,ink,serifBold);
    body(469,224,424,108,19,ink);
    line(469,358,909,358,olive);
    entries(s,468,374,451,ink,{fontFace:serif,size:24,caption:olive,align:"left"});
  }
  footer(ink);
}

// The perforation in the ticket separates the seat stub from the offer.
// Seat symbols distinguish a hold, a completed purchase and an expired offer.
function reissue(s) {
  const {slide,n,ink,a,paper,art,box,tag,title,body,pair,footer}=s;
  const hot="FF785E", lilac="B79CFF", base=n===4||n===7?a:ink, fg=base===a?ink:white;
  function seat(g,x,y,c,edge) {
    g.path(c,[[x+22,y+100],[x+12,y+21],[x+12,y,x+36,y],[x+120,y],[x+143,y,x+143,y+21],
      [x+134,y+100]],edge,5);
    g.box(x+24,y+108,17,28,edge);g.box(x+113,y+108,17,28,edge);
    g.box(x+6,y+84,143,30,c,edge,5);
    for(const px of [x,x+131])g.box(px,y+60,23,49,c,edge,5);
    g.line(x+38,y+18,x+116,y+18,edge,4);
  }
  function ticket(x,y,k,c,status) {
    art("Perforated seat ticket",x,y,k,g=>{
      g.box(0,0,343,194,c);
      g.dot(232,0,14,base);
      g.dot(232,194,14,n===0?lilac:base);
      for(let j=0;j<12;j++)g.line(232,19+14*j,232,26+14*j,ink,2.6);
      seat(g,37,29,status==="paid"?white:c,ink);
      for(let j=0;j<25;j++)g.box(255,24+6*j,64,j%4===0?5:j%3===0?1.5:3,ink);
      if(status) {
        g.dot(179,128,42,ink);
        if(status==="paid")g.curve([[155,126],[173,143],[202,111]],a,9);
        if(status==="hold"){
          g.line(179,102,179,129,white,7);g.line(179,126,199,140,white,7);
        }
        if(status==="late"){
          g.line(161,110,197,146,hot,8);g.line(197,110,161,146,hot,8);
        }
      }
    });
  }
  slide.background={color:base};
  if(!n) {
    box(0,351,960,138,lilac);
    tag(43,31,444,a,code);
    title(40,72,882,116,96,white,bold);
    body(45,210,300,117,23,paper);
    ticket(423,198,1.38,a,"hold");
    for(let j=0;j<17;j++)s.dot(45+20*j,415,5,ink);
  } else if(n===3||n===5) {
    tag(42,35,750,a,code);
    title(41,65,881,70,49,white);
    body(42,135,772,65,19,paper);
    if(n===3) {
      for(let j=0;j<8;j++){
        art(j<5?"Reissued seat":"Open seat",51+110*j,244,.56,g=>seat(g,0,0,j<5?a:ink,j<5?a:lilac));
        if(j<5)s.curve([[79+110*j,264],[91+110*j,276],[109+110*j,255]],ink,5);
      }
    } else {
      [lilac,a,hot].forEach((c,i)=>ticket(102+i*288,222,.52,c,["","hold","paid"][i]));
    }
    entries(s,48,370,864,white,{caption:a,size:27});
  } else {
    const light=base===a;
    tag(43,39,450,light?ink:a,code);
    title(40,82,465,133,46,fg,bold,[0,4,3,0,3,0,2,3][n]);
    body(43,229,435,115,20,fg);
    for(let i=0;i<2;i++)pair(i,43+228*i,388,224,fg,{caption:light?ink:lilac,size:24});
    if(n===1) {
      art("Vacant seat",551,115,2.1,g=>seat(g,0,0,lilac,white));
    } else if(n===4) {
      box(541,52,339,409,white);
      s.label("Venue statement",567,78,282,ink,code);
      for(let i=0;i<3;i++){
        s.line(567,125+i*105,849,125+i*105,ink,1.4);
        art("Statement seat",568,149+i*105,.39,g=>seat(g,0,0,lilac,ink));
        s.text(i===1?"Expired":"Reissued",645,149+i*105,175,52,21,ink,bold);
        s.text(i===1?"—":"$",809,145+i*105,32,58,29,ink,code);
      }
    } else if(n===6) {
      ticket(566,66,1,hot,"late");
      ticket(566,292,1,lilac,"hold");
    } else {
      ticket(514,155,1.19,light?lilac:a,n===2?"hold":"paid");
      for(let j=0;j<3;j++)s.line(520+54*j,114,552+54*j,114,light?ink:hot,8);
    }
  }
  footer(fg);
}

// A full-height leather sample book. The width of the strap stays fixed
// while the lugs of the replacement case move inward for the mismatch.
function workshop(s) {
  const {slide,n,ink,paper,a,art,tag,title,body,pair,footer,line}=s;
  const hide="914326", edge="632F1F", brass="B78243", cream="FFF1CC", dusk="214454";
  function band(g,x,y,w,h,c,thread,round=false) {
    if(round)g.path(c,[[x,y],[x+w,y],[x+w,y+h-w*.4],[x+w,y+h,x,y+h,x,y+h-w*.4]],edge,2);
    else g.box(x,y,w,h,c,edge,2);
    for(const pos of [x+9,x+w-9])for(let j=0;j<h-(round?w*.45:15);j+=13)g.line(pos,y+j+6,pos,y+j+13,thread,2.3);
    if(round) {
      g.curve([[x+10,y+h-w*.43],[x+10,y+h-10,x+w-10,y+h-10,x+w-10,y+h-w*.43]],thread,2.5);
      for(let i=0;i<4;i++)g.dot(x+w/2,y+37+i*36,6,ink,brass,1);
    }
  }
  function watch(x,y,k) {
    art("Workshop sample watch",x,y,k,g=>{
      g.box(66,84,128,294,brass,ink,1.5);
      band(g,79,0,102,149,hide,cream);
      band(g,79,316,102,146,hide,cream);
      g.box(238,216,24,31,a,ink,2);
      for(let i=0;i<5;i++)g.line(249,219+i*6,261,219+i*6,brass,2);
      g.dot(130,231,126,a,ink,3);
      g.dot(130,231,115,ink,brass,3);
      g.dot(130,231,104,dusk,cream,1);
      for(let i=0;i<60;i++) {
        const t=i*Math.PI/30, r=i%5===0?79:91;
        g.line(130+r*Math.sin(t),231-r*Math.cos(t),130+98*Math.sin(t),231-98*Math.cos(t),i%5?cream:a,i%5?1:5);
      }
      g.line(130,231,82,199,a,8);
      g.line(130,231,199,190,cream,5);
      g.line(165,284,96,175,"FC774E",2);
      g.dot(130,231,8,a);g.dot(130,231,3,ink);
    });
  }
  function fit(tight) {
    const l=tight?111:100,r=400-l;
    art("Strap and lug clearance",50,76,1,g=>{
      band(g,100,0,200,140,hide,cream);
      g.box(l-34,196,34,98,a,ink,2);
      g.box(r,196,34,98,a,ink,2);
      g.path(brass,[[4,340],[78,189,322,189,396,340]],ink,2);
      g.path(ink,[[31,340],[98,217,302,217,369,340]]);
      g.line(l,154,l,214,tight?hide:ink,2.5);
      g.line(r,154,r,214,tight?hide:ink,2.5);
      g.line(l,176,r,176,ink,2);
      for(const [x,sign] of [[l,1],[r,-1]])g.path(ink,[[x,176],[x+16*sign,170],[x+16*sign,182]]);
      if(tight)for(const x of [100,r])g.box(x,110,11,30,"FF754C");
    });
  }
  const dark=[0,2,4,7].includes(n);
  slide.background={color:dark?ink:paper};
  const fg=dark?paper:ink, accent=dark?a:hide;
  if(n===0) {
    for(const x of [66,82,450,466])line(x,0,x,462,brass,.8);
    watch(134,0,1.01);
    tag(515,113,409,a,center);
    title(496,166,439,112,71,paper,display);
    line(636,293,793,293,brass);
    body(548,315,333,98,22,paper,{...center,...italic});
  } else if(n===4) {
    tag(44,34,871,a,center);
    title(40,58,880,69,46,paper,display);
    body(122,132,716,60,19,paper,center);
    for(let i=0;i<3;i++)art("Rounded leather tip",122+i*286,212,.66,g=>{
      band(g,0,0,206,236,i===2?hide:brass,i?cream:brass,true);
    });
    entries(s,50,390,860,paper,{fontFace:serif,caption:a,size:26});
  } else {
    if(n===3||n===6)fit(n===6);
    else if(n===5) {
      watch(57,81,.71);
      art("Leather file sample",280,140,1,g=>{
        g.box(10,12,147,208,ink);
        g.box(0,0,147,208,cream,ink,2);
        g.dot(74,17,7,ink);
        g.box(16,41,115,113,hide);
        for(let i=0;i<8;i++)g.line(27+i*12,142,35+i*12,142,cream,2);
        g.line(16,170,130,170,brass,2);g.line(16,186,86,186,brass,2);
      });
    } else if(n===2) {
      for(let i=0;i<3;i++)art("Strap sample",67+i*128,65,1,g=>{
        band(g,0,0,105,344-i*24,[hide,"41574A",brass][i],i===1?"95A889":cream,true);
      });
    } else watch(124,34,.9);
    line(475,52,475,448,brass,1);
    tag(518,60,393,accent);
    title(516,96,395,112,41,fg,serifBold);
    body(518,218,374,126,19,fg);
    line(518,368,895,368,brass);
    for(let i=0;i<2;i++)pair(i,518+195*i,383,192,fg,{caption:accent,size:24,fontFace:serif});
  }
  footer(fg);
}

// A summer window poster. Reflections of the same horizon tie the two
// shapes of the frames to the beach, the shop and the printed invitation.
function sunglasses(s) {
  const {n,slide,a,paper,ink,box,art,line,tag,title,body,footer}=s;
  const blue="1849CE", sand="FFCA50", sea="79DAD5", deep="123878";
  function shades(x,y,k,square=false) {
    art(square?"Cobalt square frames":"Round coral frames",x,y,k,g=>{
      const color=square?blue:a;
      g.curve([[23,35],[106,6,184,33,223,31],[266,29,346,9,421,35]],ink,15);
      g.box(2,19,440,24,color,ink,4);
      for(const cx of [116,328]){
        const lens=(r,c,e)=>{
          if(!square)g.dot(cx,99,r,c,e,4);
          else g.path(c,[[cx-r,99-r],[cx+r,99-r],[cx+r-6,99+r-19],
            [cx+r-7,99+r,cx+r-32,99+r],[cx-r+32,99+r],[cx-r+7,99+r,cx-r+6,99+r-19]],e,4);
        };
        lens(96,color,ink);lens(77,deep,ink);
        g.dot(cx+17,88,33,sand);
        g.path(sea,[[cx-71,100],[cx-29,82,cx+32,112,cx+72,97],[cx+70,116],
          [cx+10,126,cx-11,104,cx-68,120]]);
        for(let j=0;j<3;j++)g.line(cx-45+12*j,129+j*9,cx-12+23*j,129+j*9,paper,3);
        g.line(cx-53,89,cx-15,44,white,7);
        g.line(cx-33,85,cx-8,55,white,3);
      }
      for(const x of [12,432])g.dot(x,31,4,white);
    });
  }
  function invite(x,y,k) {
    art("Hotel desk card",x,y,k,g=>{
      g.box(7,10,146,115,ink);
      g.box(0,0,146,115,paper,ink,3);
      g.dot(73,49,33,sand);
      g.box(2,55,142,16,sea);
      g.box(2,71,142,19,blue);
      g.line(25,101,122,101,ink,4);
    });
  }
  slide.background={color:n===0?sand:paper};
  if(n===0) {
    for(let i=0;i<14;i++) {
      const x=i*73;
      s.path(paper,[[x,0],[Math.min(960,x+34),0],[480+(x-445)*.27,247],[480+(x-480)*.27,247]]);
    }
    box(0,270,960,174,sea);
    box(0,444,960,96,paper);
    tag(40,23,880,ink,center);
    title(28,44,904,105,76,ink,{...display,italic:true});
    shades(174,157,1.38);
    body(50,448,860,44,21,ink,centered);
  } else if(n===2||n===4||n===5) {
    box(0,0,960,154,blue);
    tag(40,25,880,paper,center);
    title(35,53,890,78,49,white,display);
    body(101,167,758,65,19,ink,center);
    if(n===2) {
      shades(83,243,.73);
      shades(554,243,.73,true);
    } else if(n===4) {
      invite(92,254,1);
      s.oval(480,308,72,63,sea,ink,5);
      line(470,290,434,329,white,7);
      line(504,286,480,312,white,4);
      s.text("+",282,265,87,85,51,ink,centered);
      s.text("=",591,265,87,85,51,ink,centered);
      s.dot(787,311,70,sand,ink,4);
      s.text("$",721,260,132,91,70,ink,display);
    } else {
      invite(100,251,.98);
      shades(350,258,.59);
      for(let j=0;j<3;j++)invite(685+28*j,280-j*16,.79);
    }
    entries(s,28,394,904,ink,{fontFace:serif,size:27,caption:blue});
  } else {
    box(0,0,405,477,n===3?ink:sea);
    if(n===3) {
      for(let j=0;j<40;j++) {
        const x=56+j%5*62,y=34+Math.floor(j/5)*53;
        if(j<10)invite(x,y,.31);
        else box(x,y,45,36,null,sea,1.5);
      }
      line(50,132,354,132,sand,2);
    } else if(n===6) {
      box(44,53,318,326,paper,ink,4);
      box(60,71,286,284,sand);
      shades(85,123,.53,true); invite(131,291,1);
    } else {
      s.dot(202,222,165,sand);
      invite(80,92,1.51); shades(44,241,.71,n===7);
    }
    tag(457,48,421,blue);
    title(454,93,451,106,41,ink,serifBold);
    body(458,213,433,117,19.5,ink);
    line(458,347,901,347,a,3);
    entries(s,453,368,452,ink,{fontFace:serif,size:n===3?23:24,caption:blue});
  }
  footer(ink);
}

// A harbor field proposal. In the site plan the tube sits outside the
// walking lane. Only the loose coils on the surveyed stretch are counted.
function pier(s) {
  const {slide,n,ink,paper,a,art,box,tag,title,body,line,footer}=s;
  const water="007379", aqua="76D7CF", coral="FF805E", plank="DBAB75";
  function coil(g,x,y,k,c) {
    g.curve([[x-38*k,y+8*k],[x-20*k,y-26*k,x+30*k,y-17*k,x+25*k,y-2*k],
      [x+18*k,y+24*k,x-34*k,y+19*k,x-28*k,y],
      [x-20*k,y-24*k,x+31*k,y-24*k,x+35*k,y+10*k],
      [x+39*k,y+22*k,x+45*k,y+9*k,x+53*k,y+10*k]],c,3*k);
  }
  function tube(x,y,k,shut=false) {
    art("Rail and line collector",x,y,k,g=>{
      for(const x of [9,194]) {
        g.box(x,30,36,316,plank,ink,4);
        g.line(x+9,58,x+13,315,paper,2);
        g.oval(x+18,33,18,7,paper,ink,3);
      }
      for(const h of [59,222]) {
        g.box(0,h,246,35,plank,ink,3);
        for(const x of [24,214])g.dot(x,h+17,4,ink);
      }
      g.box(75,78,93,250,white,ink,4);
      g.box(139,79,25,245,aqua);
      g.box(66,295,111,33,water,ink,4);
      g.path(white,[[75,91],[75,41,116,1,178,1],[185,81],[167,91]],ink,4);
      g.box(67,85,109,18,a,ink,4);
      g.oval(181,43,28,43,white,ink,4);g.oval(181,43,19,32,shut?coral:ink);
      if(shut)g.line(165,43,196,43,white,7);
      else g.curve([[184,44],[223,5,271,39,259,76],[233,131,168,123,218,168],[263,201,237,248,251,285]],ink,3);
      g.box(82,144,80,94,ink);
      coil(g,116,187,.7,white);
      g.line(100,219,144,219,a,4);
      if(shut) {
        g.box(48,141,149,94,coral,ink,3);
        g.line(98,162,149,216,ink,7);g.line(149,162,98,216,ink,7);
      }
    });
  }
  function plan(y,count,active) {
    art("Outer pier plan",0,y,1,g=>{
      g.box(0,0,960,178,water);
      for(let i=0;i<7;i++){
        g.line(81+i*117,19,130+i*117,19,aqua,2);
        g.line(112+i*117,158,170+i*117,158,aqua,2);
      }
      g.box(0,40,860,98,"F7DDA8",ink,3);
      for(let i=1;i<=25;i++)g.line(i*34,42,i*34,136,plank);
      g.box(0,39,864,10,plank,ink,2);
      g.box(0,131,864,9,plank,ink,2);
      for(let i=0;i<7;i++)g.dot(45+i*132,44,9,paper,ink,2);
      if(active){
        g.dot(245,45,20,a,ink,4);g.dot(245,45,10,ink);
        g.line(100,94,778,94,ink,3);
        g.path(ink,[[87,94],[116,85],[116,103]]);
      }
      for(let i=0;i<count;i++)coil(g,[162,293,534,698][i],[76,99,72,90][i],.89,ink);
    });
  }
  const dark=n===4||n===5;
  slide.background={color:dark?ink:paper};
  if(!n) {
    box(0,0,960,472,aqua);
    s.dot(722,178,151,a);
    box(0,266,960,206,water);
    for(let j=0;j<14;j++)line(35+64*j,281,69+64*j,281,aqua,2);
    tag(42,34,483,ink,code);
    title(39,65,547,166,64,ink,bold,3);
    body(44,311,410,103,24,white);
    tube(569,67,1.16);
  } else if([1,2,3].includes(n)) {
    tag(41,25,879,water,code);
    title(40,51,891,75,43,ink);
    plan(135,n===3?4:n===1?2:0,n===2);
    body(42,335,435,126,18.5,ink);
    line(507,346,507,455,water,1.4);
    entries(s,532,365,402,ink,{caption:water,size:20});
  } else if(n===6||n===7) {
    tube(82,72,1.06,n===6);
    tag(435,49,463,water,code);
    title(431,89,477,117,40,ink);
    body(435,228,454,104,19,ink);
    entries(s,431,371,474,ink,{caption:water});
  } else {
    tag(41,29,863,a,code);
    title(40,66,880,73,48,white);
    body(42,145,790,68,20,paper);
    for(let i=0;i<3;i++){
      box(42+i*297,256,262,8,i===2?a:aqua);
      if(i!==2)s.text(n===4?i?"=":"+":"›",307+i*297,224,29,65,28,white,centered);
      s.pair(i,42+i*297,305,273,white,{caption:aqua,size:n===4?40:29,gap:40});
    }
    for(let j=0;j<24;j++)line(43+37*j,442,64+37*j,442,aqua,2);
  }
  footer(dark?paper:ink);
}

// Store conversion uses one marker per visit. A split sale is visible
// both as a pair of receipts and as a single mark in the visit register.
function visits(s) {
  const {n,slide,a,paper,ink,box,tag,title,body,art,line,footer}=s;
  const mint="9CEBA5", grey="BBCADD", red="BC3423";
  function shopper(x,y,k,filled=false) {
    art(filled?"Buying visit":"Store entry",x,y,k,g=>{
      g.dot(24,12,12,filled?mint:white,ink,3);
      g.path(filled?mint:white,[[0,64],[0,48],[0,20,48,20,48,48],[48,64]],ink,3);
      if(filled)g.curve([[12,48],[21,56],[37,39]],ink,4);
    });
  }
  function receipt(x,y,k) {
    art("Till receipt",x,y,k,g=>{
      const teeth=[];
      for(let i=0;i<6;i++)teeth.push([110-i*20,182],[100-i*20,172]);
      g.path(white,[[0,0],[120,0],[120,172],...teeth],ink,2.5);
      g.box(14,17,92,15,ink);
      for(let j=0;j<4;j++){
        g.box(14,52+15*j,j%2?34:53,4,grey);
        g.box(81,52+15*j,25,4,ink);
      }
      g.line(14,117,106,117,ink,2);
      g.box(58,136,48,10,a);
    });
  }
  function row(x,y,k,total,paid,exclude=false) {
    for(let i=0;i<total;i++){
      const px=x+i*k*78;
      if(exclude&&i>=total-2) {
        s.box(px,y,48*k,64*k,paper,red,2);
        line(px,y,px+48*k,y+64*k,red,3);
        line(px+48*k,y,px,y+64*k,red,3);
      } else shopper(px,y,k,i<paid);
    }
  }
  slide.background={color:n===0?a:white};
  if(!n) {
    tag(43,41,488,mint,code);
    title(36,103,485,204,74,white,bold,2);
    body(42,338,378,93,22,white);
    art("Entrance counter",521,43,1,g=>{
      g.box(1,1,387,397,ink);
      g.box(24,21,341,377,paper);
      g.box(23,21,162,377,grey);
      for(let i=0;i<2;i++)g.line(141-18*i,78,72-18*i,174,white,6);
      g.box(167,206,8,71,ink);
      g.box(0,397,388,18,mint);
    });
    shopper(718,199,3.23,true);
    receipt(556,261,.78);
  } else if(n===1||n===4) {
    tag(40,39,880,a,code);
    title(39,67,877,73,43,ink);
    body(41,136,808,67,19,ink);
    if(n===1) {
      receipt(152,223,.79);receipt(264,223,.79);shopper(664,227,2.07,true);
      line(407,291,559,291,a,4);
      s.path(a,[[560,291],[539,279],[539,303]]);
    } else {
      for(let i=0;i<5;i++){
        receipt(90+i*169,221,.52);
        line(120+i*169,317,i<2?205:120+i*169,338,a,2);
      }
      for(const x of [205,458,627,796])shopper(x-14,340,.59,true);
    }
    entries(s,14,394,932,ink,{caption:a,size:28});
  } else if([2,3,5].includes(n)) {
    box(0,0,960,166,paper);
    tag(41,22,870,a,code);
    title(39,51,887,63,41,ink);
    body(42,107,866,47,18,ink);
    if(n===5) {
      for(let i=0;i<2;i++){
        s.label(i?"Current":"Earlier",42,218+i*85,119,ink,code);
        row(178,196+85*i,.94,10,3+i);
      }
    } else if(n===2)row(48,234,.95,12,0,true);
    else row(53,224,1.12,10,4);
    box(39,378,882,103,a);
    entries(s,43,397,875,white,{caption:white,size:26});
  } else {
    box(0,0,363,481,paper);
    if(n===7) {
      box(41,86,279,306,white,ink,3);
      box(41,86,279,65,a,ink,3);
      for(const x of [94,266])line(x,56,x,113,ink,12);
      for(let j=0;j<20;j++)box(66+j%5*47,178+Math.floor(j/5)*49,36,36,j===12?mint:paper);
      s.curve([[164,289],[174,300],[192,282]],ink,5);
    } else for(let i=0;i<5;i++) {
      if(n===6&&i===2) {
        box(26,207,306,61,white,red,2);
        s.label("Log missing",42,225,277,red,{...center,...code});
      } else row(40,41+88*i,.78,5,i%3);
    }
    tag(413,38,461,a,code);
    title(410,79,494,127,44,ink);
    body(413,217,463,112,20,ink);
    line(413,363,893,363,ink,2);
    entries(s,411,383,504,ink,{caption:a,size:22,align:"left"});
  }
  footer(!n?white:ink);
}

// Movable picture words. An extra tile gives the class a way to cover and
// reveal the silent e without flattening either the word or its illustration.
function phonics(s) {
  const {slide,n,ink,a,paper,tag,title,body,footer,art,box,text}=s;
  const caramel="DA7C32", cream="FFDB8C", pink="FF81A6", sky="65D9E8", green="218F6C";
  function cub(x,y,k) {
    art("Bear cub",x,y,k,g=>{
      for(const x of [40,180]){
        g.dot(x,38,36,caramel,ink,5);g.dot(x,38,20,pink,ink,4);
      }
      g.path(caramel,[[14,106],[14,50,44,15,110,15],[176,15,206,50,206,106],
        [233,200,164,205,110,205],[56,205,-13,200,14,106]],ink,5);
      for(const x of [65,155]){
        g.dot(x,92,10,ink);g.dot(x+3,89,3,white);
        g.oval(x===65?40:180,125,15,10,pink);
      }
      g.oval(110,145,51,43,cream);
      g.path(ink,[[90,121],[91,110,129,110,130,121],[130,130,116,141,110,141],[104,141,90,130,90,121]]);
      g.curve([[110,138],[110,149],[102,165,87,157,86,150]],ink,4);
      g.curve([[110,149],[118,165,133,157,134,150]],ink,4);
    });
  }
  function cube(x,y,k) {
    art("Toy cube",x,y,k,g=>{
      g.path(sky,[[9,53],[110,3],[211,53],[110,104]],ink,5);
      g.path(pink,[[9,53],[110,104],[110,211],[9,161]],ink,5);
      g.path(cream,[[110,104],[211,53],[211,161],[110,211]],ink,5);
      g.oval(110,53,24,12,white);g.oval(59,132,17,22,white);
      g.path(white,[[147,122],[179,105],[179,141],[147,158]]);
    });
  }
  function object(i,x,y,k) {
    if(n===3)art(i?"Pine tree":"Push pin",x,y,k,g=>{
      if(i) {
        g.box(92,151,36,59,caramel,ink,4);
        for(let j=2;j>=0;j--)g.path(green,[[110,2+j*42],[43-15*j,91+j*42],[177+15*j,91+j*42]],ink,4);
      } else {
        g.path(white,[[97,132],[123,132],[110,207]],ink,4);
        g.path(pink,[[59,24],[161,24],[153,103],[188,127],[188,142],[32,142],[32,127],[67,103]],ink,5);
        g.box(43,12,134,29,pink,ink,5);
        g.line(80,55,84,97,white,7);
      }
    });
    else if(n===4)art(i?"Walking cane":"Tin can",x,y,k,g=>{
      if(i){
        for(const [c,w] of [[ink,35],[caramel,25]])g.curve([[78,68],[78,0,154,0,154,68],[154,186]],c,w);
        g.box(136,178,36,31,ink);
      } else {
        g.box(44,27,132,161,sky,ink,5);g.oval(110,188,66,16,sky,ink,5);
        g.box(47,161,126,25,sky);g.oval(110,27,66,16,white,ink,5);
        g.box(44,65,132,84,cream,ink,4);g.dot(110,107,26,pink,ink,4);
      }
    });
    else (i?cube:cub)(x,y,k);
  }
  function word(value,cx,y) {
    const tile=value.length===4?62:68;
    const x=cx-(value.length*tile)/2;
    for(const [i,v] of [...value].entries()){
      const end=v==="e",left=x+i*tile;
      box(left+3,y+5,tile-5,67,ink);
      box(left,y,tile-5,67,end?a:white,ink,2.4);
      text(v,left,y-2,tile-5,65,42,end?white:ink,centered);
    }
  }
  slide.background={color:paper};
  if(!n){
    tag(40,27,880,a,center);
    title(40,51,880,104,83,ink,centered);
    s.dot(258,279,122,cream);s.dot(702,279,122,white);
    cub(141,165,1.07);cube(583,164,1.06);
    text("?",409,198,142,145,108,a,centered);
    body(86,421,788,56,24,ink,center);
  } else {
    tag(40,22,880,a,center);
    title(40,50,880,65,42,ink,centered);
    body(94,111,772,63,20,ink,center);
    if(n===5) {
      word("pin",188,265);word("pine",483,265);
      cub(676,207,.52);cube(806,256,.51);
      text("›",304,251,50,82,53,a,centered);
      for(let i=0;i<3;i++)s.pair(i,44+290*i,392,286,ink,{size:28,align:"center",caption:a});
    } else if(n===2) {
      word("cub",248,227);word("cube",708,227);
      text("›",426,204,100,110,75,a,centered);
      for(let i=0;i<2;i++){
        const vowel=i?675:246;
        s.line(vowel-25,321,vowel+25,321,a,5);
        s.label(s.page.items[i][0],111+i*460,365,274,a,center);
        (i?cube:cub)(215+i*460,396,.31);
      }
    } else if(n===7) {
      cube(377,182,.93);
      for(let i=0;i<2;i++){
        s.label(s.page.items[i][0],86+i*510,338,276,a,center);
        word(s.page.items[i][1],224+i*510,373);
      }
    } else for(let i=0;i<2;i++) {
      const cx=250+i*460;
      if(n===6) {
        s.dot(cx,269,85,i?pink:sky);
        text(i?"cat":"name",cx-90,211,180,106,46,ink,centered);
      } else object(i,cx-89,177,.81);
      s.label(s.page.items[i][0],cx-132,357,264,a,center);
      word(s.page.items[i][1],cx,391);
    }
  }
  footer(ink);
}

// An architectural plate with movable paper masks. Four bays are drawn
// in full. The right margin determines how many a reader can see.
function arches(s) {
  const {n,slide,ink,paper,a,art,line,box,tag,title,body,footer}=s;
  const stone="C9BCA8", edge="847564", tint="E6D9C5", water="A8CBD0";
  function elevation(x,y,k,cut=0,seen=0) {
    art("Masonry elevation",x,y,k,g=>{
      g.box(0,126,840,35,water);
      g.box(0,15,840,120,stone,ink,2);
      for(let j=1;j<=6;j++) {
        g.line(1,j*17+11,838,j*17+11,edge,1);
        for(let i=0;i<20;i++){
          const px=i*42+11+(j%2)*20;
          g.line(px,j*17+11,px,j*17-6,edge,1);
        }
      }
      g.box(0,2,840,13,tint,ink,2);
      for(let i=0;i<4;i++){
        const cx=105+i*210;
        for(const r of [91,75]){
          g.path(r===91?tint:paper,[[cx-r,136],[cx-r,119],[cx-r,119-1.31*r,cx+r,119-1.31*r,cx+r,119],
            [cx+r,136]],ink,2);
        }
        for(let j=0;j<13;j++) {
          const t=j*Math.PI/12;
          g.line(cx+75*Math.cos(t),119-74*Math.sin(t),cx+91*Math.cos(t),119-90*Math.sin(t),ink,1.3);
        }
        g.box(cx-73,127,146,12,water);
        g.line(cx-73,126,cx+73,126,ink,1.6);
        g.path(tint,[[cx-13,25],[cx+13,25],[cx+9,48],[cx-9,48]],ink,1.4);
        for(let j=0;j<3;j++)g.line(cx-54+j*25,133+10*j,cx-13+j*25,133+10*j,paper,2);
        if(i<seen)g.curve([[cx-19,90],[cx-5,104],[cx+21,73]],a,6);
      }
    });
    if(cut){
      const mask=x+k*cut;
      box(mask,y-k, k*(842-cut),165*k,paper);
      for(let j=0;j<10;j++)line(mask,y-7*k+j*18*k,mask,y+4*k+j*18*k,a,2.5*k);
    }
  }
  slide.background={color:paper};
  if(!n) {
    tag(40,43,880,a,center);
    title(40,81,880,82,65,ink,display);
    body(72,170,816,48,22,ink,{...center,...italic});
    elevation(19,278,1.096);
    line(19,475,941,475,ink);
    for(let i=0;i<=4;i++)line(20+i*230,467,20+i*230,482,ink,1.3);
  } else if(n===3) {
    tag(42,24,878,a);
    title(40,53,879,68,41,ink,serifBold);
    body(42,116,857,59,19,ink);
    for(let i=0;i<2;i++){
      const y=193+i*152;
      elevation(43,y,.76,785,i?4:3);
      s.pair(i,684,y+30,225,ink,{size:26,caption:a,fontFace:serif});
    }
  } else if(n===5){
    tag(41,27,870,a);
    title(39,58,883,67,43,ink,serifBold);
    body(42,129,736,66,20,ink);
    for(let i=0;i<3;i++) {
      const x=39+i*301;
      box(x+7,232,262,132,stone);
      box(x,225,262,132,white,ink,1);
      elevation(x+12,249,.28,785,i?3:0);
      if(i===2) {
        line(x+13,315,x+230,315,a,2);
        line(x+13,328,x+162,328,a,2);
      }
      s.pair(i,x,384,272,ink,{caption:a,size:23,fontFace:serif});
    }
  } else {
    tag(41,27,870,a);
    title(40,59,880,71,41,ink,serifBold);
    elevation(43,161,1.04,n===7?553:785,n===2||n===4?3:0);
    if(n===4)s.oval(793,250,64,77,null,a,3);
    line(43,358,917,358,ink,1);
    body(43,370,446,105,18.5,ink);
    entries(s,518,389,405,ink,{caption:a,fontFace:serif,size:22});
  }
  footer(ink,n?"Fictional study":"");
}

// Listening and documentation are kept apart. The headset is a detail of
// the caller's account. No drawing assigns a cause or suggests treatment.
function calls(s) {
  const {n,slide,ink,a,paper,tag,title,body,footer,art,line,box,text}=s;
  const hair="252B43", skin="DB8C6D", light="FCC1A2", gold="E5A130", sage="A4CCC0", teal="235958";
  function caller(x,y,k) {
    art("Caller wearing a headset",x,y,k,g=>{
      g.dot(205,191,182,sage);
      g.path(hair,[[96,268],[83,228,14,228,35,158],[47,119,79,117,81,93],
        [91,16,162,3,191,23],[229,-1,290,13,307,83],[319,108,303,164,265,194],[183,304,96,268]]);
      g.path(light,[[135,217],[181,176],[197,108],[279,71],[298,93,294,116,301,135],
        [324,168],[305,176],[303,227,292,240,250,236],[247,291],[120,285],[149,245]],hair,3);
      g.path(skin,[[148,193],[202,195],[218,238,249,234],[248,253],[208,251,148,224]]);
      g.path(hair,[[112,158],[188,30],[291,47],[270,107,238,117,208,116],
        [203,154],[166,145,146,209,159,236],[120,231]]);
      g.dot(275,133,5,hair);
      g.curve([[256,119],[271,107,286,114]],hair,4);
      g.curve([[282,192],[290,197,303,193]],a,3);
      g.path(gold,[[26,393],[27,326,55,297,132,272],[176,302,228,299,248,275],[321,296,350,321,359,393]],hair,3);
      g.path(teal,[[121,266],[150,281,205,300,249,266],[267,294],[241,353,136,337,104,290]],hair,3);
      g.line(89,358,102,391,hair,3);g.line(283,353,275,392,hair,3);
      g.curve([[148,161],[127,90,166,15,229,23]],paper,15);
      g.curve([[148,161],[127,90,166,15,229,23]],hair,8);
      g.dot(157,165,53,hair,paper,4);
      g.dot(157,165,38,a);g.dot(157,165,24,hair);
      g.curve([[177,189],[191,219,235,211,265,208]],hair,6);
      g.oval(265,208,17,9,hair);
    });
  }
  function note(x,y,w,h,label,value,tone) {
    box(x,y,w,h,white);
    box(x,y,7,h,tone);
    s.label(label,x+22,y+14,w-37,tone);
    text(value,x+22,y+42,w-35,h-53,24,ink,serifBold);
  }
  slide.background={color:paper};
  if(n===0||n===6) {
    caller(40,47,1.06);
    tag(491,80,423,a);
    title(485,119,430,153,n?44:67,ink,serifBold,n?3:1);
    body(491,277,416,114,n?18:23,ink);
    if(n)entries(s,488,390,425,ink,{caption:a,size:21,align:"left"});
    else line(492,426,674,426,a,5);
  } else if(n===1) {
    tag(44,35,870,a);
    title(42,76,887,67,43,ink,serifBold);
    body(44,154,779,79,20,ink);
    box(42,269,874,178,teal);
    text("“",56,279,102,125,116,sage,serifBold);
    text(s.page.items.map(item=>item[1]).join(" "),160,285,723,129,39,white,italic);
  } else if(n===5) {
    tag(41,29,877,a);
    title(39,69,884,77,43,ink,serifBold);
    body(42,156,753,72,20,ink);
    s.page.items.forEach(([caption,value],i)=>{
      note(42+i*296,270,274,145,caption,value,i===1?a:teal);
      line(42+i*296,440,316+i*296,440,i===1?a:teal,2);
    });
  } else {
    const swap=n===4||n===7;
    const x=swap?505:43, cards=swap?43:514;
    tag(x,63,407,a);
    title(x-2,102,403,117,39,ink,serifBold);
    body(x,247,386,142,20,ink);
    line(x,423,x+155,423,teal,3);
    s.page.items.forEach(([caption,value],i)=>note(cards,99+i*177,400,148,caption,value,i?a:teal));
    if(n===4){
      for(let i=0;i<2;i++) {
        const x=cards+35+i*254,y=246+i*177;
        s.path(white,[[x,y-3],[x+49,y-3],[x+(i?49:0),y+24]]);
        text("?",cards+306,101+i*177,82,124,72,i?a:teal,display);
      }
    }
    if(n===3) {
      box(cards+23,219,350,5,sage);
      for(let i=0;i<=5;i++)line(cards+23+i*70,212,cards+23+i*70,231,teal,2);
    }
  }
  footer(ink,"Fictional case for discussion");
}

// Piano roll lanes reflect the white keys of a single octave. The review
// compares starts. In the counterexample the release changes on its own.
function pianoRoll(s) {
  const {slide,n,ink,paper,a,tag,title,body,text,footer,line,art}=s;
  const well="26234A", grid="494876", pink="FF8593", yellow="FFDA75", ghost="B8B9FE";
  function roll(x,y,k,mode) {
    const noteH=30;
    art("Keyboard and beat grid",x,y,k,g=>{
      g.box(0,0,800,210,well);
      for(let i=0;i<7;i++){
        g.box(0,i*noteH,94,noteH,white,ink,1);
        g.line(96,i*noteH,800,i*noteH,grid,.9);
      }
      for(const i of [1,2,3,5,6])g.box(0,i*noteH-8,50,16,ink);
      for(let b=0;b<9;b++)g.line(96+88*b,0,96+88*b,210,grid,b%2 ? .8 : 2);
      const pieces=mode==="split"?[2,2]:mode==="short"?[2]:[4];
      for(const [level,start,ticks,c] of [[6,0,2,yellow],[4,2,2,ghost],
        ...pieces.map((len,i)=>[2,4+i*2,len,i?pink:a])]){
        const px=96+88*start,py=level*noteH+2;
        g.box(px,py,88*ticks-4,noteH-4,c);
        g.box(px+5,py+4,4,18,ink);
      }
      if(mode==="short")g.box(625,62,171,26,null,pink,2);
      if(mode==="split")g.path(pink,[[611,34],[637,34],[624,54]]);
    });
    for(const [key,level] of [["C",6],["E",4],["G",2]])text(key,x+54*k,y+level*noteH*k,35*k,30*k,21*k,ink,{...code,...center});
  }
  slide.background={color:ink};
  if(!n){
    tag(43,36,843,a,code);
    title(37,79,848,106,77,white,code);
    body(44,189,735,69,21,paper);
    roll(43,263,1.085,"held");
  } else if([1,3,6].includes(n)) {
    tag(38,24,878,a,code);
    title(37,61,890,70,36,white,code);
    body(39,129,808,62,19,paper);
    for(let i=0;i<2;i++){
      const y=213+i*130;
      s.label(i?n===6?"Early end":"Split":"Held",39,y+36,142,i?pink:a,code);
      roll(159,y,.54,i?n===6?"short":"split":"held");
    }
    s.page.items.forEach((_,i)=>s.pair(i,650,205+91*i,257,white,{size:23,caption:ghost,fontFace:mono}));
  } else if(n===5) {
    tag(40,23,874,a,code);
    title(39,55,884,66,40,white,code);
    body(42,126,813,59,19,paper);
    for(let i=0;i<3;i++){
      const x=42+i*296;
      art("Listening pass",x,210,1,g=>{
        g.box(0,0,270,122,well);
        if(!i){
          g.curve([[54,47],[54,22],[216,22],[216,99],[54,99],[54,71]],a,4);
          g.path(a,[[54,62],[40,40],[68,40]]);
          g.box(82,52,115,18,a);
        } else {
          g.box(29,32,213,18,a);
          g.box(29,74,103,18,ghost);
          g.box(137,74,105,18,i===1?ghost:pink);
          if(i===1)g.box(20,66,232,33,well,ghost,2);
          g.line(29,13,29,108,white,2);
        }
      });
      s.pair(i,x,373,272,white,{caption:a,size:23,fontFace:mono});
    }
  } else {
    tag(42,27,867,a,code);
    title(39,62,885,72,36,white,code);
    body(42,136,832,62,19,paper);
    roll(42,239,.84,n===4?"split":"held");
    if(n===2||n===4)for(const start of [0,2,4]) {
      const x=42+(96+start*88)*.84;
      line(x,213,x,436,a,1.8);
      s.dot(x,213,4,a);
    }
    for(let i=0;i<2;i++)s.pair(i,747,232+i*112,204,white,{caption:ghost,size:20,fontFace:mono});
  }
  footer(paper,"Fictional transcription");
}

// A tufted face built in mirrored halves. The cheek stripes and yarn gap
// can be edited independently, including on the enlarged stitch samples.
function tiger(s) {
  const {slide,n,ink,a,paper,box,art,line,tag,title,body,footer}=s;
  const oat="FFE7B1", pink="FD7A8E", red="AF3628", grass="C9D880", blue="98BBDD";
  function rug(x,y,k,variant="wide"){
    art("Tufted tiger "+variant,x,y,k,g=>{
      for(const cx of [65,335]){
        g.dot(cx,68,61,ink);
        g.dot(cx,68,47,a);
        g.dot(cx,68,31,ink);
        g.oval(cx,65,17,23,pink);
      }
      g.path(a,[[21,175],[28,77,86,20,200,20],[314,20,372,77,379,175],
        [408,263,364,302,301,313],[264,374,136,374,99,313],[36,302,-8,263,21,175]],ink,11);
      g.oval(200,293,88,63,oat,ink,5);
      for(const sign of [-1,1]) {
        const X=v=>200+sign*v;
        g.path(oat,[[X(25),145],[X(38),80,X(111),101,X(120),151],[X(101),140,X(62),128,X(25),167]]);
        g.path(ink,[[X(31),170],[X(56),116,X(99),160,X(124),142],[X(105),202,X(62),204,X(31),170]]);
        g.oval(X(77),169,18,15,grass);g.oval(X(77),169,6,14,ink);
        g.dot(X(72),164,3,white);
        g.path(ink,[[X(30),29],[X(73),33],[X(53),49,X(67),73,X(24),93],[X(36),55,X(19),60,X(30),29]]);
        const bands=variant==="fine"?4:variant==="single"?1:2;
        for(let i=0;i<bands;i++) {
          const t=184+i*(variant==="fine"?20:44),h=variant==="fine"?12:29;
          g.path(ink,[[X(177),t-12],[X(144),t+9,X(133),t-2,X(104),t+21],
            [X(138),t+h,X(159),t+h-13,X(183),t+h-13]]);
        }
        g.oval(X(50),258,65,53,oat);
        for(let i=0;i<3;i++)g.dot(X(61+i*12),250+i%2*16,4,ink);
        g.curve([[200,245],[X(3),296,X(51),315,X(70),283]],ink,6);
        for(let i=0;i<2;i++)g.line(X(81),265+i*12,X(180),253+i*40,ink,4);
        for(let i=0;i<11;i++)g.line(X(112+5*i),107+i*5,X(116+5*i),100+i*5,red,2.8);
      }
      g.path(ink,[[180,24],[220,24],[200,122]]);
      g.path(ink,[[147,217],[168,204,232,204,253,217],[224,257,176,257,147,217]]);
      g.path(pink,[[172,222],[228,222],[200,239]]);
    });
  }
  function swatch(x,y,c) {
    art("Yarn skein",x,y,1,g=>{
      g.oval(110,60,105,57,c,ink,2.5);
      for(let i=0;i<9;i++)g.oval(77+i*8,60,64,52-i%3,c,c===ink?grass:ink,1.4,23);
      g.box(83,3,54,114,white,ink,2);
      g.box(95,45,30,24,c,ink,1);
    });
  }
  function room(x,y,k) {
    art("Guest room plan",x,y,k,g=>{
      g.box(0,0,353,355,oat,ink,4);
      for(let i=1;i<12;i++)g.line(3,i*29,350,i*29,"E7BF84",1.5);
      g.box(77,3,199,186,white,ink,3);
      for(let j=0;j<2;j++)g.box(87+j*93,12,85,47,paper,ink,2);
      g.box(77,70,199,119,blue,ink,3);
      g.line(77,93,276,93,ink,2);
      g.box(122,348,108,14,paper);g.line(122,355,64,289,ink,3);
    });
    rug(x+112*k,y+202*k,.32*k,"single");
  }
  const dark=n===0||n===5;
  slide.background={color:dark?ink:paper};
  if(n===0){
    box(0,0,465,474,grass);
    for(let i=0;i<24;i++)line(9+i*19,472,9+i*19,487,grass,4);
    rug(29,48,1.03);
    tag(514,82,395,grass);
    title(510,128,433,169,72,oat,italic,1);
    body(516,326,371,82,23,paper);
  } else if(n===1||n===7){
    tag(51,68,430,red);
    title(48,102,408,123,43,ink,serifBold);
    body(51,237,394,110,19,ink);
    entries(s,50,382,427,ink,{caption:red,fontFace:serif,align:"left"});
    if(n===1)room(512,70,1.05);
    else {
      rug(553,37,.71);
      swatch(587,322,a);
    }
  } else {
    const fg=dark?paper:ink;
    tag(40,20,880,dark?grass:red,center);
    title(24,45,912,66,41,fg,display);
    body(98,108,764,64,19,fg,center);
    if(n===2||n===6){
      rug(129,181,.59);
      rug(n===2?592:629,n===2?181:217,n===2 ? .59 : .41,n===2?"fine":"single");
    } else if(n===3) {
      for(let i=0;i<2;i++)art("Eye detail",91+i*459,207,1,g=>{
        g.box(0,0,318,146,a,ink,3);
        g.path(ink,[[24,57],[80,94,122,0,177,81],[127,121,46,123,24,57]]);
        g.dot(98,77,24,grass);g.oval(98,77,8,24,ink);
        g.path(ink,[[317,36],[260,76,213,33,i?205:145,88],[207,103,234,75,317,83]]);
        for(let j=0;j<19;j++)g.line(12+16*j,129,18+16*j,119,red,2.5);
      });
    } else if(n===4)[a,ink,oat].forEach((c,i)=>swatch(73+i*297,226,c));
    else {
      for(let i=0;i<3;i++){
        const x=71+i*299;
        if(i===0) {
          s.curve([[x+17,305],[x-6,199,x+76,192,x+98,232],[x+138,221,x+167,228],
            [x+219,186,x+238,262,x+210,299]],oat,5);
          s.curve([[x+39,291],[x+99,168,x+178,258,x+191,282]],a,4);
        } else if(i===1)swatch(x,234,a);
        else rug(x+12,191,.5);
      }
    }
    entries(s,32,402,896,fg,{caption:dark?grass:red,fontFace:serif,size:24});
  }
  footer(dark?paper:ink);
}

// Waffles are drawn in a diamond grid. Portion changes scale the flour
// measure, while the unmeasured garnish remains a separate annotation.
function servings(s) {
  const {slide,n,ink,a,paper,tag,title,body,box,art,line,footer}=s;
  const berry="333269", crust="AC551F", toast="FFBC4E", pale="FFE292", teal="2F6C60", sage="A8CDC2";
  function berries(g,x,y) {
    for(const [dx,dy] of [[0,1],[-23,14],[21,19],[-7,32]]) {
      g.dot(x+dx,y+dy,17,berry,ink,1.4);
      g.dot(x+dx-4,y+dy-5,6,"7E93D4");
      g.dot(x+dx+3,y+dy-2,3,ink);
    }
  }
  function waffles(x,y,k,layers) {
    art("Waffles on a plate",x,y,k,g=>{
      g.oval(228,237,221,100,sage,ink,3);
      g.oval(228,223,221,99,white,ink,3);
      g.oval(228,228,192,77,paper,teal,3);
      for(let l=0;l<layers;l++) {
        const base=204-l*35;
        const at=(r,c)=>[222+28*(r-c),base-78+13*(r+c)];
        g.path(crust,[at(0,6),[54,base+17],[222,base+96],[390,base+17],at(6,0)],ink,2);
        g.path(toast,[at(0,0),at(0,6),at(6,6),at(6,0)],ink,2.5);
        for(let j=0;j<6;j++)for(let p=0;p<6;p++){
          const u=j+.16,v=p+.16;
          g.path(crust,[at(u,v),at(u+.68,v),at(u+.68,v+.68),at(u,v+.68)]);
        }
      }
      const b=204-(layers-1)*35;
      g.path(a,[[101,b+21],[83,b-3,178,b-29,224,b-45],[247,b-47,281,b-14,261,b-6],
        [235,b+6,167,b+10,163,b+41],[160,b+71,153,b+78,145,b+61],
        [139,b+31,122,b+30,101,b+21]]);
      g.path(pale,[[178,b-38],[230,b-60],[275,b-40],[222,b-15]],ink,2);
      g.path(toast,[[178,b-38],[178,b-23],[222,b],[275,b-23],[275,b-40],[222,b-15]],ink,2);
      berries(g,315,237);berries(g,97,201);
    });
  }
  function bowl(x,y,k,full) {
    art("Flour measure",x,y,k,g=>{
      g.path(white,[[18,47],[26,163,192,163,202,47]],ink,3);
      g.oval(110,47,92,23,sage,ink,3);
      g.path(paper,[[34,55],[87,full?-49:22,140,full?31:42,186,55],[130,70,90,70,34,55]],ink,2);
      for(let i=0;i<3;i++)g.line(99,84+i*13,121,84+i*13,teal,3);
    });
  }
  function controls(x,y,k) {
    art("Serving stepper",x,y,k,g=>{
      g.box(0,0,268,83,white,ink,3);
      for(const x of [40,228]){
        g.dot(x,42,25,a);
        g.line(x-14,42,x+14,42,white,5);
      }
      g.line(228,28,228,56,white,5);
      g.dot(134,42,29,white,ink,2);g.dot(134,42,20,paper,teal,2);
      g.line(96,18,96,68,ink,3);g.oval(171,32,7,12,ink);g.line(171,34,171,67,ink,3);
    });
  }
  slide.background={color:paper};
  if(n===0) {
    box(0,0,960,480,a);
    for(let i=0;i<7;i++)box(497+i*67,0,34,480,"BB405D");
    tag(47,63,402,paper);
    title(42,105,442,180,62,white,serifBold,2);
    body(48,302,357,104,22,paper);
    waffles(449,40,1.07,4);
  } else if([3,4,5].includes(n)){
    tag(44,31,875,a,center);
    title(32,63,896,67,n===5?39:46,ink,display);
    body(94,137,772,63,19,ink,center);
    if(n===3) {
      bowl(77,239,1,false);bowl(369,239,1,true);bowl(662,239,1,false);
    } else if(n===4) {
      for(let i=0;i<2;i++){
        const cx=184+i*296;
        for(let j=0;j<2+i;j++){
          const x=cx+(j-(1+i)*.5)*79;
          s.dot(x,293,36,white,teal,2);s.dot(x,293,27,paper,ink,1.3);
        }
      }
      controls(662,262,.83);
    } else {
      bowl(73,228,1.02,true);
      s.dot(478,292,63,white,teal,3);
      s.path(teal,[[478,229],[393,229,393,355,478,355]]);
      controls(653,258,.9);
    }
    line(46,382,914,382,a,1.3);
    entries(s,37,396,886,ink,{caption:a,fontFace:serif,size:25});
  } else {
    box(0,0,453,477,sage);
    if(n===6) {
      art("Berries to taste",117,128,3,g=>{
        g.oval(37,39,34,30,paper,ink,1.5);
        berries(g,37,20);
      });
    } else if(n===2) {
      waffles(70,56,.67,2);
      controls(80,316,1.1);
    } else waffles(15,78,.92,n===1?2:3);
    tag(495,53,410,a);
    title(493,86,431,121,40,ink,serifBold);
    body(495,214,409,121,19,ink);
    line(496,360,904,360,teal,2);
    entries(s,493,379,438,ink,{caption:teal,fontFace:serif,size:22,align:"left"});
  }
  footer(ink);
}
