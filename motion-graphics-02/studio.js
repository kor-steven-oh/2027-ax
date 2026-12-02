"use strict";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d", { alpha: false });
const fps = 25, duration = 10.8;
const carbon = "#101010", ivory = "#f2f1eb", signal = "#c7ff64";
const cx = 480, cy = 246, markWidth = 264, markHeight = 64;
const mockups = new Image();
mockups.src = "assets/mockups.webp";

function progress(n, a, b) { return Math.max(0, Math.min(1, (n - a) / (b - a))); }
function smooth(p) { return p * p * (3 - 2 * p); }
function mix(a, b, p) { return a + (b - a) * p; }
function rect(x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function stroke(x, y, w, h, color, weight = 0.8) {
  ctx.lineWidth = weight; ctx.strokeStyle = color; ctx.strokeRect(x, y, w, h);
}
function line(x, y, xx, yy, color, weight = 0.8) {
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(xx, yy);
  ctx.lineWidth = weight; ctx.strokeStyle = color; ctx.stroke();
}
function text(value, x, y, size, color, { align = "left", bold = false, mono = true, outline = false } = {}) {
  ctx.font = (bold ? "700 " : "400 ") + size + 'px "' + (mono ? "IBM Plex Mono" : "Space Grotesk") + '"';
  ctx.textAlign = align;
  if (outline) { ctx.lineWidth = 1; ctx.strokeStyle = color; ctx.strokeText(value, x, y); }
  else { ctx.fillStyle = color; ctx.fillText(value, x, y); }
}
function lines(rows, x, y, color, size = 9, leading = 15) {
  rows.forEach((row, i) => text(row, x, y + i * leading, size, color));
}
function target(x, y, color, r = 7) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = 0.7; ctx.strokeStyle = color; ctx.stroke();
  line(x-r-3, y, x+r+3, y, color, .65); line(x, y-r-3, x, y+r+3, color, .65);
}
function gradient(x, y, r, inside, outside) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inside); g.addColorStop(1, outside);
  rect(0, 0, 960, 540, g);
}
const grain = document.createElement("canvas");
grain.width = grain.height = 160;
const gc = grain.getContext("2d"), pixels = gc.createImageData(160, 160);
let seed = 27;
for (let i = 0; i < pixels.data.length; i += 4) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  pixels.data[i] = pixels.data[i+1] = pixels.data[i+2] = seed >>> 24;
  pixels.data[i+3] = 255;
}
gc.putImageData(pixels, 0, 0);
const texture = ctx.createPattern(grain, "repeat");

// The two S glyphs share one beveled outline; the period is the signal module.
const sPath = new Path2D("M12 0H64V14H19L16 17V22L19 25H51L64 38V52L52 64H0V50H45L48 47V42L45 39H13L0 26V12Z");
function wordmark(x = cx, y = cy, scale = 1, color = ivory, accent = signal) {
  ctx.save(); ctx.translate(x - markWidth * scale / 2, y - markHeight * scale / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = color; ctx.fill(sPath);
  rect(73, 49, 15, 15, accent);
  rect(100, 0, 16, 64, color); rect(115, 49, 45, 15, color);
  ctx.save(); ctx.translate(169, 0); ctx.fillStyle = color; ctx.fill(sPath); ctx.restore();
  rect(248, 0, 16, 64, color);
  ctx.restore();
}
function photo(tile, zoom = 1, shiftY = 0) {
  const w = Math.floor(mockups.naturalWidth / 2), h = Math.floor(mockups.naturalHeight / 2);
  ctx.drawImage(mockups, (tile % 2) * w + 1, Math.floor(tile / 2) * h + 1,
    w - 2, h - 2, (960 - 960*zoom)/2, (540 - 540*zoom)/2 + shiftY, 960*zoom, 540*zoom);
}
function footer(n, color) {
  text("F " + String(n).padStart(4, "0") + " / 0270", 36, 518, 7.5, color);
  text("00:00:" + String(Math.floor(n / 25)).padStart(2,"0") + ":" + String(n % 25).padStart(2,"0"),
    924, 518, 7.5, color, {align:"right"});
}
