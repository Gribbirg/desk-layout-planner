import { useState } from "react";
import { SCALE } from "./constants.js";
import { useLayout } from "./hooks/useLayout.js";
import { useSaves } from "./hooks/useSaves.js";
import { useLanguage } from "./hooks/useLanguage.js";
import { useBranding } from "./hooks/useBranding.js";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import DeskSettings from "./components/DeskSettings.jsx";
import Toolbar from "./components/Toolbar.jsx";
import SavesPanel from "./components/SavesPanel.jsx";
import ExportPanel from "./components/ExportPanel.jsx";
import ImportPanel from "./components/ImportPanel.jsx";
import BrandingSettings from "./components/BrandingSettings.jsx";
import DeskCanvas from "./components/DeskCanvas.jsx";
import SelectionToolbar from "./components/SelectionToolbar.jsx";
import ItemCatalog from "./components/ItemCatalog.jsx";
import CustomItemForm from "./components/CustomItemForm.jsx";

export default function DeskPlanner() {
  const { lang, setLang, t } = useLanguage();
  const layout = useLayout();
  const { saves, saveLayout, loadSave, deleteSave } = useSaves(layout.applyLayout);
  const { branding, setColor, setLogo, reset: resetBranding } = useBranding();

  const [activePanel, setActivePanel] = useState(null); // 'saves' | 'export' | 'import' | 'branding' | null
  const togglePanel = (key) => setActivePanel((cur) => (cur === key ? null : key));

  const selectedItem = layout.selected !== null ? layout.items.find((i) => i.uid === layout.selected) : null;
  const exportData = JSON.stringify(layout.snapshot(), null, 2);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#e8e8e8", fontFamily: "'IBM Plex Sans', system-ui, sans-serif", padding: "20px 16px" }}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {branding.logo && (
              <img src={branding.logo} alt="logo"
                style={{ width: 28, height: 28, objectFit: "contain", borderRadius: 4 }} />
            )}
            <h1 style={{ fontSize: 22, fontWeight: 600, margin: 0, color: branding.color }}>{t.title}</h1>
          </div>
          <LanguageSwitcher lang={lang} onChange={setLang} brandColor={branding.color} />
        </div>
        <p style={{ fontSize: 13, color: "#888", margin: "0 0 16px" }}>{t.subtitle}</p>

        <DeskSettings
          deskW={layout.deskW} deskH={layout.deskH} deskR={layout.deskR}
          onWChange={layout.setDeskW} onHChange={layout.setDeskH} onRChange={layout.setDeskR}
          brandColor={branding.color}
          t={t}
        />

        <Toolbar activePanel={activePanel} onToggle={togglePanel} savesCount={saves.length} brandColor={branding.color} t={t} />

        {activePanel === "saves" && (
          <SavesPanel
            saves={saves} lang={lang} t={t}
            onSave={(name) => saveLayout(name, layout.snapshot())}
            onLoad={loadSave}
            onDelete={deleteSave}
          />
        )}
        {activePanel === "export" && (
          <ExportPanel data={exportData} onClose={() => setActivePanel(null)} t={t} />
        )}
        {activePanel === "import" && (
          <ImportPanel
            t={t}
            onClose={() => setActivePanel(null)}
            onApply={(data) => { layout.applyLayout(data); setActivePanel(null); }}
          />
        )}
        {activePanel === "branding" && (
          <BrandingSettings
            branding={branding}
            onColorChange={setColor}
            onLogoChange={setLogo}
            onReset={resetBranding}
            t={t}
          />
        )}

        <DeskCanvas
          deskW={layout.deskW} deskH={layout.deskH} deskR={layout.deskR} scale={SCALE}
          items={layout.items} selected={layout.selected}
          onDeselect={() => layout.setSelected(null)}
          onSelect={layout.setSelected}
          onDragItem={layout.moveItem}
          onRemoveItem={layout.removeItem}
          onRotateItem={layout.rotateItem}
          lang={lang} t={t}
        />

        <SelectionToolbar
          item={selectedItem}
          onZDown={layout.moveZDown}
          onZUp={layout.moveZUp}
          onRotate={layout.rotateItem}
          onRemove={layout.removeItem}
          lang={lang} t={t}
        />

        <ItemCatalog onAdd={layout.addItem} lang={lang} t={t} />
        <CustomItemForm onAdd={layout.addItem} t={t} />
      </div>
    </div>
  );
}
