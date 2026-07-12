import { useState } from "react";

export default function CustomItemForm({ onAdd, theme, t }) {
  const [name, setName] = useState("");
  const [w, setW] = useState(20);
  const [h, setH] = useState(20);

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd({ id: "custom_" + Date.now(), label: name.trim(), w, h, color: "#6b5540", emoji: "📦" });
    setName("");
  };

  const inputStyle = { padding: "6px 8px", background: theme.panel, border: `1px solid ${theme.border}`, borderRadius: 6, color: theme.text, fontSize: 12 };

  return (
    <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.customName}
        style={{ ...inputStyle, width: 110 }} />
      <input type="number" value={w} onChange={(e) => setW(Math.max(1, +e.target.value || 1))} placeholder={t.customW}
        style={{ ...inputStyle, width: 52 }} />
      <span style={{ fontSize: 11, color: theme.textDim }}>×</span>
      <input type="number" value={h} onChange={(e) => setH(Math.max(1, +e.target.value || 1))} placeholder={t.customH}
        style={{ ...inputStyle, width: 52 }} />
      <span style={{ fontSize: 11, color: theme.textDim }}>{t.cm}</span>
      <button onClick={handleAdd}
        style={{ padding: "6px 12px", background: "#22c55e", border: "none", borderRadius: 6, color: "#fff", fontSize: 12, cursor: "pointer" }}>
        {t.add}
      </button>
    </div>
  );
}
