import { useEffect, useState } from 'react';
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const listener = () => setVisible(window.scrollY > 900);
    window.addEventListener('scroll', listener, { passive: true });
    return () => window.removeEventListener('scroll', listener);
  }, []);
  return visible ? (
    <a className="back-top" href="#page-top" aria-label="Back to top">
      Top
    </a>
  ) : null;
}
