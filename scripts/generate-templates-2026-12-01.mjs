import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const seeds = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-01.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
await fs.mkdir(output, { recursive: true });

const W = 13.333333;
const white = "FFFFFF";

function shape(slide, x, y, w, h, fill, { type = "rect", stroke, weight = 1, ...options } = {}) {
  slide.addShape(type, {
    x, y, w, h,
    fill: fill ? { color: fill } : { color: white, transparency: 100 },
    line: stroke ? { color: stroke, width: weight } : { transparency: 100 },
    ...options,
  });
}

function rule(slide, x1, y1, x2, y2, color, weight = 1, dashType) {
  slide.addShape("line", {
    x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
    flipV: (x2 - x1) * (y2 - y1) < 0, line: { color, width: weight, dashType },
  });
}

function text(slide, value, x, y, w, h, size, color, options = {}) {
  slide.addText(value, { x, y, w, h, fontSize: size, color, fontFace: "Aptos", margin: 0, valign: "mid", ...options });
}

function label(slide, value, x, y, w, color, options = {}) {
  text(slide, value.toUpperCase(), x, y, w, 0.25, 11, color, { bold: true, charSpacing: 1.2, ...options });
}

function heading(slide, s, x, y, w, ink, accent, { size = 38, fontFace = "Aptos Display", align = "left", titleHeight = 1.32 } = {}) {
  label(slide, s.eyebrow, x, y, w, accent, { align });
  text(slide, s.title, x, y + 0.33, w, titleHeight, size, ink, { bold: true, fontFace, align });
  text(slide, s.body, x, y + titleHeight + 0.46, w, 0.67, 17, ink, { align });
}

function point(slide, [title, body], x, y, w, ink, accent, { size = 22, bodySize = 16, align = "left" } = {}) {
  text(slide, title, x, y, w, 0.43, size, accent, { bold: true, align });
  text(slide, body, x, y + 0.51, w, 0.77, bodySize, ink, { align, valign: "top" });
}

function metric(slide, s, x, y, w, ink, accent, fallback, { align = "left", size = 42 } = {}) {
  label(slide, s.statLabel ?? fallback, x, y, w, accent, { align });
  if (s.stat) text(slide, s.stat, x, y + 0.31, w, 0.83, size, ink, { bold: true, align });
}

function footer(slide, number, ink) {
  rule(slide, 0.66, 6.9, 12.67, 6.9, ink, 0.55);
  label(slide, "FreeAIPPT", 0.68, 7.03, 2.4, ink);
  text(slide, "* Illustrative values", 8.6, 7.04, 2.66, 0.22, 10, ink, { align: "right" });
  text(slide, String(number).padStart(2, "0") + " / 08", 11.58, 7.04, 1.08, 0.22, 10, ink, { align: "right", bold: true });
}

function storage(slide, d, s, cover) {
  shape(slide, 0, 0, 5.21, 6.68, d.dark);
  shape(slide, 0.69, 0.76, 3.83, 5.04, d.accent);
  shape(slide, 0.96, 1.09, 3.29, 3.04, d.soft, { stroke: d.paper });
  for (let rib = 0; rib < 8; rib++) {
    const y = 1.34 + rib * 0.35;
    rule(slide, 1.0, y, 4.21, y, d.accent, 0.65);
  }
  shape(slide, 2.24, 3.67, 0.75, 0.15, d.accent);
  metric(slide, s, 1.01, 4.43, 3.19, d.paper, d.paper, "Occupied unit ledger", { align: "center", size: 37 });
  heading(slide, s, 5.76, 0.64, 6.75, d.dark, d.accent, { size: cover ? 48 : 37 });
  s.points.forEach((item, index) => {
    const y = 3.49 + index * 1.48;
    rule(slide, 5.77, y - 0.1, 12.54, y - 0.1, d.accent, 0.6);
    point(slide, item, 5.81, y, 6.6, d.dark, d.accent);
  });
  return d.dark;
}

function dispatch(slide, d, s, cover) {
  heading(slide, s, 0.76, 0.65, 11.78, white, d.accent, { size: cover ? 42 : 41 });
  shape(slide, 0.81, 3.28, 5.02, 1.83, d.soft);
  shape(slide, 7.45, 4.42, 5.02, 1.83, d.soft);
  shape(slide, 5.93, 4.11, 1.4, 1.12, d.accent, { type: "chevron" });
  point(slide, s.points[0], 1.12, 3.63, 4.42, white, d.accent);
  point(slide, s.points[1], 7.76, 4.76, 4.42, white, d.accent);
  metric(slide, s, 0.82, 5.48, 5.04, white, d.accent, "Field service dispatch", { size: 36 });
  return white;
}

function audio(slide, d, s, cover) {
  heading(slide, s, 0.74, 0.5, 11.85, d.dark, d.accent, { size: cover ? 44 : 39, align: "center" });
  shape(slide, 0.72, 3.25, 11.89, 1.53, d.dark);
  const levels = [0.21, 0.32, 0.46, 0.91, 0.61, 0.31, 0.49, 0.82, 0.58, 0.97, 0.78, 0.35, 0.19, 0.42, 0.68, 0.35, 0.57, 0.88, 0.45, 0.22];
  levels.forEach((height, index) => {
    const x = 1.06 + index * 0.56;
    rule(slide, x, 4.01 - height / 2, x, 4.01 + height / 2, d.soft, 4);
  });
  if (s.stat) {
    shape(slide, 8.4, 3.34, 4.04, 1.33, d.dark);
    metric(slide, s, 8.58, 3.48, 3.57, white, d.soft, "Cue log", { align: "right", size: 33 });
  }
  point(slide, s.points[0], 0.82, 5.18, 5.55, d.dark, d.accent);
  rule(slide, 6.65, 5.21, 6.65, 6.51, d.accent, 0.8);
  point(slide, s.points[1], 6.97, 5.18, 5.54, d.dark, d.accent);
  return d.dark;
}

function theater(slide, d, s, cover) {
  shape(slide, 0.58, 0.53, 12.17, 5.93, null, { stroke: d.accent, weight: 1.2 });
  heading(slide, s, 0.98, 0.86, 11.37, white, d.accent, {
    size: cover ? 51 : 38, fontFace: "Georgia", align: "center", titleHeight: 1.04,
  });
  shape(slide, 0.97, 3.54, 11.39, 2.5, d.soft);
  for (const x of [0.96, 12.14]) {
    shape(slide, x, 4.63, 0.23, 0.33, d.paper, { type: "ellipse" });
  }
  rule(slide, 8.72, 3.55, 8.72, 6.03, d.accent, 1.3, "dash");
  point(slide, s.points[0], 1.34, 4.02, 3.49, white, d.accent, { size: 20 });
  point(slide, s.points[1], 5.01, 4.02, 3.42, white, d.accent, { size: 20 });
  metric(slide, s, 8.95, 4.04, 3.11, white, d.accent, "Opening night", { size: 34 });
  for (let bar = 0; bar < 21; bar++) {
    const x = 9.03 + bar * 0.134;
    rule(slide, x, 5.37, x, 5.72, d.accent, bar % 3 === 0 ? 2.6 : 0.75);
  }
  return d.accent;
}

function archive(slide, d, s, cover) {
  shape(slide, 7.87, 0.73, 4.14, 5.3, d.dark);
  shape(slide, 8.19, 1.02, 4.14, 5.29, d.accent);
  shape(slide, 8.51, 1.33, 4.14, 5.28, d.soft, { stroke: d.accent });
  shape(slide, 11.47, 1.33, 0.59, 0.66, d.accent);
  label(slide, "Accession record", 8.88, 2.12, 3.46, d.accent);
  for (let row = 0; row < 6; row++) {
    const y = 2.62 + row * 0.24;
    rule(slide, 8.9, y, row === 5 ? 11.12 : 12.08, y, d.accent, 0.7);
  }
  metric(slide, s, 8.87, 4.49, 3.44, d.dark, d.accent, "Capture and review", { size: 33 });
  heading(slide, s, 0.72, 0.7, 6.68, d.dark, d.accent, { size: cover ? 45 : 36, fontFace: "Georgia" });
  s.points.forEach((item, index) => {
    const y = 3.61 + index * 1.46;
    shape(slide, 0.73, y + 0.1, 0.16, 0.16, d.accent);
    point(slide, item, 1.0, y, 6.26, d.dark, d.accent);
  });
  return d.dark;
}

function quote(slide, d, s, cover) {
  shape(slide, 0, 0, W, 3.14, d.dark);
  heading(slide, s, 0.73, 0.49, 11.74, white, "A9CDFB", { size: cover ? 40 : 41, titleHeight: 1.24 });
  shape(slide, 0.72, 3.56, 11.89, 2.82, d.soft);
  const columns = [1.0, 5.03];
  s.points.forEach((item, index) => {
    shape(slide, columns[index], 3.85, 0.44, 0.12, d.accent);
    point(slide, item, columns[index], 4.33, 3.49, d.dark, d.accent);
  });
  rule(slide, 4.64, 3.85, 4.64, 6.04, d.accent, 0.75);
  rule(slide, 8.7, 3.85, 8.7, 6.04, d.accent, 0.75);
  metric(slide, s, 8.99, 4.34, 3.28, d.dark, d.accent, "Cohort review", { size: 41 });
  return d.dark;
}

function soil(slide, d, s, cover) {
  heading(slide, s, 0.73, 0.57, 11.79, d.dark, d.accent, { size: cover ? 54 : 39, titleHeight: 1.02 });
  shape(slide, 0, 3.12, W, 3.55, d.soft);
  for (const [index, x] of [5.12, 6.99].entries()) {
    shape(slide, x, 3.79, 1.24, 1.67, d.paper, { stroke: d.accent, weight: 1.25 });
    const top = index === 0 ? 4.5 : 4.76;
    shape(slide, x + 0.1, top, 1.04, 5.35 - top, index === 0 ? "C98C55" : "9C6348");
    rule(slide, x - 0.11, 3.81, x + 1.34, 3.81, d.accent, 2.15);
    shape(slide, x + 0.55, 5.54, 0.13, 0.23, "367A8B", { type: "ellipse" });
  }
  point(slide, s.points[0], 0.81, 3.97, 3.75, d.dark, d.accent);
  point(slide, s.points[1], 8.8, 3.97, 3.71, d.dark, d.accent);
  if (s.stat) {
    text(slide, s.stat + "   •   " + s.statLabel, 4.2, 5.92, 4.95, 0.36, 16, d.accent, { bold: true, align: "center" });
  } else {
    label(slide, "Side-by-side drainage test", 4.15, 6.01, 5.04, d.accent, { align: "center" });
  }
  return d.dark;
}

function noise(slide, d, s, cover) {
  shape(slide, 0.63, 0.57, 6.47, 5.88, d.soft);
  for (const x of [1.07, 1.95, 3.18, 4.48, 5.57, 6.63]) {
    rule(slide, x, 0.91, x, 5.05, "788F78", 0.6);
  }
  for (const y of [0.98, 1.81, 2.56, 3.67, 4.65, 5.05]) {
    rule(slide, 1.06, y, 6.68, y, "788F78", 0.6);
  }
  rule(slide, 1.1, 4.64, 6.58, 1.22, d.accent, 2);
  for (const [x, y] of [[2.66, 3.67], [4.26, 2.67], [5.82, 1.68]]) {
    shape(slide, x - 0.13, y - 0.13, 0.26, 0.26, d.accent, { type: "ellipse" });
  }
  shape(slide, 0.99, 5.16, 5.75, 1.14, d.paper);
  metric(slide, s, 1.18, 5.27, 5.35, white, d.accent, "Schematic observation map", { size: 33 });
  heading(slide, s, 7.49, 0.65, 5.11, white, d.accent, {
    size: cover ? 35 : 31, fontFace: "Georgia", titleHeight: 1.53,
  });
  s.points.forEach((item, index) => point(slide, item, 7.54, 3.79 + index * 1.41, 5.01, white, d.accent));
  return d.accent;
}

function dental(slide, d, s, cover) {
  shape(slide, 0, 0, 0.23, 6.67, d.accent);
  heading(slide, s, 0.74, 0.61, 11.76, d.dark, d.accent, { size: cover ? 42 : 38, titleHeight: 1.2 });
  const placements = [{ x: 0.75, y: 3.2 }, { x: 7.12, y: 3.94 }];
  s.points.forEach((item, index) => {
    const { x, y } = placements[index];
    shape(slide, x, y, 5.46, 1.82, index === 0 ? d.soft : white, { stroke: d.accent, weight: 0.9 });
    shape(slide, x + (index === 0 ? 0.44 : 4.75), y + 1.55, 0.36, 0.45, d.accent, { type: "triangle", rotate: 180 });
    point(slide, item, x + 0.29, y + 0.26, 4.85, d.dark, d.accent);
  });
  if (s.stat) {
    text(slide, s.stat + "   •   " + s.statLabel, 0.77, 5.55, 5.99, 0.45, 18, d.accent, { bold: true });
  }
  label(slide, "Fictional teaching case", 0.78, 6.27, 11.85, d.accent);
  return d.dark;
}

function tiles(slide, d, s, cover) {
  heading(slide, s, 0.73, 0.59, 11.81, white, d.accent, { size: cover ? 42 : 39, titleHeight: 1.24 });
  const fills = ["607A76", "BD9E68", "3D6574", "98B5A4"];
  for (const [panel, x] of [0.83, 3.52].entries()) {
    const y = 3.46;
    shape(slide, x, y, 2.46, 2.83, d.soft, { stroke: d.accent, weight: 0.7 });
    label(slide, panel ? "Later tile" : "Earlier tile", x + 0.16, y + 0.11, 2.13, d.accent);
    for (let row = 0; row < 3; row++) {
      for (let column = 0; column < 3; column++) {
        const changed = panel && row === 1 && column === 1;
        shape(slide, x + 0.22 + column * 0.67, y + 0.53 + row * 0.67, 0.63, 0.63,
          changed ? "D9E6A2" : fills[(row * 2 + column) % fills.length]);
      }
    }
  }
  s.points.forEach((item, index) => point(slide, item, 6.3, 3.37 + index * 1.19, 6.19, white, d.accent));
  if (s.stat) text(slide, s.stat + "   •   " + s.statLabel, 6.3, 5.95, 6.11, 0.42, 18, d.accent, { bold: true });
  return d.accent;
}

function carton(slide, d, s, cover) {
  shape(slide, 0.57, 0.57, 12.19, 5.94, null, { stroke: d.accent, weight: 0.75 });
  heading(slide, s, 0.86, 0.77, 6.24, d.dark, d.accent, { size: cover ? 44 : 34, fontFace: "Georgia" });
  s.points.forEach((item, index) => point(slide, item, 0.9, 3.5 + index * 1.36, 6.17, d.dark, d.accent));
  for (const [x, y, w, h] of [[9.0, 1.28, 1.62, 1.07], [7.97, 2.35, 1.03, 1.81], [9.0, 2.35, 1.62, 1.81], [10.62, 2.35, 1.03, 1.81], [9.0, 4.16, 1.62, 0.83]]) {
    shape(slide, x, y, w, h, d.soft, { stroke: d.accent, weight: 1.25 });
  }
  rule(slide, 9.0, 2.45, 9.0, 4.05, d.accent, 1.3, "dash");
  rule(slide, 10.62, 2.45, 10.62, 4.05, d.accent, 1.3, "dash");
  shape(slide, 9.38, 2.87, 0.86, 0.72, d.accent, { type: "diamond" });
  metric(slide, s, 7.72, 5.13, 4.17, d.dark, d.accent, "Editable panel study", { align: "center", size: 35 });
  return d.dark;
}

function docs(slide, d, s) {
  heading(slide, s, 0.75, 0.55, 11.86, d.dark, d.accent, { size: 39, titleHeight: 1.24 });
  const shelf = [
    { x: 0.76, w: 4.45, label: "Quickstarts" },
    { x: 5.4, w: 4.45, label: "API reference" },
  ];
  shelf.forEach(({ x, w, label: tab }, index) => {
    shape(slide, x, 3.29, 2.29, 0.44, d.accent);
    label(slide, tab, x + 0.15, 3.37, 2.04, white);
    shape(slide, x, 3.73, w, 2.58, d.soft);
    point(slide, s.points[index], x + 0.26, 4.29, w - 0.52, d.dark, d.accent);
    rule(slide, x + 0.28, 5.92, x + w - 0.28, 5.92, d.accent, 0.7);
  });
  shape(slide, 10.06, 3.73, 2.5, 2.58, d.dark);
  metric(slide, s, 10.23, 4.27, 2.16, white, d.soft, "Release gate", { size: 28, align: "center" });
  shape(slide, 11.12, 5.72, 0.35, 0.35, d.soft, { type: "diamond" });
  return d.dark;
}

const layouts = { storage, dispatch, audio, theater, archive, quote, soil, noise, dental, tiles, carton, docs };

for (const deck of seeds) {
  const presentation = new PptxGenJS();
  presentation.layout = "LAYOUT_WIDE";
  presentation.title = deck.shortName;
  presentation.author = "FreeAIPPT";
  presentation.subject = deck.category;
  presentation.lang = "en-US";
  const [eyebrow, title, body] = deck.cover;
  const cover = { eyebrow, title, body, points: deck.coverLabels.map((label) => [label, ""]) };
  [cover, ...deck.story].forEach((content, index) => {
    const slide = presentation.addSlide();
    slide.background = { color: deck.paper };
    const ink = layouts[deck.style](slide, deck, content, index === 0);
    footer(slide, index + 1, ink);
  });
  await presentation.writeFile({ fileName: fileURLToPath(new URL(deck.slug + ".pptx", output)) });
}
