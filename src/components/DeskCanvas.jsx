import DeskItem from "./DeskItem.jsx";

function Grid({ deskW, deskH, scale }) {
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.08 }}>
      {Array.from({ length: Math.floor(deskW / 10) }, (_, i) => (
        <line key={`v${i}`} x1={(i + 1) * 10 * scale} y1={0} x2={(i + 1) * 10 * scale} y2={deskH * scale} stroke="#fff" strokeWidth={0.5} />
      ))}
      {Array.from({ length: Math.floor(deskH / 10) }, (_, i) => (
        <line key={`h${i}`} x1={0} y1={(i + 1) * 10 * scale} x2={deskW * scale} y2={(i + 1) * 10 * scale} stroke="#fff" strokeWidth={0.5} />
      ))}
    </svg>
  );
}

export default function DeskCanvas({
  deskW, deskH, deskR, scale, items, selected,
  onDeselect, onSelect, onDragItem, onDragStartItem, onRemoveItem, onRotateItem,
  lang, t,
}) {
  return (
    <div style={{ overflowX: "auto", paddingBottom: 8 }}>
      <div onClick={onDeselect}
        style={{ position: "relative", width: deskW * scale, height: deskH * scale,
          background: "linear-gradient(145deg, #3e2f1c 0%, #5a4230 40%, #4a3628 100%)",
          borderRadius: deskR * scale, border: "2px solid #6b5540",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)", marginBottom: 16 }}>
        <Grid deskW={deskW} deskH={deskH} scale={scale} />
        <div style={{ position: "absolute", bottom: 4, right: 8, fontSize: 10, color: "rgba(255,255,255,0.2)" }}>{t.gridLabel}</div>
        {items.map((it, idx) => (
          <DeskItem key={it.uid} item={it} scale={scale} zIdx={idx}
            onDrag={onDragItem} onDragStart={onDragStartItem} onRemove={onRemoveItem} onRotate={onRotateItem}
            selected={selected === it.uid} onSelect={onSelect} lang={lang} t={t} />
        ))}
      </div>
    </div>
  );
}
