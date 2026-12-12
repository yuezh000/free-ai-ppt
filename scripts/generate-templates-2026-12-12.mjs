import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const decks = JSON.parse(await fs.readFile(new URL("../lib/template-seeds-2026-12-12.json", import.meta.url), "utf8"));
const output = new URL("../public/templates/files/", import.meta.url);
const W = 13 + 1 / 3;
const H = 7.5;
const sans = "Liberation Sans";
const serif = "Liberation Serif";
const white = "FFFFFF";
const centered = { align: "center" };
const book = { fontFace: serif };
const strong = { bold: true };
const display = { ...book, ...strong };

function shape(s, kind, x, y, w, h, fill, opts = {}) {
  s.addShape(kind, { x, y, w, h, fill: { color: fill }, line: { transparency: 100 }, ...opts });
}
function box(s, x, y, w, h, color) {
  shape(s, "rect", x, y, w, h, color);
}
function oval(s, x, y, w, h, color, opts) {
  shape(s, "ellipse", x, y, w, h, color, opts);
}
function disc(s, cx, cy, radius, color) {
  oval(s, cx - radius, cy - radius, radius * 2, radius * 2, color);
}
function stroke(s, x1, y1, x2, y2, color, width = 1, dashType = "solid") {
  s.addShape("line", { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1),
    h: Math.abs(y2 - y1), flipV: (x2 - x1) * (y2 - y1) < 0, line: { color, width, dashType } });
}
// Keep long, wide paragraphs in two readable lines instead of leaving a single trailing word.
function balanced(value) {
  const middle = value.length / 2;
  const gaps = [...value.matchAll(/ /g)].map(match => match.index);
  const score = index => Math.abs(index - middle) - (/[.?!,]/.test(value[index - 1]) ? 10 : 0);
  const cut = gaps.reduce((a, b) => score(a) <= score(b) ? a : b);
  return value.slice(0, cut) + "\n" + value.slice(cut + 1);
}
function text(s, value, x, y, w, h, fontSize, color, opts = {}) {
  if (value.length > 77 && w >= 8 && !value.includes("\n")) value = balanced(value);
  s.addText(value, { x, y, w, h, fontSize, color, fontFace: sans, margin: 0, valign: "middle",
    paraSpaceAfter: 0, paraSpaceBefore: 0, ...opts });
}
function cap(s, value, x, y, w, color, opts = {}) {
  text(s, value.toUpperCase(), x, y, w, 0.3, 11, color, { bold: true, charSpacing: 1.35, ...opts });
}
function foot(s, d, n, ink) {
  text(s, d.shortName, 0.64, 7.01, 5.3, 0.24, 10, ink, strong);
  const note = JSON.stringify(d.slides[n]).includes("*") ? "* Illustrative sample figures" : "";
  if (note) text(s, note, 5.39, 6.98, 5.78, 0.3, 11, ink, { align: "right", ...strong });
  text(s, String(n + 1).padStart(2, "0") + "  /  08", 11.5, 7, 1.2, 0.25, 10, ink,
    { align: "right", bold: true, charSpacing: 1 });
}

// A market cart, a scalloped counter and a menu that changes with the shift.
function cart(s, d, p, n) {
  const { dark: ink, soft: cream, accent: jam } = d;
  const mint = "9DD9BE", blush = "FFC1B7", lemon = "FFDA6D";
  const flavors = [mint, lemon, blush];
  const awning = (x, y, w, count) => {
    const unit = w / count;
    for (let i = 0; i < count; i++) {
      const color = i % 2 ? cream : jam;
      disc(s, x + (i + 0.5) * unit, y + unit * 0.61, unit / 2, color);
      box(s, x + i * unit, y, unit, unit * 0.63, color);
    }
  };
  s.background = { color: cream };
  if (!n) {
    disc(s, 9.79, 3.54, 2.97, mint);
    for (const x of [8.27, 11.34]) box(s, x, 2, 0.09, 1.89, ink);
    awning(7.78, 1.53, 4.06, 7);
    flavors.forEach((c, i) => {
      disc(s, 8.84 + i * 0.96, 3.67, 0.35, i ? c : "61AC90");
      box(s, 8.45 + i * 0.96, 3.62, 0.78, 0.28, white);
    });
    box(s, 8.04, 3.88, 3.5, 1.35, jam);
    box(s, 7.71, 3.83, 4.61, 0.13, ink);
    box(s, 7.73, 3.76, 4.04, 0.12, white);
    for (const x of [8.57, 11.01]) {
      disc(s, x, 5.27, 0.47, ink);
      disc(s, x, 5.27, 0.32, cream);
      disc(s, x, 5.27, 0.11, ink);
    }
    text(s, "Fresh scoops", 8.34, 4.09, 2.91, 0.57, 22, white, { ...display, ...centered, italic: true });
    cap(s, p.eyebrow, 0.77, 1.15, 5.7, jam);
    text(s, "The ice\ncream cart", 0.71, 1.87, 6.16, 2.17, 64, ink, display);
    text(s, p.body, 0.78, 4.54, 5.59, 1.01, 20, ink);
    stroke(s, 0.8, 5.97, 2.18, 5.97, jam, 4);
  } else {
    awning(0, 0, W, 21);
    cap(s, p.eyebrow, 0.78, 1.13, 11.78, jam, centered);
    text(s, p.title, 0.59, 1.59, 12.15, 0.75, 37, ink, { ...display, ...centered });
    text(s, p.body, 1.37, 2.48, 10.59, 0.81, 17, ink, centered);
    if (n === 7) {
      box(s, 0.82, 3.82, 11.69, 2.26, ink);
      p.points.forEach(([key, value], i) => {
        const x = 1.04 + 3.84 * i;
        disc(s, x + 1.78, 3.83, 0.24, flavors[i]);
        cap(s, key, x, 4.5, 3.56, flavors[i], centered);
        text(s, value, x, 4.99, 3.56, 0.61, 20, white, { ...display, ...centered });
      });
    } else if ([2, 3, 5].includes(n)) {
      p.points.forEach(([key, value], i) => {
        const x = 0.82 + i * 4.02;
        const y = i === 1 && n === 5 ? 3.59 : 3.92;
        disc(s, x + 1.83, y + 0.76, 0.86, flavors[i]);
        box(s, x + 0.13, y + 0.69, 3.4, 1.41, ink);
        box(s, x, y + 0.57, 3.66, 0.15, jam);
        cap(s, key, x + 0.05, y + 0.89, 3.56, flavors[i], centered);
        text(s, value, x + 0.18, y + 1.22, 3.3, 0.63, n === 3 ? 30 : 20, white, { ...display, ...centered });
      });
    } else {
      box(s, 1.22, 3.73, 10.9, 2.58, white);
      p.points.forEach(([key, value], i) => {
        const y = 4.01 + i * 0.73;
        disc(s, 1.79, y + 0.2, 0.17, flavors[i]);
        cap(s, key, 2.28, y + 0.05, 3.3, jam);
        stroke(s, 5.44, y + 0.21, 7.1, y + 0.21, "AC887E", 1, "dash");
        text(s, value, 7.4, y - 0.04, 4.15, 0.48, 18, ink, display);
      });
    }
  }
  foot(s, d, n, ink);
}

// Route switches connect passenger events. Each stop is an editable ring.
function rail(s, d, p, n) {
  const { dark: night, soft: ice, accent: red } = d;
  const teal = "74E2CD";
  const stop = (x, y, c, r = 0.17) => {
    disc(s, x, y, r, c);
    disc(s, x, y, r * 0.5, night);
  };
  s.background = { color: night };
  const line = (x, y, u, v, c = red, width = 6) => stroke(s, x, y, u, v, c, width);
  if (n === 0) {
    cap(s, p.eyebrow, 0.76, 0.68, 7, teal);
    text(s, "Catch the\nconnection", 0.7, 1.44, 7.56, 2.07, 58, white, strong);
    text(s, p.body, 0.76, 3.73, 6.78, 1, 19, ice);
    for (const [color, y, endY] of [[teal, 6.06, 1.2], [red, 5.49, 0.62]]) {
      const elbow = color === red ? 7.04 : 7.65;
      line(0, y, elbow, y, color, 13);
      line(elbow - 0.055, y + 0.03, 10.51, endY + 1.88, color, 13);
      line(10.45, endY + 1.91, W, endY + 1.91, color, 13);
      stop(2.49, y, white, 0.23);
      stop(6.01, y, white, 0.23);
      stop(11.83, endY + 1.91, white, 0.23);
    }
    line(8.88, 5.95, 8.88, 1.01, ice, 5);
    stop(8.88, 5.93, ice);
    stop(8.88, 1.01, ice);
    stop(8.88, 3.91, white, 0.35);
  } else {
    cap(s, p.eyebrow, 0.79, 0.61, 11, teal);
    text(s, p.title, 0.75, 1.21, 11.95, 0.78, 37, white, strong);
    text(s, p.body, 0.78, 2.23, 10.77, 0.81, 18, ice);
    if (n === 4 || n === 7) {
      line(1.08, 3.64, 1.08, 6.05, teal, 4);
      p.points.forEach(([key, value], i) => {
        const y = 3.73 + 1.14 * i;
        stop(1.08, y, white, 0.2);
        cap(s, key, 1.77, y - 0.16, 3.32, teal);
        line(5.18, y, 6.34, y, red, 2);
        text(s, value, 6.77, y - 0.35, 5.74, 0.7, 23, white, strong);
      });
    } else if (n === 3) {
      p.points.forEach(([key, value], i) => {
        const x = 0.77 + 4.04 * i;
        line(x, 3.87, x + 3.59, 3.87, i === 2 ? teal : red, 3);
        stop(x + 0.15, 3.87, i === 2 ? teal : red);
        cap(s, key, x, 4.35, 3.6, ice);
        text(s, value, x, 4.88, 3.8, 0.9, 29, i === 2 ? teal : white, strong);
      });
    } else {
      const levels = n % 2 ? [5.46, 4.94, 4.42] : [4.51, 5.23, 4.51];
      p.points.forEach(([key, value], i) => {
        const x = 1.08 + 4.07 * i, y = levels[i];
        line(i ? x - 0.57 : 0, y, i === 2 ? W : x + 2.67, y);
        if (i < 2) line(x + 2.64, y, x + 3.53, levels[i + 1]);
        stop(x, y, white);
        cap(s, key, x, y - 0.65, 3.53, teal);
        text(s, value, x, y + 0.32, 3.78, 0.65, 20, white, strong);
      });
      if (n === 2 || n === 6) {
        line(4.45, 5.03, 5.3, 4.17, teal, 3);
        line(5.29, 4.17, 6.41, 4.17, teal, 3);
        stop(6.43, 4.17, teal, 0.1);
      }
    }
  }
  foot(s, d, n, ice);
}

// A measured joinery elevation. The fanlight and each sash can be recolored separately.
function joinery(s, d, p, n) {
  const { dark: pine, soft: paper, accent: copper } = d;
  const glass = "B8D5C2", light = "FFFCED";
  function windowAt(x, y, w, focus) {
    const r = w / 2;
    disc(s, x + r, y + r, r, pine);
    disc(s, x + r, y + r, r * 0.92, glass);
    for (let i = 1; i < 6; i++) {
      const a = Math.PI * i / 6;
      stroke(s, x + r, y + r, x + r * (1 + Math.cos(a) * 0.94), y + r * (1 - Math.sin(a) * 0.94), pine, w * 0.65);
    }
    box(s, x, y + r, w, w * 0.88, pine);
    for (let i = 0; i < 4; i++) {
      const left = x + (i % 2 ? 0.518 : 0.045) * w;
      const top = y + (i < 2 ? 0.544 : 0.963) * w;
      box(s, left, top, w * 0.437, w * 0.375, i === focus ? "F2B077" : i % 2 ? light : glass);
    }
    box(s, x - 0.065 * w, y + w * 1.373, w * 1.13, 0.047 * w, pine);
    box(s, x + r - 0.09 * w, y + 0.918 * w, 0.18 * w, 0.042 * w, copper);
  }
  s.background = { color: paper };
  if (!n) {
    box(s, 0, 0, 7.18, 6.76, pine);
    cap(s, p.eyebrow, 0.8, 0.88, 6, paper);
    stroke(s, 0.81, 1.54, 6.29, 1.54, glass);
    text(s, "Sash window\nrestoration", 0.76, 2.18, 6.2, 1.93, 51, paper, book);
    text(s, p.body, 0.81, 4.68, 5.72, 1.12, 19, light);
    windowAt(8.37, 0.67, 3.78, 1);
  } else if ([1, 4, 6].includes(n)) {
    windowAt(0.99, 0.96, 3.61, n % 4);
    stroke(s, 5.32, 0.73, 5.32, 6.44, copper);
    cap(s, p.eyebrow, 5.99, 0.8, 6.6, pine);
    text(s, p.title, 5.93, 1.37, 6.65, 1.12, 32, pine, display);
    text(s, p.body, 5.99, 2.75, 6.43, 1.11, 17, pine);
    p.points.forEach(([key, value], i) => {
      const y = 4.09 + 0.7 * i;
      stroke(s, 6, y, 12.51, y, "A29F83", 0.85);
      cap(s, key, 6, y + 0.18, 2.11, pine);
      text(s, value, 8.18, y + 0.08, 4.32, 0.48, 19, pine, book);
    });
  } else {
    cap(s, p.eyebrow, 0.81, 0.53, 11.65, pine);
    stroke(s, 0.82, 1.04, 12.5, 1.04, copper, 1.5);
    text(s, p.title, 0.76, 1.31, 11.8, 0.75, 39, pine, book);
    text(s, p.body, 0.81, 2.25, 10.89, 0.85, 17, pine);
    p.points.forEach(([key, value], i) => {
      const x = 0.83 + 4 * i;
      if (n === 3) {
        box(s, x, 3.61, 3.63, 2.54, i === 1 ? pine : light);
        cap(s, key, x + 0.27, 4, 3.09, i === 1 ? paper : pine);
        text(s, value, x + 0.27, 4.64, 3.08, 0.7, 25, i === 1 ? white : pine, display);
        stroke(s, x + 0.27, 5.69, x + 3.36, 5.69, copper, 2);
      } else {
        windowAt(x + 1.23, 3.36, 1.22, i);
        cap(s, key, x, 5.45, 3.68, pine, centered);
        text(s, value, x, 5.89, 3.68, 0.57, 20, pine, { ...centered, ...book });
      }
    });
  }
  foot(s, d, n, pine);
}

// The horizon is built from peaks and overlapping flat-colored discs.
function nightTour(s, d, p, n) {
  const { dark: sky, soft: haze, accent: moon } = d;
  const ridge = "584084", land = "140F2A", dusk = "966AB6";
  const crescent = (x, y, r, phase) => {
    disc(s, x, y, r, moon);
    if (phase) disc(s, x + r * phase, y - r * 0.19, r * 0.91, sky);
  };
  function landscape(y) {
    for (const [x, w, lift, color] of [[0, 5.9, 1.3, dusk], [4.2, 9.1, 1.92, ridge],
      [0, 7.76, 0.95, ridge], [7.12, 6.21, 1.1, land], [1.6, 8.64, 0.63, land]]) {
      shape(s, "triangle", x, y - lift, w, lift + 0.03, color);
    }
    box(s, 0, y, W, H - y, land);
  }
  const glint = (x, y, r) => shape(s, "star4", x - r, y - r, 2 * r, 2 * r, haze);
  s.background = { color: sky };
  if (!n) {
    crescent(9.79, 2.49, 1.47, 0.55);
    for (const [x, y, r] of [[7.36, 1.2, 0.12], [11.72, 0.9, 0.08], [7.87, 3.33, 0.08],
      [10.69, 4.07, 0.12], [12.3, 2.68, 0.1], [11.74, 3.59, 0.06]]) glint(x, y, r);
    cap(s, p.eyebrow, 0.79, 0.84, 6.35, moon);
    text(s, "After the\nsun sets", 0.73, 1.34, 6.47, 2.4, 66, white, { ...book, italic: true });
    text(s, p.body, 0.8, 4.03, 6.06, 1.08, 19, haze);
    landscape(6.5);
  } else if (n === 3 || n === 5 || n === 7) {
    cap(s, p.eyebrow, 0.64, 0.55, W - 1.28, moon, centered);
    text(s, p.title, 0.64, 1.12, W - 1.28, 0.79, 38, white, { ...book, ...centered });
    text(s, p.body, 1.32, 2.06, W - 2.64, 0.86, 17, haze, centered);
    p.points.forEach(([key, value], i) => {
      const x = 2.59 + i * 4.08;
      crescent(x, 3.99, 0.51, [0.44, 0.88, 0][i]);
      cap(s, key, x - 1.91, 4.99, 3.82, moon, centered);
      text(s, value, x - 1.93, 5.45, 3.86, 0.64, n === 3 ? 26 : 21, white, { ...centered, ...display });
    });
    box(s, 0, 6.77, W, 0.73, land);
  } else {
    box(s, 0, 0, W, 3.29, haze);
    cap(s, p.eyebrow, 0.83, 0.47, 9.8, sky);
    text(s, p.title, 0.78, 0.94, 11.8, 0.75, 36, sky, display);
    text(s, p.body, 0.82, 1.92, 10.92, 0.91, 17, sky);
    crescent(2.19, 4.94, 0.98, n === 6 ? 0.36 : 0.66);
    glint(3.47, 5.6, 0.1);
    glint(1.02, 4.22, 0.07);
    p.points.forEach(([key, value], i) => {
      const y = 3.8 + 0.85 * i;
      stroke(s, 4.61, y, 12.49, y, dusk);
      cap(s, key, 4.65, y + 0.24, 3.22, moon);
      text(s, value, 7.97, y + 0.12, 4.5, 0.55, 20, white, book);
    });
    box(s, 0, 6.77, W, 0.73, land);
  }
  foot(s, d, n, haze);
}

function playKit(s, d, p, n) {
  const { dark: ink, accent: blue, soft: sky } = d;
  const lime = "DFF75C", pink = "FFA7CD";
  const tok = (x, y, w, i) => {
    box(s, x, y, w, w, [lime, pink, white][i % 3]);
    const mid = w / 2;
    if (i % 3 === 0) {
      disc(s, x + mid, y + mid, w * 0.34, ink);
      disc(s, x + mid, y + mid, w * 0.18, lime);
    } else if (i % 3 === 1) {
      shape(s, "triangle", x + w * 0.15, y + w * 0.16, w * 0.7, w * 0.62, blue);
    } else {
      shape(s, "plus", x + w * 0.15, y + w * 0.15, w * 0.7, w * 0.7, ink);
    }
  };
  const dark = n === 0 || n === 3 || n === 7;
  s.background = { color: dark ? blue : sky };
  const fg = dark ? white : ink;
  if (n === 0) {
    cap(s, p.eyebrow, 0.76, 0.87, 6.4, lime);
    text(s, "Borrow\na game", 0.69, 1.66, 6.25, 2.37, 66, white, strong);
    text(s, p.body, 0.77, 4.67, 5.81, 1.14, 20, white);
    const squares = [[1, 0], [0.5, 1], [1.5, 1], [1, 2], [0.5, 3], [1.5, 3]];
    squares.forEach(([x, y], i) => tok(7.65 + x * 1.39, 0.63 + y * 1.42, 1.29, i));
    for (const [x, y] of [[7.74, 1.24], [11.99, 3.95]]) {
      disc(s, x, y, 0.31, pink);
      disc(s, x, y, 0.19, ink);
    }
  } else {
    box(s, 0.72, 0.57, 4.4, 0.54, dark ? lime : blue);
    cap(s, p.eyebrow, 0.93, 0.68, 4, dark ? ink : white);
    text(s, p.title, 0.69, 1.43, 11.98, 0.83, 36, fg, strong);
    text(s, p.body, 0.75, 2.48, 11.2, 0.85, 18, fg);
    if ([2, 3, 4, 7].includes(n)) {
      p.points.forEach(([key, value], i) => {
        const x = 0.77 + i * 4.02, y = 3.76 + (i % 2) * 0.25;
        box(s, x, y, 3.73, 2.42, dark ? ink : blue);
        tok(x + 0.24, y + 0.26, 0.77, i);
        cap(s, key, x + 1.28, y + 0.47, 2.29, white);
        text(s, value, x + 0.25, y + 1.26, 3.37, 0.77, n === 3 ? 33 : 19, white, strong);
      });
    } else {
      p.points.forEach(([key, value], i) => {
        const x = 0.78 + i * 1.43, y = 3.58 + 0.99 * i;
        box(s, x, y, 8.56, 0.87, i === 1 ? blue : ink);
        tok(x, y, 0.87, i);
        cap(s, key, x + 1.18, y + 0.28, 2.28, white);
        text(s, value, x + 3.69, y + 0.11, 4.6, 0.62, 20, white, strong);
      });
    }
  }
  foot(s, d, n, fg);
}

// A die-cut price tag has a punched eye and a detachable end.
function pricing(s, d, p, n) {
  const { dark: ink, soft: mist, accent: acid } = d;
  const violet = "BFB5FC";
  const dark = n === 0 || n === 3 || n === 6;
  const bg = dark ? ink : mist, fg = dark ? white : ink;
  s.background = { color: bg };
  function tag(x, y, w, h, fill) {
    box(s, x + h * 0.38, y, w - h * 0.38, h, fill);
    shape(s, "triangle", x, y, h, h, fill, { rotate: 270 });
    disc(s, x + h * 0.36, y + h * 0.5, h * 0.099, bg);
    stroke(s, x + w - 0.37, y + 0.09, x + w - 0.37, y + h - 0.09, ink, 1, "dash");
  }
  if (!n) {
    cap(s, p.eyebrow, 0.75, 0.68, 7.1, acid);
    text(s, p.title, 0.67, 1.23, 12.03, 1.28, 66, white, strong);
    text(s, p.body, 0.77, 2.88, 10.83, 1.03, 20, white);
    for (const [i, fill] of [white, violet, acid].entries()) {
      const x = 0.71 + i * 4.01, y = 4.72 - 0.32 * i;
      tag(x, y, 3.76, 1.58, fill);
      text(s, ["List", "Agreed", "Billed"][i], x + 1.06, y + 0.33, 2.1, 0.84, 26, ink, strong);
    }
  } else {
    cap(s, p.eyebrow, 0.77, 0.62, 8, dark ? acid : ink);
    stroke(s, 0.76, 1.17, 12.57, 1.17, fg, 1, "dash");
    if ([1, 4, 6, 7].includes(n)) {
      text(s, p.title, 0.72, 1.55, 5.32, 1.98, 34, fg, strong);
      text(s, p.body, 0.76, 3.93, 5.24, 1.87, 18, fg, { valign: "top" });
      p.points.forEach(([key, value], i) => {
        const x = 6.33, y = 1.67 + i * 1.63;
        tag(x, y, 6.25, 1.34, [white, violet, acid][i]);
        cap(s, key, x + 1.02, y + 0.21, 4.48, ink);
        text(s, value, x + 1, y + 0.54, 4.59, 0.55, 20, ink, strong);
      });
    } else {
      text(s, p.title, 0.72, 1.52, 12, 0.85, 37, fg, strong);
      text(s, p.body, 0.77, 2.54, 10.98, 0.85, 18, fg);
      p.points.forEach(([key, value], i) => {
        const x = 0.79 + 4.04 * i;
        box(s, x, 4, 3.65, 2.06, [white, violet, acid][i]);
        cap(s, key, x + 0.24, 4.29, 3.14, ink);
        text(s, value, x + 0.23, 4.84, 3.28, 0.84, n === 3 ? 36 : 19, ink, strong);
        stroke(s, x + 0.08, 5.78, x + 3.57, 5.78, ink, 1, "dash");
      });
    }
  }
  foot(s, d, n, fg);
}

// Use type and line endings as the lesson material. No worksheet images.
function poetry(s, d, p, n) {
  const { accent: grape, dark: ink, soft: paper } = d;
  const apricot = "FFB888";
  const turn = (x, y, scale, color) => {
    box(s, x + scale * 1.86, y, scale * 0.23, scale * 1.2, color);
    box(s, x + scale * 0.34, y + scale * 1.03, scale * 1.75, scale * 0.23, color);
    shape(s, "triangle", x, y + scale * 0.64, scale, scale, color, { rotate: 270 });
  };
  s.background = { color: n === 7 ? grape : paper };
  if (!n) {
    cap(s, p.eyebrow, 0.83, 0.64, 7, grape);
    box(s, 0.84, 1.39, 0.11, 3.88, apricot);
    text(s, "Where would", 1.35, 1.27, 9.82, 1.16, 63, ink, book);
    text(s, "you break", 2.8, 2.54, 8.21, 1.18, 64, grape, { ...book, italic: true });
    text(s, "the line?", 4.25, 3.88, 6.88, 1.23, 65, ink, book);
    turn(9.2, 2.08, 1.35, grape);
    text(s, p.body, 1.38, 5.72, 10.9, 0.66, 17, ink);
  } else {
    const color = n === 7 ? white : ink;
    const accent = n === 7 ? apricot : grape;
    cap(s, p.eyebrow, 0.78, 0.58, 9.69, accent);
    turn(11.64, 0.52, 0.44, accent);
    text(s, p.title, 0.72, 1.18, 11.8, 0.76, 38, color, book);
    text(s, p.body, 0.78, 2.11, 10.87, 0.83, 17, color);
    if (n === 2 || n === 3) {
      const [first, second, question] = p.points;
      box(s, 0.77, 3.33, 11.75, 2.17, white);
      [first, second].forEach(([label, value], i) => {
        const y = 3.61 + i * 0.86;
        cap(s, label, 1.16, y + 0.19, 1.98, grape);
        text(s, value, 3.52 + (n === 2 ? i * 0.86 : 0), y, 8.61, 0.65, n === 2 ? 29 : 23, ink,
          { ...book, italic: n === 2 });
      });
      cap(s, question[0], 1.14, 5.99, 2.2, grape);
      text(s, question[1], 3.51, 5.78, 8.62, 0.68, 19, ink, strong);
    } else {
      p.points.forEach(([key, value], i) => {
        const y = 3.49 + 1.01 * i;
        stroke(s, 0.83, y, 12.49, y, accent, 0.7);
        cap(s, key, 0.86, y + 0.33, 2.61, accent);
        text(s, value, 3.71, y + 0.12, 8.73, 0.69, 22, color, { ...book, italic: n === 1 || n === 7 });
      });
    }
  }
  foot(s, d, n, n === 7 ? white : ink);
}

// Deposit bands and rim contours are schematic. The shapes do not encode quantities.
function archaeology(s, d, p, n) {
  const { dark: umber, accent: clay, soft: sand } = d;
  const teal = "275550", ochre = "D89451", cream = "FFF8EA";
  const strata = (x, y, w) => {
    for (const [i, c] of [ochre, clay, umber, teal].entries()) {
      box(s, x, y + 0.17 * i, w, 0.18, c);
    }
  };
  const vessel = (cx, y, unit, rim) => {
    const w = unit * 2;
    oval(s, cx - unit, y + 0.72 * unit, w, unit * 1.5, clay);
    box(s, cx - 0.43 * unit, y + 1.95 * unit, 0.86 * unit, 0.3 * unit, umber);
    box(s, cx - 0.57 * unit, y + 0.51 * unit, unit * 1.14, unit * 0.64, clay);
    const rx = (0.58 + 0.11 * rim) * unit;
    oval(s, cx - rx, y + 0.36 * unit, rx * 2, 0.37 * unit, ochre);
    oval(s, cx - rx * 0.82, y + 0.41 * unit, rx * 1.64, 0.22 * unit, umber);
    box(s, cx - 0.98 * unit, y + 1.37 * unit, unit * 1.96, 0.13 * unit, ochre);
    for (let i = -3; i <= 3; i++) disc(s, cx + i * 0.22 * unit, y + 1.68 * unit, unit * 0.044, sand);
  };
  s.background = { color: sand };
  if (n === 0) {
    box(s, 7.43, 0, W - 7.43, 6.76, teal);
    vessel(10.34, 0.31, 2.18, 1);
    strata(7.43, 6.08, W - 7.43);
    cap(s, p.eyebrow, 0.75, 0.95, 6.43, clay);
    text(s, "Reading\npottery rims", 0.72, 1.79, 6.4, 2.06, 53, umber, display);
    text(s, p.body, 0.78, 4.41, 5.91, 1.05, 19, umber);
    stroke(s, 0.76, 5.96, 4.51, 5.96, clay, 2);
  } else {
    cap(s, p.eyebrow, 0.74, 0.61, 9.65, clay);
    strata(10.49, 0.5, 2.09);
    text(s, p.title, 0.69, 1.41, 11.89, 0.74, 37, umber, display);
    text(s, p.body, 0.75, 2.33, 11.2, 0.78, 17, umber);
    if (n === 2) {
      p.points.forEach(([key, value], i) => {
        const x = 0.77 + 4.01 * i;
        const edge = x + 1.87 + (i - 1) * 0.51;
        stroke(s, x + 1.87, 4.98, x + 1.87, 4.24, clay, 11);
        stroke(s, x + 1.87, 4.27, edge, 3.67, clay, 11);
        disc(s, edge, 3.67, 0.13, umber);
        stroke(s, x + 1.55, 5, x + 2.19, 5, umber, 1.1);
        cap(s, key, x, 5.43, 3.73, teal, centered);
        text(s, value, x, 5.92, 3.73, 0.49, 20, umber, { ...centered, ...book });
      });
    } else if ([1, 3, 6].includes(n)) {
      const fills = [ochre, clay, teal];
      p.points.forEach(([key, value], i) => {
        const y = 3.58 + 0.95 * i, x = 0.77 + i * 0.54;
        box(s, x, y, 11.77 - i * 0.54, 0.95, fills[i]);
        cap(s, key, x + 0.35, y + 0.29, 3.44, i ? cream : umber);
        text(s, value, 6.83, y + 0.11, 5.14, 0.67, 21, i ? white : umber, book);
      });
    } else {
      box(s, 0.77, 3.5, 3.32, 2.93, cream);
      vessel(2.44, 3.45, 1.15, 0);
      p.points.forEach(([key, value], i) => {
        const y = 3.5 + 0.98 * i;
        stroke(s, 4.58, y, 12.54, y, clay);
        cap(s, key, 4.6, y + 0.3, 2.64, teal);
        text(s, value, 7.62, y + 0.14, 4.88, 0.61, 20, umber, display);
      });
    }
  }
  foot(s, d, n, umber);
}

// The family and the record have independent voice blocks.
function visit(s, d, p, n) {
  const { accent: green, dark: deep, soft: pale } = d;
  const peach = "FFBEA0", frost = "F6FBF7";
  const bubble = (x, y, w, h, c, right) => {
    shape(s, "roundRect", x, y, w, h, c, { rectRadius: 0.19 });
    shape(s, "rtTriangle", right ? x + w - 0.87 : x + 0.42, y + h - 0.12, 0.45, 0.42,
      c, { rotate: right ? 180 : 0, flipV: !right });
  };
  s.background = { color: frost };
  if (n === 0) {
    bubble(0.74, 0.62, 8.45, 3.61, deep, false);
    cap(s, p.eyebrow, 1.15, 1.12, 6.85, peach);
    text(s, "Whose words are\nin the note?", 1.11, 1.66, 7.58, 1.97, 48, white, strong);
    bubble(7.76, 3.42, 4.84, 2.72, peach, true);
    for (const x of [9.08, 10.18, 11.28]) disc(s, x, 4.78, 0.32, deep);
    text(s, p.body, 1.1, 4.93, 6.08, 1.33, 19, deep);
  } else {
    cap(s, p.eyebrow, 0.8, 0.54, 7.73, green);
    cap(s, "Fictional case", 9.23, 0.54, 3.25, green, { align: "right" });
    if ([1, 2, 4, 7].includes(n)) {
      text(s, p.title, 0.75, 1.29, 5.28, 1.92, 36, deep, strong);
      text(s, p.body, 0.8, 3.61, 5.12, 1.99, 18, deep, { valign: "top" });
      p.points.forEach(([key, value], i) => {
        const x = i === 1 ? 7.15 : 6.27, y = 1.26 + 1.81 * i;
        bubble(x, y, 5.36, 1.34, [green, peach, pale][i], i === 1);
        cap(s, key, x + 0.34, y + 0.19, 4.65, i ? deep : white);
        text(s, value, x + 0.31, y + 0.59, 4.75, 0.52, 20, i ? deep : white, strong);
      });
    } else {
      text(s, p.title, 0.74, 1.21, 11.87, 0.85, 36, deep, strong);
      text(s, p.body, 0.8, 2.25, 11.22, 0.88, 18, deep);
      box(s, 0, 3.59, W, 2.74, deep);
      p.points.forEach(([key, value], i) => {
        const x = 0.86 + 4.01 * i;
        disc(s, x + 0.2, 4.26, 0.17, i === 2 ? peach : pale);
        cap(s, key, x + 0.59, 4.11, 3.06, i === 2 ? peach : pale);
        text(s, value, x, 4.71, 3.66, 0.98, 20, white, strong);
      });
    }
  }
  foot(s, d, n, deep);
}

function prototype(s, d, p, n) {
  const { dark: coal, soft: lilac, accent: lime } = d;
  const wire = "78758D", panel = "2D2B3C";
  const disk = (x, y, w, color, hole = 0.43) => {
    const h = w * 0.31;
    oval(s, x, y + 0.16, w, h, wire);
    oval(s, x, y, w, h, color);
    oval(s, x + w * (1 - hole) / 2, y + h * (1 - hole) / 2, w * hole, h * hole, coal);
  };
  s.background = { color: coal };
  if (n === 0 || n === 2 || n === 4) {
    const base = n === 2 ? 0.87 : 7.51;
    const left = n === 2 ? 6.54 : 0.74;
    const w = n ? 4.33 : 4.95;
    stroke(s, base + w / 2, 0.48, base + w / 2, 6.62, wire, 1, "dash");
    for (let i = 2; i >= 0; i--) {
      disk(base, (n ? 0.97 : 0.8) + i * 1.77, w, i === n / 2 ? lime : lilac, i === 2 ? 0.26 : 0.56);
    }
    cap(s, p.eyebrow, left, 0.73, 6.06, lime);
    if (n === 0) {
      text(s, "Will the\ninsert fit?", left - 0.04, 1.6, 6.57, 2.22, 57, white, strong);
      text(s, p.body, left, 4.24, 5.83, 1.3, 20, lilac);
      stroke(s, left, 5.97, 5.71, 5.97, wire);
      for (let i = 0; i < 19; i++) {
        const x = left + i * 0.275;
        stroke(s, x, 5.97, x, i % 3 ? 6.08 : 6.22, lime);
      }
    } else {
      text(s, p.title, left - 0.02, 1.25, 5.96, 1.32, 33, white, strong);
      text(s, p.body, left, 2.84, 6.02, 1.1, 17, lilac);
      p.points.forEach(([key, value], i) => {
        const y = 4.23 + 0.74 * i;
        stroke(s, left, y, left + 5.84, y, wire);
        cap(s, key, left, y + 0.21, 2.17, lime);
        text(s, value, left + 2.14, y + 0.11, 3.66, 0.48, 17, white);
      });
    }
  } else {
    cap(s, p.eyebrow, 0.82, 0.55, 8, lime);
    text(s, p.title, 0.77, 1.17, 11.81, 0.82, 36, white, strong);
    text(s, p.body, 0.82, 2.15, 11.16, 0.96, 18, lilac);
    if (n === 3 || n === 6) {
      box(s, 0.82, 3.5, 11.71, 2.71, panel);
      p.points.forEach(([key, value], i) => {
        const x = 1.15 + 3.86 * i;
        if (i) stroke(s, x - 0.32, 3.8, x - 0.32, 5.95, wire);
        cap(s, key, x, 3.98, 3.21, lilac);
        text(s, value, x, 4.73, 3.25, 0.93, n === 3 && i < 2 ? 28 : 19, i === 2 ? lime : white, strong);
      });
    } else {
      p.points.forEach(([key, value], i) => {
        const x = 0.82 + 3.99 * i;
        disk(x + 0.59, 3.64, 2.48, n === 7 || i === 1 ? lime : lilac, 0.26 + 0.15 * i);
        cap(s, key, x, 5.08, 3.63, lime, centered);
        text(s, value, x, 5.59, 3.63, 0.54, 18, white, { ...strong, ...centered });
      });
    }
  }
  foot(s, d, n, lilac);
}

// An artist's brush, paired color samples and a rehearsal continuity sheet.
function stage(s, d, p, n) {
  const { dark: wine, soft: blush, accent: berry } = d;
  const ivory = "FFF8EF", peach = "F29C79", plum = "723663";
  const palette = [peach, berry, plum];
  const brush = (x, y, k) => {
    oval(s, x, y, 1.17 * k, 1.82 * k, wine);
    box(s, x + 0.17 * k, y + 1.32 * k, 0.83 * k, 0.86 * k, "C17561");
    box(s, x + 0.25 * k, y + 2.18 * k, 0.67 * k, 2.21 * k, berry);
    disc(s, x + 0.585 * k, y + 4.39 * k, 0.335 * k, berry);
    for (let i = 0; i < 3; i++) {
      box(s, x + 0.17 * k, y + (1.55 + i * 0.15) * k, 0.83 * k, 0.032 * k, wine);
    }
  };
  s.background = { color: n === 7 ? wine : ivory };
  if (n === 0) {
    box(s, 0, 0, W, H, blush);
    cap(s, p.eyebrow, 0.79, 0.81, 7, berry);
    text(s, "A face between", 0.72, 1.66, 7.6, 1.22, 53, wine, book);
    text(s, "scenes", 0.68, 2.63, 7.42, 1.7, 91, berry, { ...book, italic: true });
    text(s, p.body, 0.79, 4.91, 5.88, 1.08, 20, wine);
    box(s, 8.38, 0.66, 2.48, 5.93, wine);
    palette.forEach((fill, i) => {
      disc(s, 9.62, 1.77 + 1.86 * i, 0.82, blush);
      disc(s, 9.62, 1.77 + 1.86 * i, 0.74, fill);
    });
    brush(11.32, 0.7, 1.22);
  } else if ([2, 3, 6].includes(n)) {
    cap(s, p.eyebrow, 0.72, 0.54, W - 1.44, berry, centered);
    text(s, p.title, 0.62, 1.12, W - 1.24, 0.76, 38, wine, { ...book, ...centered });
    text(s, p.body, 1.22, 2.05, W - 2.44, 0.84, 17, wine, centered);
    p.points.forEach(([key, value], i) => {
      const x = 2.6 + 4.07 * i;
      const fill = n === 3 ? [plum, blush, peach][i] : palette[i];
      oval(s, x - 1.31, 3.61, 2.62, 1.12, fill, { rotate: 342 });
      cap(s, key, x - 1.94, 5.28, 3.88, berry, centered);
      text(s, value, x - 1.91, 5.77, 3.82, 0.64, 22, wine, { ...book, ...centered, italic: true });
    });
  } else {
    const fg = n === 7 ? ivory : wine;
    const line = n === 7 ? blush : berry;
    box(s, 0.67, 0.6, 2.21, 5.94, blush);
    brush(1.16, 1.02, 1.08);
    cap(s, p.eyebrow, 3.53, 0.67, 8.73, line);
    text(s, p.title, 3.49, 1.23, 9.18, 0.91, 34, fg, { ...book, italic: true });
    text(s, p.body, 3.53, 2.4, 8.95, 0.98, 17, fg);
    p.points.forEach(([key, value], i) => {
      const y = 3.78 + i * 0.93;
      stroke(s, 3.54, y, 12.53, y, line, 0.8);
      cap(s, key, 3.56, y + 0.29, 2.77, line);
      text(s, value, 6.48, y + 0.12, 6.02, 0.63, 21, fg, book);
    });
  }
  foot(s, d, n, n === 7 ? blush : wine);
}

// The raised page is the local draft. A second offset page represents the shared copy.
function offline(s, d, p, n) {
  const { dark: navy, soft: ice, accent: blue } = d;
  const red = "FF805E", faint = "9DBED8";
  const sheet = (x, y, scale, fill, mark) => {
    const u = scale;
    box(s, x, y, 3.12 * u, 3.78 * u, fill);
    const ink = fill === white ? navy : white;
    disc(s, x + 0.52 * u, y + 0.54 * u, 0.19 * u, mark);
    for (const [i, length] of [2.18, 1.86, 2.37, 1.31].entries()) {
      box(s, x + u * 0.37, y + u * (1.28 + i * 0.49), length * u, 0.105 * u, ink);
    }
  };
  const strongPage = n === 3 || n === 7;
  const bg = strongPage ? navy : ice, fg = strongPage ? white : navy;
  s.background = { color: bg };
  if (!n) {
    sheet(9.11, 0.78, 1.03, navy, red);
    sheet(8.13, 1.61, 1.03, blue, white);
    sheet(7.16, 2.43, 1.03, white, blue);
    disc(s, 10.08, 5.89, 0.71, red);
    stroke(s, 9.73, 5.88, 9.99, 6.12, navy, 5);
    stroke(s, 9.97, 6.13, 10.45, 5.61, navy, 5);
    cap(s, p.eyebrow, 0.82, 0.86, 6, blue);
    text(s, "Offline\nby design", 0.75, 1.66, 6.11, 2.13, 57, navy, strong);
    text(s, p.body, 0.81, 4.48, 5.7, 1.04, 20, navy);
  } else {
    cap(s, p.eyebrow, 0.76, 0.56, 8, strongPage ? ice : blue);
    if (n === 1 || n === 4 || n === 6) {
      text(s, p.title, 0.73, 1.23, 6.03, 1.59, 33, navy, strong);
      text(s, p.body, 0.78, 3.06, 5.97, 1.65, 18, navy, { valign: "top" });
      sheet(1.26, 4.71, 0.4, navy, red);
      sheet(0.8, 5.03, 0.4, blue, white);
      p.points.forEach(([key, value], i) => {
        const x = 7 + i * 0.33, y = 0.87 + i * 1.83;
        box(s, x + 0.12, y + 0.13, 4.81, 1.51, faint);
        box(s, x, y, 4.81, 1.51, i === 2 ? blue : white);
        disc(s, x + 0.41, y + 0.48, 0.13, i === 2 ? red : blue);
        cap(s, key, x + 0.8, y + 0.31, 3.75, i === 2 ? white : blue);
        text(s, value, x + 0.79, y + 0.77, 3.87, 0.5, 20, i === 2 ? white : navy, strong);
      });
    } else {
      text(s, p.title, 0.71, 1.13, 11.96, 0.82, 36, fg, strong);
      text(s, p.body, 0.76, 2.23, 11.13, 0.82, 18, fg);
      p.points.forEach(([key, value], i) => {
        const x = 0.79 + 4.02 * i, y = 3.69 + (n === 5 ? 0.32 * (2 - i) : 0.23);
        box(s, x + 0.13, y + 0.14, 3.49, 1.99, i === 2 ? red : faint);
        box(s, x, y, 3.49, 1.99, i === 2 ? blue : white);
        cap(s, key, x + 0.26, y + 0.33, 3.02, i === 2 ? white : blue);
        text(s, value, x + 0.25, y + 0.87, 3.03, 0.74, n === 3 ? 24 : 18, i === 2 ? white : navy, strong);
      });
    }
  }
  foot(s, d, n, fg);
}
const draw = {
  "business-plan": cart, "pitch-deck": rail, "company-profile": joinery, marketing: nightTour,
  "project-proposal": playKit, "sales-report": pricing, education: poetry, "thesis-defense": archaeology,
  medical: visit, "artificial-intelligence": prototype, portfolio: stage, "product-roadmap": offline,
};

const requested = new Set(process.argv.slice(2));
const batch = decks.filter(d => !requested.size || requested.has(d.slug));
if (requested.size && batch.length !== requested.size) throw new Error("Unknown template slug");
await fs.mkdir(output, { recursive: true });
for (const deck of batch) {
  if (deck.slides.length !== 8 || deck.slides.slice(1).some(p => p.points.length !== 3)) {
    throw new Error(`Unexpected slide sequence in ${deck.slug}`);
  }
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "FreeAIPPT";
  pptx.title = deck.shortName;
  pptx.subject = deck.description;
  pptx.theme = { headFontFace: serif, bodyFontFace: sans, lang: "en-US" };
  deck.slides.forEach((page, index) => {
    const slide = pptx.addSlide();
    draw[deck.categorySlug](slide, deck, page, index);
  });
  await pptx.writeFile({ fileName: fileURLToPath(new URL(deck.slug + ".pptx", output)), compression: true });
}
