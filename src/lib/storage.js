import { SAVES_STORAGE_KEY } from "../constants.js";

export function loadSavesFromStorage() {
  try {
    const raw = localStorage.getItem(SAVES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeSavesToStorage(saves) {
  try { localStorage.setItem(SAVES_STORAGE_KEY, JSON.stringify(saves)); } catch {}
}
