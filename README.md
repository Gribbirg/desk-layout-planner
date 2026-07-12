# Desk Layout Planner

Interactive top-down desk planner: drag, rotate and arrange items on your desk to plan the perfect layout.

**[Live demo → gribbirg.github.io/desk-layout-planner](https://gribbirg.github.io/desk-layout-planner/)**

[Русская версия →](docs/README.ru.md)

## Features

- Configurable desk dimensions (width, depth, corner radius); default 140×70 cm
- Catalog of 26 preset items: monitors, laptops, keyboards, peripherals, accessories, plants, etc.
- Custom items with your own name and size
- Drag-and-drop placement with pointer events (mouse & touch)
- Rotation in 5° steps, z-order control (move items up/down the stack)
- Duplicate the selected item in one click (or Ctrl+D)
- Undo / redo for all layout changes (up to 50 steps, Ctrl+Z / Ctrl+Shift+Z)
- 10 cm grid overlay; optional snap-to-grid (5 cm step)
- Keyboard shortcuts for precise adjustments (see below)
- Named layout saves (persisted in `localStorage`)
- Export/import layouts as JSON, download the layout as a PNG image
- Branding: custom accent color and logo upload (images up to 256 KB)
- Dark / light theme toggle (defaults to your system preference)
- Bilingual UI — English and Russian

### Keyboard shortcuts

Active when an item is selected (except undo/redo, which always work):

| Keys                              | Action                          |
| --------------------------------- | ------------------------------- |
| Arrow keys                        | Move by 1 cm (Shift — 10 cm)    |
| `[` / `]`                         | Rotate −5° / +5°                |
| Ctrl/Cmd+D                        | Duplicate                       |
| Delete / Backspace                | Remove                          |
| Escape                            | Deselect                        |
| Ctrl/Cmd+Z                        | Undo                            |
| Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y    | Redo                            |

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

There are no tests or linter; `npm run build` completing without warnings is
the pre-commit check.

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the app
(Node 20, `npm ci && npm run build`) and publishes `dist/` to GitHub Pages.
The Vite `base` in `vite.config.js` is `/desk-layout-planner/` — it must match
the repository name, so update it if you fork or rename the repo.

## Persistence

Everything is stored client-side in `localStorage`:

| Key                     | Contents                                    |
| ----------------------- | ------------------------------------------- |
| `desk-planner-saves`    | Named layout snapshots                      |
| `desk-planner-branding` | Accent color + logo (data URL)              |
| `desk-planner-theme`    | Theme mode (`dark` / `light`)               |
| `desk-planner-lang`     | UI language (`en` / `ru`)                   |

Exported JSON contains only the layout — `{ deskW, deskH, deskR, items[] }`,
where each item is `{ id, w, h, color, emoji, uid, x, y, rotation }` (sizes in
cm). Branding, theme and language are device-local settings and are not part
of the export.

## Stack

React 18 + Vite. No other runtime dependencies.

## Architecture

The app follows a **feature-layered architecture** with the
**Container / Presentational + Custom Hooks** pattern. Business logic lives in
hooks, UI is expressed through pure presentational components, and data /
side-effects are isolated in their own layers.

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

### Layering rules

- **Components never touch `localStorage` or other side-effects directly** —
  they receive data and callbacks via props (including the `theme` palette).
- **Hooks encapsulate state and side-effects.** The container wires hooks into
  components; it does not hold state itself except trivial UI flags
  (e.g. which settings panel is open).
- **Data and constants are static, serializable and dependency-free**, so they
  can be imported by any layer.
- **`lib/`** holds pure helpers. If it touches `window`/`localStorage`, it
  wraps errors and returns safe defaults.

### Adding things

- New predefined item → append to `src/data/catalog.js` and add a translation
  to `ITEM_LABELS` in `src/i18n.js`.
- New user-visible string → add to both `en` and `ru` blocks in `STRINGS`
  in `src/i18n.js`.
- New piece of state (e.g. undo history) → new hook in `src/hooks/`, consumed
  by the container.
- New UI panel → new presentational component in `src/components/`, mounted
  from `DeskPlanner.jsx`. Take colors from the `theme` prop, not hardcoded
  hex values, so both themes stay consistent.
