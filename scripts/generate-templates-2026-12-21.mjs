import {
  generateTemplateBatch, serif, mono, white, bold, center, right, serifBold, italic, code,
} from "./template-canvas.mjs";

await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-21.json", import.meta.url), {
  "business-plan": cakeStudio,
  "pitch-deck": liveQueue,
  "company-profile": packing,
  marketing: demo,
  "project-proposal": parklet,
  "sales-report": backlog,
  education: tens,
  "thesis-defense": elevations,
  medical: history,
  "artificial-intelligence": receipt,
  portfolio: neon,
  "product-roadmap": wrap,
});

// Wedding stationery. The piping follows the curved front of each tier.
// The tasting samples use the same sponge, filling and icing as the cake.
function cakeStudio(s) {
  const {n,slide,ink,a,paper,art,line,box,oval,dot,tag,title,body,pair,footer} = s;
  const pale="F4D0CA", leaf="42684D", cream="FEE8C9", cocoa="82442E", gold="E4A451";
  function cherry(g,x,y,k=1) {
    g.curve([[x,y],[x+2*k,y-19*k,x+19*k,y-20*k,x+14*k,y-40*k]],leaf,2*k);
    g.oval(x+8*k,y-28*k,13*k,5*k,leaf,null,0,29);
    g.dot(x,y,11*k,"AA153C"); g.dot(x-3*k,y-4*k,2.5*k,pale);
  }
  function cake(x,y,k) {
    art("Cherry wedding cake and pedestal",x,y,k,g=>{
      g.oval(195,363,162,15,pale);
      g.path(leaf,[[153,291],[237,291],[199,342,273,350],[273,360],[117,360],[117,350],[191,342,153,291]]);
      g.oval(195,293,181,28,leaf);
      g.oval(195,286,181,26,"86A890",leaf,2);
      for (const [r,top,height,count] of [[155,166,116,8],[105,75,85,6]]) {
        const left=195-r, step=r*2/count;
        g.path(cream,[[left,top],[left,top+height],[left,top+height+28,195+r,top+height+28,195+r,top+height],[195+r,top]],ink,1.6);
        g.oval(195,top,r,21,white,ink,1.6);
        for(let i=0;i<count;i++) {
          const start=left+i*step, dy=i=>Math.sin(Math.PI*i/count)*20;
          const y0=top+7+dy(i), y1=top+7+dy(i+1);
          g.curve([[start,y0],[start+step*.18,y0+33,start+step*.82,y1+33,start+step,y1]],a,4);
          g.dot(start,y0,4,ink);
        }
        for(let i=0;i<=count*3;i++) {
          const u=i/(count*3), yy=top+height+21*Math.sin(Math.PI*u);
          g.oval(left+2+(2*r-4)*u,yy-3,6.9,7,a);
          g.dot(left+2+(2*r-4)*u-1.4,yy-6,2,pale);
        }
        for(const u of [.16,.33,.5,.67,.84]) g.dot(left+2*r*u,top+height*.68+20*Math.sin(Math.PI*u),3,ink);
      }
      cherry(g,151,75,.9); cherry(g,190,61,1.24); cherry(g,225,77,1.1);
      cherry(g,322,166,.94); cherry(g,67,166,.79);
    });
  }
  function slice(x,y,k,filling,sponge) {
    art("Tasting slice",x,y,k,g=>{
      g.oval(87,135,86,17,pale);
      g.path(white,[[18,51],[49,21],[156,51],[156,124],[18,132]],ink,1.5);
      for (let j=0;j<3;j++) {
        const h=57+j*25;
        g.path(sponge,[[19,h],[155,h-1],[155,h+16],[19,h+23]]);
        if(j<2) g.path(filling,[[19,h+18],[155,h+14],[155,h+22],[19,h+26]]);
      }
      g.line(18,51,156,51,ink,2);
      cherry(g,56,33,.75);
    });
  }
  slide.background={color:paper};
  if(n===0||n===7) {
    s.path("F7D9D5",[[488,471],[488,235],[488,3,916,3,916,235],[916,471]]);
    cake(498,80,1.04);
    tag(52,64,400,ink);
    line(52,103,407,103,a,1.5);
    title(50,121,420,n?121:186,n?49:78,ink,serifBold,2);
    body(54,n?239:316,380,n?105:78,n?19:23,ink,italic);
    if(n===7) for(let i=0;i<2;i++) pair(i,53+i*207,386,204,ink,{size:21,fontFace:serif});
    else {line(52,438,407,438,a,1.5);dot(228,438,6,ink);}
  } else if(n===2||n===5) {
    tag(80,26,800,ink,center); title(30,52,900,64,45,ink,{...serifBold,...center});
    body(156,115,648,61,19,ink,center);
    for(let i=0;i<3;i++) {
      const x=45+i*295;
      if(n===2) slice(x+36,196,1.18,[a,a,gold][i],[cocoa,"DFAC78",cream][i]);
      else if(i===0) {
        for(let j=0;j<3;j++) {
          oval(x+132,329-j*43,94,18,cocoa);
          box(x+38,307-j*43,188,22,cocoa);
          oval(x+132,307-j*43,94,18,"D9986A",ink,1.3);
        }
      } else if(i===1) cake(x+36,193,.51);
      else art("Collection box",x+33,207,1,g=>{
        g.box(12,35,177,118,pale,ink,2); g.box(4,26,193,24,a,ink,2);g.box(87,26,27,127,ink);
        g.oval(72,13,29,11,null,ink,5,20);g.oval(128,13,29,11,null,ink,5,-20);
      });
      line(x+16,392,x+246,392,a,1.3);
      pair(i,x,400,263,ink,{fontFace:serif,align:"center",size:25});
    }
  } else {
    tag(49,38,540,ink); title(48,78,842,71,46,ink,serifBold);
    body(50,157,460,106,20,ink);
    if(n===3) {
      box(558,64,345,383,white);
      for(let i=0;i<3;i++) {
        if(i) line(582,119+i*109-36,879,119+i*109-36,i===2?ink:pale,2);
        pair(i,595,99+i*109,272,ink,{align:"right",size:38,fontFace:serif});
      }
      slice(157,278,1.21,a,"E5B36C");
    } else {
      if(n===4) cake(543,146,.85);
      else {
        box(558,174,346,269,pale);
        box(558,174,346,43,ink);
        for(let i=0;i<7;i++) {
          const x=584+49*i;
          s.text("MTWTFSS"[i],x-15,181,30,27,14,white,{...bold,...center});
          for(let j=0;j<4;j++) {
            const y=247+55*j;
            if(i===4 && j===1) cherry(s,x-4,y+7,.6);
            else if(i===6 && j===1 && n===6) dot(x,y,14,null,leaf,3);
            else dot(x,y,4,white);
          }
        }
      }
      line(51,323,491,323,a,1.5);
      for(let i=0;i<2;i++) pair(i,52+i*224,347,217,ink,{size:23,fontFace:serif});
    }
  }
  footer(ink);
}

// The active speaker owns the waveform. A hollow slot is an unanswered offer.
function liveQueue(s) {
  const {n,slide,ink,a,paper,art,box,dot,line,path,label,tag,title,body,pair,footer}=s;
  const grape="7046C5", lavender="CBB8FF";
  function mic(x,y,k) {
    art("Live microphone",x,y,k,g=>{
      g.box(125,246,20,73,ink);
      g.path(ink,[[50,329],[61,302,209,302,220,329],[220,340],[50,340]]);
      g.curve([[29,130],[29,173],[29,317,241,317,241,173],[241,130]],ink,14);
      g.path(ink,[[60,81],[60,-17,210,-17,210,81],[210,162],[210,263,60,263,60,162]]);
      for(let i=0;i<3;i++) {
        g.line(59,84+i*28,97,84+i*28,a,8);
        g.line(173,84+i*28,211,84+i*28,a,8);
      }
      g.dot(135,195,14,a);g.dot(135,195,5,ink);
      g.dot(29,130,16,ink);g.dot(241,130,16,ink);
    });
  }
  function wave(x,y,w,k,col) {
    const amps=[8,14,29,12,45,32,67,21,39,56,28,13,26,10,6];
    amps.forEach((v,i)=>box(x+i*w/amps.length,y-v*k,.53*w/amps.length,v*2*k,col));
  }
  const dark=[1,3,6].includes(n);
  slide.background={color:dark?ink:n===0||n===7?a:paper};
  const fg=dark?white:ink;
  if(n===0) {
    tag(46,47,500,ink,code);
    title(41,91,510,218,86,ink,bold,2);
    body(48,332,430,95,23,ink);
    mic(559,64,1.14);
    wave(429,220,137,.74,grape);wave(859,220,86,.53,grape);
    line(43,468,917,468,ink,3);
  } else {
    box(42,40,10,20,dark?a:grape);tag(64,38,600,fg,code);
    title(41,69,888,64,46,fg);
    body(44,146,831,63,20,fg);
    if([1,2,6].includes(n)) {
      for(let i=0;i<2;i++) {
        const x=45+i*447, hot=n===6?i===1:n===1||i===0;
        const c=hot?a:dark?grape:lavender, tc=!hot&&dark?white:ink;
        path(c,[[x,253],[x+417,253],[x+417,422],[x+114,422],[x+67,458],[x+67,422],[x,422]]);
        pair(i,x+28,282,356,tc,{size:38,gap:33});
        if(hot) wave(x+282,298,102,.33,ink);
        else for(let j=0;j<3;j++) dot(x+327+j*20,297,5,tc);
      }
    } else if(n===3) {
      const [,spoke,missed]=s.page.items.map(([,v])=>parseInt(v));
      for(let i=0;i<spoke+missed;i++) {
        const x=80+i*72;
        if(i<spoke) {
          dot(x,299,29,a); wave(x-20,299,42,.25,ink);
        } else dot(x,299,26,null,lavender,4);
      }
      for(let i=0;i<3;i++) pair(i,54+294*i,368,268,fg,{caption:a,size:42,fontFace:mono});
    } else if(n===5) {
      for(let i=0;i<3;i++) {
        const y=302-i*27, x=43+i*292;
        box(x,y,290,457-y,[lavender,a,ink][i]);
        pair(i,x+23,y+29,248,i===2?white:ink,{size:27,gap:28});
        line(x+25,431,x+255,431,i===2?a:ink,3);
      }
    } else {
      box(45,252,866,199,ink);
      dot(168,350,84,a);
      mic(121,292,.342);
      for(let i=0;i<2;i++) pair(i,300+i*298,313,287,white,{caption:a,size:28,gap:31});
      label(n===4?"Pass":"Trial",822,270,59,a,{...right,fontFace:mono});
    }
  }
  footer(fg);
}

// A glass sample, folding case and packing slip share a single printed lot mark.
function packing(s) {
  const {n,slide,ink,a,paper,box,art,line,tag,title,body,pair,text,footer}=s;
  const glow="FFCF51", rust="B9551A", moss="648768";
  function jar(x,y,k,mini=false,lot="") {
    const dy=mini?98:0, empty=n===2||n===7;
    const glass=empty?"BDD6BF":glow, lid=dark?"466E55":ink;
    art(mini?"Sample mini jar":"Tall shop jar",x,y,k,g=>{
      g.oval(114,306-dy,110,13,moss);
      g.path(glass,[[45,42],[183,42],[184,59,211,63,211,88],[211,279-dy],[211,310-dy,190,310-dy],[38,310-dy],[17,310-dy,17,279-dy],[17,88],[17,63,45,59,45,42]],ink,3);
      g.path(empty?"E6E9D4":a,[[26,90],[202,90],[202,281-dy],[200,301-dy,185,301-dy],[43,301-dy],[26,301-dy,26,281-dy]]);
      g.box(29,15,170,33,lid);g.oval(114,15,85,9,lid);
      for(let i=0;i<18;i++) g.line(36+9*i,20,36+9*i,42,dark?"B9C995":moss,2.5);
      g.line(40,87,40,65,white,5);g.line(32,100,32,277-dy,empty?white:glow,4);
      if(empty && n===2) return;
      g.oval(114,186-dy*.44,67,89-dy*.41,paper);
      const cy=lot?161:183-dy*.44, scale=mini?.58:1;
      for(let i=0;i<8;i++) {
        const angle=Math.PI*i/4;
        g.oval(114+29*scale*Math.sin(angle),cy+29*scale*Math.cos(angle),10*scale,20*scale,rust,null,0,-i*45);
      }
      g.dot(114,cy,16*scale,ink);
    });
    if(lot) text(lot,x+51*k,y+216*k,126*k,31*k,21*k,ink,{...bold,...center});
  }
  function carton(x,y,lot) {
    art("Shipping case",x,y,1,g=>{
      g.box(0,0,232,180,"E2B76D",ink,2);
      g.box(98,0,36,180,"F2D58F");
      g.line(0,31,232,31,ink,2);
      g.box(39,67,154,73,white);
      g.box(50,81,13,45,ink);
    });
    text(lot,x+71,y+81,109,45,28,ink,{...bold,...center});
  }
  const dark=[0,3,7].includes(n), fg=dark?paper:ink;
  slide.background={color:dark?ink:paper};
  if(n===0) {
    for(let j=0;j<4;j++) box(0,395+j*18,960,5,[moss,moss,a,a][j]);
    jar(548,37,1.32);jar(457,241,1.04,true);
    tag(45,51,455,glow);title(40,112,400,159,75,paper,serifBold,1);
    body(46,280,376,80,22,paper);
  } else if([3,5,6].includes(n)) {
    tag(50,29,600,fg);title(48,62,877,59,44,fg,serifBold);
    body(50,128,855,64,20,fg);
    if(n===3) {
      jar(96,196,.73,false,"ORC"); carton(364,237,"ORC");
      box(695,206,173,218,white);
      box(716,230,53,10,ink);
      for(let i=0;i<5;i++) line(715,258+i*17,851-i%2*45,258+i*17,moss,1.5);
      text("ORC",715,357,135,45,30,ink,bold);
    } else if(n===5) {
      for(let i=0;i<2;i++) jar(52+i*120,238,.54);
      for(let i=0;i<3;i++) jar(647+i*84,307,.45,true);
      box(362,383,227,14,ink);
      for(const x of [375,562]) box(x,397,14,24,ink);
      line(408,339,542,339,rust,3);s.path(rust,[[530,329],[548,339],[530,349]]);
    } else {
      jar(148,192,.74,false,"ORC");carton(581,228,"HILL");
      line(437,295,517,374,rust,8);line(517,295,437,374,rust,8);
    }
    const step=n===6?436:302;
    for(let i=0;i<s.page.items.length;i++) pair(i,(n===6?44:27)+i*step,428,step,fg,{size:21,gap:20,align:"center",fontFace:serif});
  } else {
    const side=n===2||n===7;
    const x=side?503:48, ax=side?41:510;
    tag(x,60,408,fg);
    title(x-2,94,416,109,43,fg,serifBold,n===4||n===7?2:undefined);
    body(x,219,398,112,19.5,fg);
    line(x,362,x+402,362,dark?a:ink,1.2);
    for(let i=0;i<2;i++) pair(i,x+206*i,383,204,fg,{size:22,fontFace:serif,caption:dark?glow:ink});
    if(n===4) {
      jar(ax+50,41,1.24);
      line(ax+249,274,ax+381,274,ink,1.8);
      s.dot(ax+249,274,5,ink);
      s.label("Proof",ax+285,245,96,ink,right);
    } else {
      box(ax+2,413,387,10,dark?glow:ink);
      jar(ax+1,105,.96); jar(ax+204,239,.8,true);
      if(n===2) {
        for(const [cx,y] of [[ax+110,79],[ax+295,210]]) {
          line(cx-72,y,cx+72,y,ink,1.6);
          for(const dx of [-72,72]) line(cx+dx,y-7,cx+dx,y+7,ink,1.6);
        }
      }
    }
  }
  footer(fg);
}

// The two board outlines differ at the bow. The board on the visitor card
// is the same pointed model that appears in the store window.
function demo(s) {
  const {n,slide,ink,a,paper,box,art,line,path,tag,title,body,pair,footer,text}=s;
  const sea="168DB1", jade="11B59E", sun="FFD55C";
  function board(x,y,k,point) {
    art(point?"Lagoon touring board":"Coral round board",x,y,k,g=>{
      const fill=point?jade:a;
      g.path(fill,[[15,19],[126,-1,308,2,364,6],point?[452,15,516,57]:[545,8,545,108,364,108],
        ...(point?[[452,100,364,108]]:[]),[277,114,121,114,15,95],[0,92,0,22,15,19]],ink,4);
      g.line(24,56,point?486:479,56,white,5);
      g.path(ink,[[70,22],[268,17],[301,39],[301,75],[268,97],[70,92],[50,56]]);
      for(let j=0;j<15;j++)g.line(90+12*j,32,74+12*j,81,point?sea:"C77070",3);
      g.oval(210,57,24,9,white);g.oval(210,57,17,4,ink);
      for(let i=0;i<2;i++){
        g.line(325+35*i,25,360+35*i,89,ink,3);
        g.line(325+35*i,89,360+35*i,25,ink,3);
      }
      for(const x of [325,360,395]) for(const y of [25,89]) g.dot(x,y,5,ink);
      g.dot(26,57,7,white,ink,3);
    });
  }
  function swell(y,fill) {
    path(fill,[[0,y],[165,y-74,289,y+55,478,y],[660,y-58,798,y+50,960,y-25],[960,540],[0,540]]);
  }
  slide.background={color:n===3||n===6?ink:paper};
  if(n===0) {
    s.dot(856,111,62,sun);
    tag(50,19,860,ink,center);
    title(42,42,876,91,74,ink,{...bold,...center});
    body(68,136,824,46,21,ink,center);
    swell(317,white);swell(340,sea);swell(410,ink);
    board(103,201,1.15,false);board(286,337,1.12,true);
    footer(white);
    return;
  }
  const night=n===3||n===6, fg=night?white:ink;
  tag(42,35,689,fg);title(40,63,888,63,44,fg);
  if(n===1||n===2||n===7) {
    body(44,132,823,66,20,fg);
    if(n===2) {
      box(45,215,861,256,ink);
      board(66,239,.89,false);board(66,352,.89,true);
      for(let i=0;i<2;i++) pair(i,599,255+108*i,283,white,{caption:sun,size:29});
    } else if(n===7) {
      art("Shop window",45,216,1,g=>{
        g.box(0,0,464,248,ink);g.box(11,35,442,197,white);
        for(let i=0;i<9;i++)g.box(7+i*50,4,50,39,i%2?paper:a);
        g.box(0,235,464,13,sea);
      });
      board(89,275,.72,false);board(89,363,.72,true);
      for(let i=0;i<2;i++) pair(i,574,266+102*i,293,ink,{size:28});
    } else {
      for(let i=0;i<2;i++) {
        const y=228+i*124;
        board(44,y,.96,!!i);
        pair(i,624,y+19,277,ink,{size:28});
      }
    }
  } else if(n===5) {
    body(43,131,765,68,20,ink);
    for(let i=0;i<3;i++) {
      const x=43+i*294;
      box(x,229,266,180,white);
      if(i===0) {
        s.dot(x+133,318,50,sun);
        s.curve([[x+105,314],[x+124,333],[x+160,295]],ink,9);
      } else {
        if(i===1) board(x+19,261,.426,false);
        board(x+19,i===2?290:325,.426,true);
      }
      pair(i,x,419,266,ink,{size:21,gap:21,align:"center"});
    }
  } else {
    body(44,146,360,144,20,fg);
    if(n===3) {
      for(let i=0;i<2;i++) {
        const x=495+i*228, count=parseInt(s.page.items[i][1]);
        for(let j=0;j<count;j++) box(x,362-j*21,173,15,i?jade:a);
        pair(i,x,404,203,white,{caption:paper,size:26});
      }
      pair(2,43,327,367,sun,{size:48,caption:white});
    } else {
      board(40,339,.71,false);
      for(let i=0;i<2;i++) {
        const y=139+i*172;
        box(477,y,431,147,night?paper:white);
        box(477,y,13,147,i?jade:a);
        pair(i,514,y+28,375,ink,{size:n===4?40:30});
        for(let j=0;j<6;j++) line(863,y+15+j*22,863,y+27+j*22,sea,2);
      }
      if(n===4) text("DEMO",44,428,259,25,14,ink,{...bold,charSpacing:5});
    }
  }
  footer(fg);
}

// A plan view keeps the storefront, pavement and curb bays registered.
// In the conflict study the delivery van physically crosses the bay boundary.
function parklet(s) {
  const {n,slide,ink,a,paper,art,box,tag,title,body,pair,label,footer}=s;
  const steel="ABB5BD", green="BCDD72", wood="F3B466", asphalt="374555";
  function bench(g,x,y) {
    g.box(x,y,196,70,ink);
    for(let j=0;j<5;j++)g.box(x+6,y+5+j*13,184,9,wood);
    for(const i of [23,166]) g.box(x+i,y-3,6,76,white);
  }
  function pot(g,x,y) {
    g.box(x-38,y-38,76,76,ink);
    for(let i=0;i<8;i++) {
      const angle=i*Math.PI/4;
      g.oval(x+Math.sin(angle)*15,y+Math.cos(angle)*15,8,19,green,null,0,-i*45);
    }
    g.dot(x,y,8,"769D44");
  }
  function van(g,x,y) {
    g.box(x+4,y+2,205,104,white);
    for(const dx of [34,163]) for(const dy of [-6,102]) g.box(x+dx,y+dy,24,12,ink);
    g.box(x+33,y+13,108,82,steel);
    g.box(x+149,y+12,36,84,ink);
    for(const i of [8,91])g.box(x+6,y+i,6,10,a);
    g.line(x+20,y+9,x+20,y+96,steel,3);
  }
  function map(x,y,k) {
    art("Conceptual street plan",x,y,k,g=>{
      g.box(0,0,768,280,asphalt);
      g.box(0,0,768,91,steel);
      for(let j=0;j<12;j++)g.line(j*64,0,j*64,91,paper,1);
      g.box(0,0,768,26,ink);
      g.box(149,0,96,32,steel);
      g.line(149,2,149,54,ink,3);
      g.curve([[149,54],[200,54,201,1]],ink,1.2);
      g.box(0,91,768,7,paper);
      g.line(456,98,456,245,white,3);
      for(let i=0;i<10;i++)g.box(10+i*77,257,44,4,white);
      if(n===1) {
        for(let i=0;i<3;i++) {
          g.oval(150+i*48,54+i%2*13,20,9,ink);
          g.dot(150+i*48,54+i%2*13,12,a);
        }
      } else {
        g.box(14,109,424,123,n===6?"975242":a);
        bench(g,126,136);pot(g,69,171);pot(g,381,171);
      }
      van(g,n===6?327:501,117);
      if(n===6) {
        for(let i=0;i<7;i++)g.line(320+i*18,238,348+i*18,102,a,6);
      }
    });
  }
  const dark=[0,4,7].includes(n),fg=dark?white:ink;
  slide.background={color:dark?ink:paper};
  if(n===0) {
    tag(35,29,440,green,code);label("Concept plan",637,29,274,white,{...right,...code});
    title(34,59,891,78,58,white);
    body(36,135,890,43,21,white);
    map(40,181,1.14);
  } else if([1,2,6].includes(n)) {
    tag(40,27,720,ink,code);title(38,55,900,58,40,ink);
    body(41,113,852,60,19,ink);
    map(39,213,.76);
    for(let i=0;i<2;i++) {
      const y=216+i*111;
      box(662,y,38,6,i?asphalt:a);
      pair(i,662,y+15,271,ink,{size:23});
    }
  } else if(n===5) {
    tag(41,25,400,ink,code);title(40,55,876,63,43,ink);
    body(43,123,827,60,20,ink);
    for(let i=0;i<3;i++) {
      const x=43+i*294;
      box(x,216,266,146,asphalt);
      art("Review activity",x,216,1,g=>{
        if(i===0) van(g,28,19);
        if(i===1) bench(g,35,37);
        if(i===2) {
          g.box(88,13,90,120,white);
          for(let j=0;j<4;j++)g.line(101,37+j*17,161,37+j*17,steel,3);
          g.dot(154,111,13,a);
        }
      });
      pair(i,x,380,264,ink,{size:25});
    }
  } else {
    tag(45,50,389,fg,code);
    title(41,95,448,105,43,fg);
    body(45,223,406,121,20,fg);
    if(n===3) {
      for(let i=0;i<2;i++) {
        const y=89+i*187;
        pair(i,542,y,357,ink,{size:41,fontFace:mono});
        for(let j=0;j<parseInt(s.page.items[i][1]);j++)box(542+j*26,y+98,19,39,i?asphalt:a);
      }
    } else {
      art("Removable seating elements",509,99,1,g=>{
        g.box(0,0,406,330,asphalt);
        g.box(35,33,336,264,a);
        for(const x of [104,302]) pot(g,x,104);
        bench(g,106,186);
      });
      for(let i=0;i<2;i++)pair(i,44+i*221,385,212,white,{size:21,caption:green});
    }
  }
  footer(fg,"Concept study / Not to scale");
}

// Reconcile the order lines before drawing the ledger. The three dated
// segments share one scale. Each small block stands for one open unit.
function backlog(s) {
  const {n,slide,ink,a,paper,box,line,tag,title,body,label,pair,text,footer}=s;
  const orange="FFB054", sky="96BCF4",blue="1548B8";
  const row=k=>s.deck.slides[k].items.map(([,v])=>parseInt(v));
  const [booked,shipped,cancelled]=row(2), [open,net,close]=row(3);
  const [ordered,filled,due]=row(6);
  if(booked-shipped-cancelled!==net||open+net!==close||row(4).reduce((x,y)=>x+y)!==close||ordered-filled!==due) {
    throw Error("Inconsistent illustrative order counts");
  }
  function ticks(x,y,w,h,c,count=20) {
    for(let i=0;i<=count;i++)box(x+i*w/count,y,1.5,i%5===0||i===count?h:h*.43,c);
  }
  const dark=n===0||n===4,fg=dark?white:ink;
  slide.background={color:dark?ink:white};
  if(n===0) {
    box(0,0,284,540,blue);
    for(let j=0;j<6;j++) {
      const y=39+j*74;
      for(let i=0;i<3;i++) {
        box(41+72*i,y,62,61,j===5&&i===2?orange:j>3?sky:white);
        if(j===5&&i===2) {
          box(41+72*i+11,y+11,40,39,ink);
          line(41+72*i+23,y+30,41+72*i+39,y+30,orange,4);
        }
      }
    }
    tag(343,56,431,orange,code);ticks(344,105,544,24,sky);
    title(335,151,570,170,73,white,bold,1);
    body(344,339,513,80,23,white);
    line(343,452,891,452,orange,3);
  } else {
    tag(41,33,533,fg,code);label("Order book",640,33,276,fg,{...code,...right});
    line(42,68,918,68,dark?sky:ink,1.6);
    title(39,77,879,71,45,fg);
    body(42,154,844,68,20,fg);
    if(n===4) {
      let x=43;
      const width=870/close;
      row(n).forEach((count,i)=>{
        for(let j=0;j<count;j++) {
          box(x,269,width-2.5,68,[orange,sky,white][i]);x+=width;
        }
        pair(i,42+293*i,366,283,fg,{size:42,fontFace:mono,caption:[orange,sky,white][i]});
      });
    } else if(n===2||n===6) {
      const scale=513/Math.max(...row(n));
      row(n).forEach((count,i)=>{
        const y=262+72*i;
        label(s.page.items[i][0],44,y,160,ink);
        box(223,y-6,513,36,paper);
        box(223,y-6,count*scale,36,[a,sky,orange][i]);
        text(s.page.items[i][1],747,y-15,151,54,35,ink,{...code,...right});
      });
      ticks(223,456,513,12,ink,Math.max(...row(n)));
    } else if(n===3) {
      box(41,254,876,203,paper);
      for(let i=0;i<3;i++) {
        const x=41+i*292;
        if(i===2)box(x,254,292,203,a);
        if(i===1)line(x,286,x,423,sky,2);
        pair(i,x,296,292,i===2?white:ink,{size:59,align:"center",fontFace:mono,gap:32});
      }
    } else {
      const len=s.page.items.length,step=876/len;
      for(let i=0;i<len;i++) {
        const x=41+step*i;
        box(x,265,step-8,188,i?paper:ink);
        ticks(x+19,281,step-50,26,i?blue:sky);
        pair(i,x+21,344,step-34,i?ink:white,{size:len===3?25:29,caption:i?blue:sky,gap:30});
      }
    }
  }
  footer(fg);
}

// Each frame has two rows of five. The loose counters can be dragged out
// individually and every square on a ten strip has its own outline.
function tens(s) {
  const {n,slide,ink,paper,a,box,line,tag,title,body,pair,footer}=s;
  const tomato="FB6652", blue="76DDCD", shade="AC4837";
  function counter(x,y,r) {
    s.art("Loose counter",x,y,r,g=>{
      g.dot(0,.12,1,shade,ink,.08);
      g.dot(0,-.05,1,tomato,ink,.08);
      g.oval(-.32,-.48,.31,.13,paper,null,0,-28);
    });
  }
  function frame(x,y,size,num) {
    box(x-5,y-5,size*5+10,size*2+10,ink);
    for(let i=0;i<10;i++) {
      const u=x+(i%5)*size,v=y+Math.floor(i/5)*size;
      box(u,v,size,size,white,ink,2);
      if(i<num) counter(u+size/2,v+size*.48,size*.34);
    }
  }
  function strip(x,y,size) {
    s.art("Ten strip",x,y,1,g=>{
      for(let i=0;i<10;i++) g.box(i*size,0,size,size,blue,ink,2.6);
    });
  }
  function header() {
    tag(42,28,871,ink,center);title(33,53,894,64,43,ink,{...bold,...center});
    body(104,124,752,68,20,ink,center);
  }
  function arrow(x,y) {
    line(x,y,x+69,y,ink,6);
    s.curve([[x+47,y-21],[x+70,y],[x+47,y+21]],ink,6);
  }
  slide.background={color:n===0||n===6?a:paper};
  if(n===0) {
    tag(48,57,730,ink);
    title(44,107,403,190,74,ink,bold,1);
    body(50,324,348,94,23,ink);
    frame(470,118,84,10);
    strip(462,357,44);
    line(682,294,682,337,ink,4);
    s.curve([[666,323],[682,339],[698,323]],ink,5);
  } else if(n===2||n===1) {
    header();
    if(n===1) {
      for(let i=0;i<14;i++) {
        const dx=(i%5)*67,dy=Math.floor(i/5)*59;
        counter(99+dx+[2,9,14,0,5][i%5],240+dy+(i%2?8:-2),19);
        counter(589+dx,240+dy,19);
      }
    } else {
      frame(53,232,72,10);strip(547,285,36);
    }
    arrow(446,301);
    for(let i=0;i<2;i++) pair(i,33+i*486,406,409,ink,{align:"center",size:26});
  } else if(n===3||n===5) {
    header();
    const [bundles,units]=s.page.items.map(([,v])=>parseInt(v));
    box(50,216,858,246,white,ink,3);
    line(501,216,501,462,ink,3);
    line(717,216,717,462,ink,3);
    for(let i=0;i<bundles;i++) strip(94,287-(bundles-1)*29+i*58,36);
    for(let i=0;i<units;i++) counter(569+(i%2)*79,279+Math.floor(i/2)*62,23);
    const value=s.page.items[2][1];
    s.text(value,731,251,166,99,56,ink,{...bold,...center});
    line(50,375,908,375,ink,2);
    [275,608].forEach((x,i)=>pair(i,x-93,385,186,ink,{size:24,align:"center"}));
    s.label(s.page.items[2][0],729,401,164,ink,center);
  } else {
    tag(44,53,380,ink);
    title(41,91,426,115,43,ink,bold,n===7?2:undefined);
    body(44,221,390,119,20,ink);
    if(n===4) {
      strip(490,144,41);strip(490,205,41);
      for(let i=0;i<3;i++)counter(566+i*126,334,42);
    } else if(n===6) frame(482,168,83,9);
    else for(let i=0;i<16;i++) counter(556+i%4*99,98+Math.floor(i/4)*99,34);
    for(let i=0;i<2;i++)pair(i,43+209*i,392,204,ink,{size:22});
  }
  footer(ink);
}

// Elevations share a centered doorway. Plate B holds the near jamb in
// place and moves the far jamb inward. The tracing shows the expected edge.
function elevations(s) {
  const {n,slide,ink,paper,a,art,line,tag,title,body,pair,footer}=s;
  const tint="D9C3A3", pane="FAF6EC";
  function facade(x,y,k,kind) {
    const narrow=kind==="narrow"||kind==="trace";
    art("Shopfront elevation "+kind,x,y,k,g=>{
      g.box(12,43,456,192,pane,ink,1.2);
      g.box(16,192,448,41,tint);
      for(let j=0;j<5;j++) g.line(17,195+j*8,463,195+j*8,ink,.6);
      g.box(0,17,480,13,ink);
      g.box(8,30,464,12,tint,ink,1);
      g.box(12,42,456,22,paper,ink,1.6);
      for(let i=0;i<28;i++)g.box(23+i*16,45,4,14,ink);
      for(const x of [23,164,299,440]) {
        g.box(x,65,17,157,tint,ink,1.3);
        for(let j=0;j<3;j++)g.line(x+4+j*4.5,69,x+4+j*4.5,218,ink,.65);
        g.box(x-4,218,25,17,pane,ink,1.4);g.box(x-4,65,25,10,pane,ink,1.4);
      }
      g.path(a,[[200,234],[200,119],[200,64,280,64,280,119],[280,234]],ink,2);
      g.path(pane,[[209,124],[209,74,271,74,271,124]],ink,1.4);
      for(const dx of [-26,-17,0,17,26]) g.line(240,124,240+dx,88+Math.abs(dx)*.65,ink,1.2);
      g.box(210,133,60,57,pane,ink,1.5);g.box(210,198,60,25,null,ink,1.2);
      g.dot(265,193,4,ink);
      function windowAt(xx,w,count) {
        g.box(xx,90,w,95,paper,ink,3);
        g.box(xx,90,w,20,tint,ink,2);
        for(let j=1;j<count;j++)g.line(xx+j*w/count,90,xx+j*w/count,185,ink,1.6);
        g.box(xx-4,185,w+8,7,pane,ink,1.8);
      }
      windowAt(55,94,3); windowAt(331,narrow?58:94,kind==="bars"?2:3);
      if(["trace","bare"].includes(kind)) {
        g.box(55,90,94,95,null,a,5);
        g.box(331,90,94,95,null,a,5);
      }
      g.line(3,235,477,235,ink,3);g.line(0,241,480,241,ink,1);
      if(kind==="hidden") {
        g.box(365,72,107,160,ink);
        for(let j=0;j<9;j++)g.line(373+j*11,81,373+j*11,221,tint,2);
      }
      if(kind!=="hidden" && kind!=="unmarked") {
        for(let j=0;j<21;j++)g.line(240,1+j*12,240,7+j*12,n%2?ink:a,1.4);
      }
    });
  }
  slide.background={color:paper};
  line(40,26,920,26,ink,1.3);line(40,31,920,31,ink,.7);
  tag(42,44,870,a,{...center,fontFace:serif,charSpacing:2.4});
  if(n===0) {
    title(30,65,900,85,65,ink,{...serifBold,...center});
    body(53,149,854,42,22,ink,{...italic,...center});
    facade(207,194,1.14,"bars");
  } else if(n===3||n===5) {
    title(35,72,890,60,43,ink,{...serifBold,...center});
    body(118,136,724,61,19,ink,center);
    if(n===3) {
      facade(52,210,.83,"equal"); facade(510,210,.83,"narrow");
      for(let i=0;i<2;i++) pair(i,46+i*458,418,409,a,{size:23,fontFace:serif,align:"center",gap:21});
    } else {
      for(let i=0;i<3;i++) {
        const x=46+297*i;
        facade(x,233,.57,["unmarked","bare","trace"][i]);
        pair(i,x,397,274,ink,{size:21,fontFace:serif,caption:a,align:"center"});
      }
    }
  } else {
    const left=n===2||n===6, x=left?553:43;
    title(x,101,357,96,39,ink,serifBold,n===7?3:n===4?2:undefined);
    body(x+2,208,353,125,19,ink);
    for(let i=0;i<2;i++) {
      const y=360+53*i;
      line(x,y-7,x+348,y-7,tint,1.3);
      s.label(s.page.items[i][0],x+2,y+6,151,a);
      s.text(s.page.items[i][1],x+143,y,207,34,21,ink,{...serifBold,...right});
    }
    facade(left?40:427,125,1.015,[null,"narrow","bare",null,"trace",null,"hidden","bars"][n]);
  }
  line(40,484,920,484,ink,1.3);footer(ink,"Illustrative elevations");
}

// Three memory cues anchor distinct sources. The earlier period stays open.
function history(s) {
  const {n,slide,ink,paper,a,art,box,line,tag,title,body,pair,footer}=s;
  const twilight="44577B", fog="A4C2CC", lemon="FFE3A1", red="A64144";
  function scene(x,y,k,kind) {
    art("Evening "+kind,x,y,k,g=>{
      g.box(0,0,328,243,kind==="train"?fog:twilight);
      if(kind==="night") {
        g.dot(235,63,35,lemon);g.dot(251,52,33,twilight);
        for(const [x,y] of [[179,53],[295,39],[138,26],[177,95],[282,100]]) g.dot(x,y,2.6,paper);
        g.box(0,176,328,67,ink);
        g.box(81,92,10,84,lemon);g.oval(86,178,39,7,a);
        g.path(a,[[51,43],[121,43],[145,108],[27,108]]);
        g.oval(86,108,59,8,lemon);
        g.line(125,112,125,145,lemon,2);g.dot(125,146,4,lemon);
        g.path(fog,[[185,154],[260,154],[276,198],[169,198]]);
        g.box(169,198,107,9,paper);
        g.oval(222,180,23,10,ink);g.oval(222,180,14,6,fog);
        g.path(red,[[157,151],[151,111,292,111,286,151],[283,162],[250,162],[248,145],[195,145],[193,162],[160,162]]);
      } else if(kind==="train") {
        g.dot(235,71,43,lemon);
        g.path(twilight,[[0,129],[80,54],[130,117],[188,82],[268,133],[328,91],[328,243],[0,243]]);
        g.box(0,174,328,69,ink);
        g.line(0,22,328,22,ink,2);
        g.curve([[127,86],[170,54],[130,24]],ink,4);
        g.line(106,24,151,24,ink,5);
        g.box(16,122,295,65,paper);
        g.path(paper,[[20,122],[20,85,46,85],[271,85],[304,85,311,122]]);
        g.box(18,148,291,11,a);
        for(const x of [31,73,115,196,238,278]) g.box(x,104,28,32,ink);
        g.box(150,101,39,84,twilight);g.line(169,101,169,185,paper,2);
        for(const x of [66,258])g.dot(x,190,15,twilight);
        g.line(7,207,321,207,white,2);
      } else if(kind==="meal") {
        g.line(163,0,163,45,lemon,3);g.dot(163,69,18,lemon);
        g.path(a,[[109,68],[109,14,217,14,217,68]]);
        g.box(0,167,328,76,ink);
        for(const x of [83,239]) {
          g.oval(x,179,68,11,fog);
          g.path(paper,[[x-51,132],[x-43,195,x+43,195,x+51,132]]);
          g.oval(x,132,51,8,paper);g.oval(x,132,43,5,a);
          g.curve([[x+21,129],[x+50,98]],lemon,4);
        }
      } else {
        g.box(30,30,268,183,paper);
        for(let j=0;j<4;j++)g.line(56,63+j*34,269,63+j*34,fog,2);
        g.dot(164,117,62,ink);
      }
    });
    if(kind==="unknown") s.text("?",x+116*k,y+64*k,96*k,98*k,80*k,white,{...serifBold,...center});
  }
  const dark=n===0||n===5||n===7,fg=dark?paper:ink;
  slide.background={color:dark?ink:paper};
  if(n===0) {
    box(514,0,446,243*1.35,twilight);
    scene(535,44,1.22,"night");
    tag(44,70,445,a);
    title(42,109,471,175,58,white,serifBold,2);
    body(46,314,402,92,23,paper,italic);
    for(let i=0;i<3;i++) {
      line(538+i*126,393,646+i*126,393,[fog,lemon,a][i],6);
      s.label(["Train","Supper","Call"][i],538+i*126,407,105,paper);
    }
  } else if(n===5||n===4) {
    tag(40,25,865,fg,center);
    title(40,57,880,61,44,fg,{...serifBold,...center});
    body(115,122,730,57,19,fg,center);
    if(n===5) {
      ["train","meal","night"].forEach((kind,i)=>{
        const x=41+i*298;
        scene(x,195,.86,kind);
        pair(i,x,416,281,fg,{fontFace:serif,align:"center",size:23,caption:a,gap:20});
      });
    } else {
      for(let i=0;i<2;i++) {
        const x=106+i*418;
        scene(x,193,.99,i?"meal":"train");
        pair(i,x,436,324,fg,{size:20,fontFace:serif,align:"center",gap:18});
      }
    }
  } else {
    const kind=[null,"night","train","meal",null,null,"unknown","night"][n];
    const flip=n===2||n===6, x=flip?492:46;
    scene(flip?40:493,98,1.29,kind);
    tag(x,59,400,dark?a:red);
    title(x-1,96,419,113,42,fg,serifBold,n===7?2:undefined);
    body(x,211,409,103,19,fg);
    for(let i=0;i<2;i++){
      const y=350+i*57;
      line(x,y-6,x+408,y-6,twilight,1);
      s.label(s.page.items[i][0],x,y+6,195,dark?a:red);
      s.text(s.page.items[i][1],x+182,y,225,35,22,fg,{...italic,...right});
    }
  }
  footer(fg,"Fictional case for discussion");
}

// The test pair is a macro view of a punctuation cell. Only its ink changes.
// Original and read-back numbers are literal strings so the trailing zero stays.
function receipt(s) {
  const {n,slide,ink,a,paper,art,box,line,text,tag,title,body,pair,label,footer}=s;
  const mint="97DABE", warn="A5301B", fade="7C9289", faint="E5EBE8";
  function slip(x,y,k,torn=false) {
    art("Thermal print",x,y,k,g=>{
      const edge=Array.from({length:21},(_,i)=>[320-i*16,(i%2?350:338)-(torn?i*7:0)]);
      g.path(white,[[0,0],[320,0],...edge]);
      g.box(27,29,97,20,ink);
      for(let i=0;i<4;i++) {
        g.box(27,86+i*27,110+i%2*48,7,ink);
        g.box(234,86+i*27,59,7,ink);
      }
      for(let i=0;i<22;i++)g.line(29+i*12,64,34+i*12,64,fade,2);
      if(!torn&&n!==7) {
        for(let i=0;i<26;i++)g.box(32+i*10,275,i%3===0?6:2,38,ink);
      }
    });
  }
  function zoom(x,y,k) {
    art("Decimal magnifier",x,y,k,g=>{
      g.line(155,157,247,249,mint,44);
      g.line(155,157,247,249,ink,30);
      g.dot(95,95,94,a,ink,10);
      for(let i=0;i<2;i++) {
        g.line(46+i*98,59,46+i*98,131,ink,16);
        g.line(38+i*98,131,54+i*98,131,ink,15);
      }
      g.box(81,110,28,28,ink);
    });
  }
  const dark=[0,2,4,7].includes(n),fg=dark?paper:ink;
  slide.background={color:dark?ink:paper};
  if(n===0) {
    tag(44,45,390,a,code);
    title(39,97,456,215,60,white,code,2);
    body(44,347,402,74,22,paper);
    slip(504,38,1.18); zoom(638,177,1.06);
    line(40,466,919,466,mint,2);
  } else if(n===1||n===2||n===3||n===5) {
    tag(42,33,495,fg,code);label("Synthetic pair",583,33,335,fg,{...code,...right});
    title(38,69,890,69,42,fg,code);body(44,148,829,64,20,fg);
    if(n===2) {
      for(let i=0;i<2;i++) {
        const x=44+i*452;
        box(x,228,419,164,white);
        for(let j=0;j<3;j++)for(let l=0;l<7;l++) {
          box(x+36+l*52,238+j*49,34,34,j===2&&l===3?(i?fade:ink):faint);
        }
        pair(i,x,406,419,white,{size:24,align:"center",fontFace:mono,caption:a});
      }
    } else if(n===1) {
      for(let i=0;i<2;i++) {
        const x=43+449*i;
        box(x,251,423,184,white);
        pair(i,x,281,423,i?warn:ink,{size:63,gap:28,fontFace:mono,align:"center"});
      }
    } else {
      const test=n===3;
      for(let i=0;i<3;i++) {
        const y=245+i*77;
        box(43,y,874,70,i===0?ink:white);
        const color=i===0?white:test&&i===2?warn:ink;
        label(s.page.items[i][0],66,y+24,230,color,code);
        text(s.page.items[i][1],290,y+6,360,55,test?36:25,color,code);
        label((test?["Ref","Pass","Mismatch"]:["Input","Run","Output"])[i],682,y+23,211,color,{...code,...right});
      }
    }
  } else {
    if(n===6) {
      box(42,35,383,393,ink);slip(74,67,.99,true);
      label("End missing",68,370,289,white,code);
    } else {
      slip(59,56,1.1);
      if(n===4) {
        line(74,281,391,281,warn,3);
        label("Raw output",90,294,259,warn,code);
      } else {
        s.curve([[149,327],[201,371],[305,261]],ink,27);
        s.curve([[149,327],[201,371],[305,261]],a,16);
      }
    }
    tag(470,60,433,fg,code);title(467,106,449,108,39,fg,code);
    body(470,221,423,106,19,fg);
    for(let i=0;i<2;i++) {
      const y=353+i*58;
      line(470,y,915,y,dark?mint:ink,1.2);
      label(s.page.items[i][0],470,y+15,158,fg,code);
      text(s.page.items[i][1],622,y+8,293,36,21,fg,{...right,...bold});
    }
  }
  footer(fg,"Synthetic sample");
}

// Every neon centerline sits on an editable pair of darker strokes. The
// divider in the first pane actually occludes the eye of the fish.
function neon(s) {
  const {n,slide,ink,a,paper,art,box,line,tag,title,body,pair,footer}=s;
  const lilac=["463575","9872FC","ECE0FF"], peach=["632744","F04276","FFE4CA"], mint=["154755","0BB89B","B9FFE0"];
  function sign(kind,x,y,k,option="") {
    art("Neon "+kind,x,y,k,g=>{
      function tube(nodes,palette) {
        if(option==="halo") {
          const color=palette===lilac?"7968AD":palette===peach?"AE5572":"307D86";
          g.curve(nodes,color,24);
          return;
        }
        palette.forEach((color,i)=>g.curve(nodes,color,[24,12,4.5][i]));
      }
      function ring(x,y,r,palette) {
        for(let i=0;i<3;i++)g.dot(x,y,r,null,palette[i],[24,12,4.5][i]);
      }
      if(kind==="cup") {
        tube([[244,156],[213,254,70,254,44,117],[247,117]],peach);
        tube([[259,125],[318,97,324,174,244,177]],peach);
        tube([[129,92],[196,56,102,56,167,14]],mint);
        tube([[28,249],[285,249]],lilac);
      } else if(kind==="fish") {
        tube([[18,142],[99,37,204,74,268,131],[345,83],[331,145],[345,203],[266,160],[140,240,64,186,18,142]],mint);
        tube([[127,72],[173,6,212,35,219,80]],lilac);
        tube([[117,111],[137,141,121,172]],lilac);
        ring(78,132,9,peach);
      } else {
        const dx=option==="tight"?54:89;
        tube([[168-dx,159],[151,91,144,69,157,24],[161,80,183,103,168+dx,149]],mint);
        tube([[163,29],[207,6,264,35,268,67],[212,83,164,63,163,29]],mint);
        ring(168-dx,193,56,peach);ring(168+dx,180,56,peach);
      }
    });
  }
  slide.background={color:ink};
  if(n===0) {
    tag(37,27,885,a,center);
    title(43,50,870,114,92,paper,{...italic,...center});
    body(32,166,895,54,22,paper,center);
    sign("cup",43,240,.83);sign("fish",344,262,.75);sign("cherries",647,245,.82);
    line(57,469,903,469,lilac[0],2);
  } else if(n===1||n===2||n===7) {
    const swap=n===2, x=swap?513:46;
    tag(x,60,406,a);
    title(x-2,97,407,110,46,white,serifBold,n===1?3:n===7?2:undefined);
    body(x,224,390,119,20,paper);
    for(let i=0;i<2;i++)pair(i,x+207*i,394,194,white,{size:22,fontFace:serif,caption:mint[2]});
    if(swap) sign("fish",39,111,1.23);
    else if(n===7) {
      box(507,78,396,364,null,lilac[0],6);sign("cherries",526,117,1.07);
    } else sign("cup",485,90,1.32);
  } else {
    tag(46,30,868,a,center);title(30,53,900,64,44,white,{...serifBold,...center});
    body(106,120,748,66,19,paper,center);
    if(n===5) {
      ["cup","fish","cherries"].forEach((kind,i)=>{
        const x=42+295*i;
        box(x,209,271,191,null,lilac[0],3);
        sign(kind,x+29,219,.63);
        pair(i,x,415,271,white,{size:23,caption:mint[2],fontFace:serif,align:"center"});
      });
    } else for(let i=0;i<2;i++) {
      const x=42+446*i;
      if(n===3)sign("cherries",x+87,211,.71,i?"":"tight");
      if(n===4)sign("cup",x+88,203,.73,i?"":"halo");
      if(n===6) {
        box(x,210,425,188,null,lilac[1],3);
        sign("fish",x+(i?139:51),217,.73);
        box(x+98,209,21,191,lilac[1]);
      }
      pair(i,x,415,425,white,{size:23,caption:mint[2],fontFace:serif,align:"center"});
    }
  }
  footer(paper);
}

// The gift, personal notebook, message and packing slip remain separate
// objects. The removal test leaves only the notebook in the basket.
function wrap(s) {
  const {n,slide,ink,paper,a,art,box,line,tag,title,body,pair,label,footer}=s;
  const leaf="2A6555", mint="9FD5BB", peach="F69D8C", trim="FBEAD1";
  function gift(x,y,k) {
    art("Tied parcel",x,y,k,g=>{
      g.box(23,105,278,198,leaf);
      for(let j=0;j<4;j++)for(let i=0;i<6;i++) {
        const x=48+i*45,y=154+j*42;
        g.path(mint,[[x,y-10],[x+7,y],[x,y+10],[x-7,y]]);
      }
      g.box(10,82,304,55,mint,ink,2);
      g.box(137,83,50,220,a);
      g.line(143,117,143,302,peach,3);
      g.curve([[162,82],[117,9,56,4,55,40],[51,78,118,78,162,82],
        [206,78,273,78,269,40],[268,4,207,9,162,82]],a,20);
      g.oval(162,83,32,21,a);
      g.path(peach,[[159,92],[98,159],[99,127],[70,127],[144,82]]);
      g.path(peach,[[172,82],[258,134],[224,137],[224,161]]);
    });
  }
  function mug(x,y,k) {
    art("Gift mug",x,y,k,g=>{
      g.oval(126,73,32,33,null,leaf,15);
      g.path(leaf,[[8,24],[8,102],[9,141,128,141,128,102],[128,24]]);
      g.oval(68,25,60,16,mint);g.oval(68,25,48,10,white);
      g.oval(68,75,32,27,trim);g.dot(68,75,14,a);
    });
  }
  function notebook(x,y,k) {
    art("Personal notebook",x,y,k,g=>{
      g.box(8,6,123,145,ink);g.box(10,0,121,144,peach);g.box(8,0,17,144,a);
      g.box(44,35,64,35,white);g.line(56,52,96,52,ink,2);
      g.box(113,0,5,147,ink);
    });
  }
  function note(x,y,k) {
    art("Handwritten gift note",x,y,k,g=>{
      g.box(0,0,211,143,white,ink,2);
      g.path(a,[[106,34],[80,7,57,36,106,63],[155,36,132,7,106,34]]);
      g.line(37,90,174,90,leaf,3);g.line(65,110,146,110,leaf,3);
    });
  }
  slide.background={color:n===0?paper:n===5?leaf:trim};
  if(n===0) {
    box(0,0,960,28,a);box(691,0,39,540,a);
    gift(486,60,1.4);
    tag(45,104,417,ink);
    title(42,155,423,153,63,ink,bold,2);
    body(46,341,394,79,21,ink);
  } else if(n===2||n===3) {
    tag(44,32,654,ink);
    title(43,64,861,66,45,ink);
    body(45,138,832,63,20,ink);
    for(let i=0;i<2;i++) {
      const x=43+i*447;
      box(x,240,423,200,white);
      box(x,240,423,7,i?leaf:a);
      pair(i,x+165,299,252,ink,{size:26,caption:leaf});
      if(n===2&&i===0)mug(x+17,283,.81);
      else if(n===3&&i===1) {
        for(let j=0;j<5;j++)line(x+29,297+j*19,x+129-j%2*29,297+j*19,leaf,3);
      } else gift(x+12,266,.43);
      if(n===2) {
        box(x+166,388,21,21,null,leaf,2);
        s.curve([[x+168,398],[x+177,405],[x+190,384]],leaf,3);
        label("Selected",x+200,387,194,leaf);
      }
    }
  } else if(n===5) {
    tag(41,36,878,white,center);title(36,70,888,63,44,white,{...bold,...center});
    body(88,142,784,58,19,white,center);
    for(let i=0;i<3;i++) {
      const x=44+294*i;
      box(x,237,267,161,trim);
      if(i===0)mug(x+52,251,.94);
      if(i===1)note(x+48,260,.79);
      if(i===2) {gift(x+9,251,.43);notebook(x+151,270,.73);}
      pair(i,x,416,267,white,{size:25,align:"center"});
    }
  } else {
    tag(44,48,552,ink);
    title(41,97,420,108,44,ink,bold,2);
    body(44,212,390,127,20,ink);
    for(let i=0;i<2;i++) pair(i,45+i*224,386,220,ink,{size:21,caption:leaf});
    if(n===4) {
      gift(507,78,1.06);note(695,288,.93);
    } else if(n===7) {
      gift(509,58,1.2);
    } else {
      box(475,126,435,227,white);
      line(475,126,910,126,a,7);
      if(n===1)mug(503,174,1.04);
      else {
        line(558,241,626,241,ink,5);
        label("Removed",540,272,119,ink,center);
      }
      notebook(718,157,1.06);
      label("Basket",475,379,435,ink,center);
    }
  }
  footer(n===5?white:ink);
}
