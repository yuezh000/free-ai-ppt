import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-08.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const W = 13.333;
const H = 7.5;

function block(slide, x, y, w, h, color, radius = false) {
  slide.addShape(radius ? "roundRect" : "rect", {
    x, y, w, h, rectRadius: radius ? 0.14 : undefined,
    fill: { color }, line: { color, transparency: 100 },
  });
}

function line(slide, x1, y1, x2, y2, color, width = 1.3) {
  slide.addShape("line", { x: x1, y: y1, w: x2 - x1, h: y2 - y1,
    line: { color, width, beginArrowType: "none", endArrowType: "none" } });
}

function text(slide, value, x, y, w, h, size, color, extra = {}) {
  slide.addText(value, { x, y, w, h, fontFace: "Liberation Sans", fontSize: size,
    color, margin: 0, breakLine: false, valign: "mid", ...extra });
}

function medical(slide, deck, item, page) {
  const { dark, accent, soft } = deck;
  const ink = dark;
  const muted = "596179";
  const white = "FFFFFF";
  if (page === 0 || page === 7) {
    slide.background = { color: ink };
    block(slide, 0, 0, 0.17, H, accent);
    text(slide, item.eyebrow.toUpperCase(), 0.78, 0.61, 7.0, 0.34, 13, "C7BCF4", { bold: true, charSpacing: 2.0 });
    text(slide, item.title, 0.77, 1.31, 7.45, 2.06, 42, white, { bold: true, valign: "top" });
    text(slide, item.body, 0.8, 3.68, 6.78, 0.98, 20, "E1DDF0", { valign: "top" });
    // Original observation branches. Each connection and node is an editable native shape.
    line(slide, 9.15, 1.30, 9.15, 5.42, "A38EDC", 2.3);
    [1.57, 2.75, 3.93, 5.11].forEach((y, i) => {
      line(slide, 9.15, y, 10.0, y, "A38EDC", 2);
      block(slide, 10.0, y - 0.20, 1.98, 0.43, i === page % 4 ? accent : "40455F", true);
      text(slide, ["CONTEXT", "RECORD", "REVIEW", "OWNER"][i], 10.17, y - 0.10, 1.65, 0.20, 11, white, { bold: true, charSpacing: 0.8 });
    });
    block(slide, 0.79, 5.19, 6.92, 1.18, "393B57", true);
    text(slide, item.label.toUpperCase(), 1.07, 5.37, 5.9, 0.25, 12, "C7BCF4", { bold: true, charSpacing: 1.1 });
    text(slide, item.detail, 1.06, 5.73, 6.18, 0.43, 16, white);
    return "CBC9D8";
  }

  slide.background = { color: soft };
  block(slide, 0, 0, W, 0.11, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.76, 0.58, 8.1, 0.29, 13, accent, { bold: true, charSpacing: 1.8 });
  text(slide, item.title, 0.76, 1.10, 11.85, 1.21, 34, ink, { bold: true, valign: "top" });
  text(slide, item.body, 0.78, 2.54, 10.75, 0.75, 20, muted, { valign: "top" });

  if (page === 3) {
    block(slide, 0.77, 3.61, 7.41, 2.65, ink, true);
    text(slide, "ILLUSTRATIVE RECORD", 1.10, 3.91, 6.5, 0.29, 12, "C7BCF4", { bold: true, charSpacing: 1.4 });
    text(slide, item.detail, 1.09, 4.56, 6.35, 0.85, 27, white, { bold: true, valign: "top" });
    block(slide, 8.52, 3.61, 3.9, 2.65, "E2DBF0", true);
    ["SOURCE", "DATE", "REVIEWER"].forEach((value, i) => {
      text(slide, value, 8.79, 3.91 + i * 0.69, 2.42, 0.32, 13, ink, { bold: true, charSpacing: 1 });
      line(slide, 8.79, 4.31 + i * 0.69, 11.93, 4.31 + i * 0.69, "B3A5D1");
    });
  } else if (page === 2 || page === 4) {
    ["OBSERVE", "CHECK", "DOCUMENT"].forEach((value, i) => {
      const x = 0.78 + i * 4.0;
      block(slide, x, 3.63, 3.67, 1.77, i === 1 ? "E2DBF0" : white, true);
      block(slide, x + 0.22, 3.88, 0.44, 0.44, accent, true);
      text(slide, value, x + 0.79, 3.90, 2.58, 0.3, 14, ink, { bold: true, charSpacing: 0.8 });
      text(slide, ["Trace the source", "Reconcile gaps", "Name the owner"][i], x + 0.23, 4.54, 3.14, 0.52, 15, muted);
    });
    block(slide, 0.78, 5.69, 11.68, 0.62, ink, true);
    text(slide, `${item.label.toUpperCase()}  /  ${item.detail}`, 1.03, 5.80, 11.15, 0.36, 14, white);
  } else {
    block(slide, 0.78, 3.66, 4.07, 2.62, ink, true);
    text(slide, item.label.toUpperCase(), 1.08, 3.95, 3.35, 0.31, 12, "C7BCF4", { bold: true, charSpacing: 1 });
    text(slide, item.detail, 1.08, 4.49, 3.34, 1.21, 18, white, { valign: "top" });
    ["KNOWN", "TO VERIFY", "OWNER"].forEach((value, i) => {
      const y = 3.66 + i * 0.88;
      block(slide, 5.19, y, 7.27, 0.73, i === page % 3 ? "E2DBF0" : white, true);
      block(slide, 5.43, y + 0.24, 0.27, 0.27, accent, true);
      text(slide, value, 5.9, y + 0.17, 5.6, 0.38, 15, ink, { bold: true, charSpacing: 0.8 });
    });
  }
  return muted;
}

function portfolio(slide, deck, item, page) {
  const { dark, accent, soft } = deck;
  const white = "FFFFFF";
  const muted = "59645C";
  if (page === 0 || page === 7) {
    slide.background = { color: soft };
    block(slide, 0, 0, 0.3, H, accent);
    block(slide, 9.03, 0, 4.3, H, dark);
    text(slide, item.eyebrow.toUpperCase(), 0.78, 0.59, 7.2, 0.33, 13, accent, { bold: true, charSpacing: 2 });
    text(slide, item.title, 0.76, 1.34, 7.73, 2.06, 43, dark,
      { fontFace: "Liberation Serif", bold: true, valign: "top" });
    text(slide, item.body, 0.79, 3.77, 7.36, 0.98, 20, muted, { valign: "top" });
    block(slide, 0.78, 5.22, 7.45, 1.15, "E5DCCE", true);
    text(slide, item.label.toUpperCase(), 1.07, 5.38, 6.57, 0.27, 12, accent, { bold: true, charSpacing: 1 });
    text(slide, item.detail, 1.07, 5.74, 6.68, 0.39, 16, dark);
    ["BRIEF", "PROCESS", "EVIDENCE", "HANDOFF"].forEach((v, i) => {
      const y = 1.43 + i * 1.08;
      block(slide, 9.46, y, 0.31, 0.63, i === page % 4 ? accent : "809085");
      text(slide, v, 9.99, y + 0.10, 2.67, 0.42, 14, white, { bold: true, charSpacing: 0.8 });
    });
    return muted;
  }

  slide.background = { color: soft };
  block(slide, 0, 0, 0.26, H, accent);
  text(slide, item.eyebrow.toUpperCase(), 0.77, 0.57, 8.32, 0.33, 13, accent, { bold: true, charSpacing: 1.9 });
  text(slide, item.title, 0.77, 1.12, 11.64, 1.13, 34, dark,
    { fontFace: "Liberation Serif", bold: true, valign: "top" });
  text(slide, item.body, 0.79, 2.52, 10.96, 0.72, 20, muted, { valign: "top" });

  if (page === 3) {
    block(slide, 0.79, 3.67, 6.71, 2.63, dark, true);
    text(slide, "ILLUSTRATIVE STUDY", 1.11, 3.96, 5.91, 0.31, 12, "EFBE9D", { bold: true, charSpacing: 1.4 });
    text(slide, item.detail, 1.10, 4.59, 5.89, 0.93, 25, white, { bold: true, valign: "top" });
    ["OBSERVE", "LOG", "VERIFY"].forEach((v, i) => {
      const y = 3.67 + i * 0.89;
      block(slide, 7.79, y, 4.6, 0.75, "E8DED0", true);
      text(slide, v, 8.06, y + 0.18, 3.94, 0.37, 15, dark, { bold: true, charSpacing: 1 });
    });
  } else {
    const stages = page === 2 ? ["PREPARE", "SET UP", "REVIEW", "RELEASE"] :
      page === 5 ? ["TRIAL", "APPROVE", "TRAIN", "HAND OFF"] :
      ["FRAME", "OBSERVE", "TEST", "DECIDE"];
    stages.forEach((v, i) => {
      const x = 0.79 + i * 3.0;
      block(slide, x, 3.69, 2.73, 1.52, i === page % 4 ? dark : "E8DED0", true);
      text(slide, String(i + 1).padStart(2, "0"), x + 0.21, 3.91, 0.55, 0.35, 16,
        i === page % 4 ? "EFBE9D" : accent, { bold: true });
      text(slide, v, x + 0.21, 4.42, 2.35, 0.43, 15,
        i === page % 4 ? white : dark, { bold: true, charSpacing: 0.7 });
    });
    block(slide, 0.79, 5.59, 11.6, 0.72, dark, true);
    text(slide, `${item.label.toUpperCase()}  /  ${item.detail}`, 1.05, 5.73, 11.02, 0.40, 14, white);
  }
  return muted;
}

const layouts = { medical, portfolio };
await fs.mkdir(output, { recursive: true });
for (const deck of decks) {
  if (deck.slides.length !== 8 || !layouts[deck.categorySlug]) throw new Error(`${deck.slug}: invalid deck`);
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = deck.shortName;
  pptx.author = "FreeAIPPT";
  deck.slides.forEach((item, page) => {
    const slide = pptx.addSlide();
    const footer = layouts[deck.categorySlug](slide, deck, item, page);
    const footerOnDarkPanel = deck.categorySlug === "portfolio" && (page === 0 || page === 7);
    text(slide, deck.shortName, 0.78, 7.02, 6.3, 0.23, 10, footer);
    text(slide, "* Illustrative figures", footerOnDarkPanel ? 9.17 : 7.32, 7.02,
      footerOnDarkPanel ? 2.14 : 3.0, 0.23, 10,
      footerOnDarkPanel ? "D7E3D9" : footer, { align: "right" });
    text(slide, `${String(page + 1).padStart(2, "0")} / 08`, 11.51, 7.02, 0.86, 0.23, 10,
      footerOnDarkPanel ? "D7E3D9" : footer, { align: "right" });
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(`${deck.slug}.pptx`, output)) });
}
