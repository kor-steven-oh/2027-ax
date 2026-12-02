"use strict";

// Source plates first flash at two-frame intervals, then reprise with longer holds.
const plates = [
  ["layout", editorPlate, true], ["keypad", keypadPlate, true],
  ["definition", dictionaryPlate, true], ["vectors", vectorPlate, true],
  ["composition", safePlate], ["grid", n => construction(n,false), true],
  ["poster", shadows, true], ["services", () => servicesPlate(false)],
  ["storyboard", storyboard], ["motion", limePoster, true],
  ["tokens", tokens], ["print", printPlate, true], ["sign", photoSign],
  ["signal", posterDark], ["product", () => servicesPlate(true)],
  ["laptop", laptop], ["curve", graph], ["orbit", orbitPlate],
  ["statement", neverStatic], ["specs", specs], ["queue", renderQueue],
  ["construction", n => construction(n,true)], ["studio", studioMonitor],
  ["card", missionCard, true], ["end", n => construction(n,true,true)],
];
const flashCuts = [50,52,54,56,58,60,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100];
const repriseCuts = [102,104,106,108,110,112,114,116,118,120,122,125,128,132,135,140,144,150,156,162,169,177,185,195,205];
function plateIndex(n) {
  const cuts = n >= repriseCuts[0] ? repriseCuts : flashCuts;
  return cuts.findLastIndex(start => start <= n);
}
function opening(n) {
  // Glyph-height samples from the reveal, normalized to the settled 33 px.
  const heights = [27,27,27,27,27,27,27,27,32,36,39,41,43,44,45,45,45,46,48,51,55,57,59,60,61,61,62,62,62,61,59,54,49,47,45,45,45,44,43,39,36,35,34,33];
  const k = (heights[n] ?? 33) / 33;
  const aperture = [0,0,0,.04,.22,.43,.71,1][n] ?? 1;
  const w = markWidth*k, h = markHeight*k;
  gradient(cx,cy,365,"#262626",carbon);
  const left=cx-(w/2+11*k)*aperture,right=2*cx-left;
  const top=cy-(h/2+9*k)*aperture,bottom=2*cy-top;
  if(n<7) rect(cx+(73-markWidth/2)*k,cy+(49-markHeight/2)*k,15*k,15*k,signal);
  if(n>=3){
    const g="#72726b";
    for(const x of [left,right])line(x,0,x,540,g,.55);
    for(const y of [top,bottom])line(0,y,960,y,g,.55);
    ctx.save();ctx.beginPath();ctx.rect(left,top,right-left,bottom-top);ctx.clip();wordmark(cx,cy,k);ctx.restore();
    if(n>=5) {
      for(const x of [left,right]) for(const y of [top,bottom])target(x,y,g,3.6);
      text("W "+Math.round((right-left)*2),cx,top-13,9,ivory,{align:"center"});
      lines(["H",String(Math.round((bottom-top)*2))],right+15,cy-3,ivory,8,12);
      lines(["X "+Math.round(left*2),"Y "+Math.round(top*2)],left-70,top-22,ivory,7,11);
      lines(["X "+Math.round(right*2),"Y "+Math.round(bottom*2)],right+12,bottom+18,ivory,7,11);
    }
    if(n>=43)text("CLEAR SPACE   u = 24",left,bottom+24,8,signal);
  }
}
const endingTitleWidth = 540, endingTitleHeight = 82;
function endingExpansion(frame) {
  return smooth(progress(frame, 215, 228));
}

function endingIdentity(frame) {
  if (frame < 215) {
    wordmark();
    return;
  }

  const left = cx - endingTitleWidth / 2;
  const top = cy - endingTitleHeight / 2;
  let tip;
  if (frame < 228) {
    const erase = endingExpansion(frame);
    tip = mix(cx + markWidth / 2, left, erase);
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, top, tip - left, endingTitleHeight);
    ctx.clip();
    wordmark();
    ctx.restore();
  } else {
    const reveal = smooth(progress(frame, 228, 243));
    tip = left + endingTitleWidth * reveal;
    ctx.save();
    ctx.translate(left, top);
    ctx.font = '700 82px "Space Grotesk"';
    ctx.textAlign = "left";
    const title = "AX Challenge";
    const bounds = ctx.measureText(title);
    const width = bounds.actualBoundingBoxLeft + bounds.actualBoundingBoxRight;
    const height = bounds.actualBoundingBoxAscent + bounds.actualBoundingBoxDescent;
    ctx.scale(endingTitleWidth / width, endingTitleHeight / height);
    const fillWidth = width * reveal;
    if (frame < 243) {
      // Let the next part of the outline show just ahead of the drafting line.
      ctx.save();
      ctx.beginPath();
      ctx.rect(fillWidth, -1, Math.min(width - fillWidth, width * .15 * Math.min(1, reveal * 8)), height + 2);
      ctx.clip();
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = ivory;
      ctx.strokeText(title, bounds.actualBoundingBoxLeft, bounds.actualBoundingBoxAscent);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.rect(0, 0, fillWidth, height);
    ctx.clip();
    ctx.fillStyle = ivory;
    ctx.fillText(title, bounds.actualBoundingBoxLeft, bounds.actualBoundingBoxAscent);
    ctx.restore();
  }

  const height = mix(markHeight, endingTitleHeight, endingExpansion(frame));
  line(tip, cy - height / 2, tip, cy + height / 2, signal, 1.25);
}
function drawPlate(n) {
  const [name,draw,light]=plates[plateIndex(n)];
  if(light)gradient(900,450,760,"#deded7",ivory);
  else gradient(520,245,550,"#202020",carbon);
  draw(n);
  if (name === "end" && n >= 205) endingIdentity(n);
  else wordmark(cx,cy,1,light?carbon:ivory,light?carbon:signal);
  if(name==="vectors") vectorNodes();
  if(name==="sign"||name==="studio")return ivory;
  return light?"#52524c":"#aaa9a2";
}
function drawReel(t) {
  const n=Math.min(duration * fps - 1,Math.max(0,Math.round(t*fps)));
  ctx.setTransform(canvas.width/960,0,0,canvas.height/540,0,0);
  let footerColor="#aaa9a2";
  if(n<50) opening(n);
  else footerColor=drawPlate(n);
  ctx.save();ctx.globalAlpha=.032;rect(0,0,960,540,texture);ctx.restore();
  footer(n,footerColor);
}
