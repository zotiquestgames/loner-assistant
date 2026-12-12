/**
 * LONER ASSISTANT - Progressive Web App support
 *
 * - Registers the service worker and offers an "Update" button when a new
 *   version is waiting (the new worker activates only when asked, so an
 *   open page never runs a mix of old and new files).
 * - Offers an "Install app" button where the browser supports it
 *   (beforeinstallprompt), and "Add to Home Screen" steps on iOS.
 * - Asks the browser to keep the local data (navigator.storage.persist),
 *   so IndexedDB is not cleared when the device runs low on space.
 *
 * The status and buttons live in Tools > Data Management (#pwa-panel).
 */

import { showToast } from './toast.js';
import { db } from './db/database.js';

let deferredInstallPrompt = null;
let updateRequested = false;

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIOS() {
  const ua = navigator.userAgent;
  // iPadOS reports itself as Mac; touch support tells it apart
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

/* ==================== SERVICE WORKER AND UPDATES ==================== */

function offerUpdate(worker) {
  showToast('A new version of Loner Assistant is available.', 'info', 0, {
    label: 'Update',
    onClick: () => {
      updateRequested = true;
      worker.postMessage({ type: 'SKIP_WAITING' });
    }
  });
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  // Reload once the new worker takes control, but only after the user
  // asked for the update (the first install also fires controllerchange).
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updateRequested) window.location.reload();
  });

  navigator.serviceWorker.register('./sw.js').then(registration => {
    console.log('✅ Service worker registered');

    // A new version was already downloaded on an earlier visit
    if (registration.waiting && navigator.serviceWorker.controller) {
      offerUpdate(registration.waiting);
    }

    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;
      if (!newWorker) return;
      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          offerUpdate(newWorker);
        }
      });
    });
  }).catch(error => {
    console.warn('Service worker registration failed:', error);
  });
}

/* ==================== PERSISTENT STORAGE ==================== */

async function isStoragePersisted() {
  if (!navigator.storage || !navigator.storage.persisted) return null;
  return navigator.storage.persisted();
}

/**
 * Ask the browser to keep this site's data. Chrome and Safari answer
 * silently (they grant it to installed or often-used apps); Firefox asks
 * the user, so this runs only once there is data worth keeping.
 */
export async function requestPersistentStorage() {
  if (!navigator.storage || !navigator.storage.persist) return null;
  if (await navigator.storage.persisted()) return true;
  const granted = await navigator.storage.persist();
  console.log(granted ? '💾 Persistent storage granted' : '💾 Persistent storage not granted');
  renderPwaPanel();
  return granted;
}

async function requestStorageIfUserHasData() {
  try {
    if (await db.campaigns.count() > 0) await requestPersistentStorage();
  } catch (error) {
    console.warn('Could not check persistent storage:', error);
  }
}

/* ==================== INSTALL ==================== */

export async function installApp() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  renderPwaPanel();
}

/* ==================== PANEL ==================== */

export async function renderPwaPanel() {
  const panel = document.getElementById('pwa-panel');
  if (!panel) return;

  const persisted = await isStoragePersisted();
  const lines = [];

  if (persisted === true) {
    lines.push('Your data is stored as <strong>persistent</strong>: the browser will not clear it to free space.');
  } else if (persisted === false) {
    lines.push('Your data is <strong>not yet persistent</strong>: the browser may clear it when the device runs low on space, or (in Safari) after 7 days without a visit. Install the app and export a backup regularly.');
  }

  let actions = '';
  if (isStandalone()) {
    lines.push('Loner Assistant is installed and works offline.');
  } else if (deferredInstallPrompt) {
    actions += '<button class="btn btn-primary" onclick="PWA.installApp()">Install App</button>';
  } else if (isIOS()) {
    lines.push('To install on iPhone or iPad: open this page in Safari, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>.');
  } else {
    lines.push('To install, use your browser\'s <strong>Install</strong> or <strong>Add to Home Screen</strong> menu item. The app works offline after the first visit.');
  }

  if (persisted === false) {
    actions += '<button class="btn btn-secondary" onclick="PWA.requestPersistentStorage()">Keep My Data</button>';
  }

  panel.innerHTML = `
    ${lines.map(line => `<p class="text-muted" style="font-size: 0.85rem;">${line}</p>`).join('')}
    ${actions ? `<div style="display: flex; gap: var(--space-sm); flex-wrap: wrap; margin-top: var(--space-sm);">${actions}</div>` : ''}
  `;
}

/* ==================== INIT ==================== */

export function initPWA() {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    renderPwaPanel();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    requestPersistentStorage();
    renderPwaPanel();
  });

  registerServiceWorker();
  requestStorageIfUserHasData();
  renderPwaPanel();
}
