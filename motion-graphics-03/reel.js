"use strict";
const canvas = document.querySelector("canvas"), ctx = canvas.getContext("2d", {alpha:false});
const fps = 60, frameCount = 478, duration = frameCount / fps;
// Each photograph pairs its colour exposure (top) with the same crop in negative.
const materials = {};
for (const name of ["glass","cloth","books","stationery","journal","acrylic","facade","showroom","device"]) {
  const image = new Image();
  image.src = "assets/materials/"+name+".webp";
  materials[name] = image;
}
function surface(name, zoom=1, dx=0, dy=0) {
  const image=materials[name],w=image.naturalWidth,h=image.naturalHeight/2;
  // Fit each exposure with one scale factor, cropping any fractional excess.
  const scale=Math.max(960/w,540/h);
  const sw=960/scale,sh=540/scale;
  ctx.drawImage(image,(w-sw)/2,(reverse?h:0)+(h-sh)/2,sw,sh,
    480*(1-zoom)+dx,270*(1-zoom)+dy,960*zoom,540*zoom);
}

const ink="#09080c", paper="#f4f1f4", violet="#7765fd", steel="#cac6ca";
let reverse=false;
// The negative pairs invert HSL lightness. Blue and violet should become dark grey.
function tone(hex) {
  if (!reverse) return hex;
  const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const v=253-Math.round((Math.max(...rgb)+Math.min(...rgb))*.985/2);
  return "rgb("+v+","+(v-2)+","+v+")";
}
function box(x,y,w,h,c){ctx.fillStyle=tone(c);ctx.fillRect(x,y,w,h);}
function grad(x,y,w,h,stops,vertical=true) {
  const g=ctx.createLinearGradient(x,y,vertical?x:x+w,vertical?y+h:y);
  for(const [at,c] of stops)g.addColorStop(at,tone(c));
  ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
}
function line(x,y,x2,y2,c,w=1){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);
  ctx.lineWidth=w;ctx.strokeStyle=tone(c);ctx.stroke();
}
function label(s,x,y,size,c=ink,align="left",mono=false) {
  ctx.font=(mono?"400 ":"500 ")+size+'px "'+(mono?"IBM Plex Mono":"Space Grotesk")+'"';
  ctx.fillStyle=tone(c);ctx.textAlign=align;ctx.fillText(s,x,y);
}
function circle(x,y,r,c,weight=0) {
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
  if(weight){ctx.strokeStyle=tone(c);ctx.lineWidth=weight;ctx.stroke();}
  else{ctx.fillStyle=tone(c);ctx.fill();}
}
// Custom 242 × 112 AX lockup. Counter-wound inner triangle keeps the A open.
const contours = [
  [[0,112],[43,0],[82,0],[122,112],[85,112],[78,91],[44,91],[37,112]],
  [[51,65],[71,65],[61,35]],
  [[116,0],[158,0],[179,32],[201,0],[242,0],[200,55],[242,112],[199,112],[178,80],[155,112],[112,112],[156,55]]
];
const glyph=new Path2D();
for(const [first,...rest] of contours){
  glyph.moveTo(...first);
  for(const point of rest)glyph.lineTo(...point);
  glyph.closePath();
}
function mark(x=480,y=270,h=61,c=paper) {
  ctx.save();ctx.translate(x,y);ctx.scale(h/112,h/112);ctx.translate(-121,-56);
  ctx.fillStyle=tone(c);ctx.fill(glyph);ctx.restore();
}
function smallprint(y,c=paper){
  label("S.LSI",480,y,17,c,"center");
  label("AX Challenge",480,y+16,9,c,"center",true);
  label("IDENTITY STUDY  /  LETTERFORM AND MATERIAL",480,y+24,4.4,c,"center",true);
  line(409,y+30,551,y+30,c,.45);
}
function glassCard(){
  surface("glass");
  ctx.save();ctx.globalAlpha=.84;
  label("IDENTITY STUDY",388,91,7,"#d9d3ef","left",true);
  for(let i=0;i<3;i++)circle(560+i*5,88,1.2,"#d9d3ef");
  line(387,328,573,328,"#ccc7ee",.8);
  label("S.LSI",390,353,18,"#d9d3ef","left",true);
  label("AI",570,353,18,"#d9d3ef","right",true);
  ctx.restore();
  mark(480,270,60,"#dbd7fa");
}
function hoodie(){
  surface("cloth");
  ctx.save();ctx.translate(480,270);ctx.transform(1,-.06,-.035,1,0,0);
  ctx.globalAlpha=.88;mark(0,0,60,"#d2d0da");ctx.restore();
}
function speaker(){
  surface("device",1.17,-36,43);
  ctx.save();ctx.translate(480,270);ctx.transform(1,-.15,-.24,1,0,0);
  label("MISSION PROGRESS",-91,-156,9,"#ccc6e0","left",true);
  label("03 / 05",117,-156,9,paper,"right",true);
  for(let i=0;i<5;i++)box(-91+i*43,-143,36,3,i<3?"#9787ff":"#484351");
  mark(0,0,59);
  label("S.LSI   /   AI",-85,-58,14,paper,"left",true);
  label("AX Challenge",6,70,24,paper,"center");
  label("Mission Dashboard",6,91,17,paper,"center");
  line(-85,111,117,111,"#7567c2",.85);
  label("AI WORKFLOW",-85,127,8,paper,"left",true);
  label("MISSION 03",117,127,8,steel,"right",true);
  grad(-85,153,89,62,[[0,violet],[1,ink]]);grad(28,139,89,76,[[0,ink],[1,violet]]);
  ctx.restore();
}
function metalEmblem(){
  ctx.save();ctx.translate(480,270);ctx.scale(.58,.58);ctx.translate(-124,-62);
  const depthX=6,depthY=12;
  // The two feet overlap. Follow their union so the bevel has no internal seam.
  const [a,counter,x]=contours;
  const outline=[...a.slice(0,3),[118.84,103.15],x.at(-1),...x.slice(0,10),...a.slice(4)];
  for(const contour of [outline,counter]){
    for(let i=0;i<contour.length;i++){
      const [x,y]=contour[i],[u,v]=contour[(i+1)%contour.length];
      const nx=v-y,ny=x-u;
      if(nx*depthX+ny*depthY<=0)continue;
      const side=ctx.createLinearGradient((x+u)/2,(y+v)/2,(x+u)/2+depthX,(y+v)/2+depthY);
      side.addColorStop(0,tone(nx<0?"#9a9ab1":"#515575"));
      side.addColorStop(.23,tone(nx<0?"#606887":"#343852"));
      side.addColorStop(1,tone(nx<0?"#36394e":"#191c30"));
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);
      ctx.lineTo(u+depthX,v+depthY);ctx.lineTo(x+depthX,y+depthY);
      ctx.closePath();ctx.fillStyle=side;ctx.fill();
    }
  }
  ctx.clip(glyph);
  grad(0,0,242,112,[[0,"#44476e"],[.20,"#737897"],[.39,"#b8bdcf"],[.59,"#929bb6"],[.80,"#5b6390"],[1,"#484c72"]],false);
  ctx.globalAlpha=.07;
  for(let i=0;i<148;i++){
    const x=i*73%239,y=(i*37%149)*.76;
    line(x,y,x+7+i%23,y,"#edf1ff",.65);
  }
  ctx.globalAlpha=1;
  for(const contour of [outline,counter]){
    for(let i=0;i<contour.length;i++){
      const [x,y]=contour[i],[u,v]=contour[(i+1)%contour.length];
      line(x,y,u,v,v-y+x-u<0?"#dedfee":"#505670",2.2);
    }
  }
  ctx.restore();
}
function sculpture(){
  // The close shot looks into the polished inner bends of the sculpture.
  box(0,0,960,540,"#020105");
  function face(outline,from,to,stops) {
    const reflection=ctx.createLinearGradient(...from,...to);
    for(const [at,c] of stops)reflection.addColorStop(at,tone(c));
    ctx.fillStyle=reflection;ctx.fill(new Path2D(outline));
  }
  face("M19 -30L563 -72L390 92L-69 163Z",[0,0],[490,145],
    [[0,"#090521"],[.28,"#3531d1"],[.51,"#0d0a4b"],[.74,"#605aff"],[1,"#12075d"]]);
  face("M-28 106L396 37C411 150 339 239 180 314L-52 415Z",[0,70],[314,307],
    [[0,"#100c43"],[.23,"#09052e"],[.58,"#140daa"],[.84,"#2923f8"],[1,"#5247ff"]]);
  face("M396 37L680 -60C704 111 596 241 413 311L180 314C329 235 401 145 396 37Z",
    [386,25],[556,307],[[0,"#0c076c"],[.27,"#1911b2"],[.57,"#2820f2"],[.8,"#352dff"],[1,"#0c0781"]]);
  face("M180 313L413 262L708 327L462 402Z",[166,264],[611,366],
    [[0,"#0e0859"],[.27,"#3932ff"],[.57,"#110b77"],[.8,"#080544"],[1,"#2621d1"]]);
  face("M180 313L462 402L462 618L142 587C217 535 243 449 180 313Z",
    [161,341],[459,559],[[0,"#3025df"],[.37,"#130b8c"],[.66,"#0b0640"],[1,"#17109c"]]);
  face("M462 402L708 327L708 493L462 583Z",[483,379],[669,532],
    [[0,"#0b064c"],[.47,"#17119a"],[.8,"#2820f4"],[1,"#554aff"]]);
  line(-12,102,396,37,"#7b71ff",1.05);
  line(461,403,461,583,"#6556ff",.85);
  line(464,401,707,327,"#382cea",.7);
  ctx.beginPath();ctx.roundRect(391,213,178,114,19);ctx.fillStyle=tone("#020204");ctx.fill();
  mark();
}
function books(){
  surface("books",1.14,60,-28);
  ctx.save();ctx.translate(480,270);ctx.transform(1,-.19,0,1,0,0);
  mark(0,0,54,ink);
  label("S.LSI  /  AI",-68,-158,14,ink);
  label("Change",157,-149,33,ink);label("Innovation",157,-105,28,ink);
  label("FIELD NOTES",158,111,7,ink,"left",true);
  label("Edition 01",158,134,9,ink);
  label("AX / 03",350,108,25,paper);
  ctx.restore();
}
function technical(grid){
  box(0,0,960,540,grid?violet:"#f1eef2");
  const c=grid?"#5c50c8":"#9c99a0",g=grid?"#7160ee":"#d1cdd2";
  const left=420,top=242,k=.5;
  ctx.save();ctx.translate(left,top);ctx.scale(k,k);
  for(const x of [0,43,61,82,112,122,156,178,200,242])
    line(x,grid?-540:-40,x,grid?650:152,g,.8);
  for(const y of [0,32,55,65,91,112])
    line(grid?-840:-55,y,grid?1080:300,y,g,.8);
  if(!grid) {
    for(const [x,y,r] of [[39,14,61],[39,14,38],[191,108,58],[191,108,34]])circle(x,y,r,g,1);
    ctx.save();ctx.clip(glyph);
    for(let x=-50;x<300;x+=6)line(x,-10,x+64,126,g,.9);
    for(let y=2;y<114;y+=7)line(0,y,242,y,g,.65);
    ctx.restore();
    line(-22,142,262,142,c,.7);line(-20,136,-20,148,c,1);line(259,136,259,148,c,1);
    label("242",120,157,10,c,"center",true);
    label("Fig. 01",-168,60,13,c,"left",true);label("AX / CONSTRUCTION",-168,77,8,c,"left",true);
    label("112",298,52,12,c,"left",true);line(283,0,283,112,c,.8);
    line(278,0,288,0,c,1);line(278,112,288,112,c,1);
  } else {
    for(const [x,y] of [[43,0],[82,0],[156,55],[178,80],[200,55],[61,65]]){
      line(x-9,y,x+9,y,c,1);line(x,y-9,x,y+9,c,1);
    }
  }
  ctx.strokeStyle=tone(c);ctx.lineWidth=2;ctx.stroke(glyph);
  for(const [x,y] of [[0,112],[43,0],[82,0],[122,112],[156,55],[178,80],[242,0],[242,112]])
    circle(x,y,2,c);
  ctx.restore();
}
function emblem(){
  box(0,0,960,540,"#000000");smallprint(124);metalEmblem();
  for(let i=0;i<31;i++)box(449+i*2,402,i%4===0?1.8:.8,8,paper);
  label("© 2024",480,426,7,paper,"center",true);
}
function printSet(){
  surface("stationery",1.15,14,34);
  ctx.save();ctx.translate(480,270);ctx.transform(.929,-.370,.66,.75,0,0);
  mark(0,0,65);
  label("AX CHALLENGE   /   FIELD EDITION",-194,-72,7,paper,"left",true);
  label("01   MISSION SERIES",-183,132,6,paper,"left",true);
  ctx.restore();
}
function bars(x,y,scale=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  grad(0,50,128,154,[[0,violet],[.7,"#21185a"],[1,ink]]);
  grad(128,0,128,204,[[0,ink],[.65,"#342777"],[1,violet]]);
  ctx.restore();
}
function facade(wide){
  surface(wide?"showroom":"facade");
  if(wide) label("S.LSI",148,270,24,paper);
  else label("Challenge",565,295,69,paper);
  mark();
}
function ribbon(){
  surface("journal");
  ctx.save();ctx.translate(480,270);ctx.transform(.938,-.347,.71,.7,0,0);
  mark(0,0,65);
  label("Change",-324,168,67,paper);
  label("FIELD NOTES   /   01",184,142,6,paper,"right",true);
  ctx.restore();
}
function wall(){
  box(0,0,960,540,"#030308");
  label("Innovation",508,110,83,paper);
  bars(174,-48,1.22);mark(480,270,60,violet);label("Challenge",565,295,62,violet);
  grad(0,390,960,150,[[0,"#102038"],[.5,"#071020"],[.54,"#2f4d6b"],[1,"#475e82"]]);
  for(let x=70;x<960;x+=117){
    line(x,388,x,540,"#121523",3);line(x+2,391,x+2,540,"#526477",.8);
    line(x+4,439,x+112,438,"#647892",1.2);
  }
  line(0,387,960,387,"#314054",1);line(0,495,960,493,"#11162a",4);
}
function acrylic(){
  surface("acrylic",1.16,-22,39);
  ctx.save();ctx.translate(480,270);ctx.transform(.920,-.391,.79,.53,0,0);
  mark(0,0,66,paper);
  ctx.globalAlpha=.74;
  line(117,91,219,91,paper,.8);
  label("S.LSI  /  AX",117,106,8,paper,"left",true);
  ctx.restore();
}
function dashboard(){
  box(0,0,960,540,paper);box(266,39,720,530,"#c3bec6");box(270,42,714,526,ink);
  label("AX Challenge",320,155,93,paper);
  mark(480,270,60,violet);
  for(const [i,s] of ["AI","Change","Innovation"].entries()){
    const x=326+i*148;ctx.strokeStyle=tone(violet);ctx.lineWidth=1;ctx.strokeRect(x,363,132,41);label(s,x+66,390,17,paper,"center");
  }
  line(326,421,907,421,"#35313b",.7);
  label("Mission",326,462,25,paper);label("01",322,551,89,paper);
  line(668,467,895,467,"#36313d",1);line(668,488,801,488,violet,1);
  label("AX  /  CHALLENGE",668,510,8,steel,"left",true);
}
const construction=()=>technical(false),grid=()=>technical(true);
const closeFacade=()=>facade(false),showroom=()=>facade(true);
// Frame boundaries measured in the reference, including the varied holds in the reprise.
const cuts=[0,4,8,12,16,20,24,28,32,36,40,44,48,52,56,60,64,68,72,76,82,88,94,100,106,112,118,124,132,138,144,150,156,162,168,176,184,194,204,214,224,238,252,266,282,300,318,342,370,400,434];
const order=[
  glassCard,sculpture,books,hoodie,construction,glassCard,emblem,grid,
  printSet,closeFacade,ribbon,wall,acrylic,showroom,speaker,dashboard,
  sculpture,books,construction,hoodie,emblem,sculpture,grid,printSet,glassCard,speaker
];
function cutAt(frame) { return cuts.findLastIndex(start=>start<=frame); }
function drawReel(t) {
  const frame=Math.min(frameCount-1,Math.max(0,Math.round(t*fps)));
  const cut=cutAt(frame);
  reverse=cut%2===1;
  ctx.setTransform(canvas.width/960,0,0,canvas.height/540,0,0);
  order[Math.floor(cut/2)]();
}
