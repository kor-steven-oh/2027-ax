'use strict';

function createCoreGL(gl) {
  const common = `#version 300 es
  precision highp float;
  precision highp int;
  const float TAU = 6.283185307;
  const float view = 1.38;
  uniform float time, flow, zoom, level, flash, wave, size;
  uniform vec2 drag;
  uniform vec4 mode; // processing, success, alert, listening
  uniform vec4 plane[5]; // radius, inclination, roll, elevation
  uniform float speak;
  mat2 rot(float a) {
    float c=cos(a), s=sin(a);
    return mat2(c,s,-s,c);
  }
  vec3 orient(vec3 p) {
    p.xz=rot(drag.x)*p.xz;
    p.yz=rot(drag.y)*p.yz;
    return p;
  }
  vec2 project(vec3 p) {
    return p.xy*(zoom/view)/(1.-.165*p.z);
  }
  float transmission(vec3 p) {
    float d=length(project(p))*view/zoom;
    return .13+.87*max(smoothstep(.17,.26,d),smoothstep(-.09,.15,p.z));
  }
  float bell(float x) {return exp(-x*x);}
  float ripple(float radius) {return bell((radius-wave)*10.);}
  float signal(float a) {
    return .48*sin(7.*a-3.*time)+.31*sin(13.*a+4.7*time)+.21*sin(23.*a-6.4*time);
  }
  vec3 orbit(int i, float a, float dr, float dz) {
    vec4 ring=plane[i];
    float r=ring.x+dr;
    r+=.018*ripple(r)+(.017+.035*level)*signal(a)*mode.w;
    vec3 p=vec3(r*cos(a),r*sin(a),dz);
    p.yz=rot(ring.y)*p.yz;
    p.y+=ring.w;
    p.xy=rot(ring.z)*p.xy;
    return orient(p);
  }
  float speed(int i) {
    return (i%2==0?1.:-1.)*(.27+.105*float(i));
  }
  float random(uint n) {
    n^=n>>16;
    n*=0x7feb352du;
    n^=n>>15;
    n*=0x846ca68bu;
    return float(n^(n>>16))/4294967295.;
  }
  vec3 light(float heat) {
    return mix(vec3(1.,.184,.012), vec3(1.,.854,.54),heat);
  }
  `;

  const quad = `
  out vec2 uv;
  void main() {
    uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
    gl_Position=vec4(uv*2.-1.,0.,1.);
  }`;

  function program(vertex, fragment) {
    const p=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,common+source);
      gl.compileShader(shader);
      gl.attachShader(p,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p,gl.LINK_STATUS)) {
      throw Error(gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join('\n')+gl.getProgramInfoLog(p));
    }
    const u={};
    for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++) {
      const {name}=gl.getActiveUniform(p,i);
      u[name.replace('[0]','')]=gl.getUniformLocation(p,name);
    }
    return f=>{
      gl.useProgram(p);
      for(const key of ['time','flow','zoom','level','flash','wave','speak']) {
        if (u[key]) gl.uniform1f(u[key],f[key]);
      }
      if (u.size) gl.uniform1f(u.size,gl.drawingBufferWidth);
      if (u.plane) gl.uniform4fv(u.plane,f.plane);
      if (u.bands) gl.uniform1fv(u.bands,f.bands);
      if (u.drag) gl.uniform2fv(u.drag,f.drag);
      if (u.mode) gl.uniform4fv(u.mode,f.mode);
    };
  }

  // Continuous strips keep moving subpixel engravings stable even at glancing angles.
  const rings=program(`
    out vec4 v;
    out float visibility;
    flat out int id;
    void main(){
      int i=gl_InstanceID;
      id=i;
      float a=TAU*float(gl_VertexID/2)/512.;
      float edge=float(gl_VertexID%2)*2.-1.;
      vec3 p=orbit(i,a,0.,0.);
      visibility=transmission(p);
      vec2 pos=project(p);
      vec2 tangent=normalize(project(orbit(i,a+.002,0.,0.))-pos);
      vec2 outward=vec2(tangent.y,-tangent.x);
      vec2 face=project(orbit(i,a,.03,.012))-pos;
      float w=abs(dot(face,outward));
      float width=(i==0?.75:i==2?1.23:i==3?.62:1.)*w+.005;
      pos+=edge*outward*width*1.65;
      gl_Position=vec4(pos,0.,1.);
      v=vec4(a,edge,p.z,width);
    }`,`
    in vec4 v;
    in float visibility;
    flat in int id;
    out vec4 color;
    float line(float x,float thickness){
      float px=max(fwidth(x)*.58,.005);
      return min(1.,thickness/px)*(1.-smoothstep(max(thickness-px,0.),thickness+px,abs(x)));
    }
    float segment(float phase,float duty) {
      float aa=clamp(fwidth(phase)*.55,.0005,.45);
      return 1.-smoothstep(duty-aa,duty+aa,abs(fract(phase)-.5)*2.);
    }
    void main() {
      float i=float(id);
      float a=v.x;
      float x=v.y;
      float z=v.z;
      float t=(a-speed(id)*flow)/TAU+i*.324;
      float h=fract(t*(id==0?3.:2.));
      float sweep=exp(-9.*h)*smoothstep(0.,.017,h);
      float glint=bell((h-.02)*80.);
      float mask=segment(t*(id==4?6.:4.),.82);
      float blocks=segment(t*32.,.88);
      float marks=segment(t*160.,.24);
      float bright=.45+.55*pow(.5+.5*cos(a*3.+i+time*.6),3.);
      float glow=bright+.8*sweep+1.7*glint;
      float nearSide=smoothstep(-.85,.8,z);
      float face=smoothstep(.004,.026,v.w);
      float shade=(.214+1.28*nearSide)*(.79+.57*face);
      float body=(1.-smoothstep(.3,.34,abs(x)))*blocks*mask;
      float ticks=step(-.24,x)*step(x,.21)*marks*mask;
      float trace=line(x+.34,.052)*(.48+.52*mask)+line(x-.34,.026)*mask;
      float inner=line(x+.72,.022)*segment(t*8.,.77);
      float rail=line(x-.67,.042)*segment(t*56.,.66);
      float strip=segment(t*12.,.52)*line(x-.1,.13);
      float cut=1.-segment(t*4.,.96);
      vec3 c=light(.035)*(.47*body+.21*strip+.085*bell(x*2.3))*face;
      c+=light(.44)*(.62*ticks*face+.55*rail+.65*inner+1.13*trace);
      c+=light(.8)*(line(x+.12,.044)*sweep*1.7+cut*line(x,.5)*.28);
      c*=shade*glow*(id==0?.75:1.);
      c+=light(.44+.35*glint)*bell(x*2.)*(.28*sweep+.68*glint);
      color=vec4(c*visibility*(1.+flash*.38+ripple(plane[id].x)*.64),1.);
    }`);

  const particles=program(`
    out vec3 emission;
    out float focus;
    void main(){
      int id=gl_VertexID;
      uint n=uint(id)*7u+38u;
      float u=random(n),v=random(n+1u),w=random(n+2u),k=random(n+3u);
      float a=u*TAU;
      float b=v*2.-1.;
      float gain=.21+.79*k;
      float heat=.135+.74*random(n+4u);
      float radius=.0017+.0031*pow(w,4.);
      vec3 p;
      if(id<10400) {
        // Latitude currents travel over the shell; polar vortices turn at different rates.
        float lat=asin(b);
        float az=a+flow*(.11+.13*b)+.24*sin(4.*lat+.33*flow);
        float ridge=sin(az*3.+lat*7.-flow*.44);
        float r=.955+.037*ridge+.024*sin(7.*az+lat*4.+flow*.49);
        r+=.057*(w-.5)+.026*mode.z*sin(a*32.+time*3.);
        r-=mode.x*(.13+.11*cos(az*3.+flow));
        r+=mode.w*(.015+.058*level)*signal(az*2.);
        r+=.026*ripple(r);
        lat+=.046*sin(az*3.+flow*.55+lat*4.)+.022*sin(az*7.-flow);
        p=r*vec3(cos(lat)*cos(az),sin(lat),cos(lat)*sin(az));
        p.xy=rot(.42+.28*sin(.24*flow))*p.xy;
        p=orient(p);
        gain*=.235+.61*pow(.5+.5*ridge,3.);
        radius*=.93;
      } else if(id<15400) {
        int j=id%5;
        float spin=speed(j)*flow;
        float phase=a+spin*(.86+.34*k);
        float spread=.012+.068*pow(w,4.);
        p=orbit(j,phase,b*spread,spread*(random(n+5u)-.5));
        float tail=pow(.5+.5*cos(2.*(phase-1.43*spin)+float(j)),7.);
        gain*=.48+tail*1.4;
        heat+=.12;
      } else {
        float r=.24+.95*pow(v,.6);
        float travel=fract(v+.16*flow);
        if(id<16600) {
          r=.17+.74*mix(travel,1.-travel,mode.x);
          gain*=sin(travel*3.14159)*.93;
          a+=flow*.12+travel*.36;
        } else {
          a+=flow*(.11+.06*k);
          gain*=.83;
          radius*=1.+1.4*pow(k,13.);
        }
        float z=random(n+6u)*2.-1.;
        p=r*vec3(cos(a)*sqrt(1.-z*z),z,sin(a)*sqrt(1.-z*z));
        p.yz=rot(.08*flow)*p.yz;
        p=orient(p);
      }
      if(id>=18000) gain*=smoothstep(0.,.085,zoom-.976-.19*float(id-18000)/1000.);
      float depth=smoothstep(-1.,1.,p.z);
      float waveLight=ripple(length(p));
      float flicker=.74+.26*cos(time*(1.7+v*1.2)+u*76.);
      gain*=flicker*(.2+1.44*depth)*(.95+flash*.8+level*.5+waveLight*2.);
      float width=radius*(.68+.67*depth)*zoom*size/view;
      focus=1.+2.21*smoothstep(.68,1.15,p.z)*w;
      float diameter=max(1.15,width);
      gain*=min(1.,width/1.15);
      gl_PointSize=diameter*focus*3.8;
      gl_Position=vec4(project(p),0.,1.);
      emission=light(heat)*gain*1.8*transmission(p);
    }`,`
    in vec3 emission;
    in float focus;
    out vec4 color;
    void main(){
      vec2 p=(gl_PointCoord-.5)*7.6;
      float r2=dot(p,p);
      float lum=exp(-1.48*r2)+.095*exp(-.30*r2);
      color=vec4(emission*lum/pow(focus,1.35),1.);
    }`);

  // Bundles of filaments connect the photosphere to moving points on each orbital plane.
  const field=program(`
    out vec3 radiance;
    out float edge;
    vec3 wire(int id,float s) {
      int j=id%5;
      float i=float(id);
      float k=random(uint(id)+1u);
      if(id<96) {
        float a=i*2.4+flow*speed(j)*.54;
        vec3 p=orbit(j,a,0.,0.)*mix(.18,1.,s);
        p.xy=rot(sin(3.14159*s)*(.34+.22*k+mode.x*.63))*p.xy;
        return p;
      }
      if(id<140) {
        float strand=float(id-96)/44.;
        float phi=s*TAU;
        float r=.85+.10*sin(phi*3.+flow*.42+strand*2.);
        float lat=.65*sin(phi*2.-flow*.27+strand*.74)+.33*(strand-.5);
        lat+=.035*sin(phi*8.+strand*5.-flow*.6);
        lat*=1.-mode.w*.82;
        lat+=signal(phi)*(.065+.21*level)*(speak+mode.w);
        vec3 p=r*vec3(cos(lat)*cos(phi),sin(lat),cos(lat)*sin(phi));
        p.xy=rot(.28*cos(flow*.25))*p.xy;
        return orient(p);
      }
      float angle=speed(j)*flow*(2.5+.8*k)+i*1.6;
      angle-=sign(speed(j))*s*(1.7+k);
      return orbit(j,angle,.061+.029*sin(angle*3.+i+tanh(s)),.048*cos(i+angle*2.));
    }
    void main(){
      int id=gl_InstanceID;
      float s=float(gl_VertexID/2)/160.;
      float k=random(uint(id)+1u);
      vec3 p=wire(id,s);
      vec2 pos=project(p);
      vec2 tangent=normalize(project(wire(id,s+.001))-pos);
      float strength,w=.95;
      if(id<96) {
        float packet=bell((s-fract(flow*.23+k))*16.);
        strength=(.045+.085*k+.64*packet)*(.55+.45*s);
      } else if(id<140) {
        strength=.066+.145*pow(.5+.5*cos(s*TAU*3.+flow+k*.2),6.);
      } else {
        strength=1.08*pow(1.-s,2.5)+4.*bell(s*85.);
        w=1.24+3.*bell(s*64.);
      }
      strength*=(.65+.54*p.z)*(1.+ripple(length(p))*2.+level*.51);
      radiance=light(id<140?.35:.75)*transmission(p)*strength*clamp(size/1030.,.68,1.6);
      edge=float(gl_VertexID%2)*2.-1.;
      pos+=vec2(tangent.y,-tangent.x)*edge*w*2./size;
      gl_Position=vec4(pos,0.,1.);
    }`,`
    in vec3 radiance;
    in float edge;
    out vec4 color;
    void main(){ color=vec4(radiance*bell(edge*2.),1.); }`);

  const nucleus=program(quad,`
    in vec2 uv;
    out vec4 color;
    uniform float bands[32];
    float hash(vec3 p) {
      p=fract(p*.1031);
      p+=dot(p,p.yxz+33.33);
      return fract((p.x+p.y)*p.z);
    }
    float noise(vec3 p) {
      vec3 i=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),
                     mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),
                     mix(hash(i+vec3(0,1,1)),hash(i+1.),f.x),f.y),f.z);
    }
    float fbm(vec3 p) {
      return .55*noise(p)+.27*noise(p*2.04+2.)+.13*noise(p*4.01)+.05*noise(p*8.3);
    }
    void main() {
      vec2 p=(uv*2.-1.)*view/zoom;
      float r=length(p),a=atan(p.y,p.x);
      float power=1.+level*.58+flash*.53;
      float R=.227*(1.+.025*sin(time*1.64)+level*.12+flash*.085);
      float d=r/R;
      float star=exp(-d*3.46);
      vec3 c=light(.12)*(.073*exp(-r*3.8)+1.1*star);
      float streak=bell(p.y*336.)*1.55+bell(p.y*79.)*.21;
      c+=light(.42)*streak*exp(-abs(p.x)*5.5)*power;
      c+=light(.15)*(.021*bell((r-.91)*12.)+.052*ripple(r));
      if ((speak+mode.w)>.002 && r<.5) {
        float az=128.*(a/TAU+.5);
        int bin=int(mod(floor(az),64.));
        float energy=bands[min(bin,63-bin)];
        float length=.013+energy*(.07+.069*speak);
        float y=r-R-.034;
        float dash=bell((fract(az)-.5)*4.1);
        float bar=smoothstep(0.,.006,y)*(1.-smoothstep(length-.004,length,y));
        float tip=bell((y-length)*370.);
        c+=light(.58)*dash*(.77*bar+1.21*tip)*(speak+mode.w);
      }
      if(d<1.56) {
        vec3 pos=vec3(p/R,sqrt(max(0.,1.-d*d)));
        pos.xz=rot(-flow*.31-drag.x)*pos.xz;
        pos.yz=rot(flow*.18-drag.y)*pos.yz;
        float t=flow*.34;
        pos.xy=rot(.48*sin(d*5.-t*.8))*pos.xy;
        float n=fbm(pos*3.+vec3(t,-t,t*.28));
        float v=fbm(pos*6.+n*3.7+vec3(-t,t*.56,-t));
        float arc=pow(1.-abs(v-.5),32.);
        float strand=pow(1.-abs(n-.5),42.);
        float plasma=(.033+arc*.95+strand*.97)*(.31+v*v);
        float shell=bell((d-.994)*62.)+.46*bell((d-.924)*81.);
        float edge=bell((d-1.)*11.)*(.16+.44*n);
        float flames=bell((d-.53-.49*(v-.5))*8.)*(.12+.62*arc);
        float rim=1.-smoothstep(.94,1.02,d);
        float spiral=sin(a*5.-flow*.62+d*11.+n*3.);
        float loops=bell((d-.72-.11*spiral)*65.)+.47*bell((d-.65+.085*spiral)*84.);
        c+=light(.41)*loops*(.15+.7*arc)+light(.29)*plasma*rim+light(.08)*edge;
        c+=light(.68)*(shell*(.76+.65*cos(a*4.+time))+.83*arc*edge);
        c+=light(.26)*flames+light(.94)*(star*.76+3.9*bell(d*4.3));
        c+=light(.89)*bell((d-.26+.18*(n-.5))*25.)*1.58;
      }
      color=vec4(c*power,1.);
    }`);

  // The mip chain integrates light at several physical scales in a single composite pass.
  const compose=program(quad,`
    in vec2 uv;
    uniform sampler2D scene;
    out vec4 color;
    vec3 blur(float lod) {
      vec2 d=vec2(.55,.28)*exp2(lod)/size;
      vec2 e=vec2(-d.y,d.x);
      return .25*(textureLod(scene,uv+d,lod).rgb+textureLod(scene,uv-d,lod).rgb+
                  textureLod(scene,uv+e,lod).rgb+textureLod(scene,uv-e,lod).rgb);
    }
    void main(){
      float l=log2(size/768.);
      vec3 sharp=textureLod(scene,uv,0.).rgb;
      vec3 bloom=blur(max(1.,1.9+l))*.34+blur(3.6+l)*.366+blur(5.6+l)*.315;
      vec3 c=sharp+bloom*vec3(1.,.59,.36);
      c.gb*=vec2(1.+mode.y*.61-mode.z*.64,1.+mode.y*.58-mode.z*.38);
      c=1.-exp(-c*vec3(1.23,1.06,.98));
      c=pow(c,vec3(1.105,1.04,1.02))*(1.-smoothstep(.86,1.,length(uv*2.-1.)));
      color=vec4(c,max(c.r,max(c.g,c.b)));
    }`);

  const buffer=gl.createFramebuffer();
  const hdr=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');
  let side, texture=null;
  return f=>{
    gl.bindFramebuffer(gl.FRAMEBUFFER,buffer);
    if(side!==gl.drawingBufferWidth) {
      side=gl.drawingBufferWidth;
      gl.viewport(0,0,side,side);
      gl.deleteTexture(texture);
      texture=gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,texture);
      gl.texStorage2D(gl.TEXTURE_2D,1+Math.floor(Math.log2(side)),hdr?gl.RGBA16F:gl.RGBA8,side,side);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error('Core framebuffer incomplete');
    }
    gl.disable(gl.BLEND);
    nucleus(f);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE);
    field(f);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,322,150);
    rings(f);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,1026,5);
    particles(f);
    gl.drawArrays(gl.POINTS,0,19000);
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.generateMipmap(gl.TEXTURE_2D);
    compose(f);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}
