import { water as waterSound } from '../lib/sceneSound';
import * as THREE from 'three';
import { waterShader } from './riverShader';
import { addDolphin } from './riverDolphin';

function waveTexture(){
  const bytes=new Uint8Array(256*256);
  let seed=317;
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    bytes[i]=seed>>>24;
  }
  const tex=new THREE.DataTexture(bytes,256,256,THREE.RedFormat);
  tex.minFilter=tex.magFilter=THREE.LinearFilter;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.needsUpdate=true;
  return tex;
}

export function createHeroScene(canvas,{paused=false}={}){
  const context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
  if(!context)return null;
  const host=canvas.parentElement;
  const controls=document.querySelector('#hero .river-controls');
  const moon=controls.querySelector('.river-moon');
  const water=controls.querySelector('.river-water');
  const renderer=new THREE.WebGLRenderer({context,canvas,antialias:true,alpha:false});
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,10);
  camera.position.z=2;
  let disposed=false,visible=true,loaded=0,frame=0,last=0,t=0,night=0,scroll=0;
  let width,height,small,quality=1,slow=0;
  let day=0,skyMode=null,chosenAt=0,scrollTolerance=10;
  let cycle=4.97,pass=0,previousTime=0,pending=null,launch=null;
  const target=new THREE.Vector2();
  const shift=new THREE.Vector2();
  const uniforms={
    sky:{value:null},skiff:{value:null},grain:{value:waveTexture()},
    size:{value:new THREE.Vector2()},shift:{value:shift},pixelScale:{value:1},
    moon:{value:new THREE.Vector2()},day:{value:0},splash:{value:new THREE.Vector3(0,0,-10)},
    time:{value:0},dark:{value:0},shore:{value:.545},mobile:{value:0},
    boat:{value:new THREE.Vector4()},leap:{value:new THREE.Vector4()},direction:{value:1},
  };
  const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,fragmentShader:waterShader,
    vertexShader:`varying vec2 screen;
      void main(){
        screen=vec2(uv.x,1.-uv.y);
        gl_Position=vec4(position.xy,0.,1.);
      }`,
  }));
  scene.add(backdrop);
  const dolphin=addDolphin(scene,uniforms);
  const loader=new THREE.TextureLoader();
  function ready(){
    if(disposed)return;
    if(++loaded===2){
      reframe();
      canvas.style.opacity='1';
      play();
    }
  }
  for(const [name,path] of [['sky','/ind-sky.webp'],['skiff','/ind-skiff.webp']]){
    const texture=loader.load(path,ready);
    texture.flipY=false;
    uniforms[name].value=texture;
  }

  function reframe(){
    if(disposed)return;
    width=host.clientWidth; height=host.clientHeight;
    if(!width||!height)return;
    small=matchMedia('(max-width:760px),(max-width:900px) and (orientation:portrait)').matches;
    const budget=small ? 610000 : 1580000;
    const ratio=Math.min(devicePixelRatio,small ? 2 : 1.45,Math.sqrt(budget/(width*height)))*(width*height>760000 ? quality : 1);
    renderer.setSize(Math.round(width*ratio),Math.round(height*ratio),false);
    uniforms.size.value.set(width,height);
    uniforms.pixelScale.value=ratio;
    uniforms.mobile.value=+small;
    uniforms.shore.value=small ? .487 : .546;
    const yOffset=parseFloat(host.style.getPropertyValue('--river-follow'))||0;
    controls.style.top=(host.getBoundingClientRect().top-controls.parentElement.getBoundingClientRect().top-yOffset)+'px';
    controls.style.height=height+'px';
    const radius=small ? width*.049 : Math.min(height*.043,width*.028);
    moon.style.width=moon.style.height=(radius*2+8)+'px';
    moon.style.left=(small ? 65.5 : 75.1)+'%';
    water.style.left='0';
    water.style.top=uniforms.shore.value*100+'%';
    controls.hidden=paused || loaded!==2;
    scroll=Math.min(window.scrollY,height*(small ? .212 : .189));
    if(loaded===2) draw(0);
  }

  function toggleSky(event){
    const nightOn=skyMode===null ? night>=.5 : skyMode==='night';
    skyMode=nightOn ? 'day' : 'night';
    chosenAt=window.scrollY;
    // Keyboard focus can scroll the target into view by a few pixels.
    scrollTolerance=event.detail===0 ? 32 : 10;
  }

  function jump(event){
    const rect=canvas.getBoundingClientRect();
    // Enter and Space activate the same jump from open water.
    const x=event.detail ? event.clientX-rect.left : width*(small ? .12 : .45);
    const y=event.detail ? event.clientY-rect.top : height*.785;
    uniforms.splash.value.set(x,y,t);
    waterSound('ripple', x / width, true);
    pending={x:x/width,y:y/height};
  }

  function drawDolphin(){
    // Finish an airborne pass before surfacing at the new location.
    const elapsed=t-previousTime;
    previousTime=t;
    cycle+=elapsed*(pending && cycle>=.6 ? 3.4 : 1);
    if(pending && (cycle<.6 || cycle>2.53)){
      launch=pending;
      pending=null;
      cycle=.625;
    }
    if(cycle>=6.8){
      cycle%=6.8;
      pass++;
      launch=null;
    }
    const u=(cycle-1.49)/1.08;
    let length=Math.min(width*(small ? .233 : .114),height*(small ? .31 : .213));
    let direction=pass%2 ? 1 : -1;
    let x=width*(small ? .207 : .507)+shift.x*1.3;
    let y=height*((small ? .785 : .765)+(pass%2?0:.024))+shift.y*1.24;
    if(launch){
      // Start on the tapped ripple and aim inland from either screen edge.
      // Distant jumps appear smaller. Keep the flight clear of the text.
      const left=small ? 0 : width*.37;
      direction=launch.x<(small ? .5 : .69) ? 1 : -1;
      length*=THREE.MathUtils.clamp(.72+(launch.y-uniforms.shore.value)*1.18,.75,1.15);
      // The waterline stays anchored to the tap, independent of the rocking boat.
      const hullWidth=uniforms.boat.value.z;
      const bow=width*(small ? .648 : .793)-hullWidth*.46;
      const waterline=height*(small ? .712 : .751);
      const tap=launch.x*width;
      y=height*THREE.MathUtils.clamp(launch.y,uniforms.shore.value+.02,.852);
      if(y>waterline-hullWidth*.17 && y<waterline){
        if(tap<bow){
          const room=Math.max(bow-tap,tap-left);
          direction=bow-tap>tap-left ? 1 : -1;
          length=Math.min(length,Math.max(length*.58,room/1.77));
        } else if(tap<bow+hullWidth*.92){
          y=waterline+length*.42;
        }
      }
      x=THREE.MathUtils.clamp(tap+direction*.78*length,left+length*1.04,width-length*1.04);
    }
    uniforms.direction.value=direction;
    // Trigger once when each wake starts, even if frames are skipped.
    const prior = uniforms.leap.value.w;
    if (elapsed > 0 && prior < -.64 && u >= -.64) waterSound('surface', (x-direction*length*.78)/width);
    if (elapsed > 0 && prior < .64 && u >= .64) waterSound('dive', (x+direction*length*.78)/width);
    uniforms.leap.value.set(x,y,length,u);
    dolphin.show(u>-1.32&&u<1.47);
  }

  function draw(dt){
    const ease=1-Math.exp(-dt*7.6);
    shift.lerp(target,ease);
    const goal=Math.min(Math.max(0,window.scrollY),height*(small ? .212 : .189));
    scroll+=(goal-scroll)*ease;
    // A deliberate scroll returns control to the natural sunset timeline.
    if(skyMode!==null && Math.abs(window.scrollY-chosenAt)>scrollTolerance)skyMode=null;
    const progress=scroll/(height*(small ? .212 : .189));
    const targetNight=skyMode===null ? progress : Number(skyMode==='night');
    const blend=1-Math.exp(-dt*(skyMode===null ? 8 : 4.6));
    night+=(targetNight-night)*blend;
    day+=(Number(skyMode==='day')-day)*blend;
    uniforms.day.value=day*day*(3-2*day);
    const pressed=targetNight>=.5;
    if(moon.getAttribute('aria-pressed')!==String(pressed)){
      moon.setAttribute('aria-pressed',String(pressed));
      moon.title=pressed ? 'Switch to day' : 'Switch to night';
    }
    const dark=night*night*(3-2*night);
    const follow=Math.round(scroll*(small ? .28 : .384)*10)/10;
    // Scroll moves the moon. Changing lighting alone leaves it under the cursor.
    const lunarY=height*(small ? .183+.079*progress : .253+.038*progress);
    uniforms.moon.value.set(width*(small ? .655 : .751),lunarY);
    if(host.style.getPropertyValue('--river-follow')!==follow+'px' || !moon.style.top){
      host.style.setProperty('--river-follow',follow+'px');
      controls.style.setProperty('--offset',follow+'px');
    }
    const top=Math.round(lunarY*10)/10+'px';
    if(moon.style.top!==top)moon.style.top=top;
    const length=Math.min(width*(small ? .651 : .374),height*(small ? 1.1 : .695));
    const cx=width*(small ? .648 : .793)+shift.x*1.68+Math.sin(t*.46)*length*.009;
    const cy=height*(small ? .712 : .751)+shift.y*1.46+length*(Math.sin(t*1.44)*.005+Math.sin(t*2.33)*.0025);
    const tilt=.009*Math.sin(t*1.36+.87)+.0037*Math.cos(t*2.37);
    uniforms.boat.value.set(cx,cy,length,tilt);
    uniforms.time.value=t;
    uniforms.dark.value=dark;
    drawDolphin();
    renderer.render(scene,camera);
  }
  function tick(now){
    frame=0;
    if(disposed || !visible || paused || document.hidden)return;
    const elapsed=last?now-last:16;
    // The first frame must set the clock, including at the 30 fps mobile cap.
    if(!last || elapsed>=(small||quality<1?31:15)){
      t+=Math.min(.105,elapsed/1000);
      last=now;
      draw(Math.min(.08,elapsed/1000));
      if(elapsed>58)slow++;else slow=Math.max(0,slow-1);
      if(slow>36 && width*height>760000 && quality===1){quality=.78; reframe();}
    }
    frame=requestAnimationFrame(tick);
  }
  function play(){
    if(frame) cancelAnimationFrame(frame);
    frame=0;last=0;
    if(!disposed && visible && !paused && !document.hidden && loaded===2)frame=requestAnimationFrame(tick);
  }
  function move(event){
    if(paused||!visible||event.pointerType==='touch')return;
    target.set((event.clientX/innerWidth-.5)*width*.009,(event.clientY/innerHeight-.5)*height*.011);
  }
  function reset(){target.set(0,0);}
  moon.addEventListener('click',toggleSky);
  water.addEventListener('click',jump);
  const seen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play()});
  seen.observe(host);
  const resize=new ResizeObserver(reframe);
  resize.observe(host);
  document.addEventListener('pointermove',move,{passive:true});
  document.addEventListener('pointerleave',reset);
  document.addEventListener('visibilitychange',play);
  function dispose(){
    disposed=true;play();
    seen.disconnect();resize.disconnect();
    moon.removeEventListener('click',toggleSky);
    water.removeEventListener('click',jump);
    controls.hidden=true;
    document.removeEventListener('pointermove',move);
    document.removeEventListener('pointerleave',reset);
    document.removeEventListener('visibilitychange',play);
    host.style.removeProperty('--river-follow');
    dolphin.dispose();
    for(const key of ['sky','skiff','grain']) uniforms[key].value?.dispose();
    backdrop.geometry.dispose();backdrop.material.dispose();renderer.dispose();
    canvas.style.opacity='0';
  }
  dispose.setPaused=(value)=>{ paused=value;controls.hidden=paused || loaded!==2;play(); };
  dispose.reframe=reframe;
  return dispose;
}
