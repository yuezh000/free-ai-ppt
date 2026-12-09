import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-09.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const W = 13.333;
const H = 7.5;
const paper = "F5F0E5";
const white = "FFFCF7";
const muted = "566C66";
const pale = "E5DCCB";

function rect(slide, x, y, w, h, color, border = color) {
  slide.addShape("rect", { x, y, w, h, fill: { color }, line: { color: border, width: 0.8 } });
}
function rule(slide, x1, y1, x2, y2, color, width = 1) {
  slide.addShape("line", { x: x1, y: y1, w: x2 - x1, h: y2 - y1, line: { color, width } });
}
function txt(slide, value, x, y, w, h, size, color, extra = {}) {
  slide.addText(value, { x, y, w, h, fontFace: "Liberation Sans", fontSize: size,
    color, margin: 0, breakLine: false, valign: "mid", ...extra });
}
function label(slide, value, x, y, w, color) {
  txt(slide, value.toUpperCase(), x, y, w, 0.25, 11, color, { bold: true, charSpacing: 1.5 });
}
function footer(slide, deck, page, dark = false) {
  const color = dark ? "C8D9CE" : muted;
  rule(slide, 0.73, 6.86, 12.56, 6.86, dark ? "657E72" : "C9C5B9");
  txt(slide, deck.shortName, 0.76, 7.0, 6.2, 0.22, 10, color);
  txt(slide, "* Illustrative figures only", 8.04, 7.0, 3.05, 0.22, 10, color, { align: "right" });
  txt(slide, `${String(page + 1).padStart(2, "0")} / 08`, 11.64, 7.0, 0.9, 0.22, 10, color, { align: "right" });
}
function cover(slide, deck, item, page) {
  const { dark, accent } = deck;
  slide.background = { color: page === 0 ? paper : dark };
  const ink = page === 0 ? dark : white;
  const sub = page === 0 ? muted : "D2DFD3";
  rect(slide, 0, 0, 0.18, H, accent);
  label(slide, item.eyebrow, 0.77, 0.66, 7.2, accent);
  txt(slide, item.title, 0.76, 1.3, 7.13, 1.85, 42, ink, {
    fontFace: "Liberation Serif", bold: true, valign: "top", breakLine: false,
  });
  txt(slide, item.body, 0.8, 3.55, 6.65, 1.09, 19, sub, { valign: "top" });
  rule(slide, 8.66, 1.08, 8.66, 5.86, accent, 3);
  ["SOURCE", "SUGGESTION", "REVIEW", "DECISION"].forEach((v, i) => {
    const y = 1.12 + i * 1.13;
    rect(slide, 9.03, y, 3.27, 0.76, i === (page === 0 ? 2 : 3) ? accent : (page === 0 ? white : "34534C"));
    txt(slide, `0${i + 1}`, 9.22, y + 0.2, 0.4, 0.24, 12, i === (page === 0 ? 2 : 3) ? white : accent, { bold: true });
    label(slide, v, 9.8, y + 0.24, 2.2, i === (page === 0 ? 2 : 3) ? white : ink);
    rule(slide, 8.66, y + 0.38, 9.03, y + 0.38, accent, 2);
  });
  rect(slide, 0.8, 5.38, 6.8, 0.93, page === 0 ? "E8DFD2" : "34534C");
  label(slide, item.label, 1.07, 5.53, 5.72, accent);
  txt(slide, item.detail, 1.07, 5.87, 6.12, 0.27, 15, ink);
  footer(slide, deck, page, page === 7);
}
function heading(slide, deck, item) {
  slide.background = { color: paper };
  const { dark, accent } = deck;
  rect(slide, 0, 0, W, 0.13, accent);
  label(slide, item.eyebrow, 0.77, 0.54, 8.4, accent);
  txt(slide, item.title, 0.76, 1.08, 11.76, 1.24, 34, dark, {
    fontFace: "Liberation Serif", bold: true, valign: "top",
  });
  txt(slide, item.body, 0.79, 2.45, 10.98, 0.77, 19, muted, { valign: "top" });
}
function content(slide, deck, item, page) {
  const { dark, accent } = deck;
  heading(slide, deck, item);
  if (page === 3) {
    rect(slide, 0.79, 3.59, 7.19, 2.63, dark);
    label(slide, item.label, 1.12, 3.92, 6.18, "DAB394");
    txt(slide, item.detail, 1.11, 4.51, 6.23, 0.98, 25, white, { bold: true, valign: "top" });
    ["SOURCE", "SAMPLE", "REVIEWER"].forEach((v, i) => {
      const y = 3.59 + i * 0.89;
      rect(slide, 8.3, y, 4.23, 0.76, white, pale);
      label(slide, v, 8.59, y + 0.24, 3.57, dark);
      rule(slide, 11.58, y + 0.39, 12.17, y + 0.39, accent, 2);
    });
  } else if (page === 2 || page === 5) {
    const values = page === 2 ? ["ORIGINAL", "PROPOSED", "VERIFIED", "RESOLVED"] : ["PREPARE", "REVIEW", "AUDIT", "DECIDE"];
    values.forEach((v, i) => {
      const x = 0.79 + i * 3.0;
      rect(slide, x, 3.6, 2.7, 1.83, i === (page === 2 ? 2 : 3) ? dark : white, i === (page === 2 ? 2 : 3) ? dark : pale);
      txt(slide, `0${i + 1}`, x + 0.23, 3.87, 0.52, 0.37, 17, accent, { bold: true });
      label(slide, v, x + 0.23, 4.51, 2.21, i === (page === 2 ? 2 : 3) ? white : dark);
      if (i < 3) rule(slide, x + 2.71, 4.52, x + 3.0, 4.52, accent, 2);
    });
    rect(slide, 0.79, 5.67, 11.7, 0.6, dark);
    txt(slide, `${item.label.toUpperCase()}  /  ${item.detail}`, 1.04, 5.78, 11.15, 0.31, 14, white);
  } else {
    rect(slide, 0.79, 3.6, 4.56, 2.64, dark);
    label(slide, item.label, 1.1, 3.92, 3.89, "DAB394");
    txt(slide, item.detail, 1.1, 4.46, 3.87, 1.26, 18, white, { valign: "top" });
    ["EVIDENCE", "REVIEW", "OWNER"].forEach((v, i) => {
      const y = 3.6 + i * 0.89;
      rect(slide, 5.69, y, 6.83, 0.75, white, pale);
      rect(slide, 5.96, y + 0.23, 0.27, 0.27, accent);
      label(slide, v, 6.49, y + 0.23, 5.5, dark);
    });
  }
  footer(slide, deck, page);
}

await fs.mkdir(output, { recursive: true });
for (const deck of decks) {
  if (deck.slides.length !== 8) throw new Error(`${deck.slug}: expected exactly eight slides`);
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = "Original editable template. All sample figures are illustrative placeholders.";
  pptx.theme = { headFontFace: "Liberation Serif", bodyFontFace: "Liberation Sans", lang: "en-US" };
  deck.slides.forEach((item, page) => {
    const slide = pptx.addSlide();
    if (page === 0 || page === 7) cover(slide, deck, item, page);
    else content(slide, deck, item, page);
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(`${deck.slug}.pptx`, output)) });
}
