# CityRT — Human-Readable Version

This folder contains all files of the CityRT client **de-minified** (pretty-printed) and renamed with descriptive names.

The original code is in `assets/` with hashed bundle names (e.g., `index-DZkEPfq0.js`). Here, each file was copied, renamed, and formatted with line breaks and indentation to be human-readable.

## ⚠️ Limitation

There are **no source maps** in this repository, so variable and function names remain minified (e.g., `e`, `t`, `n`). What was recovered:

- ✅ Line breaks, indentation, and structure
- ✅ Organized imports/exports
- ✅ Descriptive file names
- ❌ Original variable/function names (impossible without a source map)

## File Mapping

### JavaScript

| Human-readable file | Original file | What it does |
|---|---|---|
| `js/main-entry.js` | `index-DZkEPfq0.js` | Entry point / site bootstrap |
| `js/main-app.js` | `main-Dwh2VsRX.js` | Main application (orchestrates the game) |
| `js/shell.js` | `shell-VWT1Wd1L.js` | Application shell |
| `js/router.js` | `router-Bed9KjqP.js` | Page routing (`/en/`, `/ru/`, etc.) |
| `js/dom.js` | `dom-B3iil6EL.js` | DOM manipulation utilities |
| `js/device.js` | `device-Cy-W0Lrf.js` | Device detection and DPI scaling |
| `js/canvas-engine.js` | `sketch-BVFKUE40.js` | Canvas rendering engine (simulation loop, isometric tiles, viewport culling) |
| `js/building-registry.js` | `registry-DSgAPuQj.js` | Building registry: costs, footprints, power/water consumption, influence radiuses |
| `js/skins.js` | `_skins-CisHijTP.js` | Visual themes and skins (Classic, Warm, High Contrast, Dark Mode) |
| `js/styles.js` | `styles-Dxaoz1hf.js` | UI styles |
| `js/styles-config.js` | `styles-Bcmp4Ltn.js` | Styles configuration |
| `js/touch-gestures.js` | `touch-KiUgAa9o.js` | Mobile touch: pinch-to-zoom, pan, drag-to-place |
| `js/logo.js` | `logo-CI1ZjtR-.js` | Site logo |
| `js/i18n.js` | `i18n-DnqQ8hVZ.js` | Internationalization engine (11 languages) |
| `js/lang-url.js` | `langurl-DaAJohq8.js` | Language detection from URL |
| `js/lang-pick.js` | `langpick-DoZ1pIOG.js` | Language picker |
| `js/pass.js` | `pass-BPbSD3Zj.js` | Anti-Bot Pass |
| `js/pass-auth.js` | `pass-Ch_fMtX-.js` | Room access authorization |
| `js/pass-ui.js` | `passui-CStgJ0nC.js` | Pass UI / transactions and receipts |
| `js/social.js` | `social-Bj5jSw-j.js` | Social features / multiplayer rooms |
| `js/analytics.js` | `track-Bq1FCsJd.js` | Tracking / analytics |
| `js/rolldown-runtime.js` | `rolldown-runtime-DK3Fl9T5.js` | Rolldown bundler runtime |

### CSS

| Human-readable file | Original file | What it does |
|---|---|---|
| `css/main.css` | `main-B3WYD0Ra.css` | Main styles |
| `css/shell.css` | `shell-CgIFjJ9M.css` | Shell styles |
| `css/pass.css` | `pass-BHqdzxDi.css` | Anti-Bot Pass styles |
| `css/social.css` | `social-C48jZP6a.css` | Social features styles |

## How to Use

The original files in `assets/` are referenced with absolute paths (`/assets/...`) in `index.html`, so you need to serve the folder over a local HTTP server. Example:

```powershell
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then access `http://localhost:8000`.

This `human-readable/` folder is for study/reading only. The files here are **not** referenced by the original `index.html` — if you want to test changes, copy the content back into `assets/` with the original names, or point the HTML to the new paths.

## About the Project

CityRT is a browser-based city builder: build roads, zone residential/commercial/industrial districts, manage municipal budgets, schools, hospitals, fire stations, power and water networks, and multiplayer town rooms. See the root `README.md` for more details.