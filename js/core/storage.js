import { CONFIG } from '../config.js';
import { createState, isValidState } from './state.js';

// Сохранение с резервной копией. Это защита от повреждения данных, а не от читов:
// всё, что лежит на устройстве, игрок может изменить. Защиту валюты даст только сервер.
export function createStorage(getBackend = () => globalThis.localStorage) {
  let available = true;

  function read(key) {
    try {
      const data = JSON.parse(getBackend().getItem(key));
      return isValidState(data) ? data : null;
    } catch {
      return null;
    }
  }

  return {
    get available() { return available; },
    load() {
      return read(CONFIG.saveKey) ?? read(CONFIG.backupKey) ?? createState();
    },
    save(state) {
      try {
        const backend = getBackend();
        const previous = backend.getItem(CONFIG.saveKey);
        if (previous && read(CONFIG.saveKey)) backend.setItem(CONFIG.backupKey, previous);
        backend.setItem(CONFIG.saveKey, JSON.stringify(state));
        available = true;
      } catch {
        available = false;
      }
      return available;
    },
    clear() {
      try {
        getBackend().removeItem(CONFIG.saveKey);
        getBackend().removeItem(CONFIG.backupKey);
      } catch {
        available = false;
      }
    },
  };
}
