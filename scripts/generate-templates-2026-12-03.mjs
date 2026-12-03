import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const seeds = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-03.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const white = "FFFFFF";
const font = "Liberation Sans";

function text(slide, value, x, y, w, h, fontSize, color, options = {}) {
  slide.addText(value, { x, y, w, h, fontSize, fontFace: font, margin: 0, valign: "mid", color, ...options });
}

function shape(slide, type, x, y, w, h, fill, outline) {
  slide.addShape(type, { x, y, w, h, fill: { color: fill },
    line: outline ? { color: outline, width: 2 } : { transparency: 100 } });
}

function block(slide, x, y, w, h, color) {
  shape(slide, "rect", x, y, w, h, color);
}

function footer(slide, deck, page, ink) {
  text(slide, deck.shortName, 0.65, 7.0, 5.4, 0.25, 10, ink);
  text(slide, "* Illustrative figures", 6.0, 7.0, 4.4, 0.25, 10, ink, { align: "right" });
  text(slide, `${String(page + 1).padStart(2, "0")} / 08`, 11.1, 7.0, 1.55, 0.25, 11, ink, { align: "right", bold: true });
}

function shelf(slide, x, y, scale, deck) {
  const heights = [1.55, 2.18, 1.85, 1.96, 1.38];
  const colors = [deck.accent, "DBC189", deck.dark, "AF795B", "775940"];
  heights.forEach((height, i) => {
    const left = x + i * 0.68 * scale;
    const top = y - height * scale;
    block(slide, left, top, 0.57 * scale, height * scale, colors[i]);
    block(slide, left + 0.09 * scale, top + 0.20 * scale, 0.39 * scale, 0.12 * scale, deck.soft);
    block(slide, left + 0.13 * scale, y - 0.25 * scale, 0.31 * scale, 0.04 * scale, deck.soft);
  });
  block(slide, x - 0.14 * scale, y, 3.59 * scale, 0.1 * scale, deck.dark);
}

function bookshop(slide, deck, item, page) {
  const { accent, dark, soft } = deck;
  slide.background = { color: soft };
  block(slide, 0, 0, 0.22, 7.5, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.72, 0.53, 11.7, 0.35, 14, accent, { bold: true, charSpacing: 1.4 });
  if (page === 0) {
    text(slide, item.title, 0.72, 1.35, 6.3, 2.12, 44, dark, { bold: true });
    text(slide, item.body, 0.75, 3.74, 5.75, 1.1, 22, dark);
    shelf(slide, 7.15, 4.85, 1.52, deck);
    block(slide, 0.75, 5.63, 11.82, 0.81, dark);
    text(slide, item.entries[0][1], 1.03, 5.76, 11.25, 0.49, 18, soft);
  } else {
    text(slide, item.title, 0.72, 1.05, 12.0, 0.84, 36, dark, { bold: true });
    text(slide, item.body, 0.75, 2.06, 11.75, 0.74, 20, dark);
    if (item.entries.length === 3) {
      item.entries.forEach(([label, body], i) => {
        const x = 0.75 + 4.09 * i;
        block(slide, x, 3.28, 3.77, 0.74, i === 2 ? dark : accent);
        text(slide, label, x + 0.18, 3.38, 3.42, 0.49, 18, white, { bold: true });
        text(slide, body, x + 0.06, 4.32, 3.61, 1.8, 20, dark, { valign: "top" });
        block(slide, x, 6.31, 3.77, 0.07, dark);
      });
    } else {
      shelf(slide, 0.98, 6.09, 1.13, deck);
      item.entries.forEach(([label, body], i) => {
        const y = 3.05 + i * 1.71;
        block(slide, 5.55, y, 7.0, 0.04, accent);
        text(slide, label, 5.55, y + 0.13, 6.96, 0.45, 21, accent, { bold: true });
        text(slide, body, 5.55, y + 0.72, 6.96, 0.9, 18, dark, { valign: "top" });
      });
    }
  }
  footer(slide, deck, page, dark);
}

function proof(slide, x, y, scale, deck, together) {
  const size = 2.52 * scale;
  block(slide, x, y, size, size, white);
  shape(slide, "ellipse", x + 0.37 * scale, y + 0.37 * scale, 1.78 * scale, 1.78 * scale, deck.accent);
  if (together) block(slide, x + 1.07 * scale, y + 0.64 * scale, 0.38 * scale, 1.24 * scale, "FFC353");
  for (const [dx, dy] of [[0.17, 0.17], [2.35, 2.35]]) {
    block(slide, x + (dx - 0.09) * scale, y + dy * scale, 0.19 * scale, 0.023 * scale, deck.dark);
    block(slide, x + dx * scale, y + (dy - 0.09) * scale, 0.023 * scale, 0.19 * scale, deck.dark);
  }
}

function printStudio(slide, deck, item, page) {
  const { dark, soft, accent } = deck;
  const special = [0, 2, 7].includes(page);
  slide.background = { color: special ? dark : "F5F7FB" };
  const ink = special ? white : dark;
  const accentInk = special ? "FFC353" : accent;
  text(slide, item.eyebrow.toUpperCase(), 0.67, 0.52, 11.9, 0.36, 14, accentInk, { bold: true, charSpacing: 1.3 });
  if (page === 0) {
    text(slide, item.title, 0.65, 1.43, 6.4, 2.42, 43, ink, { bold: true });
    text(slide, item.body, 0.68, 4.05, 6.3, 1.12, 21, soft);
    proof(slide, 7.78, 1.36, 1.7, deck, true);
    text(slide, item.entries[0][1], 0.68, 6.08, 11.9, 0.45, 15, accentInk);
  } else if (page === 2) {
    text(slide, item.title, 0.65, 1.18, 5.45, 1.65, 36, ink, { bold: true });
    text(slide, item.body, 0.68, 3.12, 5.65, 1.85, 22, soft);
    item.entries.forEach(([label, body], i) => {
      const x = 6.55 + i * 3.16;
      proof(slide, x, 1.56, 1, deck, Boolean(i));
      text(slide, label, x, 4.34, 2.72, 0.48, 20, accentInk, { bold: true });
      text(slide, body, x, 4.97, 2.84, 1.43, 16, ink, { valign: "top" });
    });
  } else {
    block(slide, 0.68, 1.42, 4.7, 0.08, accentInk);
    text(slide, item.title, 0.65, 1.78, 4.88, 2.28, 35, ink, { bold: true, valign: "top" });
    text(slide, item.body, 0.68, 4.32, 4.72, 1.78, 19, ink, { valign: "top" });
    const step = item.entries.length === 3 ? 1.75 : 2.34;
    item.entries.forEach(([label, body], i) => {
      const y = 1.3 + i * step;
      block(slide, 6.13, y, 0.14, 0.64, i % 2 ? "CD8E24" : accent);
      text(slide, label, 6.52, y, 5.92, 0.51, 23, accentInk, { bold: true });
      text(slide, body, 6.52, y + 0.66, 5.84, step - 0.71, 18, ink, { valign: "top" });
    });
  }
  footer(slide, deck, page, ink);
}

const patterns = ["TT.T", "T.TT", "TT.T", "T.TT", "T.T.", "TT..", "T.TT", ".TT."];
function beatLesson(slide, deck, item, page) {
  const { dark, accent, soft } = deck;
  const cover = page === 0;
  slide.background = { color: cover ? accent : "FFFBF4" };
  const ink = cover ? white : dark;
  text(slide, item.eyebrow.toUpperCase(), 0.7, 0.45, 12, 0.38, 14, cover ? soft : accent, { bold: true, align: "center", charSpacing: 1.2 });
  text(slide, item.title, 0.72, 1.04, 11.88, 0.93, cover ? 40 : 36, ink, { bold: true, align: "center" });
  text(slide, item.body, 1.05, 2.12, 11.24, 0.76, 20, ink, { align: "center" });
  block(slide, 1.09, 3.09, 11.16, 1.95, cover ? "FCF5E9" : soft);
  [...patterns[page]].forEach((symbol, i) => {
    const x = 2.46 + i * 2.50;
    const filled = symbol === "T";
    shape(slide, "ellipse", x, 3.35, 0.92, 0.92, filled ? accent : white, accent);
    text(slide, filled ? "TAP" : "REST", x - 0.34, 4.48, 1.6, 0.31, 13, dark, { bold: true, align: "center" });
  });
  const width = cover ? 10.9 : 5.56;
  item.entries.forEach(([label, body], i) => {
    const x = cover ? 1.21 : 0.94 + i * 6.05;
    text(slide, label, x, 5.35, width, 0.43, 19, cover ? white : accent, { bold: true, align: cover ? "center" : "left" });
    text(slide, body, x, 5.94, width, 0.83, 17, ink, { align: cover ? "center" : "left", valign: "top" });
  });
  footer(slide, deck, page, ink);
}

const layouts = { "business-plan": bookshop, "company-profile": printStudio, education: beatLesson };
await fs.mkdir(output, { recursive: true });
for (const deck of seeds) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.name;
  pptx.subject = deck.description;
  pptx.theme = { headFontFace: font, bodyFontFace: font, lang: "en-US" };
  deck.slides.forEach((item, page) => layouts[deck.categorySlug](pptx.addSlide(), deck, item, page));
  await pptx.writeFile({ fileName: fileURLToPath(new URL(`${deck.slug}.pptx`, output)), compression: true });
}
