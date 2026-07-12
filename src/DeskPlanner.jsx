import { useState } from "react";
import { SCALE } from "./constants.js";
import { labelOf } from "./i18n.js";
import { exportLayoutAsPng } from "./lib/imageExport.js";
import { useLayout } from "./hooks/useLayout.js";
import { useSaves } from "./hooks/useSaves.js";
import { useLanguage } from "./hooks/useLanguage.js";
import { useBranding } from "./hooks/useBranding.js";
import { useTheme } from "./hooks/useTheme.js";
import { useHistory } from "./hooks/useHistory.js";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts.js";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import ThemeSwitcher from "./components/ThemeSwitcher.jsx";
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
  const { mode, theme, toggle: toggleTheme } = useTheme();
  const layout = useLayout();
  const history = useHistory(layout.snapshot, layout.applyLayout);

  // Каждое дискретное действие пишет состояние «до» в историю.
  const withHistory = (fn) => (...args) => { history.record(); fn(...args); };
  const addItem = withHistory(layout.addItem);
  const removeItem = withHistory(layout.removeItem);
  const rotateItem = withHistory(layout.rotateItem);
  const duplicateItem = withHistory(layout.duplicateItem);
  const moveZUp = withHistory(layout.moveZUp);
  const moveZDown = withHistory(layout.moveZDown);
  const applyLayoutWithHistory = withHistory(layout.applyLayout);

  const { saves, saveLayout, loadSave, deleteSave } = useSaves(applyLayoutWithHistory);

  // isFirst = не автоповтор клавиши: один шаг истории на зажатие.
  useKeyboardShortcuts({
    selectedUid: layout.selected,
    onNudge: (uid, dx, dy, isFirst) => { if (isFirst) history.record(); layout.nudgeItem(uid, dx, dy); },
    onRotate: (uid, deg, isFirst) => { if (isFirst) history.record(); layout.rotateItem(uid, deg); },
    onRemove: removeItem,
    onDuplicate: duplicateItem,
    onUndo: history.undo,
    onRedo: history.redo,
    onDeselect: () => layout.setSelected(null),
  });

  const { branding, setColor, setLogo, reset: resetBranding } = useBranding();

  const [activePanel, setActivePanel] = useState(null); // 'saves' | 'export' | 'import' | 'branding' | null
  const togglePanel = (key) => setActivePanel((cur) => (cur === key ? null : key));

  const selectedItem = layout.selected !== null ? layout.items.find((i) => i.uid === layout.selected) : null;
  const exportData = JSON.stringify(layout.snapshot(), null, 2);

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, color: theme.text, fontFamily: "'IBM Plex Sans', system-ui, sans-serif", padding: "20px 16px" }}>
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
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <ThemeSwitcher mode={mode} onToggle={toggleTheme} theme={theme} t={t} />
            <LanguageSwitcher lang={lang} onChange={setLang} brandColor={branding.color} theme={theme} />
          </div>
        </div>
        <p style={{ fontSize: 13, color: theme.textFaint, margin: "0 0 16px" }}>{t.subtitle}</p>

        <DeskSettings
          deskW={layout.deskW} deskH={layout.deskH} deskR={layout.deskR}
          onWChange={layout.setDeskW} onHChange={layout.setDeskH} onRChange={layout.setDeskR}
          snap={layout.snap} onSnapChange={layout.setSnap}
          brandColor={branding.color}
          theme={theme}
          t={t}
        />

        <Toolbar
          activePanel={activePanel} onToggle={togglePanel} savesCount={saves.length}
          canUndo={history.canUndo} canRedo={history.canRedo}
          onUndo={history.undo} onRedo={history.redo}
          brandColor={branding.color} theme={theme} t={t}
        />

        {activePanel === "saves" && (
          <SavesPanel
            saves={saves} lang={lang} theme={theme} t={t}
            onSave={(name) => saveLayout(name, layout.snapshot())}
            onLoad={loadSave}
            onDelete={deleteSave}
          />
        )}
        {activePanel === "export" && (
          <ExportPanel
            data={exportData} onClose={() => setActivePanel(null)} theme={theme} t={t}
            onDownloadPng={() => exportLayoutAsPng(layout.snapshot(), SCALE, (item) => labelOf(item, lang), theme.bg)}
          />
        )}
        {activePanel === "import" && (
          <ImportPanel
            theme={theme} t={t}
            onClose={() => setActivePanel(null)}
            onApply={(data) => { applyLayoutWithHistory(data); setActivePanel(null); }}
          />
        )}
        {activePanel === "branding" && (
          <BrandingSettings
            branding={branding}
            onColorChange={setColor}
            onLogoChange={setLogo}
            onReset={resetBranding}
            theme={theme}
            t={t}
          />
        )}

        <DeskCanvas
          deskW={layout.deskW} deskH={layout.deskH} deskR={layout.deskR} scale={SCALE}
          items={layout.items} selected={layout.selected}
          onDeselect={() => layout.setSelected(null)}
          onSelect={layout.setSelected}
          onDragItem={layout.moveItem}
          onDragStartItem={history.record}
          onRemoveItem={removeItem}
          onRotateItem={rotateItem}
          lang={lang} t={t}
        />

        <SelectionToolbar
          item={selectedItem}
          onZDown={moveZDown}
          onZUp={moveZUp}
          onRotate={rotateItem}
          onDuplicate={duplicateItem}
          onRemove={removeItem}
          lang={lang} theme={theme} t={t}
        />

        <ItemCatalog onAdd={addItem} lang={lang} theme={theme} t={t} />
        <CustomItemForm onAdd={addItem} theme={theme} t={t} />
      </div>
    </div>
  );
}
