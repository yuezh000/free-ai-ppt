import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-07.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const white = "FFFFFF";

function addText(slide, value, x, y, w, h, fontSize, color, options = {}) {
  slide.addText(value, { x, y, w, h, fontSize, color, margin: 0, breakLine: false,
    valign: "mid", fontFace: "Liberation Sans", ...options });
}

function rect(slide, x, y, w, h, color) {
  slide.addShape("rect", { x, y, w, h, fill: { color }, line: { transparency: 100 } });
}

function signalPath(slide, deck, item, page) {
  const { dark, accent, soft } = deck;
  slide.background = { color: dark };
  rect(slide, 0, 0, 13.333, 0.13, accent);
  addText(slide, item.eyebrow.toUpperCase(), 0.77, 0.62, 7.2, 0.35, 14, accent,
    { bold: true, charSpacing: 2.2 });
  addText(slide, item.title, 0.75, 1.2, 7.42, 2.25, page === 0 ? 48 : 42, white,
    { bold: true, valign: "top" });
  addText(slide, item.body, 0.78, 3.63, 7.05, 1.03, 22, soft, { valign: "top" });

  // A native-shape signal path, drawn independently of the research reference.
  rect(slide, 8.5, 1.2, 3.96, 0.04, accent);
  for (let row = 0; row < 5; row++) {
    const y = 1.65 + row * 0.69;
    rect(slide, 8.5, y, 0.22, 0.37, row === page % 5 ? accent : "52647D");
    rect(slide, 8.87, y + 0.08, 1.42 + (row % 3) * 0.38, 0.2,
      row === page % 5 ? accent : "52647D");
    rect(slide, 11.66, y + 0.08, 0.8, 0.2, row === page % 5 ? soft : "52647D");
  }
  addText(slide, "DISCOVERY  /  TRUST  /  LEARNING", 8.5, 5.45, 4.05, 0.34,
    10, soft, { charSpacing: 1.2 });

  rect(slide, 0.76, 5.03, 7.34, 1.47, "283B56");
  rect(slide, 0.76, 5.03, 0.09, 1.47, accent);
  addText(slide, item.label.toUpperCase(), 1.06, 5.21, 2.4, 0.29, 12, accent,
    { bold: true, charSpacing: 1.4 });
  addText(slide, item.detail, 1.06, 5.61, 6.62, 0.63, 19, white,
    { valign: "top" });
  return soft;
}

function roofSurvey(slide, deck, item, page) {
  const { dark, accent, soft } = deck;
  slide.background = { color: soft };
  rect(slide, 0, 0, 0.28, 7.5, accent);
  addText(slide, item.eyebrow.toUpperCase(), 0.76, 0.62, 8.6, 0.35, 14, accent,
    { bold: true, charSpacing: 2 });
  addText(slide, item.title, 0.75, 1.18, 11.84, 1.72, page === 0 ? 48 : 42, dark,
    { fontFace: "Liberation Serif", bold: true, valign: "top" });
  addText(slide, item.body, 0.78, 3.12, 5.88, 1.33, 22, dark, { valign: "top" });

  // A survey register made only from editable rectangles and labels.
  const stages = ["SITE", "DESIGN", "BUILD", "REVIEW"];
  stages.forEach((stage, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 7.28 + col * 2.55;
    const y = 3.05 + row * 0.93;
    rect(slide, x, y, 2.32, 0.76, index === page % 4 ? accent : "D9E0DC");
    addText(slide, stage, x + 0.2, y + 0.19, 1.93, 0.35, 15,
      index === page % 4 ? white : dark, { bold: true, charSpacing: 1.2 });
  });
  rect(slide, 7.28, 4.91, 4.87, 0.04, accent);

  rect(slide, 0.76, 5.2, 11.6, 1.29, dark);
  addText(slide, item.label.toUpperCase(), 1.04, 5.4, 3.12, 0.34, 13, "EAA782",
    { bold: true, charSpacing: 1.2 });
  addText(slide, item.detail, 4.18, 5.36, 7.64, 0.79, 19, white,
    { valign: "top" });
  return dark;
}

const layouts = { "pitch-deck": signalPath, "company-profile": roofSurvey };
await fs.mkdir(output, { recursive: true });
for (const deck of decks) {
  if (deck.slides.length !== 8) throw new Error(`${deck.slug}: expected eight slides`);
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = deck.shortName;
  pptx.author = "FreeAIPPT";
  deck.slides.forEach((item, page) => {
    const slide = pptx.addSlide();
    const footer = layouts[deck.categorySlug](slide, deck, item, page);
    addText(slide, deck.shortName, 0.76, 7.01, 6.15, 0.25, 10, footer);
    addText(slide, "* Illustrative figures", 7.32, 7.01, 2.94, 0.25, 10, footer,
      { align: "right" });
    addText(slide, `${String(page + 1).padStart(2, "0")} / 08`, 11.48, 7.01,
      0.91, 0.25, 10, footer, { align: "right" });
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(`${deck.slug}.pptx`, output)) });
}
