import {
  generateTemplateBatch, white, bold, center, right, serifBold, italic, code,
} from "./template-canvas.mjs";

const centered = { ...bold, ...center };
const caption = { ...code, ...center };

await generateTemplateBatch(new URL("../lib/template-seeds-2026-12-20.json", import.meta.url), {
  "business-plan": wash,
  "pitch-deck": umbrella,
  "company-profile": studio,
  marketing: tasting,
  "project-proposal": refill,
  "sales-report": variance,
  education: reflection,
  "thesis-defense": passage,
  medical: knee,
  "artificial-intelligence": spatial,
  portfolio: sleeve,
  "product-roadmap": resume,
});

// Bay elevation. The front axle, windscreen and lamp units scale with the car.
// The two displays use the same marked amounts as the break-even calculation.
function wash(s) {
  const { n, slide, page, ink, a, paper, art, box, line, title, body, tag, pair, footer } = s;
  const jade = "22B79D", glow = "EDFF80";
  function car(x,y,k,paint) {
    art("Parked car",x,y,k,({box,path,dot,line,oval})=>{
      oval(189,215,187,10,ink);
      for(const x of [36,292]) box(x,156,50,61,ink);
      path(paint,[[25,106],[58,81],[80,26],[89,6,112,6],[266,6],[289,6,298,26],[320,81],
        [353,106],[362,114,362,141],[362,186],[16,186],[16,141],[16,114,25,106]],ink,6);
      path(ink,[[75,82],[96,29],[101,22,115,22],[263,22],[277,22,282,29],[303,82]]);
      path(jade,[[107,30],[166,30],[119,74],[91,74]]);
      path(paper,[[185,30],[200,30],[153,74],[138,74]]);
      for(const x of [10,322]) {
        box(x,68,46,17,ink);
        box(x+5,71,32,6,paint);
      }
      line(58,98,320,98,ink,3);
      for(const x of [70,308]){
        dot(x,136,26,ink); dot(x,136,20,glow); dot(x-5,131,9,white);
      }
      box(112,124,154,26,ink);
      for(let j=0;j<11;j++) line(124+13*j,130,124+13*j,144,jade,3);
      box(14,169,350,23,ink);box(139,163,100,34,white,ink,4);
      line(153,180,225,180,ink,4);
    });
  }
  function gantry() {
    art("Wash bay and spray lance",463,62,1,({box,line,path,curve,dot})=>{
      box(12,5,424,376,jade,ink,5);box(45,52,357,328,paper,ink,5);
      box(0,0,448,58,ink);
      for(let i=0;i<9;i++) box(23+i*46,20,33,16,glow);
      curve([[65,58],[62,119,144,49,140,98]],ink,8);
      path(a,[[128,93],[143,82],[181,122],[166,136]],ink,4);
      for(let j=0;j<5;j++)line(176+j*2,139-j*2,171+j*17,169-j*3,ink,2.5);
      for(const [x,y,r] of [[334,172,14],[365,147,10],[339,119,6],[88,178,16],[59,157,8]]){
        dot(x,y,r,white,ink,2);dot(x-r*.25,y-r*.25,r*.22,jade);
      }
    });
  }
  slide.background={color:paper};
  box(0,478,960,62,ink);
  if(!n) {
    gantry(); car(512,237,.94,a);
    tag(44,79,402,ink,code);
    title(40,131,411,165,61,ink,bold,3);
    body(44,311,383,88,23,ink);
    for(let j=0;j<8;j++)s.path(j%2?jade:ink,[[46+j*44,443],[62+j*44,414],[95+j*44,414],[79+j*44,443]]);
  } else {
    box(0,0,960,54,ink);
    tag(42,16,630,glow,code);
    for(let j=0;j<5;j++)box(763+j*33,21,22,12,jade);
    title(40,65,885,64,42,ink);
    body(42,126,873,74,19,ink);
    if(n===3||n===4) {
      const [price,cost,net]=s.deck.slides[3].items.map(([,v])=>Number(v.slice(1,-1)));
      const [fixed,count]=s.deck.slides[4].items.map(([,v])=>Number(v.split("*")[0].replace("$","")));
      if(price-cost!==net||count*net!==fixed) throw Error("Check the wash price and break-even figures");
      box(41,227,878,203,ink);
      const width=840/page.items.length;
      page.items.forEach(([key,value],i)=>{
        const x=60+i*width;
        s.label(key,x,259,width,white,center);
        s.text(value,x,287,width,96,n===3?63:45,glow,caption);
        if(i)line(x,255,x,401,jade,2);
      });
      for(const x of [54,905]) for(const y of [241,415])s.dot(x,y,4,jade);
    } else if(n===2||n===5) {
      page.items.forEach((_,i)=>{
        const x=43+302*i;
        art(n===2?"Selector switch":"Meter checkpoint",x+68,213,1,({box,line,dot,path})=>{
          if(n===2) {
            dot(69,69,67,ink); dot(69,69,57,jade); dot(69,69,42,ink);
            const angle=(i-1)*Math.PI/3;
            line(69,69,69+54*Math.sin(angle),69-54*Math.cos(angle),glow,12);
            dot(69,69,14,glow);
          } else {
            box(5,11,132,112,ink);box(15,20,112,61,glow);box(15,93,36,17,a);
            for(let j=0;j<3;j++)box(60+j*24,93,17,17,jade);
            if(i===0)path(ink,[[54,29],[94,50],[54,71]]);
            if(i===1)for(let j=0;j<5;j++)line(32+18*j,38,32+18*j,65,ink,5);
            if(i===2)path(ink,[[49,30],[90,30],[90,71],[49,71]]);
          }
        });
        pair(i,x,370,270,ink,{align:"center",size:24});
      });
    } else {
      if(n===6){car(43,277,.55,jade);car(276,277,.55,a);}
      else car(68,225,.92,n===1?white:a);
      line(42,436,490,436,ink,4);
      page.items.forEach((_,i)=>{
        const y=236+i*108;
        box(532,y,8,71,i?a:jade);
        pair(i,560,y,340,ink,{size:26});
      });
    }
  }
  footer(white);
}

// A ribbed canopy follows the loan. Open hooks point to the destination;
// matched and unreturned umbrellas stay in separate columns of the register.
function umbrella(s) {
  const { n, slide, page, ink, a, paper, art, line, title, body, tag, pair, footer }=s;
  const yellow="FFDE4A", violet="694FBC";
  function parasol(x,y,k,c,d) {
    art("Umbrella with five panels",x,y,k,({line,path,curve,dot})=>{
      line(200,9,200,351,ink,18);
      line(200,9,200,351,yellow,9);
      curve([[200,346],[200,412,117,410,117,351]],ink,27);
      curve([[200,346],[200,412,117,410,117,351]],yellow,18);
      dot(117,351,9,yellow);
      for(let i=0;i<5;i++){
        const u=i*80;
        path(i%2?d:c,[[200,30],[200+(u-200)*.77,30,u,111,u,211],
          [u+34,172,u+52,182,u+80,211],[u+80,111,200+(u-120)*.77,30,200,30]],ink,3.5);
      }
      dot(200,12,9,yellow,ink,3);
      for(const [x,y] of [[17,231],[69,245],[354,256],[382,216]]) {
        path(paper,[[x,y],[x-19,y+34,x+19,y+34,x,y]]);
      }
    });
  }
  function rain(x,y,cols,rows,dx,dy) {
    art("Rain",x,y,1,({line})=>{
      for(let i=0;i<cols;i++) for(let j=0;j<rows;j++) {
        const u=dx*i, v=dy*j+(i%2)*11;
        line(u+12,v,u,v+26,(i+j)%3===0?a:violet,3);
      }
    });
  }
  const dark=[0,2,5,7].includes(n);
  slide.background={color:dark?ink:paper};
  const fg=dark?white:ink;
  if(!n) {
    rain(44,39,19,2,46,51);
    rain(537,182,9,5,45,51);
    parasol(501,55,.99,a,yellow);
    tag(48,154,414,a);
    title(44,185,461,149,62,white,bold,2);
    body(48,354,400,83,23,paper);
    line(46,479,914,479,violet,1);
  } else {
    tag(47,29,570,dark?a:violet);
    title(44,65,875,68,43,fg);
    if(n===3) {
      body(48,147,832,67,20,ink);
      page.items.forEach(([key,value],i)=>{
        const x=175+i*304;
        s.dot(x,335,107,[violet,a,yellow][i]);
        s.text(value,x-101,267,202,93,70,i?ink:white,centered);
        s.label(key,x-112,369,224,i?ink:white,center);
      });
    } else if(n===2||n===5) {
      body(48,136,846,70,19,paper);
      line(149,312,811,312,violet,4);
      page.items.forEach((_,i)=>{
        const x=167+313*i;
        if(n===5) {
          art(["Kiosk rack","Loan receipt","Return rack"][i],x-103,220,1,({line,box,dot,path,curve})=>{
            if(i===1) {
              box(45,5,116,157,paper);
              box(57,16,92,20,a);
              for(let j=0;j<3;j++)line(61,55+17*j,139-8*j,55+17*j,ink,4);
              curve([[80,121],[98,138],[128,105]],violet,8);
              for(let j=0;j<8;j++)dot(54+14*j,162,5,ink);
            } else {
              for(let j=0;j<3;j++) {
                const u=44+52*j;
                curve([[u-16,31],[u-16,3,u+5,3,u+5,31],[u+5,142]],yellow,6);
                path((i+j)%3===0?yellow:a,[[u-13,43],[u+23,43],[u+7,140],[u+3,140]]);
              }
              box(20,86,161,16,paper);
              for(const u of [24,166])box(u,99,11,56,violet);
              box(10,151,182,10,paper);
            }
          });
        } else if(i===1) parasol(x-84,215,.42,a,yellow);
        else art(i===0?"Station counter":"Office rack",x-85,225,1,({box,path,line,dot})=>{
          if(!i) {
            box(23,47,127,98,a);box(37,62,99,52,ink);
            path(yellow,[[21,14],[151,14],[169,53],[4,53]]);
            for(let j=0;j<5;j++)box(27+j*26,14,10,39,a);
            box(15,109,144,11,yellow);
            for(let j=0;j<3;j++)dot(57+28*j,89,7,white);
          } else {
            box(30,7,116,138,yellow);
            for(let j=0;j<3;j++)for(let k=0;k<3;k++) box(41+34*j,19+31*k,23,18,ink);
            box(72,112,31,33,ink);
            line(21,144,154,144,a,8);
          }
        });
        pair(i,x-131,396,262,white,{align:"center",caption:a,size:23});
      });
    } else {
      body(47,155,444,141,20,fg);
      for(let i=0;i<2;i++) {
        const y=320+i*72;
        line(48,y,487,y,dark?violet:"BBACD7",1);
        s.label(page.items[i][0],49,y+18,167,dark?a:violet);
        s.text(page.items[i][1],208,y+8,278,44,22,fg,bold);
      }
      if(n===1||n===7){
        if(n===1)s.dot(766,224,103,yellow);
        else rain(559,146,8,5,46,54);
        parasol(556,134,.84,a,n===1?violet:yellow);
      } else {
        s.dot(715,298,160,n===4?yellow:a);
        art("Scannable handle tag",601,194,1,({box,line,path,dot})=>{
          path(white,[[4,57],[57,4],[222,4],[222,198],[4,198]],ink,5);
          dot(36,65,11,ink);line(36,65,5,19,ink,4);
          for(let i=0;i<15;i++)box(64+i*9,45,2+(i%3)*2,87,ink);
          if(n===4)line(64,151,194,151,violet,9);
          else {line(112,145,144,177,ink,6); line(144,145,112,177,ink,6);}
        });
      }
    }
  }
  footer(fg);
}

// A cutaway sneaker in side elevation. The painter can select the foxing,
// heel panel, laces and toe cap within each shoe group.
function studio(s) {
  const { n, slide, page, ink, a, paper, art, box, line, title, body, tag, pair, footer }=s;
  const coral="FF6B56", pistachio="CDFA64";
  function shoe(x,y,k,heel=a,toe=coral,band=pistachio,outline=false) {
    art("Hand painted sneaker",x,y,k,({box,path,line,curve,dot})=>{
      const swatch=c=>outline?white:c;
      path(ink,[[71,59],[56,11],[91,5],[103,57]]);
      path(white,[[28,197],[34,103],[51,47],[59,25,85,41],[139,80,188,61,249,21],
        [268,6,288,15,299,40],[365,98],[414,128],[546,144,566,154,575,200],
        [465,233],[111,233]],ink,6);
      path(swatch(heel),[[29,194],[35,109],[51,47],[60,25,85,41],[120,68],[88,109],[118,184]],ink,4);
      path(swatch(band),[[112,186],[142,113],[204,92,253,102,305,125],
        [352,154,379,159,437,141],[451,187],[352,206],[165,203]],ink,4);
      path(swatch(toe),[[410,192],[441,132],[539,139,570,157,575,200],[456,210]],ink,4);
      path(swatch(a),[[183,87],[244,27],[277,16,290,38],[402,123],[361,152]],ink,4);
      for(let j=0;j<5;j++){
        const u=236+29*j,v=90+11*j;
        dot(u,v,8,ink);
        line(u,v,u+37,v-40+j*3,ink,12);
        line(u,v,u+37,v-40+j*3,white,6);
      }
      for(let j=0;j<3;j++)dot(166+21*j,148+j*3,4,ink);
      path(white,[[23,181],[375,189,471,207,574,175],[586,185],[581,218,559,228,483,241],
        [28,240],[20,221]],ink,6);
      curve([[23,216],[418,218],[510,223,552,211,577,200]],ink,3);
      for(let j=0;j<16;j++)box(48+j*28,228,11,11,ink);
      line(54,87,84,98,ink,3);
      curve([[113,184],[195,114,275,198,359,186]],ink,2);
    });
  }
  slide.background={color:paper};
  if(!n){
    box(0,0,960,457,a);
    tag(44,30,490,pistachio,code);
    title(41,64,892,96,72,white);
    s.path(pistachio,[[0,360],[960,161],[960,221],[0,421]]);
    shoe(172,162,1.07);
    body(43,459,869,35,19,ink,bold);
  } else {
    box(39,36,41,18,n%2?coral:a);
    tag(95,33,625,ink,code);
    for(let j=0;j<4;j++)box(809+j*28,33,23,23,[ink,a,coral,pistachio][j]);
    line(40,73,920,73,ink,2);
    title(38,82,887,58,41,ink);
    if(n===2||n===5||n===3) {
      body(42,146,850,72,19,ink);
      page.items.forEach((_,i)=>{
        const x=40+i*300;
        box(x,245,282,156,[pistachio,white,coral][i]);
        if(n===3){
          s.label(page.items[i][0],x+17,265,246,ink,code);
          s.text(page.items[i][1],x+13,296,259,80,46,ink,bold);
        } else {
          if(n===2) {
            if(i===2) {
              for(let j=0;j<2;j++)shoe(x+18+68*j,251+68*j,.279,coral,a);
            } else shoe(x+5,265,.46,coral,a,pistachio,i===0);
          } else {
            art(["Pencil","Paint brush","Proof loupe"][i],x+68,257,1,({path,dot,line,curve})=>{
              if(!i) {
                path(white,[[14,119],[30,77],[107,0],[139,32],[62,109]],ink,4);
                path(a,[[30,77],[107,0],[139,32],[62,109]],ink,4);
                line(47,92,119,20,pistachio,4);
                path(ink,[[14,119],[23,95],[40,112]]);
              } else if(i===1){
                path(a,[[58,73],[117,5],[136,0,147,16,134,29],[77,91]],ink,4);
                path(coral,[[15,114],[51,109,17,72,60,63],[85,86],[82,122,52,133,15,114]],ink,4);
                path(pistachio,[[42,64],[62,44],[98,80],[78,99]],ink,4);
              } else {
                line(89,76,132,119,ink,19);
                dot(61,51,48,paper,ink,6);
                dot(61,51,31,pistachio);
                curve([[40,53],[55,66],[82,36]],ink,6);
              }
            });
          }
          pair(i,x+4,412,270,ink,{size:20,gap:20});
        }
      });
    } else if(n===4) {
      body(41,141,846,68,19,ink);
      [a,coral].forEach((color,i)=>{
        const x=39+i*454;
        shoe(x+10,215,.68,color,pistachio,white);
        box(x+26,417,46,45,color);
        pair(i,x+85,408,315,ink,{size:22,gap:21});
      });
    } else {
      box(40,187,454,269,n===1?pistachio:a);
      if(n===6) {
        shoe(62,207,.47,coral,pistachio,white);
        shoe(192,320,.47,ink,ink,ink,true);
      } else shoe(55,226,.708,n===1?coral:a,n===1?a:coral,pistachio,n===7);
      body(537,183,375,118,19,ink);
      page.items.forEach(([key,value],i)=>{
        const y=320+i*71;
        line(538,y,913,y,ink);
        s.label(key,538,y+19,181,ink);
        s.text(value,681,y+10,231,40,19,a,{...bold,...right});
      });
    }
  }
  footer(ink);
}

// Cinema concession poster. Striped tubs sit under a crown of loose kernels.
// The two small tally jars share a scale and the ticket edge is perforated.
function tasting(s) {
  const { n, slide, page, ink, paper, a, art, box, line, title, body, tag, pair, footer }=s;
  const butter="FFCF43", soda="9AE1C1";
  function tub(x,y,k,stripe) {
    art("Popcorn tub",x,y,k,({path,line,dot,oval})=>{
      oval(161,343,129,14,ink);
      for(let r=0;r<3;r++)for(let j=0;j<4+r;j++){
        const u=79-r*21+j*51,v=44+r*43+(j%2)*10;
        path(j%3?white:butter,[[u-22,v+23],[u-51,v+5,u-32,v-23,u-16,v-18],
          [u-19,v-43,u+25,v-46,u+24,v-12],[u+50,v-9,u+35,v+36,u+11,v+27],
          [u+6,v+46,u-25,v+42,u-22,v+23]],ink,3);
        dot(u+1,v+6,7,butter,ink,2);
      }
      path(white,[[18,134],[302,134],[263,339],[58,339]],ink,5);
      for(let i=0;i<5;i++){
        const u=27+i*55,b=66+i*39;
        path(stripe,[[u,141],[u+29,141],[b+21,336],[b,336]]);
      }
      line(16,136,304,136,ink,9);
      oval(161,224,77,60,butter,ink,4);
      path(ink,[[161,180],[173,209],[209,209],[180,231],[192,264],[161,244],[130,264],[142,231],[113,209],[149,209]]);
    });
  }
  function ticket(x,y,w,h,fill) {
    art("Admission ticket",x,y,1,({box,dot})=>{
      box(0,0,w,h,fill);
      for(let i=10;i<h;i+=19)for(const x of [0,w])dot(x,i,5,paper);
    });
  }
  slide.background={color:paper};
  if(!n){
    box(0,0,960,479,a);
    for(let j=0;j<20;j++){
      const x=23+j*48;
      s.dot(x,21,6,butter);s.dot(x,457,6,butter);
    }
    s.dot(708,229,196,butter);
    tub(552,65,.96,a);
    tag(57,88,450,paper);
    title(52,117,458,180,72,white,serifBold,2);
    body(56,319,393,73,23,paper);
  } else {
    for(let i=0;i<31;i++)s.path(a,[[i*31,0],[i*31+15,31,i*31+30,0]]);
    tag(40,32,880,a,center);
    title(28,60,904,63,44,ink,{...serifBold,...center});
    body(70,130,820,64,18.5,ink,center);
    if(n===3){
      const [maple,smoke,total]=page.items.map(([,v])=>Number(v.split("*")[0]));
      if(maple+smoke!==total) throw Error("Check the token count");
      page.items.forEach(([key,value],i)=>{
        const x=176+i*304;
        if(i===2){
          s.dot(x,325,104,ink);
          s.label(key,x-89,283,178,butter,center);
          s.text(value,x-95,307,190,61,31,white,{...serifBold,...center});
        } else {
          art("Ballot jar",x-81,212,1,({box,path,line})=>{
            path(white,[[21,28],[141,28],[162,49],[162,170],[0,170],[0,49]],ink,3);
            const h=116*[maple,smoke][i]/Math.max(maple,smoke);
            box(7,163-h,148,h,i?soda:butter);
            box(13,9,136,26,ink);line(63,22,104,22,paper,4);
          });
          pair(i,x-121,395,242,ink,{align:"center",size:23,gap:20});
        }
      });
    } else if(n===4||n===5) {
      page.items.forEach((_,i)=>{
        const x=40+300*i;
        ticket(x,230,280,192,[butter,soda,ink][i]);
        const color=i===2?white:ink;
        for(let j=0;j<14;j++)line(x+19+j*18,283,x+27+j*18,283,color,1);
        pair(i,x+14,298,252,color,{align:"center",size:27,fontFace:"Liberation Serif",gap:30});
        for(let j=0;j<4;j++)s.dot(x+115+j*17,258,4,color);
      });
    } else if(n===2){
      [a,soda].forEach((paint,i)=>{
        const x=35+i*463;
        tub(x+10,225,.622,paint);
        pair(i,x+225,294,203,ink,{size:24,gap:27});
      });
      line(480,227,480,444,ink,1);
    } else {
      if(n===1)tub(353,203,.76,soda);
      else if(n===6) {
        art("Token and till",365,211,1,({box,line,dot,path})=>{
          path(a,[[14,175],[57,93],[211,93],[243,175]],ink,4);
          box(11,175,234,53,butter,ink,4);
          box(95,191,68,13,ink);
          box(101,19,89,76,white,ink,4);
          for(let j=0;j<4;j++)line(112,31+15*j,169,31+15*j,ink,3);
          for(let i=0;i<5;i++)for(let j=0;j<2;j++)box(61+29*i,114+25*j,20,16,white);
          dot(60,60,43,butter,ink,4);dot(60,60,30,null,ink,2);
          path(ink,[[60,36],[66,52],[84,52],[70,62],[76,81],[60,70],[44,81],[50,62],[36,52],[54,52]]);
        });
      } else {
        tub(386,205,.40,a);tub(481,239,.30,soda);
        art("Tasting table",345,345,1,({box,path})=>{
          box(22,10,230,108,a,ink,3);
          path(butter,[[13,1],[262,1],[276,42],[0,42]],ink,3);
          for(let j=0;j<7;j++)box(37+j*31,44,15,71,white);
        });
      }
      page.items.forEach((_,i)=>{
        const x=53+i*570;
        line(x,277,x+284,277,a,1.8);
        pair(i,x,297,284,ink,{align:"center",size:24,caption:a,gap:29});
        line(x,386,x+284,386,a,1.8);
      });
    }
  }
  footer(ink);
}

// Survey sheets. A tap, a removable bottle and a drain are independent parts.
// The open leaders terminate at the actual heights of the three components.
function refill(s) {
  const { n, slide, page, ink, paper, a, art, box, line, title, body, tag, pair, footer }=s;
  const water="51CACE", mint="B4DEC9", brass="F7BA4A";
  function station(x,y,k,withBottle=true){
    art("Refill unit",x,y,k,({box,dot,line,path})=>{
      box(27,12,230,371,mint,ink,3);box(47,30,190,271,paper,ink,3);
      box(61,308,163,57,a);
      for(let j=0;j<5;j++)line(75,320+j*8,211,320+j*8,mint,2);
      box(82,38,120,35,a,ink,3);box(127,73,30,21,brass,ink,3);
      box(48,278,188,23,ink);
      for(let j=0;j<11;j++)box(57+j*16,284,9,10,white);
      box(259,70,49,69,brass,ink,3);dot(283,92,8,ink);
      line(267,114,298,114,ink,2);line(267,123,289,123,ink,2);
      box(10,383,264,11,ink);
      if(withBottle) path(water,[[139,95],[145,95],[145,147],[139,147]]);
    });
    if(withBottle) art("Refillable bottle",x+94*k,y+127*k,k,({box,path,line})=>{
      const outline=[[29,4],[67,4],[67,27],[93,44],[93,139],[88,148],[9,148],[3,139],[3,44],[29,27]];
      path(white,outline,ink,3);
      path(water,[[10,83],[86,83],[86,135],[82,141],[15,141],[10,135]]);
      box(22,0,52,10,brass,ink,3);
      line(20,53,20,123,paper,5);
    });
  }
  function ticks(x,y,h){
    art("Elevation guide",x,y,1,({line})=>{
      line(0,0,0,h,a,1);
      for(let i=0;i<=10;i++)line(0,i*h/10,i%5?7:18,i*h/10,a,1);
    });
  }
  slide.background={color:paper};
  if(!n){
    box(479,0,481,478,mint);
    for(let j=0;j<11;j++)line(490,18+j*43,948,18+j*43,paper,.6);
    for(let j=0;j<10;j++)line(503+j*48,14,503+j*48,455,paper,.6);
    ticks(531,56,360);
    station(574,29,1.05);
    tag(47,94,394,a,code);
    line(47,134,429,134,a,1);
    title(43,151,414,151,65,ink,bold,2);
    body(48,320,369,98,21,ink);
  } else {
    box(0,0,13,479,a);
    tag(48,32,628,a,code);
    line(49,68,914,68,a);
    title(46,75,880,66,40,ink);
    if(n===2) {
      body(48,160,341,148,18.5,ink);
      ticks(392,157,300);
      station(425,140,.8);
      [204,372,243].forEach((y,i)=>{
        const x=[550,613,673][i];
        if(i===0)s.curve([[x,y],[590,y],[616,181],[708,181]],ink,1.4);
        else line(x,y,708,y,ink,1.4);
        s.dot(x,y,3.4,ink);
        const target=[179,384,281][i];
        line(708,i===0?181:y,728,target,ink,1.4);
        pair(i,747,target-22,179,ink,{size:19,gap:18,caption:a});
      });
    } else if(n===4) {
      body(48,139,845,65,18.5,ink);
      page.items.forEach((_,i)=>{
        const x=50+442*i;
        art(i?"Garden site":"Kiosk site",x,223,1,({box,line,dot})=>{
          box(0,0,413,153,white,ink);
          box(15,78,382,60,paper);
          line(15,78,397,78,a);line(15,138,397,138,a);
          if(i)for(let j=0;j<6;j++) {
            dot(41+52*j,41,21,mint,ink);dot(41+52*j,41,4,a);
          }
          else {box(27,17,183,60,mint,ink,2);box(65,26,107,39,white,ink);}
          box(i?338:214,40,33,37,brass,ink,2);
          for(let j=0;j<12;j++)line(29+30*j,108,44+30*j,108,a,2);
        });
        pair(i,x,391,393,ink,{caption:a,size:22});
      });
    } else if(n===5||n===3) {
      body(48,140,840,71,18.5,ink);
      const w=864/page.items.length;
      page.items.forEach(([key,value],i)=>{
        const x=48+w*i;
        box(x,243,w-12,162,i===1?mint:white,ink);
        box(x+15,256,22,22,brass,ink);
        s.label(key,x+17,288,w-42,a);
        s.text(value,x+15,316,w-36,62,n===3?35:26,ink,bold);
      });
    } else {
      body(48,152,467,126,19,ink);
      station(604,113,.875,n!==6);
      if(n===6) {
        art("Fault notice",680,228,1,({line,box,dot})=>{
          line(65,0,11,53,ink,3);line(65,0,119,53,ink,3);
          dot(65,0,6,a);
          box(0,49,131,71,brass,ink,3);
          box(60,60,11,32,ink);dot(65.5,104,6,ink);
        });
      }
      page.items.forEach((_,i)=>{
        const x=48+247*i;
        box(x,307,231,109,n===7&&i===0?brass:mint);
        pair(i,x+13,331,209,ink,{size:21});
      });
    }
  }
  line(42,486,919,486,a,1);
  footer(ink,"Concept drawing");
}

// Volume is valued at the prior rate. Price is applied to current quantity.
// Computing the bridge from the two invoices prevents an arbitrary chart scale.
function variance(s) {
  const { n, slide, page, deck, ink, a, paper, box, line, title, body, tag, footer }=s;
  const plum="74254B", tea="E6B7A5", light="FFE1AF";
  const [old,now]=deck.slides[2].items.map(([,sale])=>{
    const m=sale.match(/^(\d+)\* × \$(\d+)\*$/);
    if(!m)throw Error("Use units × unit price with illustrative markers");
    return {units:Number(m[1]),price:Number(m[2])};
  });
  const open=old.units*old.price, close=now.units*now.price;
  const volume=(now.units-old.units)*old.price, price=(now.price-old.price)*now.units;
  const money=v=>"$"+v.toLocaleString("en-US")+"*";
  const delta=v=>(v>=0?"+":"−")+money(Math.abs(v));
  const values=[
    [old.units+"* units",now.units+"* units"],
    null,[money(open),delta(volume),delta(price)],
    [(now.units-old.units)+"* × "+money(old.price),money(now.price-old.price)+" × "+now.units+"*"],
    [money(open),delta(close-open),money(close)],
  ];
  if(open+volume+price!==close || values.some((row,i)=>row?.some((v,j)=>v!==deck.slides[i+1].items[j][1]))) {
    throw Error("Reconcile the price and volume examples");
  }
  const dark=n===0||n===5;
  slide.background={color:dark?ink:paper};
  const fg=dark?white:ink;
  function waterfall(x,y,w,h,withValues){
    const data=[[0,open],[open,open+volume],[open+volume,close],[0,close]];
    const max=Math.max(open,open+volume,close), slot=w/4;
    if(Math.min(open,open+volume,close)<0||!max)throw Error("Expected nonnegative sales totals");
    const top=amount=>y+h-amount*h/max;
    s.art("Revenue bridge",x,0,1,({box,line})=>{
      data.forEach(([from,to],i)=>{
        const start=i*slot+slot*.12,end=(i+1)*slot-slot*.12;
        const color=dark?[tea,a,light,white][i]:[ink,plum,"B84825",ink][i];
        box(start,top(Math.max(from,to)),end-start,Math.abs(top(from)-top(to)),color);
        if(i<3)line(end,top(to),end+slot*.24,top(to),fg,1);
      });
      line(0,y+h,w,y+h,fg,1);
    });
    if(withValues) {
      const labels=[...deck.slides[3].items,deck.slides[5].items[2]];
      labels.forEach(([key,value],i)=>{
        s.label(key,x+i*slot,y+h+8,slot,ink,center);
        s.text(value,x+i*slot,top(Math.max(...data[i]))-35,slot,31,20,ink,caption);
      });
    }
  }
  if(!n){
    tag(42,39,664,a);
    line(43,78,916,78,tea,1);
    title(39,88,880,97,75,white,serifBold);
    body(44,213,366,98,23,light);
    waterfall(411,203,503,238,false);
    box(46,395,30,43,tea);box(86,373,30,65,a);box(126,354,30,84,light);
  } else {
    tag(43,29,731,dark?a:plum);
    line(43,67,918,67,fg,1);
    title(40,73,889,73,44,fg,serifBold);
    body(44,150,852,73,19,fg);
    if(n===3)waterfall(51,268,854,175,true);
    else if(n===5){
      page.items.forEach(([key,value],i)=>{
        const x=46+i*301;
        s.label(key,x,270,266,i===1?a:light);
        s.text(value,x,301,275,96,46,white,code);
        line(x,422,x+257,422,i===1?a:light,6);
      });
    } else {
      for(const [i,[key,value]] of page.items.entries()){
        const y=244+i*99;
        line(42,y,919,y,plum);
        s.label(key,43,y+35,277,plum);
        if(n===2||n===4) {
          s.text(value,264,y+14,307,68,30,ink,code);
          s.text("=",577,y+17,76,59,31,plum,caption);
          const amount=n===2?[open,close][i]:[volume,price][i];
          s.text(n===2?money(amount):delta(amount),639,y+12,270,71,34,plum,{...code,...right});
        } else {
          if(n===1) {
            const max=Math.max(old.units,now.units);
            box(282,y+32,256,35,tea);
            box(282,y+32,256*[old.units,now.units][i]/max,35,i?plum:ink);
          } else if(n===6) {
            s.art("Pack sizes",294,y+18,1,({box,line})=>{
              for(const x of [0,112]) {
                const w=i&&x?73:52;
                box(x,5,w,52,i&&x?a:tea,ink,2);
                line(x+w/2,6,x+w/2,29,ink,6);
                line(x+8,46,x+22,46,ink,3);
              }
            });
          } else {
            box(304,y+30,36,36,null,plum,2);
            s.curve([[363,y+48],[527,y+48],[512,y+33]],plum,2);
            line(527,y+48,512,y+63,plum,2);
          }
          s.text(value,386,y+7,516,82,38,ink,{...serifBold,...right});
        }
      }
      line(42,442,919,442,plum);
    }
  }
  line(42,485,919,485,fg,1);
  footer(fg);
}

// Coordinates are measured from a vertical normal. The editable rays and
// both angle arcs use the same angle, including the student's worked example.
function reflection(s) {
  const { n, slide, page, ink, paper, a, art, title, body, tag, pair, footer }=s;
  const beam="FF8D79", glass="66D9DD", dusk="333773";
  slide.background={color:ink};
  function rays(x,y,k,degrees,{normal=true,out=true,arcs=true,wrong=false}={}) {
    const t=degrees*Math.PI/180, cx=235, cy=265;
    const at=(d,angle)=>[cx+d*Math.sin(angle),cy-d*Math.cos(angle)];
    art("Mirror and light paths",x,y,k,({line,path,box,curve,dot})=>{
      box(9,cy,452,15,paper);
      box(9,cy+15,452,14,glass);
      for(let i=0;i<24;i++)line(15+19*i,cy+27,26+19*i,cy+16,ink,1);
      if(normal){
        for(let j=0;j<14;j++)line(cx,cy-8-j*18,cx,cy-18-j*18,paper,2.2);
        curve([[cx-24,cy],[cx-24,cy-24],[cx,cy-24]],paper,1.8);
      }
      function ray(angle,direction,color){
        line(cx,cy,...at(242,angle),color,5);
        const [u,v]=at(143,angle);
        const tip=at(143+direction*32,angle);
        const side=offset=>[u+offset*Math.cos(angle),v+offset*Math.sin(angle)];
        path(color,[side(-11),tip,side(11)]);
      }
      ray(-t,-1,a);
      if(out)ray(t,1,beam);
      function arc(from,to,color){
        curve(Array.from({length:31},(_,j)=>at(79,from+(to-from)*j/30)),color,3.5);
      }
      if(arcs) {
        arc(wrong?-Math.PI/2:0,-t,wrong?beam:a);
        if(out)arc(0,t,wrong?paper:beam);
      }
      dot(cx,cy,7,white,ink,2);
    });
  }
  tag(43,29,595,paper,code);
  for(let i=0;i<5;i++)s.line(817+i*22,35,827+i*22,49,i<3?glass:a,4);
  if(!n) {
    s.dot(689,262,222,dusk);
    rays(444,77,1.04,52);
    title(42,116,420,188,60,white,bold,2);
    body(45,325,359,89,22,paper);
  } else {
    title(40,62,887,75,39,white);
    if(n===4||n===5){
      body(44,134,855,70,18.5,paper);
      page.items.forEach((_,i)=>{
        const x=42+302*i;
        s.box(x,219,273,157,dusk);
        rays(x+21,222,.485,n===4?49:27,{normal:i>0,out:i===2,arcs:i>0});
        pair(i,x,388,273,white,{align:"center",caption:a,gap:24,size:21});
      });
    } else {
      body(44,165,353,139,19,paper);
      const example=Number(s.deck.slides[3].items[0][1].split("*")[0]);
      if(!(example>0&&example<90)||s.deck.slides[3].items[1][1]!==example+"* degrees") throw Error("Check both reflection angles");
      s.box(428,151,490,303,dusk);
      rays(438,152,1,n===3?example:n===7?0:n===6?33:44,{normal:n!==1,out:n!==1&&n!==7,arcs:n!==1&&n!==2&&n!==7,wrong:n===6});
      page.items.forEach(([key,value],i)=>{
        const y=317+i*66;
        s.line(45,y,395,y,glass,1);
        s.label(key,45,y+18,181,n===6?(i?paper:beam):(i?beam:a));
        s.text(value,181,y+7,214,44,19,white,{...bold,...right});
      });
    }
  }
  footer(paper);
}

// In these plates the pale corridor actually closes in B. Neither field
// touches the opposing side of the frame. A trace is shown only in A.
function passage(s) {
  const { n, slide, page, ink, paper, a, art, title, body, tag, line, footer }=s;
  const clay="CB492A", pine="264735", sage="CAD3B7";
  function plate(x,y,k,{closed=false,trace=false,single=false,only=false}={}) {
    art(closed?"Plate B - contact":"Plate A - passage",x,y,k,({box,path,curve,dot})=>{
      box(0,0,348,372,white);
      path(single?ink:clay,[[0,0],[93,0],[130,66,70,115,141,157],
        [240,216,171,255,151,288],[131,320,110,352,124,372],[0,372]]);
      if(!only)path(single?ink:pine,[[219,0],[348,0],[348,372],[225,372],
        [228,302,316,250,closed?158:219,187],[114,135,226,83,219,0]]);
      if(trace){
        curve([[152,9],[158,69,94,118,181,169],[287,232,181,284,176,362]],ink,2);
        dot(152,10,6,ink);dot(176,362,6,ink);
      }
    });
  }
  slide.background={color:paper};
  if(!n){
    plate(482,24,1.22);
    line(49,37,442,37,ink,.9);
    tag(50,51,397,a);
    title(46,107,417,212,65,ink,serifBold,2);
    body(50,332,334,93,23,ink,italic);
  } else {
    tag(43,25,666,a);
    line(43,58,917,58,ink,.8);
    if(n===2||n===3||n===6) {
      title(41,78,305,153,37,ink,serifBold);
      body(45,238,284,169,18,ink);
      for(let j=0;j<2;j++){
        const x=365+j*287;
        plate(x,97,.754,{closed:n!==6&&j===1,trace:n===3&&j===0,single:n===6&&j===1});
        const [label,value]=page.items[j];
        s.label(label,x,391,257,a);
        s.text(value,x,416,260,43,25,ink,italic);
      }
    } else if(n===4||n===5){
      plate(41,83,1.02,{trace:n===4});
      title(423,75,486,108,38,ink,serifBold);
      body(426,188,448,104,18.5,ink);
      page.items.forEach(([key,value],i)=>{
        const y=307+i*51;
        line(426,y,906,y,pine,.6);
        s.label(key,427,y+12,161,a);
        s.text(value,598,y+2,300,44,21,pine,italic);
      });
    } else {
      title(42,69,872,70,45,ink,serifBold);
      plate(45,150,.85,{only:n===1});
      body(400,154,459,139,21,ink);
      page.items.forEach(([key,value],i)=>{
        const x=400+259*i;
        s.box(x,326,244,111,i?white:sage);
        s.label(key,x+13,344,222,ink);
        s.text(value,x+12,373,223,43,22,ink,italic);
      });
    }
  }
  line(42,484,917,484,ink,.8);
  footer(ink,"Illustrative studio studies");
}

// Both knees are shown as the seated speaker sees them, feet pointing away.
// The conflicting sources never resolve into a highlighted patient side.
function knee(s) {
  const { n, slide, page, ink, paper, a, art, title, body, tag, pair, line, box, footer }=s;
  const aqua="88D4CC", tan="E8AA7C", sky="B7DCE9", rust="953A21";
  function seated(x,y,k){
    art("Seated view",x,y,k,({box,path,oval,line,curve,dot})=>{
      oval(196,191,185,180,sky);
      for(let i=0;i<2;i++) {
        const u=113+i*166, dir=i?1:-1;
        const p=(...coords)=>coords.map((v,j)=>j%2?v:u+dir*v);
        path(white,[p(-32,154),p(-25,56,-10,26,30,23),p(76,24,70,80,47,130),p(28,176)],ink,4);
        path(aqua,[p(-11,68),p(-3,16,75,14,57,70)],ink,3);
        for(let j=0;j<3;j++)line(...p(-8,85+13*j),...p(40,93+13*j),ink,3);
        path(tan,[p(-36,217),p(-32,123),p(38,124),p(48,217)],ink,4);
        path(a,[p(-68,344),p(-61,211),p(-61,131,59,135,65,207),p(72,344)],ink,4);
        curve([p(-47,225),p(-43,151,45,152,50,225)],white,3);
        curve([p(-40,264),p(-7,250,25,259,50,273)],aqua,3);
        dot(u,208,15,paper);dot(u,208,6,ink);
      }
      box(25,344,342,7,ink);
    });
  }
  function note(x,y,i,shade) {
    const [key,value]=page.items[i];
    art("Attributed note",x,y,1,({box,path,line})=>{
      path(white,[[0,0],[306,0],[346,40],[346,160],[0,160]],ink,1.6);
      path(shade,[[306,0],[346,40],[306,40]],ink,1.6);
      box(15,15,7,132,shade);line(39,63,300,63,a,1);
    });
    s.label(key,x+39,y+23,270,a);
    s.text(value,x+37,y+75,292,62,31,ink,bold);
  }
  slide.background={color:paper};
  if(!n) {
    box(0,0,960,480,white);
    seated(477,43,1.1);
    tag(49,94,391,rust);
    title(45,136,423,149,55,ink,bold,2);
    body(49,308,386,87,22,a);
    line(50,427,429,427,a,2);
  } else {
    tag(43,28,572,a);
    s.label("Fictional case",656,28,256,rust,right);
    title(40,63,883,64,39,ink);
    if(n===2){
      body(45,141,851,75,19,ink);
      seated(354,203,.67);
      page.items.forEach((_,i)=>{
        const x=i?678:46;
        pair(i,x,295,231,ink,{align:"center",size:23,caption:a});
        const end=354+.67*(113+i*166), y=203+.67*208;
        line(i?679:276,y,end,y,paper,4.5);
        line(i?679:276,y,end,y,ink,1.5);
        s.dot(end,y,4,ink);
      });
    } else if(n===5){
      body(45,139,837,80,19,ink);
      page.items.forEach((_,i)=>{
        const x=45+i*295;
        box(x,254,279,153,i===2?ink:white);
        line(x+22,273,x+68,273,i===2?aqua:sky,7);
        pair(i,x+22,293,237,i===2?white:ink,{size:30,caption:i===2?aqua:a});
      });
    } else if(n===4||n===7){
      seated(51,146,.839);
      body(439,139,456,139,19,ink);
      page.items.forEach((_,i)=>{
        const y=296+82*i;
        box(435,y,474,72,i?aqua:white);
        pair(i,455,y+7,432,ink,{size:22,gap:19});
      });
    } else {
      body(44,136,843,79,19,ink);
      if(n===6) {
        box(59,231,323,161,sky,ink,1);
        box(68,241,323,161,aqua,ink,1);
      }
      note(78,251,0,aqua); note(532,251,1,sky);
      line(476,263,476,402,a,1);s.dot(476,332,6,a);
    }
  }
  footer(ink,n===0?"Classroom role play":"No diagnosis or treatment");
}

// A synthetic review fixture. The same two editable objects occupy fixed
// slots until one condition is changed: order, overlap or a missing object.
function spatial(s) {
  const { n, slide, page, ink, a, paper, art, box, line, title, body, tag, pair, footer }=s;
  const yellow="FFD531", red="EC4535", green="438D56", violet="A894E0";
  function pear(x,y,k){
    art("Yellow pear",x,y,k,({path,curve,oval,dot})=>{
      curve([[72,53],[75,25,94,8]],ink,7);
      path(green,[[79,36],[59,5,34,9,21,9],[35,39,56,47,79,36]],ink,3);
      path(yellow,[[72,42],[113,37,102,82,132,112],[174,160,136,212,75,204],
        [15,217,-12,157,18,117],[50,82,34,48,72,42]],ink,4);
      oval(49,130,9,21,white,null,0,25);
      dot(112,163,3,ink);dot(100,178,2,ink);dot(99,152,2.6,ink);
    });
  }
  function cup(x,y,k){
    art("Red cup",x,y,k,({path,curve,oval,line})=>{
      curve([[117,94],[211,65,187,176,115,171]],ink,27);
      curve([[117,94],[211,65,187,176,115,171]],red,18);
      path(red,[[7,70],[140,70],[131,185],[125,215,24,214,17,185]],ink,4);
      oval(73,70,66,17,white,ink,4);
      oval(73,73,49,9,ink);
      line(32,104,37,167,white,6);
    });
  }
  function sample(x,y,k,variant) {
    box(x,y,365*k,246*k,white);
    const py=y+16*k;
    line(x+15*k,py+207*k,x+349*k,py+207*k,ink,1.4);
    if(variant==="overlap") {
      cup(x+125*k,py,k);pear(x+65*k,py,k);
    } else if(variant==="solo") {
      pear(x+104*k,py,k);
    } else {
      pear(x+(variant==="right"?200:11)*k,py,k);
      cup(x+(variant==="right"?9:171)*k,py+8*k,k*.96);
    }
  }
  slide.background={color:ink};
  if(!n) {
    tag(44,43,686,a,code);
    title(40,103,365,220,53,white,bold,3);
    body(45,336,344,83,21,paper);
    box(414,73,501,346,a);
    sample(428,87,1.295,"left");
    for(let i=0;i<16;i++) line(415+i*33,438,415+i*33,i%5?445:456,violet,2);
  } else {
    tag(43,28,670,a,code);
    s.label("Hand-drawn examples",634,28,280,paper,{...code,...right});
    title(40,59,891,72,38,white);
    if(n===2||n===4){
      body(44,126,837,69,18,paper);
      for(let i=0;i<2;i++) {
        const x=79+i*453;
        sample(x,202,.94,i?(n===2?"right":"overlap"):"left");
        if(n===4&&!i)for(let j=0;j<10;j++)line(x+158,210+22*j,x+158,222+22*j,ink,1.8);
        s.label(page.items[i][0],x,446,143,a,code);
        s.text(page.items[i][1],x+133,438,210,38,21,white,{...bold,...right});
      }
    } else if(n===3||n===5) {
      body(44,127,840,72,18.5,paper);
      page.items.forEach(([key,value],i)=>{
        const x=43+i*298;
        if(n===3){
          sample(x,218,.76,["left","right","overlap"][i]);
          s.label(key,x,420,149,paper,code);
          s.text(value,x+133,405,143,51,34,a,{...code,...right});
        } else {
          box(x,235,276,154,[a,paper,violet][i]);
          line(x+19,272,x+251,272,ink,2);
          pair(i,x+18,289,242,ink,{size:24});
          for(let j=0;j<3;j++)s.dot(x+22+j*16,255,4,ink);
        }
      });
    } else {
      body(44,155,381,133,19,paper);
      if(n===7){
        box(473,161,431,275,white);
        art("Ball and book",484,170,1,({box,dot,path,line})=>{
          dot(91,144,73,violet,ink,4);
          dot(67,115,14,white);line(22,220,388,220,ink,3);
          path(a,[[211,64],[368,64],[380,90],[380,212],[211,212]],ink,5);
          box(220,68,143,18,white,ink,3);box(211,88,169,129,green,ink,4);
          box(241,113,105,36,paper,ink,3);
        });
      } else sample(473,151,1.19,n===1?"right":"solo");
      page.items.forEach(([key,value],i)=>{
        const y=306+i*72;
        line(45,y,416,y,violet,1);
        s.label(key,46,y+19,139,a,code);
        s.text(value,170,y+8,246,44,20,white,{...bold,...right});
      });
    }
  }
  footer(paper,"Illustration only");
}

// Jacket, sleeve and pressing are independently selectable. Change the sea
// cut while retaining a shared sun, horizon and small imprint on each cover.
function sleeve(s) {
  const { n, slide, page, ink, paper, a, art, box, line, title, body, tag, pair, footer }=s;
  const ultramarine="203BC0", lilac="C9B5F8", fog="FFD5B4";
  function jacket(x,y,k,version=0,band=12,step=3) {
    art("Record jacket",x,y,k,({box,path,dot,line})=>{
      const sky=[fog,lilac,a][version], sea=[ultramarine,ink,ultramarine][version];
      box(0,0,300,300,sky);
      dot(150,134,90,version===2?paper:a);
      function coast(d,c) {
        if(version===0)path(c,[[0,162+d],[105,164+d,198,101+d,300,136+d],[300,300],[0,300]]);
        if(version===1)path(c,[[0,95+d],[107,136+d],[169,212+d],[216,164+d],[300,132+d],[300,300],[0,300]]);
        if(version===2)path(c,[[0,205+d],[92,219+d,166,74+d,300,88+d],[300,300],[0,300]]);
      }
      if(step>=2)coast(0,sea);
      if(step===3){
        coast(36,white);coast(36+band,sea);
        for(let j=0;j<5;j++) line(20+j*6,261,20+j*6,280,white,j%2?1:3);
        dot(270,271,8,white);dot(270,271,3,sea);
        if(version===1)box(0,0,300,300,null,lilac,1.5);
      }
    });
  }
  function record(x,y,k){
    art("Vinyl pressing",x,y,k,({dot,path})=>{
      dot(150,150,149,ink);
      for(let j=0;j<21;j++)dot(150,150,59+4*j,null,j%6?"424250":"737380",.8);
      dot(150,150,51,lilac);dot(149,143,29,a);
      path(ultramarine,[[103,168],[172,156,152,167,199,140],[210,201,122,226,103,168]]);
      dot(150,150,5,white,ink,1);
    });
  }
  const dark=n===2||n===4||n===7;
  slide.background={color:dark?ink:paper};
  const fg=dark?white:ink;
  if(!n){
    record(476,60,1.394);
    jacket(307,57,1.4,2);
    tag(33,50,258,ink);
    title(31,104,256,172,60,ink,serifBold,2);
    body(35,298,233,113,20,ink,italic);
    for(let j=0;j<7;j++)s.dot(44+j*23,456,6,[ultramarine,a,ink][j%3]);
  } else {
    tag(42,29,632,dark?lilac:ultramarine);
    title(40,56,886,72,44,fg,serifBold);
    if(n===2||n===4||n===5){
      body(43,123,869,72,18.5,fg);
      page.items.forEach((_,i)=>{
        const x=73+303*i;
        if(n===2) jacket(x,196,.688,i);
        else if(n===4) jacket(x,196,.688,0,12,i+1);
        else if(!i) jacket(x,196,.688,1);
        else if(i===1)record(x,196,.688);
        else {
          box(x,236,207,129,ultramarine);
          s.dot(x+54,298,36,a);
          s.path(paper,[[x,323],[x+80,330,x+124,253,x+207,273],[x+207,291],[x+112,274,x+94,342,x,343]]);
        }
        pair(i,x-24,414,255,fg,{align:"center",size:20,gap:19});
      });
    } else if(n===3||n===6) {
      body(43,128,852,62,18.5,ink);
      [0,1].forEach(i=>{
        const x=48+i*453;
        const scale=n===3 && i ? .198 : .762;
        jacket(x+(228-scale*300)/2,207+(228-scale*300)/2,scale,0,n===3?7:i?23:4);
        pair(i,x+244,286,169,ink,{size:20,caption:ultramarine});
      });
      line(479,208,479,441,ink);
    } else {
      body(44,158,369,132,20,fg);
      page.items.forEach((_,i)=>{
        line(45,310+i*78,398,310+i*78,dark?lilac:ultramarine,1);
        pair(i,46,321+i*78,312,fg,{size:21,gap:19});
      });
      record(599,151,1.021);
      jacket(455,148,1.042,n===1?0:1);
    }
  }
  line(40,486,919,486,fg);
  footer(fg);
}

// The balloon is a frame marker. The two matching scenes deliberately use
// identical paths. A missing stop omits the marker altogether.
function resume(s) {
  const { n, slide, page, ink, a, paper, art, box, line, title, body, tag, pair, footer }=s;
  const sky="81C9F4", orange="FF7039", sun="FFDA6C";
  function player(x,y,k,scene,phone=false) {
    const open=scene==="launch", empty=scene==="unknown";
    art(phone?"Phone player":"Television player",x,y,k,({box,dot,line,oval,path})=>{
      if(!phone){box(167,228,78,21,ink);box(123,249,166,8,ink);}
      box(0,0,410,233,ink);box(15,13,380,184,sky);
      dot(326,57,31,sun);
      for(const [u,v] of [[44,69],[204,42]]){
        oval(u+28,v,42,8,white);dot(u+18,v-6,13,white);dot(u+43,v-9,17,white);
      }
      path(a,[[15,151],[72,123],[145,165],[253,98],[304,138],[395,88],[395,197],[15,197]]);
      path(ink,[[15,153],[152,122,206,210,395,149],[395,197],[15,197]]);
      if(!empty) {
        const u=open?82:159,v=open?79:23;
        path(orange,[[u-36,v+34],[u-36,v-9,u+36,v-9,u+36,v+34],
          [u+36,v+52,u+13,v+73,u+9,v+77],[u-9,v+77],[u-13,v+73,u-36,v+52,u-36,v+34]],ink,2);
        path(sun,[[u,v+2],[u-23,v+24,u-11,v+59,u,v+76],[u+11,v+59,u+23,v+24,u,v+2]]);
        line(u-9,v+77,u-7,v+87,ink,2);line(u+9,v+77,u+7,v+87,ink,2);
        box(u-9,v+86,18,11,sun,ink,2);
      }
      path(white,[[20,206],[20,222],[34,214]]);
      line(49,214,385,214,white,3);
      if(!empty) {
        const stop=open?55:245;
        line(49,214,stop,214,orange,5);dot(stop,214,7,orange);
      }
    });
  }
  const dark=[0,3,7].includes(n);
  const fg=dark?white:ink;
  slide.background={color:dark?a:paper};
  if(!n) {
    tag(41,24,878,sun,center);
    title(29,49,901,74,57,white,centered);
    body(55,125,850,50,21,white,center);
    player(364,195,1.043,"saved");
    player(158,298,.61,"saved",true);
  } else {
    tag(43,30,660,dark?sun:a);
    title(40,60,890,70,41,fg);
    body(44,130,852,67,18.5,fg);
    if(n===3) {
      const [total,matched,missed]=page.items.map(([,v])=>Number(v.split("*")[0]));
      if(matched+missed!==total)throw Error("Reconcile playback trials");
      const w=846/total;
      for(let i=0;i<total;i++)box(57+i*w,249,w*.8,72,i<matched?white:sun);
      page.items.forEach((_,i)=>pair(i,55+i*292,358,267,white,{caption:i===2?sun:paper,size:39}));
    } else if(n===4||n===5) {
      page.items.forEach((_,i)=>{
        const x=51+i*299;
        if(n===4&&i===1) {
          s.dot(x+130,304,75,ink);
          s.dot(x+130,276,24,sky);
          s.path(sky,[[x+84,342],[x+89,289,x+171,289,x+176,342]]);
        } else {
          player(x,220,.633,"saved",!i);
          if(n===5&&i===2)for(let j=0;j<3;j++)s.dot(x+156+31*j,320,10,j===1?sun:white,ink,2);
        }
        pair(i,x-10,392,280,ink,{caption:a,size:22,align:"center",gap:22});
      });
    } else {
      const states=n===6?["unknown","saved"]:n===7?["saved","saved"]:["saved","launch"];
      states.forEach((state,i)=>{
        const x=79+i*449;
        player(x,208,.83,state,(n===1||n===7)&&i===0);
        if(n===7&&i===1) {
          s.dot(x+168,296,41,ink);
          for(const offset of [152,174])box(x+offset,276,10,40,white);
        }
        s.label(page.items[i][0],x,436,150,dark?sun:a);
        s.text(page.items[i][1],x+131,428,212,38,19,fg,{...bold,...right});
      });
    }
  }
  line(41,485,919,485,dark?sky:a);
  footer(fg);
}
