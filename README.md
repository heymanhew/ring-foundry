# Ring Foundry Studio

Parametric 3D jewelry pattern creator and `.stl` inspector built specifically for **sand casting** (Delft clay, Petrobond, etc.). Runs 100% in your browser — works on **desktop and mobile** with zero accounts or uploads (your STL files stay completely private on your device).

---

## Use Online Right Now (No Download Required)

Open Ring Foundry Studio directly in any modern browser — desktop or phone:

- **Stable Version (Recommended):** **[https://heymanhew.github.io/ring-foundry/](https://heymanhew.github.io/ring-foundry/)**
- **Developer Mode (Experimental Preview):** **[https://heymanhew.github.io/ring-foundry/dev/](https://heymanhew.github.io/ring-foundry/dev/)**

You can also switch between **Stable** and **Developer Mode** anytime using the **Dev Mode** toggle pill in the top-right header of the app.

---

## Features

### 1. Ring Pattern Creator
- **Accurate International Ring Sizing:** US sizes `3–15` (quarter sizes) or custom inner diameter (mm), with exact **EU / ISO 8653** (circumference in mm) and **UK / AU (BS 6820)** letter conversions.
- **Full 3D Casting Shrinkage Compensation:** Presets for Sterling Silver 925, **Fine Silver (.999)**, 14k/18k Gold, Silicon/Jewelers Bronze, Yellow Brass, Lead-Free Pewter, and Aluminum — scales all ring dimensions uniformly by `1 / (1 - s)` so the cooled metal finishes right on size (while keeping pouring sprues at exact millimeter size).
- **8 Sand-Castable Band Profiles:** **Comfort Fit (Court)**, **Half-Round (D-Shape)**, **Flat / Pipe Cut**, **Beveled Edge**, **Knife Edge**, **Tapered Band**, **Cathedral**, and **Signet Ring** with **7 bezel shapes** (`Oval`, `Cushion`, `Octagon`, `Square`, `Rectangle`, `Flat Top Plane`, `Round`).
- **Dimensions & Sand Draft:** Adjustable band width, bottom shank taper, wall thickness, inner **Comfort Fit** bevel, outer edge rounding, and **sand-casting draft taper (`0°–8°`)**, plus a one-click **Reset**.
- **Pattern Export Modes:** **Full Ring** (flat or standing upright on the flat pouring cup end), **Split Half**, and **Split Pair ×2** for support-free FDM printing. *(Developer Mode also previews **Raised Signet Letters/Monograms**, **Split Crown / Shank**, and **Split Across Face (L / R ×2)**.)*
- **5 Pouring Sprue Styles + Air Vents:** **Straight Cylinder (Non-Tapered, `2.0 mm` default)**, **Flared Bell / Fan (Jeweler Style)**, **Tapered Cone**, **Flat Fan / Fishtail Gate**, and **Y-Branch (Dual Feed)**, plus optional **Air Vent Channels (×2)** and a **No-Sprue Export Confirmation** popup.

### 2. Pendant Creator
- **9 Zero-Undercut Shapes:** Coin/Medallion, Oval, Teardrop/Pear, Dog Tag/Bar, Shield/Crest, Hexagon, Octagon, Diamond/Kite, and Heart (with cleft-bridged top bail). *(Developer Mode also previews **Letter / Initial Pendants** with automatic Center-of-Mass balanced single or twin top bails across 4 offline jewelry fonts.)*
- **4 Relief Profiles & 3 Top Bail Styles:** Flat-Back Beveled, Flat-Back Domed, Raised Coin Rim, Double-Sided Pillow; Solid Bail Tab (drill after), Drafted Bail Hole, or None — plus a **Rotate Bail 90° (Chain Through Side)** toggle.

### 3. STL Inspector & Resizer
- **Drag-and-Drop Binary & ASCII `.stl` Viewer** with automatic **Ring Bore Detection** and **Existing Sprue Detection** (prevents accidental double-spruing, with a manual override).
- **Ring-Aware Mesh Deformers:** Resize an imported ring STL to any target US size + shrinkage compensation, and adjust band width, wall thickness, bottom taper, comfort fit, and sand draft independently — or use uniform `%` scaling.
- **90° Model Rotation (`X / Y / Z`, Lay Flat, Stand Upright)**, **2-Point Caliper**, **Cross-Section Slicer**, and attachable sprues/vents on `-Y / +Y / -X / +X / -Z`.

### 4. Foundry Analysis & Mobile Support
- **Viewport Surface Finishes:** Distraction-free **Flat** CAD shading by default, with one-click **Satin** (cast silver sheen), **Polished** (studio reflections), **Gold**, **Bronze**, **PLA**, and **Draft Check** buttons in the bottom toolbar.
- **Live Sand-Casting Undercut Audit & Draft Check Heatmap:** Per-triangle geometric draft coloring (green = clean release, amber = vertical wall, red = undercut) across selectable `Z / Y / X` pull axes.
- **Rectangular & Round Flask Overlay:** Live customizable **Rectangular** (`4.25" × 2.75"`) or **Round** (`2.50"` default diameter) sand-casting flask boundary with `12 mm` safe sand wall clearance.
- **Accurate Metal Weight & Melt Charge Table:** Separates finished piece weight (excluding shrinkage oversize and sprues) from attached sprue weight across Sterling 925, Fine Silver .999, 14k/18k Gold, Bronze, Brass, Pewter, and Aluminum.
- **Automatic Touch-Optimized Mobile Layout:** Center-locked pinch zoom, double-tap refocus, translucent gesture legend, and one-thumb quick-navigation buttons.

---

## Running Locally (From a Git Clone)

Requires **Node.js 18+** (`https://nodejs.org`).

### Linux / macOS
```bash
git clone https://github.com/heymanhew/ring-foundry.git
cd ring-foundry
./start.sh
# Or preload local STL files directly into the STL Inspector:
./start.sh ~/Downloads/*.stl
```

### Windows
Double-click **`start.bat`** (or run `.\start.ps1` in PowerShell). On the first run after a `git clone`, the launcher automatically runs `npm install` and `npm run build`, then opens **http://127.0.0.1:4173**.

---

## Development, Testing & Deployment

```bash
npm install          # Install dependencies
npm run dev          # Live-reload Vite dev server on http://localhost:4173
npm test             # Run automated geometry, manifold, undercut & ring-size checks
npm run build        # Build current branch into ./dist
npm run build:dual   # Build Stable (dist/) + Dev Mode (dist/dev/) together
npm run deploy       # Build both channels and publish to GitHub Pages (gh-pages)
```

### Branch Structure
- **`stable`** → deployed to root `/` (**https://heymanhew.github.io/ring-foundry/**)
- **`main`** → deployed to `/dev/` (**https://heymanhew.github.io/ring-foundry/dev/**)
- **`gh-pages`** → generated static site published by `npm run deploy`

---

## Community & Project Standards

- **[Contributing Guide](./CONTRIBUTING.md)** — how to report casting/geometry bugs, run `npm test`, and submit PRs.
- **[Code of Conduct](./CODE_OF_CONDUCT.md)** — community expectations (Contributor Covenant v2.1).
- **[Security Policy](./SECURITY.md)** — client-side privacy architecture & vulnerability reporting.
- **[Changelog](./CHANGELOG.md)** — release history across Stable and Developer Mode.

---

## License

Copyright (c) 2026 **Matthew Hodge** (`@heymanhew`)

Ring Foundry Studio is licensed under the **GNU Affero General Public License v3.0 ([AGPL-3.0](./LICENSE))**. Anyone is free to use, fork, and modify the software with attribution, provided modified or hosted versions are shared under the same AGPL-3.0 license.

> **Note for Jewelers & Makers:** The AGPL-3.0 license applies only to the Ring Foundry Studio source code — **not** to the `.stl` patterns you export or the physical jewelry you print and cast. Everything you design and cast with this app belongs 100% to you for personal or commercial use.

