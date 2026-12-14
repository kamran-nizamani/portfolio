import { useCallback, useLayoutEffect, useRef } from 'react';
import FeatureScene from './FeatureScene';
import { INTRO_DURATION_MS, isPlainHome } from '../hooks/useSessionIntro';
import '../styles/intro-screen.css';

export default function IntroScreen({ onDismiss }) {
  const dialogRef = useRef(null);
  const skipRef = useRef(null);
  const finish = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    if (isPlainHome(window.location)) {
      document.querySelector('main h1')?.focus({ preventScroll: true });
    }
    onDismiss();
  }, [onDismiss]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    // Fail open if the stylesheet or native modal support is unavailable.
    if (!dialog || typeof dialog.showModal !== 'function' ||
        getComputedStyle(dialog).getPropertyValue('--intro-ready').trim() !== '1') {
      onDismiss();
      return;
    }
    try {
      dialog.showModal();
    } catch {
      onDismiss();
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skipRef.current?.focus({ preventScroll: true });
    const deadline = Date.now() + INTRO_DURATION_MS;
    const timer = window.setTimeout(finish, INTRO_DURATION_MS);
    const onVisibility = () => {
      if (!document.hidden && Date.now() >= deadline) finish();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [finish, onDismiss]);

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-intro"
      aria-labelledby="portfolio-intro-name"
      aria-describedby="portfolio-intro-description"
      data-lenis-prevent
      style={{ '--intro-duration': `${INTRO_DURATION_MS}ms` }}
      onCancel={(event) => { event.preventDefault(); finish(); }}
    >
      <button ref={skipRef} className="button button-secondary portfolio-intro__skip" type="button" onClick={finish}>
        Skip <span aria-hidden="true">&#8594;</span>
      </button>
      <div className="portfolio-intro__content">
        <div className="portfolio-intro__brand-row" aria-hidden="true">
          <div className="portfolio-intro__shape portfolio-intro__shape--left"><FeatureScene variant="skills" /></div>
          <span className="brand-mark portfolio-intro__mark">k<span>.</span></span>
          <div className="portfolio-intro__shape portfolio-intro__shape--right"><FeatureScene variant="research" /></div>
        </div>
        <p className="portfolio-intro__name" id="portfolio-intro-name">Kamran Khan.</p>
        <p className="portfolio-intro__tagline">Built with purpose.</p>
        <p className="portfolio-intro__roles" id="portfolio-intro-description" aria-label="AI Engineer | Full-Stack Developer | Open-Source Contributor">
          <span>AI Engineer</span><span>Full-Stack Developer</span><span>Open-Source Contributor</span>
        </p>
        <div className="portfolio-intro__progress" aria-hidden="true"><span /></div>
      </div>
    </dialog>
  );
}
