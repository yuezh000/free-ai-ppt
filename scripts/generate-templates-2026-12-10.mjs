import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-10.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const W = 13.333;
const H = 7.5;
const ink = "253139";
const paper = "F3F7F4";
const mist = "DAEAE9";
const blue = "547D83";
const lime = "C4E64A";
const white = "FFFFFF";

function box(slide, x, y, w, h, fill, line = fill, radius = false) {
  slide.addShape(radius ? "roundRect" : "rect", { x, y, w, h,
    rectRadius: radius ? 0.1 : undefined, fill: { color: fill }, line: { color: line, width: 0.8 } });
}
function circle(slide, x, y, d, fill, line = fill, width = 1) {
  slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color: fill }, line: { color: line, width } });
}
function line(slide, x1, y1, x2, y2, color = blue, width = 1.3) {
  slide.addShape("line", { x: x1, y: y1, w: x2 - x1, h: y2 - y1, line: { color, width } });
}
function text(slide, value, x, y, w, h, size, color = ink, extra = {}) {
  slide.addText(value, { x, y, w, h, fontFace: "Liberation Sans", fontSize: size,
    color, margin: 0, valign: "mid", breakLine: false, ...extra });
}
function tiny(slide, value, x, y, w, color = blue) {
  text(slide, value.toUpperCase(), x, y, w, 0.27, 10, color, { bold: true, charSpacing: 1.1 });
}
function footer(slide, deck, page) {
  line(slide, 0.7, 6.87, 12.63, 6.87, page === 0 || page === 7 ? "66808A" : "A7C3C3", 0.8);
  text(slide, deck.shortName, 0.71, 6.98, 5.1, 0.25, 9, page === 0 || page === 7 ? mist : blue);
  text(slide, "* Illustrative sample figures only", 7.1, 6.98, 4.3, 0.25, 9, page === 0 || page === 7 ? mist : blue, { align: "right" });
  text(slide, `${String(page + 1).padStart(2, "0")} / 08`, 11.57, 6.98, 1.03, 0.25, 9,
    page === 0 || page === 7 ? mist : blue, { align: "right" });
}
function header(slide, item) {
  slide.background = { color: paper };
  box(slide, 0, 0, W, 0.12, lime);
  tiny(slide, item.eyebrow, 0.73, 0.5, 9, blue);
  text(slide, item.title, 0.72, 0.96, 11.6, 1.03, 31, ink,
    { fontFace: "Liberation Serif", bold: true, valign: "top" });
  text(slide, item.body, 0.74, 2.08, 11.4, 0.73, 17, blue, { valign: "top" });
}
function cover(slide, deck, item, page) {
  slide.background = { color: ink };
  box(slide, 0, 0, 0.17, H, lime);
  circle(slide, 8.95, 0.5, 3.0, ink, "678C8E", 1.5);
  circle(slide, 9.6, 1.15, 1.7, ink, lime, 3);
  circle(slide, 10.2, 1.75, 0.5, lime);
  line(slide, 8.0, 4.85, 11.9, 3.65, "678C8E", 2);
  line(slide, 8.45, 5.46, 12.13, 4.22, lime, 1.4);
  circle(slide, 7.91, 4.73, 0.22, lime);
  circle(slide, 11.82, 3.54, 0.22, lime);
  tiny(slide, item.eyebrow, 0.77, 0.65, 7.0, lime);
  text(slide, item.title, 0.75, 1.34, 7.14, 2.0, 39, white,
    { fontFace: "Liberation Serif", bold: true, valign: "top" });
  text(slide, item.body, 0.8, 3.67, 6.5, 1.0, 18, mist, { valign: "top" });
  box(slide, 0.8, 5.19, 6.54, 0.95, "354951", "66808A", true);
  tiny(slide, item.label, 1.08, 5.35, 5.8, lime);
  text(slide, item.detail, 1.08, 5.69, 5.95, 0.28, 13, white);
  footer(slide, deck, page);
}
function claimCards(slide, item, page) {
  const labels = page === 2 ? ["NAME IT", "CONNECT IT", "SUPPORT IT"] : ["OBSERVED", "PROPOSED", "OPEN"];
  labels.forEach((label, index) => {
    const x = 0.76 + index * 4.0;
    box(slide, x, 3.23, 3.62, 2.55, index === 1 ? ink : white, index === 1 ? ink : "B9D0D0", true);
    circle(slide, x + 0.28, 3.52, 0.53, lime);
    text(slide, String(index + 1).padStart(2, "0"), x + 0.37, 3.62, 0.32, 0.2, 9, ink, { bold: true });
    tiny(slide, label, x + 0.28, 4.31, 3.0, index === 1 ? lime : blue);
    text(slide, index === 0 ? "Start with a record" : index === 1 ? "Name the relationship" : "Mark what is missing",
      x + 0.28, 4.76, 3.05, 0.61, 17, index === 1 ? white : ink, { bold: true, valign: "top" });
  });
  tiny(slide, `${item.label}: ${item.detail}`, 0.79, 6.09, 11.7, blue);
}
function evidence(slide, item) {
  box(slide, 0.77, 3.15, 7.25, 3.07, white, "B9D0D0", true);
  tiny(slide, "CLASSROOM EVIDENCE BOARD", 1.08, 3.47, 6.4);
  ["SOURCE NOTE", "POSSIBLE LINK", "CHECK NEXT"].forEach((label, index) => {
    const y = 3.94 + index * 0.68;
    box(slide, 1.08, y, 6.56, 0.52, index === 1 ? mist : paper, index === 1 ? mist : paper, true);
    tiny(slide, label, 1.33, y + 0.13, 3.8, ink);
    line(slide, 5.76, y + 0.27, 7.27, y + 0.27, "9BB9B8", 1);
  });
  box(slide, 8.38, 3.15, 4.18, 3.07, ink, ink, true);
  tiny(slide, item.label, 8.72, 3.54, 3.43, lime);
  text(slide, item.detail, 8.72, 4.19, 3.43, 1.24, 18, white,
    { bold: true, valign: "top" });
  text(slide, "Replace with verified class notes", 8.72, 5.76, 3.43, 0.21, 9, mist);
}
function method(slide, item, page) {
  const labels = page === 4 ? ["NAME", "CONNECT", "CITE", "QUESTION"] : ["OBSERVE", "MODEL", "PREDICT", "REVIEW"];
  line(slide, 1.4, 4.14, 11.82, 4.14, "92B7B5", 2);
  labels.forEach((label, index) => {
    const x = 0.8 + index * 3.06;
    box(slide, x, 3.34, 2.68, 1.67, index % 2 ? mist : white, index % 2 ? mist : "B9D0D0", true);
    circle(slide, x + 0.2, 3.58, 0.51, lime);
    text(slide, String(index + 1).padStart(2, "0"), x + 0.29, 3.68, 0.34, 0.2, 9, ink, { bold: true });
    tiny(slide, label, x + 0.22, 4.37, 2.2, ink);
  });
  box(slide, 0.81, 5.4, 11.73, 0.76, ink, ink, true);
  tiny(slide, item.label, 1.08, 5.62, 3.2, lime);
  text(slide, item.detail, 4.1, 5.56, 7.9, 0.38, 14, white);
}
function split(slide, item, page) {
  box(slide, 0.77, 3.18, page === 6 ? 4.28 : 5.1, 3.07, ink, ink, true);
  tiny(slide, item.label, 1.07, 3.55, 3.62, lime);
  text(slide, item.detail, 1.07, 4.18, page === 6 ? 3.58 : 4.32, 1.27, 19, white,
    { bold: true, valign: "top" });
  const x = page === 6 ? 5.43 : 6.27;
  const w = page === 6 ? 7.1 : 6.25;
  ["EVIDENCE", "UNCERTAINTY", "NEXT CHECK"].forEach((label, index) => {
    const y = 3.18 + index * 1.03;
    box(slide, x, y, w, 0.83, white, "B9D0D0", true);
    circle(slide, x + 0.25, y + 0.25, 0.29, index === 2 ? lime : mist);
    tiny(slide, label, x + 0.79, y + 0.28, w - 1.14, ink);
  });
}

await fs.mkdir(output, { recursive: true });
for (const deck of decks) {
  if (deck.slides.length !== 8) throw new Error(`${deck.slug}: expected eight slides`);
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = "Original editable lesson template; all sample figures are illustrative.";
  pptx.theme = { headFontFace: "Liberation Serif", bodyFontFace: "Liberation Sans", lang: "en-US" };
  deck.slides.forEach((item, page) => {
    const slide = pptx.addSlide();
    if (page === 0 || page === 7) cover(slide, deck, item, page);
    else {
      header(slide, item);
      if (page === 2 || page === 1) claimCards(slide, item, page);
      else if (page === 3) evidence(slide, item);
      else if (page === 4 || page === 5) method(slide, item, page);
      else split(slide, item, page);
      footer(slide, deck, page);
    }
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(`${deck.slug}.pptx`, output)) });
}
