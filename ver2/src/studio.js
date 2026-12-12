"use strict";
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d", {alpha:false});
const W = 1920, H = 1080, X = W/2, Y = H/2, TAU = Math.PI*2;
const mono = '"IBM Plex Mono"', grotesk = '"Space Grotesk"', sans = '"Helvetica Neue",Arial';
const clamp = v => Math.min(1, Math.max(0, v));
const mix = (a,b,u) => a + (b-a)*u;
const ramp = (t,a,b) => clamp((t-a)/(b-a));
const out = u => 1-(1-u)**4;
const cubic = u => u*u*(3-2*u);
const ease = u => u<.5 ? 8*u**4 : 1-8*(1-u)**4;
const go = (t,a,b) => out(ramp(t,a,b));
const move = (t,a,b) => ease(ramp(t,a,b));
const smooth = (t,a,b) => cubic(ramp(t,a,b));
const two = i => String(i).padStart(2,"0");
const photos = {};
function image(name, src) {
  const im = new Image();
  im.src = src;
  photos[name] = im;
}
image("mockups","../../motion-graphics-02/assets/mockups.webp");
for (const id of ["glass","books","cloth","acrylic","stationery","journal","showroom","device","facade"])
  image(id,"../../motion-graphics-03/assets/materials/"+id+".webp");
function rect(x,y,w,h,fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x,y,w,h);
}
function bg(c) { rect(0,0,W,H,c) }
function stroke(x,y,w,h,c,weight=1.5) {
  ctx.strokeStyle=c; ctx.lineWidth=weight; ctx.strokeRect(x,y,w,h);
}
function line(x,y,x2,y2,c,w=1.5) {
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();
}
function dot(x,y,r,c,w=0) {
  if(r<=0)return;
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);
  if(w) {ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  else {ctx.fillStyle=c;ctx.fill()}
}
function at(x,y,scale,angle,fn) {
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(scale,scale);
  fn();ctx.restore();
}
function mask(x,y,w,h,fn) {
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();fn();ctx.restore();
}
function alpha(a,fn) {
  if(a<=0)return;
  ctx.save();ctx.globalAlpha*=clamp(a);fn();ctx.restore();
}
function gradient(x,y,u,v,...stops) {
  const g=ctx.createLinearGradient(x,y,u,v);
  stops.forEach((c,i)=>Array.isArray(c)?g.addColorStop(...c):g.addColorStop(i/(stops.length-1),c));
  return g;
}
function setType(size,face,weight,spacing) {
  ctx.font=weight+" "+size+"px "+face;
  ctx.letterSpacing=spacing*size+"px";
  ctx.fontKerning="normal";
}
function type(str,x,y,size,color,{align="left",face=sans,weight=700,sp=-.058,outline=0}={}) {
  ctx.save();
  setType(size,face,weight,sp);
  ctx.textAlign=align;
  if(outline) {ctx.lineWidth=outline;ctx.strokeStyle=color;ctx.strokeText(str,x,y)}
  else {ctx.fillStyle=color;ctx.fillText(str,x,y)}
  ctx.restore();
}
function label(str,x,y,size,c,align="left") {
  type(str,x,y,size,c,{face:mono,sp:.008,weight:400,align});
}
// Lock the visible ink, including italic overhangs, to the print grid.
function fit(str,x,y,width,c,opts={}) {
  const {face=sans,weight=700,sp=-.058,outline=0,height}=opts;
  ctx.save();setType(256,face,weight,sp);
  const m=ctx.measureText(str);
  const sx=width/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
  const sy=height ? height/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent) : sx;
  ctx.translate(x,y);ctx.scale(sx,sy);
  if(outline) {
    ctx.strokeStyle=c;ctx.lineWidth=outline/sx;
    ctx.strokeText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
  } else {
    ctx.fillStyle=c;
    ctx.fillText(str,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);
  }
  ctx.restore();
  return sy*(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
}
function cross(x,y,c,size=10,w=1.5) {
  line(x-size,y,x+size,y,c,w);line(x,y-size,x,y+size,c,w);
}
function polygon(points,c) {
  ctx.beginPath();
  for(const [x,y] of points)ctx.lineTo(x,y);
  ctx.closePath();ctx.fillStyle=c;ctx.fill();
}
const sCurve = [[12,0],[64,0],[64,14],[19,14],[16,17],[16,22],[19,25],[51,25],[64,38],[64,52],[52,64],[0,64],[0,50],[45,50],[48,47],[48,42],[45,39],[13,39],[0,26],[0,12]];
const slsi = [sCurve,[[73,49],[88,49],[88,64],[73,64]],[[100,0],[116,0],[116,49],[160,49],[160,64],[100,64]],sCurve.map(([x,y])=>[169+x,y]),[[248,0],[264,0],[264,64],[248,64]]];
// Follow the union of the original AX contours where the two feet meet.
const ax = [
  [[0,112],[43,0],[82,0],[118.84,103.15],[156,55],[116,0],[158,0],[179,32],[201,0],[242,0],[200,55],[242,112],[199,112],[178,80],[155,112],[85,112],[78,91],[44,91],[37,112]],
  [[51,65],[71,65],[61,35]]
];
function outlineOf(contours) {
  const path = new Path2D();
  for(const [start,...rest] of contours) {
    path.moveTo(...start);for(const point of rest)path.lineTo(...point);
    path.closePath();
  }
  return path;
}
const axPath=outlineOf(ax), sPath=outlineOf(slsi.filter((_,i)=>i!==1));
function brand(x,y,w,c,accent=c,wire=0) {
  at(x-w/2,y-w*32/264,w/264,0,()=>{
    if(wire) {ctx.lineWidth=wire*264/w;ctx.strokeStyle=c;ctx.stroke(sPath)}
    else {ctx.fillStyle=c;ctx.fill(sPath)}
    rect(73,49,15,15,accent);
  });
}
function logo(x,y,w,c,wire=0) {
  at(x-w/2,y-w*56/242,w/242,0,()=>{
    if(wire) {ctx.lineWidth=wire*242/w;ctx.strokeStyle=c;ctx.stroke(axPath)}
    else {ctx.fillStyle=c;ctx.fill(axPath,"evenodd")}
  });
}
const noiseTile=document.createElement('canvas');
noiseTile.width=noiseTile.height=256;
const gc=noiseTile.getContext('2d'), noiseData=gc.createImageData(256,256);
let seed=2027;
for(let i=0;i<noiseData.data.length;i+=4) {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  noiseData.data[i]=noiseData.data[i+1]=noiseData.data[i+2]=seed>>>24;
  noiseData.data[i+3]=255;
}
gc.putImageData(noiseData,0,0);
const grain=ctx.createPattern(noiseTile,'repeat');
function finish(amount=.026) { alpha(amount,()=>bg(grain)) }
