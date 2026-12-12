# Desk Layout Planner architecture

[Cross-project working agreements](../AGENTS.md) · [Local architecture rules](../CLAUDE.md) · [Decision log](decisions/README.md)

## Entry point and boundaries

Vite serves [index.html](../index.html). [src/main.jsx](../src/main.jsx) mounts the React 18 tree in `#root` under Strict Mode. [DeskPlanner.jsx](../src/DeskPlanner.jsx) is the sole container. It composes custom hooks, chooses the active panel and passes data and callbacks down to presentational components. The app runs in the browser with React and React DOM. There is no backend, router or global store.

## From an edit to a snapshot

1. `ItemCatalog` reads presets from `src/data/catalog.js`. `CustomItemForm` supplies the user's label and dimensions. `useLayout` centers a new item, appends it to the stack and selects it.
2. `DeskCanvas` and `DeskItem` display centimeter coordinates using `SCALE` from `src/constants.js`. Pointer drags use `moveItem` with optional 5 cm snapping. The visible grid has a separate 10 cm interval. `useKeyboardShortcuts` ignores editable controls and uses physical letter and bracket codes across keyboard layouts. Nudges bypass snapping.
3. `id` identifies an item type. Each instance has its own `uid` from a ref counter, including duplicates. Array order controls stacking. Update items immutably because history and saves retain references to the snapshot array.
4. `snapshot()` returns `{ deskW, deskH, deskR, items }`. Selection and snapping are transient. `applyLayout` clears selection and advances the counter beyond restored IDs when applying an item array. Keep zero valid for both a corner radius and a selected UID.

## History and storage

The container records the previous snapshot before discrete item edits, loads and imports. Record once on drag start and once per held nudge or rotation key. Recording inside `moveItem` would consume history on every pointer movement. The dimension sliders call setters directly. Dimensions are captured in snapshots but slider changes have no independent history step.

`useHistory` keeps up to 50 past states. Undo moves the current snapshot to the future stack and restores the previous one. Redo reverses that transfer. A new recording clears the future stack.

`useSaves` initializes from `src/lib/storage.js` and writes the list after changes. Entries contain `id`, `name`, `savedAt` and `data`. Matching a trimmed name replaces the entry and preserves its ID. Storage helpers catch failures, so in-memory saves can outlive a failed write only until reload.

`useBranding` persists the accent and logo data URL. `useLanguage` synchronizes the document language and title. `useTheme` applies the stored or system preference to the color scheme and body background. See the [storage keys](../README.md#save-and-share).

## Exchange and rendering

The container serializes the snapshot for `ExportPanel`. `ImportPanel` parses pasted JSON and delegates to the container. Parsing does not validate the full item schema. Preserve custom labels and unique numeric instance IDs across round trips. `src/lib/imageExport.js` draws a separate canvas using the snapshot, scale, localized labels and theme background, then downloads a PNG. Check both renderers when changing geometry.

## Source map

```
src/
├── main.jsx                 # React entry point
├── DeskPlanner.jsx          # Container — composes hooks + components, owns no business logic
├── constants.js             # App-wide constants (SCALE, storage keys, branding limits)
├── i18n.js                  # Translation dictionaries + helpers
├── theme.js                 # Dark/light palettes + theme mode load/save
├── data/
│   └── catalog.js           # Static ITEMS_CATALOG (26 presets)
├── lib/                     # Side-effect helpers (pure except for I/O)
│   ├── storage.js           # localStorage read/write (saves, branding) + FileReader helper
│   └── imageExport.js       # Renders the layout to <canvas> and downloads a PNG
├── hooks/                   # Stateful logic — one hook per concern
│   ├── useLayout.js         # Desk dimensions, items, selection, snap, CRUD + z-order
│   ├── useSaves.js          # Named layout snapshots in localStorage
│   ├── useLanguage.js       # Active language + translation dictionary
│   ├── useBranding.js       # Accent color + logo, persisted
│   ├── useTheme.js          # Dark/light mode, persisted, syncs color-scheme
│   ├── useHistory.js        # Undo/redo stacks of layout snapshots
│   └── useKeyboardShortcuts.js # Global keydown handling for the shortcuts above
└── components/              # Presentational (dumb) components — props in, JSX out
    ├── LanguageSwitcher.jsx
    ├── ThemeSwitcher.jsx    # Dark/light toggle button
    ├── DeskSettings.jsx     # Width / depth / radius sliders
    ├── Toolbar.jsx          # Saves / Export / Import / Branding tabs
    ├── SavesPanel.jsx
    ├── ExportPanel.jsx
    ├── ImportPanel.jsx
    ├── BrandingSettings.jsx # Accent color picker + logo upload
    ├── DeskCanvas.jsx       # Desk surface + grid + items layer
    ├── DeskItem.jsx         # Draggable/rotatable item with pointer events
    ├── SelectionToolbar.jsx # Actions for the selected item
    ├── ItemCatalog.jsx      # Buttons to add predefined items
    └── CustomItemForm.jsx   # Form to add custom-sized item
```

## Extending the planner

- Add domain state in a dedicated hook and compose it in the container. Keep component state local to controls such as text inputs. Put browser I/O behind hooks or helpers with safe error handling.
- Keep data and constants static and serializable. Lower layers must not import hooks or components. Put shared measurements and limits in `src/constants.js`.
- Pair presets in `src/data/catalog.js` with `ITEM_LABELS` in `src/i18n.js`. Add interface text to both `STRINGS.en` and `STRINGS.ru` and use `t` in components.
- Mount new panels from the container. Use inline styles and the `theme` prop for controls. Keep the desk and item colors consistent across themes.

## Verification

Run `npm ci`, `npm run build` and `npm run preview`. Check for new warnings and follow the [manual check](../README.md#check-a-change). After loading a named save, duplicate an item and move the copy independently to verify ID allocation. Switch language and theme and verify the restored geometry stays fixed. Record changes to these boundaries and their trade-offs in the [decision log](decisions/README.md).
