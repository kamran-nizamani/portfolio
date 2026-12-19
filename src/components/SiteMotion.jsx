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
    const active=new Set();
    const intro=document.querySelector('.portfolio-intro');
    const timeline=gsap&&intro?gsap.timeline():null;
    if(timeline) {
      timeline.fromTo(intro,{backgroundColor:'#030a11'},{backgroundColor:'rgba(6, 25, 32, 0)',duration:1.45,ease:'power2.out'})
        .fromTo('.horizon',{filter:'brightness(.58)'},{filter:'brightness(1)',duration:1.6,ease:'sine.out',clearProps:'filter'},.36);
      active.add(timeline);
    }
    if(!window.IntersectionObserver)return ()=>timeline?.kill();
    const reveal=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting) {
        const target=entry.target;
        reveal.unobserve(target);
        if(!gsap || root.dataset.glassMotion==='paused')continue;
        const tween=gsap.fromTo(target,{y:23,opacity:.68},{y:0,opacity:1,duration:.72,ease:'power2.out',clearProps:'transform,opacity',onComplete:()=>active.delete(tween)});
        active.add(tween);
      }
    },{rootMargin:'0px 0px -4% 0px'});
    page.querySelectorAll([
      '.home-network__copy','.section-heading','.home-contributions-heading',
      '.horizon-bio','.stack-band','.page-intro-description','.collection-section-heading',
      '.project-detail-header .project-problem','.research-section-heading',
      '.project-sequence-header','.pr-group-heading','.contact-copy','.resume-toolbar',
    ].join(',')).forEach(el=>reveal.observe(el));
    function stop(){page.classList.remove('has-light');}
    function move(e){
      if(!pointer.matches||e.pointerType==='touch'||root.dataset.glassMotion==='paused')return stop();
      page.classList.add('has-light');
      page.style.setProperty('--px',e.clientX+'px');
      page.style.setProperty('--py',e.clientY+'px');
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
    return ()=>{observer.disconnect();reveal.disconnect();for(const tween of active)tween.revert();
      document.removeEventListener('visibilitychange',sync);document.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',stop);};
  },[reduced]);
  return <div className="cursor-light" aria-hidden="true" />;
}
