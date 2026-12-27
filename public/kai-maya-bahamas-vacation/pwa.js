(() => {
  'use strict';
  const title = document.getElementById('titleScreen');
  if (!title) return;
  const standalone = matchMedia('(display-mode: standalone)');
  const isInstalled = () => standalone.matches || navigator.standalone === true;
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
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'CLOSE';
  close.addEventListener('click', () => dialog.close());
  dialog.append(heading, instructions, close);
  document.body.append(dialog);

  let offer = null;
  let installConfirmed = false;
  const sync = () => {
    install.hidden = installConfirmed || isInstalled();
    actions.hidden = install.hidden && update.hidden;
  };
  const showHelp = () => {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    instructions.textContent = ios
      ? 'Open this game in Safari. Tap Share, choose Add to Home Screen, then tap Add. Launch the game from its new icon.'
      : 'Open this game in Chrome or Edge. In the browser menu, choose Install app or Add to Home screen. If you do not see it, make sure you are not using private browsing and let the page finish loading.';
    if (!dialog.open) dialog.showModal();
  };
  sync();
  standalone.addEventListener?.('change', sync);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    offer = event;
    installConfirmed = false;
    sync();
  });
  window.addEventListener('appinstalled', () => {
    offer = null;
    installConfirmed = true;
    install.hidden = true;
    actions.hidden = update.hidden;
    if (dialog.open) dialog.close();
  });
  install.addEventListener('click', async () => {
    if (!offer) return showHelp();
    const prompt = offer;
    offer = null;
    install.disabled = true;
    try {
      await prompt.prompt();
      if ((await prompt.userChoice).outcome === 'accepted') {
        installConfirmed = true;
        install.hidden = true;
        actions.hidden = update.hidden;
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
  navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(reg => {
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
  }).catch(error => console.warn('Vacation PWA registration failed:', error));
})();
