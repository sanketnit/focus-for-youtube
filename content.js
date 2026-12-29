// hide.css hides everything by default, so nothing flashes while settings load.
// The attributes set here on <html> only ever switch hiding off.
let settings = null; // unknown until loaded, so autoplay is not touched before then

function redirectShorts() {
  if (settings?.enabled && YTF.isShortsPath(location.pathname)) location.replace('/');
}

function turnOffAutoplay() {
  // A reloaded or disabled extension leaves this script behind in open tabs.
  if (!chrome.runtime?.id) return clearInterval(autoplayTimer);
  if (!settings?.enabled || !settings.hide.autoplay || location.pathname !== '/watch') return;
  const toggle = document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]');
  toggle?.closest('button')?.click();
}

async function refresh() {
  settings = await YTF.load();
  document.documentElement.toggleAttribute('data-ytf-off', !settings.enabled);
  for (const [name, hidden] of Object.entries(settings.hide)) {
    document.documentElement.toggleAttribute(`data-ytf-show-${name}`, !hidden);
  }
  // The player sizes itself in JavaScript, so tell it the layout changed.
  window.dispatchEvent(new Event('resize'));
  redirectShorts();
}

refresh();
chrome.storage.onChanged.addListener(refresh);
// YouTube changes pages without reloading.
document.addEventListener('yt-navigate-start', () => setTimeout(redirectShorts));
document.addEventListener('yt-navigate-finish', redirectShorts);
const autoplayTimer = setInterval(turnOffAutoplay, 1000);
