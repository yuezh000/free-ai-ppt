import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-11.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const W = 13.333;
const H = 7.5;
const navy = "142B3D";
const deep = "0C1D2A";
const blue = "36758A";
const ice = "D7ECF0";
const paper = "F6F9F7";
const orange = "F4A36C";
const white = "FFFFFF";

function rect(s, x, y, w, h, fill, stroke = fill, radius = 0) {
  s.addShape(radius ? "roundRect" : "rect", { x, y, w, h, rectRadius: radius,
    fill: { color: fill }, line: { color: stroke, width: 0.8 } });
}
function rule(s, x, y, w, color = blue, width = 1) {
  s.addShape("line", { x, y, w, h: 0, line: { color, width } });
}
function circle(s, x, y, d, color, stroke = color) {
  s.addShape("ellipse", { x, y, w: d, h: d, fill: { color }, line: { color: stroke, width: 1 } });
}
function label(s, value, x, y, w, color = blue, size = 10) {
  s.addText(value, { x, y, w, h: 0.27, fontFace: "Liberation Sans", fontSize: size,
    bold: true, charSpacing: 1.2, color, margin: 0, breakLine: false });
}
function words(s, value, x, y, w, h, size = 17, color = navy, extra = {}) {
  s.addText(value, { x, y, w, h, fontFace: "Liberation Sans", fontSize: size,
    color, margin: 0, breakLine: false, valign: "top", ...extra });
}
function footer(s, deck, n, dark = false) {
  const color = dark ? ice : blue;
  rule(s, 0.74, 6.92, 11.85, dark ? "658395" : "C0D9DD", 0.8);
  words(s, deck.shortName, 0.75, 7.01, 4.6, 0.19, 9, color);
  words(s, "* Illustrative sample figures only", 6.15, 7.01, 4.5, 0.19, 9, color, { align: "right" });
  words(s, `${String(n + 1).padStart(2, "0")} / 08`, 11.0, 7.01, 1.58, 0.19, 9, color, { align: "right" });
}
function heading(s, item) {
  s.background = { color: paper };
  rect(s, 0, 0, W, 0.13, orange);
  label(s, item.eyebrow, 0.76, 0.54, 9);
  words(s, item.title, 0.74, 1.03, 11.8, 0.98, 30, navy,
    { fontFace: "Liberation Serif", bold: true });
  words(s, item.body, 0.76, 2.11, 11.4, 0.71, 16, blue);
}
function station(s, x, y, name, value, dark = false) {
  rect(s, x, y, 3.36, 1.81, dark ? deep : white, dark ? "608292" : "B8D5DA", 0.1);
  label(s, name, x + 0.23, y + 0.24, 2.9, dark ? ice : blue);
  words(s, value, x + 0.24, y + 0.65, 2.9, 0.68, 31, dark ? orange : navy,
    { fontFace: "Liberation Serif", bold: true });
  rule(s, x + 0.24, y + 1.51, 2.84, dark ? "658395" : "C0D9DD");
}
function cover(s, deck, item, page) {
  s.background = { color: navy };
  rect(s, 0, 0, 0.14, H, orange);
  label(s, item.eyebrow, 0.78, 0.7, 7.0, orange);
  words(s, item.title, 0.78, 1.38, 7.14, 2.07, 40, white,
    { fontFace: "Liberation Serif", bold: true });
  words(s, item.body, 0.81, 3.76, 6.79, 0.89, 18, ice);
  rect(s, 0.81, 5.14, 6.57, 0.94, deep, "668B9B", 0.08);
  label(s, item.label, 1.08, 5.34, 5.9, orange);
  words(s, item.detail, 1.08, 5.69, 5.9, 0.27, 13, white);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const x = 8.34 + col * 1.27;
      const y = 1.29 + row * 1.12;
      rect(s, x, y, 1.02, 0.85, row === 1 && col === 2 ? orange : deep,
        row === 1 && col === 2 ? orange : "6B8D9A", 0.04);
      circle(s, x + 0.37, y + 0.29, 0.26, row === 1 && col === 2 ? navy : ice);
    }
  }
  label(s, "FICTIONAL STATION GRID", 8.35, 6.14, 4.2, ice, 9);
  footer(s, deck, page, true);
}
function noteBoard(s, item) {
  rect(s, 0.77, 3.11, 7.68, 3.16, white, "B8D5DA", 0.1);
  label(s, "OBSERVATION BOARD", 1.08, 3.39, 6.5);
  ["MARK ON MAP", "PLACE ON MAP", "LEGEND MEANING"].forEach((name, index) => {
    const y = 3.86 + index * 0.68;
    label(s, name, 1.14, y + 0.09, 2.65, blue, 10);
    rule(s, 4.0, y + 0.23, 3.84, "A8C8CF");
  });
  rect(s, 8.82, 3.11, 3.73, 3.16, navy, navy, 0.1);
  label(s, item.label, 9.14, 3.45, 3.0, orange);
  words(s, item.detail, 9.14, 4.11, 2.98, 1.34, 21, white,
    { fontFace: "Liberation Serif", bold: true });
}
function keyBoard(s, item) {
  const names = ["LOCATE", "DECODE", "COMPARE", "QUALIFY"];
  names.forEach((name, i) => {
    const x = 0.78 + i * 3.1;
    rect(s, x, 3.2, 2.72, 2.34, i === 1 ? navy : white, i === 1 ? navy : "B8D5DA", 0.1);
    circle(s, x + 0.24, 3.52, 0.49, orange);
    words(s, String(i + 1).padStart(2, "0"), x + 0.33, 3.63, 0.28, 0.2, 9, navy, { bold: true });
    label(s, name, x + 0.26, 4.47, 2.2, i === 1 ? orange : blue);
    words(s, ["Find a place", "Check the key", "Use one scale", "State a limit"][i],
      x + 0.26, 4.82, 2.16, 0.42, 14, i === 1 ? white : navy);
  });
  label(s, `${item.label}: ${item.detail}`, 0.81, 5.95, 11.8);
}
function evidence(s, item) {
  station(s, 0.78, 3.17, "FICTIONAL STATION A", "18°C*", false);
  station(s, 4.99, 3.17, "FICTIONAL STATION B", "22°C*", true);
  rect(s, 9.18, 3.17, 3.37, 1.81, ice, ice, 0.1);
  label(s, "COMPARE CAREFULLY", 9.46, 3.42, 2.9);
  words(s, "Same unit. Same sample moment.", 9.46, 3.88, 2.73, 0.68, 16, navy);
  rect(s, 0.78, 5.42, 11.77, 0.82, navy, navy, 0.08);
  label(s, item.label, 1.05, 5.69, 3.0, orange);
  words(s, item.detail, 4.0, 5.62, 8.13, 0.36, 15, white);
}
function process(s, item, page) {
  const names = page === 4 ? ["OBSERVE", "COMPARE", "CLAIM"] : ["MARK", "READ", "DISCUSS"];
  names.forEach((name, i) => {
    const x = 0.8 + i * 4.12;
    rect(s, x, 3.21, 3.72, 2.37, i === 1 ? ice : white, i === 1 ? ice : "B8D5DA", 0.08);
    rect(s, x + 0.21, 3.48, 0.65, 0.65, orange);
    words(s, String(i + 1).padStart(2, "0"), x + 0.37, 3.7, 0.4, 0.22, 11, navy, { bold: true });
    label(s, name, x + 0.22, 4.43, 3.0);
    words(s, ["Name what is visible", "Keep the unit fixed", "Qualify the conclusion"][i],
      x + 0.22, 4.83, 3.0, 0.46, 14, navy);
  });
  rect(s, 0.8, 5.92, 11.77, 0.37, navy);
  words(s, `${item.label}: ${item.detail}`, 1.05, 6.01, 11.2, 0.17, 11, white);
}
function limits(s, item) {
  rect(s, 0.78, 3.16, 5.15, 3.11, navy, navy, 0.1);
  label(s, item.label, 1.1, 3.52, 4.38, orange);
  words(s, item.detail, 1.1, 4.14, 4.42, 1.35, 21, white,
    { fontFace: "Liberation Serif", bold: true });
  ["TIME SERIES", "INSTRUMENT", "CONTEXT"].forEach((name, i) => {
    const y = 3.16 + i * 1.06;
    rect(s, 6.31, y, 6.24, 0.86, white, "B8D5DA", 0.08);
    circle(s, 6.59, y + 0.29, 0.26, i === 2 ? orange : ice);
    label(s, name, 7.09, y + 0.3, 4.8);
  });
}

await fs.mkdir(output, { recursive: true });
for (const deck of decks) {
  if (deck.slides.length !== 8) throw new Error(`${deck.slug}: expected exactly eight slides`);
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = "Original editable lesson; every sample figure is illustrative.";
  pptx.theme = { headFontFace: "Liberation Serif", bodyFontFace: "Liberation Sans", lang: "en-US" };
  deck.slides.forEach((item, page) => {
    const s = pptx.addSlide();
    if (page === 0 || page === 7) cover(s, deck, item, page);
    else {
      heading(s, item);
      if (page === 1) noteBoard(s, item);
      else if (page === 2) keyBoard(s, item);
      else if (page === 3) evidence(s, item);
      else if (page === 4 || page === 5) process(s, item, page);
      else limits(s, item);
      footer(s, deck, page);
    }
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(`${deck.slug}.pptx`, output)) });
}
