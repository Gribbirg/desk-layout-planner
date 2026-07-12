import { useRef, useState } from "react";

export default function ExportPanel({ data, onClose, onDownloadPng, theme, t }) {
  const textRef = useRef(null);
  const [justCopied, setJustCopied] = useState(false);

  const handleCopy = () => {
    const ta = textRef.current;
    if (!ta) return;
    ta.select();
    ta.setSelectionRange(0, 99999);
    document.execCommand("copy");
    setJustCopied(true);
    setTimeout(() => setJustCopied(false), 1500);
  };

  return (
    <div style={{ marginBottom: 16, padding: 12, background: theme.panel, borderRadius: 8, border: `1px solid ${theme.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: theme.textMuted }}>{t.exportHint}</span>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={onDownloadPng}
            style={{ padding: "4px 10px", background: "#22c55e", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>
            🖼 {t.exportPng}
          </button>
          <button onClick={handleCopy}
            style={{ padding: "4px 10px", background: "#3b82f6", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>
            {justCopied ? t.copied : t.copy}
          </button>
          <button onClick={onClose}
            style={{ padding: "4px 10px", background: theme.btnQuiet, border: "none", borderRadius: 5, color: theme.btnQuietText, fontSize: 11, cursor: "pointer" }}>{t.close}</button>
        </div>
      </div>
      <textarea ref={textRef} readOnly value={data}
        style={{ width: "100%", height: 120, background: theme.inset, color: theme.code, border: `1px solid ${theme.border}`, borderRadius: 6, padding: 8, fontSize: 11, fontFamily: "monospace", resize: "vertical", boxSizing: "border-box" }} />
    </div>
  );
}
