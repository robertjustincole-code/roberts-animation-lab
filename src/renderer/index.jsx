import './i18n';

import { EA, EAEvents } from '@core/bindings';
import { Buffer } from 'buffer';
import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import { BUILD } from './config';

// Bind global objects for actions
window.EA = EA;
window.EAEvents = EAEvents;

// Catch alt key to avoid to open menu
window.addEventListener('keydown', (e) => {
  if (e.altKey) {
    e.preventDefault();
  }
});

// This child-focused fork does not initialize analytics.
window.setTelemetryEnabled = () => {};
window.track = () => {};
window.trackException = () => {};

globalThis.Buffer = Buffer;

console.log('🚀 Build', BUILD);

// Add service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Web (Web browser backend)
    if (typeof window.IPC === 'undefined') {
      navigator.serviceWorker.register('./sw.js', {
        type: 'module',
      });
    }
  });
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
