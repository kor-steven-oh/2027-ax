"use strict";
const ultraviolet="#7154ff", snow="#f7f5ff", obsidian="#0b0913";
const identityCuts = [50,72,83,94,104,118,128,140,153,166,192,212,224,249,298,318,342,369,400,478];
function identity(t) {
  const f=Math.round(t*60);
  const shot=identityCuts.findLastIndex(k=>k<=f);
  if(f<50) {
    const q=f/50, pull=move(q,.58,1.05);
    metal(true,.534-.038*q-.345*pull,.34-.25*q-.11*pull,-.30+.15*q+.15*pull,
      -.09+.08*q,.62+.9*q,.16+.29*q,3.2*q-1.55);
    alpha(1-smooth(q,.42,.68),()=>{
      label("S.LSI",83,88,25,snow);
      label("AX CHALLENGE",1837,88,23,snow,"right");
      label("IDENTITY IN REVERSE",83,1010,23,snow);
      label("2027",1837,1010,23,snow,"right");
    });
  } else if(f<166 || f>=298 && f<342 || f>=369) {
    const a=identityCuts[shot],b=identityCuts[shot+1],u=(f-a)/(b-a);
    const shots=["glass","books","cloth","journal","stationery","showroom","acrylic","facade","glass"];
    const key=f<166 ? shots[shot] : f<318?"stationery":f<342?"acrylic":f<400?"glass":"device";
    const pass=key==="device"?0:(f<72 || f>=298?smooth(u,.07,.98):smooth((f-72)%23,0,22));
    const z=key==="device"?1.03+.17*(1-out(u))+.037*u:
      f>=369?1.42-.35*out(u)+.09*smooth(u,.68,1):
      f<72?1.06+.25*u:1.12+.097*Math.sin((f-72)*.07);
    const coverage=f<72||f>=298?.32:.27;
    function exposure(negative) {
      at(X,Y,z,0,()=>printSurface(key,negative,u,t));
    }
    exposure(false);
    if(pass>0 && pass<1) {
      // One travelling strip of negative film. Both exposures use the same lens.
      const left=mix(-W*coverage-340,W+340,pass),w=W*coverage;
      ctx.save();ctx.translate(left,0);ctx.transform(1,0,-.25,1,0,0);
      ctx.beginPath();ctx.rect(0,0,w,H);ctx.clip();
      ctx.transform(1,0,.25,1,0,0);ctx.translate(-left,0);
      exposure(true);ctx.restore();
      line(left+w,0,left+w-270,H,"#e4dfff",2);
    }
    finish(.018);
  } else if(f<212 || f>=342) {
    const late=f>=342, u=late?(f-342)/27:(f-166)/46;
    const inv=late || f>=192;
    const base=inv?"#140d36":"#deddea", color=inv?snow:obsidian;
    bg(base);
    const p=late ? 1-u : u;
    const width=late?mix(915,378,out(u)):mix(349,1024,out(u));
    const s=width/242, x=X-width/2, y=Y-56*s;
    const trace=inv?"#8773fa":"#8275ad";
    alpha(.34,()=>{
      for (const v of [0,43,61,82,119,156,178,200,242]) line(x+v*s,0,x+v*s,H,trace);
      for (const v of [0,32,55,65,91,112]) line(0,y+v*s,W,y+v*s,trace);
      dot(X,Y,Math.hypot(width/2,56*s),trace,1.8);
      dot(X,Y,56*s,trace,1.8);
    });
    const sweep=late ? -u*2.2 : u*2.8;
    for (let j=20;j>0;j--) {
      const v=j/20, depth=late?Math.sin(Math.PI*u):Math.sin(Math.PI*p);
      const a=sweep+v*1.4;
      alpha(.20+.63*(1-v),()=>logo(X+v*220*depth*Math.cos(a),Y+v*180*depth*Math.sin(a),width,inv?"#967bff":ultraviolet,2));
    }
    const k=move(u,.18,.9);
    logo(X,Y,width,color,2.4);
    mask(x-1,y-1,width*k+2,112*s+2,()=>logo(X,Y,width,inv?snow:ultraviolet));
    for(const [i,j] of ax[0])dot(x+i*s,y+j*s,4,inv?"#a091ff":obsidian);
    for(const [i,j] of [[83,82],[1837,82],[83,998],[1837,998]])cross(i,j,color,12,2);
    label("S.LSI    /    AX",127,90,22,color);
    label(late?"02    EXPOSURE":"01    STRUCTURE",1793,90,22,color,"right");
    label("242 × 112",127,1006,22,color);
    label("IDENTITY IN REVERSE",1793,1006,22,color,"right");
    finish(.037);
  } else if(f<249) {
    const u=(f-212)/37;
    if(f<224)metal(true,2.45-.45*u,-.55,.67-.23*u,-.41,.28+u,.12,5,-.51,.04-.32*u);
    else metal(true,1.94-.44*u,.61-.07*u,.41,.23-.18*u,1.3+u,.95-.32*u,4,.08+.34*u,.13-.32*u);
  } else {
    const u=(f-249)/49, q=out(u);
    metal(true,mix(1.07,.435,q)-.028*u,.62-.87*q,-.49+.67*q,.28-.20*q,
          -.62+2.58*u,.76-.7*smooth(u,.04,.75),3.2*u-1.6);
  }
}
function printSurface(id,neg,u,t) {
  const im=photos[id], w=im.naturalWidth, h=im.naturalHeight/2;
  const white=neg?"#0c0911":snow,black=neg?snow:obsidian;
  const ink=neg?"#191724":"#e6dfff";
  // All centre points are in the physical print plane, before the camera move.
  const [px,py,k,transform]=({
    glass:[960,540,1,[1,0,0,1]],
    books:[863,540,1.25,[1,-.19,0,1]],
    journal:[935,508,1.10,[.938,-.347,.71,.7]],
    cloth:[998,540,1.08,[1,-.06,-.035,1]],
    stationery:[919,446,1.24,[.929,-.370,.66,.75]],
    acrylic:[1016,422,1.29,[.920,-.391,.79,.53]],
    facade:[960,540,1,[1,0,0,1]],
    showroom:[960,540,1,[1,0,0,1]],
    device:[1024,510,1.14,[1,-.15,-.255,1]]
  })[id];
  ctx.scale(k,k);
  ctx.drawImage(im,0,neg?h:0,w,h,-px,-py,W,H);
  ctx.transform(...transform,0,0);
  if(id==="glass") {
    label("S.LSI",-175,-342,23,ink);
    label("2027",175,-342,22,ink,"right");
    line(-175,-311,175,-311,ink,1.5);
    label("AX CHALLENGE",-175,-278,16,ink);
    for(let j=0;j<42;j++)rect(-173+j*4,133,1+(j*11%3),24,ink);
    label("01",175,156,24,ink,"right");
    logo(0,0,334,ink);
    const x=mix(-460,440,u);
    rect(-214,-426,444,707,gradient(x-130,0,x+130,75,"#edeaff00","#f1e9ff23","#ffffff00"));
  } else if(id==="books") {
    logo(0,0,276,black);
    label("S.LSI",-136,-260,23,black);
    label("01",132,-260,23,black,"right");
    type("Change",285,-185,62,black);
    type("Innovation",285,-118,57,black);
    label("FIELD NOTES",285,254,18,black);
    logo(795,-245,214,white);
  } else if(id==="cloth") {
    alpha(.83,()=>logo(0,0,364,ink));
  } else if(id==="stationery"||id==="journal") {
    const ribbon=id==="journal";
    logo(0,0,ribbon?293:286,white);
    if(!ribbon) {
      label("S.LSI   /   AX CHALLENGE",-180,-120,15,white);
      line(-179,109,174,109,white,1.2);
      label("MISSION SERIES",-180,137,14,white);label("01",174,137,14,white,"right");
    } else type("Field Notes",-366,303,78,white);
  } else if(id==="acrylic") {
    alpha(.27,()=>logo(-32,37,310,black));
    logo(0,0,310,white);
    line(215,-66,426,-66,ink);
    label("S.LSI   /   AX",216,-30,19,white);
  } else if(id==="facade"||id==="showroom") {
    ctx.shadowColor="#8164ffb0";ctx.shadowBlur=23;
    logo(0,0,id==="facade"?396:336,white);
    ctx.shadowBlur=0;
    if(id==="facade") {
      label("S.LSI",-728,10,28,white);label("CHALLENGE",728,10,28,white,"right");
      for(let i=-194;i<=194;i+=5)line(i,-94,i,94,"#02010a55",1);
    } else {
      label("S.LSI",-280,-99,17,white);label("2027",280,-99,17,white,"right");
    }
  } else {
    const fill=gradient(-175,165,160,336,"#9584ff","#5033ff","#432bd2");
    label("S.LSI",-176,-281,25,snow);
    label("03 / 05",176,-281,20,snow,"right");
    for(let i=0;i<5;i++)rect(-176+i*72,-248,63,6,i<3?"#978bff":"#343144");
    logo(0,-67,314,snow);
    type("AX Challenge",0,84,54,snow,{align:"center",face:grotesk});
    type("Mission Dashboard",0,132,32,"#beb4ee",{align:"center",weight:400,face:grotesk,sp:-.025});
    for(let j=0;j<34;j++) {
      const h=(65+45*Math.sin(j*.23+t*4))*go(u,j*.005,.58+j*.005);
      rect(-169+10*j,302-h,7,h,fill);
    }
    line(-172,310,166,310,"#6151ce",1.6);
    label("AI WORKFLOW",-168,348,17,snow);label("03",163,348,17,snow,"right");
  }
}
