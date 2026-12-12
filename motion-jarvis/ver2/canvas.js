'use strict';

// Use the same five moving planes and camera when WebGL is unavailable.
function createCanvasCore(canvas) {
  const ctx=canvas.getContext('2d');
  const {sin,cos,exp,PI}=Math, tau=2*PI;
  const dust=Array.from({length:3300},()=>({
    a:Math.random()*tau,lat:Math.asin(2*Math.random()-1),
    r:Math.random()<.65?.91+Math.random()*.12:.22+Math.random()*.89,
    size:.0018+Math.random()**4*.006, light:.31+Math.random()*.69
  }));
  const sprite=document.createElement('canvas');
  sprite.width=sprite.height=48;
  const pen=sprite.getContext('2d');
  const gradient=pen.createRadialGradient(24,24,0,24,24,24);
  for(const [stop,color] of [[0,'#fffbd5'],[.14,'#ffc071'],[.29,'#ff792795'],[.58,'#ff5d0024'],[1,'#ff590000']])gradient.addColorStop(stop,color);
  pen.fillStyle=gradient;pen.fillRect(0,0,48,48);
  function spark(p,r,brightness) {
    ctx.globalAlpha=Math.min(1,brightness);
    ctx.drawImage(sprite,p.x-r,p.y-r,r*2,r*2);
  }
  function trace(points,width,color,alpha) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.globalAlpha=Math.min(1,alpha);
    ctx.beginPath();
    ctx.moveTo(points[0].x,points[0].y);
    for(let j=1;j<points.length;j++)ctx.lineTo(points[j].x,points[j].y);
    ctx.stroke();
  }
  return f=>{
    const half=canvas.width/2,R=half*f.zoom/1.38,t=f.flow;
    const [think,won,warn,hear]=f.mode;
    const xx=cos(f.drag[0]),xz=sin(f.drag[0]),yy=cos(f.drag[1]),yz=sin(f.drag[1]);
    const amber='rgb(255,'+Math.round(116+won*79-warn*74)+',24)';
    const gold='rgb(255,'+Math.round(185+won*44-warn*92)+',95)';
    function project(x,y,z) {
      const u=x*xx-z*xz,v=x*xz+z*xx;
      const depth=y*yz+v*yy;
      const scale=R/(1-.165*depth);
      return {x:u*scale,y:(y*yy-v*yz)*scale,z:depth};
    }
    ctx.setTransform(1,0,0,-1,half,half);
    ctx.clearRect(-half,-half,2*half,2*half);
    ctx.globalCompositeOperation='lighter';
    const nucleus=R*(.227+.022*f.level+.014*f.flash);
    ctx.globalAlpha=.75;
    const aura=ctx.createRadialGradient(0,0,0,0,0,nucleus*2.4);
    for(const [p,c] of [[0,'#fffacd'],[.1,'#ffcf79'],[.22,amber],[.37,'#f5520033'],[.41,'#ff782462'],[.49,'#ff57001c'],[1,'#fe5a0000']])aura.addColorStop(p,c);
    ctx.fillStyle=aura;ctx.fillRect(-half,-half,2*half,2*half);
    for(const d of dust) {
      const a=d.a+t*(.13+d.light*.047);
      const ripple=exp(-(((d.r-f.wave)*11)**2));
      const r=d.r*(1+.035*sin(3*a+5*d.lat+t*.54)-think*.11)+ripple*.03;
      const p=project(r*cos(a)*cos(d.lat),r*sin(d.lat),r*sin(a)*cos(d.lat));
      spark(p,d.size*R*3.4,d.light*(.65+.5*p.z)*(1+ripple+f.level*.42+f.flash));
    }
    for(let i=0;i<5;i++) {
      const r=f.plane[i*4],tilt=f.plane[i*4+1],angle=f.plane[i*4+2],y0=f.plane[i*4+3];
      const ca=cos(angle),sa=sin(angle),ct=cos(tilt),st=sin(tilt);
      const start=t*(i%2?-1:1)*(.27+i*.105);
      function point(a,offset) {
        const radius=r+offset+hear*(.017+.035*f.level)*(.6*sin(7*a-3*f.time)+.4*sin(17*a+4*f.time));
        const x=radius*cos(a),y=radius*sin(a)*ct+y0;
        return project(ca*x-sa*y,sa*x+ca*y,radius*sin(a)*st);
      }
      const arc=[];
      for(let j=0;j<=192;j++) {
        const a=start+j*tau/192;
        const p=point(a,0),q=point(a,.018);
        arc.push(p);
        const gain=(.64+.53*p.z)*(1+f.flash+.6*exp(-(((r-f.wave)*11)**2)));
        if(j%3===0)trace([point(a,-.018),q],R*.003,gold,.65*gain);
        if(j%8===0)trace([{x:0,y:0},p],.9,amber,.2*gain);
        if(j%12===0&&j) {
          const part=arc.slice(-12);
          trace(part,R*.039,amber,gain*.29);
          trace(part,R*.005,gold,gain);
          trace(part.slice(0,6),R*.014,amber,gain*.37);
        }
        if(j%64===0&&j) {
          spark(p,R*.062,gain);
          trace(arc.slice(-10),R*.011,gold,gain);
        }
      }
      trace(arc,1,amber,.52);
    }
    for(let j=0;j<22;j++) {
      const arc=[];
      for(let k=0;k<=72;k++) {
        const a=tau*k/72;
        const b=j*.49+t*.3, r=nucleus*(.92+.064*sin(a*3+b));
        arc.push({x:r*(cos(a)*cos(b)-sin(a)*sin(b)*cos(j+t*.36)),y:r*(cos(a)*sin(b)+sin(a)*cos(b)*cos(j+t*.36))});
      }
      trace(arc,R*.003,gold,.34);
    }
    if(f.speak+hear>.02) {
      for(let j=0;j<128;j++) {
        const a=j*tau/128,r=nucleus+R*.04,h=R*(.012+.09*f.bands[j%32]);
        trace([{x:cos(a)*r,y:sin(a)*r},{x:cos(a)*(r+h),y:sin(a)*(r+h)}],R*.005,gold,(f.speak+hear)*.9);
      }
    }
    spark({x:0,y:0},nucleus*1.08,1);
    ctx.globalAlpha=.98;
    ctx.fillStyle='#fff1c9';ctx.beginPath();ctx.arc(0,0,nucleus*.247,0,tau);ctx.fill();
    trace([{x:-R*.44,y:0},{x:R*.44,y:0}],R*.003,gold,.46);
    if(f.wave<1.3) {
      ctx.globalAlpha=.45*Math.min(1,(1.3-f.wave)*4);
      ctx.strokeStyle=amber;ctx.lineWidth=R*.006;
      ctx.beginPath();ctx.arc(0,0,R*f.wave,0,tau);ctx.stroke();
    }
  };
}
