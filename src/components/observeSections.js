// Give each section a brief entrance and stop the visible guide when it leaves view.
export function observeSections() {
  const main = document.querySelector('.page-view');
  if (!main || !window.IntersectionObserver) return () => {};
  const selector = [
    '.featured-card', '.more-card', '.pr-row', '.project-detail-figure',
    '.workflow', '.case-decision', '.case-proof', '.project-sequence-card',
    '.skill-group', '.skill-evidence', '.resume-section', '.apply-introduction',
    '.experience-project-row', '.course-row', '.contact-panel', '.research-interest',
    '.research-prototype', '.research-collaboration', '.project-source-preview',
  ].join(',');
  const observer = new IntersectionObserver(entries => {
    for (const item of entries) {
      if (!item.isIntersecting) continue;
      observer.unobserve(item.target);
      if (document.documentElement.dataset.glassMotion !== 'paused' && !document.hidden) {
        item.target.classList.add('in-orbit');
      }
    }
  }, { rootMargin: '0px 0px -2% 0px' });
  const watch = container => {
    if (!(container instanceof Element)) return;
    if (container.matches(selector)) observer.observe(container);
    container.querySelectorAll(selector).forEach(el => observer.observe(el));
  };
  watch(main);
  const changes = new MutationObserver(entries => {
    for (const entry of entries) {
      entry.addedNodes.forEach(watch);
      entry.removedNodes.forEach(node => {
        if (!(node instanceof Element)) return;
        observer.unobserve(node);
        node.querySelectorAll(selector).forEach(el => observer.unobserve(el));
      });
    }
  });
  changes.observe(main, { childList: true, subtree: true });
  return () => { observer.disconnect(); changes.disconnect(); };
}
