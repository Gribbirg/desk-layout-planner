import { useState } from "react";

export default function ImportPanel({ onApply, onClose, theme, t }) {
  const [text, setText] = useState("");

  const handleApply = () => {
    try {
      onApply(JSON.parse(text));
      setText("");
    } catch {
      alert(t.invalidJson);
    }
  };

  return (
    <div style={{ marginBottom: 16, padding: 12, background: theme.panel, borderRadius: 8, border: `1px solid ${theme.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: theme.textMuted }}>{t.importHint}</span>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={handleApply}
            style={{ padding: "4px 10px", background: "#22c55e", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>{t.apply}</button>
          <button onClick={onClose}
            style={{ padding: "4px 10px", background: theme.btnQuiet, border: "none", borderRadius: 5, color: theme.btnQuietText, fontSize: 11, cursor: "pointer" }}>{t.close}</button>
        </div>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder='{"deskW":140,"deskH":70,"items":[...]}'
        style={{ width: "100%", height: 120, background: theme.inset, color: theme.text, border: `1px solid ${theme.border}`, borderRadius: 6, padding: 8, fontSize: 11, fontFamily: "monospace", resize: "vertical", boxSizing: "border-box" }} />
    </div>
  );
}
