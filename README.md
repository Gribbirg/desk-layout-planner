# Desk Layout Planner

Interactive top-down desk planner: drag, rotate and arrange items on your desk to plan the perfect layout.

**[Live demo → gribbirg.github.io/desk-layout-planner](https://gribbirg.github.io/desk-layout-planner/)**

[Русская версия →](docs/README.ru.md)

## Features

- Configurable desk dimensions (width, depth, corner radius)
- Rich catalog of items: monitors, laptops, keyboards, peripherals, accessories, plants, etc.
- Drag-and-drop placement with pointer events (mouse & touch)
- Rotation in 5° steps
- Z-order control (move items up/down the stack)
- Custom items with your own name and size
- Export/import layouts as JSON
- 10 cm grid overlay for accurate measurements

## Getting started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Stack

React 18 + Vite.

## Architecture

The app follows a **feature-layered architecture** with the
**Container / Presentational + Custom Hooks** pattern. Business logic lives in
hooks, UI is expressed through pure presentational components, and data /
side-effects are isolated in their own layers.

```
src/
├── main.jsx                 # React entry point
├── DeskPlanner.jsx          # Container — composes hooks + components, owns no business logic
├── constants.js             # App-wide constants (SCALE, storage keys)
├── i18n.js                  # Translation dictionaries + helpers
├── data/
│   └── catalog.js           # Static ITEMS_CATALOG
├── lib/                     # Side-effect helpers (pure except for I/O)
│   └── storage.js           # localStorage read/write for saves
├── hooks/                   # Stateful logic — one hook per concern
│   ├── useLayout.js         # Desk dimensions, items, selection, CRUD + z-order
│   ├── useSaves.js          # Named layout snapshots in localStorage
│   └── useLanguage.js       # Active language + translation dictionary
└── components/              # Presentational (dumb) components — props in, JSX out
    ├── LanguageSwitcher.jsx
    ├── DeskSettings.jsx     # Width / depth / radius sliders
    ├── Toolbar.jsx          # Saves / Export / Import tabs
    ├── SavesPanel.jsx
    ├── ExportPanel.jsx
    ├── ImportPanel.jsx
    ├── DeskCanvas.jsx       # Desk surface + grid + items layer
    ├── DeskItem.jsx         # Draggable/rotatable item with pointer events
    ├── SelectionToolbar.jsx # Actions for the selected item
    ├── ItemCatalog.jsx      # Buttons to add predefined items
    └── CustomItemForm.jsx   # Form to add custom-sized item
```

### Layering rules

- **Components never touch `localStorage` or other side-effects directly** —
  they receive data and callbacks via props.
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
- New piece of state (e.g. undo history) → new hook in `src/hooks/`, consumed
  by the container.
- New UI panel → new presentational component in `src/components/`, mounted
  from `DeskPlanner.jsx`.
