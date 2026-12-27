(() => {
  'use strict';
  const scope = '/kai-maya-bahamas-vacation/';
  const canonical = new URL(scope, location.origin);
  if (location.pathname === scope.slice(0, -1) || location.pathname === scope + 'index.html') {
    canonical.search = location.search;
    canonical.hash = location.hash;
    location.replace(canonical.href);
    return;
  }

  let offer = null;
  let installConfirmed = false;
  let sync = () => {};
  const standalone = matchMedia('(display-mode: standalone)');
  const inStandalone = () => standalone.matches || navigator.standalone === true;
  // R2G2 itself can be installed. Its standalone window is not proof this
  // separately identified game was installed.
  const ownAppLaunch = () => inStandalone() && new URLSearchParams(location.search).get('app') === 'vacation';
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    offer = event;
    installConfirmed = false;
    sync();
  });
  window.addEventListener('appinstalled', () => {
    offer = null;
    installConfirmed = true;
    sync();
    const dialog = document.getElementById('vacationInstallDialog');
    if (dialog?.open) dialog.close();
  });

  // Register the game worker on its explicit scope, before the large inline
  // game code finishes parsing. Never resolve these URLs against the site root.
  const registration = 'serviceWorker' in navigator
    ? navigator.serviceWorker.register(scope + 'sw.js', { scope, updateViaCache: 'none' }).catch(error => {
      console.warn('Vacation PWA registration failed:', error);
      return null;
    })
    : Promise.resolve(null);

  function init() {
    const title = document.getElementById('titleScreen');
    if (!title) return;
    const actions = document.createElement('div');
    actions.id = 'vacationPwaActions';
    const makeButton = (id, label) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = id;
      button.textContent = label;
      actions.append(button);
      return button;
    };
    const install = makeButton('vacationInstall', 'INSTALL GAME');
    const update = makeButton('vacationUpdate', 'UPDATE GAME');
    update.hidden = true;
    title.append(actions);

    const dialog = document.createElement('dialog');
    dialog.id = 'vacationInstallDialog';
    dialog.setAttribute('aria-labelledby', 'vacationInstallHeading');
    const heading = document.createElement('h2');
    heading.id = 'vacationInstallHeading';
    heading.textContent = 'Install Kai & Maya';
    const instructions = document.createElement('p');
    const address = document.createElement('p');
    address.textContent = canonical.origin + scope;
    address.style.userSelect = 'text';
    address.style.webkitUserSelect = 'text';
    address.style.overflowWrap = 'anywhere';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'CLOSE';
    close.addEventListener('click', () => dialog.close());
    dialog.append(heading, instructions, address, close);
    document.body.append(dialog);

    sync = () => {
      install.hidden = installConfirmed || ownAppLaunch();
      actions.hidden = install.hidden && update.hidden;
    };
    const showHelp = () => {
      const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (inStandalone() && !ownAppLaunch()) {
        instructions.textContent = 'You may be inside the R2G2 app. Open the exact game address below in a regular browser tab (Chrome on Android or Safari on iPhone), not from the R2G2 home-screen icon. Then use Install Game or Add to Home Screen. The app should be named Kai & Maya.';
      } else {
        instructions.textContent = ios
          ? 'Open the exact game address below in Safari. Tap Share, choose Add to Home Screen, then tap Add. The app should be named Kai & Maya.'
          : 'Open the exact game address below in Chrome or Edge, wait for the page to finish loading, and tap Install Game again or use Install app in the browser menu. Confirm the app is Kai & Maya, not R2G2. If it offers R2G2, cancel and reopen this address in a regular browser tab.';
      }
      if (!dialog.open) dialog.showModal();
    };
    sync();
    standalone.addEventListener?.('change', sync);
    install.addEventListener('click', async () => {
      if (!offer) return showHelp();
      const prompt = offer;
      offer = null;
      install.disabled = true;
      try {
        await prompt.prompt();
        if ((await prompt.userChoice).outcome === 'accepted') {
          installConfirmed = true;
          sync();
        }
      } catch {
        showHelp();
      } finally {
        install.disabled = false;
      }
    });

    if (!('serviceWorker' in navigator)) return;
    let refreshing = false;
    let requested = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (requested && !refreshing) {
        refreshing = true;
        location.reload();
      }
    });
    registration.then(reg => {
      if (!reg) return;
      const showUpdate = () => {
        update.hidden = !reg.waiting || !navigator.serviceWorker.controller;
        sync();
      };
      showUpdate();
      reg.addEventListener('updatefound', () => {
        reg.installing?.addEventListener('statechange', showUpdate);
      });
      update.addEventListener('click', () => {
        if (!reg.waiting) return;
        requested = true;
        update.disabled = true;
        reg.waiting.postMessage({ type: 'ACTIVATE_VACATION_UPDATE' });
      });
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) reg.update().catch(() => {});
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
