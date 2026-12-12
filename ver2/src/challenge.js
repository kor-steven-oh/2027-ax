"use strict";
const carbon="#0d1010", acid="#c5ff38", bone="#f0f1e9";
const tech={face:grotesk,sp:-.048};
function lattice(t,strength=1) {
  // A travelling pulse in the wire grid; keep the clear space in front of the type.
  for(let j=0;j<34;j++) {
    const k=j/33;
    const side=j%2?1:-1;
    const depth=Math.floor(j/2)/16;
    ctx.beginPath();
    for(let x=-20;x<=W+25;x+=15) {
      const theta=x/347+2.34*depth+1.76*t;
      const y=Y+side*(385+213*depth)+Math.sin(theta)*122+side*58*Math.cos(theta*.78+t);
      ctx.lineTo(x,y);
    }
    ctx.strokeStyle="rgba(178,246,47,"+strength*(.08+.39*(.5+.5*Math.sin(k*15+t*4)))+")";
    ctx.lineWidth=1.7;ctx.stroke();
  }
}
function dimensions(w,t,alphaLevel) {
  const left=X-w/2,top=Y-w*32/264;
  alpha(alphaLevel,()=>{
    for (const x of [left,W-left]) {
      line(x,0,x,H,"#67736e",1.3);
      for(const y of [top,H-top]) {
        cross(x,y,acid,16,2);
        stroke(x-6,y-6,12,12,acid);
      }
    }
    for(const y of [top,H-top]) line(0,y,W,y,"#85918c",1.3);
    label("W  "+Math.round(w),X,top-31,22,acid,"center");
    label("H  "+Math.round(w*64/264),W-left+35,Y+8,22,acid);
    const active=left+((t*1.35)%1)*w;
    for(let i=0;i<=60;i++) {
      const x=left+i*w/60;
      line(x,H-top+18,x,H-top+(i%5===0?43:31),x<active?acid:"#62665e",2);
    }
  });
}
function registration(c,top,bottom) {
  label(top,84,86,23,c);
  label("2027",W-84,86,23,c,"right");
  label(bottom,84,H-66,23,c);
  for(let i=0;i<3;i++)cross(W-97-47*i,H-76,c,11,2.5);
}
function boot(t) {
  if(t<.78) {
    bg(carbon);
    const w=1080, p=go(t,.025,.52);
    const x=X-w*51.5/264, y=Y+w*24.5/264;
    const r=mix(90,w*7.5/264,p);
    const reveal=move(t,.14,.7);
    const cx=mix(X,x,p),cy=mix(Y,y,p);
    alpha(.48*(1-p),()=>lattice(t*1.4));
    alpha(go(t,0,.4),()=>registration(bone,"S.LSI   /   AX","01    SIGNAL"));
    dimensions(w*p,t,go(t,.04,.34));
    if(t>.18) {
      mask(x-w*reveal,Y-w/6,w*2*reveal,w/3,()=>{
        brand(X,Y,w,"#a4ad9c",acid,2);
        mask(0,0,W*go(t,.44,.89),H,()=>brand(X,Y,w,bone,acid));
      });
    }
    rect(cx-r,cy-r,r*2,r*2,acid);
  } else {
    const u=(t-.78)/1.26, q=smooth(u,.27,1);
    const ry=-.26+.245*q, rx=.27-.255*q;
    const size=.307+.03*Math.sin(Math.PI*u)-.143*q;
    metal(false,size,ry,rx,.039-.04*q,-.52+1.9*u,0,5.6*u-2.6);
    alpha(1-smooth(u,.72,.98),()=>registration(bone,"S.LSI   /   AX","01    SIGNAL"));
    alpha(smooth(u,.75,.96),()=>dimensions(742,t,.9));
  }
}
const plateTimes=[2.04,2.465,2.79,2.90,3.055,3.19,3.335,3.445,3.615,3.745,3.885,
  4.045,4.205,4.305,4.41,4.50,4.605,4.735,4.84,4.975,5.115,5.26,5.42,5.595];
const plateOrder=["draft","pad","keys","poster","sign","rays","cap","rings","matrix","screen","draft",
  "eclipse","poster","matrix","sign","cap","keys","screen","rings","poster","eclipse","rays","draft"];
function mock(id,zoom,px,py) {
  const im=photos.mockups,w=im.naturalWidth/2,h=Math.floor(im.naturalHeight/2);
  ctx.drawImage(im,(id%2)*w+2,Math.floor(id/2)*h+2,w-4,h-4,
    X-px*zoom,Y-py*zoom,W*zoom,H*zoom);
}
function plate(t) {
  const i=plateTimes.findLastIndex(x=>x<=t), key=plateOrder[i];
  const u=ramp(t,plateTimes[i],plateTimes[i+1]);
  const k=1+.056*(1-out(u))+.022*u;
  const width=736;
  bg(carbon);
  if(key==="sign"||key==="cap"||key==="screen") {
    const set={sign:[1,1.29,938,533],cap:[3,1.28,965,485],screen:[2,1.43,967,461]};
    const [id,z,x,y]=set[key];
    mock(id,z*k,x,y);
    if(id===3) {
      alpha(.91,()=>brand(X,Y,width*k*.79,bone,acid));
    } else if(id===2) {
      for(let j=0;j<19;j++)rect(617+j*36,772,29,6,j<5+u*14?acid:"#565853");
      label("AX CHALLENGE",X,321,28,bone,"center");
      brand(X,Y,width*k,bone,acid);
    } else brand(X,Y,width*k,bone,acid);
  } else if(key==="keys") {
    mock(0,1.17*k,817,565);
    bg(gradient(860,0,1450,0,"#e5e5e3","#e5e5e3dc","#e5e5e300"));
    brand(X,Y,width,carbon);
    registration(carbon,"AI   /   01","INPUT");
  } else if(key==="poster") {
    const ink=i>10?acid:carbon;
    bg(i>10?carbon:acid);
    fit("AX Challenge",104,57,1712,ink,{...tech,height:286});
    fit("Mission 01",104,724,1712,ink,{...tech,sp:-.022,height:278});
    brand(X,Y,width,ink);
    cross(110,Y,ink,19,4);cross(W-110,Y,ink,19,4);
  } else if(key==="draft") {
    registration(bone,"S.LSI   /   AX","02    ASSEMBLY");
    dimensions(width,t,1);
    brand(X,Y,width,bone,acid,i>0?2.7:0);
    for(const part of slsi)for(const [x,y] of part) {
      const xx=X+(x-132)*width/264,yy=Y+(y-32)*width/264;
      rect(xx-5,yy-5,10,10,carbon);stroke(xx-5,yy-5,10,10,acid,1.8);
    }
  } else if(key==="pad") {
    bg(gradient(15,0,W,H,"#a5aa9a","#e8ede5","#82897e"));
    at(X,Y,k,-.08+.08*out(u),()=>{
      ctx.shadowColor="#0a0c08a8";ctx.shadowBlur=60;ctx.shadowOffsetY=49;
      rect(-590,-337,1180,674,carbon);
      ctx.shadowColor="transparent";
      rect(-590,-337,1180,674,gradient(-610,-290,580,221,"#343637","#0a0c09","#222422"));
      label("S.LSI   /   MISSION 01",-534,-241,25,bone);
      label("2027",534,-241,25,bone,"right");
      brand(0,0,width,bone,acid);
      line(-534,190,534,190,"#595b59");
      for(let n=0;n<31;n++)rect(-534+n*16,224,n%4?6:11,48,acid);
      type("AX Challenge",534,272,41,bone,{...tech,align:"right"});
    });
  } else if(key==="matrix") {
    for(let y=-8;y<=8;y++)for(let x=-14;x<=14;x++){
      if(Math.abs(x)<6&&Math.abs(y)<2)continue;
      const w=4+29*(.5+.5*Math.cos(Math.hypot(x,y)*.94-t*11));
      rect(X+x*76-w/2,Y+y*76-w/2,w,w,acid);
    }
    brand(X,Y,width,bone,acid);
  } else if(key==="eclipse") {
    const ground=i>17?carbon:bone, contrast=i>17?bone:carbon;
    bg(ground);
    for(let n=32;n>=0;n--)dot(X-60+n*12,Y+132*Math.sin(t*6+n*.07),241+4*n,contrast,3.5);
    rect(440,390,1040,300,ground);
    brand(X,Y,width,contrast);
    registration(contrast,"S.LSI   /   AX","03    ORBIT");
  } else if(key==="rings") {
    at(X,Y,1,-.36-t,()=>{
      for(let n=0;n<31;n++) {
        ctx.beginPath();ctx.ellipse(0,0,960-13*n,695-n*9,n*.018,0,TAU);
        ctx.lineWidth=n===30?8:3;ctx.strokeStyle=n===30?acid:"#939984";ctx.stroke();
      }
    });
    brand(X,Y,width,bone,acid);
  } else {
    at(X,Y,1,t*.86,()=>{
      for(let n=0;n<96;n++) {
        ctx.rotate(TAU/96);rect(448,0,790,n%4?8:19,acid);
      }
    });
    brand(X,Y,width,bone,acid);
  }
}
function verbs(t) {
  const beats=[5.595,6.0,6.46,6.735];
  const i=beats.findLastIndex(x=>x<=t),u=ramp(t,beats[i],beats[i+1]);
  bg(carbon);
  const w=[933,1190,1480][i],v=["Ask","Test","Learn"][i];
  for (let j=6;j>=0;j--) {
    const y=343+j*(31-12*u)-124*(1-out(u));
    const width=w*(1+j*.063);
    fit(v,X-width/2,y,width,j?"#667a44":acid,{...tech,height:357,outline:j?2.4:0});
  }
  registration(bone,"AX CHALLENGE   /   AI","0"+(i+1)+"    "+v.toUpperCase());
  brand(X,140,207,bone,acid);
}
function mission(t) {
  const u=ramp(t,6.735,8.21),p=out(u),angle=mix(.16,-.024,p)-u*.02;
  bg(gradient(0,0,1790,930,"#0b0f0e","#292f2c","#0d110f"));
  for(let i=-H;i<W;i+=14)line(i,0,i+H,H,"#ffffff0d",2);
  const scale=.82+.16*p+.043*u;
  at(X,Y,scale,angle,()=>{
    at(9,6,1,-.34+.5*p,()=>{
      ctx.shadowColor="#000c";ctx.shadowOffsetY=39;ctx.shadowBlur=67;
      rect(-655,-369,1310,738,"#080906");
      ctx.shadowColor="transparent";
      rect(-655,-369,1310,738,gradient(-520,-165,540,86,"#91b82d",acid));
    });
    ctx.shadowColor="#030704aa";ctx.shadowOffsetY=18;ctx.shadowBlur=32;
    const pass=new Path2D();
    pass.moveTo(-660,-370);pass.lineTo(660,-370);pass.lineTo(660,-29);
    pass.arc(660,0,29,-Math.PI/2,Math.PI/2,true);pass.lineTo(660,370);pass.lineTo(-660,370);
    pass.lineTo(-660,29);pass.arc(-660,0,29,Math.PI/2,-Math.PI/2,true);pass.closePath();
    ctx.fillStyle=bone;ctx.fill(pass);ctx.shadowColor="transparent";ctx.clip(pass);
    rect(-660,-370,1320,740,gradient(-670,300,560,-340,"#d1d3c9",bone,"#f9faf3"));
    rect(-660,-370,1320,147,acid);
    brand(-466,-293,247,carbon);
    type("AX Challenge",-232,-271,64,carbon,tech);
    label("2027",590,-277,37,carbon,"right");
    for(let j=0;j<33;j++)line(386,-223+18*j,386,-213+18*j,"#8c9086",2);
    label("MISSION  01",-582,-119,34,carbon);
    fit("Find one task",-582,-45,817,carbon,{...tech,height:117});
    fit("AI can simplify.",-582,105,891,carbon,{...tech,height:145});
    line(-582,298,307,298,carbon,2);
    for(let i=0;i<67;i++)rect(454,-141+i*5,133,(i*3%7)*.56+.72,carbon);
    label("AX–01",522,288,30,carbon,"center");
    const l=mix(-1390,1300,u);
    rect(-660,-370,1320,740,gradient(l,-320,l+229,-195,"#ffffff00","#ffffff27","#ffffff00"));
  });
  finish(.047);
}
function announce(t) {
  const u=t-8.21;
  bg(carbon);
  const close=move(u,.05,.572), title=move(u,.515,1.136);
  alpha(.78-.38*close,()=>lattice(3+Math.min(u,1.91)*.48,1.85));
  const w=1560;
  const edge=mix(X-401,X-w/2,close), top=mix(441,409,close);
  const gx=180+w*title;
  alpha((1-smooth(u,1.01,1.49))*.75,()=>{
    for(const v of [edge,W-edge])line(v,0,v,H,"#717a69");
    for(const v of [top,H-top])line(0,v,W,v,"#717a69");
    for(const v of [edge,W-edge])for(const yy of [top,H-top])cross(v,yy,acid,13,2.5);
  });
  const x=mix(X+401,180,close);
  if(close<1)mask(0,0,x,H,()=>brand(X,Y,802,bone,acid));
  if(u>.51) {
    const opts={...tech,height:246};
    mask(180,393,w*title+2,295,()=>fit("AX Challenge",180,410,w,bone,opts));
    mask(gx,393,375*(1-title)**.25,295,()=>fit("AX Challenge",180,410,w,acid,{...opts,outline:3}));
  }
  const head=mix(x,gx,smooth(u,.48,.575));
  if(u<1.36) {
    const h=mix(222,270,close)*(1-move(u,1.07,1.36));
    rect(head-3,Y-h/2,6,h,acid);
  }
  const settle=go(u,.72,1.41);
  alpha(settle,()=>{
    brand(X-88,262-32*(1-settle),229,bone,acid);
    line(X+56,235,X+56,291,"#818578",2);
    label("2027",X+87,277,46,acid);
  });
  const q=go(u,1.06,1.59);
  mask(0,745,W,92,()=>type("Coming soon",X,808+103*(1-q),65,acid,{...tech,align:"center",sp:-.035}));
}
function challenge(t) {
  if(t<2.04)boot(t);
  else if(t<5.595)plate(t);
  else if(t<6.735)verbs(t);
  else if(t<8.21){mission(t);return}
  else announce(t);
  finish(.024);
}
