# Desk Layout Planner

[Русская версия](README.ru.md) · [Open the live planner](https://gribbirg.github.io/desk-layout-planner/)

Plan a desk from above using real dimensions. Set the width, depth and corner radius (defaults of 140 × 70 cm and 2 cm). Add one of 26 presets, from monitors and keyboards to plants, or enter a name and measurements for a custom item.

## Arrange a layout

Drag items with a mouse or touch. The visible grid marks 10 cm intervals. Optional snapping rounds drag positions to 5 cm, while arrow keys still allow 1 cm adjustments. Rotate items in 5° steps, duplicate the selection with one click or change the stacking order where items overlap.

Choose English or Russian, switch between light and dark themes (initially set by the system), and customize the accent color and logo. The logo must be an image of at most 256 KiB.

### Keyboard shortcuts

Select an item first unless you are undoing or redoing an edit. Shortcuts are inactive in editable fields and select controls.

| Keys | Action |
| --- | --- |
| Arrows | Move 1 cm, or 10 cm with Shift |
| `[` / `]` | Rotate −5° / +5° |
| Ctrl/Cmd+D | Duplicate |
| Delete / Backspace | Remove |
| Escape | Deselect |
| Ctrl/Cmd+Z | Undo |
| Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y | Redo |

History holds up to 50 steps. A drag counts as one step. Changing desk dimensions with the sliders creates no separate undo step.

## Save and share

Give a layout a name before reloading. Reusing the name replaces its snapshot. Reload the page and open the saved layout to verify it persisted. Browser storage failures can go unreported, so keep a copy of the exported JSON for important layouts.

| Browser `localStorage` key | Contents |
| --- | --- |
| `desk-planner-saves` | Named snapshots |
| `desk-planner-branding` | Accent color and logo data URL |
| `desk-planner-theme` | `dark` or `light` |
| `desk-planner-lang` | `en` or `ru` |

Copy the JSON from Export and paste it into Import to continue editing elsewhere. The snapshot contains `{ deskW, deskH, deskR, items }`. Each item has `{ id, w, h, color, emoji, uid, x, y, rotation }` and custom items include `label`. Measurements are in centimeters and angles in degrees. Branding, theme and language stay in the browser. Download a PNG to share an image.

## Run locally

Use Node.js 20+ and npm. The app uses React 18 and React DOM at runtime, with Vite for development and builds.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. For a clean install from the lockfile, use `npm ci` in place of `npm install`.

## Check a change

```bash
npm run build
npm run preview
```

Check for build warnings before committing. There are no test or lint scripts. In preview, add a keyboard, duplicate it and drag the copy. Undo once and verify only the drag is reversed. Redo, export JSON, remove the copy and import the JSON. Both items should return in their previous positions. Check the PNG against the layout.

## Deployment

A push with application changes to `main` or a manual run of [the Pages workflow](.github/workflows/deploy.yml) runs `npm ci` and `npm run build` on Node 20 and publishes `dist/`. If you fork or rename the repository, match `base` in [vite.config.js](vite.config.js) to the Pages path (currently `/desk-layout-planner/`).

## Contributing

Read [AGENTS.md](AGENTS.md) and [CONTRIBUTING.md](CONTRIBUTING.md). Create a topic branch from `main` and open a pull request targeting `main` for manual merge.

See the [architecture and extension guide](docs/architecture.md), [decision log](docs/decisions/README.md), [changelog](CHANGELOG.md) and [detailed Russian guide](docs/README.ru.md).
