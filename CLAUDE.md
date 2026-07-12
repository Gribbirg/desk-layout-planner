# Architecture — ground rules

Single-page React 18 + Vite app. Keep the codebase aligned with the pattern
below. When something doesn't fit, extend the pattern — don't bypass it.

## Pattern

**Feature-layered architecture + Container / Presentational + Custom Hooks.**

- `src/DeskPlanner.jsx` is the only **container**. It wires hooks to
  components and owns nothing except trivial UI flags (like which settings
  panel is open).
- **Hooks (`src/hooks/`)** own all domain state and side-effects. One hook per
  concern.
- **Components (`src/components/`)** are presentational: props in, JSX out.
  No `useState` that represents domain state, no `localStorage`, no reading
  global stores. Local UI-only state (e.g. a text input inside a panel) is
  fine and belongs with the component that owns the control.
- **`src/lib/`** — pure or I/O helpers. Must swallow their own I/O errors and
  return safe defaults.
- **`src/data/`** — static, serializable, dependency-free data.
- **`src/constants.js`** — app-wide constants (`SCALE`, storage keys,
  branding defaults/limits). Never inline magic numbers — add them here.
- **`src/i18n.js`** — translation dictionaries + `labelOf` / `loadLang` /
  `saveLang`. All user-visible strings go through `t.*`.
- **`src/theme.js`** — dark/light UI palettes (`THEMES`) +
  `loadThemeMode` / `saveThemeMode` (mirrors the `i18n.js` shape). Components
  take colors from the `theme` prop — no hardcoded chrome hex values. The
  desk surface and items keep their own "physical" colors in both themes.

## Directory layout

```
src/
├── main.jsx
├── DeskPlanner.jsx          # container
├── constants.js
├── i18n.js
├── theme.js
├── data/catalog.js
├── lib/{storage,imageExport}.js
├── hooks/{useLayout,useSaves,useLanguage,useBranding,useTheme,
│          useHistory,useKeyboardShortcuts}.js
└── components/*.jsx
```

## Rules for changes

1. **New domain state** → new hook in `src/hooks/`. Don't lift it into
   `DeskPlanner.jsx` as inline `useState`.
2. **New UI surface** → new presentational component in `src/components/`.
   Don't grow `DeskPlanner.jsx` with inline JSX beyond composition.
3. **Any `localStorage` / `fetch` / `document.*` access** → goes to
   `src/lib/` (or a hook that uses it). Components stay side-effect free.
4. **New preset item** → append to `src/data/catalog.js` **and** add a
   translation to `ITEM_LABELS` in `src/i18n.js`.
5. **New user-visible string** → add to both `en` and `ru` blocks in
   `STRINGS` in `src/i18n.js`, consume via `t.<key>`.
6. **No magic numbers** — lift to `src/constants.js`.
7. **Import direction**: `components` and `hooks` may import from `data`,
   `lib`, `constants`, `i18n`, `theme`. `data` / `lib` / `constants` /
   `theme` must not import from `components` / `hooks`. No circular imports.
8. **Styling** is inline-style first (matches the existing code). If a style
   block repeats, extract it to a local constant within the component, not a
   new CSS file.

## Behavioural notes

- `uid` for items comes from a `useRef` counter in `useLayout` — not from
  `useState`. Don't change this: we need stable ids across re-renders
  without triggering renders on increment.
- Saves are persisted via a `useEffect` that writes on every `saves` change.
  Read once at init via `useState(() => loadSavesFromStorage())`.
- Language is persisted on change (`useEffect`) and synced to
  `document.documentElement.lang` / `document.title`.
- Branding (accent color + logo data URL) follows the same persistence
  pattern: `useState(() => loadBrandingFromStorage())` + write-on-change
  `useEffect` in `useBranding`.
- Theme mode defaults to `prefers-color-scheme`, persists on change and is
  synced to `document.documentElement.style.colorScheme` + `body` background
  in `useTheme`.
- Undo history: `useHistory.record()` captures the snapshot **before** a
  mutation. The container wraps discrete layout actions with it; drags record
  once on drag start (`onDragStart` from `DeskItem`), held keys record once
  per key-hold (`!e.repeat`). Don't record inside `moveItem` — it fires per
  pixel.
- Keyboard shortcuts use `e.code` (not `e.key`) for letter/bracket bindings
  so they work on any keyboard layout, and ignore events from editable
  elements.

## Non-goals

- No Redux / Zustand / MobX / Context for global state. The hook-per-concern
  approach is sufficient for this app.
- No routing, no server, no build-time codegen. Keep it a thin SPA.
- No CSS framework. If you ever need one, raise it as a separate discussion.

## Verify before committing

```bash
npm run build
```

Must complete without warnings beyond the existing baseline.
