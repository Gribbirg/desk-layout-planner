export default function Toolbar({ activePanel, onToggle, savesCount, t }) {
  const btn = (key, icon, label, extra) => (
    <button onClick={() => onToggle(key)}
      style={{ padding: "6px 14px", background: activePanel === key ? "#2a2a2a" : "#1a1a1a",
        border: "1px solid #333", borderRadius: 6, color: "#ccc", fontSize: 12, cursor: "pointer" }}>
      {icon} {label}{extra}
    </button>
  );

  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
      {btn("saves",  "⭐", t.mySaves,    savesCount > 0 && <span style={{ color: "#666", marginLeft: 4 }}>({savesCount})</span>)}
      {btn("export", "💾", t.exportJson, null)}
      {btn("import", "📂", t.importJson, null)}
    </div>
  );
}
