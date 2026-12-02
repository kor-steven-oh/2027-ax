"use strict";

const services = [
  ["Brand", "Strategy", "Research · Positioning · Growth"],
  ["Content", "Creation", "Stories · Copy · Social"],
  ["Creative", "Designs", "Visuals · Layout · Art Direction"],
  ["Website", "Development", "UX · UI · Build"],
  ["Logo & Brand", "Identity", "Marks · Systems · Guidelines"],
  ["AI Video", "Production", "Concept · Generate · Edit"],
];
const serviceCuts = [10.36, 11.10, 11.86, 13.13, 13.88, 14.87, 16.08];
const workCuts = [
  24.04, 24.40, 25.06, 25.43, 25.93, 26.49, 26.90, 27.47, 27.93, 28.57, 28.93,
  29.60, 30.02,
];
const works = [
  "Branding",
  "Social Media",
  "Websites",
  "Logos",
  "Content Strategy",
  "AI Video",
  "Creative Design",
  "Ad Campaigns",
  "Brand Identity",
  "Digital Products",
  "Wordmarks",
  "AI Content",
];
const darkWorks = [
  true,
  false,
  true,
  false,
  true,
  true,
  false,
  true,
  false,
  true,
  false,
  false,
];
function cutIndex(t, cuts) {
  return Math.max(
    0,
    Math.min(
      cuts.length - 2,
      cuts.findLastIndex((v) => t >= v),
    ),
  );
}
function chart(p) {
  for (let i = 0; i < 5; i++) {
    const u = ease(ramp(p, i * 0.035, 0.36 + i * 0.035));
    line(54, 314 + i * 41.4, 54 + 253 * u, 314 + i * 41.4, "#d7d7d3", 0.6);
  }
  line(54, 480, 54 + 253 * out(ramp(p, 0, 0.35)), 480, ink);
  p = ease(ramp(p, 0.29, 1));
  type("+" + Math.round(p * 240) + "%", 54, 306, 29, 700);
  type("Growth", 54, 323, 8, 400, muted);
  const ys = [460, 433, 443, 400, 410, 363, 325];
  ys.forEach((y, i) => {
    const x = 63 + i * 38.8;
    rect(
      x - 7,
      480 - (480 - y) * p * 0.59,
      15,
      (480 - y) * p * 0.59,
      "#cdcdc9",
    );
    if (i / 6 > p) return;
    circle(x, y, 2.5, ink);
    if (i > 0) line(x - 38.8, ys[i - 1], x, y, ink, 1.6);
  });
  const v = p * 6,
    i = Math.min(5, Math.floor(v)),
    x = 63 + v * 38.8,
    yy = lerp(ys[i], ys[i + 1], v - i);
  line(63 + i * 38.8, ys[i], x, yy, ink, 1.6);
  circle(x, yy, 5.7, red);
}
function tiles(p) {
  const colors = [white, ink, white, red, white, ink, ink, white, white];
  const order = [0, 3, 6, 4, 1, 7, 5, 8, 2];
  for (let i = 0; i < 9; i++) {
    const q = ease(clamp(p * 2.2 - order[i] * 0.15));
    if (!q) continue;
    ctx.save();
    ctx.translate(101 + (i % 3) * 80, 315 + Math.floor(i / 3) * 80 + (1 - q) * 14);
    ctx.scale(q, q);
    rect(-36, -36, 72, 72, colors[i], 5);
    if (i === 0) type("Aa", 0, 13, 35, 700, ink, { center: true });
    if (i === 1) circle(0, 0, 21, red);
    if (i === 2)
      [51, 38, 45, 26].forEach((w, j) =>
        rect(-26, -18 + 12 * j, w, 4, "#606060", 2),
      );
    if (i === 3)
      polygon(
        [
          [-9, -15],
          [16, 0],
          [-9, 15],
        ],
        white,
      );
    if (i === 4) type("”", 0, 24, 62, 700, red, { center: true });
    if (i === 5)
      for (let k = 0; k < 25; k++)
        circle(-22 + (k % 5) * 11, -22 + Math.floor(k / 5) * 11, 1.8, white);
    if (i === 6) clip(-25, -24, 50, 32, () => circle(0, 8, 24, white));
    if (i === 7) type("#", 0, 15, 42, 700, ink, { center: true });
    if (i === 8) {
      type("♥", 0, 2, 30, 700, red, { center: true });
      type(String(1000 + Math.round(p * 186)), 0, 24, 9, 500, ink, {
        center: true,
      });
    }
    ctx.restore();
  }
}
function design(p) {
  const x = 156,
    y = 384;
  const shape = out(ramp(p, 0, 0.68)), handle = ease(ramp(p, 0.18, 0.88));
  ctx.save();
  ctx.translate(232, 427);
  ctx.rotate(-0.32 * (1 - shape));
  ctx.scale(shape, shape);
  box(-50, -50, 100, 100, ink, 1.5);
  ctx.restore();
  const x1 = lerp(52, 140, handle), y1 = lerp(477, 277, handle);
  const x2 = lerp(306, 220, handle), y2 = lerp(357, 537, handle);
  line(52, 477, x1, y1, muted);
  line(306, 357, x2, y2, muted);
  circle(x1, y1, 2.8 * handle, ink);
  circle(x2, y2, 2.8 * handle, ink);
  circle(x - 13 * (1 - shape), y, 66 * shape, ink);
  circle(230, 334, 22 * out(ramp(p, 0.19, 0.76)), red);
  for (const [a, b] of [
    [52, 477],
    [306, 357],
  ]) {
    rect(a - 4 * shape, b - 4 * shape, 8 * shape, 8 * shape, paper);
    box(a - 4 * shape, b - 4 * shape, 8 * shape, 8 * shape, ink);
  }
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(52, 477);
  ctx.bezierCurveTo(141, 278, 229, 525, 306, 357);
  ctx.setLineDash([380 * ease(ramp(p, 0.24, 1)), 450]);
  ctx.strokeStyle = red;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}
function browserCard(p, light = false) {
  const x = light ? 36 : 50,
    y = light ? 277 : 296,
    w = light ? 288 : 260,
    h = light ? 213 : 201;
  rect(x, y, w, h, light ? "#fafafa" : "#1c1c1e", 7);
  box(x + 1, y + 1, w - 2, h - 2, "#767674", 0.45);
  line(x, y + 21, x + w, y + 21, light ? "#d8d8d8" : "#404043");
  [red, "#888", "#888"].forEach((c, i) =>
    circle(x + 12 + i * 10, y + 10, 2.5, c),
  );
  if (light) {
    type("studio.", x + 17, y + 41, 10);
    type("Work       About       Contact", x + 174, y + 41, 7, 400, "#555");
    type("Make it", x + 16, y + 100, 34);
    type("matter.", x + 16, y + 137, 34);
    circle(x + 231, y + 111, 37, red);
    rect(x + 17, y + 157, 83, 23, ink, 12);
    type("Get started", x + 34, y + 172, 8, 500, white);
    type("Scroll", x + 17, y + 198, 6, 400, muted);
    return;
  }
  rect(110, 302, 140, 9, "#2a2a2d", 4);
  type("yourbrand.com", 154, 309, 5, 400, "#9a9a9b");
  rect(66, 330, 40 * p, 6, white, 3);
  for (let i = 0; i < 3; i++) rect(206 + 26 * i, 330, 20, 4, "#777", 2);
  [
    [354, 174, 17],
    [377, 127, 17],
    [403, 147, 5],
    [413, 119, 5],
  ].forEach(([yy, ww, hh], i) =>
    rect(
      66,
      yy,
      ww * out(clamp(p * 2 - i * 0.19)),
      hh,
      i < 2 ? white : "#626267",
      3,
    ),
  );
  circle(267, 390, 24 * p, "#ddd");
  circle(249, 380, 9 * p, red);
  rect(66, 429, 64 * p, 19, red, 3);
  for (let i = 0; i < 3; i++) rect(66 + 78 * i, 460, 70 * p, 28, "#333336", 3);
  const cx = lerp(297, 94, p),
    cy = lerp(515, 439, p);
  polygon(
    [
      [cx, cy],
      [cx + 3, 16 + cy],
      [cx + 6, cy + 11],
      [cx + 11, cy + 10],
    ],
    white,
  );
}
function website(p) {
  const reveal = ease(ramp(p, 0, 0.55));
  clip(44, 296, 281, 230 * reveal, () => browserCard(ease(ramp(p, 0.10, 1))));
}
function brandMark(p) {
  const axes = out(ramp(p, 0, 0.52)), fill = ease(ramp(p, 0.32, 1));
  line(lerp(180, 47, axes), 396, lerp(180, 310, axes), 396, "#43241e");
  line(180, lerp(396, 252, axes), 180, lerp(396, 497, axes), "#43241e");
  for (const [x, y, r, start] of [[180, 387, 87, 0], [180, 387, 35, 0.06], [133, 417, 42, 0.12], [227, 417, 42, 0.18]]) {
    const sweep = ease(ramp(p, start, start + 0.62));
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * sweep);
    ctx.strokeStyle = "#5c2923";
    ctx.lineWidth = 0.55;
    ctx.stroke();
  }
  clip(90, 286, 180, 175 * axes, () =>
    type("A", 180, 456, 154, 700, "#a4a4a1", { center: true, stroke: 0.7 }));
  clip(90, 456 - 155 * fill, 180, 155 * fill, () =>
    type("A", 180, 456, 154, 700, white, { center: true }),
  );
  circle(230, 329, 13 * out(ramp(p, 0.22, 0.72)), red);
}
function videoPanel(p) {
  const x = 48,
    y = 305,
    w = 264,
    h = 148,
    cell = 8;
  clip(x, y, w, h * out(ramp(p, 0, 0.49)), () => {
    rect(x, y, w, h, "#19191a");
    for (let j = 0; j < 19; j++)
      for (let i = 0; i < 34; i++) {
        const random = noise(i + 47 * j),
          v = Math.round(lerp(24 + 164 * random, j > 12 ? 87 : 23, p));
        rect(
          x + i * cell,
          y + j * cell,
          cell - 0.55,
          cell - 0.55,
          `rgb(${v},${v},${v})`,
        );
      }
    circle(212, 367, 31 * ease(ramp(p, 0.15, 0.87)), red);
  });
  box(x, y, w, h * out(ramp(p, 0, 0.49)), "#797978", 0.6);
  line(x, 474, x + w * out(ramp(p, 0, 0.40)), 474, "#555");
  line(x, 474, x + w * p, 474, red);
  circle(x + w * p, 474, 3, red);
  type(
    (p > 0.98 ? "Ready  " : "Rendering  ") + Math.round(p * 100) + "%",
    x,
    498,
    8,
    400,
    "#acacaa",
  );
  type("00:0" + Math.round(9 * p), 286, 498, 8, 400, "#acacaa");
}
function service(t, revealing = false) {
  const i = cutIndex(t, serviceCuts),
    dark = i >= 3,
    local = t - serviceCuts[i],
    p = ramp(local, 0.03, i === 0 ? 0.73 : 0.69);
  const toggle = ease(ramp(t, 12.70, 12.85));
  if (!revealing && t > 12.70 && t < 13.32) {
    ctx.save();
    ctx.globalAlpha *= toggle;
    type("DARK MODE", 180, 295, 8, 500, ink, { center: true, tracking: 1.4 });
    rect(123, 312, 114, 49, ink, 25);
    rect(124, 313, 112, 47, t < 12.94 ? paper : ink, 24);
    circle(147 + 65 * ease(ramp(t, 12.85, 12.98)), 336, 18, red);
    type(t < 12.94 ? "OFF" : "ON", 180, 378, 7, 400, muted, { center: true });
    ctx.restore();
  }
  if (!revealing && t >= 12.85 && t < 13.32) return;

  const [a, b, caption] = services[i], c = dark ? white : ink;
  const enter = ease(ramp(local, 0, 0.18));
  ctx.save();
  ctx.globalAlpha *= enter * (i === 2 ? 1 - toggle : 1);
  panelHeader("WHAT I DO", i, 6, dark);
  const x = -112;
  font(40, 700);
  rise(a, x, 326, 40, ctx.measureText(a).width, local, 0, { color: c, time: 0.30 });
  rise(b, x, 372, 40, ctx.measureText(b).width, local, 0.035, { color: c, time: 0.30 });
  type(caption, x, 410, 11, 400, dark ? "#acaca8" : "#62625f");
  ctx.translate(331 + (1 - enter) * 16, 367);
  ctx.scale(1.12, 1.12);
  ctx.translate(-180, -397);
  [chart, tiles, design, website, brandMark, videoPanel][i](p);
  ctx.restore();
  // Carry the outgoing artwork’s red mark through the brief empty beat.
  const bridges = {
    0: [326, 360, 200, 438], 1: [462, 286, 331, 275],
    2: [330, 275, 387, 307], 4: [408, 348, 387, 291], 5: [387, 291, 367, 333],
  };
  if (bridges[i] && local < 0.24) {
    const [x0, y0, x1, y1] = bridges[i], p = ease(ramp(local, 0, 0.24));
    ctx.save();
    ctx.globalAlpha *= 1 - ease(ramp(local, 0.13, 0.24));
    circle(lerp(x0, x1, p), lerp(y0, y1, p) - 29 * Math.sin(Math.PI * p), 6, red);
    ctx.restore();
  }
}
function card(cx, cy, rot, draw) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  draw();
  ctx.restore();
}
function branding(p) {
  card(180, 381, 0.09, () => {
    rect(-101, -58, 202, 116, white, 4);
    type("hello@nova.studio", -77, 43, 6, 500);
    circle(79, 39, 6, red);
  });
  card(167 + 18 * (1 - p), 353 - 14 * (1 - p), -0.11, () => {
    rect(-101, -58, 202, 116, "#151517", 4);
    circle(-57, 0, 23, white);
    rect(-81, -3, 47, 5, "#151517");
    type("nova", -24, 12, 33, 700, white);
    circle(55, 7, 3.5, red);
  });
}
function social(p) {
  ["BOLD", "NEW", "DROP"].forEach((name, i) =>
    card(
      85 + 94 * i,
      405 - (i === 1 ? 17 : 0) + 27 * (1 - p),
      [-0.05, 0, 0.055][i],
      () => {
        const c = [ink, red, white][i],
          fg = i === 2 ? ink : white;
        rect(-43, -67, 86, 134, c, 5);
        circle(-32, -56, 3.5, i === 1 ? paper : red);
        type(name, 0, 8, 24, 700, fg, { center: true });
        [56, 42, 31].forEach((w, j) =>
          rect(-33, 34 + 7 * j, w, 3, fg + "77", 1),
        );
      },
    ),
  );
}
function logos() {
  for (let i = 0; i < 4; i++)
    box(
      64 + (i % 2) * 120,
      269 + Math.floor(i / 2) * 121,
      111,
      111,
      "#c4c4c1",
      0.7,
    );
  circle(120, 325, 32, ink);
  rect(86, 321, 34, 6, paper);
  circle(132, 306, 5, red);
  polygon(
    [
      [240, 291],
      [208, 350],
      [273, 350],
    ],
    ink,
  );
  circle(240, 332, 9, red);
  circle(105, 445, 26, red);
  circle(133, 445, 26, "#252525");
  type("Ɛ", 216, 478, 78, 500, ink);
  circle(256, 430, 5, red);
}
function calendar(p) {
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  for (let i = 0; i < 28; i++) {
    const x = 47 + (i % 7) * 39,
      y = 289 + Math.floor(i / 7) * 40;
    if (i < 7) type(days[i], x + 6, 280, 6, 400, "#aaa", { tracking: 1 });
    box(x, y, 36, 37, "#373737", 0.6);
    type(String(i + 1), x + 3, y + 8, 5, 400, "#999");
    if (noise(i * 3) > 0.54 && i < 28 * p) {
      rect(x + 3, y + 15, 29, 4, i % 3 ? red : "#b3b3b3", 2);
      rect(x + 3, y + 24, 17, 3, "#666", 1);
    }
  }
  type("Q1 Content Plan", 46, 478, 14, 700, white);
}
function aiVideo(p) {
  const grad = ctx.createLinearGradient(0, 286, 0, 447);
  grad.addColorStop(0, "#303034");
  grad.addColorStop(1, "#101012");
  rect(35, 286, 290, 162, grad, 6);
  circle(48, 301, 3, red);
  type("REC  AI GENERATED", 57, 303, 6, 500, white, { tracking: 0.8 });
  circle(207, 368, 40, red);
  rect(36, 392, 288, 55, "#101011");
  for (let i = 0; i < 8; i++)
    line(36, 395 + i * 6, 323, 395 + i * 6, "#252525", 0.45);
  for (let i = 0; i < 8; i++)
    rect(36 + 36 * i, 470, 34, 21, i % 3 === 1 ? "#48484a" : "#29292a", 1);
  line(65 + 159 * p, 464, 65 + 159 * p, 497, red, 0.9);
}
function poster() {
  rect(73, 233, 214, 301, ink, 2);
  type("IDEA", 86, 360, 81, 700, white, { width: 185 });
  circle(246, 423, 23, red);
  type("Type in motion", 86, 512, 9, 400, white);
  type("Vol. 06", 240, 512, 9, 400, white);
  line(86, 521, 274, 521, "#777");
}
function ad(p) {
  rect(49, 273, 262, 228, "#1c1c1e", 8);
  type("Campaign Reach", 66, 300, 9, 400, "#acacaa");
  type("+" + Math.round(312 * p) + "%", 66, 351, 43, 700, white);
  [22, 34, 28, 45, 39, 59, 52, 73, 67, 90].forEach((h, i) =>
    rect(66 + i * 22.6, 481 - h * p, 14, h * p, i === 9 ? red : "#505053", 2),
  );
}
function palette() {
  const cols = ["#111111", "#f3f3f2", "#f63c23", "#858587"];
  cols.forEach((c, i) => {
    rect(45 + 69 * i, 285, 62, 142, c, 5);
    type(c.toUpperCase(), 48 + 69 * i, 441, 7, 500);
  });
  type("Aa", 45, 534, 72);
  type("Poppins — Bold / Medium", 156, 508, 9, 400, muted);
  type("Brand Guidelines", 156, 524, 9, 500);
}
function phone() {
  rect(109, 245, 142, 290, "#6b6b6c", 19);
  rect(110, 246, 140, 288, "#18181a", 18);
  rect(160, 252, 40, 10, black, 6);
  type("Hello,", 123, 292, 14, 700, white);
  type("Steven", 123, 311, 14, 700, white);
  rect(123, 326, 114, 74, red, 8);
  type("Weekly growth", 132, 347, 8, 400, white);
  type("+48%", 132, 384, 27, 700, white);
  for (let i = 0; i < 3; i++) {
    rect(123, 413 + 34 * i, 114, 27, "#29292b", 5);
    circle(138, 426 + 34 * i, 6, "#aaa");
    rect(152, 422 + 34 * i, 52, 4, "#aaa", 2);
    rect(152, 430 + 34 * i, 34, 3, "#666", 2);
  }
}
function orbit(t) {
  line(32, 355, 328, 355, "#c4c4c1");
  line(32, 400, 328, 400, "#c4c4c1");
  ring(104, 378, 32, "#c1c1bf");
  ring(104, 378, 18, red, 10);
  type("rbit", 131, 400, 79);
  circle(104 + 32 * Math.cos(2.1 + t), 378 + 32 * Math.sin(2.1 + t), 4.5, ink);
}
function aiContent(p) {
  rect(103, 246, 154, 276, ink, 13);
  clip(103, 257, 154, 149, () => {
    [81, 66, 52, 39, 25].forEach((r, i) =>
      circle(180, 362, r, [red, ink][i % 2]),
    );
    circle(180, 362, 20, ink);
  });
  type("CREATE", 180, 461, 31, 700, white, { center: true });
  line(114, 503, 246, 503, "#666", 2);
  line(114, 503, 114 + 92 * p, 503, white, 2);
  type("♥", 270, 423, 19);
  type("24.5K", 266, 440, 7, 400, muted);
  polygon(
    [
      [272, 448],
      [272, 461],
      [284, 455],
    ],
    ink,
  );
  type("1.2M", 266, 476, 7, 400, muted);
}
function workTitle(i) {
  const words = works[i].split(" ");
  const clearance = works[i] === "Wordmarks" ? 11 : 0;
  return { words, clearance, x: -112 - clearance, y: words.length === 1 ? 365 : 340 };
}
function workDotAnchor(i) {
  const { words, x, y } = workTitle(i);
  font(42, 700);
  return [x + ctx.measureText(words.at(-1)).width + 9, y + (words.length - 1) * 48 - 6];
}
// Takeoff and landing frames measured on the title dot, independently of the artwork cuts.
const workHops = [
  [731, 736], [746, 751], [761, 767], [776, 782], [791, 797], [806, 812],
  [821, 827], [837, 842], [851, 856], [866, 872], [882, 887],
];
function drawWorkDot(t) {
  const frame = t * fps;
  const next = workHops.findIndex(([, land]) => frame < land);
  const i = next < 0 ? works.length - 1 : next;
  let [x, y] = workDotAnchor(i);
  let radius = 5.5;
  if (next >= 0 && frame > workHops[i][0]) {
    const [launch, land] = workHops[i];
    const p = ease(ramp(frame, launch, land));
    const [toX, toY] = workDotAnchor(i + 1);
    x = lerp(x, toX, p);
    y = lerp(y, toY, p) - 30 * Math.sin(Math.PI * p);
  } else if (frame < 731) {
    const cam = camera(t);
    const cover = Math.hypot(960 / cam.s + Math.abs(x - 180), 540 / cam.s + Math.abs(y - cam.y));
    radius += (cover - radius) * Math.pow(0.44, Math.max(0, (t - 24.07) * fps));
  } else if (frame > 893) {
    const p = ease(ramp(frame, 893, 901));
    const [toX, toY, toRadius] = dotAt(901, 895);
    x = lerp(x, toX, p);
    y = lerp(y, toY, p);
    radius = lerp(radius, toRadius, p);
  }
  circle(x, y, radius, red);
}
function selected(t) {
  const i = cutIndex(t, workCuts),
    local = t - workCuts[i],
    p = out(ramp(local, 0, 0.22)),
    dark = darkWorks[i];
  panelHeader("SELECTED WORK", i, 12, dark);
  ctx.save();
  ctx.translate(0, (1 - p) * 14);
  ctx.globalAlpha = p;
  const { words, clearance, x, y } = workTitle(i);
  words.forEach((word, j) => {
    type(word, x, y + j * 48, 42, 700, dark ? white : ink);
  });
  ctx.restore();
  ctx.save();
  ctx.translate(327 + clearance + (1 - p) * (i % 2 ? 24 : -18), 359 + (1 - p) * 22);
  const scale = i === 6 || i === 9 ? 1.02 : 1.12;
  ctx.scale(scale, scale);
  ctx.translate(-180, -380);
  ctx.globalAlpha = p;
  const art = [
    branding,
    social,
    () => browserCard(1, true),
    logos,
    calendar,
    aiVideo,
    poster,
    ad,
    palette,
    phone,
    () => orbit(local),
    aiContent,
  ];
  art[i](p);
  ctx.restore();
}
