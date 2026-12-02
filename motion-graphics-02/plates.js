"use strict";

function frameBox(x, y, w, h, color) {
  stroke(x, y, w, h, color);
  for (const px of [x, x+w])
    for (const py of [y, y+h]) {
      rect(px-2.5, py-2.5, 5, 5, ivory); stroke(px-2.5, py-2.5, 5, 5, color);
    }
}
function toolbar(x, y, w) {
  rect(x, y, w, 23, carbon);
  target(x+16,y+11,ivory,3);
  for (let i = 0; i < 3; i++) stroke(x+34+i*16,y+7,8,8,ivory,.7);
  text("S.LSI — AX CHALLENGE", x+w-11, y+15, 7, ivory,{align:"right"});
}
function editorPlate() {
  toolbar(68,57,824);
  for(let j=0;j<6;j++) for(let i=0;i<57;i++) rect(72+i*14.5,102+j*14,1,1,"#c1c1b9");
  frameBox(346,212,268,68,carbon);
  rect(442,292,76,18,carbon); text("528 × 128",480,305,8,ivory,{align:"center"});
  stroke(68,299,202,168,"#afafa7"); stroke(693,299,199,168,"#afafa7");
  lines(["LAYERS","","↳ LOGO_OFFICIAL","   S / Body","   L / Body","   S / Body","   I / Body"],79,316,carbon,8,17);
  rect(68,445,202,22,carbon);text("  ↳ Signal Point",80,460,8,ivory);
  lines(["DESIGN","","W  528     H  128","X  696     Y  428","","FILL      #101010","CONTRAST  16.83:1","CLEAR SPACE   24"],706,317,carbon,8,18);
}
function keypadPlate() {
  photo(0);
  const wash=ctx.createLinearGradient(315,0,720,0);
  wash.addColorStop(0,ivory);wash.addColorStop(.55,"rgba(242,241,235,.96)");wash.addColorStop(1,"rgba(242,241,235,0)");
  rect(0,0,960,540,wash);
  lines(["AX Challenge    /    AI","Mission 01","", "MODULE  u = 24"],68,102,carbon,10,19);
  line(68,133,303,133,carbon,.6);target(77,384,carbon);
}
function dictionaryPlate() {
  text("AI",65,132,64,carbon,{mono:false,bold:true}); text("01",294,84,11,carbon);
  text("/ˌeɪˈaɪ/    abbreviation",68,168,12,carbon);
  line(68,184,306,184,carbon);
  lines(["Artificial intelligence.","","Mission 01","Find one task AI can simplify."],68,210,carbon,9,16);
  lines(["AX Challenge","","PICK A TASK","TEST AN IDEA","COMPARE THE RESULTS"],661,302,carbon,10,19);
  line(660,398,890,398,carbon,.6); text("S.LSI  /  Mission 01",661,419,9,carbon);
}
function vectorPlate() {
  lines(["VECTOR EDIT MODE","5 LAYERS · ANCHOR POINTS"],68,94,carbon,10,18);
  lines(["LAYER              STROKE","S / Body             24","L / Body             24","S / Body             24","I / Body             24","Signal Point       u = 24"],672,265,carbon,9,17);
  line(68,397,892,397,carbon,.65);
  text("ONE MODULE BUILDS THE WHOLE MARK.",480,426,10,carbon,{align:"center"});
}
function vectorNodes() {
  const bevel=[[12,0],[64,0],[64,14],[19,14],[16,17],[16,22],[19,25],[51,25],[64,38],[64,52],[52,64],[0,64],[0,50],[45,50],[48,47],[48,42],[45,39],[13,39],[0,26],[0,12]];
  const corners=[[73,49],[88,49],[88,64],[73,64],[100,0],[116,0],[116,49],[160,49],[160,64],[100,64],[248,0],[264,0],[264,64],[248,64]];
  for(const [x,y] of [...bevel,...bevel.map(([x,y])=>[x+169,y]),...corners]) {
    const px=cx-markWidth/2+x-1.3,py=cy-markHeight/2+y-1.3;
    rect(px,py,2.6,2.6,ivory);stroke(px,py,2.6,2.6,carbon,.6);
  }
}
function safePlate() {
  const g=ctx.createLinearGradient(0,0,230,540);
  for(const [p,c] of [[0,"#101010"],[.35,"#141414"],[.53,"#353535"],[.66,"#171717"],[1,"#101010"]])g.addColorStop(p,c);
  rect(0,0,960,540,g);
  lines(["COMPOSITION   AX_CHALLENGE_16x9","1920 × 1080  ·  25 FPS  ·  00:00:10:20"],83,61,ivory,9,15);
  [0,19,39].forEach((inset,i)=>stroke(82+inset,94+inset,796-inset*2,348-inset*2,["#b1b1ac","#70706d","#4d4d49"][i],.65));
  text("ACTION SAFE",109,126,7,"#aaa");text("TITLE SAFE",132,150,7,"#aaa");
  target(480,365,ivory,5);line(83,461,878,461,"#888",.7);text("[50%]    FULL     □ SAFE     ▦ GRID",83,480,8,ivory);
}
function construction(n, dark, end = false) {
  const fg=dark?ivory:carbon, g=dark?"#6b6b66":"#8d8e89";
  const ending = end && n >= 205;
  const expand = ending ? endingExpansion(n) : 0;
  const width = mix(markWidth, endingTitleWidth, expand), height = mix(markHeight, endingTitleHeight, expand);
  const x = cx - width / 2, y = cy - height / 2;
  if (ending) {
    // The expanding drafting area reveals each annotation as its guide reaches it.
    const reach = smooth(progress(n, 205, 227));
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, 620 * reach, 480 * reach, 0, 0, 2 * Math.PI);
    ctx.clip();
  }
  for(const xx of [x,cx+width/2])line(xx,0,xx,540,g,.7);
  for(const yy of [y,y+height])line(0,yy,960,yy,g,.7);
  if(dark){
    for(const xx of [x-17,cx+width/2+17])line(xx,0,xx,540,"#585851",.65);
    for(const yy of [y-15,y+height+15])line(0,yy,960,yy,"#585851",.65);
    text("CLEAR SPACE   u = 24",x+7,y+height+24,8,fg);
    if(end || n>=177) text("MODULE   24 × 24",x+7,y+height+38,8,fg);
    if(n>=177) {
      for(const yy of [62,456]) line(0,yy,960,yy,g,.6);
      line(x,357,x+width,357,g);text(String(Math.round(width*2)),cx,371,8,fg,{align:"center"});
      text("H = "+Math.round(height*2),x+width+27,cy+4,7,fg);
      text("CAPTION SAFE",817,53,7,fg);
    }
  } else lines(["S.LSI","AX CHALLENGE"],78,310,fg,8,13);
  lines(["S.LSI /","CONSTRUCTION",end?"03 / 06":dark?"02 / 06":"01 / 06"],72,100,fg,8,13);
  target(857,142,fg,5);lines(["ASK","TEST","LEARN"],75,418,fg,8,12);
  lines(["Mission","BRIEF / 06"],706,419,fg,8,12);
  if (ending) {
    line(cx-52,164,cx-52,y-5,signal,.6);
    line(cx-52,164,642,164,signal,.6);
    text("SCREEN    SIGNAL_POINT  + + +",659,171,9,signal);
    ctx.restore();

    const measure = smooth(progress(n, 211, 224));
    ctx.save();
    ctx.globalAlpha = smooth(progress(n, 211, 216)) * (1 - smooth(progress(n, 224, 229)));
    for (const edge of [x, x + width]) {
      const tip = mix(edge, cx, measure);
      line(edge, 357, tip, 357, signal, 1);
      line(tip, 353, tip, 361, signal, 1.5);
    }
    ctx.restore();

    const caption = smooth(progress(n, 243, 249));
    ctx.save();
    ctx.globalAlpha = caption;
    text("Coming soon", cx, mix(347, 340, caption), 18, signal, {align:"center"});
    ctx.restore();
  }
}
function systemStrip(dark) {
  const c=dark?ivory:carbon;
  lines(["01","AI","Mission"],260,314,c,8,12);
  target(343,330,c,4);
  lines(["AX Challenge","Mission 01","S.LSI"],531,314,c,8,12);
  for(let i=0;i<3;i++)stroke(665+10*i,322,5,5,c);
}
function shadows() {
  const g=ctx.createLinearGradient(0,400,790,-170);
  for(const [p,c] of [[0,"#f2f1eb"],[.18,"#f2f1eb"],[.20,"#babbb6"],[.25,"#babbb6"],[.27,"#f2f1eb"],[.6,"#f2f1eb"],[.62,"#b5b5b0"],[.68,"#b5b5b0"],[.70,"#efeee8"],[.75,"#efeee8"],[.77,"#b5b5b1"],[.83,"#b5b5b1"],[.85,"#eee"]])g.addColorStop(p,c);
  rect(0,0,960,540,g);systemStrip(false);
  stroke(443,378,74,18,carbon);text("POSTER_01",480,391,8,carbon,{align:"center"});
}
function servicesPlate(expanded) {
  gradient(350,120,440,"#272727",carbon);
  if(expanded) {
    lines(["Mission 01","FIND A REPEATED TASK","MARK THE SLOWEST STEP"],66,132,ivory,10,20);
    lines(["TEST AN AI ASSIST","","COMPARE THE RESULTS","","SHARE WHAT WORKED"],673,300,ivory,10,19);
    rect(674,399,9,9,signal);
  } else {
    ["AI","AX Challenge","Mission 01"].forEach((s,i)=>text(s,cx,108+i*16,9,ivory,{align:"center"}));
    text("25 FPS      1920  ×  1080",cx,372,9,ivory,{align:"center"});
    text("AX Challenge",cx,394,9,ivory,{align:"center"});
    target(cx,422,ivory,4);
  }
}
function storyboard() {
  text("STORYBOARD / AX_CHALLENGE",48,61,9,ivory);
  text("12 OF 25 PLATES",912,61,9,ivory,{align:"right"});
  const stills=[50,54,56,60,70,72,76,82,84,86,88,94];
  stills.forEach((frame,k)=>{
    const x=48+k%6*146,y=k<6?92:343,w=134,h=w*9/16;
    ctx.save();ctx.translate(x,y);ctx.scale(w/960,h/540);
    ctx.beginPath();ctx.rect(0,0,960,540);ctx.clip();
    drawPlate(frame);
    ctx.restore();
    stroke(x,y,w,h,"#8e8e85",.7);
    text("F "+String(frame).padStart(4,"0"),x,y+h+12,7,ivory);
  });
}
function limePoster() {
  const g=ctx.createLinearGradient(0,540,960,0);
  g.addColorStop(0,"#c7ff64");g.addColorStop(.6,"#ceff70");g.addColorStop(1,"#a7dc57");rect(0,0,960,540,g);
  text("AX Challenge",cx,129,132,carbon,{align:"center",mono:false,bold:true});
  text("Mission",cx,499,172,carbon,{align:"center",mono:false,bold:true});
  systemStrip(false);
  text("AI",cx,185,18,carbon,{align:"center",bold:true});
}
function tokens() {
  gradient(897,56,400,"#42433f",carbon);
  lines(["TIMING","","ENTER      .16, 1, .3, 1","STANDARD   .4, 0, .2, 1","EXIT       .4, 0, 1, 1","","MICRO      150–250 MS","REVEAL     400–600 MS"],72,90,ivory,10,17);
  lines(["COLOR","","CARBON     #101010","IVORY      #F2F1EB","GRAPHITE   #272727","SIGNAL     #C7FF64","","TYPE","SPACE GROTESK","IBM PLEX MONO"],686,249,ivory,9,16);
  [carbon,ivory,"#272727",signal].forEach((c,i)=>{rect(687+i*28,426,22,22,c);stroke(687+i*28,426,22,22,"#888",.5);});
}
function printPlate() {
  const g=ctx.createLinearGradient(0,0,960,0);
  for(const [p,c] of [[0,ivory],[.13,ivory],[.2,"#bebfb8"],[.28,ivory],[.75,ivory],[.81,"#b9bab4"],[.88,ivory],[1,ivory]])g.addColorStop(p,c);
  rect(0,0,960,540,g);lines(["AI              AX Challenge","Mission 01"],354,321,carbon,11,19);
  text("2027",607,381,25,carbon,{align:"right",mono:false,bold:true});
}
function photoSign() {
  photo(1,1.04);text("AX Challenge",57,436,9,ivory);text("Mission 01",57,452,9,ivory);
  lines(["CAMPAIGN_02","16:9 / 25 FPS"],799,436,ivory,9,15);
}
function posterDark() {
  gradient(480,245,360,"#373736",carbon);systemStrip(true);
  text("SCENE 01      TAKE 08      ROLL A",cx,428,9,ivory,{align:"center"});target(cx,450,ivory,4);
}
function laptop(n) {
  gradient(754,350,470,"#303030",carbon);
  text("COMP / AX_CHALLENGE",56,84,9,ivory);
  text("00:00:"+String(Math.floor(n/25)).padStart(2,"0")+":"+String(n%25).padStart(2,"0"),56,137,40,ivory,{mono:false,bold:true});
  const steel=ctx.createLinearGradient(0,0,960,480);
  for (const [p,c] of [[0,"#060606"],[.26,"#606060"],[.44,"#d3d3d3"],[.53,"#1b1b1b"],[.78,"#9b9b9b"],[1,"#252525"]])steel.addColorStop(p,c);
  ctx.beginPath();ctx.ellipse(510,680,367,225,-.1,0,Math.PI*2);ctx.lineWidth=44;ctx.strokeStyle=steel;ctx.stroke();
  rect(287,112,386,269,steel);rect(290,115,380,262,"#080808");
  gradientScreen(296,121,368,249);
  text("AX_CHALLENGE_16x9",309,140,7,ivory);text("25 FPS",645,140,7,ivory,{align:"right"});
  for(let i=0;i<3;i++){rect(309,307+i*16,343,10,"#303030");text(["LOGO_RECT","SIGNAL_POINT","PLATES"][i],312,314+i*16,5,ivory);}
  line(509,303,509,355,signal,.8);rect(262,379,436,4,steel);rect(277,383,402,2,"#595959");
}
function gradientScreen(x,y,w,h) {
  const g=ctx.createLinearGradient(x,y,x+w,y+h);
  g.addColorStop(0,"#101010");g.addColorStop(.48,"#272727");g.addColorStop(1,"#171717");rect(x,y,w,h,g);
}
function graph() {
  lines(["GRAPH EDITOR","VALUE GRAPH / SIGNAL_POINT","","ENTER      .16, 1, .3, 1","STANDARD   .4, 0, .2, 1","EXIT       .4, 0, 1, 1","LINEAR     0, 0, 1, 1"],52,68,ivory,9,15);
  line(0,201,960,201,"#646460");line(0,288,960,288,"#646460");
  const x=248,y=310,w=490,h=155;
  for(let i=0;i<=7;i++)line(x+i*w/7,y,x+i*w/7,y+h,"#41413d",.55);
  for(let i=0;i<=4;i++)line(x,y+i*h/4,x+w,y+i*h/4,"#41413d",.55);
  ctx.beginPath();ctx.moveTo(x,y+h);ctx.bezierCurveTo(x+90,y+h,x+w-100,y,x+w,y);
  ctx.strokeStyle=ivory;ctx.lineWidth=2.8;ctx.stroke();rect(x+w-6,y-6,13,13,signal);
  text("VALUE",x,y-9,7,ivory);text("TIME",x+w+11,y+h,7,ivory);
}
function orbitPlate() {
  const r=163;
  ctx.beginPath();ctx.arc(cx,cy,r,-Math.PI/2,Math.PI);ctx.strokeStyle=ivory;ctx.lineWidth=3;ctx.stroke();
  rect(cx-r-9,cy-9,18,18,signal);
  lines(["ORBIT_SYSTEM","STATE: RESOLVED","RADIUS: 163"],64,68,ivory,8,14);
  text("AI  /  AX Challenge  /  Mission",cx,458,25,ivory,{align:"center",mono:false,bold:true});
}
function neverStatic() {
  text("AI  /  S.LSI",350,168,9,ivory);
  text("AX Challenge",cx,350,49,ivory,{align:"center",mono:false,bold:true});
  text("S.LSI   /   2027",cx,373,8,ivory,{align:"center"});
  text("Mission",cx,470,104,"#777771",{align:"center",mono:false,bold:true,outline:true});
}
function specs() {
  gradient(565,95,290,"#282828",carbon);
  lines(["MICRO_SYSTEM","DRAWN IN CANVAS 2D","FRAME-LOCKED AT 25 FPS","MODULE: u = 24","CONTRAST: 16.83:1","","PRIMARY_FACE: SPACE GROTESK","DATA_FACE: IBM PLEX MONO","WEIGHT: BOLD","TRACKING: -2%"],86,78,ivory,9,15);
  lines(["ASSET_ID 2027_S.LSI","/AX/CHALLENGE/","","MISSION BRIEF","TEST ONE AI WORKFLOW","","FORMAT:    16:9","SIZE:      1920 × 1080","FRAME RATE:   25 FPS","ACCENT:    SIGNAL"],678,259,ivory,8,16);
}
function renderQueue(n) {
  [[0,0],[1,0],[2,0],[2,1],[2,2],[3,2],[4,2]].forEach(([x,y])=>rect(220+x*22,69+y*22,13,13,ivory));
  text("RENDER QUEUE",182,354,8,ivory);text("AX_CHALLENGE_16x9.mp4",182,378,18,ivory,{mono:false,bold:true});
  stroke(182,395,597,29,"#989891");
  lines(["FORMAT     H.264     /     1920 × 1080","DURATION   00:00:10:20     /     AAC 48 kHz"],182,467,ivory,7,13);
  const filled=Math.floor(27*n/(duration*fps));
  for(let i=0;i<filled;i++)rect(187+i*21,400,16,18,i===filled-1?signal:ivory);
  text("RENDERING   "+String(n).padStart(4,"0")+" / 0270",182,445,8,ivory);
  text(Math.round(n/(duration*fps)*100)+"%",779,445,9,signal,{align:"right"});
}
function studioMonitor() {
  photo(2,1.24,54);
  // Editor chrome is typeset on the screen plane; the photo supplies the hardware.
  rect(198,134,113,180,"#1e1e1e");lines(["LAYERS","","LOGO_OFFICIAL","SIGNAL_POINT","SAFE_ZONE","GRID_1920","PLATES","AUDIO.WAV"],205,146,ivory,6,15);
  rect(199,158,109,15,signal);text("↳ LOGO_OFFICIAL",204,168,6,carbon);
  stroke(339,209,282,74,"#aaa",.6);
  for(let i=0;i<3;i++)rect(344,318+i*9,268,5,"#4d4d49");
  line(491,312,491,348,signal,.7);
  rect(631,151,68,142,"#191919");
  lines(["DESIGN","","X    696","Y    428","W    528","H    128","","FILL"],637,166,ivory,6,13);
  [carbon,ivory,signal].forEach((c,i)=>rect(637+i*15,272,10,8,c));
  rect(410,283,140,12,"#1c1c1c");
  text("528 × 128",cx,291,7,signal,{align:"center"});
  const shade=ctx.createLinearGradient(0,0,0,103);
  shade.addColorStop(0,"rgba(0,0,0,.8)");shade.addColorStop(1,"rgba(0,0,0,0)");
  rect(0,0,960,104,shade);
  text("AI Lab",cx,53,24,ivory,{align:"center",mono:false,bold:true});
  text("ORIGIN SIGNAL   /   STUDIO 02",cx,72,8,ivory,{align:"center"});
}
function missionCard(n) {
  const light=ctx.createLinearGradient(0,0,700,540);
  light.addColorStop(0,"#878983");light.addColorStop(.48,"#dadbd4");light.addColorStop(1,"#a7a9a2");
  rect(0,0,960,540,light);

  // The backing sheet settles while the printed mark holds its registration.
  const settle=smooth(progress(n,n<100?98:195,n<100?99:203));
  ctx.save();
  ctx.translate(cx+9,cy+26);ctx.rotate((5-settle*2)*Math.PI/180);
  ctx.shadowColor="rgba(22,25,18,.33)";ctx.shadowBlur=24;ctx.shadowOffsetY=12;
  rect(-268,-156,536,312,carbon);
  ctx.restore();

  ctx.save();
  ctx.shadowColor="rgba(22,25,18,.34)";ctx.shadowBlur=10;ctx.shadowOffsetY=5;
  rect(212,102,536,312,ivory);
  ctx.restore();
  rect(212,102,9,312,signal);
  text("AX Challenge",242,146,24,carbon,{mono:false,bold:true});
  text("AI",718,145,23,carbon,{align:"right",bold:true});
  line(242,162,718,162,"#b3b4aa");
  line(242,328,718,328,"#b3b4aa");
  text("Mission 01",242,364,23,carbon,{mono:false,bold:true});
  text("Find one task AI can simplify.",242,391,15,carbon,{mono:false});
  target(705,370,carbon,9);
}
