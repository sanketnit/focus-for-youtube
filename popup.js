const master = document.querySelector('#enabled');
const boxes = document.querySelectorAll('[data-hide]');

function showState(enabled) {
  document.body.classList.toggle('off', !enabled);
  document.querySelector('#state-title').textContent = enabled ? 'Focus is on' : 'Focus is off';
  document.querySelector('#state-text').textContent = enabled
    ? 'Distractions are hidden'
    : 'YouTube is back to normal';
  for (const box of boxes) box.disabled = !enabled;
}

YTF.load().then((settings) => {
  master.checked = settings.enabled;
  showState(settings.enabled);
  master.addEventListener('change', () => {
    showState(master.checked);
    chrome.storage.local.set({ enabled: master.checked });
  });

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
