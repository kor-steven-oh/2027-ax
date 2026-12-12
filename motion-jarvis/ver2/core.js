(() => {
  'use strict';
  const canvas=$('orb'), dial=document.querySelector('.dial'), size=$('coreSize');
  const scope=$('wave'), pen=scope.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const tau=Math.PI*2, {sin,cos,exp}=Math;
  const mix=(a,b,k)=>a+(b-a)*k;
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  const f={
    time:0,flow:0,zoom:1,level:0,flash:0,wave:2,speak:0,drag:[0,0],
    mode:new Float32Array(4),plane:new Float32Array(20),bands:new Float32Array(32)
  };
  const rings=[
    [.991,.33,-.16], [.887,.94,.52], [.764,1.06,-.99], [.591,.77,-.22], [.412,.68,.96]
  ];
  const speeds={STANDBY:.8,PROCESSING:2.65,CONNECTING:1.64,SUCCESS:1.18,ALERT:1.78,LISTENING:.68,SPEAKING:1.28,FOCUS:.31};
  let state, speed=speeds.STANDBY, pulseAge=reduced.matches?3:0, zoom=1;
  let yaw=0,pitch=0,dx=0,dy=0,grab,hoverX=0,hoverY=0;
  let draw,previous=0,raf,visible=true;

  function pulse() {
    pulseAge=0;
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    grab={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};
    dx=dy=0;
    pulse();
  });
  canvas.addEventListener('pointermove',e=>{
    if(!e.isPrimary||reduced.matches)return;
    const rect=canvas.getBoundingClientRect();
    if(grab?.id===e.pointerId) {
      const x=(e.clientX-grab.x)*5/rect.width,y=(e.clientY-grab.y)*5/rect.height;
      const dt=Math.max(.008,(e.timeStamp-grab.t)/1000);
      yaw-=x; pitch-=y;
      dx=clamp(-x/dt,-4,4);dy=clamp(-y/dt,-4,4);
      grab={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};
    } else if(e.pointerType==='mouse') {
      hoverX=(.5-(e.clientX-rect.left)/rect.width)*.34;
      hoverY=(.5-(e.clientY-rect.top)/rect.height)*.34;
    }
  });
  canvas.addEventListener('lostpointercapture',e=>{
    if(grab?.id!==e.pointerId)return;
    if(e.timeStamp-grab.t>90)dx=dy=0;
    grab=null;
  });
  canvas.addEventListener('pointerleave',()=>{hoverX=hoverY=0});
  canvas.addEventListener('keydown',e=>{
    if(e.key===' '||e.key==='Enter')pulse();
    else if(e.key==='ArrowLeft')yaw+=.18;
    else if(e.key==='ArrowRight')yaw-=.18;
    else if(e.key==='ArrowUp')pitch+=.18;
    else if(e.key==='ArrowDown')pitch-=.18;
    else return;
    e.preventDefault();
  });
  size.oninput=()=>{
    zoom=size.valueAsNumber/100;
    size.style.setProperty('--fill',((zoom-1)*500)+'%');
    size.setAttribute('aria-valuetext',size.value+'%');
    $('sizeValue').value=size.value+'%';
    dial.style.opacity=String(.57*(1-(zoom-1)*4.7));
  };
  size.oninput();

  const bins=new Uint8Array(512);
  function spectrum(dt) {
    const analyser=speaking&&outputSource?outputAnalyser:listening?session?.analyser:null;
    if(analyser)analyser.getByteFrequencyData(bins);
    let bin=1;
    for(let j=0;j<f.bands.length;j++) {
      let power=0;
      if(analyser&&!reduced.matches) {
        // Allocate finer bands to low frequencies where most of the voice energy lives.
        const hz=6800*((j+1)/32)**2;
        const end=Math.min(bins.length,Math.max(bin+1,Math.round(hz*analyser.fftSize/analyser.context.sampleRate)));
        while(bin<end)power=Math.max(power,bins[bin++]/255);
      } else {
        power=f.level*(.7+.31*sin(j*2.6-f.time*6)+.35*cos(j*.8+f.time*8));
      }
      f.bands[j]=mix(f.bands[j],power,1-exp(-dt*(power>f.bands[j]?29:9)));
    }
  }

  function update(now,dt) {
    const still=reduced.matches;
    const k=still?1:1-exp(-dt*4.7);
    const next=mode();
    if(state!==next) {
      if(next==='SUCCESS'||next==='ALERT')pulse();
      state=next;
    }
    const thinking=state==='PROCESSING'||state==='CONNECTING';
    const success=state==='SUCCESS',alert=state==='ALERT',listen=state==='LISTENING';
    f.mode[0]=mix(f.mode[0],Number(thinking),k);
    f.mode[1]=mix(f.mode[1],Number(success),k);
    f.mode[2]=mix(f.mode[2],Number(alert),k);
    f.mode[3]=mix(f.mode[3],Number(listen),k);
    f.speak=mix(f.speak,Number(state==='SPEAKING'),k);
    const [think,won,warn,hear]=f.mode;
    let level=sampleLevel(now,dt);
    if(previewButton&&!speaking&&!listening) {
      const beat=.48+.31*sin(f.time*9.8)+.21*sin(f.time*14.);
      if(listen)level=.09+.24*beat;
      if(state==='SPEAKING')level=.1+.81*beat*(.66+.34*sin(f.time*3.6));
    }
    f.level=still?0:mix(f.level,level,1-exp(-dt*(level>f.level?26:11)));
    if(f.speak+hear>.001)spectrum(dt);
    speed=mix(speed,speeds[state],k);
    pulseAge+=dt;
    if(!still) {
      f.time+=dt;
      f.flow+=dt*(speed+.46*f.level);
      if(!grab) {
        yaw+=dx*dt;pitch+=dy*dt;
        dx*=exp(-dt*3.6);dy*=exp(-dt*3.6);
      }
    } else {
      dx=dy=hoverX=hoverY=0;
    }
    f.drag[0]=mix(f.drag[0],yaw+hoverX,still?1:1-exp(-dt*(grab?39:9)));
    f.drag[1]=mix(f.drag[1],pitch+hoverY,still?1:1-exp(-dt*(grab?39:9)));
    const t=f.flow;
    const beat=Math.pow(.5+.5*cos(f.time*4.6),9)+.6*Math.pow(.5+.5*cos(f.time*4.6-1.6),12);
    f.flash=exp(-pulseAge*4.6)*.69+(still?level*.3:warn*.48*beat+won*.11);
    f.wave=still?2:pulseAge<1.6?1.69*(1-exp(-pulseAge*1.4)):won>.8?((pulseAge-1.6)%3.6)*.88:2;
    f.zoom=zoom*(still?1:1+.012*sin(f.time*1.47)+.031*f.level+.027*f.flash);
    for(let i=0;i<rings.length;i++) {
      const [r,tilt,axis]=rings[i];
      const sign=i%2?-1:1;
      const angle=axis+.41*sin(t*.31+i*1.3)+sign*.17*sin(t*.57+i);
      const incline=tilt+.205*sin(t*.43+i*.66);
      const radius=r+think*(.72-r+.1*cos(t*.76+i))+won*(i*.024-.023);
      const flat=won*.93+hear*.72;
      f.plane[i*4]=radius+warn*.04*sign*beat;
      f.plane[i*4+1]=mix(incline*(1-flat),1.18+.1*sin(t*.4+i),think)+warn*.16*sign;
      f.plane[i*4+2]=mix(angle,.14*sin(t*.36),think)+warn*.36*sign+f.speak*sign*.18;
      f.plane[i*4+3]=think*(.28*(2-i)+.045*cos(t*.82+i))+f.speak*.066*sin(i*2.2)*f.level;
    }
  }

  function signal() {
    const {width:w,height:h}=scope;
    const samples=speaking&&outputSource?outputSamples:listening?session?.samples:null;
    const scale=h/50;
    pen.clearRect(0,0,w,h);
    pen.lineWidth=scale;
    pen.strokeStyle='#ffffff20';
    pen.beginPath();
    for(let x=0;x<w;x+=w/32) {
      const len=x%(w/4)===0?4:1.5;
      pen.moveTo(x,0);pen.lineTo(x,len*scale);
      pen.moveTo(x,h);pen.lineTo(x,h-len*scale);
    }
    pen.stroke();
    pen.strokeStyle=f.mode[2]>.5?'#ff6440':'#ffa357';
    pen.beginPath();
    for(let x=0;x<=w;x+=2) {
      const u=x/w, a=u*tau, t=f.time;
      const rhythm=.095*sin(5*a-t*3.3)*cos(a+t)+.045*sin(11*a+t*2.);
      const voice=reduced.matches?0:samples?clamp(samples[Math.floor(u*(samples.length-1))]*4,-1,1):f.level*(.62*sin(a*9-t*9)+.38*cos(18*a+t*6));
      const y=h*(.5+.45*sin(Math.PI*u)*(rhythm+voice));
      if(x===0)pen.moveTo(x,y);else pen.lineTo(x,y);
    }
    pen.stroke();
  }

  function resize() {
    const side=Math.min(1800,Math.round(canvas.clientWidth*Math.min(2.5,Math.max(1.5,devicePixelRatio))));
    if(side&&canvas.width!==side)canvas.width=canvas.height=side;
    if(backup)backup.width=backup.height=side;
    scope.width=scope.clientWidth*2;scope.height=scope.clientHeight*2;
    previous=0;
  }
  function frame(now) {
    if(!visible||document.hidden)return;
    raf=requestAnimationFrame(frame);
    if(previous&&now-previous<(reduced.matches?83:14))return;
    if(previous&&reduced.matches&&pulseAge>2&&!speaking&&!listening&&state===mode()&&
       f.drag[0]===yaw&&f.drag[1]===pitch&&f.zoom===zoom)return;
    const dt=previous?Math.min(.08,(now-previous)*.001):1/60;
    previous=now;
    update(now,dt);
    signal();
    draw(f);
  }
  function restart() {
    cancelAnimationFrame(raf);
    previous=0;
    if(visible&&!document.hidden)raf=requestAnimationFrame(frame);
  }

  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false});
  let backup;
  function fallback() {
    if(backup)return;
    previous=0;
    backup=document.createElement('canvas');
    backup.className='backup';
    backup.width=backup.height=canvas.width;
    canvas.before(backup);
    canvas.style.opacity='0';
    canvas.dataset.renderer='canvas';
    draw=createCanvasCore(backup);
  }
  function startGL() {
    if(!gl) {
      draw=createCanvasCore(canvas);
      canvas.dataset.renderer='canvas';
      return;
    }
    try {
      draw=createCoreGL(gl);
      previous=0;
      draw(f);
      if(gl.getError()!==gl.NO_ERROR)throw Error('Core failed its first render');
      backup?.remove();
      backup=null;
      canvas.style.opacity='';
      canvas.dataset.renderer='webgl';
    } catch(error) {
      console.warn('Using Canvas for the core.',error);
      fallback();
    }
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
  canvas.addEventListener('webglcontextrestored',startGL);
  resize();
  update(performance.now(),0);
  startGL();
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);observer.observe(scope);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()}).observe(canvas);
  document.addEventListener('visibilitychange',restart);
  reduced.addEventListener('change',restart);
  window.addEventListener('resize',resize);
  restart();
})();
