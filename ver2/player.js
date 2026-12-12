"use strict";
const films = [
  { file:"showreel", title:"SEBIN OH", name:"SEBIN OH — Showreel", color:"#ff583e", frames:2100,
    note:"붉은 점 하나가 두 개의 ‘06’을 지나 이름 끝의 마침표가 됩니다.",
    chapters:[[0,"숫자 06"],[239,"자기소개"],[387,"브랜드 전략"],[627,"여섯 가지 일"],[960,"일하는 방식"],[1229,"두 개의 06"],[1442,"Orbit 작업 모음"],[1803,"서명"]] },
  { file:"never-static", title:"AX Challenge", name:"S.LSI — AX Challenge", color:"#c5ff38", frames:648,
    note:"S.LSI의 라임색 점이 미션 티켓과 캠페인 타이틀로 이어집니다. 빠른 장면 전환이 있습니다.",
    chapters:[[0,"워드마크"],[123,"매치 컷"],[336,"Ask, Test, Learn"],[405,"미션 티켓"],[493,"캠페인 공개"]] },
  { file:"ax-identity", title:"Identity in Reverse", name:"AX — Identity in Reverse", color:"#a899ff", frames:478,
    note:"금속, 유리, 종이 위의 AX를 빛과 반전으로 연결했습니다. 빠른 명암 변화가 있습니다.",
    chapters:[[0,"금속 AX"],[50,"소재와 반전"],[166,"설계도"],[212,"금속의 단면"],[298,"인쇄와 아크릴"],[342,"반전"],[400,"미션 대시보드"]] }
];
const $=query=>document.querySelector(query);
const video=$("video"), seek=$("#seek"), chapter=$("#chapter"), stage=$("#stage");
const pad=n=>String(n).padStart(2,"0");
const stamp=n=>pad(Math.floor(n/3600))+":"+pad(Math.floor(n/60)%60)+"."+pad(n%60);
const position=()=>Math.min(films[active].frames-1,Math.floor(video.currentTime*60+.0001));
let active=0, animation, hideTimer;
function loadFilm(i,autoplay=false) {
  active=i;
  const film=films[i];
  document.documentElement.style.setProperty("--accent",film.color);
  $("h2").textContent=film.name;
  $("#note").textContent=film.note;
  $("#error").textContent="";
  $("#download").href=film.file+".mp4";
  $("#download").setAttribute("aria-label",film.name+" MP4 다운로드");
  document.querySelectorAll(".film").forEach((btn,n)=>btn.setAttribute("aria-current",n===i));
  chapter.replaceChildren();
  $("#cuts").replaceChildren();
  film.chapters.forEach(([frame,name],n)=>{
    chapter.add(new Option(pad(n+1)+"  "+name,frame));
    if(!frame)return;
    const tick=document.createElement("b");
    tick.style.left=100*frame/film.frames+"%";
    $("#cuts").append(tick);
  });
  seek.max=film.frames-1;
  video.pause();
  video.poster=film.file+".jpg";
  video.src=film.file+".mp4";
  video.setAttribute("aria-label",film.name);
  video.load();
  video.playbackRate=Number($("#rate").value);
  $("#cover").hidden=autoplay;
  update();
  if(autoplay)start();
}
function update() {
  const frame=position(),film=films[active];
  seek.value=frame;
  $("#played").style.transform="scaleX("+frame/(film.frames-1)+")";
  $("output").textContent=stamp(video.ended?film.frames:frame)+" / "+stamp(film.frames);
  chapter.selectedIndex=film.chapters.findLastIndex(([n])=>n<=frame);
}
function refresh() {
  update();
  if(!video.paused)animation=requestAnimationFrame(refresh);
}
function playbackState() {
  cancelAnimationFrame(animation);
  const paused=video.paused;
  $("#playIcon").setAttribute("d",paused?"M5 3 21 12 5 21Z":"M5 4h4v16H5Z M15 4h4v16h-4Z");
  const label=paused?"재생":"일시정지";
  $("#play").setAttribute("aria-label",label);
  $("#play").title=label+" (Space)";
  if(!paused)$("#cover").hidden=true;
  showControls();refresh();
}
async function start() {
  if(video.ended)video.currentTime=0;
  try {await video.play()} catch(e) {
    if(e.name==="NotAllowedError")$("#cover").hidden=false;
    else if(e.name!=="AbortError")$("#error").textContent="영상을 재생하지 못했습니다. MP4 파일을 확인해 주세요.";
  }
}
function jump(n) {
  $("#cover").hidden=true;
  // Aim inside the sample, away from either rounded timestamp boundary.
  video.currentTime=(Math.max(0,Math.min(films[active].frames-1,n))+.1)/60;
  update();
}
function step(by) { video.pause(); jump(position()+by) }
function showControls(){
  stage.classList.remove("idle");clearTimeout(hideTimer);
  if(!video.paused&&document.fullscreenElement)hideTimer=setTimeout(()=>stage.classList.add("idle"),2100);
}
films.forEach((film,i)=>{
  const button=document.createElement("button");
  button.className="film";
  button.innerHTML='<img alt="" src="'+film.file+'-still.jpg"><span class="info"><span class="num">'+pad(i+1)+'</span><strong>'+film.title+'</strong><span class="count">'+stamp(60*Math.round(film.frames/60)).slice(0,5)+'</span></span>';
  button.setAttribute("aria-label",film.name+" 재생");
  button.onclick=()=>loadFilm(i,true);
  $("aside").append(button);
});
$("#continuous").onclick=e=>{
  const button=e.currentTarget;
  button.setAttribute("aria-pressed",button.getAttribute("aria-pressed")!=="true");
};
video.onended=()=>{
  if(active<films.length-1 && $("#continuous").getAttribute("aria-pressed")==="true")loadFilm(active+1,true);
  else {$("#cover").hidden=false;update()}
};
video.onplay=video.onpause=playbackState;
video.onseeked=video.onloadedmetadata=update;
video.onerror=()=>$("#error").textContent="영상을 불러오지 못했습니다. 같은 폴더의 MP4 파일을 확인해 주세요.";
$(".screen").onclick=$("#play").onclick=()=>video.paused?start():video.pause();
$("#step").onclick=()=>step(1);
$("#back").onclick=()=>step(-1);
seek.oninput=()=>jump(Number(seek.value));
chapter.onchange=()=>jump(Number(chapter.value));
$("#rate").onchange=e=>video.playbackRate=Number(e.target.value);
$("#sound").onclick=()=>{
  video.muted=!video.muted;
  $("#waves").setAttribute("d",video.muted?"M16 9l6 6m0-6-6 6":"M16 8q4 4 0 8m3-11q7 7 0 14");
  const label=video.muted?"소리 켜기":"음소거";
  $("#sound").setAttribute("aria-label",label);
  $("#sound").title=label+" (M)";
};
$("#full").hidden=!document.fullscreenEnabled&&!video.webkitEnterFullscreen;
$("#full").onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen();
  else if(document.fullscreenEnabled)stage.requestFullscreen();
  else video.webkitEnterFullscreen();
};
stage.onpointermove=stage.onpointerdown=stage.onfocusin=showControls;
document.onfullscreenchange=showControls;
document.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.matches("select,input"))return;
  if(e.code==="Space"&&!e.target.closest("button"))$("#play").click();
  else if(e.key==="ArrowLeft")step(-1);
  else if(e.key==="ArrowRight")step(1);
  else if(e.code==="KeyM")$("#sound").click();
  else if(e.code==="KeyF"&&!$("#full").hidden)$("#full").click();
  else return;
  e.preventDefault();
};
loadFilm(0);
