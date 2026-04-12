export default function Toolbar({ activePanel, onToggle, savesCount, brandColor, t }) {
  const btn = (key, icon, label, extra) => {
    const active = activePanel === key;
    return (
      <button onClick={() => onToggle(key)}
        style={{ padding: "6px 14px",
          background: active ? brandColor : "#1a1a1a",
          border: `1px solid ${active ? brandColor : "#333"}`, borderRadius: 6,
          color: active ? "#fff" : "#ccc", fontSize: 12, cursor: "pointer" }}>
        {icon} {label}{extra}
      </button>
    );
  };

  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
      {btn("saves",    "⭐", t.mySaves,    savesCount > 0 && <span style={{ color: "#666", marginLeft: 4 }}>({savesCount})</span>)}
      {btn("export",   "💾", t.exportJson, null)}
      {btn("import",   "📂", t.importJson, null)}
      {btn("branding", "🎨", t.branding,   null)}
    </div>
  );
}
