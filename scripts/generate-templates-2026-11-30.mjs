import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const seeds = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-11-30.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
await fs.mkdir(output, { recursive: true });

const width = 13.333333;
const white = "FFFFFF";

function shape(slide, x, y, w, h, color, type = "rect", options = {}) {
  slide.addShape(type, { x, y, w, h, fill: { color }, line: { transparency: 100 }, ...options });
}

function line(slide, x1, y1, x2, y2, color, weight = 1) {
  slide.addShape("line", {
    x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
    flipV: (x2 - x1) * (y2 - y1) < 0, line: { color, width: weight },
  });
}

function ring(slide, x, y, w, h, color, weight = 2) {
  shape(slide, x, y, w, h, color, "ellipse", { fill: { color, transparency: 100 }, line: { color, width: weight } });
}

function text(slide, value, x, y, w, h, size, color, options = {}) {
  slide.addText(value, { x, y, w, h, fontSize: size, color, fontFace: "Aptos", margin: 0, valign: "mid", ...options });
}

function label(slide, value, x, y, w, color) {
  text(slide, value.toUpperCase(), x, y, w, 0.24, 10, color, { bold: true, charSpacing: 1.12 });
}

function heading(slide, info, x, y, w, ink, accent, { cover = false, size, font = "Aptos Display" } = {}) {
  label(slide, info.eyebrow, x, y, w, accent);
  const titleHeight = cover ? 1.94 : 1.03;
  text(slide, info.title, x, y + 0.35, w, titleHeight, size ?? (cover ? 48 : 34), ink, { bold: true, fontFace: font });
  text(slide, info.body, x, y + 0.38 + titleHeight, w, cover ? 0.78 : 0.64, cover ? 19 : 16, ink);
}

function entry(slide, [title, body], x, y, w, ink, accent, { size = 21, bodySize = 16 } = {}) {
  text(slide, title, x, y, w, 0.48, size, accent, { bold: true });
  text(slide, body, x, y + 0.5, w, 0.61, bodySize, ink);
}

function rows(slide, points, x, y, w, step, ink, accent) {
  points.forEach(([title, body], index) => {
    const top = y + index * step;
    const titleWidth = w * 0.32;
    line(slide, x, top, x + w, top, accent, 0.65);
    text(slide, title, x + 0.05, top + 0.12, titleWidth - 0.1, 0.51, 17.5, accent, { bold: true });
    text(slide, body, x + titleWidth + 0.13, top + 0.09, w - titleWidth - 0.17, 0.6, 15, ink);
  });
}

function footer(slide, page, ink) {
  line(slide, 0.68, 6.89, 12.66, 6.89, ink, 0.5);
  text(slide, "FREEAIPPT", 0.68, 7.02, 1.65, 0.18, 9, ink, { bold: true, charSpacing: 0.95 });
  text(slide, "* Illustrative values", 8.86, 7.02, 2.57, 0.18, 9, ink, { align: "right" });
  text(slide, String(page).padStart(2, "0") + " / 08", 11.56, 7.02, 1.1, 0.18, 9, ink, { align: "right", bold: true });
}

function wheel(slide, d, s, page) {
  shape(slide, 8.61, 0, width - 8.61, 6.68, d.soft);
  const cx = 10.93;
  const cy = 3.03;
  ring(slide, cx - 1.78, cy - 1.78, 3.56, 3.56, d.accent, 4);
  ring(slide, cx - 1.62, cy - 1.62, 3.24, 3.24, d.accent, 1);
  for (let index = 0; index < 12; index += 1) {
    const angle = index * Math.PI / 6;
    line(slide, cx, cy, cx + Math.cos(angle) * 1.59, cy + Math.sin(angle) * 1.59, d.accent, 0.8);
  }
  shape(slide, cx - 0.17, cy - 0.17, 0.34, 0.34, d.accent, "ellipse");
  label(slide, page === 1 ? "FLEET OPERATIONS" : s.eyebrow, 9.18, 5.39, 3.6, d.accent);
  heading(slide, s, 0.69, page === 1 ? 1.22 : 0.55, 7.52, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 50 : 36 });
  if (page === 1) rows(slide, s.points, 0.73, 5.02, 7.38, 0.51, d.dark, d.accent);
  else rows(slide, s.points, 0.73, 3.43, 7.38, 0.91, d.dark, d.accent);
}

function match(slide, d, s, page) {
  shape(slide, 0.58, 0.57, 5.53, 5.97, d.soft, "roundRect", { radius: 0.16 });
  heading(slide, s, 0.97, page === 1 ? 1.72 : 1.44, 4.72, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 38 : 31 });
  line(slide, 7.12, 1.32, 7.12, 5.58, d.accent, 2.5);
  s.points.forEach((point, index) => {
    const y = 0.83 + 1.92 * index;
    shape(slide, 6.87, y + 0.22, 0.52, 0.52, d.accent, "ellipse");
    shape(slide, 7.6, y, 5.06, 1.41, index === 1 ? d.dark : d.soft, "roundRect", { radius: 0.14 });
    const darkCard = index === 1;
    entry(slide, point, 7.9, y + 0.1, 4.42, darkCard ? d.paper : d.dark, darkCard ? d.soft : d.accent);
  });
}

function stator(slide, d, s, page) {
  shape(slide, 0, 0, width, 0.21, d.accent);
  shape(slide, 0.69, 0.63, 4.23, 5.87, d.dark);
  const cx = 2.805;
  const cy = 3.46;
  for (const diameter of [3.22, 2.89, 1.69, 1.42]) {
    ring(slide, cx - diameter / 2, cy - diameter / 2, diameter, diameter, d.soft, diameter > 2 ? 1.35 : 2.25);
  }
  for (let index = 0; index < 8; index += 1) {
    const angle = index * Math.PI / 4;
    const px = Math.cos(angle);
    const py = Math.sin(angle);
    line(slide, cx + 0.91 * px, cy + 0.91 * py, cx + 1.39 * px, cy + 1.39 * py, "CE7D4B", 6);
  }
  label(slide, "WORKSHOP RECORD", 1.01, 0.96, 3.63, d.soft);
  heading(slide, s, 5.45, 0.72, 7.07, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 46 : 35 });
  rows(slide, s.points, 5.5, page === 1 ? 4.63 : 3.57, 7.02, page === 1 ? 0.56 : 0.87, d.dark, d.accent);
}

function lantern(slide, d, s, page) {
  heading(slide, s, 0.71, 0.62, 11.95, d.paper, d.accent, { cover: page === 1, size: page === 1 ? 54 : 38 });
  const cable = page === 1 ? 4.82 : 3.59;
  line(slide, 0.71, cable, 12.62, cable, d.accent, 1.25);
  s.points.forEach((point, index) => {
    const x = 0.72 + 4.04 * index;
    const y = cable + 0.53 + index * 0.18;
    line(slide, x + 0.48, cable, x + 0.48, y + 0.14, d.accent, 1.6);
    shape(slide, x + 0.23, y - 0.04, 0.5, 0.34, d.accent, "ellipse");
    shape(slide, x, y + 0.37, 3.84, page === 1 ? 0.68 : 1.71, d.soft);
    if (page === 1) text(slide, point[0], x + 0.2, y + 0.47, 3.44, 0.42, 21, d.paper, { bold: true });
    else entry(slide, point, x + 0.19, y + 0.5, 3.49, d.paper, d.accent, { size: 19, bodySize: 15.5 });
  });
  return d.paper;
}

function route(slide, d, s, page) {
  heading(slide, s, 0.75, 0.59, page === 1 ? 8.15 : 11.8, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 52 : 36 });
  shape(slide, 0.72, 3.75, 11.89, 2.81, d.soft);
  const stops = [{ x: 1.03, y: 4.77 }, { x: 5.02, y: 4.34 }, { x: 9.02, y: 3.99 }];
  stops.forEach(({ x, y }, index) => {
    if (index < stops.length - 1) {
      const next = stops[index + 1];
      line(slide, x + 0.15, y, next.x + 0.15, next.y, d.accent, 3.2);
    }
  });
  stops.forEach(({ x, y }, index) => {
    shape(slide, x, y - 0.15, 0.3, 0.3, d.accent, "ellipse");
    shape(slide, x + 0.08, y - 0.07, 0.14, 0.14, white, "ellipse");
    entry(slide, s.points[index], x, y + 0.28, 3.3, d.dark, d.accent, { size: 19, bodySize: 15.5 });
  });
}

function matrix(slide, d, s, page) {
  heading(slide, s, 0.73, page === 1 ? 0.87 : 0.48, 11.88, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 53 : 37 });
  const top = page === 1 ? 4.48 : 3.14;
  shape(slide, 0.72, top, 11.9, 0.43, d.dark);
  label(slide, "COVERAGE REGISTER", 0.99, top + 0.095, 8.6, d.paper);
  s.points.forEach(([title, body], index) => {
    const y = top + 0.43 + index * (page === 1 ? 0.48 : 0.88);
    const h = page === 1 ? 0.48 : 0.88;
    shape(slide, 0.72, y, 11.9, h, index === 1 ? "FBEDDC" : d.soft);
    [1, 2, 3].forEach(mark => {
      shape(slide, 0.96 + (mark - 1) * 0.29, y + h / 2 - 0.08, 0.15, 0.15, mark <= 3 - index ? d.accent : d.paper);
    });
    text(slide, title, 2.06, y + 0.05, 3.56, h - 0.11, 20, d.dark, { bold: true });
    text(slide, body, 5.87, y + 0.05, 6.36, h - 0.11, 16, d.dark);
  });
}

function circuitDiagram(slide, x, y, w, h, color, open) {
  const middle = x + w * 0.51;
  const left = x + w * 0.17;
  const right = x + w * 0.85;
  const bulb = y + h * 0.36;
  const base = y + h * 0.83;
  line(slide, left, bulb, middle - 0.35, bulb, color, 2.5);
  ring(slide, middle - 0.35, bulb - 0.35, 0.7, 0.7, color, 2.5);
  line(slide, middle - 0.2, bulb - 0.19, middle + 0.2, bulb + 0.19, color, 1.5);
  line(slide, middle - 0.2, bulb + 0.19, middle + 0.2, bulb - 0.19, color, 1.5);
  line(slide, middle + 0.35, bulb, right, bulb, color, 2.5);
  const sourceY = (bulb + base) / 2;
  line(slide, left, bulb, left, sourceY - 0.12, color, 2.5);
  line(slide, left - 0.24, sourceY - 0.12, left + 0.24, sourceY - 0.12, color, 2.5);
  line(slide, left - 0.14, sourceY + 0.12, left + 0.14, sourceY + 0.12, color, 2.5);
  line(slide, left, sourceY + 0.12, left, base, color, 2.5);
  line(slide, right, bulb, right, base, color, 2.5);
  line(slide, left, base, middle - 0.33, base, color, 2.5);
  line(slide, middle + 0.33, base, right, base, color, 2.5);
  line(slide, middle - 0.33, base, open ? middle + 0.14 : middle + 0.33, open ? base - 0.36 : base, color, 2.5);
}

function circuit(slide, d, s, page) {
  heading(slide, s, 0.73, page === 1 ? 0.98 : 0.55, 6.68, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 48 : 31 });
  const x = 7.78;
  const w = 4.84;
  for (const [index, title] of ["CLOSED PATH", "OPEN PATH"].entries()) {
    const y = 0.7 + 2.98 * index;
    const color = index === 0 ? d.dark : d.accent;
    shape(slide, x, y, w, 2.72, index === 0 ? d.soft : "EDF5FF");
    label(slide, title, x + 0.27, y + 0.27, w - 0.54, color);
    circuitDiagram(slide, x + 0.27, y + 0.54, w - 0.54, 1.91, color, index === 1);
  }
  rows(slide, s.points, 0.73, page === 1 ? 4.84 : 3.31, 6.67, page === 1 ? 0.52 : 1.0, d.dark, d.accent);
}

function fieldnotes(slide, d, s, page) {
  shape(slide, 0.72, 0.57, 12, 6.05, "FFFCF7");
  shape(slide, 0.72, 0.57, 3.8, 6.05, d.soft);
  line(slide, 4.58, 0.58, 4.58, 6.61, d.accent, 1.2);
  label(slide, s.eyebrow, 0.98, 0.98, 3.22, d.accent);
  text(slide, s.title, 0.98, 1.38, 3.22, 2.04, page === 1 ? 33 : 26, d.dark,
    { fontFace: "Georgia", bold: true, valign: "top" });
  text(slide, s.body, 0.98, 3.62, 3.22, 1.48, 16, d.dark, { valign: "top" });
  s.points.forEach((point, index) => {
    const y = 0.97 + 1.71 * index;
    line(slide, 5.13, y, 12.26, y, d.accent, 0.5);
    shape(slide, 5.17, y + 0.28, 0.1, 0.38, d.accent);
    entry(slide, point, 5.54, y + 0.19, 6.62, d.dark, d.accent, { size: 23 });
    line(slide, 5.54, y + 1.4, 12.25, y + 1.4, "E6DAD0", 0.5);
  });
}

function clipboard(slide, d, s, page) {
  shape(slide, 0, 0, width, 0.22, d.accent);
  heading(slide, s, 0.77, 0.55, page === 1 ? 10.4 : 11.81, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 50 : 37 });
  const top = page === 1 ? 4.13 : 3.05;
  shape(slide, 0.74, top, 11.87, 6.57 - top, d.soft);
  shape(slide, 5.6, top - 0.19, 2.12, 0.39, d.accent, "roundRect", { radius: 0.1 });
  s.points.forEach((point, index) => {
    const x = 1.0 + (index % 2) * 5.72;
    const y = top + 0.42 + Math.floor(index / 2) * (page === 1 ? 0.78 : 1.45);
    const w = index === 2 ? 11.35 : 5.63;
    shape(slide, x, y, w, page === 1 ? 0.62 : 1.31, white);
    if (page === 1) text(slide, point[0], x + 0.19, y + 0.08, w - 0.38, 0.44, 20, d.accent, { bold: true });
    else entry(slide, point, x + 0.18, y + 0.07, w - 0.38, d.dark, d.accent);
  });
}

function viewport(slide, d, s, page) {
  const border = page === 1 ? 0.67 : 0.48;
  for (const x of [0.69, 12.07]) {
    for (const y of [border, 6.62 - border]) {
      shape(slide, x, y, 0.57, 0.035, d.accent);
      shape(slide, x < 1 ? x : x + 0.54, y < 2 ? y : y - 0.46, 0.035, 0.5, d.accent);
    }
  }
  heading(slide, s, 1.02, page === 1 ? 1.08 : 0.99, 7.91, d.paper, d.accent, { cover: page === 1, size: page === 1 ? 47 : 34 });
  shape(slide, 9.21, 1.01, 2.9, 2.06, d.soft);
  ring(slide, 9.89, 1.29, 1.55, 1.44, d.accent, 1.75);
  line(slide, 10.19, 2.0, 11.15, 2.0, d.accent, 1);
  line(slide, 10.67, 1.58, 10.67, 2.43, d.accent, 1);
  s.points.forEach((point, index) => {
    const x = 1.02 + 3.77 * index;
    const y = page === 1 ? 4.97 : 3.95;
    line(slide, x, y, x + 3.52, y, d.accent, 1.15);
    entry(slide, point, x + 0.03, y + 0.24, 3.42, d.paper, d.accent, { size: 19, bodySize: 15 });
  });
  return d.paper;
}

function botanical(slide, d, s, page) {
  shape(slide, 0.69, 0.62, 4.54, 5.94, d.soft);
  const stemX = 2.89;
  line(slide, stemX, 1.23, stemX, 5.89, d.accent, 2);
  [1.53, 2.34, 3.15, 3.96, 4.77].forEach((y, index) => {
    const left = index % 2 === 0;
    shape(slide, left ? 1.4 : 2.87, y, 1.59, 0.63, d.accent, "ellipse", { rotate: left ? 31 : 329 });
    line(slide, stemX, y + 0.67, left ? 1.66 : 4.14, y + 0.28, d.soft, 1.1);
  });
  label(slide, "ILLUSTRATIVE STUDY", 0.98, 6.12, 3.37, d.accent);
  heading(slide, s, 5.75, page === 1 ? 0.75 : 0.55, 6.8, d.dark, d.accent, { cover: page === 1, size: page === 1 ? 45 : 32, font: "Georgia" });
  rows(slide, s.points, 5.75, page === 1 ? 4.64 : 3.3, 6.75, page === 1 ? 0.55 : 0.98, d.dark, d.accent);
}

function brackets(slide, d, s, page) {
  const cover = page === 1;
  shape(slide, 0, 0, width, cover ? 4.23 : 3.05, d.dark);
  heading(slide, s, 0.74, 0.52, 10.37, d.paper, d.accent, { cover, size: cover ? 50 : 37 });
  const y = cover ? 4.58 : 3.39;
  s.points.forEach((point, index) => {
    const x = 0.73 + 4.06 * index;
    const top = y + 0.22 * index;
    shape(slide, x, top, 3.78, cover ? 0.96 : 2.4, index === 1 ? "DCE9F6" : "E6E8F3");
    for (const side of [x + 0.13, x + 3.57]) {
      shape(slide, side, top + 0.18, 0.07, 0.39, d.soft);
      shape(slide, side - 0.04, top + 0.16, 0.15, 0.06, d.soft);
      shape(slide, side - 0.04, top + 0.56, 0.15, 0.06, d.soft);
    }
    entry(slide, point, x + 0.34, top + (cover ? 0.17 : 0.47), 3.07, d.dark, d.dark, { size: 19, bodySize: 15 });
  });
}

const designs = { wheel, match, stator, lantern, route, matrix, circuit, fieldnotes, clipboard, viewport, botanical, brackets };
const darkDesigns = new Set(["lantern", "viewport"]);

for (const deck of seeds) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = deck.description;
  pptx.theme = { headFontFace: "Aptos Display", bodyFontFace: "Aptos", lang: "en-US" };

  const [eyebrow, title, body] = deck.cover;
  const cover = { eyebrow, title, body, points: deck.coverLabels.map((value) => [value, ""]) };
  [cover, ...deck.story].forEach((info, index) => {
    const slide = pptx.addSlide();
    slide.background = { color: darkDesigns.has(deck.style) ? deck.dark : deck.paper };
    const ink = designs[deck.style](slide, deck, info, index + 1) ?? deck.dark;
    footer(slide, index + 1, ink);
  });

  await pptx.writeFile({ fileName: fileURLToPath(new URL(deck.slug + ".pptx", output)), compression: true });
  console.log("Created " + deck.slug + ".pptx");
}
