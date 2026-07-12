import { labelOf } from "../i18n.js";

export default function SelectionToolbar({ item, onZDown, onZUp, onRotate, onDuplicate, onRemove, lang, theme, t }) {
  if (!item) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, padding: "8px 12px",
      background: theme.panel, borderRadius: 8, border: `1px solid ${theme.border}`, flexWrap: "wrap" }}>
      <span style={{ fontSize: 13, color: theme.textSoft }}>{item.emoji} {labelOf(item, lang)}</span>
      <span style={{ fontSize: 11, color: theme.textDim }}>{item.w}×{item.h} {t.cm}</span>
      <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
        <button onClick={() => onZDown(item.uid)}
          style={{ padding: "5px 10px", background: theme.btnNeutral, color: theme.btnNeutralText, border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>{t.lower}</button>
        <button onClick={() => onZUp(item.uid)}
          style={{ padding: "5px 10px", background: theme.btnNeutral, color: theme.btnNeutralText, border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>{t.upper}</button>
        <button onClick={() => onDuplicate(item.uid)}
          style={{ padding: "5px 10px", background: theme.btnNeutral, color: theme.btnNeutralText, border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>⧉ {t.duplicate}</button>
        <button onClick={() => onRotate(item.uid, -5)}
          style={{ padding: "5px 12px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, fontSize: 14, cursor: "pointer" }}>↺ -5°</button>
        <button onClick={() => onRotate(item.uid, 5)}
          style={{ padding: "5px 12px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, fontSize: 14, cursor: "pointer" }}>↻ +5°</button>
        <button onClick={() => onRemove(item.uid)}
          style={{ padding: "5px 12px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 6, fontSize: 14, cursor: "pointer" }}>{t.remove}</button>
      </div>
      <div style={{ width: "100%", fontSize: 10, color: theme.textDim }}>{t.shortcutsHint}</div>
    </div>
  );
}
