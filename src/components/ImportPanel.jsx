import { useState } from "react";

export default function ImportPanel({ onApply, onClose, t }) {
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
    <div style={{ marginBottom: 16, padding: 12, background: "#1a1a1a", borderRadius: 8, border: "1px solid #333" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: "#aaa" }}>{t.importHint}</span>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={handleApply}
            style={{ padding: "4px 10px", background: "#22c55e", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>{t.apply}</button>
          <button onClick={onClose}
            style={{ padding: "4px 10px", background: "#333", border: "none", borderRadius: 5, color: "#aaa", fontSize: 11, cursor: "pointer" }}>{t.close}</button>
        </div>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder='{"deskW":140,"deskH":70,"items":[...]}'
        style={{ width: "100%", height: 120, background: "#111", color: "#e8e8e8", border: "1px solid #333", borderRadius: 6, padding: 8, fontSize: 11, fontFamily: "monospace", resize: "vertical", boxSizing: "border-box" }} />
    </div>
  );
}
