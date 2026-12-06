import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-06.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const white = "FFFFFF";

function text(slide, value, x, y, w, h, fontSize, color, options = {}) {
  slide.addText(value, { x, y, w, h, fontSize, color, margin: 0, valign: "mid", fontFace: "Liberation Sans", ...options });
}

function shape(slide, type, x, y, w, h, color) {
  slide.addShape(type, { x, y, w, h, fill: { color }, line: { transparency: 100 } });
}

function rect(slide, x, y, w, h, color) {
  shape(slide, "rect", x, y, w, h, color);
}

function florist(slide, deck, item, cover) {
  const { accent, dark, soft } = deck;
  slide.background = { color: soft };
  rect(slide, 0, 0, 0.23, 7.5, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.8, 0.65, 6.8, 0.4, 14, accent, { bold: true, charSpacing: 3 });
  text(slide, item.title, 0.8, 1.26, 6.9, 2.1, cover ? 56 : 46, dark, { fontFace: "Liberation Serif" });
  text(slide, item.body, 0.82, 4.04, 6.45, 1.07, 24, dark);
  rect(slide, 8.28, 1.29, 4.36, 4.89, white);
  rect(slide, 8.28, 1.29, 4.36, 0.18, accent);
  text(slide, item.label, 8.66, 1.91, 3.58, 0.75, 26, accent, { fontFace: "Liberation Serif" });
  rect(slide, 8.66, 2.77, 3.58, 0.025, accent);
  text(slide, item.detail, 8.66, 3.11, 3.58, 2.21, 21, dark, { valign: "top" });
  return dark;
}

function library(slide, deck, item, cover) {
  const { accent, dark, soft } = deck;
  slide.background = { color: soft };
  rect(slide, 0, 0, 13.333, 3.42, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.72, 0.48, 10.4, 0.37, 15, white, { bold: true, charSpacing: 2 });
  text(slide, item.title, 0.69, 1.05, 11.85, 1.95, cover ? 58 : 49, white, { bold: true });
  text(slide, item.body, 0.73, 3.7, 11.84, 0.92, 25, dark);
  rect(slide, 0.73, 4.97, 11.87, 1.53, "F4DA71");
  text(slide, item.label, 0.98, 5.14, 3.12, 1.18, 23, dark, { bold: true });
  text(slide, item.detail, 4.36, 5.13, 7.9, 1.2, 22, dark);
  return dark;
}

function compost(slide, deck, item, cover) {
  const { accent, dark, soft } = deck;
  slide.background = { color: soft };
  rect(slide, 9.34, 0, 4, 7.5, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.7, 0.58, 8.0, 0.39, 14, accent, { bold: true, charSpacing: 2 });
  text(slide, item.title, 0.68, 1.05, 8.1, 1.73, cover ? 53 : 44, dark, { bold: true });
  text(slide, item.body, 0.71, 2.95, 7.93, 0.94, 22, dark);
  rect(slide, 0.72, 5.53, 2.26, 0.6, "E1B08A");
  rect(slide, 3.13, 5.01, 2.64, 1.12, "C58658");
  rect(slide, 5.92, 4.42, 2.73, 1.71, "AA5A31");
  text(slide, "ARRIVE", 0.87, 5.64, 1.93, 0.3, 13, dark, { bold: true });
  text(slide, "CHECK MATERIAL", 3.28, 5.12, 2.34, 0.3, 13, dark, { bold: true });
  text(slide, "COLLECT", 6.08, 4.53, 2.35, 0.3, 13, white, { bold: true });
  text(slide, item.label, 9.76, 1.72, 3.11, 1.21, 27, white, { bold: true });
  text(slide, item.detail, 9.76, 3.12, 3.11, 2.73, 22, white, { valign: "top" });
  return dark;
}

function permissions(slide, deck, item, cover, page) {
  const { accent, dark, soft } = deck;
  slide.background = { color: dark };
  text(slide, item.eyebrow.toUpperCase(), 0.69, 0.57, 11.9, 0.36, 15, accent, { bold: true, charSpacing: 2 });
  rect(slide, 0.69, 1.03, 11.9, 0.023, accent);
  text(slide, item.title, 0.68, 1.22, 11.92, 1.43, cover ? 52 : 45, white, { bold: true });
  text(slide, item.body, 0.69, 2.7, 11.8, 0.81, 23, soft);
  rect(slide, 0.95, 3.94, 0.027, 2.23, accent);
  ["INTERNAL PREVIEW", "OPT-IN COHORT", "DEFAULT ADOPTION"].forEach((label, index) => {
    const y = 3.97 + index * 0.91;
    const active = index === (page > 5 ? 2 : page > 2 ? 1 : 0);
    shape(slide, "ellipse", 0.81, y, 0.3, 0.3, active ? white : accent);
    text(slide, label, 1.32, y - 0.04, 3.8, 0.38, 15, active ? white : accent, { bold: active });
  });
  rect(slide, 5.13, 3.8, 7.46, 2.73, soft);
  text(slide, item.label, 5.44, 4.07, 6.83, 0.68, 26, dark, { bold: true });
  text(slide, item.detail, 5.44, 4.84, 6.83, 1.19, 22, dark, { valign: "top" });
  return soft;
}

const layouts = {
  "business-plan": florist,
  marketing: library,
  "project-proposal": compost,
  "product-roadmap": permissions,
};

await fs.mkdir(output, { recursive: true });
for (const deck of decks) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = deck.shortName;
  pptx.author = "FreeAIPPT";
  deck.slides.forEach((item, page) => {
    const slide = pptx.addSlide();
    const color = layouts[deck.categorySlug](slide, deck, item, page === 0, page);
    text(slide, deck.shortName, 0.72, 7.01, 5.84, 0.27, 11, color);
    text(slide, "* Illustrative figures", 6.4, 7.01, 2.63, 0.27, 10, color, { align: "right" });
    text(slide, String(page + 1).padStart(2, "0") + " / 08", 11.45, 7.01, 1.15, 0.27, 11,
      deck.categorySlug === "project-proposal" ? white : color, { align: "right" });
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(deck.slug + ".pptx", output)) });
}
