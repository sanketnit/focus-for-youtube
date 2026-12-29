// Shared by the content script and the popup.
const YTF = {
  DEFAULTS: {
    enabled: true,
    hide: { comments: true, autoplay: true, explore: true, notifications: true },
  },

  // Keeps only the known switches. Anything but a stored `false` means hide.
  withDefaults(stored) {
    const names = Object.keys(this.DEFAULTS.hide);
    return {
      enabled: stored.enabled !== false,
      hide: Object.fromEntries(names.map((name) => [name, stored.hide?.[name] !== false])),
    };
  },

  async load() {
    return this.withDefaults(await chrome.storage.local.get(['enabled', 'hide']));
  },

  isShortsPath(path) {
    return /^\/shorts(\/|$)/.test(path);
  },
};

if (typeof module !== 'undefined') module.exports = YTF;
