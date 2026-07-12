import { ITEMS_CATALOG } from "../data/catalog.js";
import { labelOf } from "../i18n.js";

export default function ItemCatalog({ onAdd, lang, theme, t }) {
  return (
    <>
      <h2 style={{ fontSize: 14, fontWeight: 600, margin: "0 0 8px", color: theme.textMuted }}>{t.addItem}</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {ITEMS_CATALOG.map((cat) => (
          <button key={cat.id} onClick={() => onAdd(cat)}
            style={{ padding: "6px 10px", background: theme.panel, border: `1px solid ${theme.borderSubtle}`, borderRadius: 6,
              color: theme.textSoft, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
            onMouseEnter={(e) => (e.currentTarget.style.background = theme.hover)}
            onMouseLeave={(e) => (e.currentTarget.style.background = theme.panel)}>
            <span>{cat.emoji}</span><span>{labelOf(cat, lang)}</span>
            <span style={{ color: theme.textDim, fontSize: 10 }}>{cat.w}×{cat.h}</span>
          </button>
        ))}
      </div>
    </>
  );
}
