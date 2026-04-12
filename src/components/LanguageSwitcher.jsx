const LANGS = ["en", "ru"];

export default function LanguageSwitcher({ lang, onChange }) {
  return (
    <div style={{ display: "flex", gap: 4, background: "#1a1a1a", border: "1px solid #333", borderRadius: 6, padding: 2 }}>
      {LANGS.map((code) => (
        <button key={code} onClick={() => onChange(code)}
          style={{ padding: "4px 10px", background: lang === code ? "#3b82f6" : "transparent", border: "none", borderRadius: 4,
            color: lang === code ? "#fff" : "#888", fontSize: 11, fontWeight: 600, cursor: "pointer", textTransform: "uppercase" }}>
          {code}
        </button>
      ))}
    </div>
  );
}
