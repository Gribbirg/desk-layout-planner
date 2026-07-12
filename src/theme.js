import { THEME_STORAGE_KEY } from "./constants.js";

// Палитры оформления UI-хрома. Поверхность стола и предметы не темизируются —
// у них собственные «физические» цвета, одинаковые в обеих темах.
export const THEMES = {
  dark: {
    mode: "dark",
    bg: "#0f0f0f",          // фон страницы
    panel: "#1a1a1a",       // панели, кнопки каталога, инпуты форм
    panelAlt: "#141414",    // панель брендинга
    inset: "#111111",       // «утопленные» поверхности: textarea, строки сохранений
    border: "#333333",
    borderSubtle: "#2a2a2a",
    borderFaint: "#262626",
    text: "#e8e8e8",
    textSoft: "#cccccc",
    textMuted: "#aaaaaa",
    textFaint: "#888888",
    textDim: "#666666",
    hover: "#252525",       // hover кнопок каталога
    btnNeutral: "#555555",  // нейтральные кнопки (z-порядок)
    btnNeutralText: "#ffffff",
    btnQuiet: "#333333",    // второстепенные кнопки (закрыть)
    btnQuietText: "#aaaaaa",
    disabledBg: "#333333",
    code: "#88bb88",        // текст JSON в экспорте
  },
  light: {
    mode: "light",
    bg: "#f6f5f3",
    panel: "#ffffff",
    panelAlt: "#ffffff",
    inset: "#f1efec",
    border: "#d4d0cb",
    borderSubtle: "#e2dfda",
    borderFaint: "#e8e5e0",
    text: "#20201e",
    textSoft: "#44403c",
    textMuted: "#57534e",
    textFaint: "#78716c",
    textDim: "#a09a93",
    hover: "#eceae6",
    btnNeutral: "#78716c",
    btnNeutralText: "#ffffff",
    btnQuiet: "#e2dfda",
    btnQuietText: "#57534e",
    disabledBg: "#d4d0cb",
    code: "#2f7d46",
  },
};

export function loadThemeMode() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function saveThemeMode(mode) {
  try { localStorage.setItem(THEME_STORAGE_KEY, mode); } catch {}
}
