import { useCallback, useEffect, useState } from "react";
import { DEFAULT_BRAND_COLOR } from "../constants.js";
import { loadBrandingFromStorage, writeBrandingToStorage } from "../lib/storage.js";

/**
 * Владеет кастомным брендингом: цветом акцента и логотипом.
 * Персистит в localStorage, отдаёт действия для смены цвета / логотипа / сброса.
 */
export function useBranding() {
  const [branding, setBranding] = useState(() => loadBrandingFromStorage());

  useEffect(() => { writeBrandingToStorage(branding); }, [branding]);

  const setColor = useCallback((color) => {
    setBranding((prev) => ({ ...prev, color: color || DEFAULT_BRAND_COLOR }));
  }, []);

  const setLogo = useCallback((logo) => {
    setBranding((prev) => ({ ...prev, logo: logo || null }));
  }, []);

  const reset = useCallback(() => {
    setBranding({ color: DEFAULT_BRAND_COLOR, logo: null });
  }, []);

  return { branding, setColor, setLogo, reset };
}
