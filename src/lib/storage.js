import { SAVES_STORAGE_KEY, BRANDING_STORAGE_KEY, DEFAULT_BRAND_COLOR } from "../constants.js";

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

export function loadBrandingFromStorage() {
  try {
    const raw = localStorage.getItem(BRANDING_STORAGE_KEY);
    if (!raw) return { color: DEFAULT_BRAND_COLOR, logo: null };
    const parsed = JSON.parse(raw);
    return {
      color: typeof parsed?.color === "string" ? parsed.color : DEFAULT_BRAND_COLOR,
      logo: typeof parsed?.logo === "string" ? parsed.logo : null,
    };
  } catch {
    return { color: DEFAULT_BRAND_COLOR, logo: null };
  }
}

export function writeBrandingToStorage(branding) {
  try { localStorage.setItem(BRANDING_STORAGE_KEY, JSON.stringify(branding)); } catch {}
}

export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    try {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error("read error"));
      reader.readAsDataURL(file);
    } catch (err) {
      reject(err);
    }
  });
}
