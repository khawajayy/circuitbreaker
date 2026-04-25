import { updateRules } from './rules';

// When the extension is installed or updated, initialize the state
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(['killswitch', 'hardMode', 'stats'], (result) => {
    if (result.killswitch === undefined) {
      chrome.storage.sync.set({ killswitch: false });
    }
    if (result.hardMode === undefined) {
      chrome.storage.sync.set({ hardMode: false });
    }
    if (result.stats === undefined) {
      chrome.storage.sync.set({
        stats: { broken: 0, overridden: 0 }
      });
    }
  });
});

// We can expose functions or listen to messaging if we need dynamic rules updating later.
export {}
