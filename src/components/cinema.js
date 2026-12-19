import * as THREE from 'three';
import { createCloth } from './cloth.js';

const vertex = `
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
const common = `
uniform sampler2D art, mask;
uniform vec2 size,origin;
uniform float scale,clockTime,progress;
uniform vec2 mouse;
varying vec2 vUv;
vec2 uvAt(vec2 p){return p/vec2(498.,472.);}
float hash(vec2 a){vec3 p=fract(vec3(a.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 a){
 vec2 i=floor(a), f=fract(a);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float cloud(vec2 p){return .56*noise(p)+.28*noise(p*2.1)+.16*noise(p*4.3);}
vec3 sky(vec2 p){return texture2D(art,uvAt(clamp(p,vec2(53.,13.),vec2(476.,385.)))).rgb;}
`;
const fragment=common+`
uniform bool portraitScene;
void main(){
 float t=clockTime;
 vec2 screen=vec2(vUv.x,1.-vUv.y);
 vec2 p=(screen*size-origin)/scale+vec2(253.,192.);
 vec2 farP=p+mouse*2.;
 float vignette=smoothstep(53.,119.,p.x)*(1.-smoothstep(401.,474.,p.x))*smoothstep(13.,46.,p.y)*(1.-smoothstep(340.,385.,p.y));
 float haze=cloud(vec2(farP.x*.012-t*.028,farP.y*.017));
 float mist=exp(-pow(abs(p.y-285.+haze*25.)*.021,2.));
 vec3 bg=vec3(.018,.039,.062)+vec3(.018,.045,.059)*haze+vec3(.035,.105,.123)*mist*haze;
 float star=hash(floor(farP*.21));
 float spark=(1.-smoothstep(.025,.14,length(fract(farP*.21)-.5)))*step(.982,star);
 // About keeps the sky, stars and lower mountain ridge. Bypass the
 // planetary texture, rim light, lightning and energy beam together.
 if(portraitScene){
   float ridge=vignette*smoothstep(321.,345.,p.y);
   vec3 sceneColor=mix(bg,sky(p)*vec3(.85,1.,1.02),ridge);
   sceneColor+=vec3(.085,.23,.245)*mist*(.12+.32*haze);
   sceneColor+=vec3(.6,.95,.95)*spark*(.5+.4*sin(t*1.25+star*300.))*(1.-smoothstep(289.,319.,p.y));
   gl_FragColor=vec4(sceneColor*(1.-progress*.33),1.);
   return;
 }
 
 // Sample the foreground about the feet. The cloth vertex shader uses the inverse transform.
 vec2 anchor=vec2(253.,309.);
 float closer=1.105+.026*progress;
 p=anchor+(p-anchor-vec2(0.,progress*7.))/closer;
 vec2 delta=farP-vec2(256.,193.);
 float r=length(delta);
 float planet=1.-smoothstep(143.,151.,r);
 vec2 maskVal=texture2D(mask,uvAt(p)).rg;
 float figure=maskVal.g;
 float ground=smoothstep(284.,309.,p.y);
 float theta=0.018*sin(t*.26);
 vec2 spin=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*delta-delta;
 vec2 q=farP+spin*planet;
 vec3 back=sky(q);
 float originalFigure=texture2D(mask,uvAt(q)).g;
 if(originalFigure>.01 && figure<.99){
   float shoulder=smoothstep(202.,243.,q.y);
   vec2 beside=vec2(q.x<246.?213.:294.+shoulder*64.,q.y);
   back=mix(back,sky(beside),originalFigure);
 }
 vec3 plate=mix(back,sky(p),max(ground,figure));
 // Edge light is sampled only against the background around the cloak.
 vec2 halo=(p-vec2(251.,179.))/vec2(58.,77.);
 float light=exp(-dot(halo,halo));
 plate+=vec3(.003,.075,.135)*light*(1.-figure);
 // Replace the narrow exposed area under the lifted cloth using neighbouring
 // planet colour. Remaining portrait and rock layers keep their source pixels.
 if(maskVal.r>.005 && p.x>267.){
   vec2 exposed=vec2(min(375.,p.x+38.),p.y+3.);
   vec3 behind=mix(sky(vec2(exposed.x,226.)),sky(vec2(exposed.x,298.)),smoothstep(232.,294.,p.y));
   plate=mix(plate,behind,maskVal.r*smoothstep(267.,295.,p.x));
 }
 float clearSky=(1.-figure)*(1.-ground);
 vec3 grade=mix(plate,vec3(plate.r*.92,plate.g*.977,plate.b*1.045+.20*plate.g),clearSky);
 vec3 col=mix(bg,grade*vec3(.91,1.,1.025),vignette);
 float atm=exp(-abs(r-151.)*.081);
 float energy=.52+.48*sin(t*1.14+delta.x*.045+delta.y*.052+haze*3.);
 float arc=abs(delta.y+delta.x*.49+24.+22.*(noise(vec2(delta.x*.055,t*.32))-.5)+5.*noise(delta*.18));
 float bolt=exp(-arc*1.25)*pow(max(0.,sin(t*1.7)),10.);
 col+=vec3(.048,.43,.65)*clearSky*(atm*(.18+.13*energy)+planet*(.23*energy*smoothstep(.20,.64,plate.g)+.56*bolt));
 float beam=exp(-abs(delta.x+delta.y*.20)*.022)*smoothstep(120.,172.,-delta.y);
 col+=vec3(.035,.30,.48)*beam*(.5+.3*haze);
 col+=vec3(.057,.205,.39)*mist*clearSky*(.12+.32*haze);
 col+=vec3(.6,.95,.95)*spark*(.5+.4*sin(t*1.25+star*300.))*(1.-ground)*(1.-figure);
 col*=1.-progress*.33;
 gl_FragColor=vec4(col,1.);
}
`;
// Mask paths are traced against the user's source frame. Each channel identifies
// a separate material for compositing, with no change to the source file.
function materialMask(){
 const map=document.createElement('canvas');map.width=498;map.height=472;
 const g=map.getContext('2d');
 g.fillStyle='#000';g.fillRect(0,0,498,472);
 g.fillStyle='#0f0';
 g.fill(new Path2D('M217 312L226 238Q214 241 219 217L227 193L225 168L243 158Q240 135 251 134Q260 132 262 159L278 169L289 233L296 301L282 315Z'));
 g.fillStyle='#ff0';
 g.fill(new Path2D('M232 166L251 158L270 167Q262 189 276 218L288 235Q299 241 315 230Q319 228 325 237L338 247Q346 247 354 263Q344 254 337 264Q322 262 322 277Q325 283 339 275Q330 288 314 288L322 299L312 298L298 308L288 306L280 300L274 311L251 311L229 307L232 240L234 199Z'));
 const tex=new THREE.CanvasTexture(map);tex.flipY=false;tex.generateMipmaps=false;tex.minFilter=THREE.LinearFilter;return tex;
}
const clothVS=`
uniform vec2 size,origin;
uniform float scale,progress;
attribute vec3 original;
varying vec2 vUv;
varying float fold;
void main(){
 vUv=original.xy/vec2(498.,472.);
 vec2 anchor=vec2(253.,309.);
 vec2 actor=anchor+(position.xy-anchor)*(1.105+.026*progress)+vec2(0.,progress*7.);
 vec2 xy=(actor-vec2(253.,192.))*scale+origin;
 gl_Position=vec4(xy/size*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
 fold=position.z;
}`;
const clothFS=common+`
varying float fold;
void main(){
 float alpha=texture2D(mask,vUv).r;
 if(alpha<.015)discard;
 vec3 c=texture2D(art,vUv).rgb;
 float light=clamp(dFdy(fold)*scale,-1.,1.);
 c*=1.+light*.34;
 c+=vec3(.003,.05,.044)*max(0.,light);
 c*=1.-progress*.33;
 gl_FragColor=vec4(c,alpha);
}`;

export function createHeroScene(canvas,{paused=false}={}){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);
 camera.position.z=1;
 const compact=matchMedia('(pointer:coarse)').matches || window.innerWidth<760 || (navigator.hardwareConcurrency||8)<=4;
 let ratio=1,scrollUntil=0;
 const uniforms={portraitScene:{value:false},size:{value:new THREE.Vector2()},origin:{value:new THREE.Vector2()},mouse:{value:new THREE.Vector2()},scale:{value:1},clockTime:{value:0},progress:{value:0},mask:{value:materialMask()},art:{value:null}};
 let disposed=false,ready=false,lost=false,raf=0,previous=0,elapsed=0,acc=0,slow=0;
 const pointer=new THREE.Vector2();
 let visible=true;
 const scrollCamera={zoom:0};
 const focus=window.gsap?.quickTo(scrollCamera,'zoom',{duration:.7,ease:'power2.out'});
 function trackScroll(){
   if(!visible||paused||document.hidden)return;
   if(cape.visible)scrollUntil=performance.now()+120;
   focus?.(Math.min(1,Math.max(0,scrollY/innerHeight)));
 }
 function add(geometry,vs,fs,order,points=false){
   const mat=new THREE.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,depthTest:false,depthWrite:false,transparent:order>0,side:THREE.DoubleSide});
   const mesh=points?new THREE.Points(geometry,mat):new THREE.Mesh(geometry,mat);
   mesh.renderOrder=order;mesh.frustumCulled=false;scene.add(mesh);return mesh;
 }
 add(new THREE.PlaneGeometry(2,2),vertex,fragment,0);
 const cloth=createCloth(compact?20:32,compact?18:26);
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('original',new THREE.BufferAttribute(cloth.rest,3));
 geo.setAttribute('position',new THREE.BufferAttribute(cloth.pos,3).setUsage(THREE.DynamicDrawUsage));
 geo.setIndex(cloth.faces);
 const cape=add(geo,clothVS,clothFS,1);
 const dust=new THREE.BufferGeometry();
 const seed=new Float32Array((compact?48:128)*3);
 for(let i=0;i<seed.length;i++)seed[i]=(Math.sin(i*134.37+1)*4443.27%1+1)%1;
 dust.setAttribute('position',new THREE.BufferAttribute(seed,3));
 add(dust,`uniform float clockTime;uniform vec2 mouse; varying float opacity;
 void main(){float z=position.z; vec2 p=position.xy; p.y=fract(p.y+clockTime*(.004+z*.009));
 p.x+=sin(clockTime*.3+z*42.)*.013;p+=mouse*z*.009;
 gl_Position=vec4(p*2.-1.,0.,1.);gl_PointSize=1.+3.2*z;opacity=(.3+.22*sin(clockTime+position.x*130.))*z;}`,
 `varying float opacity;void main(){gl_FragColor=vec4(.47,1.,.91,(1.-smoothstep(.09,.5,length(gl_PointCoord-.5)))*opacity);}`,2,true);
 // Read the still layer only when the frame changes. This also keeps a paused
 // scene aligned with the next page without restarting the cloth simulation.
 const frame={x:0,y:0,scale:1};
 function reframe(){
   if(canvas.parentElement.hasAttribute('data-world'))return;
   uniforms.portraitScene.value=canvas.parentElement.hasAttribute('data-portrait');
   cape.visible=!uniforms.portraitScene.value;
   const still=canvas.previousElementSibling.getBoundingClientRect();
   // The still and canvas share a translation, so their relative origin stays stable.
   const bounds=canvas.getBoundingClientRect();
   frame.x=still.left-bounds.left+still.width*.508;
   frame.y=still.top-bounds.top+still.height*.4068;
   frame.scale=still.width/498;
   if(ready&&!lost&&!disposed)draw(0);
 }
 function fitBuffer(){
   const {x:w,y:h}=uniforms.size.value;
   const budget=cape.visible?(compact?430000:1100000):(compact?980000:2550000);
   const density=Math.min(compact?1:1.35,window.devicePixelRatio||1,Math.sqrt(budget/(w*h)));
   const quality=cape.visible?ratio:1;
   renderer.setSize(Math.round(w*density*quality),Math.round(h*density*quality),false);
 }
 function resize(){
   if(canvas.parentElement.hasAttribute('data-world'))return;
   cape.visible=!canvas.parentElement.hasAttribute('data-portrait');
   uniforms.size.value.set(canvas.clientWidth||innerWidth,canvas.clientHeight||innerHeight);
   fitBuffer();
   reframe();
 }
 function draw(dt){
   const h=uniforms.size.value.y;
   const pan=uniforms.mouse.value;
   pan.lerp(pointer,1-Math.exp(-4*dt));
   const goal=focus?scrollCamera.zoom:Math.min(1,Math.max(0,scrollY/h));
   uniforms.progress.value+=(goal-uniforms.progress.value)*(1-Math.exp(-7*dt));
   // Keep the mountain layer aligned with the fixed About portrait.
   uniforms.scale.value=frame.scale;
   if(cape.visible){
     uniforms.origin.value.set(frame.x+pan.x*8,frame.y+pan.y*6);
   }else{
     uniforms.origin.value.set(frame.x,frame.y);
   }
   uniforms.clockTime.value=elapsed;
   if(cape.visible){
     acc+=dt;
     while(acc>=1/60){cloth.step(elapsed-acc);acc-=1/60;}
     geo.attributes.position.needsUpdate=true;
   }
   renderer.render(scene,camera);
 }
 function loop(now){
   raf=0;
   if(disposed||paused||lost||document.hidden||!ready)return;
   // Scroll translation stays at display speed even when the GPU falls behind.
   const limited=compact||now<scrollUntil||(cape.visible&&ratio<.8);
   const ms=previous?now-previous:(limited?1000/30:1000/60);
   const minFrame=now<scrollUntil&&ratio<=.62?62:limited?31:15.6;
   if(!previous||ms>=minFrame){
     const dt=Math.min(.05,ms/1000);previous=now;elapsed+=dt;
     if(cape.visible&&ratio>.62){
       slow=ms>(limited?47:27)?slow+1:Math.max(0,slow-1);
       if(slow>=6){ratio=Math.max(.62,ratio*.78);slow=0;fitBuffer();}
     }
     draw(dt);
   }
   raf=requestAnimationFrame(loop);
 }
 function sync(){
   cancelAnimationFrame(raf);raf=0;previous=0;
   if(visible&&ready&&!paused&&!document.hidden&&!lost&&!disposed){trackScroll();raf=requestAnimationFrame(loop);}
   else focus?.tween?.pause();
 }
 function move(e){if(!visible||paused||e.pointerType==='touch'||innerWidth<=760)return;pointer.set(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);}
 function leave(){pointer.set(0,0);}
 function onLost(e){e.preventDefault();lost=true;canvas.style.opacity='0';sync();}
 function restore(){lost=false;resize();canvas.style.opacity='1';sync();}
 const art=new THREE.TextureLoader().load('/horizon.png',()=>{
   if(disposed)return;
   ready=true;resize();canvas.style.opacity='1';sync();
 },undefined,()=>{canvas.style.opacity='0';});
 art.flipY=false;art.minFilter=THREE.LinearFilter;art.generateMipmaps=false;uniforms.art.value=art;
 const visibility=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>{
   if(visible===entry.isIntersecting)return;
   visible=entry.isIntersecting;
   sync();
 });
 visibility?.observe(canvas);
 window.addEventListener('resize',resize);
 window.addEventListener('scroll',trackScroll,{passive:true});
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('pointermove',move,{passive:true});
 document.addEventListener('pointerleave',leave);
 canvas.addEventListener('webglcontextlost',onLost);
 canvas.addEventListener('webglcontextrestored',restore);
 function dispose(){
   visibility?.disconnect();
   disposed=true;sync();window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',sync);
   window.removeEventListener('scroll',trackScroll);focus?.tween?.kill();
   document.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave);
   canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',restore);
   scene.children.forEach(o=>{o.material.dispose();o.geometry.dispose();});art.dispose();uniforms.mask.value.dispose();renderer.dispose();
 }
 dispose.setPaused=value=>{paused=value;sync();};
 dispose.reframe=resize;
 return dispose;
}
