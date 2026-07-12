function Slider({ label, value, onChange, min, max, step, unit, accentColor, theme }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 13, color: theme.textMuted, minWidth: 72 }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)}
        style={{ width: 120, accentColor }} />
      <span style={{ fontSize: 14, color: theme.text, minWidth: 55, fontVariantNumeric: "tabular-nums" }}>{value} {unit}</span>
    </div>
  );
}

export default function DeskSettings({ deskW, deskH, deskR, onWChange, onHChange, onRChange, snap, onSnapChange, brandColor, theme, t }) {
  return (
    <div style={{ display: "flex", gap: 24, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
      <Slider label={t.widthLabel}  value={deskW} onChange={onWChange} min={40} max={250} step={5} unit={t.cm} accentColor={brandColor} theme={theme} />
      <Slider label={t.depthLabel}  value={deskH} onChange={onHChange} min={30} max={120} step={5} unit={t.cm} accentColor={brandColor} theme={theme} />
      <Slider label={t.radiusLabel} value={deskR} onChange={onRChange} min={0}  max={35}  step={1} unit={t.cm} accentColor={brandColor} theme={theme} />
      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: theme.textMuted, cursor: "pointer" }}>
        <input type="checkbox" checked={snap} onChange={(e) => onSnapChange(e.target.checked)} style={{ accentColor: brandColor, cursor: "pointer" }} />
        {t.snapToGrid}
      </label>
    </div>
  );
}
