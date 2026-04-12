import { useState, useRef, useCallback, useEffect } from "react";

const STORAGE_KEY = "desk-planner-saves";

function loadSavesFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSavesToStorage(saves) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saves)); } catch {}
}

const ITEMS_CATALOG = [
  { id: "monitor27", label: 'Монитор 27"', w: 62, h: 8, color: "#2d2d2d", emoji: "🖥️" },
  { id: "monitor27v", label: 'Монитор 27" верт.', w: 36, h: 8, color: "#2d2d2d", emoji: "🖥️" },
  { id: "monitor24", label: 'Монитор 24"', w: 54, h: 7, color: "#3a3a3a", emoji: "🖥️" },
  { id: "monitor24v", label: 'Монитор 24" верт.', w: 31, h: 7, color: "#3a3a3a", emoji: "🖥️" },
  { id: "stand27", label: 'Подставка монитора', w: 24, h: 20, color: "#222", emoji: "🦶" },
  { id: "monitor_arm", label: "Кронштейн", w: 6, h: 6, color: "#444", emoji: "🔩" },
  { id: "laptop15", label: 'Ноутбук 15"', w: 36, h: 25, color: "#4a4a4a", emoji: "💻" },
  { id: "laptop13", label: 'Ноутбук 13"', w: 31, h: 22, color: "#4a4a4a", emoji: "💻" },
  { id: "keyboard", label: "Клавиатура", w: 44, h: 13, color: "#555", emoji: "⌨️" },
  { id: "keyboard_compact", label: "Клавиатура 60%", w: 29, h: 10, color: "#555", emoji: "⌨️" },
  { id: "mouse", label: "Мышь", w: 7, h: 12, color: "#666", emoji: "🖱️" },
  { id: "mousepad", label: "Коврик", w: 28, h: 24, color: "#1a1a2e", emoji: "🟫" },
  { id: "mousepad_xl", label: "Коврик XL", w: 90, h: 40, color: "#1a1a2e", emoji: "🟫" },
  { id: "cup", label: "Кружка", w: 9, h: 9, color: "#8B4513", emoji: "☕" },
  { id: "lamp", label: "Лампа", w: 15, h: 15, color: "#DAA520", emoji: "💡" },
  { id: "speaker_l", label: "Колонка Л", w: 10, h: 15, color: "#2f2f2f", emoji: "🔊" },
  { id: "speaker_r", label: "Колонка П", w: 10, h: 15, color: "#2f2f2f", emoji: "🔊" },
  { id: "plant", label: "Растение", w: 12, h: 12, color: "#2E7D32", emoji: "🌿" },
  { id: "book_stack", label: "Книги", w: 20, h: 15, color: "#5D4037", emoji: "📚" },
  { id: "tablet", label: "Планшет", w: 18, h: 25, color: "#333", emoji: "📱" },
  { id: "dock", label: "Док-станция", w: 20, h: 8, color: "#444", emoji: "🔌" },
  { id: "headphones", label: "Наушники", w: 18, h: 18, color: "#333", emoji: "🎧" },
  { id: "mic", label: "Микрофон", w: 10, h: 10, color: "#555", emoji: "🎙️" },
  { id: "printer", label: "Принтер", w: 30, h: 40, color: "#3d3d3d", emoji: "🖨️" },
  { id: "pc_tower", label: "Системный блок", w: 21, h: 45, color: "#1a1a1a", emoji: "🖥️" },
  { id: "yandex_max", label: "Яндекс Станция Макс", w: 14, h: 14, color: "#1a1a2e", emoji: "🔊" },
];

const SCALE = 4.5;

function DeskItem({ item, scale, zIdx, onDrag, onRemove, onRotate, selected, onSelect }) {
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
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) didMove.current = true;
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
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", marginTop: 2, textAlign: "center" }}>{item.label}</span>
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
            title="Повернуть +5°">↻</button>
          <button onClick={(e) => { e.stopPropagation(); onRotate(item.uid, -5); }}
            style={{ position: "absolute", bottom: -10, left: -10, width: 22, height: 22, borderRadius: "50%",
              background: "#3b82f6", color: "#fff", border: "none", fontSize: 11, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", zIndex: 101 }}
            title="Повернуть -5°">↺</button>
        </>
      )}
    </div>
  );
}

export default function DeskPlanner() {
  const [deskW, setDeskW] = useState(140);
  const [deskH, setDeskH] = useState(70);
  const [deskR, setDeskR] = useState(2);
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [uidCounter, setUidCounter] = useState(0);
  const scale = SCALE;

  const addItem = (catItem) => {
    const uid = uidCounter;
    setUidCounter((c) => c + 1);
    setItems((prev) => [...prev, { ...catItem, uid, x: deskW / 2 - catItem.w / 2, y: deskH / 2 - catItem.h / 2, rotation: 0 }]);
    setSelected(uid);
  };
  const moveItem = useCallback((uid, x, y) => { setItems((p) => p.map((it) => (it.uid === uid ? { ...it, x, y } : it))); }, []);
  const removeItem = useCallback((uid) => { setItems((p) => p.filter((it) => it.uid !== uid)); setSelected(null); }, []);
  const rotateItem = useCallback((uid, deg) => { setItems((p) => p.map((it) => (it.uid === uid ? { ...it, rotation: (it.rotation || 0) + deg } : it))); }, []);
  const moveZUp = useCallback((uid) => {
    setItems((p) => {
      const idx = p.findIndex(i => i.uid === uid);
      if (idx < p.length - 1) { const n = [...p]; [n[idx], n[idx+1]] = [n[idx+1], n[idx]]; return n; }
      return p;
    });
  }, []);
  const moveZDown = useCallback((uid) => {
    setItems((p) => {
      const idx = p.findIndex(i => i.uid === uid);
      if (idx > 0) { const n = [...p]; [n[idx], n[idx-1]] = [n[idx-1], n[idx]]; return n; }
      return p;
    });
  }, []);
  const [showExport, setShowExport] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [showSaves, setShowSaves] = useState(false);
  const [importText, setImportText] = useState("");
  const [copyLabel, setCopyLabel] = useState("Копировать");
  const exportRef = useRef(null);
  const [customName, setCustomName] = useState("");
  const [customW, setCustomW] = useState(20);
  const [customH, setCustomH] = useState(20);
  const [saves, setSaves] = useState(() => loadSavesFromStorage());
  const [saveName, setSaveName] = useState("");
  const exportData = JSON.stringify({ deskW, deskH, deskR, items }, null, 2);

  useEffect(() => { writeSavesToStorage(saves); }, [saves]);

  const applyLayout = (data) => {
    if (data.deskW) setDeskW(data.deskW);
    if (data.deskH) setDeskH(data.deskH);
    if (data.deskR != null) setDeskR(data.deskR);
    if (Array.isArray(data.items)) {
      setItems(data.items);
      setUidCounter(Math.max(0, ...data.items.map(i => i.uid || 0)) + 1);
    }
    setSelected(null);
  };

  const doImport = () => {
    try {
      applyLayout(JSON.parse(importText));
      setShowImport(false);
      setImportText("");
    } catch { alert("Неверный формат JSON"); }
  };

  const saveLayout = () => {
    const name = saveName.trim();
    if (!name) return;
    const snapshot = { deskW, deskH, deskR, items };
    setSaves((prev) => {
      const existing = prev.findIndex((s) => s.name === name);
      const entry = { id: existing >= 0 ? prev[existing].id : Date.now(), name, savedAt: new Date().toISOString(), data: snapshot };
      if (existing >= 0) { const next = [...prev]; next[existing] = entry; return next; }
      return [entry, ...prev];
    });
    setSaveName("");
  };

  const loadSave = (id) => {
    const s = saves.find((x) => x.id === id);
    if (s) applyLayout(s.data);
  };

  const deleteSave = (id) => {
    if (!confirm("Удалить это сохранение?")) return;
    setSaves((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#e8e8e8", fontFamily: "'IBM Plex Sans', system-ui, sans-serif", padding: "20px 16px" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 4px" }}>Планировщик стола</h1>
        <p style={{ fontSize: 13, color: "#888", margin: "0 0 16px" }}>Вид сверху · перетаскивай · ↻↺ поворот · × удалить</p>

        <div style={{ display: "flex", gap: 24, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#aaa", minWidth: 72 }}>Ширина</span>
            <input type="range" min={40} max={250} step={5} value={deskW} onChange={(e) => setDeskW(+e.target.value)}
              style={{ width: 120, accentColor: "#6b5540" }} />
            <span style={{ fontSize: 14, color: "#e8e8e8", minWidth: 50, fontVariantNumeric: "tabular-nums" }}>{deskW} см</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#aaa", minWidth: 72 }}>Глубина</span>
            <input type="range" min={30} max={120} step={5} value={deskH} onChange={(e) => setDeskH(+e.target.value)}
              style={{ width: 120, accentColor: "#6b5540" }} />
            <span style={{ fontSize: 14, color: "#e8e8e8", minWidth: 50, fontVariantNumeric: "tabular-nums" }}>{deskH} см</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#aaa", minWidth: 72 }}>Радиус</span>
            <input type="range" min={0} max={35} step={1} value={deskR} onChange={(e) => setDeskR(+e.target.value)}
              style={{ width: 120, accentColor: "#6b5540" }} />
            <span style={{ fontSize: 14, color: "#e8e8e8", minWidth: 50, fontVariantNumeric: "tabular-nums" }}>{deskR} см</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
          <button onClick={() => { setShowSaves((v) => !v); setShowExport(false); setShowImport(false); }}
            style={{ padding: "6px 14px", background: showSaves ? "#2a2a2a" : "#1a1a1a", border: "1px solid #333", borderRadius: 6, color: "#ccc", fontSize: 12, cursor: "pointer" }}>
            ⭐ Мои сохранения {saves.length > 0 && <span style={{ color: "#666", marginLeft: 4 }}>({saves.length})</span>}
          </button>
          <button onClick={() => { setShowExport(true); setShowImport(false); setShowSaves(false); }}
            style={{ padding: "6px 14px", background: "#1a1a1a", border: "1px solid #333", borderRadius: 6, color: "#ccc", fontSize: 12, cursor: "pointer" }}>
            💾 Экспорт JSON
          </button>
          <button onClick={() => { setShowImport(true); setShowExport(false); setShowSaves(false); }}
            style={{ padding: "6px 14px", background: "#1a1a1a", border: "1px solid #333", borderRadius: 6, color: "#ccc", fontSize: 12, cursor: "pointer" }}>
            📂 Импорт JSON
          </button>
        </div>

        {showSaves && (
          <div style={{ marginBottom: 16, padding: 12, background: "#1a1a1a", borderRadius: 8, border: "1px solid #333" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
              <input value={saveName} onChange={(e) => setSaveName(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") saveLayout(); }}
                placeholder="Название сохранения"
                style={{ flex: "1 1 200px", padding: "6px 10px", background: "#111", border: "1px solid #333", borderRadius: 6, color: "#e8e8e8", fontSize: 12 }} />
              <button onClick={saveLayout} disabled={!saveName.trim()}
                style={{ padding: "6px 14px", background: saveName.trim() ? "#22c55e" : "#333", border: "none", borderRadius: 6, color: "#fff", fontSize: 12, cursor: saveName.trim() ? "pointer" : "not-allowed" }}>
                Сохранить текущую
              </button>
            </div>
            {saves.length === 0 ? (
              <div style={{ fontSize: 12, color: "#666", padding: "8px 2px" }}>Пока нет сохранений. Введи название и нажми «Сохранить текущую».</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 260, overflowY: "auto" }}>
                {saves.map((s) => (
                  <div key={s.id}
                    style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", background: "#111", borderRadius: 6, border: "1px solid #262626" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, color: "#e8e8e8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</div>
                      <div style={{ fontSize: 10, color: "#666" }}>
                        {new Date(s.savedAt).toLocaleString()} · {s.data.items?.length || 0} предм. · {s.data.deskW}×{s.data.deskH} см
                      </div>
                    </div>
                    <button onClick={() => loadSave(s.id)}
                      style={{ padding: "5px 10px", background: "#3b82f6", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>Загрузить</button>
                    <button onClick={() => deleteSave(s.id)}
                      style={{ padding: "5px 10px", background: "#ef4444", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {showExport && (
          <div style={{ marginBottom: 16, padding: 12, background: "#1a1a1a", borderRadius: 8, border: "1px solid #333" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#aaa" }}>Скопируй этот JSON:</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => {
                    const ta = exportRef.current;
                    if (ta) { ta.select(); ta.setSelectionRange(0, 99999); document.execCommand("copy"); setCopyLabel("Скопировано!"); setTimeout(() => setCopyLabel("Копировать"), 1500); }
                  }}
                  style={{ padding: "4px 10px", background: "#3b82f6", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>{copyLabel}</button>
                <button onClick={() => { setShowExport(false); setCopyLabel("Копировать"); }}
                  style={{ padding: "4px 10px", background: "#333", border: "none", borderRadius: 5, color: "#aaa", fontSize: 11, cursor: "pointer" }}>Закрыть</button>
              </div>
            </div>
            <textarea ref={exportRef} readOnly value={exportData}
              style={{ width: "100%", height: 120, background: "#111", color: "#8b8", border: "1px solid #333", borderRadius: 6, padding: 8, fontSize: 11, fontFamily: "monospace", resize: "vertical", boxSizing: "border-box" }} />
          </div>
        )}

        {showImport && (
          <div style={{ marginBottom: 16, padding: 12, background: "#1a1a1a", borderRadius: 8, border: "1px solid #333" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#aaa" }}>Вставь JSON сюда:</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={doImport}
                  style={{ padding: "4px 10px", background: "#22c55e", border: "none", borderRadius: 5, color: "#fff", fontSize: 11, cursor: "pointer" }}>Применить</button>
                <button onClick={() => setShowImport(false)}
                  style={{ padding: "4px 10px", background: "#333", border: "none", borderRadius: 5, color: "#aaa", fontSize: 11, cursor: "pointer" }}>Закрыть</button>
              </div>
            </div>
            <textarea value={importText} onChange={(e) => setImportText(e.target.value)} placeholder='{"deskW":140,"deskH":70,"items":[...]}'
              style={{ width: "100%", height: 120, background: "#111", color: "#e8e8e8", border: "1px solid #333", borderRadius: 6, padding: 8, fontSize: 11, fontFamily: "monospace", resize: "vertical", boxSizing: "border-box" }} />
          </div>
        )}

        <div style={{ overflowX: "auto", paddingBottom: 8 }}>
          <div onClick={() => setSelected(null)}
            style={{ position: "relative", width: deskW * scale, height: deskH * scale,
              background: "linear-gradient(145deg, #3e2f1c 0%, #5a4230 40%, #4a3628 100%)",
              borderRadius: deskR * scale, border: "2px solid #6b5540",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)", marginBottom: 16 }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.08 }}>
              {Array.from({ length: Math.floor(deskW / 10) }, (_, i) => (
                <line key={`v${i}`} x1={(i+1)*10*scale} y1={0} x2={(i+1)*10*scale} y2={deskH*scale} stroke="#fff" strokeWidth={0.5} />
              ))}
              {Array.from({ length: Math.floor(deskH / 10) }, (_, i) => (
                <line key={`h${i}`} x1={0} y1={(i+1)*10*scale} x2={deskW*scale} y2={(i+1)*10*scale} stroke="#fff" strokeWidth={0.5} />
              ))}
            </svg>
            <div style={{ position: "absolute", bottom: 4, right: 8, fontSize: 10, color: "rgba(255,255,255,0.2)" }}>сетка 10 см</div>
            {items.map((it, idx) => (
              <DeskItem key={it.uid} item={it} scale={scale} zIdx={idx} onDrag={moveItem} onRemove={removeItem} onRotate={rotateItem} selected={selected === it.uid} onSelect={setSelected} />
            ))}
          </div>
        </div>

        {selected !== null && items.find(i => i.uid === selected) && (() => {
          const sel = items.find(i => i.uid === selected);
          return (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, padding: "8px 12px",
              background: "#1a1a1a", borderRadius: 8, border: "1px solid #333", flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: "#ccc" }}>{sel.emoji} {sel.label}</span>
              <span style={{ fontSize: 11, color: "#666" }}>{sel.w}×{sel.h} см</span>
              <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
                <button onClick={() => moveZDown(sel.uid)}
                  style={{ padding: "5px 10px", background: "#555", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>▼ Ниже</button>
                <button onClick={() => moveZUp(sel.uid)}
                  style={{ padding: "5px 10px", background: "#555", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>▲ Выше</button>
                <button onClick={() => rotateItem(sel.uid, -5)}
                  style={{ padding: "5px 12px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, fontSize: 14, cursor: "pointer" }}>↺ -5°</button>
                <button onClick={() => rotateItem(sel.uid, 5)}
                  style={{ padding: "5px 12px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, fontSize: 14, cursor: "pointer" }}>↻ +5°</button>
                <button onClick={() => removeItem(sel.uid)}
                  style={{ padding: "5px 12px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 6, fontSize: 14, cursor: "pointer" }}>Удалить</button>
              </div>
            </div>
          );
        })()}

        <h2 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px", color: "#aaa" }}>Добавить предмет</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {ITEMS_CATALOG.map((cat) => (
            <button key={cat.id} onClick={() => addItem(cat)}
              style={{ padding: "6px 10px", background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 6,
                color: "#ccc", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#252525")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1a1a")}>
              <span>{cat.emoji}</span><span>{cat.label}</span>
              <span style={{ color: "#666", fontSize: 10 }}>{cat.w}×{cat.h}</span>
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
          <input value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="Название"
            style={{ width: 110, padding: "6px 8px", background: "#1a1a1a", border: "1px solid #333", borderRadius: 6, color: "#e8e8e8", fontSize: 12 }} />
          <input type="number" value={customW} onChange={(e) => setCustomW(Math.max(1, +e.target.value || 1))} placeholder="Ш"
            style={{ width: 52, padding: "6px 8px", background: "#1a1a1a", border: "1px solid #333", borderRadius: 6, color: "#e8e8e8", fontSize: 12 }} />
          <span style={{ fontSize: 11, color: "#666" }}>×</span>
          <input type="number" value={customH} onChange={(e) => setCustomH(Math.max(1, +e.target.value || 1))} placeholder="Г"
            style={{ width: 52, padding: "6px 8px", background: "#1a1a1a", border: "1px solid #333", borderRadius: 6, color: "#e8e8e8", fontSize: 12 }} />
          <span style={{ fontSize: 11, color: "#666" }}>см</span>
          <button onClick={() => { if (!customName.trim()) return; addItem({ id: "custom_" + Date.now(), label: customName.trim(), w: customW, h: customH, color: "#6b5540", emoji: "📦" }); }}
            style={{ padding: "6px 12px", background: "#22c55e", border: "none", borderRadius: 6, color: "#fff", fontSize: 12, cursor: "pointer" }}>
            + Добавить
          </button>
        </div>
      </div>
    </div>
  );
}
