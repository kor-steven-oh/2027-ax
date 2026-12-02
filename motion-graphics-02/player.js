"use strict";

const chapters = [
  [0, "워드마크 설계"],
  [2, "플레이트 몽타주"],
  [4.08, "리프라이즈"],
  [5.76, "AI · Mission"],
  [6.76, "렌더와 그리드"],
  [7.4, "브랜드 목업"],
  [8.2, "AX Challenge · 엔딩"],
];
const audio = document.querySelector("audio");
const play = document.querySelector("#play");
const seek = document.querySelector("#seek");
const sound = document.querySelector("#sound");
const clock = document.querySelector("output");
const message = document.querySelector("[role=alert]");
const cover = document.querySelector("#cover");
const chapterSelect = document.querySelector("#chapter");
const progressBar = document.querySelector("#progress");
const full = document.querySelector("#full");
chapters.forEach(([at, name], i) => {
  chapterSelect.add(new Option(String(i + 1).padStart(2, "0") + " · " + name, i));
  if (i) {
    const mark = document.createElement("i");
    mark.style.left = (at / duration * 100) + "%";
    document.querySelector("#marks").append(mark);
  }
});
let lastFrame = -1;
let lastChapter = -1;
let animation = 0;

function reportError() {
  audio.pause();
  message.textContent =
    "재생 파일을 읽지 못했습니다. 최신 브라우저에서 같은 폴더의 index.html을 다시 열어 주세요.";
}

function playheadFrame() {
  // Media seeks can round the timestamp down to the nearest microsecond.
  return Math.min(duration * fps, Math.floor(audio.currentTime * fps + 0.0001));
}

function render() {
  const frame = Math.min(duration * fps - 1, playheadFrame());
  if (frame === lastFrame) return;
  drawReel(frame / fps);
  lastFrame = frame;
  const chapter = chapters.findLastIndex(([start]) => start <= frame / fps);
  if (chapter !== lastChapter) {
    chapterSelect.value = String(chapter);
    canvas.setAttribute("aria-label", chapters[chapter][1]);
    lastChapter = chapter;
  }
}

function refresh() {
  const seconds = Math.min(duration, audio.currentTime);
  const frame = playheadFrame();
  seek.value = seconds;
  progressBar.style.transform = "scaleX(" + seconds / duration + ")";
  clock.textContent = "0:" + String(Math.floor(frame / fps)).padStart(2, "0") + "." +
    String(frame % fps).padStart(2, "0") + " / 0:10.20";
  render();
}

function tick() {
  refresh();
  if (!audio.paused && !audio.ended) animation = requestAnimationFrame(tick);
}

async function start() {
  if (audio.ended || audio.currentTime >= duration) audio.currentTime = 0;
  try {
    await audio.play();
  } catch (error) {
    if (error.name !== "NotAllowedError" && error.name !== "AbortError")
      reportError();
  }
}

audio.addEventListener("play", () => {
  cover.hidden = true;
  play.textContent = "일시정지";
  play.setAttribute("aria-label", "일시정지");
  cancelAnimationFrame(animation);
  tick();
});
audio.addEventListener("pause", () => {
  cancelAnimationFrame(animation);
  play.textContent = audio.ended ? "다시" : "재생";
  play.setAttribute("aria-label", audio.ended ? "다시 재생" : "재생");
  refresh();
});
audio.addEventListener("seeked", refresh);
audio.addEventListener("ended", refresh);
audio.addEventListener("error", reportError);
play.addEventListener("click", () => (audio.paused ? start() : audio.pause()));
cover.addEventListener("click", start);

function jump(seconds) {
  cover.hidden = true;
  audio.currentTime = Math.min(duration, Math.max(0, seconds));
  refresh();
}
function step(direction) {
  audio.pause();
  const frame = playheadFrame();
  jump(Math.max(0, Math.min(duration * fps - 1, frame + direction)) / fps);
}
seek.addEventListener("input", () => jump(Number(seek.value)));
document.querySelector("#back").addEventListener("click", () => step(-1));
document.querySelector("#next").addEventListener("click", () => step(1));
chapterSelect.addEventListener("change", () => {
  const firstFrame = Math.round(chapters[Number(chapterSelect.value)][0] * fps);
  jump(firstFrame / fps);
});
document.querySelector("#rate").addEventListener("change", event => {
  audio.playbackRate = Number(event.target.value);
});
sound.addEventListener("click", () => {
  audio.muted = !audio.muted;
  sound.textContent = audio.muted ? "소리 꺼짐" : "소리 켜짐";
  sound.setAttribute("aria-label", audio.muted ? "소리 켜기" : "음소거");
  sound.setAttribute("aria-pressed", String(!audio.muted));
});
full.hidden = !document.fullscreenEnabled;
full.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.querySelector("main").requestFullscreen();
  } catch {
    message.textContent = "현재 창에서 전체화면을 열 수 없습니다.";
  }
});
document.addEventListener("fullscreenchange", () => {
  full.textContent = document.fullscreenElement ? "전체화면 해제" : "전체화면";
});
document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.matches("input, select, textarea, [contenteditable=true]")) return;
  if (event.code === "Space" && !event.target.closest("button")) play.click();
  else if (event.key === "ArrowLeft") step(-1);
  else if (event.key === "ArrowRight") step(1);
  else if (event.code === "KeyM") sound.click();
  else if (event.code === "KeyF" && !full.hidden) full.click();
  else return;
  event.preventDefault();
});
Promise.all([
  document.fonts.load('400 16px "Space Grotesk"'),
  document.fonts.load('700 16px "Space Grotesk"'),
  document.fonts.load('400 16px "IBM Plex Mono"'),
  mockups.decode(),
])
  .then(() => {
    const resize = () => {
      const width = Math.max(
        1920,
        Math.ceil((canvas.clientWidth * devicePixelRatio) / 16) * 16,
      );
      if (canvas.width !== width) {
        canvas.width = width;
        canvas.height = (width * 9) / 16;
        lastFrame = -1;
      }
      render();
    };
    new ResizeObserver(resize).observe(canvas);
    resize();
    cover.disabled = false;
    play.disabled = false;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) start();
  })
  .catch(reportError);
