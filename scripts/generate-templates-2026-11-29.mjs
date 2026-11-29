import fs from "node:fs/promises";
import PptxGenJS from "pptxgenjs";

const seeds = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-11-29.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
await fs.mkdir(output, { recursive: true });

const width = 13.333;

function box(slide, x, y, w, h, color, type = "rect") {
  slide.addShape(type, { x, y, w, h, fill: { color }, line: { transparency: 100 } });
}

function text(slide, value, x, y, w, h, fontSize, color, options = {}) {
  slide.addText(value, { x, y, w, h, color, fontSize, fontFace: "Aptos", margin: 0, valign: "mid", ...options });
}

function label(slide, value, x, y, w, color) {
  text(slide, value.toUpperCase(), x, y, w, 0.26, 10.5, color, { bold: true, charSpacing: 1.35 });
}

function item(slide, [heading, body], x, y, w, ink, accent, size = 22) {
  text(slide, heading, x, y, w, 0.56, size, accent, { bold: true });
  text(slide, body, x, y + 0.62, w, 0.72, 16, ink);
}

function intro(slide, info, x, y, w, ink, accent, size = 36) {
  label(slide, info.eyebrow, x, y, w, accent);
  text(slide, info.title, x, y + 0.37, w, 1.12, size, ink, { bold: true, fontFace: "Aptos Display" });
  text(slide, info.body, x, y + 1.59, w, 0.75, 17, ink);
}

function cover(slide, deck, x, y, w, ink, accent, size = 49) {
  label(slide, deck.cover[0], x, y, w, accent);
  text(slide, deck.cover[1], x, y + 0.5, w, 2.14, size, ink, { fontFace: "Aptos Display", bold: true });
  text(slide, deck.cover[2], x, y + 2.8, w, 0.9, 18, ink);
}

function footer(slide, deck, page, ink) {
  box(slide, 0.65, 6.9, 12.03, 0.014, ink);
  text(slide, deck.shortName, 0.65, 7.01, 5.7, 0.23, 9.5, ink, { bold: true });
  text(slide, "* ILLUSTRATIVE VALUES  /  FREEAIPPT", 6.48, 7.01, 4.9, 0.23, 9.5, ink, { align: "right" });
  text(slide, String(page).padStart(2, "0") + " / 08", 11.63, 7.01, 1.05, 0.23, 10, ink, { align: "right", bold: true });
}

function booking(slide, d, info) {
  const { dark, accent, soft, paper } = d;
  const gridTop = info ? 3.23 : 3.84;
  box(slide, 0.7, gridTop, 11.96, 6.52 - gridTop, soft);
  if (info) {
    intro(slide, info, 0.71, 0.55, 11.92, dark, accent, 39);
  } else {
    label(slide, d.cover[0], 0.71, 0.64, 11.92, accent);
    text(slide, d.cover[1], 0.71, 1.12, 11.92, 1.63, 47, dark, { bold: true, fontFace: "Aptos Display" });
    text(slide, d.cover[2], 0.72, 2.91, 11.92, 0.62, 18, dark);
  }

  const rows = info ? info.points : d.coverLabels.map((heading, i) => [
    heading, ["Before the visit", "During the visit", "After the visit"][i],
  ]);
  const stages = ["BOOKING", "STATION", "REVIEW"];
  for (const offset of [0.68, 1.23, 1.8, 2.36]) {
    if (gridTop + offset < 6.51) box(slide, 0.7, gridTop + offset, 11.96, 0.016, paper);
  }
  rows.forEach((entry, i) => {
    const x = 0.7 + i * 3.99;
    if (i > 0) box(slide, x, gridTop, 0.022, 6.52 - gridTop, paper);
    label(slide, stages[i], x + 0.19, gridTop + 0.18, 3.61, accent);
    const y = gridTop + 0.85;
    const fill = i === 1 ? accent : paper;
    const ink = i === 1 ? paper : dark;
    box(slide, x + 0.22, y, 3.54, 1.61, fill);
    item(slide, entry, x + 0.42, y + 0.07, 3.13, ink, i === 1 ? paper : accent, 20);
  });
}

function aisle(slide, d, info) {
  const { dark, accent, soft, paper } = d;
  slide.background = { color: dark };
  for (const x of [8.52, 9.92, 11.32]) {
    for (const y of [0.68, 1.03, 1.38, 1.73, 2.08]) {
      box(slide, x, y, 1.18, 0.21, soft);
    }
  }
  box(slide, 8.51, 2.55, 4.01, 0.27, accent, "rightArrow");
  if (info) intro(slide, info, 0.7, 0.64, 7.39, paper, accent, 38);
  else cover(slide, d, 0.7, 0.8, 7.42, paper, accent, 49);
  const rowY = info ? 3.5 : 5.3;
  const rows = info ? info.points : d.coverLabels.map(t => [t, ""]);
  rows.forEach((entry, i) => {
    const x = 0.7 + 4.08 * i;
    box(slide, x, rowY + i * 0.17, 3.83, info ? 2.12 : 0.83, i === 2 ? accent : soft);
    item(slide, entry, x + 0.23, rowY + i * 0.17 + 0.12, 3.35, i === 2 ? dark : paper, i === 2 ? dark : accent, 21);
  });
}

function inspection(slide, d, info) {
  const { dark, accent, soft, paper } = d;
  box(slide, 0, 0, width, 3.03, dark);
  if (info) intro(slide, info, 0.68, 0.29, 11.98, paper, soft, 38);
  else {
    label(slide, d.cover[0], 0.68, 0.41, 11.98, soft);
    text(slide, d.cover[1], 0.68, 0.93, 11.98, 1.55, 46, paper, { bold: true });
    text(slide, d.cover[2], 0.69, 3.2, 11.98, 0.65, 20, dark);
  }
  const rows = info ? info.points : d.coverLabels.map((t, i) => [t, ["Service agreement", "Inspection record", "Client sign-off"][i]]);
  rows.forEach(([heading, body], i) => {
    const y = (info ? 3.24 : 4.04) + i * (info ? 1.03 : 0.79);
    box(slide, 0.69, y, 11.98, info ? 0.88 : 0.67, i % 2 ? paper : soft);
    box(slide, 0.82, y + 0.22, 0.23, 0.23, accent);
    text(slide, heading, 1.23, y + 0.08, 3.86, 0.56, 22, dark, { bold: true });
    text(slide, body, 5.45, y + 0.05, 6.89, 0.62, 17, dark);
  });
}

function book(slide, d, info) {
  const { dark, accent, soft, paper } = d;
  box(slide, 6.48, 0.57, 0.015, 5.99, accent);
  if (info) {
    label(slide, info.eyebrow, 0.69, 0.85, 5.42, accent);
    text(slide, info.title, 0.69, 1.23, 5.42, 1.67, 31, dark, { fontFace: "Aptos Display", bold: true, valign: "top" });
    text(slide, info.body, 0.69, 3.04, 5.42, 0.74, 17, dark, { valign: "top" });
    box(slide, 0.69, 4.23, 5.38, 1.98, soft);
    item(slide, info.points[0], 0.95, 4.48, 4.85, dark, accent, 24);
    info.points.slice(1).forEach((entry, i) => {
      const y = 1.45 + i * 2.31;
      box(slide, 7.0, y, 5.56, 0.024, accent);
      item(slide, entry, 7.0, y + 0.33, 5.43, dark, accent, 24);
    });
  } else {
    cover(slide, d, 0.72, 0.98, 5.45, dark, accent, 41);
    d.coverLabels.forEach((entry, i) => {
      const x = 7.29 + 1.69 * i;
      const y = 1.28 + 0.24 * i;
      box(slide, x, y, 1.43, 4.43 - 0.24 * i, [soft, accent, dark][i]);
      box(slide, x + 0.19, y + 0.28, 1.05, 0.024, i === 0 ? accent : soft);
      text(slide, entry, x + 0.12, y + 2.45, 1.19, 1.03, 17, i === 0 ? dark : paper, { align: "center", bold: true });
    });
  }
}

function catchment(slide, d, info) {
  const { dark, accent, soft, paper } = d;
  const centerX = 2.94;
  const centerY = 3.46;
  [4.95, 4.28, 3.65, 2.95].forEach((size, i) => {
    box(slide, centerX - size / 2, centerY - size * 0.4, size, size * 0.8, [soft, paper, "A6BD91", accent][i], "ellipse");
  });
  label(slide, "PILOT AREA", 2.2, 3.2, 1.55, paper);
  if (info) intro(slide, info, 6.02, 0.58, 6.59, dark, accent, 34);
  else cover(slide, d, 6.02, 1.07, 6.59, dark, accent, 48);
  const rows = info ? info.points : d.coverLabels.map(s => [s, ""]);
  rows.forEach(([heading, body], i) => {
    const y = (info ? 3.27 : 5.18) + i * (info ? 0.97 : 0.4);
    box(slide, 6.02, y + 0.12, 0.14, 0.14, accent, "ellipse");
    text(slide, heading, 6.34, y, 6.23, 0.42, info ? 21 : 17, dark, { bold: true });
    if (info) text(slide, body, 6.34, y + 0.41, 6.23, 0.44, 15.5, dark);
  });
}

function bridge(slide, d, info, page) {
  const { dark, accent, soft } = d;
  if (info) intro(slide, info, 0.69, 0.51, 11.96, dark, accent, 38);
  else cover(slide, d, 0.7, 0.66, 11.95, dark, accent, 51);
  const rows = info ? info.points : d.coverLabels.map(s => [s, ""]);
  const heights = page === 4 ? [0.76, 0.12, 0.71] : [0.74, 0.5, 0.62];
  rows.forEach((entry, i) => {
    const x = 0.7 + i * 4.09;
    const base = info ? 4.42 : 5.64;
    const h = heights[i];
    box(slide, x, base - h, 3.8, h, [accent, "A0523F", dark][i]);
    if (info) {
      box(slide, x, base, 3.8, 1.99, i === 1 ? "F4E3DD" : soft);
      item(slide, entry, x + 0.22, base + 0.12, 3.35, dark, i === 1 ? "813C2D" : accent, page === 4 ? 24 : 21);
    } else {
      text(slide, entry[0], x + 0.09, base + 0.12, 3.5, 0.49, 23, dark, { bold: true });
    }
  });
  box(slide, 0.7, info ? 4.42 : 5.64, 11.98, 0.024, dark);
  if (info && page === 4) label(slide, "SCHEMATIC  /  ILLUSTRATIVE VALUES", 0.72, 3.05, 8, accent);
}

function numberLine(slide, x, y, w, divisions, ink, accent) {
  box(slide, x, y, w, 0.025, ink);
  for (let tick = 0; tick <= divisions; tick += 1) {
    box(slide, x + (w - 0.025) * tick / divisions, y - 0.09, 0.025, 0.21, ink);
  }
  box(slide, x + w / 2 - 0.08, y - 0.068, 0.17, 0.17, accent, "ellipse");
}

function fractions(slide, d, info, page) {
  const { dark, accent, soft, paper } = d;
  if (info) intro(slide, info, 0.69, 0.53, 11.91, dark, accent, 39);
  else cover(slide, d, 0.72, 0.89, 6.15, dark, accent, 51);
  const x = info ? 0.69 : 7.09;
  const y = info ? 3.03 : 1.19;
  const panelWidth = info ? 11.99 : 5.58;
  box(slide, x, y, panelWidth, info ? 3.38 : 4.75, soft);
  const rows = info ? info.points : d.coverLabels.map(s => [s, ""]);
  rows.forEach(([heading, body], i) => {
    const row = y + 0.37 + i * (info ? 1.02 : 1.34);
    if (!info || page === 3 || page === 4) {
      numberLine(slide, x + 0.35, row + 0.4, info ? 4.45 : 4.86, [2, 4, 6][i], dark, accent);
    } else {
      box(slide, x + 0.4, row + 0.28, 0.28, 0.28, accent, "ellipse");
      box(slide, x + 0.8, row + 0.4, 3.99, 0.024, paper);
    }
    if (info) {
      text(slide, heading, x + 5.06, row - 0.02, 2.6, 0.65, page === 4 ? 26 : 20, accent, { bold: true });
      text(slide, body, x + 7.79, row - 0.02, 3.91, 0.72, 15.5, dark);
    } else {
      label(slide, heading, x + 0.36, row + 0.64, 4.79, dark);
    }
  });
}

function specimens(slide, d, info, page) {
  const { dark, accent, soft, paper } = d;
  box(slide, 0, 0, width, 0.24, accent);
  if (info) intro(slide, info, 0.72, 0.53, 11.81, dark, accent, 36);
  else cover(slide, d, 0.72, 0.66, 11.81, dark, accent, 46);
  const top = info ? 3.12 : 4.52;
  const rows = info ? info.points : d.coverLabels.map(s => [s, ""]);
  rows.forEach((entry, i) => {
    const x = 0.72 + 4.07 * i;
    box(slide, x, top, 3.71, info ? 3.27 : 1.95, [soft, "E9B8A2", dark][i]);
    for (let line = 0; line <= i; line += 1) {
      box(slide, x + 0.23, top + 0.24 + 0.16 * line, 3.25, 0.054, i === 2 ? soft : accent);
    }
    const ink = i === 2 ? paper : dark;
    item(slide, entry, x + 0.25, top + (info ? 1.21 : 0.86), 3.22, ink, ink, page === 4 ? 23 : 20);
  });
}

function voice(slide, d, info) {
  const { dark, accent, soft, paper } = d;
  box(slide, 0.65, 0.58, 0.11, 5.96, accent);
  if (info) intro(slide, info, 0.96, 0.62, 7.49, dark, accent, 38);
  else cover(slide, d, 0.96, 1.0, 7.37, dark, accent, 52);
  box(slide, 9.03, 0.58, 3.65, 5.97, dark);
  label(slide, "CASE CONFERENCE", 9.29, 0.86, 3.14, soft);
  const rows = info ? info.points : d.coverLabels.map((s, i) => [s, ["Context and goal", "Notes and sources", "Owners and review"][i]]);
  rows.forEach(([heading, body], i) => {
    const y = 1.42 + i * 1.56;
    box(slide, 9.28, y - 0.06, 3.13, 0.021, soft);
    text(slide, heading, 9.29, y, 3.13, 0.48, 19, soft, { bold: true });
    text(slide, body, 9.29, y + 0.49, 3.1, 0.76, 15.5, paper);
  });
  const codes = ["REFERRAL", "RECORD", "HANDOFF"];
  codes.forEach((code, i) => {
    const x = 0.97 + 2.51 * i;
    box(slide, x, 5.47, 2.36, 0.58, soft);
    label(slide, code, x + 0.14, 5.62, 2.05, accent);
  });
}

function telemetry(slide, d, info, page) {
  const { dark, accent, soft, paper } = d;
  slide.background = { color: dark };
  const bright = "ECA8E7";
  if (info) intro(slide, info, 0.72, 0.57, 11.83, paper, bright, 39);
  else cover(slide, d, 0.74, 0.7, 11.82, paper, bright, 53);
  const y = info ? 3.53 : 5.18;
  box(slide, 2.49, y + 0.16, 8.18, 0.03, accent);
  const rows = info ? info.points : d.coverLabels.map(s => [s, ""]);
  rows.forEach((entry, i) => {
    const x = 0.85 + 4.05 * i;
    box(slide, x + 1.6, y, 0.35, 0.35, i === 2 ? soft : bright, "diamond");
    if (info) {
      box(slide, x + 1.76, y + 0.34, 0.025, 0.49, accent);
      box(slide, x, y + 0.81, 3.6, 1.87, i === 2 ? soft : "403052");
      item(slide, entry, x + 0.18, y + 0.95, 3.24, i === 2 ? dark : paper, i === 2 ? dark : bright, page === 4 ? 23 : 21);
    } else {
      text(slide, entry[0], x, y + 0.61, 3.6, 0.46, 22, paper, { align: "center", bold: true });
    }
  });
}

function typeSpecimen(slide, d, info, page) {
  const { dark, accent, soft } = d;
  if (info) intro(slide, info, 0.73, 0.55, 11.86, dark, accent, 38);
  else cover(slide, d, 0.72, 1.06, 6.53, dark, accent, 47);
  const x = info ? 0.73 : 7.5;
  const y = info ? 3.17 : 1.15;
  const w = info ? 5.27 : 5.14;
  const h = info ? 2.9 : 4.61;
  box(slide, x, y, w, h, soft);
  for (const line of [0.24, 0.51, 0.76]) box(slide, x + 0.26, y + h * line, w - 0.52, 0.015, accent);
  text(slide, info ? ["Ag", "Rn", "To"][page % 3] : "Aa", x + 0.18, y + 0.08, w - 0.36, h - 0.28, info ? 82 : 138, dark, { fontFace: "Aptos Display", align: "center" });
  if (info) {
    info.points.forEach(([heading, body], i) => {
      const row = y + i * 1.03;
      label(slide, heading, 6.37, row, 6.18, accent);
      text(slide, body, 6.37, row + 0.31, 6.18, 0.51, 17, dark);
    });
  } else {
    label(slide, d.coverLabels.join("  /  "), x + 0.45, y + h - 0.35, w - 0.68, accent);
  }
}

function locales(slide, d, info, page) {
  const { dark, accent, soft, paper } = d;
  if (info) intro(slide, info, 0.69, 0.55, 11.97, dark, accent, 39);
  else cover(slide, d, 0.71, 0.67, 11.96, dark, accent, 52);
  const rows = info ? info.points : d.coverLabels.map(s => [s, ""]);
  rows.forEach((entry, i) => {
    const x = 0.72 + i * 4.07;
    const y = (info ? 3.12 : 4.68) + i * 0.33;
    box(slide, x, y, 3.76, 0.21, [soft, accent, dark][i], "chevron");
    box(slide, x, y + 0.3, 3.76, info ? 1.89 : 0.78, [soft, accent, dark][i]);
    const ink = i === 0 ? dark : paper;
    item(slide, entry, x + 0.22, y + 0.4, 3.34, ink, ink, page === 4 ? 24 : 21);
  });
  box(slide, 0.72, 6.62, 11.92, 0.02, accent);
}

const designs = { booking, aisle, inspection, book, catchment, bridge, fractions, specimens, voice, telemetry, type: typeSpecimen, locales };
const darkStyles = new Set(["aisle", "telemetry"]);
for (const deck of seeds) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = deck.description;
  pptx.lang = "en-US";
  pptx.theme = { headFontFace: "Aptos Display", bodyFontFace: "Aptos", lang: "en-US" };

  [null, ...deck.story].forEach((slideInfo, index) => {
    const slide = pptx.addSlide();
    slide.background = { color: deck.paper };
    designs[deck.style](slide, deck, slideInfo, index + 1);
    footer(slide, deck, index + 1, darkStyles.has(deck.style) ? deck.paper : deck.dark);
  });
  await pptx.writeFile({ fileName: new URL(deck.slug + ".pptx", output).pathname, compression: true });
  console.log("Generated " + deck.slug);
}
