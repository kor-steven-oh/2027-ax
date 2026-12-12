"use strict";
// The flat and machined marks share the same paths. Cache their signed distances
// in object space so camera moves never resample the previous video frame.
function metalStudio() {
  const surface=document.createElement('canvas');
  surface.width=W;surface.height=H;
  const gl=surface.getContext("webgl2",{alpha:false,antialias:false,preserveDrawingBuffer:true});
  if(!gl?.getExtension("EXT_color_buffer_float") || !gl.getExtension("OES_texture_float_linear"))
    throw Error("The offline renderer requires WebGL 2 with linear float textures.");
  const vertex=`#version 300 es
    void main() {
      vec2 p = vec2((gl_VertexID<<1)&2,gl_VertexID&2);
      gl_Position=vec4(p*2.-1.,0.,1.);
    }`;
  function program(fragment) {
    const p=gl.createProgram();
    for (const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader=gl.createShader(kind);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(p,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);
    return p;
  }
  function field(contours,width,height) {
    const lines=contours.flatMap(points=>points.map((v,i)=>[...v,...points[(i+1)%points.length]]));
    const p=program(`#version 300 es
      precision highp float;
      out float distanceToEdge;
      const vec4 edges[${lines.length}]=vec4[](${lines.map(edge=>'vec4('+edge.join(',')+')').join(',')});
      void main() {
        vec2 p=(gl_FragCoord.xy/vec2(4096.,1536.)-.5)*vec2(5.,1.875)*vec2(1.,-1.)*${height}.+vec2(${width/2}.,${height/2}.);
        float d=1e6,s=1.;
        for(int i=0;i<${lines.length};i++) {
          vec2 a=edges[i].xy,b=edges[i].zw,v=b-a,l=p-a;
          vec2 r=l-v*clamp(dot(l,v)/dot(v,v),0.,1.);
          d=min(d,dot(r,r));
          bvec3 test=bvec3(p.y>=a.y,p.y<b.y,v.x*l.y>v.y*l.x);
          if(all(test)||all(not(test)))s=-s;
        }
        distanceToEdge=s*sqrt(d)/${height}.;
      }`);
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.R32F,4096,1536,0,gl.RED,gl.FLOAT,null);
    for (const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
    for (const key of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,key,gl.LINEAR);
    const fbo=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error("Distance texture unavailable");
    gl.viewport(0,0,4096,1536);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.deleteProgram(p);gl.deleteFramebuffer(fbo);
    return tex;
  }
  const p=program(`#version 300 es
    precision highp float;
    uniform highp sampler2D fieldTex;
    uniform vec4 camera;
    uniform vec4 light;
    uniform vec2 target;
    out vec4 fragColor;
    bool isAX;
    float radius,thickness;
    mat2 rot(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
    float cut(vec2 p) {
      vec2 b=clamp(p,vec2(-2.49,-.93),vec2(2.49,.93));
      return textureLod(fieldTex,b/vec2(5.,1.875)+.5,0.).r+length(p-b);
    }
    float dist(vec3 p) {
      vec2 d=vec2(cut(p.xy),abs(p.z)-thickness)+radius;
      return length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
    }
    vec3 normal(vec3 p) {
      vec2 e=vec2(.0011,0.);
      return normalize(vec3(dist(p+e.xyy)-dist(p-e.xyy),dist(p+e.yxy)-dist(p-e.yxy),dist(p+e.yyx)-dist(p-e.yyx)));
    }
    float noise(vec2 p) {
      vec3 n=fract(p.xyx*vec3(.1031,.103,.0973));
      n+=dot(n,n.yzx+33.33);
      return fract((n.x+n.y)*n.z);
    }
    float strip(float x,float width,float feather) {
      return 1.-smoothstep(width-feather,width+feather,abs(x));
    }
    // Rectangular softboxes, black flags and a narrow coloured strip light.
    vec3 reflection(vec3 r,vec3 pos,float blur) {
      r.xz=rot(light.x*.62)*r.xz;
      float x=r.x+.34*pos.x+.23*r.y;
      float y=r.y+.24*pos.y+.46*r.x-.12*pos.x;
      float l=.055+.14*(.5+.5*r.y);
      l+=.72*strip(y-.37,.18,.18+blur);
      l+=.85*strip(y-.56,.017,.013+blur);
      l+=.48*strip(y+.49,.075,.068+blur);
      l+=.36*strip(y+.26,.032,.03+blur);
      l+=.94*strip(x-.66,.13,.035+blur);
      l+=.77*strip(x+.93,.115,.035+blur);
      l*=1.-.89*strip(y+.05,.081,.029+blur);
      l*=1.-.92*strip(x+.45,.117,.052+blur);
      l+=.64*strip(y+.148,.008,.006+blur);
      vec3 cold=isAX?vec3(.80,.86,1.05):vec3(.94,.976,1.);
      vec3 key=isAX?vec3(.31,.135,1.):vec3(.60,.95,.08);
      vec3 c=l*cold;
      c+=vec3(.055,.045,.03)*max(0.,r.y);
      c+=key*(.62*strip(y+.70,.135,.105+blur)+.25*strip(x+.26,.042,.04+blur));
      c+=key*(isAX?.78:.32)*max(0.,-r.z)*(.35+.65*abs(r.x));
      return c;
    }
    vec3 studio(vec2 uv) {
      float k=exp(-2.4*dot(uv-vec2(.33,.12),uv-vec2(.33,.12)));
      float b=exp(-6.*dot(uv-vec2(-.45,-.34),uv-vec2(-.45,-.34)));
      return isAX ? vec3(.012,.009,.038)+vec3(.102,.065,.32)*k+vec3(.045,.025,.16)*b :
        vec3(.022,.029,.033)+vec3(.080,.10,.104)*k+vec3(.045,.048,.042)*b;
    }
    vec3 turn(vec3 p) {
      p.xy=rot(camera.w)*p.xy;
      p.yz=rot(camera.z)*p.yz;
      p.xz=rot(camera.y)*p.xz;
      return p;
    }
    vec3 render(vec2 uv) {
      vec3 center=vec3(target,0.);
      vec3 eye=turn(vec3(0.,0.,4.25/camera.x))+center;
      vec3 ray=turn(normalize(vec3(uv,-4.25)));
      vec3 size=vec3(isAX?1.083:2.065,.502,thickness+.003);
      vec3 near=(-size-eye)/ray,far=(size-eye)/ray;
      vec3 lo=min(near,far),hi=max(near,far);
      float start=max(max(lo.x,lo.y),lo.z),stop=min(min(hi.x,hi.y),hi.z);
      vec3 back=studio(uv);
      if(start>stop)return back;
      vec3 pos=eye+start*ray;
      float travel=0.,d=1.;
      for(int i=0;i<72;i++){
        d=dist(pos);
        if(d<.00026)break;
        travel+=d*.91;
        if(travel>stop-start)return back;
        pos=eye+(start+travel)*ray;
      }
      if(d>.001)return back;
      vec3 n=normal(pos);
      vec3 ref=reflect(ray,n);
      float face=smoothstep(.76,1.,abs(n.z));
      float f=pow(1.-clamp(dot(-ray,n),0.,1.),3.);
      float ao=1.;
      for(int j=1;j<=4;j++) {
        float u=float(j)*.06;
        ao-=.20*clamp(1.-dist(pos+n*u)/u,0.,1.);
      }
      vec3 c=reflection(ref,pos,mix(.009,.075,face));
      // A second bounce picks up the opposing wall in the counters.
      if(face<.98){
        float t=.008;
        for(int j=0;j<21;j++){
          vec3 b=pos+n*.003+ref*t;
          if(abs(b.z)>thickness+.002 || t>1.25)break;
          float dd=dist(b);
          if(dd<.0012){
            c=mix(c,reflection(reflect(ref,normal(b)),b,.13)*.63,.68);
            break;
          }
          t+=dd;
        }
      }
      float brush=noise(floor(vec2(pos.x*9.+pos.y*24.,pos.y*1530.)))-.5;
      float rim=strip(cut(pos.xy)+radius+.006,.002,.0018);
      c=mix(c,c*.81+vec3(.15,.15,.165),face);
      c*=ao*(.80+.20*face)+.11*f;
      c+=.075*f+.045*brush+.08*rim*face;
      if(isAX){
        vec3 blue=vec3(.125,.052,.95)*(.23+1.35*c.b)+vec3(.8,.71,1.)*pow(max(c.b-.38,0.),2.);
        c=mix(c,blue,light.z);
        c+=vec3(.22,.10,.75)*pow(1.-face,2.)*.20;
      }else if(pos.x>-.99 && pos.x<-.62 && pos.y<-.21){
        c=vec3(.64,.925,.054)*(.65+.38*face)+c*vec3(.28,.26,.10);
      }
      c+=vec3(.43,.43,.49)*strip(pos.x+.42*pos.y-light.w,.035,.12);
      return c;
    }
    void main(){
      isAX=light.y>.5;
      radius=isAX?.029:.018;
      thickness=isAX?.186:.128;
      vec2 uv=(gl_FragCoord.xy-vec2(960.,540.))/1080.;
      vec3 c=render(uv+vec2(-.375,-.125)/1080.);
      c+=render(uv+vec2(.375,.125)/1080.);
      c+=render(uv+vec2(-.125,.375)/1080.);
      c+=render(uv+vec2(.125,-.375)/1080.);
      c=c*.25+(noise(gl_FragCoord.xy)-.5)*.014;
      fragColor=vec4(c,1.);
    }`);
  const fields={};
  return function renderMetal(isAX,size,ry,rx,rz,phase,blue=0,flash=5,dx=0,dy=0) {
    if(!fields[+isAX])fields[+isAX]=isAX?field(ax,242,112):field(slsi,264,64);
    gl.viewport(0,0,W,H);gl.useProgram(p);
    gl.bindTexture(gl.TEXTURE_2D,fields[+isAX]);
    gl.uniform4f(gl.getUniformLocation(p,"camera"),size,ry,rx,rz);
    gl.uniform4f(gl.getUniformLocation(p,"light"),phase,+isAX,blue,flash);
    gl.uniform2f(gl.getUniformLocation(p,"target"),dx,dy);
    gl.drawArrays(gl.TRIANGLES,0,3);
    ctx.drawImage(surface,0,0,W,H);
  };
}
let renderer;
function metal(...args) {
  renderer ??= metalStudio();
  renderer(...args);
}
