import { useState } from "react";

export default function SavesPanel({ saves, onSave, onLoad, onDelete, lang, theme, t }) {
  const [name, setName] = useState("");

  const handleSave = () => {
    if (!name.trim()) return;
    onSave(name);
    setName("");
  };

  const handleDelete = (id) => {
    if (!confirm(t.confirmDeleteSave)) return;
    onDelete(id);
  };

  return (
    <div style={{ marginBottom: 16, padding: 12, background: theme.panel, borderRadius: 8, border: `1px solid ${theme.border}` }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        <input value={name} onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleSave(); }}
          placeholder={t.saveNamePlaceholder}
          style={{ flex: "1 1 200px", padding: "6px 10px", background: theme.inset, border: `1px solid ${theme.border}`, borderRadius: 6, color: theme.text, fontSize: 12 }} />
        <button onClick={handleSave} disabled={!name.trim()}
          style={{ padding: "6px 14px", background: name.trim() ? "#22c55e" : theme.disabledBg, border: "none", borderRadius: 6,
            color: name.trim() ? "#fff" : theme.textDim, fontSize: 12, cursor: name.trim() ? "pointer" : "not-allowed" }}>
          {t.saveCurrent}
        </button>
      </div>
      {saves.length === 0 ? (
        <div style={{ fontSize: 12, color: theme.textDim, padding: "8px 2px" }}>{t.noSaves}</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 260, overflowY: "auto" }}>
          {saves.map((s) => (
            <div key={s.id}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", background: theme.inset, borderRadius: 6, border: `1px solid ${theme.borderFaint}` }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, color: theme.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</div>
                <div style={{ fontSize: 10, color: theme.textDim }}>
                  {new Date(s.savedAt).toLocaleString(lang)} · {s.data.items?.length || 0} {t.itemsCount} · {s.data.deskW}×{s.data.deskH} {t.cm}
                </div>
              </div>
              <button onClick={() => onLoad(s.id)}
                style={{ padding: "5px 10px", background: "#3b82f6", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>{t.load}</button>
              <button onClick={() => handleDelete(s.id)}
                style={{ padding: "5px 10px", background: "#ef4444", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
