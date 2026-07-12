import { useRef, useState } from "react";
import { MAX_LOGO_BYTES } from "../constants.js";
import { readFileAsDataURL } from "../lib/storage.js";

export default function BrandingSettings({ branding, onColorChange, onLogoChange, onReset, theme, t }) {
  const fileInputRef = useRef(null);
  const [error, setError] = useState(null);

  const panelStyle = {
    padding: 14,
    background: theme.panelAlt,
    border: `1px solid ${theme.borderSubtle}`,
    borderRadius: 8,
    marginBottom: 16,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  };
  const rowStyle = { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" };
  const labelStyle = { fontSize: 13, color: theme.textMuted, minWidth: 72 };
  const btnStyle = {
    padding: "6px 12px",
    background: theme.panel,
    border: `1px solid ${theme.border}`,
    borderRadius: 6,
    color: theme.textSoft,
    fontSize: 12,
    cursor: "pointer",
  };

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
          style={{ width: 40, height: 28, background: "transparent", border: `1px solid ${theme.border}`, borderRadius: 6, padding: 0, cursor: "pointer" }}
        />
        <span style={{ fontSize: 12, color: theme.textFaint, fontVariantNumeric: "tabular-nums" }}>{branding.color}</span>
      </div>

      <div style={rowStyle}>
        <span style={labelStyle}>{t.brandLogo}</span>
        {branding.logo && (
          <img src={branding.logo} alt="logo" style={{ width: 28, height: 28, objectFit: "contain", background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 4 }} />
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
