import { useCallback, useEffect, useState } from "react";
import { THEMES, loadThemeMode, saveThemeMode } from "../theme.js";

/**
 * Владеет темой оформления (dark / light): читает/пишет localStorage
 * (по умолчанию — системная prefers-color-scheme), синхронизирует
 * color-scheme и фон документа для нативных контролов и области за пределами
 * корневого div, отдаёт актуальную палитру.
 */
export function useTheme() {
  const [mode, setMode] = useState(() => loadThemeMode());
  const theme = THEMES[mode] ?? THEMES.dark;

  useEffect(() => { saveThemeMode(mode); }, [mode]);
  useEffect(() => {
    document.documentElement.style.colorScheme = mode;
    document.body.style.background = THEMES[mode]?.bg ?? THEMES.dark.bg;
  }, [mode]);

  const toggle = useCallback(() => {
    setMode((cur) => (cur === "dark" ? "light" : "dark"));
  }, []);

  return { mode, theme, toggle };
}
