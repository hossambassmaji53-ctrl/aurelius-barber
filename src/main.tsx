import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.onerror = (msg, src, line) => {
  document.body.innerHTML = `<div style="color:#fff;background:#111;padding:20px;font-family:monospace;direction:ltr;text-align:left">Error: ${msg}<br/>Source: ${src}<br/>Line: ${line}</div>`;
};

window.onunhandledrejection = (ev: any) => {
  const reason = ev?.reason?.message || ev?.reason || 'Unhandled Promise Rejection';
  document.body.innerHTML = `<div style="color:#fff;background:#111;padding:20px;font-family:monospace;direction:ltr;text-align:left">Promise Error: ${reason}</div>`;
};

// Tier 1: Google Maps Platform quota & auth failure listener
(window as any).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

// Lock pinch-to-zoom and browser Ctrl+Wheel zoom across mobile & desktop webViews
if (typeof document !== 'undefined') {
  const preventGesture = (e: Event) => e.preventDefault();
  document.addEventListener('gesturestart', preventGesture, { passive: false });
  document.addEventListener('gesturechange', preventGesture, { passive: false });
  document.addEventListener('gestureend', preventGesture, { passive: false });
  document.addEventListener(
    'touchmove',
    (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault();
      }
    },
    { passive: false }
  );
  window.addEventListener(
    'wheel',
    (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
      }
    },
    { passive: false }
  );
}

createRoot(document.getElementById('root')!).render(<App />);
