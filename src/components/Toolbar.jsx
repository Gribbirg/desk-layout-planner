export default function Toolbar({ activePanel, onToggle, savesCount, canUndo, canRedo, onUndo, onRedo, brandColor, theme, t }) {
  const btn = (key, icon, label, extra) => {
    const active = activePanel === key;
    return (
      <button onClick={() => onToggle(key)}
        style={{ padding: "6px 14px",
          background: active ? brandColor : theme.panel,
          border: `1px solid ${active ? brandColor : theme.border}`, borderRadius: 6,
          color: active ? "#fff" : theme.textSoft, fontSize: 12, cursor: "pointer" }}>
        {icon} {label}{extra}
      </button>
    );
  };

  const histBtn = (enabled, onClick, title, glyph) => (
    <button onClick={onClick} disabled={!enabled} title={title} aria-label={title}
      style={{ padding: "6px 12px", background: theme.panel, border: `1px solid ${theme.border}`, borderRadius: 6,
        color: enabled ? theme.textSoft : theme.textDim, fontSize: 13, cursor: enabled ? "pointer" : "default" }}>
      {glyph}
    </button>
  );

  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
      {btn("saves",    "⭐", t.mySaves,    savesCount > 0 && <span style={{ color: theme.textDim, marginLeft: 4 }}>({savesCount})</span>)}
      {btn("export",   "💾", t.exportJson, null)}
      {btn("import",   "📂", t.importJson, null)}
      {btn("branding", "🎨", t.branding,   null)}
      <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
        {histBtn(canUndo, onUndo, t.undo, "↶")}
        {histBtn(canRedo, onRedo, t.redo, "↷")}
      </div>
    </div>
  );
}
