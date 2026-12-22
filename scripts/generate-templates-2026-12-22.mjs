import {
  generateTemplateBatch, bold, center, right, italic, serifBold, serif, mono, code, white,
} from "./template-canvas.mjs";

const middle = { ...center, ...bold };
const bookTitle = { ...serifBold, ...center };

await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-22.json", import.meta.url), {
  "business-plan": rowing,
  "pitch-deck": readers,
  "company-profile": sofas,
  marketing: decaf,
  "project-proposal": recital,
  "sales-report": stockouts,
  education: magnets,
  "thesis-defense": letters,
  medical: intervals,
  "artificial-intelligence": intent,
  portfolio: costume,
  "product-roadmap": framing,
});

// Indoor rowing. The seat map doubles as a break-even check. Fill a place
// only if it has a booking, and cross out a machine that cannot be sold.
function rowing(s) {
  const { slide, n, ink, a, paper, art, tag, title, body, footer, box, line, pair } = s;
  const sea = "087B7A", pool = "61D2C4", orange = "FF7949";
  function erg(x,y,k) {
    art("Rowing machine",x,y,k,g=>{
      g.oval(292,242,287,10,"002E33");
      for (const x of [75,506]) {
        g.path(pool,[[x-14,239],[x-5,190],[x+6,190],[x+16,239]]);
        g.box(x-26,233,54,10,white);
      }
      g.box(90,177,460,15,sea);
      g.box(116,174,438,8,paper);
      g.box(354,158,55,18,sea);
      g.path(a,[[327,161],[324,143,343,140],[412,140],[434,142,425,161]]);
      g.path(white,[[189,183],[163,116],[180,111],[210,173]]);
      for(let j=0;j<3;j++) g.line(171+6*j,123+14*j,185+6*j,117+14*j,ink,4);
      g.line(119,83,168,25,pool,9);
      g.path(white,[[158,31],[172,2],[225,12],[212,43]]);
      g.path(ink,[[167,27],[175,9],[216,17],[210,35]]);
      g.line(181,18,203,23,a,3);
      g.line(106,106,283,79,white,3);
      g.line(278,61,293,101,orange,11);
      g.dot(87,118,86,sea,white,4);
      g.dot(87,118,72,ink,pool,3);
      for(let j=0;j<24;j++) {
        const t=j*Math.PI/12;
        g.line(87+24*Math.cos(t),118+24*Math.sin(t),87+63*Math.cos(t+.35),118+63*Math.sin(t+.35),j%3?pool:a,3);
      }
      g.dot(87,118,20,sea);
      g.dot(87,118,10,a);
    });
  }
  function room(x,y,k,paid,blocked=false) {
    for(let i=0;i<8;i++) {
      const full=i<paid, off=blocked&&i===7;
      art(off?"Out of service":full?"Booking":"Machine",x+(i%2)*218*k,y+Math.floor(i/2)*76*k,k,g=>{
        const c=off?orange:full?a:pool;
        g.box(4,28,175,6,c);
        g.line(170,15,170,47,c,5);
        g.box(106,15,28,32,c,ink,3);
        g.line(55,11,55,51,c,6);
        g.dot(26,31,24,ink,c,3);
        g.dot(26,31,14,full?c:ink,c,2);
        if(full) g.curve([[18,30],[24,36],[34,25]],ink,3);
        if(off) {
          g.line(14,5,171,56,orange,5);
          g.line(14,56,171,5,orange,5);
        }
      });
    }
  }
  slide.background={color:ink};
  if(n===0) {
    for(let i=0;i<8;i++) {
      const x=470+i*66;
      s.path(i%2?sea:"096361",[[x,0],[x+24,0],[x-139,540],[x-163,540]]);
    }
    tag(45,55,400,a,code);
    title(38,102,460,198,92,white,bold,2);
    body(46,330,308,103,23,paper);
    erg(354,151,1.02);
  } else if([2,3,4,6].includes(n)) {
    box(0,0,436,480,paper);
    tag(42,34,354,ink,code);
    title(40,74,369,115,35,ink);
    body(42,206,344,117,19,ink);
    if(n===3) {
      for(let j=0;j<3;j++) {
        const y=342+j*39;
        line(42,y,388,y,sea,1);
        s.label(s.page.items[j][0],42,y+8,182,ink);
        s.text(s.page.items[j][1],240,y+2,144,34,22,ink,{...code,...right});
      }
    } else {
      line(42,365,390,365,sea,2);
      for(let j=0;j<2;j++) pair(j,42+j*171,386,177,ink,{size:19});
    }
    room(479,68,1.08,n===3?6:n===4?5:0,n===6);
    s.label(({2:"Floor plan",3:"Required bookings",4:"Paid bookings",6:"Machine check"})[n],474,411,443,a,{...code,...center});
  } else {
    tag(43,30,450,a,code);
    title(40,67,880,65,42,white);
    body(43,148,416,107,20,paper);
    erg(487,130,.76);
    const width=n===5?294:440;
    for(let j=0;j<s.page.items.length;j++) {
      const x=42+j*width;
      box(x,362,width-12,93,j===0?a:pool);
      pair(j,x+17,375,width-36,ink,{size:24});
    }
  }
  footer(paper);
}

// The bookmark is a pair of readers. A smile marks a return
// visit in the trial register, independently of which book each reader chose.
function readers(s) {
  const { n, slide, ink, paper, a, tag, title, body, footer, art, pair, box, line } = s;
  const lilac="BBADFF", sun="FFD766", lake="31746E";
  function spread(x,y,k,paired=true) {
    art("Two bookmarks in an open book",x,y,k,g=>{
      g.path(ink,[[0,63],[158,46],[213,68],[263,46],[426,63],[426,273],[261,268],[214,290],[163,268],[0,273]]);
      g.path("F7BFA5",[[11,56],[215,52],[412,56],[412,258],[288,229,213,279],[149,229,11,258]]);
      g.path(white,[[21,39],[122,6,213,62],[213,268],[142,216,21,243]],ink,2);
      g.path(white,[[213,62],[306,6,404,39],[404,243],[288,216,213,268]],ink,2);
      for(let i=0;i<6;i++) {
        const y=100+i*22;
        g.curve([[44,y],[122,y-19,189,y+12]],"D6CABC",3);
        g.curve([[235,y+12],[298,y-19,382,y]],"D6CABC",3);
      }
      for(const [u,c] of [[81,a],[288,lilac]]) {
        if(u===288&&!paired) continue;
        g.path(c,[[u,29],[u+54,29],[u+54,181],[u+27,158],[u,181]],ink,2);
        g.dot(u+27,28,27,c,ink,2);
        for(const i of [19,35]) g.oval(u+i,25,2.5,4,ink);
        g.curve([[u+20,34],[u+27,41,u+34,34]],ink,2.4);
      }
    });
  }
  function closed(x,y,k,color,field) {
    art(field?"Field guide":"Novel",x,y,k,g=>{
      g.box(0,0,166,199,ink);
      g.box(4,7,158,187,white);
      g.path(color,[[0,0],[155,0],[155,184],[0,184]],ink,3);
      g.line(17,2,17,184,ink,2);
      if(field) {
        g.line(87,135,87,49,ink,2);
        for(let i=0;i<3;i++) {
          g.oval(72,65+i*23,20,8,lake,null,0,34);
          g.oval(102,65+i*23,20,8,lake,null,0,-34);
        }
      } else {
        g.dot(84,85,37,sun);
        g.path(ink,[[19,128],[63,91],[102,124],[132,102],[153,114],[153,145],[19,145]]);
      }
      g.path(field?a:lilac,[[115,179],[139,179],[139,214],[127,204],[115,214]],ink,2);
    });
  }
  slide.background={color:n===3||n===7?ink:paper};
  const night=n===3||n===7, fg=night?paper:ink;
  if(n===0) {
    s.dot(716,226,216,lilac);
    tag(51,61,410,ink);
    title(47,122,459,171,61,ink,serifBold,2);
    body(52,324,367,85,23,ink);
    spread(486,105,1.04);
    s.path(a,[[73,0],[98,0],[98,40],[85,30],[73,40]]);
  } else if(n===1||n===2||n===6) {
    tag(42,44,369,ink);
    title(39,92,420,117,43,ink,serifBold);
    body(43,232,371,122,20,ink);
    if(n===1) {
      closed(489,77,1.06,a,false);
      closed(731,77,1.06,sun,true);
    } else spread(482,56,1.03,n===2);
    for(let j=0;j<2;j++) {
      const x=468+j*235;
      line(x,387,x+210,387,ink,2);
      pair(j,x,399,210,ink,{align:"center",fontFace:serif,size:25});
    }
  } else if(n===3) {
    tag(42,34,400,sun);
    title(40,69,876,68,46,paper,serifBold);
    body(42,149,805,72,20,paper);
    for(let i=0;i<12;i++) {
      art(i<7?"Returning pair":"Single visit",47+i*73,260,1,g=>{
        g.path(i<7?lilac:paper,[[0,0],[54,0],[54,76],[27,55],[0,76]]);
        g.dot(18,24,6,ink); g.dot(36,24,6,ink);
        if(i<7)g.curve([[16,39],[26,50,38,39]],ink,3);
      });
    }
    for(let j=0;j<3;j++) pair(j,47+j*295,386,277,paper,{size:27,caption:j===1?lilac:sun,fontFace:serif});
  } else if(n===5) {
    tag(44,26,872,ink,center);
    title(40,61,880,64,45,ink,bookTitle);
    body(115,136,730,65,20,ink,center);
    [a,lilac,sun].forEach((c,j)=>{
      const x=68+j*288;
      s.path(c,[[x,232],[x+247,232],[x+247,459],[x+123,415],[x,459]],ink,2);
      s.dot(x+123,276,20,paper,ink,2);
      s.text(String.fromCharCode(65+j),x+89,255,68,42,25,ink,bookTitle);
      pair(j,x,319,247,ink,{align:"center",fontFace:serif,size:25});
    });
  } else {
    tag(44,40,400,fg);
    title(42,83,470,97,45,fg,serifBold);
    body(44,192,419,118,20,fg);
    spread(520,114,.9);
    for(let j=0;j<2;j++) {
      box(44+j*218,362,206,90,j?lilac:sun);
      pair(j,48+j*218,375,198,ink,{size:22,align:"center",fontFace:serif});
    }
  }
  footer(fg);
}

// Furniture catalog with a room elevation, movable section samples and a
// plan view. The top edge of every plan is the back of the sofa.
function sofas(s) {
  const { n, slide, ink, paper, a, art, tag, title, body, footer, pair, box, line } = s;
  const sage="788953", moss="405337", clay="983F29", sand="E9CEAB", bone="FFF8E8";
  function cushion(g,x,y,w,h,fill) {
    g.path(fill,[[x+12,y],[x+w-12,y],[x+w,y,x+w,y+12],[x+w,y+h-12],[x+w,y+h,x+w-12,y+h],
      [x+12,y+h],[x,y+h,x,y+h-12],[x,y+12],[x,y,x+12,y]],ink,1.7);
  }
  function sofa(x,y,k,c=a,part=-1) {
    art(part<0?"Showroom sofa":"Seat module",x,y,k,g=>{
      const count=part<0?3:1, w=count*126+26;
      g.oval(w/2,192,w/2,8,sand);
      for(const left of [10,w-19]) g.box(left,137,9,54,ink);
      cushion(g,4,64,w-8,99,c===a?clay:moss);
      for(let i=0;i<count;i++) {
        const left=13+i*126, chaise=(i===0&&part<0)||part===2;
        cushion(g,left,20,126,98,c);
        g.curve([[left+8,41],[left+12,28,left+32,29],[left+101,29]],bone,1.5);
        g.dot(left+63,66,3.1,ink);
        cushion(g,left,108,126,chaise?71:33,c);
        if(chaise) g.line(left+6,149,left+120,149,ink,1.3);
      }
      if(part===0||part===-1) cushion(g,1,84,27,71,c);
      if(part<0) cushion(g,w-28,84,27,71,c);
    });
  }
  function floor(x,y,k,mirror) {
    art("Showroom seen from above",x,y,k,g=>{
      g.box(0,0,325,203,bone,ink,2);
      g.box(0,33,10,134,"92C8CB",ink,2);
      g.line(5,35,5,166,bone,2);
      g.box(320,94,9,94,bone);
      g.curve([[325,95],[274,95,233,134,233,187]],ink,1.3);
      g.line(233,187,325,187,ink,3);
      for(let i=0;i<3;i++){
        const isLong=i===(mirror?2:0), u=46+i*80;
        cushion(g,u,27,80,isLong?134:58,isLong?a:sand);
        g.line(u+7,44,u+73,44,ink,2);
      }
      if(mirror) {
        g.line(252,121,277,146,ink,4); g.line(252,146,277,121,ink,4);
      }
    });
  }
  function swatch(x,y,c) {
    art("Woven fabric cutting",x,y,1,g=>{
      g.box(0,0,176,163,c);
      for(let i=0;i<13;i++) for(let j=0;j<6;j++) {
        const u=i*13+6,v=j*25+8;
        g.line(u,v,u+8,v+10,bone,1.2);
        g.line(u+8,v+10,u,v+20,bone,1.2);
      }
      g.dot(88,26,11,ink);g.dot(88,26,7,paper);
    });
  }
  slide.background={color:paper};
  if(n===0||n===7) {
    box(0,0,960,348,sand);
    box(53,40,6,252,ink);
    tag(81,53,369,ink);
    title(78,91,403,132,n?45:60,ink,serifBold,n?3:2);
    body(81,227,306,96,n?18:21,ink);
    art("Floor lamp",832,42,1,g=>{
      g.line(44,55,44,295,ink,4);
      g.oval(44,297,34,5,ink);
      g.path(bone,[[20,0],[68,0],[87,75],[1,75]],ink,2);
      g.line(31,3,22,72,sand,2);
      g.line(56,3,65,72,sand,2);
    });
    sofa(423,174,1.03);
    if(n===0) {
      for(let j=0;j<4;j++)s.dot(84+j*55,410,20,[a,sage,clay,ink][j]);
    } else for(let j=0;j<2;j++)pair(j,55+j*185,385,183,ink,{fontFace:serif,size:22});
  } else if(n===2||n===5) {
    tag(40,23,880,ink,center);
    title(40,55,880,59,43,ink,bookTitle);
    body(84,120,792,62,19,ink,center);
    for(let i=0;i<3;i++){
      const x=51+i*297;
      if(i>0)line(x-17,202,x-17,457,"B89D80",1);
      if(n===2)sofa(x+58,188,.93,i===1?sage:a,i);
      else if(i===0)floor(x+15,208,.72,false);
      else if(i===1)swatch(x+43,198,a);
      else sofa(x+9,227,.61);
      pair(i,x,392,263,ink,{size:23,align:"center",fontFace:serif});
    }
  } else if(n===3||n===6) {
    tag(46,28,390,ink);
    title(44,61,880,58,41,ink,serifBold);
    body(46,126,835,53,19,ink);
    for(let j=0;j<2;j++) {
      const x=84+j*440;
      floor(x,204,1.04,n===3?j===1:j===0);
      pair(j,x,426,340,ink,{fontFace:serif,align:"center",size:22,gap:21});
    }
  } else {
    tag(46,49,410,ink);
    title(44,99,403,114,43,ink,serifBold);
    body(46,234,355,125,20,ink);
    if(n===1) floor(480,86,1.29,false);
    else {swatch(490,125,a);swatch(730,125,sage);}
    line(472,383,908,383,ink,1);
    for(let j=0;j<2;j++)pair(j,467+j*236,397,220,ink,{size:24,align:"center",fontFace:serif});
  }
  footer(ink);
}

// A night menu. The crescent, the handle and the cup rim share a curve.
// A check with a coffee dot is one paid pairing, regardless of cup count.
function decaf(s) {
  const { n, slide, ink, paper, a, art, tag, title, body, footer, pair, box, line, dot }=s;
  const peach="FBCAC4", brick="8B3533", dark="421E29";
  function glint(x,y,r,c=a) {
    s.path(c,[[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r,y],[x-2,y-2]]);
  }
  function moon(x,y,r) {
    dot(x,y,r,a);
    dot(x+r*.36,y-r*.21,r*.85,ink);
    glint(x+r*.43,y-r*.22,r*.15,paper);
    glint(x+r*.95,y+r*.5,r*.09);
  }
  function coffee(x,y,k) {
    art("Decaf cup and saucer",x,y,k,g=>{
      g.oval(142,184,139,19,peach,ink,3);
      g.oval(142,180,109,11,brick);
      g.oval(250,111,41,35,null,paper,17);
      g.path(a,[[34,69],[37,221,235,221,242,69]],ink,3);
      g.oval(138,68,105,32,paper,ink,3);
      g.oval(138,70,91,24,dark);
      g.curve([[80,65],[94,53,137,51,165,54]],a,4);
      g.curve([[66,117],[72,139,89,150]],paper,6);
      for(const u of [114,151])g.curve([[u,30],[u+28,13,u-17,22,u+5,1]],paper,4);
    });
  }
  function tart(x,y,k) {
    art("Slice of pear tart",x,y,k,g=>{
      g.oval(117,118,116,22,paper,ink,3);
      g.path(brick,[[15,77],[182,37],[205,44],[205,94],[16,111]],ink,2);
      g.path(a,[[15,77],[143,19],[188,17,205,50],[205,60]],ink,2);
      for(let j=0;j<5;j++) g.oval(83+j*21,57-j*5,23,6,paper,null,0,25+j*3);
      g.line(18,87,203,74,peach,4);
    });
  }
  const day=[1,3,4,6].includes(n), fg=day?ink:paper;
  slide.background={color:day?paper:ink};
  if(n===0) {
    for(const [x,y,r] of [[86,78,17],[188,143,6],[330,47,9],[713,61,11],[896,191,21],[896,384,12],[596,452,8],[146,381,9],[397,399,15]]) glint(x,y,r);
    tag(71,84,483,a,center);
    title(49,155,527,123,77,paper,{...italic,...center});
    body(92,298,440,76,23,peach,center);
    moon(695,112,88);
    coffee(530,210,1.12);
  } else if(n===2||n===5) {
    tag(40,24,880,a,center);
    title(39,57,882,62,44,paper,bookTitle);
    body(97,129,766,64,20,paper,center);
    const count=s.page.items.length, step=852/count;
    for(let j=0;j<count;j++){
      const x=54+j*step, centerX=x+step/2;
      if(j>0)line(x,232,x,450,peach,1);
      if(j===0)moon(centerX,285,74);
      else if(n===5&&j===1)tart(centerX-118,215,1);
      else coffee(centerX-120,203,.78);
      pair(j,x+5,392,step-10,paper,{caption:a,size:26,fontFace:serif,align:"center"});
    }
  } else if(n===3||n===4) {
    tag(49,31,430,brick);
    line(48,66,912,66,ink,1.5);
    title(47,84,870,63,44,ink,serifBold);
    body(49,157,794,69,20,ink);
    if(n===3) {
      for(let i=0;i<40;i++) {
        const x=67+Math.floor(i/4)*44, y=275+(i%4)*47;
        art(i<10?"With decaf":"Dessert check",x,y,1,g=>{
          g.box(0,0,31,37,i<10?brick:white,ink,1.3);
          if(i<10)g.dot(15.5,18.5,7,paper);
          else {g.line(6,13,24,13,ink,1.5);g.line(6,21,18,21,ink,1.5);}
        });
      }
    } else {
      for(let i=0;i<4;i++){
        const x=64+i*107;
        box(x,272,95,182,i<3?ink:brick);
        s.oval(x+47,342,24,31,a);
        s.oval(x+56,336,21,28,i<3?ink:brick);
        line(x+18,401,x+77,401,paper,2);
        line(x+33,413,x+62,413,paper,2);
      }
    }
    for(let j=0;j<3;j++) {
      const y=263+j*69;
      line(550,y,907,y,ink,1);
      s.label(s.page.items[j][0],552,y+22,190,ink);
      s.text(s.page.items[j][1],751,y+8,150,47,33,brick,{...serifBold,...right});
    }
  } else {
    tag(41,42,420,day?brick:a);
    title(40,87,462,120,45,fg,serifBold);
    body(43,226,421,110,20,fg);
    line(44,374,469,374,fg,1);
    for(let i=0;i<2;i++)pair(i,43+i*222,396,219,fg,{size:23,fontFace:serif});
    if(day) box(504,33,414,427,ink);
    moon(713,121,66);
    if(n===1)tart(552,198,1.35);
    else coffee(555,201,1.06);
    glint(567,113,13);
    glint(844,207,9);
  }
  footer(fg);
}

// The recital plan always faces north. A vertical stripe follows the library
// route. Moving the seats to the west frees the entire length of the stripe.
function recital(s) {
  const { n, slide, paper, a, ink, art, tag, body, title, pair, line, box, footer } = s;
  const wine="743651", salmon="F2836F", yellow="FFE59A";
  function piano(x,y,k) {
    art("Grand piano from above",x,y,k,g=>{
      g.path(ink,[[47,0],[320,0],[421,0,433,128,340,161],[215,197,276,298,156,298],[47,298]]);
      g.path(a,[[115,18],[318,18],[400,18,400,126,327,143],[204,170,252,276,153,276],[115,276]]);
      g.path(wine,[[126,29],[306,29],[381,29,397,111,318,131],[200,159,239,263,146,263],[126,263]]);
      for(let j=0;j<22;j++) {
        const v=41+j*9.7;
        const w=j<10?343-j*4:Math.max(166,262-(j-10)*12);
        g.line(129,v,w,v,yellow,1.7);
      }
      g.line(127,220,281,30,a,8);
      g.line(138,35,182,227,a,8);
      g.box(37,9,62,280,ink);
      for(let j=0;j<21;j++) {
        const u=14+j*13;
        g.box(39,u,50,12,white);
        if(![2,6].includes(j%7))g.box(61,u+9,30,6,ink);
      }
      g.box(0,99,26,103,ink);
      g.line(8,107,8,192,wine,3);
    });
  }
  function plan(x,y,k,obstructed=false) {
    art("Courtyard and passage",x,y,k,g=>{
      g.box(0,0,425,292,paper,ink,2);
      g.box(349,1,56,290,yellow);
      g.line(377,269,377,33,ink,2);
      g.path(ink,[[366,42],[377,18],[388,42]]);
      for(let row=0;row<3;row++){
        const r=105+row*40;
        for(let j=-2-row;j<=row+2;j++){
          const t=j*29/r, u=123+r*Math.cos(t)+(obstructed?75:0), v=146+r*Math.sin(t);
          g.dot(u,v,11,obstructed&&u>340?salmon:a,ink,1.8);
          g.curve([[u+10,v-11],[u+20,v,u+10,v+11]],ink,2);
        }
      }
    });
    piano(x+13*k,y+90*k,.37*k);
  }
  function note(x,y,k) {
    art("Performance",x,y,k,g=>{
      g.oval(20,80,20,13,ink,null,0,-18);
      g.oval(85,66,20,13,ink,null,0,-18);
      g.path(ink,[[34,80],[34,14],[104,0],[104,64],[98,64],[98,19],[40,31],[40,80]]);
    });
  }
  slide.background={color:n===0||n===5?a:paper};
  if(n===0) {
    s.dot(673,240,234,salmon);
    piano(436,79,1.17);
    tag(46,52,365,ink);
    title(42,90,380,228,71,ink,serifBold,2);
    body(47,329,354,97,23,ink);
    for(let j=0;j<5;j++)line(47,443+j*6,391,443+j*6,ink,1.4);
  } else if(n===1||n===2||n===4) {
    tag(45,39,399,wine);
    title(42,76,389,127,42,ink,serifBold,n===1?2:3);
    body(45,213,373,135,19,ink);
    plan(463,43,1.07,n===1);
    const step=n===2?294:440;
    for(let i=0;i<s.page.items.length;i++) {
      const x=44+i*step;
      box(x,385,step-12,85,[yellow,a,salmon][i]);
      pair(i,x+18,397,step-40,ink,{fontFace:serif,size:24});
    }
  } else if(n===3||n===7) {
    box(0,0,373,481,n===3?salmon:a);
    piano(25,123,.815);
    for(let j=0;j<5;j++)line(0,409+j*6,373,409+j*6,ink,1);
    tag(409,39,477,wine);
    title(407,69,489,92,40,ink,serifBold);
    body(410,174,457,101,19,ink);
    s.page.items.forEach(([k,v],i)=>{
      const y=307+54*i;
      line(409,y,913,y,ink);
      s.label(k,409,y+15,214,ink);
      s.text(v,630,y+2,279,48,28,ink,{...serifBold,...right});
    });
  } else {
    tag(40,31,880,ink,center);
    title(42,67,876,69,44,ink,bookTitle);
    body(94,141,772,62,19,ink,center);
    const step=n===5?292:436;
    for(let j=0;j<s.page.items.length;j++) {
      const x=44+j*step;
      if(j)line(x,234,x,459,ink,1);
      if(n===5) {
        if(j===0)plan(x+44,222,.48);
        if(j===1)note(x+77,229,1.27);
        if(j===2) {
          box(x+43,222,204,140,paper,ink,1);
          box(x+210,223,27,138,yellow);
          s.line(x+224,348,x+224,239,ink,1.6);
          s.path(ink,[[x+218,248],[x+224,231],[x+230,248]]);
        }
      } else {
        const u=x+126;
        box(u,250,184,115,j?salmon:yellow,ink,2);
        s.path(ink,[[u-20,251],[u+92,207],[u+204,251]]);
        if(j===0) piano(u+39,260,.3);
        else {
          line(u+69,278,u+115,336,ink,7);
          line(u+115,278,u+69,336,ink,7);
        }
      }
      pair(j,x,396,step,ink,{size:25,fontFace:serif,align:"center"});
    }
  }
  footer(ink);
}

// Stockout review. The three bands split the requests in the shift log.
// Each unit is the same thickness at both ends of a band.
function stockouts(s) {
  const { n, slide, paper, a, ink, tag, title, body, art, line, pair, box, footer }=s;
  const tan="E8AB60", blue="335D9C", green="99D9BC", steel="B3C2C8";
  function boot(x,y,k,c) {
    art(c===tan?"Tan substitute":"Requested navy boot",x,y,k,g=>{
      g.path(c,[[21,11],[119,11],[127,60],[178,102],[224,108,248,111,251,145],[244,163],[18,163],[12,118,21,77]],ink,4);
      g.path(ink,[[10,149],[149,149],[232,149,255,138],[255,167],[220,176,144,176],[10,176]]);
      for(let i=0;i<11;i++)g.box(14+21*i,171,14,10,ink);
      g.box(20,3,100,21,c,ink,4);
      g.curve([[16,117],[51,96,69,117,87,148]],ink,3);
      g.curve([[193,106],[180,118,181,140,182,148]],ink,3);
      for(let i=0;i<5;i++) {
        const x=80+Math.max(0,i-1)*13, y=42+16*i;
        g.dot(x,y,7,ink);
        g.line(x,y,x+34,y-10,white,4);
      }
      g.box(34,45,32,17,paper);
      g.line(40,53,60,53,ink,2);
    });
  }
  function log(x,y,k) {
    art("Request log",x,y,k,g=>{
      g.box(0,0,143,164,white,ink,3);
      g.box(0,0,143,32,green,ink,3);
      for(let i=0;i<4;i++) {
        const y=49+i*29;
        g.box(15,y,13,13,null,ink,2);
        g.line(43,y+7,122-i%2*22,y+7,ink,2);
        if(i<3)g.curve([[15,y+3],[22,y+9],[34,y-6]],blue,3);
      }
    });
  }
  function flows() {
    const units=s.page.items.map(([,v])=>parseInt(v,10));
    let u=230;
    for(let i=0;i<3;i++) {
      const y=[200,327,421][i], h=units[i]*10;
      s.path([tan,blue,a][i],[[112,u],[362,u,361,y,589,y],[589,y+h],[361,y+h,362,u+h,112,u+h]]);
      box(591,y,10,h,ink);
      u+=h;
      const cy=y+h/2;
      s.label(s.page.items[i][0],624,cy-11,165,ink);
      s.text(s.page.items[i][1],807,cy-28,94,56,36,ink,{...code,...right});
    }
    box(86,230,24,180,ink);
    for(let i=0;i<=18;i++)line(68,230+i*10,82,230+i*10,ink,i%3===0?2:1);
  }
  const inverse=n===0||n===7;
  slide.background={color:inverse?ink:paper};
  if(inverse) {
    tag(43,43,436,green,code);
    title(37,105,428,164,n?51:74,white,bold,2);
    body(44,285,385,102,n?20:23,paper);
    box(500,0,460,480,green);
    if(!n){
      boot(523,94,1.5,blue);
      line(540,409,901,55,a,16);
      for(let i=0;i<20;i++)box(43+i*15,421,i%3?4:9,32,steel);
    } else {
      log(644,85,1.34);
      boot(532,245,1.13,tan);
      for(let j=0;j<2;j++)pair(j,44+j*217,401,210,white,{caption:green,size:20});
    }
  } else {
    tag(43,24,400,ink,code);
    line(42,59,914,59,ink,2);
    title(40,70,874,60,40,ink);
    body(43,136,850,n===3?49:67,19,ink);
    if(n===3)flows();
    else {
      const step=s.page.items.length===3?292:438;
      for(let j=0;j<s.page.items.length;j++) {
        const x=42+j*step,cx=x+step/2;
        if(j)line(x,228,x,457,steel,1.3);
        if(n===5||([1,6].includes(n)&&j===0)) {
          if(n===5&&j===2) {
            s.dot(cx,296,71,green);
            s.text("?",cx-60,232,120,120,83,ink,{...code,...center});
          } else log(cx-66,219,.93);
        } else if(n===6||(n===2&&j===2)||n===1) {
          box(cx-102,244,204,109,white,ink,2);
          line(cx-101,323,cx+101,323,ink,3);
          if(n===1) {
            s.oval(cx,282,55,28,null,ink,3);s.dot(cx,282,17,blue);
          } else line(cx-37,284,cx+37,284,a,7);
        } else {
          boot(cx-105,222,.79,j?blue:tan);
          if(n===4&&j===0)line(cx-72,363,cx+60,224,a,6);
        }
        pair(j,x,398,step,ink,{align:"center",fontFace:mono,size:22});
      }
    }
  }
  footer(inverse?paper:ink);
}

// Physics activity on a single track. "left" and "right" specify the poles
// next to the gap. A covered bar hides both letters for the exit question.
function magnets(s) {
  const { n, slide, paper, ink, a, tag, title, body, art, box, line, pair, footer }=s;
  const violet="65399D", jade="027365", mint="BFEDDF", blush="F8BBD3";
  function cart(x,y,k,first,hidden=false) {
    art("Cart wheels and deck",x,y,k,g=>{
      g.box(0,99,246,20,a,ink,4);
      for(const x of [44,202]) {
        g.dot(x,136,20,ink);g.dot(x,136,10,white);g.dot(x,136,4,ink);
      }
    });
    for(let i=0;i<2;i++){
      const u=x+(7+116*i)*k, pole=i?(first==="S"?"N":"S"):first;
      box(u,y,116*k,98*k,hidden?ink:pole==="N"?violet:jade,ink,3*k);
      s.text(hidden?"?":pole,u,y,116*k,94*k,48*k,white,middle);
    }
  }
  function arrow(x,y,k,right,c) {
    const dir=right?1:-1;
    s.path(c,[[x-dir*49*k,y-7*k],[x+dir*18*k,y-7*k],[x+dir*18*k,y-24*k],
      [x+dir*52*k,y],[x+dir*18*k,y+24*k],[x+dir*18*k,y+7*k],[x-dir*49*k,y+7*k]]);
  }
  function track(x,y,k,left,right,motion) {
    line(x-20*k,y+158*k,x+640*k,y+158*k,ink,4*k);
    cart(x,y,k,left==="N"?"S":"N");
    cart(x+374*k,y,k,right,right==="?");
    if(motion) {
      arrow(x+123*k,y-49*k,k,motion==="in",ink);
      arrow(x+497*k,y-49*k,k,motion==="out",ink);
    }
  }
  slide.background={color:n===0?a:paper};
  if(n===0){
    tag(43,32,870,ink,center);
    title(30,56,900,104,73,ink,middle);
    body(130,164,700,62,22,ink,center);
    track(102,275,1.22,"N","S");
    s.text("?",425,270,110,103,69,ink,middle);
  } else if(n===2) {
    tag(40,26,880,ink,center);
    title(35,58,890,70,43,ink,middle);
    body(82,131,796,66,20,ink,center);
    for(let j=0;j<2;j++) {
      const x=35+451*j;
      box(x,215,438,258,j?blush:mint);
      track(x+42,270,.57,"N",j?"N":"S",j?"out":"in");
      pair(j,x,389,438,ink,{size:27,align:"center"});
    }
  } else if(n===5) {
    tag(43,27,485,ink);
    title(40,63,879,67,44,ink);
    body(43,138,782,64,20,ink);
    for(let i=0;i<3;i++){
      const x=41+i*296;
      box(x,225,282,236,[a,mint,blush][i]);
      if(i===0) cart(x+63,258,.64,"N");
      else if(i===1) {
        arrow(x+78,305,1,true,ink); arrow(x+204,305,1,false,ink);
      } else s.text("?",x,238,282,116,87,ink,middle);
      pair(i,x,383,282,ink,{align:"center",size:23});
    }
  } else {
    box(0,0,960,72,n===6?blush:n===7?a:mint);
    tag(41,24,420,ink);
    title(39,89,880,64,42,ink);
    body(43,161,834,62,20,ink);
    const [left,right,motion]=({
      1:["N","S"],3:["N","N","out"],4:["N","S","in"],6:["S","S","in"],7:["S","?","in"],
    })[n];
    track(85,311,.89,left,right,motion);
    if(n===6) s.text("?",315,290,90,105,63,ink,middle);
    for(let j=0;j<2;j++) {
      const y=257+j*109;
      box(699,y,224,94,j===0?mint:a);
      pair(j,702,y+13,217,ink,{size:24,align:"center"});
    }
  }
  footer(ink);
}

// Letter endings. The comma is a native outline, so the reader can remove
// it, expose a margin, or replace the entire specimen during the defense.
function letters(s) {
  const { n, slide, paper, a, ink, art, title, body, tag, text, line, box, pair, footer }=s;
  const pale="CEDBC3", orange="F5AC77", faded="C7BCA5", dark="722A22";
  function comma(x,y,k,c) {
    art("Punctuation mark",x,y,k,g=>{
      g.path(c,[[2,78],[51,61,52,32],[23,39,11,6,29,-6],[51,-20,81,-5,79,23],[78,66,29,91,10,96]]);
    });
  }
  function specimen(x,y,k,kind,phrase="Yours") {
    const torn=kind==="torn", type=kind==="typed";
    art(torn?"Damaged margin":"Letter fragment",x,y,k,g=>{
      if(torn)g.path(paper,[[0,0],[167,0],[153,27],[177,53],[154,71],[161,93],[151,111],[168,141],[152,165],[0,165]],ink,1);
      else g.box(0,0,305,165,paper,ink,1);
      g.line(12,106,torn?151:290,106,faded,1.4);
      g.line(12,138,torn?158:290,138,faded,1.4);
      if(!torn) g.line(256,0,256,164,faded,1.4);
    });
    text(phrase,x+15*k,y+32*k,183*k,82*k,type?46*k:61*k,ink,type?{fontFace:mono}:italic);
    if(kind==="mark"||type)comma(x+(type?158:phrase==="Truly"?151:160)*k,y+92*k,k*.29,a);
  }
  const darkPage=n===0||n===7;
  slide.background={color:darkPage?ink:pale};
  if(darkPage) {
    tag(55,48,452,orange);
    title(51,103,480,159,n?49:73,paper,serifBold,n?4:2);
    body(55,269,413,111,n?19:23,paper,italic);
    if(!n) {
      comma(544,116,4.04,orange);
      line(56,426,471,426,orange);
      line(56,433,471,433,orange);
    } else {
      specimen(515,151,1.29,"mark","Truly");
      for(let j=0;j<2;j++) pair(j,55+j*226,401,215,paper,{size:21,caption:orange,fontFace:serif});
    }
  } else if(n===2||n===4) {
    tag(42,29,406,dark);
    line(43,63,910,63,ink);
    title(41,75,882,56,43,ink,serifBold);
    body(43,137,828,65,19,ink);
    for(let j=0;j<2;j++) {
      const x=66+j*443,kind=n===2?(j?"blank":"typed"):(j?"torn":"blank");
      specimen(x+(kind==="torn"?51:0),215,1.17,kind);
      pair(j,x,422,350,ink,{fontFace:serif,align:"center",size:23,gap:21});
    }
  } else if(n===3||n===5) {
    box(0,0,960,208,ink);
    tag(42,20,374,orange);
    title(40,51,881,61,40,paper,serifBold);
    body(43,119,840,72,18,paper);
    for(let j=0;j<3;j++){
      const x=49+j*294;
      if(n===3) specimen(x+(j===2?41:0),246,.875,["mark","blank","torn"][j]);
      else {
        line(x,255,x+262,255,ink);
        text(["i","ii","iii"][j],x,251,262,111,66,dark,{...italic,...center});
        line(x,361,x+262,361,ink);
      }
      pair(j,x,394,262,ink,{size:26,align:"center",fontFace:serif});
    }
  } else {
    box(0,0,446,480,ink);
    tag(38,47,364,orange);
    title(37,91,379,123,43,paper,serifBold);
    body(40,225,356,130,19,paper);
    for(let j=0;j<2;j++)pair(j,39+j*193,382,190,paper,{caption:orange,fontFace:serif,size:20});
    if(n===1)specimen(494,135,1.36,"mark");
    else {
      specimen(527,102,1.61,"torn");
      s.curve([[809,242],[850,256,866,279,867,314]],dark,2.5);
    }
  }
  footer(darkPage?paper:ink);
}

// The history uses words and categorical intervals. The bars have no
// severity or time scale. A broken edge denotes missing history.
function intervals(s) {
  const { n, slide, paper, ink, a, title, tag, text, body, art, pair, box, line, footer }=s;
  const pale="E6C5ED", amber="FFBE95", violet="A64F3D", muted="6C5273";
  function episode(x,y,k,mode) {
    art("Two reported spells and the interval",x,y,k,g=>{
      for(const x of [0,282]){
        g.oval(x+55,48,55,48,a);
        g.oval(x+55,48,39,34,pale);
        g.oval(x+55,48,24,20,a);
      }
      if(mode==="ache") {
        g.box(110,39,172,18,a);
        for(let i=0;i<9;i++)g.dot(124+18*i,48,3,pale);
      } else if(mode==="clear") {
        g.line(110,48,282,48,ink,2);
        g.dot(196,48,22,white,ink,3);
      } else {
        for(let j=0;j<6;j++) {
          g.box(116+j*9,46,5,4,muted);
          g.box(225+j*9,46,5,4,muted);
        }
        g.dot(196,48,25,amber);
      }
    });
    if(mode==="unknown")text("?",x+170*k,y+20*k,52*k,53*k,32*k,ink,middle);
  }
  function quote(x,y,k) {
    art("Quotation",x,y,k,g=>{
      for(const u of [0,80]) {
        g.path(a,[[u+62,4],[u+10,24,u+1,65,u+1,101],[u+63,101],[u+63,44],[u+35,44],[u+44,21,u+68,15]]);
      }
    });
  }
  slide.background={color:white};
  if(n===0) {
    box(0,0,960,358,paper);
    quote(49,55,.63);
    tag(168,88,480,a);
    title(43,133,897,95,68,ink,serifBold);
    body(46,232,692,70,24,ink);
    episode(370,327,1.36,"unknown");
    line(47,389,326,389,a,2);
  } else if(n===2||n===3||n===6) {
    tag(43,29,695,a);
    title(41,67,877,73,42,ink,serifBold);
    body(44,144,840,67,20,ink);
    for(let j=0;j<2;j++){
      const x=41+448*j;
      box(x,243,427,216,paper);
      const mode=(n===2?["clear","ache"]:n===3?["ache","unknown"]:["unknown","ache"])[j];
      if(n===6&&j===1)quote(x+169,271,.62);
      else episode(x+47,277,.85,mode);
      pair(j,x+8,378,411,ink,{align:"center",size:25,caption:a});
    }
  } else if(n===5) {
    tag(42,29,510,a);
    title(39,63,881,62,43,ink,serifBold);
    body(42,133,828,69,20,ink);
    for(let i=0;i<3;i++){
      const x=43+i*297;
      line(x,245,x+272,245,a,1.5);
      if(i===0)quote(x+89,274,.64);
      else episode(x+9,277,.65,i===1?"ache":"unknown");
      pair(i,x,389,270,ink,{align:"center",size:24,caption:a});
    }
  } else {
    box(487,0,473,474,paper);
    tag(42,59,401,a);
    title(40,102,411,123,43,ink,serifBold);
    body(42,250,390,131,20,ink);
    if(n===1)quote(650,57,1.07);
    else episode(522,68,1.02,"ache");
    for(let j=0;j<2;j++) {
      const y=223+j*108;
      line(528,y,914,y,muted,1);
      box(530,y+22,6,51,j?violet:a);
      pair(j,556,y+15,341,ink,{size:25,caption:a});
    }
  }
  footer(ink,"Fictional teaching case");
}

// Human labels live in a separate column from the messages. The token
// insert and the unchanged text remain selectable independently.
function intent(s) {
  const { n, slide, paper, a, ink, art, text, tag, title, body, box, line, pair, footer }=s;
  const rose="FEA3A0", gold="FADC70", steel="8FA9BC", slot="203747";
  function token(x,y,k) {
    art("Negation token",x,y,k,g=>{
      g.path(rose,[[18,0],[232,0],[248,16],[248,95],[232,111],[16,111],[0,95],[0,18]]);
      for(const u of [14,233]){
        g.dot(u,17,3.6,ink);
        g.dot(u,94,3.6,ink);
      }
    });
    text("not",x,y,248*k,103*k,74*k,ink,{...code,...center});
  }
  function message(i,y,withTag) {
    const [label,value]=s.page.items[i];
    box(44,y,withTag?578:855,87,slot);
    box(44,y,6,87,i===0?rose:a);
    if(withTag) {
      text(label,68,y+3,542,81,26,paper,code);
      box(643,y,260,87,i===2?gold:i===1?a:rose);
      text(value,649,y+3,247,81,24,ink,{...code,...center});
    } else {
      s.label(label,70,y+33,177,a,code);
      text(value,259,y+3,610,81,28,i?paper:rose,code);
    }
  }
  slide.background={color:ink};
  tag(44,27,675,a,code);
  for(let j=0;j<3;j++)s.dot(871+j*20,38,5,[rose,gold,a][j]);
  line(43,65,914,65,steel,1);
  if(n===0) {
    text("Do",48,132,173,137,110,paper,code);
    token(239,140,1.08);
    text("cancel",525,132,410,137,104,paper,code);
    line(55,276,208,276,steel,3);
    line(529,276,904,276,steel,3);
    body(55,331,630,81,26,paper);
  } else {
    title(42,77,878,60,38,paper,code);
    body(45,148,860,57,19,paper);
    if([1,2,4,6].includes(n)){
      if(n===2) {
        for(let i=0;i<3;i++)message(i,215+i*91,true);
      } else {
        const classify=n===4;
        message(0,241,classify); message(1,355,classify);
        if(!classify) {
          s.line(177,328,177,354,a,2);
          s.path(a,[[171,344],[177,354],[183,344]]);
        }
      }
    } else if(n===3) {
      for(let i=0;i<20;i++){
        const x=47+i*43;
        box(x,247,34,83,i<2?rose:a);
        if(i<2) {
          line(x+7,279,x+27,299,ink,3);
          line(x+7,299,x+27,279,ink,3);
        } else line(x+8,289,x+26,289,ink,3);
      }
      for(let j=0;j<3;j++)pair(j,45+294*j,372,277,paper,{fontFace:mono,caption:j===1?rose:a,size:33});
    } else if(n===5) {
      for(let j=0;j<3;j++) {
        const x=44+j*295;
        box(x,236,274,211,slot);
        text(["[ ]","<>","?"][j],x+15,244,240,97,49,[a,rose,gold][j],code);
        line(x+16,342,x+254,342,steel,1);
        pair(j,x+17,361,247,paper,{fontFace:mono,caption:a,size:24});
      }
    } else {
      for(let i=0;i<2;i++) {
        box(43+i*440,254,418,165,i?a:slot);
        pair(i,72+i*440,296,364,i?ink:paper,{fontFace:mono,caption:i?ink:gold,size:30,gap:36});
      }
    }
  }
  footer(paper);
}

// A costume plate. Both faces hang from the same collar with a stand behind
// the fabric. Each feather has its own editable outline and center seam.
function costume(s) {
  const { n, slide, ink, paper, a, tag, body, title, pair, art, footer, box, line }=s;
  const plum="622860", wine="A12B59", coral="FF947D", gold="F7C15E", lilac="C79CD5";
  function dress(x,y,k,open=1,flash=false) {
    art(open?"Revealed wings":"Traveling cloak",x,y,k,g=>{
      g.oval(234,334,78,6,lilac);
      g.line(234,5,234,328,ink,6);
      g.dot(234,15,11,gold,ink,2);
      g.box(220,33,28,33,gold,ink,2);
      g.oval(234,326,60,7,ink);
      for(const sign of [-1,1]){
        const coord=d=>234+sign*d;
        if(!open){
          g.path(flash?a:ink,[[234,55],[coord(59),48,coord(73),82],[coord(80),182,coord(115),275],
            [coord(86),303,234,306]],ink,2);
          g.path(plum,[[234,65],[coord(59),48,coord(73),82],[coord(67),162,coord(95),264],
            [coord(49),292,234,288]]);
          for(const d of [19,47])g.curve([[coord(d),80],[coord(d-7),164,coord(d+17),269]],ink,3);
          g.path(ink,[[234,75],[coord(38),73],[coord(4),225,coord(36),295],[234,299]]);
        } else {
          const reach=open===1?228:156, dy=open===1?0:74;
          g.path(ink,[[234,54],[coord(reach),79+dy],[coord(reach-15),232+dy*.42,coord(104),303,234,305]]);
          for(let j=0;j<7;j++){
            const t=(j+.5)*Math.PI/14, u=reach*Math.cos(t), v=76+(213*Math.sin(t))+dy*Math.cos(t);
            const w=21*Math.sin(t)*reach/228,h=24*Math.cos(t);
            g.path([gold,coral,a,wine,a,coral,wine][j],[
              [234,65],[coord(u*.72+w),63+(v-63)*.53-h,coord(u+w),v-h],
              [coord(u*.94),v+17],[coord(u-w),v+h],[coord(u*.68-w),69+(v-70)*.55+h,234,65],
            ],ink,1.9);
            g.line(234,68,coord(u*.87),v-9,ink,1.5);
          }
          g.path(ink,[[234,58],[coord(70),69],[coord(37),121,234,145]]);
          g.line(coord(7),124,coord(50),79,gold,1.5);
        }
      }
      g.path(gold,[[189,54],[234,72,279,54],[263,94,234,102],[205,94,189,54]],ink,2);
      g.dot(234,79,9,a,ink,2);
    });
  }
  function textile(x,y,lining) {
    art(lining?"Silk lining sample":"Wool sample",x,y,1,g=>{
      g.box(0,0,282,158,ink);
      if(lining) {
        for(let j=0;j<6;j++){
          const x=2+j*46;
          g.path([wine,a,coral][j%3],[[x+26,5],[x+50,34,x+46,112,x+17,153],[x,96,x,40,x+26,5]]);
          g.curve([[x+26,25],[x+17,57,x+21,129]],gold,1.5);
        }
      } else {
        for(let i=0;i<11;i++){
          const x=6+i*25;
          g.path(plum,[[x,1],[x+18,1],[x+8,57,x+28,104,x+15,157],[x,157],[x+14,106,x-9,69,x,1]]);
        }
      }
      g.line(0,157,282,157,gold,3);
    });
  }
  function fabric(x,y,narrow) {
    art("Feather spacing study",x,y,1,g=>{
      const count=narrow?25:5,step=278/count;
      g.box(0,0,278,156,ink);
      for(let i=0;i<count;i++){
        const u=i*step;
        g.path(i%2?coral:a,[[u+1,0],[u+step-1,0],[u+step-2,116],[u+step/2,147],[u+2,116]]);
        g.line(u+step/2,4,u+step/2,114,ink,narrow?1:2);
      }
    });
  }
  slide.background={color:paper};
  if(n===0||n===7){
    box(0,0,960,482,ink);
    s.oval(661,247,261,212,plum);
    dress(394,57,1.15,1);
    tag(39,56,361,gold);
    title(37,108,362,157,n?40:59,paper,italic,2);
    body(42,273,326,100,n?18:21,paper);
    if(n===7)for(let j=0;j<2;j++)pair(j,42+172*j,394,172,paper,{caption:gold,fontFace:serif,size:20});
    else {
      line(44,422,326,422,gold);
      for(let j=0;j<3;j++)s.dot(164+j*22,422,7,[a,gold,coral][j],ink,2);
    }
  } else if(n===5) {
    tag(41,24,878,ink,center);
    title(40,55,880,58,47,ink,{...italic,...center});
    body(105,121,750,63,20,ink,center);
    [0,.5,1].forEach((open,i)=>{
      const x=28+i*302;
      dress(x+8,184,.60,open);
      pair(i,x,405,301,ink,{fontFace:serif,align:"center",size:26});
    });
  } else if(n===4){
    tag(45,34,367,ink);
    title(42,84,382,129,45,ink,serifBold);
    body(45,232,336,108,20,ink);
    dress(427,69,1.07,1);
    for(let i=0;i<2;i++)pair(i,45+i*192,395,180,ink,{fontFace:serif,size:24});
  } else {
    tag(45,28,441,ink);
    line(45,62,904,62,ink,1);
    title(44,72,871,58,43,ink,italic);
    body(45,137,856,57,19,ink);
    for(let j=0;j<2;j++) {
      const x=55+j*440;
      if(j)line(472,225,472,458,lilac,1);
      if(n===2)textile(x+63,221,j===1);
      else if(n===3)fabric(x+66,224,j===0);
      else dress(x+56,203,.61,n===6?0:j,n===6&&j===0);
      pair(j,x,421,400,ink,{fontFace:serif,size:24,align:"center",gap:21});
    }
  }
  footer(ink);
}

// Room coordinates are identical for the original and its square selection.
// The faulty copy starts lower, so only the bases of the ears survive.
function framing(s) {
  const { n, slide, a, ink, paper, tag, title, art, body, pair, box, line, footer }=s;
  const sky="B2EAD5", coral="CF3F5B", green="136453", sun="FFCE68";
  function windowSeat(x,y,k,view="wide",handles=false) {
    const wide=view==="wide", cut=view==="shift", w=wide?410:240;
    art(wide?"Cat and flowers":cut?"Ear tips lost":"Cat in square",x,y,k,g=>{
      const v=cut?-46:0;
      g.box(0,0,w,240,sun);
      for(const left of (wide?[13,143,273]:[13,143])) {
        const width=Math.min(w-left,120);
        g.box(left,0,width,148+v,"FFF0BB");
        g.box(left,158+v,width,45,"FFF0BB");
      }
      g.box(0,195+v,w,45-v,"D77F50");
      g.line(0,211+v,w,211+v,ink,3);
      if(wide) {
        g.oval(323,202,59,6,"91452D");
        for(const [left,h] of [[289,75],[326,49],[354,84]]) {
          g.curve([[323,167],[left,118,left,h]],green,4);
          g.oval(left+13,115,20,7,green,null,0,-38);
          g.path(coral,[[left-18,h-13],[left-7,h-6],[left,h-23],[left+9,h-7],[left+18,h-13],
            [left+20,h+28,left-20,h+28,left-18,h-13]]);
        }
        g.path(green,[[281,148],[365,148],[355,202],[291,202]]);
        g.box(277,141,92,12,ink);
        g.line(290,171,356,171,sun,4);
      }
      g.oval(121,202+v,99,7,"91452D");
      g.oval(120,148+v,70,52,ink);
      g.oval(120,167+v,39,33,white);
      for(const sign of [-1,1]) {
        const u=d=>120+d*sign;
        if(cut)g.path(ink,[[u(67),0],[u(39),0],[u(9),41],[u(74),50]]);
        else {
          g.path(ink,[[u(59),18],[u(8),72],[u(74),103]]);
          g.path("F89681",[[u(56),39],[u(31),67],[u(62),78]]);
        }
      }
      g.oval(120,100+v,76,53,ink);
      for(const sign of [-1,1]) {
        const x=120+sign*34;
        g.oval(x,98+v,14,16,"B2E891");
        g.oval(x,98+v,4,13,ink);
        g.dot(x-3,91+v,3,white);
        g.oval(x,193+v,23,13,white,ink,2);
        for(const d of [-5,5])g.line(x+d,199+v,x+d,205+v,ink,1.6);
        const edge=120+sign*66;
        for(const shift of [-6,3,12])g.line(edge,119+v+shift*.45,edge+sign*33,119+v+shift,ink,2);
      }
      g.path(white,[[120,75+v],[113,111+v,89,119+v,89,132+v],[89,156+v,151,156+v,151,132+v],
        [151,119+v,127,111+v,120,75+v]]);
      g.path(coral,[[110,118+v],[130,118+v],[120,126+v]]);
      g.curve([[108,132+v],[114,140+v,120,129+v],[126,140+v,132,132+v]],ink,2);
      if(handles) {
        g.box(0,0,240,240,null,white,3);
        for(const u of [0,240])for(const t of [0,240]){
          g.line(u,t,u+(u?-34:34),t,ink,7);
          g.line(u,t,u,t+(t?-34:34),ink,7);
          g.box(u-6,t-6,12,12,white,ink,2);
        }
      }
    });
  }
  function phone(x,y,k,stage) {
    const w=210*k,h=285*k;
    box(x,y,w,h,ink);
    box(x+6*k,y+6*k,w-12*k,h-12*k,white);
    box(x+80*k,y+12*k,50*k,5*k,ink);
    const wide=stage==="wide";
    windowSeat(x+15*k,y+(wide?83:46)*k,(wide?180/410:.75)*k,stage,!wide);
    box(x+64*k,y+252*k,82*k,11*k,stage==="shift"?coral:a);
  }
  slide.background={color:n===0?a:n===5?ink:paper};
  const fg=n===0||n===5?white:ink;
  if(n===0) {
    tag(41,58,367,white);
    title(37,118,393,141,61,white,bold,2);
    body(43,292,329,99,22,white);
    box(415,92,514,308,ink);
    windowSeat(426,102,1.2,"wide",true);
    line(422,423,917,423,white,2);
    s.dot(686,423,8,white);
  } else if(n===1||n===2||n===7) {
    tag(43,42,437,a);
    title(40,88,426,126,44,ink);
    body(43,229,395,122,20,ink);
    for(let j=0;j<2;j++)pair(j,43+219*j,394,219,ink,{caption:a,size:21});
    if(n===1) {
      box(489,35,366,222,ink);
      windowSeat(498,44,.85,"wide",true);
      line(578,257,578,373,ink,2);
      line(578,373,730,373,ink,2);
      phone(730,273,.74,"wide");
    } else if(n===2)phone(555,38,1.5,"square");
    else {
      windowSeat(510,39,.94,"wide",true);
      windowSeat(603,287,.81,"square");
      box(603,287,194.4,194.4,null,white,4);
    }
  } else {
    tag(42,25,598,fg);
    title(40,60,879,68,42,fg);
    body(43,134,842,59,19,fg);
    if(n===3) {
      windowSeat(67,221,.99,"wide",true);
      for(let j=0;j<3;j++){
        const y=222+j*82;
        box(514,y,388,70,white);
        box(514,y,8,70,j===2?coral:green);
        s.label(s.page.items[j][0],548,y+24,155,ink);
        s.text(s.page.items[j][1],698,y+10,175,50,25,ink,{...bold,...right});
      }
    } else if(n===5) {
      for(let j=0;j<3;j++) {
        const x=49+j*295;
        if(j===0)windowSeat(x+10,229,.62,"wide",true);
        else if(j===1){
          windowSeat(x+4,246,.53,"square");
          windowSeat(x+140,246,.53,"square");
        } else phone(x+74,212,.61,"square");
        pair(j,x,406,270,white,{size:24,caption:sky,align:"center"});
      }
    } else {
      for(let j=0;j<2;j++) {
        const x=46+j*434;
        const wide=n===4&&j===0;
        windowSeat(x+(wide?34:105),202,.86,wide?"wide":n===6&&j?"shift":"square",n===6&&!j);
        pair(j,x,422,417,ink,{align:"center",caption:a,size:22,gap:21});
      }
    }
  }
  footer(fg);
}
