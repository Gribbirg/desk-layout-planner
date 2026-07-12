export default function ThemeSwitcher({ mode, onToggle, theme, t }) {
  const title = mode === "dark" ? t.switchToLight : t.switchToDark;
  return (
    <button onClick={onToggle} title={title} aria-label={title}
      style={{ padding: "4px 10px", background: theme.panel, border: `1px solid ${theme.border}`,
        borderRadius: 6, fontSize: 13, lineHeight: "18px", cursor: "pointer", color: theme.textSoft }}>
      {mode === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
