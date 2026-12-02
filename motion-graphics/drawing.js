"use strict";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d", { alpha: false });
const paper = "#e8e8e4",
  black = "#0c0c0c",
  ink = "#111111",
  white = "#f3f3f0",
  red = "#f63c23";
const muted = "#838380",
  rule = "#bcbcb8";
const fps = 30,
  duration = 35;
const clamp = (n) => Math.max(0, Math.min(1, n));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const ease = (n) => n * n * (3 - 2 * n);
const out = (n) => 1 - (1 - n) ** 3;
const lerp = (a, b, p) => a + (b - a) * p;
const noise = (n) => {
  const v = Math.sin(n * 78.233 + 17.8) * 43758.5453;
  return v - Math.floor(v);
};

function rect(x, y, w, h, c, r = 0) {
  if (w <= 0 || h <= 0) return;
  ctx.fillStyle = c;
  if (!r) {
    ctx.fillRect(x, y, w, h);
    return;
  }
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  ctx.fill();
}
function circle(x, y, r, c) {
  if (!(r > 0)) return;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fillStyle = c;
  ctx.fill();
}
function ring(x, y, r, c, width = 0.6) {
  if (!(r > 0)) return;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.strokeStyle = c;
  ctx.lineWidth = width;
  ctx.stroke();
}
function line(x, y, x2, y2, c, width = 0.6) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = c;
  ctx.lineWidth = width;
  ctx.stroke();
}
function box(x, y, w, h, c, width = 0.6) {
  ctx.strokeStyle = c;
  ctx.lineWidth = width;
  ctx.strokeRect(x, y, w, h);
}
function polygon(points, c) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = c;
  ctx.fill();
}
function clip(x, y, w, h, draw) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  draw();
  ctx.restore();
}
function font(size, weight) {
  ctx.font = weight + " " + size + "px Poppins";
}
function type(text, x, y, size, weight = 700, color = ink, options = {}) {
  ctx.save();
  font(size, weight);
  ctx.fillStyle = color;
  ctx.letterSpacing = (options.tracking || 0) + "px";
  const natural = ctx.measureText(text).width;
  const width = options.width || natural;
  ctx.translate(x - (options.center ? width / 2 : 0), y);
  if (natural) ctx.scale(width / natural, 1);
  if (options.stroke) {
    ctx.strokeStyle = color;
    ctx.lineWidth = options.stroke;
    ctx.strokeText(text, 0, 0);
  } else ctx.fillText(text, 0, 0);
  ctx.restore();
  return width;
}
// Each letter rises behind the line's baseline mask. Measurement uses the actual font.
function rise(text, x, y, size, width, t, start, options = {}) {
  const p = ramp(t, start, start + (options.time || 0.36));
  if (!p) return;
  const weight = options.weight || 700,
    color = options.color || ink;
  if (p >= 1) {
    type(text, x, y, size, weight, color, { width });
    return;
  }
  font(size, weight);
  const factor = width / ctx.measureText(text).width;
  clip(x - 2, y - size * 1.16, width + 5, size * 1.36, () => {
    for (let i = 0; i < text.length; i++) {
      const q = out(clamp((p - (i / text.length) * 0.48) / 0.52));
      if (!q) continue;
      const offset = ctx.measureText(text.slice(0, i)).width * factor;
      type(text[i], x + offset, y + (1 - q) * size * 1.3, size, weight, color, {
        width: ctx.measureText(text[i]).width * factor,
      });
    }
  });
}
function dotAt(frame, begin) {
  const data = dotMotion[begin],
    pos = frame - begin;
  if (!data || pos < 0 || pos >= data.length) return null;
  const index = Math.floor(pos),
    a = data[index],
    b = data[Math.min(index + 1, data.length - 1)];
  if (!a || !b) return a || b;
  return a.map((n, i) => lerp(n, b[i], pos - index));
}
function chromeLabels(section, dark) {
  const c = dark ? "#878783" : "#6e6e6b";
  type("SEBIN OH", 76, 68, 14, 500, c, { tracking: 3.2 });
  type("SHOWREEL 2026", 1676, 68, 14, 500, c, { tracking: 3.2, width: 169 });
  type("0" + section + " / 08", 76, 1028, 14, 500, c, { tracking: 2.4 });
  circle(157, 1023, 3.4, red);
  type("PORTFOLIO", 1720, 1028, 14, 500, c, { tracking: 2.5, width: 125 });
}
function panelHeader(label, index, total, dark) {
  const c = dark ? "#9a9a96" : "#777773";
  const left = -140, right = 500;
  type(label, left, 178, 9, 500, c, { tracking: 1.7 });
  type(
    String(index + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0"),
    right - 35,
    178,
    9,
    500,
    red,
    { tracking: 0.8 },
  );
  const w = (right - left) / total;
  for (let i = 0; i < total; i++)
    line(
      left + i * w,
      189,
      left + (i + 1) * w - 4,
      189,
      i === index ? red : i < index ? c : dark ? "#393937" : rule,
      0.7,
    );
}
function redPeriod(x, y, r = 5) {
  circle(x, y, r, red);
}
