// Ease from following the scroll to a bounded offset, so the hero can leave
// the viewport. The two segments share the same slope at their join.
export function heroOffset(scroll, limit, compact) {
  if (scroll <= 0 || limit <= 0) return 0;
  const t = scroll * (compact ? 1.5 : 1.31) / limit;
  if (t < .7) return t * limit;
  const remaining = Math.max(0, (1.3 - t) / .6);
  return limit * (1 - .3 * remaining ** 2);
}

export function followHeroScroll(scene) {
  const compact = window.matchMedia('(max-width: 760px), (max-width: 900px) and (orientation: portrait)');
  let frame = 0;
  let last = 0;
  let extra = 0;

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(update);
  }

  function update(now) {
    frame = 0;
    if (document.hidden) return;
    const limit = compact.matches
      ? Math.min(39, window.innerWidth * .095)
      : Math.min(267, window.innerHeight * .305);
    const y = Math.max(0, window.scrollY);
    const target = heroOffset(y, limit, compact.matches);

    // Match the page immediately and ease only the additional character travel.
    const page = Math.min(y, target);
    const goal = target - page;
    const dt = last ? Math.min(now - last, 33) : 16;
    last = now;
    extra = target ? goal + (extra - goal) * Math.exp(-dt / 58) : 0;
    if (Math.abs(extra - goal) > .12) schedule();
    else extra = goal;

    const value = (page + extra).toFixed(2) + 'px';
    if (scene.style.getPropertyValue('--hero-drift') !== value) {
      scene.style.setProperty('--hero-drift', value);
    }
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', schedule);
  schedule();
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('pageshow', schedule);
    document.removeEventListener('visibilitychange', schedule);
    scene.style.removeProperty('--hero-drift');
  };
}
