"use strict";
const red="#ff4024",paper="#f3f1e9",black="#11110f";
const serif={face:'"Times New Roman"',weight:'italic 400',sp:-.058};
const bold={face:sans,weight:700,sp:-.058};
const speech={face:sans,weight:500,sp:-.036};
function caption(no,name,ink=black,accent=red) {
  dot(88,82,12,accent);
  label("SEBIN OH",123,91,24,ink);
  label(name,1828,91,24,ink,"right");
  label("("+two(no)+" / 08)",91,1010,23,ink);
  for(let i=0;i<8;i++)rect(1598+i*30,994,i===no-1?26:16,9,i===no-1?accent:ink+"61");
}
function lift(str,x,y,width,h,c,u,opts=bold) {
  if(u<=0)return;
  mask(x-8,y-6,width+16,h+13,()=>fit(str,x,y+(h+14)*(1-u),width,c,{...opts,height:h}));
}
function ringPrint(x,y,rx,ry,c,weight) {
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.strokeStyle=c;ctx.lineWidth=weight;ctx.stroke();
}
function zero(x,y,q,ink) {
  // Each moving ellipse lands one stroke-width apart to form a solid counter.
  for(let i=0;i<22;i++) {
    const u=i/21,a=i*.16+q*1.81;
    const free=1-smooth(q,.06+u*.24,.97);
    const rx=118+u*136,ry=190+u*128;
    at(x+free*145*Math.sin(a),y+free*72*Math.cos(2*a),1,free*(a-2.65),()=>{
      ringPrint(0,0,rx+free*62,ry+free*85,ink,4.5+4*(1-free));
    });
  }
}
const six=new Path2D("M508 170H356C347 139 322 119 277 119C195 119 157 192 155 282C181 249 227 222 306 222C443 222 527 311 527 429C527 559 414 650 267 650C90 650 0 531 0 339C0 112 93 0 273 0C413 0 492 73 508 170ZM267 339A98 98 0 1 0 267 535A98 98 0 1 0 267 339Z");
function counter(t) {
  bg(paper);caption(1,"SHOWREEL   /   2026");
  const q=move(t,.41,1.09);
  const x=mix(X,670,q), y=mix(Y,502,q);
  zero(x,y,ramp(t,0,1.17),black);
  const steps=[.89,1.207,1.46,1.72,1.975,2.22];
  const n=steps.findLastIndex(h=>t>=h);
  if(n>=0) {
    const u=smooth(t,steps[n],steps[n]+.172);
    function digit(k,dy) {
      if(k===6) {
        at(978,177+dy,1,0,()=>{
          ctx.fillStyle=black;ctx.fill(six,"evenodd");
        });
      } else {
        const w=k===1?311:510;
        fit(String(k),1244-w/2,182+dy,w,black,{height:640,face:"Poppins"});
      }
    }
    mask(960,166,567,672,()=>{
      if(n>0&&u<1)digit(n,-689*u);
      digit(n+1,689*(1-u));
    });
  }
  const appear=go(t,1.68,2.37);
  lift("YEARS IN HR",772,895,376,40,black,appear,{...speech,sp:.065});
  const cx=1245,cy=614;
  const jump=move(t,.39,1.02);
  const angle=(t-.97)*Math.PI*1.62;
  const orbit=move(t,1.55,2.47);
  const bx=mix(X,mix(1587,cx,orbit)+92*Math.sin(angle)*(1-orbit),jump);
  const by=mix(Y,mix(181,cy,orbit)-128*Math.sin(jump*Math.PI),jump);
  const r=mix(46,27,jump)+69*move(t,2.42,2.99);
  if(t>2.38 && t<3.6) {
    alpha(Math.sin(ramp(t,2.38,3.6)*Math.PI)*.69,()=>{
      for(let j=1;j<4;j++)dot(cx,cy,114+j*105*go(t,2.38+j*.063,3.67),red,2);
    });
  }
  const push=move(t,3.41,3.95);
  dot(mix(bx,X,push),mix(by,Y,push),r+1007*push,red);
}
function introduce(t) {
  bg(red);caption(2,"STEVEN",black,paper);
  const hello=go(t,3.97,4.58);
  const rise=go(t,4.88,5.41);
  const hiW=mix(980,536,rise);
  const hy=mix(354,183,rise);
  lift("Hi, I’m",mix(451,121,rise),hy,hiW,hiW*.362,black,hello,serif);
  const y=431;
  const period=go(t,5.11,5.68);
  const letters="SEBIN OH";
  setType(256,sans,700,-.05);
  const m=ctx.measureText(letters);
  const k=1536/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
  for(let i=0;i<letters.length;i++) {
    if(letters[i]===" ")continue;
    const q=go(t,4.89+i*.037,5.33+i*.037);
    const left=ctx.measureText(letters.slice(0,i)).width;
    mask(100,y-12,1590,296,()=>{
      at(126+k*(left+m.actualBoundingBoxLeft),y+301*(1-q),k,0,()=>{
        type(letters[i],0,m.actualBoundingBoxAscent,256,black);
      });
    });
  }
  dot(1750,y+207-348*Math.sin(period*Math.PI),58*period,paper);
  const a=go(t,5.22,5.85);
  line(128,777,128+1680*a,777,black,2.5);
  alpha(go(t,5.32,5.87),()=>{
    type("Brand Strategist & Content Creator",123,868,58,black,speech);
    type("Culture & Learning",1809,868,58,black,{...speech,align:"right"});
  });
  if(t>=6.04) dot(1750,y+207,58+1808*move(t,6.04,6.46),black);
}
function build(t) {
  bg(black);alpha(1-smooth(t,9.43,9.74),()=>caption(3,"BRAND STRATEGY",paper));
  const shift=move(t,9.37,10.41);
  const a=go(t,6.44,6.98);
  const r=go(t,8.957,9.15);
  at(0,-333*shift,1,0,()=>{
    lift("I build",143,162,384,122,paper,a,serif);
    const lead=go(t,6.91,7.51);
    const amp=go(t,7.37,7.88);
    const bottom=go(t,7.68,8.25);
    for(let i=0;i<3;i++){
      const y=333+i*269, guide=go(t,8.1+i*.085,8.72+i*.085);
      if(guide>0){
        line(132,y-14,132+1656*guide,y-14,"#7b4136",1.6);
        cross(132,y-14,red,9);
      }
    }
    lift("BRANDS",143,335,1230,222,paper,lead,{...bold,outline:2.7*r});
    lift("&",1430,319,260,248,red,amp,serif);
    if(shift>0) for(let j=1;j<=2;j++) {
      const place=ramp(shift,(j-1)*.46,j*.5);
      mask(126,601+(j-1)*266+236,1592,252,()=>fit("STRATEGIES",143,601+(j-1+place)*266,1530,j===1?red:"#777771",{height:220,outline:2.6}));
    }
    lift("STRATEGIES",143,601,1530,220,paper,bottom,{...bold,outline:2.7*r});
    const b=move(t,6.49,8.21);
    dot(mix(671,1748,b),mix(227,782,b)-212*Math.sin(Math.PI*b),39+9*Math.sin(t*7)*(1-b),red);
  });
  if(t>=10.09) dot(1748,782-333*shift,40+1830*move(t,10.09,10.465),paper);
}
const studioCuts=[10.45,11.215,11.97,12.975,13.98,14.975,15.985];
const practice=[
  ["Brand","Strategy","Research, positioning and growth"],
  ["Content","Creation","Stories, copy and social media"],
  ["Creative","Design","Art direction, layout and visuals"],
  ["Website","Development","User experience, interfaces and code"],
  ["Brand","Identity","Logos, systems and guidelines"],
  ["AI Video","Production","Concept, generation and editing"]
];
function asterisk(x,y,r,n,c,angle,w) {
  at(x,y,1,angle,()=>{
    for(let k=0;k<n;k++) {
      rect(-w/2,-r,w,r+2,c);ctx.rotate(TAU/n);
    }
  });
}
function specimen(i,u,t,fg,bgColor) {
  const q=out(u);
  if(i===0) {
    for(let j=0;j<13;j++) {
      const a=j*.075, x=(a-.45)*459;
      const y=155-394*(a**1.7)*q;
      dot(x,y,170-47*a,bgColor);dot(x,y,170-47*a,fg,4.2);
      if(j===12)dot(x,y,122,red);
    }
  } else if(i===1) {
    for(let j=0;j<6;j++) {
      at((j-2.5)*45,(j-2.5)*-18,1,(j-2.5)*.174*q-.04+u*.11,()=>{
        rect(-179,-253,358,506,bgColor);stroke(-179,-253,358,506,fg,3);
        if(j===5) {
          rect(-179,-253,358,506,fg);
          fit("Aa",-143,-205,286,bgColor);
          for(let k=0;k<4;k++)rect(-136,76+k*21,k===3?136:260,6,bgColor);
          dot(107,181,34,red);
        }
      });
    }
  } else if(i===2) {
    at(0,0,1,-.29+.21*u,()=>{
      for(let j=0;j<26;j++) {
        const p=j/25;
        at(0,0,1,p*(.55+.96*q),()=>{
          ctx.beginPath();ctx.ellipse(0,0,350,102+39*p,0,0,TAU);
          ctx.fillStyle=bgColor;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=fg;ctx.stroke();
        });
      }
      dot(0,0,91,red);
    });
  } else if(i===3) {
    const angle=.18-u*.23;
    at(0,0,1,angle,()=>{
      for(let j=4;j>=0;j--){
        const v=j*q;
        rect(-271-19*v,-260+34*v,573,401,bgColor);
        stroke(-271-19*v,-260+34*v,573,401,fg,3);
      }
      line(-271,-194,302,-194,fg,3);
      for(let j=0;j<3;j++)dot(-235+j*26,-227,7,fg);
      asterisk(14,-28,141,12,red,t,35);
      at(mix(320,102,q),mix(248,22,q),1,-.28,()=>{
        polygon([[0,0],[0,146],[35,112],[60,165],[85,152],[57,98],[110,95]],fg);
      });
    });
  } else if(i===4) {
    for(let j=0;j<12;j++){
      const a=j*TAU/12+t*.64;
      dot(Math.cos(a)*118,Math.sin(a)*118,207,"#555550",2.1);
    }
    asterisk(0,0,289,12,paper,1.31*q+.36*u,72);
    dot(0,0,84,red);
  } else {
    at(0,0,1,-.09+.18*u,()=>{
      for(let i=0;i<28;i++) {
        const height=82+468*(.5+.5*Math.sin(i*.183-u*4))**2;
        rect(i*23-314,-height/2,14,height,fg);
      }
      dot(0,0,157,red);
      polygon([[-37,-76],[84,0],[-37,76]],bgColor);
    });
  }
}
function services(t) {
  const i=studioCuts.findLastIndex(v=>v<=t);
  const u=ramp(t,studioCuts[i],studioCuts[i+1]);
  const dark=i>=3, fg=dark?paper:black, base=dark?black:paper;
  bg(base);caption(4,"WHAT I DO",fg);
  const [first,second,desc]=practice[i];
  const x=110;
  label("("+two(i+1)+" / 06)",x,279,33,red);
  line(x,319,960,319,fg+"58",2);
  line(x,319,x+850*u,319,red,5);
  const size=[192,184,189,141,198,170][i];
  for(const [j,str] of [first,second].entries()){
    const a=go(u,j*.047,.28+j*.047),y=515+j*size*.91;
    mask(92,y-size*.78,979,size*1.05,()=>type(str,x-7,y+(1-a)*size*1.08,size,fg));
  }
  type(desc,x,850,40,fg,speech);
  at(1442,Y,.82+.18*out(u)+.028*u,0,()=>specimen(i,u,t,fg,base));
  if(i===2 && t>12.76) {
    const p=move(t,12.76,12.995);
    dot(1442,Y,93+1470*p,black);
    dot(1442,Y,92-57*p,red);
  }
  if(i===5) {
    const p=move(t,15.735,15.985);
    if(p)dot(1442,Y,p*1650,red);
  }
}
function process(t) {
  const second=t>=18.01;
  const local=t-(second?18.01:15.985);
  const base=second?black:red,fg=second?paper:black,accent=second?red:paper;
  const travel=move(local,.48,1.09);
  const start=go(local,0,.4),end=go(local,.81,1.29);
  bg(base);caption(5,"PROCESS   /   0"+(second?2:1),fg,accent);
  type("From",137,252,81,fg,serif);
  lift(second?"Ideas":"Strategy",141,300,second?515:893,209,fg,start);
  alpha(end,()=>type("To",136,658,83,fg,serif));
  lift(second?"Impact":"Execution",141,702,second?704:990,204,fg,end);
  const turn=second?-1:1;
  // Repeated Bézier paths share the tangent of the travelling punctuation.
  const centre=1510;
  for(let i=24;i>=0;i--){
    const p=i/24;
    const x=centre+turn*(p-.5)*296;
    const a=224*Math.sin(p*2.15+local*1.7);
    const bend=turn*(300+a);
    ctx.beginPath();ctx.moveTo(x,206);
    ctx.bezierCurveTo(x+bend,433,x-bend,580,x,842);
    ctx.strokeStyle=fg;ctx.lineWidth=3.1;ctx.stroke();
  }
  const s=travel,v=1-s,bend=turn*(300+224*Math.sin(1.075+local*1.7));
  const xx=centre+bend*3*s*v*(1-2*s);
  const yy=206*v**3+3*v*v*s*433+3*v*s*s*580+s**3*842;
  const p=move(local,1.14,1.65);
  const fx=second?920:1203;
  const xpos=mix(xx,fx,p),ypos=mix(yy,855,p)-72*Math.sin(p*Math.PI);
  dot(xpos,ypos,54,accent);
  if(second) {
    const close=move(local,1.97,2.48);
    if(close>0) {
      dot(mix(fx,X,close),mix(855,Y,close),54+1170*close,black);
      dot(mix(fx,X,close),mix(855,Y,close),52,red);
    }
  }
}
function years(t) {
  const u=t-20.48;
  bg(black);
  const q=go(u,0,.52),next=go(u,1.03,1.56),final=move(u,2.1,2.6);
  const pulse=Math.exp(-((u*4)%1)*5);
  const density=24;
  ctx.beginPath();
  for(let y=-22;y<=22;y++)for(let x=-40;x<=40;x++){
    const d=Math.hypot(x,y);
    const r=(5+2*pulse+3*Math.cos(.51*d-u*5))*smooth(u*24-d,-1,6);
    if(r<.4)continue;
    const px=X+x*density,py=Y+y*density;
    const inside=1-smooth(Math.max(Math.abs(x)/(19+13*next),Math.abs(y)/15),.8,1.17);
    const size=r*(1-inside*.89);
    ctx.moveTo(px+size,py);ctx.arc(px,py,size,0,TAU);
  }
  ctx.fillStyle="#93928c";ctx.fill();
  if(final<1)at(X,Y,1-.25*final,0,()=>{
    const offset=next*366;
    function stat(x,y,c,u,copy) {
      at(x,y,.93+.07*u,0,()=>{
        lift("06",-258,-260,516,379,c,u,{...bold,sp:-.012});
        alpha(u,()=>type(copy,0,223,55,paper,{...speech,align:"center"}));
      });
    }
    alpha(1-smooth(u,2.00,2.24),()=>{
      stat(-offset,0,paper,q,"Years in Software");
      if(next)stat(732-offset,0,red,next,"Years in HR");
      if(next)alpha(next,()=>cross(0,-67,paper,42,8));
    });
  });
  if(final>0) {
    alpha(smooth(u,2.10,2.28),()=>rect(160,198,1600,679,black));
    lift("COUNTLESS",243,247,1434,206,paper,final);
    lift("IDEAS",466,517,920,300,red,go(u,2.51,2.99));
  }
  const a=u*3.75, orbit=go(u,0,.47), settle=move(u,2.05,2.99);
  const px=X+orbit*(461+300*next)*Math.sin(a),py=Y-orbit*370*Math.cos(a);
  dot(mix(px,1461,settle),mix(py,772,settle),mix(52,24,orbit)+21*settle,red);
  if(u>=3.29)dot(1461,772,45+1690*move(u,3.29,3.55),red);
}
function sebin(t) {
  // A short attack and longer release follow the kick. The last nameplate settles fully.
  const pulse=(t+.04947)%.501443;
  const punch=go(pulse,0,.045)*Math.exp(-Math.max(0,pulse-.045)/.135);
  const scale=1+.008*punch*(1-smooth(t,32.07,32.6));
  ctx.save();
  ctx.translate(X,Y);ctx.scale(scale,scale);ctx.translate(-X,-Y);
  if(t<3.97)counter(t);
  else if(t<6.45)introduce(t);
  else if(t<10.45)build(t);
  else if(t<15.985)services(t);
  else if(t<20.48)process(t);
  else if(t<24.02)years(t);
  else if(t<30.04)selected(t);
  else signature(t);
  ctx.restore();
  finish(.024);
}

const workTitles=["Branding","Social Media","Websites","Logos","Content Strategy","AI Video",
  "Creative Design","Ad Campaigns","Brand Identity","Digital Products","Wordmarks","AI Content"];
const workEdits=[24.02,24.52,25.015,25.5,26.025,26.5,27.02,27.535,28.025,28.525,29.02,29.52,30.04];
function sheet(w,h,c,paint) {
  ctx.save();
  ctx.shadowColor="#0b090850";ctx.shadowOffsetY=31;ctx.shadowOffsetX=12;ctx.shadowBlur=37;
  rect(-w/2,-h/2,w,h,"#332b25");
  ctx.shadowColor="transparent";
  rect(-w/2,-h/2,w,h+3,"#514b45");
  rect(-w/2,-h/2,w,h,c);
  mask(-w/2,-h/2,w,h,paint);
  rect(-w/2,-h/2,w,h,gradient(-w/2,-h/2,w/2,h/2,"#fffffe16","#ffffff00","#0e0a0515"));
  ctx.restore();
}
function orbitMark(w,ink,accent,angle) {
  at(0,0,w/600,0,()=>{
    dot(0,0,193,ink,83);
    at(0,0,1,angle,()=>{
      ringPrint(0,0,321,99,accent,19);
      dot(316,13,47,accent);
    });
  });
}
function poster(j,a) {
  const base=[black,paper,red][j],ink=[paper,black,black][j];
  sheet(527,680,base,()=>{
    if(j===0) {
      fit("Move",-225,-283,450,paper,{height:126});
      fit("more.",-225,-129,438,red,serif);
      for(let i=0;i<11;i++)dot(-201+i*47,120+Math.sin(a+i*.26)*50,73,red,4);
    } else if(j===1) {
      label("ORBIT   /   02",-220,-271,22,black);
      for(let i=0;i<16;i++)ringPrint(0,20,197,88+i*7,black,3.1);
      dot(134*Math.sin(a),12,73,red);
    } else {
      asterisk(0,-110,185,13,black,a*.4,48);
      fit("Orbit",-224,106,447,black,bold);
    }
    line(-222,259,222,259,ink,1.6);
    label("IN MOTION",-221,299,21,ink);label(two(j+1),221,299,21,ink,"right");
  });
}
function orbitText(x,y,w,c,accent) {
  const h=fit("orbit",x,y,w,c,{...bold,sp:-.043});
  dot(x+w+h*.16,y+h*.89,h*.105,accent);
}
function waveMesh(t,k,ink) {
  // Rotate an elliptical tube about a trefoil and project the section rings.
  const spine=a=>[Math.sin(a)+2*Math.sin(2*a),Math.cos(a)-2*Math.cos(2*a),-1.3*Math.sin(3*a)];
  const norm=a=>a.map(x=>x/Math.hypot(...a));
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const rings=[];
  for(let j=0;j<155;j++) {
    const a=j*TAU/155, v=spine(a), d=norm(spine(a+.001).map((x,i)=>x-v[i]));
    const e=norm(cross(d,[0,0,1])),f=cross(d,e),coords=[];
    const co=Math.cos(t),si=Math.sin(t);
    for(let r=0;r<=36;r++) {
      const b=r*TAU/36;
      const [x,y,z]=v.map((p,m)=>p+(e[m]*Math.cos(b)+f[m]*Math.sin(b))*(.54+.18*Math.cos(3*a+t*6)));
      const factor=k*117/(1+(x*si+z*co)*.073);
      coords.push([factor*(x*co-z*si),factor*y]);
    }
    rings.push([v[0]*si+v[2]*co,coords]);
  }
  for(const [,coords] of rings.sort((a,b)=>b[0]-a[0])) {
    polygon(coords,black);ctx.strokeStyle=ink;ctx.lineWidth=3.2;ctx.stroke();
  }
}
function art(i,u) {
  const a=.25+.75*out(u);
  if(i===0) {
    at(338,-34,1,.29-.047*u,()=>sheet(884,486,black,()=>{
      label("BRAND STUDIO",-373,-158,24,paper);
      label("01",373,-158,24,paper,"right");
      orbitText(-151,-55,420,paper,red);
    }));
    at(-320,29,1,-.32+.29*a,()=>sheet(848,490,paper,()=>orbitMark(418,black,red,-.5+.3*u)));
  } else if(i===1||i===7) {
    for(let j=0;j<3;j++){
      const h=i===7?1.07:.975;
      at((j-1)*(i===7?577:523),Math.sin(j*2.91+u*2)*33,h,i===7?0:(j-1)*(.1+.2*(1-a)),()=>poster((j+(i===7?2:0))%3,a));
    }
  } else if(i===2) {
    at(0,0,.94+.07*u,0,()=>sheet(1390,763,paper,()=>{
      for(let j=0;j<3;j++)dot(-631+j*26,-327,7,j?black:red);
      line(-695,-279,695,-279,black,1.5);
      orbitText(-630,-233,119,black,red);
      label("Work        About        Contact",626,-198,20,black,"right");
      fit("Make it",-633,-91,630,black);
      fit("matter.",-633,88,624,black,serif);
      at(367,66,.62,.01,()=>specimen(2,u,u,black,paper));
    }));
  } else if(i===3) {
    at(-551,0,1,0,()=>asterisk(0,0,214,13,paper,-.36*a,59));
    orbitMark(432,paper,red,.14-.77*a);
    at(562,0,1,0,()=>{
      for(let j=0;j<6;j++){
        ctx.rotate(TAU/6);
        ctx.beginPath();ctx.ellipse(0,-111,49,115,.31+.55*a,0,TAU);
        ctx.fillStyle=red;ctx.fill();
      }
    });
  } else if(i===4) {
    sheet(1293,729,paper,()=>{
      type("Content plan",-584,-236,87,black,bold);
      label("Q1    /    ORBIT",577,-248,23,black,"right");
      const days=["MON","TUE","WED","THU","FRI","SAT","SUN"];
      for(let j=0;j<28;j++) {
        const x=-583+j%7*167,y=-135+Math.floor(j/7)*110;
        if(j<7)label(days[j],x,-162,19,black);
        line(x,y,x+151,y,black,2);
        type(two(j+1),x,y+36,33,black);
        if(j%4!==2)rect(x,y+52,141*go(u,j*.018,j*.018+.35),23,j%3===1?black:red);
      }
    });
  } else if(i===5||i===11) {
    at(0,0,1,u*.34,()=>waveMesh(i===5?.11+u*.48:1.01+u*.8,1.035,i===5?red:paper));
    if(i===5) {
      for(const x of [-727,727])for(const y of [-337,337]){
        line(x,y,x-Math.sign(x)*61,y,paper,3);line(x,y,x,y-Math.sign(y)*61,paper,3);
      }
      dot(-661,-266,12,red);label("REC",-632,-257,26,paper);
      label("00:00:00:"+two(Math.floor(u*30)),657,270,26,paper,"right");
    } else {
      dot(0,0,109,red);asterisk(0,0,73,9,black,-u*2,15);
    }
  } else if(i===6) {
    at(0,0,1,-.14+.14*a,()=>sheet(1420,737,red,()=>{
      for(let n=8;n>=0;n--)fit("IDEA",-601,-281+22*n,1202,black,{height:384,outline:n?3:0});
      dot(603,244,46,paper);
    }));
  } else if(i===8) {
    at(0,0,1,-.16+.06*u,()=>sheet(1150,719,paper,()=>{
      rect(-575,-360,575,720,black);
      at(-287,0,1,0,()=>orbitMark(322,paper,red,-.63));
      label("IDENTITY    /    ORBIT",55,-276,22,black);
      fit("Aa",55,-181,343,black);
      for(let j=0;j<4;j++)dot(113+j*108,217,48,[black,"#bebdb6",red,"#e39d7d"][j]);
      rect(-50,-360,100,720,gradient(-50,0,50,0,"#0000","#0009","#0000"));
    }));
  } else if(i===9) {
    for(let j=-1;j<=1;j++) {
      const fill=[paper,red,paper][j+1];
      at(j*415,j?35+22*(1-a):0,.89,.10*j,()=>{
        ctx.save();ctx.beginPath();ctx.roundRect(-192,-391,384,782,53);
        ctx.fillStyle=black;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle="#676766";ctx.stroke();
        ctx.beginPath();ctx.roundRect(-176,-375,352,750,41);ctx.clip();rect(-180,-380,360,760,fill);
        rect(-52,-363,104,23,black);
        orbitText(-128,-292,122,black,j?red:black);
        for(let k=0;k<2;k++)line(92,-274+10*k,135,-274+10*k,black,3);
        if(!j)asterisk(0,2,135,14,black,u,36);
        else if(j<0) {
          type("Today",-139,-116,69,black,bold);
          for(let n=0;n<8;n++)rect(-131,-75+n*36,255*(.59+.41*Math.sin(u*2+n)**2),22,n%2?red:black);
        } else {
          for(let n=0;n<11;n++)dot(0,0,143-n*11,black,2.5);
          dot(0,0,60,red);
        }
        rect(-136,253,272,62,black);type(j?"Overview":"Start",0,294,29,paper,{...speech,align:"center"});
        ctx.restore();
      });
    }
  } else {
    orbitText(-584,-220,1090,black,red);
    for(const y of [-218,213])line(-710,y,710,y,"#db6b5790",1.6);
    dot(-449,54,181+10*a,red,2);
  }
}
function selected(t) {
  const i=workEdits.findLastIndex(n=>n<=t);
  const u=ramp(t,workEdits[i],workEdits[i+1]);
  const base=[red,"#c7c6bf",black,black,"#cac9c0",black,"#c8c5bc",paper,red,black,paper,black][i];
  const fg=base===black?paper:black, accent=base===red?paper:red;
  bg(base);
  at(X,510,.94+.052*out(u)+.033*u,0,()=>art(i,u));
  rect(0,939,W,141,base);
  line(85,940,1835,940,fg,2);
  label("SELECTED WORK   /   "+two(i+1),85,1021,26,fg);
  alpha(go(u,0,.26),()=>type(workTitles[i],1833,1033,73,fg,{align:"right"}));
  const end=1820-titleWidth(workTitles[i]),jump=go(u,0,.6);
  const from=i?1820-titleWidth(workTitles[i-1]):X;
  dot(mix(from,end,jump)-27,1010-102*Math.sin(jump*Math.PI),16,accent);
}
function titleWidth(str) {
  setType(73,sans,700,-.058);
  return ctx.measureText(str).width;
}
function signature(t) {
  bg(black);
  const u=t-30.04;
  const land=move(u,1.11,1.96);
  if(land<1) {
    at(X,Y,1-.44*land,0,()=>{
      alpha(1-smooth(u,1.12,1.48),()=>{
        for(let i=0;i<22;i++) {
          at(0,0,1,u*1.5+i*.119,()=>ringPrint(0,0,202+i*8,250+i*10,"#50504c",2));
        }
        lift("Let’s create",-473,-222,946,177,paper,go(u,0,.44));
        lift("something extraordinary",-750,39,1460,172,paper,go(u,.20,.66),serif);
      });
    });
  }
  const intro=go(u,1.55,2.09);
  const w=1562;
  lift("SEBIN OH",106,360,w,272,paper,intro);
  const x=mix(1730,1763,land),y=mix(548,575,land);
  const bump=go(u,0,.58);
  dot(x-770*(1-bump)-164*Math.sin(land*Math.PI),y+165*bump-165*land-348*Math.sin(land*Math.PI)+202*Math.sin(bump*Math.PI),mix(89,24,bump)+36*land,red);
  const rule=go(u,1.83,2.35);
  if(rule)line(111,711,111+1710*rule,711,"#757571",2);
  const fields=["Brand Strategy","Creative Direction","Digital Solutions","Learning & Development"];
  for(const [i,x] of [110,501,943,1326].entries()) {
    const start=1.94+i*.077;
    alpha(go(u,start,start+.31),()=>type(fields[i],x,793+(1-go(u,start,start+.42))*35,42,paper,speech));
  }
  alpha(go(u,2.04,2.56),()=>{
    label("STEVEN",112,261,26,paper);
    label("SHOWREEL   /   2026",1820,261,26,paper,"right");
  });
  const fade=smooth(t,34.35,34.89);
  alpha(fade,()=>bg(black));
  if(fade)dot(x,y,60*(1-smooth(t,34.62,34.99)),red);
}
