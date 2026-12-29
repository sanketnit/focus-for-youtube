// Greys out the toolbar icon while focus mode is off.
importScripts('settings.js');

async function updateIcon() {
  const { enabled } = await YTF.load();
  const suffix = enabled ? '' : '-off';
  await chrome.action.setIcon({
    path: { 16: `icons/icon16${suffix}.png`, 32: `icons/icon32${suffix}.png` },
  });
  await chrome.action.setTitle({ title: `Focus for YouTube: ${enabled ? 'on' : 'off'}` });
}

chrome.storage.onChanged.addListener(updateIcon);
// Chrome forgets a changed icon when it restarts.
chrome.runtime.onStartup.addListener(updateIcon);
chrome.runtime.onInstalled.addListener(updateIcon);
