import { useRef } from "react";
import { labelOf } from "../i18n.js";

export default function DeskItem({ item, scale, zIdx, onDrag, onDragStart, onRemove, onRotate, selected, onSelect, lang, t }) {
  const ref = useRef(null);
  const dragging = useRef(false);
  const didMove = useRef(false);

  const rot = item.rotation || 0;
  const displayW = item.w * scale;
  const displayH = item.h * scale;

  const handlePointerDown = (e) => {
    e.stopPropagation();
    dragging.current = true;
    didMove.current = false;
    ref.current.setPointerCapture(e.pointerId);
    ref.current._startX = e.clientX;
    ref.current._startY = e.clientY;
    ref.current._offsetX = e.clientX - item.x * scale;
    ref.current._offsetY = e.clientY - item.y * scale;
  };
  const handlePointerMove = (e) => {
    if (!dragging.current) return;
    const dx = e.clientX - ref.current._startX;
    const dy = e.clientY - ref.current._startY;
    if (!didMove.current && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
      didMove.current = true;
      onDragStart?.(item.uid);
    }
    if (didMove.current) {
      onDrag(item.uid, (e.clientX - ref.current._offsetX) / scale, (e.clientY - ref.current._offsetY) / scale);
    }
  };
  const handlePointerUp = (e) => {
    dragging.current = false;
    ref.current.releasePointerCapture(e.pointerId);
    if (!didMove.current) onSelect(item.uid);
  };
  const handleClick = (e) => { e.stopPropagation(); };

  const rad = (rot * Math.PI) / 180;
  const bboxW = Math.abs(displayW * Math.cos(rad)) + Math.abs(displayH * Math.sin(rad));
  const bboxH = Math.abs(displayW * Math.sin(rad)) + Math.abs(displayH * Math.cos(rad));

  return (
    <div ref={ref} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onClick={handleClick}
      style={{ position: "absolute", left: item.x * scale, top: item.y * scale, width: bboxW, height: bboxH,
        cursor: "grab", userSelect: "none", touchAction: "none", zIndex: selected ? 1000 : zIdx + 1,
        display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        width: displayW, height: displayH, background: item.color, borderRadius: 4,
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
        border: selected ? "2px solid #ffd166" : "1.5px solid rgba(255,255,255,0.12)",
        boxShadow: selected ? "0 0 0 2px #ffd16688, 0 4px 12px rgba(0,0,0,0.3)" : "0 2px 6px rgba(0,0,0,0.25)",
        transform: `rotate(${rot}deg)`, transition: "border 0.15s, box-shadow 0.15s",
      }}>
        <span style={{ fontSize: Math.min(displayW, displayH) * 0.4, lineHeight: 1 }}>{item.emoji}</span>
        {Math.min(displayW, displayH) > 40 && (
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", marginTop: 2, textAlign: "center" }}>{labelOf(item, lang)}</span>
        )}
      </div>
      {selected && (
        <>
          <button onClick={(e) => { e.stopPropagation(); onRemove(item.uid); }}
            style={{ position: "absolute", top: -10, right: -10, width: 22, height: 22, borderRadius: "50%",
              background: "#ef4444", color: "#fff", border: "none", fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, zIndex: 101 }}>×</button>
          <button onClick={(e) => { e.stopPropagation(); onRotate(item.uid, 5); }}
            style={{ position: "absolute", bottom: -10, right: -10, width: 22, height: 22, borderRadius: "50%",
              background: "#3b82f6", color: "#fff", border: "none", fontSize: 11, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", zIndex: 101 }}
            title={t.rotatePlus}>↻</button>
          <button onClick={(e) => { e.stopPropagation(); onRotate(item.uid, -5); }}
            style={{ position: "absolute", bottom: -10, left: -10, width: 22, height: 22, borderRadius: "50%",
              background: "#3b82f6", color: "#fff", border: "none", fontSize: 11, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", zIndex: 101 }}
            title={t.rotateMinus}>↺</button>
        </>
      )}
    </div>
  );
}
