import { useLayoutEffect, useRef, useState } from 'react';

type InstallPrompt = Event & {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const dismissedKey = 'kamran.install.dismissed';
const installedKey = 'kamran.install.installed';
const appMode = window.matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)');
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const phone = ios || /Android|Mobile/i.test(navigator.userAgent) || navigator.maxTouchPoints > 0;

function inApp() {
  return appMode.matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function readFlag(key: string) {
  try {
    return (key === dismissedKey ? sessionStorage : localStorage).getItem(key) === '1';
  } catch {
    return false;
  }
}

function saveFlag(key: string, enabled: boolean) {
  try {
    const storage = key === dismissedKey ? sessionStorage : localStorage;
    if (enabled) storage.setItem(key, '1');
    else storage.removeItem(key);
  } catch {
    // Private browsing can disable storage. React still tracks this visit.
  }
}

export function useAppInstall() {
  const [installed, setInstalled] = useState(() => inApp() || readFlag(installedKey));
  const [dismissed, setDismissed] = useState(() => readFlag(dismissedKey));
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const guide = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    function ready(event: Event) {
      if (inApp()) return;
      event.preventDefault();
      // A new browser offer also covers an app that has since been removed.
      saveFlag(installedKey, false);
      setInstalled(false);
      setPrompt(event as InstallPrompt);
    }
    function done() {
      guide.current?.close();
      saveFlag(installedKey, true);
      setInstalled(true);
      setPrompt(null);
    }
    function modeChanged() {
      setInstalled(inApp() || readFlag(installedKey));
    }
    window.addEventListener('beforeinstallprompt', ready);
    window.addEventListener('appinstalled', done);
    appMode.addEventListener('change', modeChanged);
    return () => {
      window.removeEventListener('beforeinstallprompt', ready);
      window.removeEventListener('appinstalled', done);
      appMode.removeEventListener('change', modeChanged);
    };
  }, []);

  function dismiss() {
    setDismissed(true);
    saveFlag(dismissedKey, true);
  }

  async function request() {
    if (!prompt) {
      guide.current?.showModal();
      return;
    }
    // Native prompts are single-use and must start inside a user gesture.
    const event = prompt;
    setPrompt(null);
    try {
      await event.prompt();
      const { outcome } = await event.userChoice;
      guide.current?.close();
      if (outcome === 'accepted') setInstalled(true);
      else dismiss();
    } catch {
      guide.current?.showModal();
    }
  }

  if (installed || (!phone && !prompt)) return {};

  return {
    request,
    offer: !dismissed && (
      <aside className="install-offer" aria-label="Install Kamran Khan’s portfolio">
        <div className="shell install-row">
          <img src="/icons/k-192.png" alt="" width="42" height="42" />
          <div>
            <strong>Kamran Khan</strong>
            <span>Portfolio app</span>
          </div>
          <button className="install-action" type="button" onClick={request}>Install</button>
          <button className="install-dismiss" type="button" aria-label="Dismiss install offer" onClick={dismiss}>
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M5 15 15 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </aside>
    ),
    guide: (
      <dialog className="install-guide" ref={guide} aria-labelledby="install-title">
        <img src="/icons/k-192.png" alt="" width="54" height="54" />
        <h2 id="install-title">Add Kamran Khan to your home screen</h2>
        {ios ? (
          <ol>
            <li>Open <b>kamrandev.me</b> in Safari.</li>
            <li>Tap <b>Share</b>, then <b>Add to Home Screen</b>.</li>
            <li>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</li>
          </ol>
        ) : (
          <ol>
            <li>Open <b>kamrandev.me</b> in Chrome.</li>
            <li>Tap the <b>⋮</b> menu and choose <b>Add to Home screen</b> or <b>Install app</b>.</li>
            <li>Confirm <b>Install</b> or <b>Add</b>.</li>
          </ol>
        )}
        <form method="dialog">
          {prompt && <button className="install-action" type="button" onClick={request}>Install app</button>}
          <button className="install-close" type="submit">Close</button>
        </form>
      </dialog>
    ),
  };
}
