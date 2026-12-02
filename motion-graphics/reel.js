"use strict";

// The reference's portrait grid is retained for type and artwork. This camera
// repositions the composition in FHD without stretching the letterforms.
const cameraKeys = [
  [0, 3.3, 297],
  [3.6, 3.3, 297],
  [4.4, 3.12, 332],
  [6.35, 3.12, 332],
  [6.64, 2.91, 333],
  [9.45, 2.91, 333],
  [10.31, 2.55, 360],
  [10.46, 2.34, 340],
  [15.94, 2.34, 340],
  [16.22, 2.7, 343],
  [20.35, 2.7, 343],
  [20.7, 3.15, 315],
  [23.88, 3.15, 315],
  [24.2, 2.43, 340],
  [29.86, 2.43, 340],
  [30.15, 3.51, 330],
  [35, 3.51, 330],
];
// Beat strengths in hundredths of a percent, measured against the reference
// camera and soundtrack. Playback and export both sample the same absolute clock.
const beatAccents = [
  0, 0, 30, 15, 0, 0, 19, 15, 45, 29, 31, 0, 0, 46,
  43, 66, 81, 58, 15, 0, 0, 46, 44, 68, 45, 33, 31, 0,
  0, 0, 0, 35, 49, 72, 69, 51, 67, 95, 29, 41, 28, 0,
  0, 18, 0, 15, 36, 28, 49, 27, 36, 47, 35, 46, 26, 85,
  48, 27, 37, 47, 35, 81, 36, 36, 64, 43, 46, 34, 83, 28,
];
function musicScale(t) {
  const beatDuration = 0.501443;
  const beat = (t + 0.04947) / beatDuration;
  const index = Math.floor(beat);
  const elapsed = (beat - index) * beatDuration;
  const attack = ease(ramp(elapsed, 0, 0.045));
  const release = Math.exp(-Math.max(0, elapsed - 0.045) / 0.105)
    * (1 - ease(ramp(elapsed, 0.32, 0.46)));
  return 1 + (beatAccents[index] || 0) * 0.0001 * attack * release;
}
function camera(t) {
  const i = Math.max(
    0,
    Math.min(
      cameraKeys.length - 2,
      cameraKeys.findLastIndex((k) => t >= k[0]),
    ),
  );
  const [t0, s0, y0] = cameraKeys[i],
    [t1, s1, y1] = cameraKeys[i + 1],
    p = ease(ramp(t, t0, t1));
  return { s: lerp(s0, s1, p) * musicScale(t), y: lerp(y0, y1, p) };
}
function cross(x, y, r, a) {
  ctx.save();
  ctx.globalAlpha *= a;
  line(x - r * 5, y, x + r * 5, y, red, 0.32);
  line(x, y - r * 5, x, y + r * 5, red, 0.32);
  ring(x, y, r, red, 0.4);
  ctx.restore();
}
function opening(t) {
  const fade = 1 - ramp(t, 3.53, 3.75);
  ctx.save();
  ctx.globalAlpha = fade;
  if (t > 0.84) {
    const steps = [0.84, 1.07, 1.31, 1.53, 1.73, 1.94];
    const digit = Math.max(
      0,
      steps.findLastIndex((time) => t >= time),
    );
    const q = out(ramp(t, steps[digit], steps[digit] + 0.11));
    clip(41, 145, 281, 209, () => {
      ctx.globalAlpha = 1;
      if (t >= 2) {
        // Paint behind the moving 6 so its counter masks the rising liquid.
        const yOffset = (1 - q) * 162;
        const level = 321 - 7 * ease(ramp(t, 2, 2.43)) - 34 * ease(ramp(t, 2.43, 2.93));
        const points = [[225, 325 + yOffset], [267, 325 + yOffset]];
        for (let x = 267; x >= 225; x -= 2)
          points.push([x, level + yOffset + 2.3 * Math.sin((x - 246) * 0.18 + (t - 2) * 8)]);
        polygon(points, red);
      }
      type("0", 51, 351 + (1 - out(ramp(t, 0.84, 1.07))) * 159, 199, 700, ink, {
        width: 130,
      });
      if (digit > 0 && q < 1)
        type(String(digit), 183, 351 - q * 160, 199, 700, ink, { width: 123 });
      type(String(digit + 1), 183, 351 + (1 - q) * 162, 199, 700, ink, {
        width: 123,
      });
      if (fade < 1) {
        ctx.globalAlpha = 1 - fade;
        rect(41, 145, 281, 209, paper);
      }
    });
    ctx.save();
    ctx.globalAlpha *= out(ramp(t, 1.94, 2.28));
    type("YEARS IN HR", 180, 404, 15, 500, ink, {
      tracking: 3.1,
      center: true,

    });
    ctx.restore();
    const w = 40 * out(ramp(t, 2.43, 2.66));
    line(180 - w / 2, 425, 180 + w / 2, 425, red, 1);
  }
  if (t < 0.98 || t > 2)
    cross(
      246,
      305,
      lerp(4, 34, out(ramp(t, 0.09, 0.7))),
      Math.min(1, ramp(t, 0.12, 0.42)),
    );
  ctx.restore();
  if (t >= 3.6 && t < 4.42) {
    const a = ease(ramp(t, 3.6, 3.99)) * (1 - ease(ramp(t, 4.08, 4.42)));
    const cam = camera(t),
      left = 180 - 960 / cam.s,
      right = 360 - left,
      top = cam.y - 540 / cam.s,
      bot = cam.y + 540 / cam.s;
    polygon(
      [
        [left, top],
        [lerp(left, 77, a), top],
        [lerp(left, 180, a), 320],
        [lerp(left, 77, a), bot],
        [left, bot],
      ],
      black,
    );
    polygon(
      [
        [right, top],
        [lerp(right, 283, a), top],
        [lerp(right, 180, a), 320],
        [lerp(right, 283, a), bot],
        [right, bot],
      ],
      black,
    );
    for (let i = 0; i < 56; i++) {
      const y = top + ((noise(i) * 390 + t * 190) % 390);
      const x = 180 + ((noise(i + 67) - 0.5) * 76 * Math.abs(y - 320)) / 240;
      rect(x, y, 0.75, (1 + noise(i + 10) * 7) * a, red);
    }
  }
}
function introduction(t) {
  rise("Hi, I’m", 36, 266, 62, 205, t, 4.43, { time: 0.69 });
  rise("SEBIN OH", 36, 345, 62, 275, t, 5.12, { time: 0.55 });
  rise("Steven", 36, 398, 31, 103, t, 5.46, { time: 0.51, weight: 500 });
  const p = out(ramp(t, 5.93, 6.15));
  ctx.save();
  ctx.globalAlpha = p;
  line(36, 418, 36 + 41 * p, 418, red, 1);
  type("Brand Strategist & Content Creator", 36, 444, 12, 400, "#686865");
  type("Culture & Learning", 36, 463, 12, 400, "#686865");
  ctx.restore();
  if (t > 4.97 && t < 5.8) cross(92, 219, 40, clamp((5.8 - t) * 2));
}
function strategyTitle(t) {
  type("I build", 36, 240, 28, 500);
  if (t > 8.17) {
    const guide = "#d3aaa1";
    for (const [top, bottom, end, start] of [[277, 316, 296, 8.17], [328, 367, 334, 8.24]]) {
      const tip = lerp(36, end, ease(ramp(t, start, start + 0.24)));
      line(36, top, tip, top, guide, 0.55);
      line(36, bottom, tip, bottom, guide, 0.55);
    }
    line(36, 259, 36, lerp(259, 372, ease(ramp(t, 8.17, 8.43))), guide, 0.55);
    ring(36, 277, 2.5, "#c98e80");
  }
  const echo = ease(ramp(t, 9.39, 10.02));
  for (let i = 1; i <= 3; i++) {
    const p = clamp(echo * 3 - i + 1);
    if (p)
      type(
        "STRATEGIES",
        36,
        364 + 50 * i * p,
        47,
        700,
        i === 1 ? "#e2afa5" : "#b4b4af",
        { width: 285, stroke: 0.55 },
      );
  }
  const outline = t >= 9.0 && t < 9.37;
  if (outline) type("BRANDS", 36, 313, 47, 700, ink, { width: 201, stroke: 0.8 });
  else rise("BRANDS", 36, 313, 47, 201, t, 6.96);
  if (t > 7.52) rise("&", 251, 313, 47, 39, t, 7.52, { color: red });
  if (outline) type("STRATEGIES", 36, 364, 47, 700, ink, { width: 285, stroke: 0.8 });
  else rise("STRATEGIES", 36, 364, 47, 285, t, 7.67, { time: 0.42 });
  if (t > 8.03) circle(326, 360, 4 * out(ramp(t, 8.03, 8.18)), red);
  if (t > 8.17 && t < 9.4) type("Swiss Grid   /   Poppins Bold", 36, 389, 8, 400, muted);
}
function processSlide(t) {
  const second = t >= 18.05, start = second ? 18.05 : 16.05, local = t - start;
  const from = second ? "Ideas" : "Strategy", to = second ? "Impact" : "Execution";
  const left = 36, w = second ? 208 : 278;
  const travel = ease(ramp(local, 0.48, 1.0));
  const shrink = ease(ramp(t, 20.29, 20.48));
  const focus = left + w + 10, baseline = 466;
  ctx.save();
  ctx.translate(lerp(focus, 180, shrink), lerp(baseline, 320, shrink));
  ctx.scale(1 - shrink, 1 - shrink);
  ctx.translate(-focus, -baseline);
  type(second ? "02" : "01", 325, 565, 167, 700, "#1c1c1d", {
    center: true, stroke: 0.55,
  });
  type("From", left, 233, 22, 300, "#a0a09c");
  rise(from, left, 296, 54, second ? 156 : 251, local, 0, { color: white });
  const tip = lerp(319, 357, travel);
  line(left + 5, 319, left + 5, tip, red, 0.85);
  circle(left + 5, tip, lerp(6, 2.8, travel), red);
  if (local >= 0.88) {
    type("To", left, 384, 22, 300, "#a0a09c");
    rise(to, left, 447, 54, w, local, 0.92, { color: white });
  }
  const underline = out(ramp(local, 1.37, 1.67));
  if (underline) {
    line(left, baseline, left + w * underline, baseline, red, 2.6);
    circle(left + (w + 10) * underline, baseline, 4.5, red);
  }
  for (let i = 0; i < 8; i++)
    circle(left + i * 8.7, 507, 1.45, i < 1 + Math.floor(local * 2) ? red : "#454547");
  ctx.restore();
  if (shrink) circle(lerp(focus, 180, shrink), lerp(baseline, 320, shrink), lerp(4.5, 7, shrink), red);
}
function statistics(t) {
  const local = t - 20.48,
    phase = t < 21.68 ? 0 : t < 22.88 ? 1 : 2;
  const spacing = Math.exp(
    lerp(Math.log(318), Math.log(6.5), ease(ramp(local, 0.16, 3.1))),
  );
  const { s, y } = camera(t),
    xLimit = 960 / s - 10,
    yLimit = 540 / s - 5;
  const passes = phase === 2 ? 10 : 1;
  for (let shade = 0; shade < passes; shade++) {
    ctx.beginPath();
    const gray = passes === 1 ? 174 : 45 + shade * 13;
    for (
      let j = -Math.ceil(yLimit / spacing);
      j <= Math.ceil(yLimit / spacing);
      j++
    ) {
      const yy = 320 + j * spacing;
      if (Math.abs(yy - y) > yLimit) continue;
      for (
        let i = -Math.floor(xLimit / spacing);
        i <= Math.floor(xLimit / spacing);
        i++
      ) {
        const x = 180 + i * spacing;
        if (
          Math.abs(yy - 320) < (phase === 2 ? 68 : 56) &&
          Math.abs(x - 180) < (phase === 0 ? 122 : phase === 1 ? 142 : 166)
        )
          continue;
        const v =
          phase === 2
            ? 0.5 + 0.5 * Math.sin(Math.hypot(i, j) * 0.37 - t * 4)
            : 1;
        if (passes > 1 && Math.round(v * 9) !== shade) continue;
        const r =
          Math.min(4.8, spacing * 0.31) * (phase === 2 ? 0.36 + 0.64 * v : 1);
        ctx.moveTo(x + r, yy);
        ctx.arc(x, yy, r, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = `rgb(${gray},${gray},${gray})`;
    ctx.fill();
  }
  if (phase < 2) {
    const start = phase === 0 ? 20.48 : 21.68;
    const num = String(Math.round(6 * out(ramp(t, start, start + 0.32)))).padStart(2, "0");
    font(100, 700);
    const width = ctx.measureText(num).width + 18;
    rect(180 - width / 2, 252, width, 126, black);
    const enter = out(ramp(t, start, start + 0.16));
    const leave = phase === 0 ? ease(ramp(t, 21.57, 21.68)) : ease(ramp(t, 22.77, 22.88));
    clip(-30, 239, 420, 103, () =>
      type(num, 180, 335 + (1 - enter - leave) * 104, 100, 700, white, { center: true }));
    ctx.save();
    ctx.globalAlpha *= enter * (1 - leave);
    type(phase === 0 ? "YEARS IN SOFTWARE" : "YEARS IN HUMAN RESOURCES", 180, 370, 13, 400, "#bbb", {
      center: true,
      tracking: 2.8,
    });
    ctx.restore();
  } else {
    rise("COUNTLESS", 47, 310, 45, 266, t, 22.88, { time: 0.29, color: white });
    ctx.save();
    ctx.globalAlpha = out(ramp(t, 23.47, 23.76));
    type("IDEAS", 180, 359, 45, 700, red, { center: true });
    ctx.restore();
  }
  const measured = dotAt(t * fps, 615);
  // Fit the outer orbit to the wide field, then land on the IDEAS punctuation.
  if (measured && t <= 23.4) {
    const settle = ease(ramp(t, 23.17, 23.4));
    circle(180 + (measured[0] - 180) * lerp(1.65, 1, settle),
      320 + (measured[1] - 320) * lerp(0.55, 1, settle), measured[2], red);
  } else {
    const p = out(ramp(t, 23.4, 23.6));
    circle(lerp(232.2, 256, p), lerp(347.6, 354, p), 5, red);
  }
}
function ending(t) {
  const light = 1 - ease(ramp(t, 34.39, 34.73));
  ctx.save();
  ctx.globalAlpha = light;
  const gradient = ctx.createRadialGradient(180, 311, 0, 180, 311, 272);
  gradient.addColorStop(0, "#1e1e20");
  gradient.addColorStop(1, black);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  for (let y = 31; y < 620; y += 16)
    for (let x = -110; x < 490; x += 16) {
      ctx.moveTo(x + 0.78, y);
      ctx.arc(x, y, 0.78, 0, 2 * Math.PI);
    }
  ctx.fill();
  rise("SEBIN OH", 55, 293, 54, 242, t, 30.07, {
    time: 0.56,
    color: white,
  });
  const q = out(ramp(t, 30.62, 31.24));
  line(180 - 38 * q, 314, 180 + 38 * q, 314, "#48484a", 0.6);
  const specialties = ["Brand Strategy", "Creative Direction", "Digital Solutions"];
  font(10, 400);
  const widths = specialties.map((label) => ctx.measureText(label).width);
  const gap = 14, width = widths.reduce((a, b) => a + b) + 2 * gap;
  let x = 180 - width / 2;
  clip(x - 1, 320, (width + 2) * out(ramp(t, 31.08, 31.8)), 30, () => {
    specialties.forEach((label, i) => {
      type(label, x, 338, 10, 400, white);
      x += widths[i] + gap;
      if (i < specialties.length - 1) line(x - gap / 2, 330, x - gap / 2, 339, red, 0.8);
    });
  });
  ctx.save();
  ctx.globalAlpha *= ease(ramp(t, 31.52, 31.90));
  type("Learning & Development", 180, 356, 10, 400, white, { center: true });
  ctx.restore();
  rise("Let’s Create Something", 40, 421, 24, 280, t, 31.64, {
    time: 0.53,
    weight: 300,
    color: white,
  });
  rise("Extraordinary", 86, 453, 25, 178, t, 32.11, {
    time: 0.48,
    color: white,
  });
  if (t > 32.49) circle(273, 449, 4.3 * out(ramp(t, 32.49, 32.76)), red);
  ctx.restore();
}
function wipe(t, mid, before, after, c, from, to) {
  if (t < mid - before || t > mid + after) return;
  const rising = t < mid,
    p = rising
      ? ease(ramp(t, mid - before, mid))
      : 1 - ease(ramp(t, mid, mid + after));
  const [x, y] = rising ? from : to,
    cam = camera(t);
  const radius =
    Math.hypot(
      960 / cam.s + Math.abs(x - 180),
      540 / cam.s + Math.abs(y - cam.y),
    ) * p;
  circle(x, y, radius, c);
}

function drawReel(t) {
  const section =
    t < 3.96
      ? 1
      : t < 6.5
        ? 2
        : t < 10.36
          ? 3
          : t < 16.05
            ? 4
            : t < 20.48
              ? 5
              : t < 24.07
                ? 6
                : t < 30.02
                  ? 7
                  : 8;
  const work = cutIndex(t, workCuts);
  const dark = t >= 13.32 && (t < 24.07 || t >= 30.02 || darkWorks[work]);
  ctx.setTransform(canvas.width / 1920, 0, 0, canvas.height / 1080, 0, 0);
  rect(0, 0, 1920, 1080, dark ? black : paper);
  if (t < 30.02 && t > 0.19) chromeLabels(section, dark);
  const cam = camera(t);
  ctx.translate(960, 540);
  ctx.scale(cam.s, cam.s);
  ctx.translate(-180, -cam.y);
  if (t < 4.42) opening(t);
  if (t >= 4.4 && t < 6.5) introduction(t);
  if (t >= 6.5 && t < 10.36) {
    ctx.save();
    ctx.globalAlpha = 1 - ease(ramp(t, 10.24, 10.33));
    strategyTitle(t);
    ctx.restore();
    if (t >= 10.24) circle(326, 360, 4, red);
  }
  if (t >= 10.36 && t < 16.05) service(t);
  if (t >= 16.05 && t < 20.48) {
    ctx.save();
    if (t > 17.89 && t < 18.05) {
      const p = ease(ramp(t, 17.89, 18.05));
      ctx.globalAlpha = 1 - p;
      ctx.translate(0, -29 * p);
    }
    processSlide(t);
    ctx.restore();
  }
  if (t >= 20.48 && t < 24.07) statistics(t);
  if (t >= 24.07 && t < 30.02) selected(t);
  if (t >= 30.02) ending(t);
  if (t < 6.84) {
    const d = dotAt(t * fps, 0);
    if (d) {
      const nameOffset = t > 5.6 && t <= 6.5 ? 55 * ramp(d[0], 92, 323) : 0;
      circle(d[0], d[1] - nameOffset, d[2], red);
    }
  }
  if (t >= 30.02) {
    const d = dotAt(t * fps, 895);
    if (d) circle(d[0] - 16 * ramp(d[0], 180, 323), d[1], d[2], red);
    else if (t > 30.52) circle(306, 286, 5.6, red);
  }
  wipe(t, 6.5, 0.14, 0.17, red, [323, 337], [94, 222]);
  if (t >= 13.13 && t < 13.32) {
    const p = ease(ramp(t, 13.13, 13.32)),
      radius = 18 + p * 520;
    ctx.save();
    ctx.beginPath();
    ctx.arc(210, 336, radius, 0, Math.PI * 2);
    ctx.clip();
    rect(-400, -200, 1160, 1150, black);
    service(t, true);
    ctx.restore();
    ring(210, 336, radius, red, 1.2);
  }
  wipe(t, 16.05, 0.17, 0.14, red, [367, 333], [41, 319]);
  if (t < 24.07) wipe(t, 24.07, 0.15, 0, red, [256, 354], [256, 354]);
  if (t >= 29.88 && t < 30.02) {
    const p = ease(ramp(t, 29.88, 30.02));
    ctx.save();
    ctx.beginPath();
    ctx.rect(-500, -300, 1360, 1300);
    ctx.arc(lerp(327, 180, p), lerp(357, 320, p), 850 * (1 - p) + 2, 0, Math.PI * 2, true);
    ctx.fillStyle = black;
    ctx.fill("evenodd");
    ctx.restore();
  }
  if (t >= 24.07 && t < 30.02) drawWorkDot(t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
