YTF.load().then((settings) => {
  const boxes = document.querySelectorAll('[data-hide]');
  for (const box of boxes) {
    const name = box.dataset.hide;
    box.checked = settings.hide[name];
    box.addEventListener('change', () => {
      settings.hide[name] = box.checked;
      chrome.storage.local.set({ hide: settings.hide });
    });
  }
  document.body.offsetWidth; // paint the saved state before transitions turn on
  document.body.classList.add('ready');
});
