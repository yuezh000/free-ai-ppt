import {
  generateTemplateBatch, bold, center, code, italic, mono, right, serif, serifBold, white,
} from "./template-canvas.mjs";

const seed = new URL("../lib/template-seeds-2026-12-28.json", import.meta.url);
const heavy = { ...bold, ...center };
const book = { ...serifBold, ...center };
const background = (s, color) => s.box(0, 0, 960, 540, color);
const spread = (s, x, w, draw) => {
  const step = w / s.page.items.length;
  s.page.items.forEach(([label, value], i) => draw(x + i * step, step, label, value, i));
};

function captions(s, x, y, width, color, style = {}) {
  spread(s, x, width, (left, step, label, value, i) =>
    s.pair(i, left, y, step, color, { align: "center", ...style }));
}

function dash(d, x, y, end, color, w = 6) {
  for (; x + w <= end; x += w * 1.7) d.line(x, y, x + w, y, color, 1.3);
}

// The film lab. A canister on the booking rail represents a paid roll.
function canister(d) {
  const ink = "17232D", gold = "FFAE35", black = "080F19", rim = "475862";
  d.box(42, 1, 40, 27, black);
  d.box(48, 2, 8, 20, rim);
  d.oval(62, 3, 20, 3, rim);
  d.oval(62, 3, 11, 1.7, black);
  d.box(5, 25, 112, 146, ink);
  d.box(0, 21, 122, 12, black);
  d.oval(61, 21, 61, 6, rim);
  d.oval(61, 20, 47, 4, ink);
  d.box(5, 36, 112, 123, gold);
  d.box(5, 36, 10, 123, "D86E21");
  d.box(102, 36, 15, 123, "E88520");
  d.box(23, 36, 6, 123, "FFCA65");
  d.box(5, 108, 112, 22, "E94128");
  d.path("FFF0C0", [[16, 130], [54, 108], [93, 108], [55, 130]]);
  d.box(0, 162, 122, 12, black);
  d.oval(61, 174, 61, 4, rim);
  d.dot(62, 72, 25, ink);
  d.dot(62, 72, 18, "77C2BC");
  d.dot(62, 72, 11, ink);
  d.dot(68, 66, 4, "FFF0C0");
  for (let i = 0; i < 11; i++) d.box(36 + 5 * i, 139, 1 + (i % 3), 11, black);
}

function negative(d) {
  d.box(0, 0, 320, 132, "1E151B");
  for (let i = 0; i < 19; i++) {
    for (const y of [5, 119]) d.box(7 + 16 * i, y, 9, 8, "9A5750");
  }
  for (let i = 0; i < 2; i++) {
    const x = 5 + 156 * i;
    d.box(x, 18, 150, 96, i ? "DD7038" : "F79948");
    d.dot(x + 97 - i * 32, 54, 19, "FFDD7B");
    d.path("884538", [[x, 93], [x + 45, 47 + i * 38], [x + 93, 82], [x + 150, 42], [x + 150, 114], [x, 114]]);
    d.path("381E27", [[x, 66], [x + 70, 97], [x + 150, 72 + i * 16], [x + 150, 114], [x, 114]]);
  }
}

function film(s) {
  const { n, a, ink, paper } = s;
  const light = "A3DDD6";
  background(s, ink);
  if (!n || n === 7) {
    s.art("Exposed strip", 551, 179, 1.23, negative);
    s.art("Roll shadow", 523, 386, 1, d => d.oval(124, 22, 124, 20, "0A151E"));
    s.art("Roll of film", 535, 68, 1.92, canister);
    s.tag(51, 70, 458, a, code);
    s.title(46, 106, 477, 188, n ? 62 : 82, paper, bold, n ? 2 : 1);
    s.body(51, 294, 438, 98, 21, light);
    if (n) spread(s, 51, 462, (x, w, l, v, i) => s.pair(i, x, 409, w, paper, { caption: a, size: 20 }));
  } else {
    s.tag(46, 28, 510, a, code);
    s.title(44, 52, 878, 63, 43, paper);
    s.body(46, 120, 829, 63, 19, light);
    if ([3, 5, 6].includes(n)) {
      const filled = n === 3 ? 6 : n === 5 ? 8 : 4;
      const slots = Math.max(filled, 6), pitch = 839 / slots;
      for (let i = 0; i < slots; i++) {
        const x = 60 + (i + .5) * pitch;
        if (i < filled) s.art("Roll " + (i + 1), x - 43, 202, .7, canister);
        else {
          s.box(x - 40, 218, 80, 106, null, "658C8D", 1.5);
          s.line(x - 10, 271, x + 10, 271, light, 2);
        }
        s.box(x - pitch / 2 + 5, 340, pitch - 10, 6, i < 6 ? a : light);
      }
      captions(s, 42, 385, 876, paper, { size: 31, caption: a, fontFace: mono });
    } else if (n === 2) {
      spread(s, 45, 870, (x, w, l, v, i) => {
        s.label(l, x, 231, w, a);
        s.text(v, x - 3, 255, w - 37, 92, 62, paper, code);
        if (i < 2) s.text(i ? "=" : "−", x + 195, 258, 55, 81, 41, light, heavy);
      });
      for (const x of [47, 343, 639]) s.art("Test strip", x, 361, .85, negative);
    } else {
      spread(s, 48, 880, (x, w, l, v) => {
        s.box(x, 224, 414, 172, paper);
        for (let j = 0; j < 7; j++) s.dot(x + 305, 229 + j * 27, 4, ink);
        s.dot(x, 310, 15, ink);
        s.dot(x + 414, 310, 15, ink);
        s.label(l, x + 31, 262, 259, ink);
        s.text(v, x + 31, 295, 256, 56, 25, ink, bold);
        if (n === 4) s.text("SKY", x + 310, 268, 91, 83, 28, ink, { ...code, ...center });
        else s.art("Counter roll", x + 322, 268, .56, canister);
        dash(s, x + 35, 369, x + 273, ink, 4);
      });
    }
  }
  s.footer(paper);
}

// Two speech clocks face each other. A hollow partner marks an early exit.
function talk(d, color, face, side, minute, active = true) {
  const x = side ? 155 : 33;
  d.path(active ? color : null, [[x, 128], [x + (side ? 8 : -7), 176], [x + (side ? -47 : 46), 135]], color, 4);
  d.oval(98, 78, 96, 76, active ? color : "F5EFFF", color, 4);
  if (!active) return;
  d.dot(98, 77, 56, face);
  for (let i = 0; i < 12; i++) {
    const r = Math.PI * i / 6;
    d.line(98 + Math.cos(r) * 43, 77 + Math.sin(r) * 43, 98 + Math.cos(r) * 48, 77 + Math.sin(r) * 48, color, i % 3 ? 2 : 4);
  }
  d.line(98, 77, 98, 42, color, 5);
  d.line(98, 77, 98 + Math.sin(minute) * 31, 77 - Math.cos(minute) * 31, color, 6);
  d.dot(98, 77, 6, color);
}

function exchange(s) {
  const { n, ink, a, paper } = s;
  const mint = "95F0CD";
  background(s, paper);
  const clock = (x, y, k, flip, active, minute = flip ? 3.9 : 1.35) =>
    s.art(flip ? "Reply timer" : "Opening timer", x, y, k, d => talk(d, flip ? ink : a, flip ? mint : "FFF1BB", flip, minute, active));
  if (!n) {
    s.tag(120, 33, 720, ink, center);
    s.title(39, 64, 882, 94, 73, ink, heavy);
    clock(172, 170, 1.39, false);
    clock(514, 170, 1.39, true);
    s.body(115, 427, 730, 53, 21, ink, center);
  } else if (n === 3) {
    s.tag(45, 25, 600, ink);
    s.title(44, 55, 880, 62, 46, ink);
    s.body(46, 120, 844, 58, 18, ink);
    for (let i = 0; i < 6; i++) {
      const x = 49 + 291 * (i % 3), y = 195 + 96 * Math.floor(i / 3);
      s.box(x, y, 272, 87, white);
      clock(x + 50, y + 9, .4, false);
      clock(x + 144, y + 9, .4, true, i < 4);
    }
    captions(s, 43, 397, 874, ink, { size: 32 });
  } else if (n === 2) {
    s.tag(90, 34, 780, ink, center);
    s.title(25, 61, 910, 77, 47, ink, heavy);
    s.body(94, 142, 772, 60, 19, ink, center);
    s.line(185, 295, 768, 295, ink, 3);
    clock(101, 219, .91, false);
    clock(681, 219, .91, true);
    s.dot(480, 295, 53, mint, ink, 3);
    for (const dir of [-1, 1]) {
      const x = 480 + 25 * dir, y = 295 - 11 * dir;
      s.line(480 - 25 * dir, y, x, y, ink, 4);
      s.line(x - 11 * dir, y - 11, x, y, ink, 4);
      s.line(x - 11 * dir, y + 11, x, y, ink, 4);
    }
    captions(s, 45, 398, 870, ink, { size: 24 });
  } else if (n === 5) {
    s.tag(44, 27, 789, ink);
    s.title(43, 52, 868, 66, 45, ink);
    s.body(45, 122, 855, 61, 19, ink);
    s.line(128, 298, 836, 298, ink, 3);
    [190, 480, 770].forEach((x, i) => {
      s.dot(x, 298, 86, i === 1 ? mint : "FFD5BE");
      if (i === 0) {
        s.box(x - 53, 257, 106, 79, ink);
        s.path("FFF0CC", [[x - 51, 259], [x, 298], [x + 51, 259]]);
      } else {
        clock(x - 57, 250, .58, i === 2);
        if (i === 2) {
          s.dot(x + 41, 340, 21, mint, ink, 2);
          s.line(x + 32, 339, x + 39, 346, ink, 3);
          s.line(x + 39, 346, x + 50, 331, ink, 3);
        }
      }
    });
    captions(s, 45, 402, 870, ink, { size: 23 });
  } else {
    s.tag(48, 33, 670, ink);
    s.title(46, 62, 880, 77, 44, ink);
    s.body(48, 143, 840, 60, 19, ink);
    spread(s, 49, 880, (x, w, l, v, i) => {
      const y = i ? 276 : 235, fill = i ? ink : "FFD1C2", color = i ? paper : ink;
      s.box(x, y, 419, 160, fill);
      const edge = x + (i ? 377 : 34);
      s.path(fill, [[edge, y + 155], [edge, y + 190], [edge + (i ? -44 : 44), y + 155]]);
      s.label(l, x + 22, y + 37, 275, color);
      s.text(v, x + 22, y + 63, 278, 63, 26, color, bold);
      if (n === 6) {
        for (const k of [0, 1]) s.box(x + 334 + k * 21, y + 60, 11, 40, color);
      } else clock(x + 308, y + 42, .43, !i, true, n === 1 && i ? 0 : undefined);
    });
  }
  s.footer(ink);
}


// Framing studio. The mat is cut with four separate strips so its bottom
// edge can be lifted in PowerPoint without moving the print underneath it.
function frame(s, x, y, k, { ash = false, reveal = true, tall = false } = {}) {
  const h = tall ? 445 : 323;
  const wood = ash ? "D6AB66" : "75391F", bevel = ash ? "FFDB8C" : "A2572D";
  s.art("Mitered frame", x, y, k, d => {
    d.box(0, 0, 362, h, wood);
    d.path(bevel, [[0, 0], [362, 0], [339, 23], [23, 23]]);
    d.path("523120", [[362, 0], [362, h], [339, h - 23], [339, 23]]);
    d.path(ash ? "B58950" : "61351C", [[0, h], [362, h], [339, h - 23], [23, h - 23]]);
    for (const offset of [4, 15, 21]) d.box(offset, offset, 362 - offset * 2, h - offset * 2, null, offset === 15 ? "4E2E21" : "EBBD76", 1.5);
    d.box(23, 23, 316, h - 46, "FFF9E7");
  });
  const move = tall ? 122 : 0;
  s.art("Lighthouse print", x, y + move * k, k, d => {
    d.box(55, 54, 252, 175, "93C7CF");
    d.dot(137, 111, 36, "FFE395");
    d.box(55, 157, 252, 72, "206E78");
    for (let j = 0; j < 5; j++) d.line(62 + j * 3, 165 + j * 9, 151 - j * 10, 165 + j * 9, "B9DCD0", 2);
    d.path("334B4A", [[92, 229], [163, 192], [185, 162], [234, 148], [307, 161], [307, 229]]);
    d.path("263132", [[149, 229], [218, 179], [251, 192], [307, 174], [307, 229]]);
    d.path("FFFAE1", [[204, 160], [210, 99], [230, 99], [236, 160]]);
    d.path("C04025", [[207, 136], [208, 121], [232, 121], [234, 136]]);
    d.box(213, 84, 14, 15, "FFF3A8", "2D3030", 2);
    d.path("A3351F", [[204, 85], [220, 74], [236, 85]]);
    d.box(201, 99, 38, 5, "303A36");
    d.box(218, 145, 7, 15, "303A36");
    d.curve([[238, 248], [253, 252, 251, 228, 246, 245], [242, 258, 262, 231, 256, 251], [269, 241, 262, 255, 286, 244]], "392B29", 1.8);
  });
  if (tall) s.box(x + 55 * k, y + 54 * k, 252 * k, 122 * k, "93C7CF");
  s.art("Mat opening", x, y, k, d => {
    const mat = "F8F0D5", lower = (reveal ? 261 : 233) + move;
    d.box(24, 24, 314, 30, mat);
    d.box(24, 54, 31, h - 78, mat);
    d.box(307, 54, 31, h - 78, mat);
    d.box(55, lower, 252, h - lower - 24, mat);
    d.box(55, 54, 252, lower - 54, null, "9C8665", 1.2);
  });
}

function studio(s) {
  const { n, ink, paper } = s;
  const light = ![0, 4, 7].includes(n), color = light ? ink : paper;
  background(s, light ? paper : ink);
  if (!n || [1, 4, 7].includes(n)) {
    const swap = n === 1 || n === 4, x = swap ? 504 : 47;
    if (n === 4) {
      for (const j of [0, 1]) {
        s.art("Corner finish", 62 + 118 * j, 95 + 92 * j, .87, d => {
          d.path(j ? "C99450" : "994F25", [[0, 0], [303, 0], [255, 54], [53, 54], [53, 229], [0, 276]]);
          d.line(0, 0, 53, 54, "3A2017", 2.5);
          for (const p of [7, 40, 48]) d.curve([[p, 275 - p], [p, p], [303 - p, p]], p === 40 ? "522D1A" : "F4C675", 2);
        });
      }
      s.line(227, 364, 407, 364, paper, 1);
      s.line(227, 354, 227, 374, paper, 2);
      s.line(407, 354, 407, 374, paper, 2);
    } else frame(s, swap ? 42 : 509, 75, 1.12);
    s.tag(x, 65, 416, color);
    s.line(x, 104, x + 108, 104, light ? "8D5923" : "ECC289", 2);
    s.title(x - 1, 114, 425, 148, n ? 46 : 55, color, serifBold, n === 1 || n === 4 ? 3 : 2);
    s.body(x, 263, 398, 106, n ? 18 : 22, color, { fontFace: serif });
    if (n) spread(s, x, 414, (left, w, l, v, i) => s.pair(i, left, 397, w, color, { size: 18 }));
  } else {
    s.tag(50, 19, 860, ink, center);
    s.title(36, 41, 888, 60, 40, ink, book);
    s.body(76, 99, 808, 57, 18, ink, center);
    if (n === 5) {
      for (let i = 0; i < 4; i++) frame(s, 50 + i * 218, 195, .55);
      captions(s, 48, 399, 864, ink, { size: 23, fontFace: serif });
    } else {
      for (const i of [0, 1]) {
        const tall = n === 6 && i === 1, k = tall ? .53 : .73;
        const cx = 266 + i * 428;
        frame(s, cx - 181 * k, 171, k, { ash: n === 2 && !!i, reveal: n !== 3 || !!i, tall });
        s.pair(i, cx - 196, 417, 392, ink, { align: "center", size: 22, fontFace: serif, gap: 21 });
      }
    }
  }
  s.footer(color);
}

// A gondola hangs from a continuous cable across a series of mountain ridges.
function cabin(s, cx, top, k, shade = "E84A32") {
  s.art("Suspended cabin", cx - 67 * k, top, k, d => {
    const metal = "1C1747";
    d.line(67, 0, 67, 43, metal, 8);
    d.line(52, 3, 83, -3, metal, 7);
    d.line(46, 45, 90, 45, metal, 9);
    d.path(shade, [[16, 48], [119, 48], [133, 77], [133, 129], [112, 153], [23, 153], [2, 129], [2, 77]], metal, 5);
    d.path("FFDB91", [[21, 59], [113, 59], [122, 82], [122, 109], [13, 109], [13, 82]], metal, 3);
    for (const x of [46, 87]) d.line(x, 58, x, 110, metal, 5);
    d.box(17, 121, 102, 6, "F99F52");
    d.line(67, 110, 67, 150, metal, 2);
    d.line(26, 66, 17, 87, "FFF7D2", 4);
    d.line(64, 66, 53, 90, "FFF7D2", 4);
    d.line(28, 154, 108, 154, metal, 6);
  });
}

function ridge(s, height, x) {
  s.art("Alpine sunset", 0, height, 1, d => {
    d.box(0, 0, 960, 540 - height, "EC837D");
    d.box(0, 0, 960, 43, "9863AA");
    d.box(0, 43, 960, 35, "C96F9A");
    d.box(0, 116, 960, 75, "FFAC6A");
    d.dot(x, 123, 65, "FFE4AB");
    d.path("785B9B", [[0, 126], [120, 85], [210, 155], [325, 107], [484, 182], [590, 144], [652, 171], [808, 81], [960, 142], [960, 285], [0, 285]]);
    d.path("FBE6CA", [[725, 129], [808, 81], [907, 121], [820, 106], [833, 126], [790, 106]]);
    d.path("FBE6CA", [[36, 114], [120, 85], [172, 125], [116, 103], [85, 119], [95, 105]]);
    d.path("453874", [[0, 157], [133, 184], [279, 135], [488, 224], [637, 183], [780, 223], [960, 146], [960, 285], [0, 285]]);
    d.path("1E194E", [[0, 189], [240, 238], [431, 263], [681, 225], [886, 192], [960, 204], [960, 540 - height], [0, 540 - height]]);
    for (let i = 0; i < 22; i++) {
      const u = 19 + 43 * i, v = 210 + Math.min(i, 21 - i) * 5.4;
      for (let j = 0; j < 3; j++) {
        const h = v - (i % 4) * 5 + j * 10;
        d.path("1E194E", [[u, h - 28], [u + 9 + j * 3, h + 8], [u - 9 - j * 3, h + 8]]);
      }
      d.line(u, v, u, v + 32, "1E194E", 4);
    }
  });
}

function gondola(s) {
  const { n, ink, a, paper } = s;
  background(s, ink);
  if (!n || n === 7 || n === 5) {
    s.tag(54, 27, 859, a, center);
    s.title(40, 51, 880, 78, n ? 47 : 62, paper, book);
    s.body(88, 127, 784, 57, n ? 18 : 21, paper, center);
    ridge(s, 194, n === 5 ? 330 : 570);
    s.line(0, 354, 960, 179, "15133A", 4);
    const hang = (x, k) => cabin(s, x, 354 - 175 * x / 960, k);
    if (!n) {
      hang(711, 1.33);
      hang(194, .59);
    } else {
      [190, 480, 770].forEach(x => hang(x, .51));
      s.box(0, 411, 960, 79, ink);
      captions(s, 44, 417, 872, paper, { size: 22, caption: a });
    }
  } else if (n === 4) {
    s.tag(46, 32, 882, a);
    s.title(43, 60, 850, 64, 42, paper, serifBold);
    s.body(46, 128, 808, 56, 19, paper);
    s.box(46, 211, 868, 243, paper);
    s.art("Desk card sky", 59, 224, 1, d => {
      d.box(0, 0, 409, 217, "ED827B");
      d.box(0, 0, 409, 51, "B56D9E");
      d.dot(123, 115, 55, "FFE4AB");
      d.path("785B9B", [[0, 90], [151, 170], [222, 131], [340, 183], [409, 145], [409, 217], [0, 217]]);
      d.path(ink, [[0, 146], [146, 207], [328, 152], [409, 169], [409, 217], [0, 217]]);
      d.line(0, 76, 409, 8, ink, 3);
    });
    cabin(s, 328, 255, .88);
    s.pair(0, 496, 241, 396, ink, { fontFace: serif, size: 37 });
    s.line(496, 332, 870, 332, ink, 1.5);
    s.pair(1, 496, 348, 396, ink, { size: 22 });
  } else if (n === 3) {
    s.tag(45, 25, 792, a);
    s.title(44, 53, 878, 67, 43, paper, serifBold);
    s.body(46, 126, 821, 62, 19, paper);
    for (let i = 0; i < 20; i++) {
      const x = 78 + (i % 10) * 82, y = 216 + Math.floor(i / 10) * 86;
      s.box(x, y, 64, 71, i < 12 ? paper : "FFAA73");
      cabin(s, x + 32, y + 8, .34, i < 12 ? "E84A32" : "7662A7");
    }
    captions(s, 44, 398, 872, paper, { size: 24, caption: a });
  } else {
    s.tag(45, 25, 792, a);
    s.title(44, 53, 878, 67, 43, paper, serifBold);
    s.body(46, 126, 821, 62, 19, paper);
    const peach = "FFCD99";
    spread(s, 45, 880, (x, w, l, v, i) => {
      const y = 223, width = w - 12;
      s.box(x, y, width, 223, i === 1 ? peach : paper);
      s.box(x, y, width, 11, i === 1 ? "FF836C" : "AF94E1");
      s.dot(x, y + 82, 9, ink);
      s.dot(x + width, y + 82, 9, ink);
      dash(s, x + 18, y + 82, x + width - 14, ink);
      s.label(l, x + 30, y + 34, width - 80, ink);
      s.text(v, x + 11, y + 104, width - 22, 85, 29, ink, book);
      if (n === 6) {
        s.line(x + width - 53, 254, x + width - 30, 277, ink, 4);
        s.line(x + width - 53, 277, x + width - 30, 254, ink, 4);
      } else cabin(s, x + width - 45, 243, .32);
    });
  }
  s.footer(paper);
}


// Skatepark site plan. Board groups are deliberately movable on the plan.
function skateboard(s, x, y, k, lime = false) {
  s.art("Skateboard underside", x, y, k, d => {
    const ink = "20221D", paint = lime ? "CCFA39" : "FF6B41";
    d.path(paint, [[65, 1], [25, 1, 4, 34, 6, 72], [14, 143, 14, 205, 6, 277],
      [3, 327, 28, 351, 65, 351], [100, 351, 128, 326, 124, 276], [116, 203, 116, 143, 124, 72],
      [128, 30, 104, 1, 65, 1]], ink, 4);
    d.path(ink, [[12, 202], [87, 123], [59, 184], [117, 141], [24, 252], [54, 191]]);
    for (const v of [77, 275]) {
      d.box(49, v - 28, 33, 55, "66675F", ink, 3);
      for (const u of [54, 76]) for (const j of [-21, 20]) d.dot(u, v + j, 3, ink);
      d.box(13, v - 8, 104, 16, "DCDDCA", ink, 3);
      for (const u of [0, 103]) {
        d.box(u + 3, v - 21, 21, 42, "F9F4E0", ink, 3);
        d.line(u + 9, v - 21, u + 9, v + 21, ink, 2);
        d.line(u + 18, v - 21, u + 18, v + 21, ink, 2);
      }
    }
    for (const j of [18, 28, 38]) d.line(47, j + 279, 84, j + 279, ink, 3);
  });
}

function rack(s, x, y, full) {
  s.art("Board rack", x, y, 1, d => {
    d.box(0, 0, 230, 142, "D5D4C7", "20221D", 2);
    for (let j = 0; j < 5; j++) d.box(5 + j * 54, 5, 5, 132, "20221D");
  });
  for (let i = 0; i < full; i++) skateboard(s, x + 15 + i * 54, y + 17, .30, i % 2);
}

function skatepark(s) {
  const { n, ink, paper, a } = s;
  const orange = "FF6B41";
  const dark = ![1, 4, 6].includes(n);
  const color = dark ? paper : ink;
  background(s, dark ? ink : paper);
  if (!n || n === 7) {
    s.path(a, [[511, 0], [960, 0], [960, 470], [720, 470]]);
    for (let i = 0; i < 6; i++) s.line(541 + 23 * i, 0, 755 + 23 * i, 469, ink, 5);
    skateboard(s, 681, 31, 1.15);
    s.tag(45, 62, 458, a, code);
    s.title(43, 99, 505, 182, n ? 59 : 80, paper, bold, n ? 3 : 1);
    s.body(47, 281, 434, 97, 21, paper);
    if (n) spread(s, 47, 504, (x, w, l, v, i) => s.pair(i, x, 403, w, paper, { size: 20, caption: a }));
  } else {
    s.tag(43, 29, 712, dark ? a : ink, code);
    s.title(41, 55, 880, 68, 43, color);
    s.body(44, 127, 864, 60, 18.5, color);
    if ([1, 4].includes(n)) {
      s.box(46, 212, 864, 176, "DCDCCE");
      s.box(565, 212, 211, 176, "FFFFFF");
      for (let j = 0; j < 6; j++) s.box(665, 218 + j * 29, 5, 16, "85877A");
      s.label("Path", 786, 265, 112, ink, center);
      s.line(775, 305, 862, 305, ink, 2);
      s.box(313, 232, 112, 136, ink);
      for (let j = 0; j < 4; j++) s.box(318 + j * 27, 237, 20, 126, "AFB09D");
      if (n === 1) {
        [102, 162, 222, 589, 701].forEach((x, i) => skateboard(s, x, i % 2 ? 250 : 226, .33, i === 1));
      } else {
        rack(s, 64, 227, 2);
        s.box(571, 225, 198, 147, null, "B73915", 3);
        s.line(572, 225, 768, 372, "B73915", 3);
        s.line(572, 372, 768, 225, "B73915", 3);
      }
      const order = n === 1 ? [0, 1] : [1, 0];
      order.forEach((id, i) => s.pair(id, 46 + i * 423, 402, 428, ink, { align: "center", size: 23 }));
    } else if (n === 2 || n === 6) {
      if (n === 2) {
        s.box(44, 211, 416, 180, a);
        s.box(495, 211, 419, 180, paper);
        s.art("Excluded hardware", 695, 302, 1, d => {
          d.box(-12, -48, 24, 100, "B1B1A5", ink, 3);
          for (let j = 0; j < 7; j++) d.line(-12, -19 + j * 10, 11, -12 + j * 10, ink, 2);
          d.box(-30, -51, 60, 22, "BBBDAE", ink, 3);
          d.dot(0, 0, 72, null, "B73915", 7);
          d.line(-51, 51, 51, -51, "B73915", 7);
        });
      }
      rack(s, n === 2 ? 137 : 315, 230, n === 2 ? 2 : 4);
      if (n === 6) skateboard(s, 614, 239, .36);
      captions(s, 43, 408, 874, color, { size: 23, caption: dark ? a : ink });
    } else {
      spread(s, 45, 882, (x, w, l, v, i) => {
        s.box(x, 231, w - 17, 207, i === 2 ? a : paper);
        s.box(x, 231, w - 17, 9, i === 2 ? a : orange);
        s.label(l, x + 19, 281, w - 44, ink, code);
        s.text(v, x + 18, 307, w - 42, 83, n === 3 ? 46 : 28, ink, bold);
        s.line(x + 19, 400, x + w - 38, 400, ink, 2);
      });
    }
  }
  s.footer(color);
}

// The four blades are cut from a common point. Each order stays as a single
// receipt, including the large party order on the web channel.
function pinwheel(s, cx, cy, k, accent) {
  const colors = [accent, "F2A628", "006D74", "444EBA"];
  s.art("Paper pinwheel", cx, cy, k, d => {
    d.box(-4, 0, 8, 243, "BF8C51");
    d.line(0, 0, 0, 243, "6A4935", 1);
    for (let i = 0; i < 4; i++) {
      const turn = (x, y) => [[x, y], [-y, x], [-x, -y], [y, -x]][i];
      d.path(colors[i], [[0, 0], turn(-158, -46), turn(-66, -163), turn(0, -81)]);
      d.path("FAE7BA", [[0, 0], turn(-66, -163), turn(0, -81)]);
      d.path(colors[i], [[0, 0], turn(-24, -84), turn(0, -81)]);
    }
    d.dot(0, 0, 16, "FFF9E5", "1A2747", 3);
    d.dot(0, 0, 7, "1A2747");
  });
}
function receipt(s, x, y, amount, marked, fill) {
  const color = marked ? white : s.ink;
  s.art("Order slip", x, y, 1, d => {
    const teeth = Array.from({ length: 8 }, (_, i) => [[78 - i * 10, 107], [73 - i * 10, 100]]).flat();
    d.path(marked ? s.a : fill, [[0, 0], [78, 0], ...teeth, [0, 105]]);
    for (let i = 0; i < 13; i++) d.box(11 + i * 4.5, 12, i % 3 + 1, 15, color);
    d.line(9, 36, 69, 36, color);
    d.line(9, 81, 69, 81, color);
  });
  s.text("$" + amount + "*", x, y + 37, 78, 42, 17.5, color, { ...code, ...center });
}

function orders(s) {
  const { n, ink, a, paper } = s;
  background(s, paper);
  if (!n || n === 7) {
    s.box(0, 0, 960, 30, a);
    pinwheel(s, 708, 233, 1.08, a);
    s.tag(47, 87, 490, a, code);
    s.title(43, 116, 499, 162, n ? 54 : 60, ink, bold, n ? 2 : 3);
    s.body(46, 282, 446, 102, 21, ink);
    if (n) spread(s, 45, 492, (x, w, l, v, i) => s.pair(i, x, 409, w, ink, { size: 20, caption: a }));
  } else {
    s.tag(44, 22, 750, a, code);
    s.title(43, 50, 870, 63, 43, ink);
    s.body(46, 111, 850, 64, 18.5, ink);
    if (n === 1) {
      s.box(50, 205, 857, 166, "F0DCA8");
      for (let j = 0; j < 3; j++) pinwheel(s, 404 + j * 76, 268, .32, a);
      s.path(ink, [[326, 299], [636, 299], [609, 362], [353, 362]]);
      for (let i = 0; i < 8; i++) s.box(379 + 27 * i, 311, 14, 38, paper);
    } else if (n === 5) {
      s.box(44, 197, 163, 155, ink);
      receipt(s, 86, 222, 60, true, paper);
      s.line(229, 213, 229, 337, a, 2);
      for (let i = 0; i < 9; i++) {
        const x = 247 + i * 74;
        s.box(x, 206, 68, 138, i < 6 ? "ECD9AB" : "A5E4D8");
        s.line(x + 7, 225, x + 61, 225, ink, 2);
        s.line(x + 7, 322, x + 61, 322, ink, 2);
        s.text("$20*", x, 240, 68, 66, 17, ink, { ...code, ...center });
      }
    } else if (n === 6) {
      for (const [i, v] of [24, 20].entries()) {
        const y = 199 + i * 85;
        s.label(i ? "Without party" : "Reported", 47, y + 17, 201, ink);
        s.box(254, y, v * 24, 54, i ? "006D74" : a);
        s.text("$" + v + "*", 256 + v * 24, y, 100, 54, 23, ink, { ...code, ...center });
      }
    } else {
      const count = n === 2 ? 6 : n === 3 ? 4 : 10, first = 480 - (count * 86 - 8) / 2;
      s.box(38, 196, 884, 158, ink);
      for (let i = 0; i < count; i++) {
        const party = i === count - 1 && n !== 2;
        const web = i >= 6 || n === 3;
        receipt(s, first + 86 * i, 223, party ? 60 : 20, party, web ? "A5E4D8" : paper);
      }
    }
    s.line(43, 380, 917, 380, ink, 1.3);
    captions(s, 42, 398, 876, ink, { size: n === 1 ? 22 : 28, fontFace: mono, caption: a });
  }
  s.footer(ink);
}


// Two habitats with identical gecko geometry. The viewer can move the whole
// animal between the panels, including every toe and the coiled tail.
function gecko(s, x, y, k, sandy = false) {
  s.art("Spotted gecko", x, y, k, d => {
    const skin = sandy ? "DA9445" : "84C755", spots = sandy ? "A14B23" : "368946";
    const outline = sandy ? "8D4B32" : "17623E";
    const tail = [[138, 89], [81, 59, 16, 70, 10, 131], [5, 197, 103, 199, 93, 143],
      [87, 109, 41, 119, 51, 147]];
    d.curve(tail, outline, 22);
    d.curve(tail, skin, 16);
    d.dot(51, 147, 8, skin);
    for (const [px, py, sign] of [[134, 93, -1], [159, 117, 1], [227, 93, -1], [221, 115, 1]]) {
      const off = px < 180 ? -1 : 1;
      const fx = px + off * (px === 159 ? 23 : 62), fy = py + sign * 53;
      const leg = [[px, py], [px + (px === 159 ? 12 : 36) * off, py + sign * 26], [fx, fy]];
      d.curve(leg, outline, 20);
      d.curve(leg, skin, 15);
      d.dot(fx, fy, 8, skin);
      for (const [u, v] of [[-12, 17], [7, 21], [24, 12], [22, -6]]) {
        d.line(fx, fy, fx + u * off, fy + v * sign, outline, 4);
        d.dot(fx + u * off, fy + v * sign, 5, outline);
        d.dot(fx + u * off, fy + v * sign, 3, skin);
      }
    }
    d.path(skin, [[94, 78], [126, 60, 168, 57, 199, 72], [226, 85, 232, 76, 261, 66],
      [299, 55, 366, 68, 378, 96], [388, 121, 333, 144, 291, 137],
      [259, 135, 249, 122, 222, 123], [190, 128, 146, 150, 116, 118], [105, 100, 93, 96, 94, 78]], outline, 3);
    d.oval(301, 97, 23, 22, "FFE056", outline, 3);
    d.oval(305, 97, 8, 17, "0E4035");
    d.dot(310, 89, 4, white);
    d.dot(361, 93, 3.4, outline);
    d.curve([[323, 114], [343, 123, 362, 113, 377, 108]], outline, 2.5);
    for (const [cx, cy, r] of [[109, 87, 7], [142, 80, 8], [159, 112, 11], [179, 88, 12], [208, 104, 8], [234, 96, 6], [262, 115, 6], [269, 87, 5], [138, 107, 5]]) d.dot(cx, cy, r, spots);
    for (const [cx, cy] of [[153, 92], [180, 117], [259, 96], [120, 93], [202, 89], [280, 119], [224, 112]]) d.dot(cx, cy, 3.8, "E1ED83");
  });
}

function habitat(s, x, y, k, kind, show = true, sandy = false) {
  s.art("Search background", x, y, k, d => {
    if (kind === "wall") {
      d.box(0, 0, 430, 222, "FFA3B5");
      for (let j = 0; j < 5; j++) {
        const v = j * 44;
        d.line(0, v, 430, v, "FFD2D4", 2);
        for (let u = 53 + j % 2 * 53; u < 430; u += 106) d.line(u, v, u, v + 44, "FFD2D4", 2);
      }
    } else {
      const leaves = kind === "leaves";
      d.box(0, 0, 430, 222, leaves ? "34734D" : "FFD184");
      const shades = leaves ? ["6BAA4D", "89C254", "428B47"] : ["EDB066", "EAA758", "F7C770"];
      for (let i = 0; i < 7; i++) {
        const base = 4 + i * 55, c = shades[i % 3];
        const t = i % 2 ? 0 : 222, dir = t ? -1 : 1;
        d.path(c, [[base, t], [base + 1, t + 63 * dir, base + 18, t + 121 * dir, base + 91, t + 164 * dir],
          [base + 96, t + 116 * dir, base + 83, t + 37 * dir, base, t]]);
        d.curve([[base, t], [base + 72, t + 103 * dir, base + 85, t + 153 * dir]], leaves ? "337545" : "D68840", 2.4);
      }
    }
  });
  if (show) gecko(s, x + 22 * k, y + 7 * k, k, sandy);
}

function geckos(s) {
  const { n, ink, a, paper } = s;
  background(s, n === 0 ? a : paper);
  s.tag(54, 20, 852, ink, center);
  s.title(30, 41, 900, n ? 65 : 76, n ? 43 : 54, ink, heavy);
  s.body(63, n ? 107 : 116, 834, n ? 58 : 42, n ? 18 : 21, ink, center);
  if (!n || n === 1) {
    if (!n) habitat(s, 175, 162, 1.42, "leaves");
    else {
      gecko(s, 240, 171, 1.21);
      s.line(246, 346, 210, 372, ink, 2);
      s.line(210, 372, 210, 406, ink, 2);
      s.line(644, 290, 751, 344, ink, 2);
      s.line(751, 344, 751, 406, ink, 2);
      captions(s, 39, 414, 882, ink, { size: 23 });
    }
  } else if (n === 4) {
    // One movable animal spans both fields for the control example.
    s.box(91, 180, 778, 215, "34734D");
    for (let j = 0; j < 4; j++) {
      const x = 506 + 83 * j;
      s.path(j % 2 ? "6BAA4D" : "89C254", [[x, 378], [x - 45, 291, x + 14, 248, x + 76, 201], [x + 76, 283, x + 50, 328, x, 378]]);
      s.path(j % 2 ? "89C254" : "6BAA4D", [[x - 388, 378], [x - 433, 291, x - 374, 248, x - 312, 201], [x - 312, 283, x - 338, 328, x - 388, 378]]);
    }
    s.art("Sliding wall", 91, 180, 1, d => {
      d.box(0, 0, 389, 215, "FFA3B5");
      for (let j = 0; j < 4; j++) d.line(15, 24 + j * 53, 371, 24 + j * 53, "FFDBDF", 2);
    });
    gecko(s, 291, 182, 1);
    captions(s, 45, 405, 870, ink, { size: 22 });
  } else if (n === 5) {
    spread(s, 49, 870, (x, step, l, v, i) => {
      s.dot(x + step / 2, 288, 94, i === 1 ? a : "B9DE7D");
      if (!i) gecko(s, x + 29, 230, .59);
      if (i === 1) {
        s.oval(x + 145, 286, 73, 38, white, ink, 4);
        s.dot(x + 145, 286, 36, "50A976", ink, 3);
        s.dot(x + 145, 286, 21, ink);
        s.dot(x + 156, 277, 8, white);
      }
      if (i === 2) for (let j = 0; j < 6; j++) s.dot(x + 102 + (j % 3) * 43, 267 + Math.floor(j / 3) * 43, 15, j < 4 ? ink : null, ink, 2);
    });
    captions(s, 45, 405, 870, ink, { size: 23 });
  } else {
    for (let i = 0; i < 2; i++) {
      const x = 38 + i * 452, k = n === 3 ? .77 : .98;
      habitat(s, x + (n === 3 ? 45 : 0), 179, k, !i ? "wall" : n === 7 ? "sand" : "leaves", true, n === 7);
      if (n === 3) {
        for (let j = 0; j < 6; j++) s.dot(x + 104 + j * 43, 382, 12, j < (i ? 2 : 5) ? ink : null, ink, 2);
      }
      if (n === 6 && i) s.oval(x + 320, 281, 37, 36, null, a, 5);
      s.pair(i, x, 409, 421, ink, { align: "center", size: 22 });
    }
  }
  s.footer(ink);
}

// Art history. Draw only the visible portion of a cropped orange. The tangent
// specimen reaches the edge but never passes it. No off-slide masks are used.
function stillLife(s, x, y, k, kind, mark = false) {
  s.art("Still life study", x, y, k, d => {
    const crop = kind === "crop", tangent = kind === "touch", overlap = kind === "jug";
    d.box(0, 0, 354, 220, "D5B991");
    d.path("A66D61", [[0, 0], [106, 0], [46, 173], [0, 159]]);
    d.path("4B4252", [[0, 133], [354, 105], [354, 220], [0, 220]]);
    d.path("6A5161", [[0, 188], [354, 170], [354, 220], [0, 220]]);
    d.path("282539", [[92, 163], [217, 148], [298, 168], [156, 190]]);
    const jug = () => {
      d.curve([[128, 73], [44, 28, 38, 141, 116, 129]], "264A4B", 16);
      d.path("22514D", [[102, 26], [196, 26], [177, 73], [227, 103, 203, 155, 182, 169],
        [131, 179, 102, 171, 94, 142], [77, 92, 117, 79, 119, 70]]);
      d.path("4D8174", [[109, 32], [166, 40], [152, 77], [125, 101, 118, 134, 135, 170],
        [91, 148, 82, 109, 122, 72]]);
      d.oval(148, 28, 47, 8, "18343B", "6B9380", 3);
      d.curve([[120, 93], [98, 114, 104, 131, 108, 138]], "ABCDA6", 5);
      d.path("365D49", [[166, 79], [172, 30], [185, 31]]);
    };
    if (!overlap) jug();
    const cx = crop ? 333 : tangent ? 305 : overlap ? 210 : 267;
    const peel = "F36B25";
    if (crop) {
      d.path(peel, [[354, 104], [320, 88, 284, 111, 284, 148], [284, 185, 320, 207, 354, 192]]);
    } else d.dot(cx, 148, 49, peel);
    d.path("CB4022", [[cx - 48, 153], [cx - 24, 188, cx + 9, 184, cx + 20, 176],
      [cx + 20, 192], [cx - 17, 207, cx - 44, 178, cx - 48, 153]]);
    d.oval(cx - 19, 126, 14, 8, "FFA43D");
    d.dot(cx - 10, 119, 3, "FFCA61");
    d.curve([[cx, 106], [cx - 2, 88, cx - 18, 78]], "453724", 4);
    d.path("42613D", [[cx - 5, 95], [cx - 60, 91, cx - 45, 64, cx - 76, 62], [cx - 22, 51, cx - 5, 84, cx - 5, 95]]);
    if (overlap) jug();
    if (mark) {
      d.line(353, 10, 353, 211, "FFF5CE", 3);
      if (crop) for (const h of [104, 192]) d.dot(353, h, 7, "FFF7C3", "35202C", 2);
      else if (tangent) d.dot(353, 148, 7, "FFF7C3", "35202C", 2);
    }
  });
}
function paintings(s) {
  const { n, ink, paper, a } = s;
  const dark = [0, 5, 7].includes(n), color = dark ? paper : ink;
  background(s, dark ? ink : paper);
  if (!n || n === 7) {
    stillLife(s, 399, 101, 1.48, n ? "touch" : "crop", !!n);
    s.tag(41, 66, 346, "F8B47D");
    s.title(39, 106, 344, 142, n ? 48 : 58, paper, serifBold, 2);
    s.body(41, 245, 326, 137, 20, paper, { fontFace: serif });
    if (n) spread(s, 41, 365, (x, w, l, v, i) => s.pair(i, x, 404, w, color, { size: 18, fontFace: serif, caption: "F8B47D" }));
  } else {
    s.tag(43, 24, 830, dark ? "F8B47D" : a);
    s.line(43, 55, 917, 55, dark ? paper : a);
    s.title(43, 63, 887, 57, 39, color, serifBold);
    s.body(44, 120, 866, 58, 18, color);
    if (n === 4) {
      ["crop", "crop", "whole", "whole", "whole", "touch"].forEach((type, i) =>
        stillLife(s, 47 + 186 * (i % 3), 199 + 118 * Math.floor(i / 3), .49, type, i === 5));
      for (let j = 0; j < 3; j++) s.pair(j, 663, 204 + 88 * j, 216, color, { size: 29, caption: a, fontFace: serif });
    } else {
      const pairs = { 1: ["crop", "jug"], 2: ["jug", "crop"], 3: ["crop", "whole"], 5: ["touch", "touch", "touch"], 6: ["whole", "whole"] };
      spread(s, 42, 876, (x, w, l, v, i) => {
        const k = n === 5 ? .76 : .94;
        const offset = x + (w - 354 * k) / 2;
        stillLife(s, offset, n === 5 ? 211 : 185, k, pairs[n][i], n === 3 || (n === 5 && i === 1));
        if (n === 6 && i === 1) {
          s.box(offset + 288 * k, 183, 67 * k, 211, paper);
          s.line(offset + 288 * k, 185, offset + 288 * k, 185 + 220 * k, ink, 1.3);
        }
        s.pair(i, x, 405, w, color, { size: 23, align: "center", fontFace: serif, caption: dark ? "F8B47D" : a });
      });
    }
  }
  s.footer(color);
}


// Case conference. A mark on a page is evidence of a place in the text only.
function scriptPage(s, x, y, k, marked) {
  s.art("Reading copy", x, y, k, d => {
    d.box(9, 9, 250, 292, "CFAA98");
    d.box(0, 0, 250, 292, "FFFCF6", "522D3C", 1.6);
    d.box(31, 25, 71, 9, "923853");
    for (let i = 0; i < 13; i++) {
      const v = 58 + 16 * i;
      for (const [a, b] of [[31, 55], [64, 102], [111, 139], [148, 183], [192, 218]]) {
        if (i % 5 !== 4 || b <= 139) d.line(a, v, b, v, "987F79", 3);
      }
    }
    if (marked) {
      d.curve([[23, 144], [31, 139, 105, 142, 139, 145]], "BB3034", 3);
      for (const u of [152, 164]) d.line(u, 148, u + 7, 128, "BB3034", 4);
      d.curve([[145, 160], [232, 168, 200, 91, 149, 119]], "BB3034", 2);
    }
  });
}

function water(s, x, y, k) {
  s.art("Tumbler of water", x, y, k, d => {
    const edge = "323442";
    d.oval(91, 197, 78, 16, "BE968E");
    d.path("FAFFFF", [[5, 19], [175, 19], [155, 192], [151, 216, 28, 216, 24, 192]], edge, 3);
    d.oval(90, 19, 85, 16, "E2F7F7", edge, 3);
    d.oval(90, 20, 76, 10, "FFFCF6", "71A0A6", 1.4);
    d.path("8AC7CA", [[19, 78], [161, 78], [148, 185], [140, 203, 37, 203, 32, 185]], "407278", 1.6);
    d.oval(90, 78, 71, 12, "BDE4DB", "407278", 1.5);
    d.curve([[33, 47], [36, 81, 39, 132, 48, 173]], "FFFFFF", 7);
    d.curve([[147, 106], [145, 144, 140, 171]], "4B8F96", 3);
    for (const [i, j, r] of [[110, 116, 4], [121, 103, 3], [82, 161, 3], [104, 138, 5]]) d.dot(i, j, r, null, white, 1.6);
  });
}

function interview(s) {
  const { n, a, ink, paper } = s;
  const blush = "F2D8CF";
  background(s, paper);
  if (!n || n === 3 || n === 7) {
    s.box(538, 0, 422, 477, blush);
    s.box(538, 337, 422, 140, "DDA89E");
    scriptPage(s, 629, 62, .99, true);
    water(s, 564, 235, 1.02);
    s.tag(46, 67, 450, a);
    s.title(43, 109, 466, 133, n ? 46 : 61, ink, serifBold, n === 3 ? 3 : 2);
    s.body(46, 238, 432, 125, 20, ink);
    if (n) spread(s, 46, 480, (x, w, l, v, i) => s.pair(i, x, 395, w, ink, { size: 19, caption: a }));
  } else {
    s.tag(47, 31, 509, a);
    s.label("Fictional case", 711, 31, 200, a, right);
    s.title(44, 59, 872, 65, 44, ink, serifBold);
    s.body(46, 129, 840, 66, 19, ink);
    if (n === 5) {
      s.line(190, 286, 768, 286, a, 2);
      spread(s, 46, 868, (x, w, l, v, i) => {
        const cx = x + w / 2;
        s.dot(cx, 286, 68, blush);
        if (i === 0) water(s, cx - 40, 241, .43);
        if (i === 1) scriptPage(s, cx - 36, 243, .28, true);
        if (i === 2) s.text("?", cx - 40, 230, 80, 103, 84, a, book);
        s.pair(i, x, 387, w, ink, { size: 24, fontFace: serif, caption: a, align: "center" });
      });
    } else if (n === 6) {
      scriptPage(s, 125, 207, .84, false);
      s.line(173, 433, 288, 433, a, 2);
      s.text("?", 289, 401, 38, 46, 30, a, book);
      for (let i = 0; i < 2; i++) {
        s.line(457, 230 + i * 112, 906, 230 + i * 112, a, 1);
        s.pair(i, 457, 247 + i * 112, 432, ink, { size: 29, fontFace: serif, caption: a });
      }
    } else {
      for (const i of [0, 1]) {
        const y = 225 + i * 116, [l, v] = s.page.items[i];
        s.box(46, y, 866, 97, i ? "F6E6DD" : blush);
        s.box(46, y, 6, 97, a);
        s.label(l, 78, y + 38, 196, a);
        s.line(278, y + 20, 278, y + 77, "BD857C", 1.2);
        s.text("“" + v + "”", 311, y + 7, 578, 81, 32, ink, italic);
      }
    }
  }
  s.footer(ink, "Fictional interview for discussion");
}

// Word sense review. The two labels are deliberately recognizable without color.
function winged(s, x, y, k) {
  s.art("Flying bat", x, y, k, d => {
    const wing = "9761C9", lilac = "DAB9FF", ink = "352154";
    for (const dir of [1, -1]) {
      const u = a => 146 + dir * a;
      d.path(wing, [[u(4), 71], [u(41), 28, u(90), 15, u(144), 27],
        [u(117), 43, u(114), 73, u(119), 85], [u(75), 70, u(66), 98, u(66), 115],
        [u(34), 94, u(17), 124, u(6), 136]], lilac, 3);
      d.curve([[u(10), 78], [u(47), 33, u(80), 45, u(117), 82]], ink, 3);
      d.curve([[u(14), 82], [u(52), 48, u(58), 85, u(65), 111]], ink, 3);
      d.path(lilac, [[u(17), 66], [u(38), 17], [u(15), 26, u(6), 43, u(4), 58]]);
    }
    d.oval(146, 93, 27, 45, ink, lilac, 2);
    d.oval(146, 108, 13, 24, wing);
    d.oval(146, 62, 32, 26, lilac, ink, 3);
    for (const u of [133, 159]) {
      d.dot(u, 59, 6, ink);
      d.dot(u + 2, 57, 2, white);
    }
    d.path(ink, [[139, 67], [153, 67], [146, 74]]);
  });
}

function slugger(s, x, y, k) {
  s.art("Bat and ball", x, y, k, d => {
    d.path("DE8A4B", [[17, 123], [82, 99], [154, 68, 189, 38, 253, 13],
      [273, 4, 290, 48, 272, 57], [235, 74, 163, 84, 95, 111], [23, 140]], "FFDF98", 3);
    d.curve([[132, 88], [193, 61, 240, 32, 258, 30]], "FFD17B", 8);
    d.path("67D8B1", [[12, 126], [96, 93], [102, 109], [19, 143]]);
    for (let i = 0; i < 9; i++) d.line(23 + i * 8, 125 - i * 3.2, 36 + i * 8, 136 - i * 3.2, "155A50", 3);
    d.line(8, 118, 22, 148, "FFCF8D", 10);
    d.dot(224, 128, 32, "FFF9DC");
    for (const dir of [1, -1]) {
      const edge = 224 + dir * 20;
      d.curve([[edge, 105], [edge - dir * 12, 120, edge - dir * 12, 135, edge, 151]], "C34441", 2);
      for (let i = -2; i <= 2; i++) {
        const u = 224 + dir * (12 + i * i);
        d.line(u - 3, 126 + i * 8, u + 3, 129 + i * 8, "C34441", 1.6);
      }
    }
  });
}

function meaning(s) {
  const { n, a, ink, paper } = s;
  const panel = "1D4041", lilac = "DAB9FF";
  background(s, ink);
  s.tag(46, 25, 860, a, code);
  if (!n) {
    s.title(31, 59, 898, 108, 83, paper, { ...code, ...center });
    winged(s, 94, 188, 1.07);
    slugger(s, 552, 191, 1.05);
    s.text("/", 439, 189, 82, 171, 88, a, { ...code, ...center });
    s.body(57, 391, 846, 60, 23, paper, center);
  } else {
    s.title(44, 56, 878, 64, 41, paper);
    s.body(46, 123, 855, 64, 18.5, paper);
    if ([1, 2, 7].includes(n)) {
      for (let i = 0; i < 2; i++) {
        const x = 43 + i * 446;
        s.box(x, 204, 427, 249, panel);
        if (n === 7) {
          s.text(i ? "A / B" : "bat + ?", x, 242, 427, 78, 46, i ? a : lilac, { ...code, ...center });
        } else (i ? slugger : winged)(s, x + 97, 217, .8);
        s.pair(i, x + 9, 366, 409, paper, { size: 20, align: "center", caption: i ? a : lilac, fontFace: mono });
      }
    } else if (n === 4) {
      for (let i = 0; i < 2; i++) {
        const y = 201 + i * 96;
        (i ? slugger : winged)(s, 106, y, .51);
        for (let j = 0; j < 4; j++) {
          const x = 307 + j * 143, yes = j < 3 - i;
          s.box(x, y + 6, 134, 73, yes ? a : "FFBEAD");
          s.text(yes ? "Match" : "Miss", x, y + 8, 134, 67, 20, ink, { ...code, ...center });
        }
      }
      captions(s, 40, 407, 880, paper, { fontFace: mono, caption: a, size: 24 });
    } else if (n === 5) {
      winged(s, 82, 235, .8);
      slugger(s, 366, 235, .8);
      s.box(663, 246, 207, 98, panel, a, 1.4);
      for (let i = 0; i < 12; i++) {
        s.line(681 + i * 14, 270, 702 + i * 14, 319, a, 6);
      }
      captions(s, 47, 386, 866, paper, { fontFace: mono, caption: a, size: 24 });
    } else {
      s.box(44, 212, 872, 213, panel);
      s.line(558, 236, 558, 401, a, 1.6);
      s.pair(0, 75, 279, 474, paper, { size: 24, caption: a, fontFace: mono });
      if (n === 3) winged(s, 652, 223, .61);
      else s.text("?", 638, 224, 196, 90, 67, lilac, { ...code, ...center });
      s.pair(1, 575, 331, 327, paper, { size: 22, align: "center", caption: a, fontFace: mono });
    }
  }
  s.footer(paper);
}


// Miniature art proofs. All three stamps are invented, without denominations.
function stamp(s, x, y, k, kind, bg, mode = "") {
  s.art("Stamp " + kind, x, y, k, d => {
    const navy = "192B51", sand = "FFDF8C", red = "F04832", pale = "FFF6DF", blue = "7BD6C8";
    d.box(0, 0, 232, 280, pale);
    for (let i = 0; i < 14; i++) for (const v of [0, 280]) d.dot(12 + i * 16, v, 4.8, bg);
    for (let i = 0; i < 17; i++) for (const u of [0, 232]) d.dot(u, 12 + i * 16, 4.8, bg);
    d.box(14, 14, 204, 252, navy);
    for (const [u, v, r] of [[35, 168, 3], [80, 41, 2], [55, 76, 3], [170, 118, 2.5], [195, 93, 6], [143, 54, 4], [42, 114, 7], [188, 167, 4], [72, 193, 3], [33, 41, 2], [169, 205, 3]]) {
      d.line(u - r, v, u + r, v, pale, 1.8);
      d.line(u, v - r, u, v + r, pale, 1.8);
    }
    if (kind === "Rocket") {
      d.path(blue, [[14, 266], [14, 242], [51, 206, 108, 209, 147, 243], [177, 227, 200, 225, 218, 236], [218, 266]]);
      d.path(sand, [[96, 160], [116, 252], [136, 160]]);
      d.path(red, [[103, 161], [116, 217], [129, 161]]);
      d.path(pale, [[92, 162], [78, 98, 92, 62, 116, 36], [140, 62, 154, 98, 140, 162]]);
      for (const dir of [1, -1]) {
        const u = v => 116 + dir * v;
        d.path(mode === "plain" ? pale : red, [[u(23), 106], [u(53), 150], [u(53), 191], [u(21), 159]]);
      }
      if (mode !== "plain") {
        d.path(red, [[95, 70], [103, 49, 116, 36], [129, 49, 137, 70]]);
        d.dot(116, 100, 18, navy);
        d.dot(116, 100, 13, blue);
        d.dot(120, 95, 4, pale);
        d.box(93, 145, 46, 7, red);
      }
    }
    if (kind === "Planet") {
      d.dot(116, 141, 68, red);
      d.path("FFB760", [[55, 111], [65, 90, 91, 72, 117, 73], [154, 74, 173, 101, 176, 109], [137, 121, 83, 95, 55, 111]]);
      d.path("AB2E3F", [[73, 191], [133, 168, 149, 195, 178, 168], [161, 212, 104, 222, 73, 191]]);
      d.curve([[51, 152], [9, 188, 28, 206, 131, 163], [210, 127, 228, 88, 171, 98]], sand, 12);
      d.dot(66, 213, 14, blue);
      d.dot(163, 54, 9, pale);
    }
    if (kind === "Rover") {
      d.path(red, [[14, 209], [64, 195], [129, 218], [218, 189], [218, 266], [14, 266]]);
      d.oval(118, 204, 86, 12, "131D35");
      const v = mode === "early" ? 163 : 125;
      d.line(102, v, 102, v - 51, pale, 8);
      d.box(80, v - 65, 49, 24, sand);
      d.dot(90, v - 53, 7, navy);
      d.dot(119, v - 53, 7, navy);
      d.line(153, v, 176, v - 54, blue, 3);
      d.dot(176, v - 54, 7, red);
      for (const u of [63, 116, 169]) {
        d.line(116, v + 17, u, 190, pale, 6);
        d.dot(u, 190, mode === "early" ? 10 : 22, navy, sand, 4);
        d.dot(u, 190, 6, blue);
      }
      d.box(50, v, 132, 28, sand);
      d.box(57, v + 6, 62, 14, red);
      for (let j = 0; j < 3; j++) d.box(136 + 11 * j, v + 6, 5, 15, navy);
      d.line(31, 238, 98, 238, sand, 3);
      d.line(126, 246, 193, 246, sand, 3);
    }
  });
}

function portfolio(s) {
  const { n, ink, a, paper } = s;
  const dark = !n || n === 2 || n === 7, bg = dark ? ink : paper, color = dark ? paper : ink;
  background(s, bg);
  const kinds = ["Rocket", "Planet", "Rover"];
  if (!n || n === 7) {
    stamp(s, 548, 44, 1.51, n ? "Planet" : "Rocket", bg);
    s.tag(47, 66, 450, "FFAC7B");
    s.title(44, 102, 482, 173, n ? 59 : 73, paper, serifBold, 2);
    s.body(47, 281, 433, 104, 21, paper);
    if (n) spread(s, 47, 477, (x, w, l, v, i) => s.pair(i, x, 405, w, color, { size: 20, caption: "FFAC7B" }));
  } else if (n === 5 || n === 1) {
    s.tag(43, 46, 396, a);
    s.title(40, 87, 389, 145, 45, ink, serifBold, n === 1 ? 3 : 4);
    s.body(43, 242, 362, 123, 19, ink);
    spread(s, 43, 389, (x, w, l, v, i) => s.pair(i, x, 389, w, ink, { size: 19, caption: a }));
    if (n === 1) {
      s.box(436, 87, 476, 326, "FFFCF0", ink, 2);
      stamp(s, 741, 110, .62, "Rocket", "FFFCF0");
      for (let i = 0; i < 3; i++) s.line(497, 244 + i * 44, 708 - i * 18, 244 + i * 44, "917A64", 2);
      for (let i = 0; i < 4; i++) s.box(484 + i * 24, 128, 16, 19, null, a, 1.4);
    } else {
      s.box(437, 56, 474, 398, ink);
      for (let j = 0; j < 6; j++) {
        stamp(s, 455 + j % 3 * 150, 76 + Math.floor(j / 3) * 185, .6, kinds[(j + Math.floor(j / 3)) % 3], ink);
      }
    }
  } else {
    s.tag(52, 20, 856, dark ? "FFAC7B" : a, center);
    s.title(26, 45, 908, 66, 41, color, book);
    s.body(75, 109, 810, 58, 18, color, center);
    const kind = { 3: "Rocket", 4: "Rover", 6: "Planet" };
    spread(s, 56, 848, (x, w, l, v, i) => {
      const cx = x + w / 2;
      const mount = dark ? bg : "AD452C";
      if (!dark) s.box(cx - 111, 166, 222, 240, mount);
      stamp(s, cx - 91, 177, .78, kind[n] || kinds[i], mount, !i && n === 3 ? "plain" : !i && n === 4 ? "early" : "");
      if (n === 6) {
        const y = i ? 210 : 296;
        s.art("Postmark", cx - (i ? 127 : 102), y, 1, d => {
          d.dot(24, 0, 25, null, "18152D", 3);
          d.dot(24, 0, 18, null, "18152D", 1.8);
          for (const v of [-15, -5, 5, 15]) {
            d.curve([[54, v], [100, v - 11, 135, v + 15, 191, v]], "18152D", 4.5);
          }
        });
      }
      s.pair(i, x, 412, w, color, { size: 23, align: "center", fontFace: serif, caption: dark ? "FFAC7B" : a });
    });
  }
  s.footer(color);
}

// Playback queue. Abstract album tiles move with their rows. The selected
// track is placed before the existing queue, never before the playing track.
function sleeve(s, x, y, size, song) {
  s.art(song, x, y, size / 100, d => {
    if (song === "Sun Room") {
      d.box(0, 0, 100, 100, "FFD35F");
      d.dot(51, 49, 32, "FB5E27");
      d.path("9B283A", [[0, 100], [0, 0], [27, 0], [27, 80], [100, 80], [100, 100]]);
      d.line(68, 0, 68, 80, "9B283A", 5);
    } else if (song === "Violet Pier") {
      d.box(0, 0, 100, 100, "7034CF");
      d.dot(67, 28, 19, "FFBADE");
      d.box(0, 52, 100, 48, "AD86F5");
      d.path("28164F", [[13, 100], [44, 52], [52, 52], [85, 100]]);
      for (let j = 0; j < 4; j++) d.line(43 - j * 7, 56 + j * 11, 53 + j * 7, 56 + j * 11, "CF9BFA", 1.8);
    } else if (song === "Low Tide") {
      d.box(0, 0, 100, 100, "A7E2C5");
      for (const j of [0, 1, 2]) {
        const v = 24 + 25 * j;
        d.path(["1AA78D", "085A77", "0F2E5C"][j], [[0, v], [30, v - 25, 68, v + 26, 100, v], [100, 100], [0, 100]]);
      }
    } else {
      d.box(0, 0, 100, 100, "F997B0");
      d.path("8F214B", [[0, 100], [35, 18], [69, 100]]);
      d.path("FFE2C9", [[41, 100], [77, 31], [100, 100]]);
    }
  });
}

function playlist(s, x, y, songs, compact = false) {
  const { ink, a } = s;
  songs.forEach((song, i) => {
    const now = song === "Sun Room", added = song === "Violet Pier", top = y + (compact ? 65 : 87) * i;
    const cy = top + (compact ? 29 : 39);
    const color = now || added ? white : ink;
    s.box(x, top, 362, compact ? 58 : 77, now ? ink : added ? a : white);
    sleeve(s, x + 10, cy - (compact ? 22 : 29), compact ? 44 : 57, song);
    s.text(song, x + 87, cy - 25, 211, 51, 21, color, bold);
    if (now) {
      [13, 29, 20, 11].forEach((h, j) => s.box(x + 303 + j * 8, cy - h / 2, 4, h, "FCDB6B"));
    } else {
      for (const j of [-1, 0, 1]) s.line(x + 302, cy + 7 * j, x + 328, cy + 7 * j, color, 2.1);
    }
  });
}

function queue(s) {
  const { n, ink, a, paper } = s;
  const now = "Sun Room", add = "Violet Pier", keep = "Low Tide", last = "Twin Peaks";
  const wanted = [now, add, keep, last];
  background(s, paper);
  if (!n || n === 5 || n === 7) {
    s.tag(47, 49, 470, a);
    s.title(43, 96, 442, 152, n ? 52 : 67, ink, bold, 2);
    s.body(47, 252, 407, 126, n ? 19 : 22, ink);
    if (n) spread(s, 47, 447, (x, w, l, v, i) => s.pair(i, x, 401, w, ink, { size: n === 5 ? 17 : 20, caption: a }));
    s.box(504, 0, 456, 477, "CABCFF");
    if (n === 7) {
      s.label("Failed replay", 550, 28, 355, ink);
      playlist(s, 550, 59, [add, last, keep], true);
      s.label("Expected order", 550, 287, 355, ink);
      [add, keep, last].forEach((song, j) => sleeve(s, 550 + j * 127, 330, 102, song));
    } else {
      playlist(s, 550, 70, wanted);
      s.dot(536, 194, 18, "FFCC61", ink, 2);
      s.line(527, 194, 545, 194, ink, 3);
      s.line(536, 185, 536, 203, ink, 3);
    }
  } else if (n === 3) {
    s.tag(45, 29, 710, a);
    s.title(44, 59, 876, 64, 47, ink);
    s.body(46, 125, 827, 66, 18.5, ink);
    for (let i = 0; i < 8; i++) {
      const x = 46 + i * 110, issue = i === 7;
      s.box(x, 213, 100, 144, issue ? "FFCC61" : white);
      (issue ? [add, last, keep] : [add, keep, last]).forEach((song, j) => sleeve(s, x + 31, 222 + 43 * j, 38, song));
    }
    captions(s, 46, 398, 868, ink, { size: 28, caption: a });
  } else {
    s.tag(46, 28, 663, a);
    s.title(44, 54, 887, 58, 41, ink);
    s.body(46, 116, 864, 65, 18, ink);
    const waiting = [keep, last], next = wanted.slice(1);
    const transitions = {
      1: [[keep, last, add], next],
      2: [waiting, next],
      4: [next, waiting],
      6: [[keep, add, last], next],
    };
    const [before, after] = transitions[n];
    playlist(s, 47, 204, before, true);
    playlist(s, 551, 204, after, true);
    s.line(436, 288, 524, 288, a, 4);
    for (const dir of [-1, 1]) s.line(504, 288 + dir * 18, 524, 288, a, 4);
    if (n === 2 || n === 4) {
      s.box(n === 2 ? 47 : 551, 334, 362, 58, null, "AF9BDF", 1.5);
      s.label(n === 2 ? "Open slot" : "Removed", n === 2 ? 47 : 551, 352, 362, a, center);
    }
    if (n === 2) captions(s, 47, 413, 866, ink, { size: 22, caption: a });
    else [47, 551].forEach((x, i) => s.pair(n === 1 ? 1 - i : i, x, 414, 362, ink, { align: "center", caption: a }));
  }
  s.footer(ink);
}

await generateTemplateBatch(seed, {
  "business-plan": film,
  "pitch-deck": exchange,
  "company-profile": studio,
  "marketing": gondola,
  "project-proposal": skatepark,
  "sales-report": orders,
  "education": geckos,
  "thesis-defense": paintings,
  "medical": interview,
  "artificial-intelligence": meaning,
  "portfolio": portfolio,
  "product-roadmap": queue,
});
