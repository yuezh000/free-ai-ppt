import fs from 'node:fs/promises';
import PptxGenJS from 'pptxgenjs';
const decks = JSON.parse(await fs.readFile(new URL('../lib/template-seeds-2026-12-02.json', import.meta.url), 'utf8'));
const out = new URL('../public/templates/files/', import.meta.url);
await fs.mkdir(out, { recursive: true });
function box(slide,x,y,w,h,color,line) {
  slide.addShape('rect',{x,y,w,h,fill:{color},line:line?{color:line,width:1}:{transparency:100}});
}
function txt(slide,value,x,y,w,h,size,color,bold=false,extra={}) {
  slide.addText(value,{x,y,w,h,fontFace:'Liberation Sans',fontSize:size,color,bold,margin:0,breakLine:false,valign:'mid',...extra});
}
function line(slide,x,y,w,color) { slide.addShape('line',{x,y,w,h:0,line:{color,width:1}}); }
function head(slide,s,d,light=false) {
  const ink=light?'FFFFFF':d.dark;
  txt(slide,s.eyebrow,0.65,0.48,11.9,0.3,12,light?d.soft:d.accent,true,{charSpacing:1.5});
  txt(slide,s.title,0.65,1.04,11.85,1.1,36,ink,true);
  txt(slide,s.body,0.65,2.27,11.7,0.66,18,ink);
}
function points(slide,s,d,x,y,w,{light=false,stack=false}={}) {
  s.points.forEach(([title,body],i)=>{
    const px=x+(stack?0:i*(w+0.45)),py=y+(stack?i*1.45:0);
    line(slide,px,py,w,light?d.soft:d.accent);
    txt(slide,title,px,py+0.18,w,0.47,21,light?d.soft:d.accent,true);
    txt(slide,body,px,py+0.8,w,stack?0.5:1.12,17,light?'FFFFFF':d.dark,false,{valign:'top'});
  });
}
function footer(slide,i,d,light=false) {
  const ink=light?d.soft:d.dark;
  line(slide,0.65,6.91,12.0,ink);
  txt(slide,'FreeAIPPT · Original editable template',0.65,7.05,5,0.2,9,ink);
  txt(slide,'* Illustrative values · Fictional example',6,7.05,5.1,0.2,9,ink,false,{align:'right'});
  txt(slide,`${String(i+1).padStart(2,'0')} / 08`,11.6,7.05,1.0,0.2,10,ink,true,{align:'right'});
}
function chair(slide,x,y,d,scale=1) {
  box(slide,x,y,3.7*scale,0.26*scale,d.accent);
  box(slide,x+0.3*scale,y+0.36*scale,3.1*scale,1.05*scale,d.soft);
  box(slide,x,y+1.5*scale,3.7*scale,0.38*scale,d.accent);
  box(slide,x+0.25*scale,y+1.88*scale,0.3*scale,1.0*scale,d.soft);
  box(slide,x+3.15*scale,y+1.88*scale,0.3*scale,1.0*scale,d.soft);
}
function furniture(slide,s,d,i) {
  const light=[0,7].includes(i);
  slide.background={color:light?d.dark:'FAF6EF'};
  if(i===0){
    txt(slide,'FURNITURE RENTAL / INVESTOR BRIEF',0.75,0.65,7,0.35,12,d.soft,true);
    txt(slide,s.title,0.75,1.48,7.2,2.1,43,'FFFFFF',true);
    txt(slide,s.body,0.75,3.88,6.5,0.95,21,d.soft);
    chair(slide,8.38,1.65,d,1.02);
    txt(slide,'ISSUE → USE → RETURN',8.2,5.13,4.3,0.5,16,d.soft,true);
    box(slide,0.75,5.55,6.6,0.63,d.accent);
    txt(slide,'A service model built around the second rental',0.95,5.65,6.2,0.4,16,'FFFFFF');
  } else if(i===2){
    head(slide,s,d);chair(slide,0.8,3.45,d,0.9);
    points(slide,s,d,5.4,3.45,6.9,{stack:true});
  } else if(i===3 || i===4){
    head(slide,s,d);
    box(slide,0.65,3.24,4.25,3.25,d.dark);
    txt(slide,s.stat,0.9,3.62,3.75,0.85,i===4?39:43,'FFFFFF',true);
    txt(slide,s.statLabel,0.9,4.72,3.75,1.04,16,d.soft);
    points(slide,s,d,5.42,3.34,7.18,{stack:true});
  } else if(i===5){
    head(slide,s,d);
    ['PREPARE','OPERATE','REVIEW'].forEach((v,j)=>{
      box(slide,0.7+j*4.15,3.3,3.7,0.7,j===2?d.dark:d.accent);
      txt(slide,v,0.9+j*4.15,3.45,3.3,0.3,15,'FFFFFF',true);
    });
    points(slide,s,d,0.75,4.45,5.7);
  } else {
    head(slide,s,d,light);
    points(slide,s,d,0.75,3.65,5.7,{light});
    box(slide,0.75,6.35,1.8,0.18,d.accent);
    box(slide,2.68,6.35,4.0,0.18,light?d.soft:d.dark);
  }
  footer(slide,i,d,light);
}
function sampleMarker(slide,x,y,label,d) {
  box(slide,x,y,0.38,0.38,d.accent);
  txt(slide,label,x+0.57,y-0.04,4.5,0.46,15,d.dark,true);
}
function water(slide,s,d,i){
  const light=i===7;
  slide.background={color:light?d.dark:'F8FCFC'};
  if(i===0){
    box(slide,0,0,0.27,7.5,d.accent);
    txt(slide,'PAIRED OBSERVATIONS / THESIS DEFENSE',0.8,0.65,11.5,0.4,12,d.accent,true,{charSpacing:1.3});
    txt(slide,s.title,0.8,1.45,8.5,1.7,45,d.dark,true);
    txt(slide,s.body,0.8,3.35,8.1,0.9,21,d.dark);
    ['UPSTREAM','DOWNSTREAM'].forEach((v,j)=>{
      sampleMarker(slide,0.85,4.9+j*0.84,v,d);
      [1.2,1.9,0.85,1.5].forEach((w,k)=>box(slide,6.8+k*1.35,4.86+j*0.84,1.0,0.48+(w-1)*0.16,j?d.accent:d.soft));
    });
    txt(slide,'Matched windows. Explicit limits.',0.85,6.25,11.5,0.35,15,d.accent,true);
  } else if(i===3){
    head(slide,s,d);
    ['WINDOW A*','WINDOW B*'].forEach((v,j)=>{
      const x=0.75+j*4.1;
      sampleMarker(slide,x,3.32,v,d);
      const values=j?[15,19]:[12,18];
      values.forEach((n,k)=>{
        txt(slide,k?'Downstream':'Upstream',x,4.02+k*0.8,1.7,0.35,14,d.dark);
        box(slide,x+1.8,4.02+k*0.8,n*0.065,0.33,k?d.accent:'8CAEB9');
        txt(slide,`${n}*`,x+3.15,4.02+k*0.8,0.7,0.35,15,d.dark,true);
      });
    });
    box(slide,9.2,3.28,3.35,2.9,d.soft);
    txt(slide,s.stat,9.48,3.62,2.8,0.7,31,d.dark,true);
    txt(slide,s.statLabel,9.48,4.58,2.8,1.0,15,d.dark);
    txt(slide,'NTU · fictional teaching values; no real-world inference',0.75,6.27,11.5,0.35,14,d.accent);
  } else if(i===2 || i===5){
    head(slide,s,d);
    const labels=i===2?['WINDOW','SITE','CHECK']:['PLAN','RECONCILE','REPORT'];
    labels.forEach((v,j)=>{
      const x=0.75+j*4.15;
      box(slide,x,3.3,3.7,0.65,d.soft);
      txt(slide,v,x+0.2,3.44,3.3,0.3,15,d.accent,true);
      line(slide,x,4.09,3.7,d.accent);
    });
    points(slide,s,d,0.75,4.5,5.7);
  } else {
    head(slide,s,d,light);
    const y=3.5;
    s.points.forEach(([title,body],j)=>{
      box(slide,0.75,y+j*1.42,0.16,1.1,light?d.soft:d.accent);
      txt(slide,title,1.15,y+j*1.42,3.25,0.8,22,light?d.soft:d.accent,true);
      txt(slide,body,4.85,y+j*1.42,7.4,1.0,20,light?'FFFFFF':d.dark);
    });
  }
  footer(slide,i,d,light);
}
for(const d of decks){
  const pptx=new PptxGenJS();pptx.layout='LAYOUT_WIDE';pptx.author='FreeAIPPT';pptx.subject=d.description;pptx.title=d.name;pptx.company='FreeAIPPT';pptx.lang='en-US';
  pptx.theme={headFontFace:'Liberation Sans',bodyFontFace:'Liberation Sans',lang:'en-US'};
  const slides=[{eyebrow:d.cover[0],title:d.cover[1],body:d.cover[2],points:d.coverPoints},...d.story];
  slides.forEach((s,i)=>{const slide=pptx.addSlide();(d.categorySlug==='pitch-deck'?furniture:water)(slide,s,d,i);});
  await pptx.writeFile({fileName:new URL(`${d.slug}.pptx`,out).pathname});
  console.log(`Generated ${d.slug}: ${slides.length} editable slides`);
}
