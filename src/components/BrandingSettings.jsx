import { useRef, useState } from "react";
import { MAX_LOGO_BYTES } from "../constants.js";
import { readFileAsDataURL } from "../lib/storage.js";

const panelStyle = {
  padding: 14,
  background: "#141414",
  border: "1px solid #2a2a2a",
  borderRadius: 8,
  marginBottom: 16,
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

const rowStyle = { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" };
const labelStyle = { fontSize: 13, color: "#aaa", minWidth: 72 };
const btnStyle = {
  padding: "6px 12px",
  background: "#1a1a1a",
  border: "1px solid #333",
  borderRadius: 6,
  color: "#ccc",
  fontSize: 12,
  cursor: "pointer",
};

export default function BrandingSettings({ branding, onColorChange, onLogoChange, onReset, t }) {
  const fileInputRef = useRef(null);
  const [error, setError] = useState(null);

  const handleFile = async (file) => {
    setError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError(t.logoInvalid); return; }
    if (file.size > MAX_LOGO_BYTES) { setError(t.logoTooLarge); return; }
    try {
      const dataUrl = await readFileAsDataURL(file);
      onLogoChange(dataUrl);
    } catch {
      setError(t.logoInvalid);
    }
  };

  return (
    <div style={panelStyle}>
      <div style={rowStyle}>
        <span style={labelStyle}>{t.brandColor}</span>
        <input
          type="color"
          value={branding.color}
          onChange={(e) => onColorChange(e.target.value)}
          style={{ width: 40, height: 28, background: "transparent", border: "1px solid #333", borderRadius: 6, padding: 0, cursor: "pointer" }}
        />
        <span style={{ fontSize: 12, color: "#888", fontVariantNumeric: "tabular-nums" }}>{branding.color}</span>
      </div>

      <div style={rowStyle}>
        <span style={labelStyle}>{t.brandLogo}</span>
        {branding.logo && (
          <img src={branding.logo} alt="logo" style={{ width: 28, height: 28, objectFit: "contain", background: "#0f0f0f", border: "1px solid #333", borderRadius: 4 }} />
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFile(e.target.files?.[0])}
          style={{ display: "none" }}
        />
        <button type="button" onClick={() => fileInputRef.current?.click()} style={btnStyle}>
          {t.uploadLogo}
        </button>
        {branding.logo && (
          <button type="button" onClick={() => { onLogoChange(null); if (fileInputRef.current) fileInputRef.current.value = ""; setError(null); }} style={btnStyle}>
            {t.removeLogo}
          </button>
        )}
        <button type="button" onClick={() => { onReset(); if (fileInputRef.current) fileInputRef.current.value = ""; setError(null); }} style={btnStyle}>
          {t.resetBranding}
        </button>
      </div>

      {error && <div style={{ fontSize: 12, color: "#e8625a" }}>{error}</div>}
    </div>
  );
}
