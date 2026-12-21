import { useEffect } from 'react';
import { useMotionPreference } from '../hooks/useMotionPreference';

export default function SiteMotion() {
  const reduced = useMotionPreference();
  useEffect(() => {
    if(reduced) return;
    const root=document.documentElement;
    const page=document.querySelector('.route-screen');
    if (!page) return;
    const pointer=window.matchMedia('(hover:hover) and (pointer:fine)');
    const gsap=window.gsap;
    const active=new Set<SceneTween>();
    const intro=document.querySelector('.portfolio-intro');
    const timeline=gsap&&intro?gsap.timeline():null;
    if(timeline) {
      timeline.fromTo(intro,{backgroundColor:'#030a11'},{backgroundColor:'rgba(6, 25, 32, 0)',duration:1.45,ease:'power2.out'})
        .fromTo('.horizon',{filter:'brightness(.58)'},{filter:'brightness(1)',duration:1.6,ease:'sine.out',clearProps:'filter'},.36);
      active.add(timeline);
    }
    if(!window.IntersectionObserver)return ()=>{timeline?.kill();};
    const reveal=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) {
        const target=entry.target;
        reveal.unobserve(target);
        if(!gsap || root.dataset.glassMotion==='paused')continue;
        const tween: SceneTween=gsap.fromTo(target,{y:23,opacity:.68},{y:0,opacity:1,duration:.72,ease:'power2.out',clearProps:'transform,opacity',onComplete:()=>active.delete(tween)});
        active.add(tween);
      }
    },{rootMargin:'0px 0px -4% 0px'});
    page.querySelectorAll([
      '.home-network__copy','.section-heading','.home-contributions-heading',
      '.horizon-bio','.stack-band','.page-intro-description','.collection-section-heading',
      '.project-detail-header .project-problem','.research-section-heading',
      '.project-sequence-header','.pr-group-heading','.contact-copy','.resume-toolbar',
    ].join(',')).forEach(el=>reveal.observe(el));
    const light=page.querySelector<HTMLElement>('.cursor-light');
    let lightFrame=0, x=0, y=0;
    function paintLight(){
      if (!light) return;
      lightFrame=0;
      light.style.transform=`translate3d(${x}px,${y}px,0)`;
      light.style.opacity='1';
    }
    function stop(){
      cancelAnimationFrame(lightFrame);
      lightFrame=0;
      if (light) light.style.opacity='0';
    }
    function move(e: PointerEvent){
      if(!pointer.matches||e.pointerType==='touch'||root.dataset.glassMotion==='paused')return stop();
      x=e.clientX;
      y=e.clientY;
      if(!lightFrame)lightFrame=requestAnimationFrame(paintLight);
    }
    function sync(){
      const paused=document.hidden||root.dataset.glassMotion==='paused';
      if(paused)stop();
      for(const tween of active)tween.paused(paused);
    }
    const observer=new MutationObserver(sync);
    observer.observe(root,{attributes:true,attributeFilter:['data-glass-motion']});
    document.addEventListener('visibilitychange',sync);
    document.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerleave',stop);
    return ()=>{cancelAnimationFrame(lightFrame);observer.disconnect();reveal.disconnect();for(const tween of active)tween.revert();
      document.removeEventListener('visibilitychange',sync);document.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',stop);};
  },[reduced]);
  return <div className="cursor-layer" aria-hidden="true"><div className="cursor-light" /></div>;
}
