import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-05.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const white = "FFFFFF";

function text(slide, value, x, y, w, h, fontSize, color, options = {}) {
  slide.addText(value, { x, y, w, h, fontFace: "Liberation Sans", fontSize, color, margin: 0, valign: "mid", ...options });
}

function shape(slide, type, x, y, w, h, color, options = {}) {
  slide.addShape(type, { x, y, w, h, fill: { color }, line: { transparency: 100 }, ...options });
}

function rect(slide, x, y, w, h, color) {
  shape(slide, "rect", x, y, w, h, color);
}

function footer(slide, deck, page, color) {
  text(slide, deck.shortName, 0.7, 7.04, 5.5, 0.24, 10, color);
  text(slide, "* Illustrative figures", 7.03, 7.04, 3.62, 0.24, 10, color, { align: "right" });
  text(slide, String(page + 1).padStart(2, "0") + " / 08", 11, 7.04, 1.62, 0.24, 11, color, { align: "right" });
}

function kiosk(slide, deck, item, page) {
  const { accent, dark, soft } = deck;
  slide.background = { color: soft };
  rect(slide, 0.7, 0.52, 11.92, 0.04, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.7, 0.7, 7.2, 0.32, 13, accent, { bold: true, charSpacing: 1.7 });
  if (page === 0) {
    text(slide, item.title, 0.7, 1.47, 6.86, 2.45, 54, dark, { fontFace: "Liberation Serif", bold: true });
    text(slide, item.body, 0.73, 4.12, 6.18, 1, 23, dark);
    rect(slide, 8.02, 1.39, 4.6, 4.08, dark);
    rect(slide, 8.32, 1.69, 4, 3.46, white);
    rect(slide, 8.62, 2.01, 0.77, 0.06, accent);
    text(slide, "GALLERY CAPTION", 8.62, 2.25, 3.38, 0.35, 13, accent, { bold: true });
    text(slide, "Clay vessel", 8.62, 2.89, 3.31, 0.59, 30, dark, { fontFace: "Liberation Serif" });
    text(slide, "Follow the curve from the rim to the base.", 8.62, 3.78, 3.2, 0.76, 18, dark);
    rect(slide, 0.7, 5.79, 11.92, 0.7, accent);
    text(slide, item.entries[0][1], 0.94, 5.92, 11.39, 0.42, 18, white);
  } else {
    text(slide, item.title, 0.7, 1.22, 11.92, 0.92, 42, dark, { fontFace: "Liberation Serif", bold: true });
    text(slide, item.body, 0.73, 2.28, 11.8, 0.64, 21, dark);
    if (item.entries.length === 3) {
      item.entries.forEach(([label, body], i) => {
        const x = 0.7 + 4.01 * i;
        const y = 3.3 + 0.23 * i;
        rect(slide, x, y, 3.9, 2.47, white);
        rect(slide, x, y, 3.9, 0.07, accent);
        text(slide, label, x + 0.23, y + 0.26, 3.44, 0.61, 21, accent, { bold: true });
        text(slide, body, x + 0.23, y + 1.02, 3.44, 1.23, 18, dark, { valign: "top" });
      });
    } else {
      item.entries.forEach(([label, body], i) => {
        const y = 3.2 + i * 1.45;
        rect(slide, 0.7, y, 11.92, 1.22, i === 0 ? dark : white);
        const color = i === 0 ? white : dark;
        text(slide, label, 0.94, y + 0.18, 3.02, 0.86, 22, color, { bold: true });
        text(slide, body, 4.14, y + 0.18, 8.19, 0.86, 19, color);
      });
    }
  }
  footer(slide, deck, page, dark);
}

function fieldDiagram(slide, deck) {
  const { accent, dark, soft } = deck;
  rect(slide, 8.38, 1.48, 4.23, 4.71, soft);
  rect(slide, 8.72, 4.42, 3.53, 0.09, dark);
  rect(slide, 9.12, 2.8, 0.09, 1.62, dark);
  rect(slide, 9.12, 2.8, 1.95, 0.09, dark);
  shape(slide, "ellipse", 11.31, 2.02, 0.53, 0.53, "9B5126");
  rect(slide, 9.41, 4.54, 1.67, 0.33, accent);
  text(slide, "WAITING ZONE", 8.72, 5.16, 3.53, 0.32, 13, dark, { bold: true });
  text(slide, "Schematic cross-section", 8.72, 5.54, 3.53, 0.32, 13, dark);
}

function shade(slide, deck, item, page) {
  const { accent, dark, soft } = deck;
  const cover = page === 0;
  slide.background = { color: cover ? dark : "F5F8FA" };
  const ink = cover ? white : dark;
  const rule = cover ? "B5D6ED" : accent;
  text(slide, item.eyebrow.toUpperCase(), 0.72, 0.5, 11.88, 0.35, 13, rule, { bold: true, charSpacing: 1.6 });
  rect(slide, 0.72, 0.97, 11.88, 0.04, rule);
  if (cover) {
    text(slide, item.title, 0.72, 1.66, 7.35, 2.25, 49, ink, { bold: true });
    text(slide, item.body, 0.74, 4.28, 6.75, 0.88, 23, soft);
    text(slide, item.entries[0][1], 0.74, 5.66, 6.95, 0.61, 17, rule);
    fieldDiagram(slide, deck);
  } else {
    text(slide, item.title, 0.72, 1.33, 5.05, 1.82, 34, ink, { bold: true, valign: "top" });
    text(slide, item.body, 0.75, 3.42, 4.79, 1.5, 21, ink, { valign: "top" });
    rect(slide, 5.87, 1.35, 6.74, 5.35, soft);
    item.entries.forEach(([label, body], i) => {
      const y = 1.65 + i * 1.53;
      rect(slide, 6.16, y, 0.26, 0.26, accent);
      text(slide, label, 6.62, y - 0.04, 5.54, 0.4, 20, accent, { bold: true });
      text(slide, body, 6.62, y + 0.43, 5.54, 0.8, 17, ink, { valign: "top" });
      if (page === 3) {
        const share = Number(body.match(/^\d+/)[0]) / 100;
        rect(slide, 6.62, y + 1.17, 5.54, 0.11, white);
        rect(slide, 6.62, y + 1.17, 5.54 * share, 0.11, accent);
      }
    });
  }
  footer(slide, deck, page, ink);
}

await fs.mkdir(output, { recursive: true });
for (const [i, deck] of decks.entries()) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  const draw = [kiosk, shade][i];
  deck.slides.forEach((item, page) => draw(pptx.addSlide(), deck, item, page));
  await pptx.writeFile({ fileName: fileURLToPath(new URL(deck.slug + ".pptx", output)) });
}
