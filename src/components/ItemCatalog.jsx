import { ITEMS_CATALOG } from "../data/catalog.js";
import { labelOf } from "../i18n.js";

export default function ItemCatalog({ onAdd, lang, t }) {
  return (
    <>
      <h2 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px", color: "#aaa" }}>{t.addItem}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {ITEMS_CATALOG.map((cat) => (
          <button key={cat.id} onClick={() => onAdd(cat)}
            style={{ padding: "6px 10px", background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 6,
              color: "#ccc", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#252525")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#1a1a1a")}>
            <span>{cat.emoji}</span><span>{labelOf(cat, lang)}</span>
            <span style={{ color: "#666", fontSize: 10 }}>{cat.w}×{cat.h}</span>
          </button>
        ))}
      </div>
    </>
  );
}
