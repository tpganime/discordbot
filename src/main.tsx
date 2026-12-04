import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Register and keep Service Worker updated across all browsers so stale HTML caches are evicted
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
      .then((reg) => {
        reg.update().catch(() => {});
      })
      .catch(() => {});
  });

  // Recover cleanly if a Vite lazy chunk fails to load after a fresh deployment
  window.addEventListener('vite:preloadError', () => {
    const key = 'fusionhub-chunk-reload';
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      window.location.reload();
    }
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
