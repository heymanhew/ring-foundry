# Ring Foundry Studio

Parametric 3D ring pattern generator and local `.stl` viewer/inspector designed for **sand casting jewelry** (Delft clay, Petrobond, etc.). Runs 100% locally and offline — works on **Windows**, **Linux**, and **macOS**.

---

## Quick Start on Windows

`dist/` is already prebuilt inside this package, so **no `npm install` or internet connection is needed** to run it!

### Option A — Double-Click (Easiest)
1. Extract the folder anywhere on your Windows laptop (e.g. `C:\Users\<you>\ring-foundry`).
2. Double-click **`start.bat`** (or drag-and-drop `.stl` files directly onto `start.bat` to preload them!).
3. Your browser opens automatically to **http://127.0.0.1:4173**.

### Option B — PowerShell / Terminal / Antigravity on Windows
```powershell
cd path\to\ring-foundry
node server.mjs
```
Or preload specific `.stl` files from your jeweler:
```powershell
node server.mjs "C:\path\to\ring1.stl" "C:\path\to\ring2.stl"
```
Then open **http://127.0.0.1:4173** (or run `.\start.ps1` to launch and open the browser automatically).

> **Note for Antigravity on Windows:** `dist/` is prebuilt and `server.mjs` uses only built-in Node.js modules (zero external dependencies). To spin this app up immediately, run `node server.mjs` (set `PORT=4174` if `4173` is busy). Only run `npm install && npm run build` if you modify files in `src/` or `index.html`.

---

## Quick Start on Linux / macOS
```bash
./start.sh
# or with preloaded STL files:
./start.sh ~/Downloads/*.stl
```

---

## Editing & Rebuilding (Development)
If you want to customize features or add new ring profiles/sprue styles:
```bash
npm install
npm run dev     # Vite dev server with live reload on http://localhost:4173
npm run build   # Rebuilds standalone offline bundle into ./dist
```

---

## Features Included
- **Ring Pattern Creator**:
  - US ring sizes `3–15` (quarter sizes) or custom inner diameter (mm), with EU/ISO and UK/AU conversions.
  - Alloy shrinkage presets (Sterling Silver 925, 14k/18k Gold, Bronze, Brass, Pewter, Aluminum).
  - 6 watertight profiles: **Comfort Fit**, **Half-Round (D-Shape)**, **Flat / Pipe Cut**, **Beveled Edge**, **Knife Edge**, and **Signet Ring** (Oval, Cushion, Round).
  - Adjustable band width, wall thickness, edge fillet, and **sand-casting draft taper** (`0°–8°`).
  - **Full Ring**, **Split Half**, and **Split Pair ×2** flat-backed modes for support-free FDM printing.
  - 4 integrated sprue styles (**Flared Bell / Fan [Jeweler Style]**, **Tapered Cone**, **Flat Fan / Fishtail**, **Y-Branch Dual Feed**) + optional **Air Vent Channels (×2)**.
- **STL Viewer & Inspector**:
  - Multi-file drag-and-drop viewer for Binary & ASCII `.stl` files.
  - **Sand-Casting Draft Check** heatmap (green = clean release, amber = 0° vertical wall, red = undercut) with selectable `Z / Y / X` pull axis.
  - **2-Point Caliper** (measure inner bore diameter in mm + approximate US ring size) & **Cross-Section Slicer** (`X / Y / Z`).
  - **Metal Weight & Melt Charge (+40%)** calculator across jewelry alloys.
  - Uniform **Resize** (`%` or target US ring size + shrinkage), attachable **Pouring Sprue & Air Vents** (all 4 styles, auto-aligned to ring plane on `-Y/+Y/-X/+X/-Z`), and **Binary STL Export**.
