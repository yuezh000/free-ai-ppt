import { mkdir, readFile, writeFile } from "node:fs/promises";
import JSZip from "jszip";
import PptxGenJS from "pptxgenjs";

const destination = new URL("../public/templates/files/", import.meta.url);
export const sans = "Liberation Sans", serif = "Liberation Serif", mono = "Liberation Mono";
export const white = "FFFFFF", bold = { bold:true }, center = { align:"center" }, right = { align:"right" };
export const serifBold = { fontFace:serif, bold:true }, italic = { fontFace:serif, italic:true };
export const code = { fontFace:mono, bold:true };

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

export async function generateTemplateBatch(seedFile, designs) {
  const batch = JSON.parse(await readFile(seedFile, "utf8"));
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
}
