import { useState } from "react";

export default function SavesPanel({ saves, onSave, onLoad, onDelete, lang, t }) {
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
    <div style={{ marginBottom: 16, padding: 12, background: "#1a1a1a", borderRadius: 8, border: "1px solid #333" }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
        <input value={name} onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleSave(); }}
          placeholder={t.saveNamePlaceholder}
          style={{ flex: "1 1 200px", padding: "6px 10px", background: "#111", border: "1px solid #333", borderRadius: 6, color: "#e8e8e8", fontSize: 12 }} />
        <button onClick={handleSave} disabled={!name.trim()}
          style={{ padding: "6px 14px", background: name.trim() ? "#22c55e" : "#333", border: "none", borderRadius: 6, color: "#fff", fontSize: 12, cursor: name.trim() ? "pointer" : "not-allowed" }}>
          {t.saveCurrent}
        </button>
      </div>
      {saves.length === 0 ? (
        <div style={{ fontSize: 12, color: "#666", padding: "8px 2px" }}>{t.noSaves}</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 260, overflowY: "auto" }}>
          {saves.map((s) => (
            <div key={s.id}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", background: "#111", borderRadius: 6, border: "1px solid #262626" }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, color: "#e8e8e8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</div>
                <div style={{ fontSize: 10, color: "#666" }}>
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
