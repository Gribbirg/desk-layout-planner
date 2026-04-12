function Slider({ label, value, onChange, min, max, step, unit, accentColor }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 13, color: "#aaa", minWidth: 72 }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)}
        style={{ width: 120, accentColor }} />
      <span style={{ fontSize: 14, color: "#e8e8e8", minWidth: 55, fontVariantNumeric: "tabular-nums" }}>{value} {unit}</span>
    </div>
  );
}

export default function DeskSettings({ deskW, deskH, deskR, onWChange, onHChange, onRChange, brandColor, t }) {
  return (
    <div style={{ display: "flex", gap: 24, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
      <Slider label={t.widthLabel}  value={deskW} onChange={onWChange} min={40} max={250} step={5} unit={t.cm} accentColor={brandColor} />
      <Slider label={t.depthLabel}  value={deskH} onChange={onHChange} min={30} max={120} step={5} unit={t.cm} accentColor={brandColor} />
      <Slider label={t.radiusLabel} value={deskR} onChange={onRChange} min={0}  max={35}  step={1} unit={t.cm} accentColor={brandColor} />
    </div>
  );
}
