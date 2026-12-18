# Ring Foundry Studio — Project Scope & Conversation Handoff

> **Hey Antigravity (on Matt's new computer) — welcome to the bench!**
> Matt switched machines because his older Linux computer was showing its age. Read this file first so you can pick up our conversation seamlessly—like we never missed a beat.

---

## 1. Who You're Working With & The Big Picture

- **Creator:** Matthew Hodge (`@heymanhew`) — learning sand casting (Delft clay / Petrobond) and Git hands-on, building **Ring Foundry Studio** from scratch with AI pair-programming.
- **The Vision:**
  - Keep a **free, clean, beginner-friendly Novice Version (`stable` branch)** online for anyone in the jewelry/casting community to use without installing anything.
  - Build and test experimental features in **Developer Mode (`main` branch)**—and as Matt gains real-world bench & casting experience, eventually evolve an advanced **"Expert" version** down the road.
- **How We Work Together (Keep This Vibe!):**
  - **Conversational, clear, and practical.** Matt is learning both casting and Git as we go—explain technical choices in plain English without talking down or drowning him in jargon.
  - **Sand-casting physics comes first.** *Always* inspect any proposed ring profile, pendant shape, bail, or font for **sand-casting undercuts (`≤ 0.5%`)**, **counter-hole integrity (`A, B, D, O, P, Q, R, 8`)**, **floating detached pieces**, and **positive outward normals** *before* adding it to the app. (For example, we removed a Concave ring profile early on because you can't pull it out of sand without wrecking the mold, and we removed Calligraphic Script because overlapping contours broke 3D holes.)
  - **Show visuals before committing to big design/font changes.** Matt likes seeing real 3D rendered previews (like side-by-side shading comparisons or 3D font showcases) so he can choose what looks right before we wire it into the app.
  - **Test locally before deploying live.** Run `npm test` (`scripts/verify-geometry.mjs`) and let Matt test in local Dev Mode before pushing to `gh-pages` or promoting anything to `stable`.
  - **Never touch `stable` unless Matt explicitly asks** to promote a tested feature from Dev Mode to Stable.
  - **No more portable ZIP builds.** We used to package ZIPs to move between computers, but GitHub + GitHub Pages completely replaced that—don't generate ZIPs anymore.

---

## 2. Matt's Physical Bench Specs (Real-World Reference)

- **Sand-Casting Flasks:**
  - **Rectangular Flask:** `4.25" × 2.75"` inside (`108 × 70 mm`)
  - **Round Flask:** `2.50"` inside diameter (`63.5 mm`, default in Round Flask mode)
- **3D Printing:** FDM (PLA) — patterns must print cleanly flat on the build plate (`Z = 0`, support-free) or upright resting on the flat pouring-cup end of the sprue.
- **Metals Supported:** Sterling Silver `.925` (`1.8%` shrinkage), Fine Silver `.999` (`10.49 g/cm³`, `1.9%` shrinkage), 14k Yellow Gold, 18k Yellow Gold, Jeweler's Bronze, Brass, Pewter, Aluminum.
- **Phone Used for Mobile Testing:** Google Pixel 11 Pro (expects centered 3D view, smooth pinch-to-center zoom, double-tap recenter, and no jarring camera resets when switching tabs).

---

## 3. Repository, Hosting & Commands

- **GitHub Repo:** `https://github.com/heymanhew/ring-foundry` (MIT License, `Copyright (c) 2026 Matthew Hodge (@heymanhew)`, 100% GitHub Community Standards health score).
- **Tech Stack:** 100% client-side **Vite + Three.js** (zero backend required), plus a lightweight local Node static server (`server.mjs`).
- **Dual-Channel GitHub Pages Hosting:**
  - **Stable (`stable` branch → root `/`):** `https://heymanhew.github.io/ring-foundry/`
  - **Developer Mode (`main` branch → `/dev/`):** `https://heymanhew.github.io/ring-foundry/dev/`
  - Switching channels in the top bar shows a confirmation modal warning about Dev Mode sprue/printability bugs and unsaved design progress.
- **Key Commands:**
  ```bash
  npm install            # First-time setup on a fresh clone
  npm test               # Runs scripts/verify-geometry.mjs (11/11 geometry, manifold, undercut & sizing tests)
  npm run build:dual     # Builds BOTH Stable (dist/) and Dev Mode (dist/dev/) locally
  node server.mjs        # Serves local Stable at http://127.0.0.1:4173/ and Dev Mode at http://127.0.0.1:4173/dev/
  npm run deploy         # Runs scripts/deploy-gh-pages.sh (builds both channels & pushes gh-pages)
  ```
- **Key Source Files:**
  - `src/ringData.js` — Exact GIA US, ISO 8653 EU, and BS 6820 UK/AU ring size conversions + alloy densities & shrinkage presets.
  - `src/ringGeometry.js` — Strictly watertight manifold ring generator (8 profiles, 7 signet shapes, 5 sprue styles, 3D `1/(1-s)` shrinkage scaling, sprue-independent piece weight, split modes, signet lettering).
  - `src/pendantGeometry.js` — Watertight pendant generator (9 geometric shapes + Letter/Initial mode, 4 relief profiles, Solid Tab / Drafted Hole / None bails, 90° rotated bail toggle, balanced single/twin top bails).
  - `src/fonts.js` + `src/fonts/*.json` — Uppercase-only sanitizer (prevents `?` fallback from missing glyphs) + contour-hugging 2D slice auto-weld builder for 2–3 letter pendants.
  - `src/ringDeformer.js` — STL import bore detection, ring resizing/dimension sliders for external STLs, and automatic existing-sprue detection.
  - `src/meshAnalysis.js` & `src/draftMaterial.js` — Binary STL export/import, undercut auditing along Z/Y/X, and Draft Check heatmap shader.
  - `src/main.js` & `index.html` — Full responsive Desktop + Mobile UI, Three.js viewport (`Flat` default shading + `Satin` cast silver + `Polished` RoomEnvironment toolbar buttons), Flask fit overlays, and Cross-Section Slicer.
  - `scripts/verify-geometry.mjs` — Automated verification suite (currently `11/11` passing).

---

## 4. What's Already Built (Stable vs. Developer Mode)

### In Both `stable` and `main` (Dev Mode)
- **Ring Creator:**
  - Accurate US / EU / UK (`BS 6820`) ring sizing + custom mm mode.
  - **8 castable band profiles:** Comfort Fit, Half-Round (D-Shape), Flat/Pipe Cut, Beveled Edge, Knife Edge, Cathedral, Tapered, and Signet (**7 bezel shapes:** Oval, Cushion, Round, Octagon, Square, Rectangle, Flat Top Plane).
  - Dimension sliders (Width, Bottom Shank Taper, Wall Thickness, Comfort Fit inner bevel, Edge Rounding, Sand Draft Taper) + Reset button.
  - **5 Sprue Styles:** Default is **Straight Cylinder (Non-Tapered)** at **`2.0 mm`** neck Ø, plus Jeweler Bell/Fan, Conical, Flat Fan, and Y-Branch—audited across 280 profile × sprue combinations (`0` bore punch-throughs, `0` detached sprues).
  - **Export warning modal** if exporting an STL with no sprue attached.
  - Exact **3D `1/(1-s)` shrinkage scaling** and **sprue-independent finished metal weight** (`+40%` melt charge).
- **Pendant Creator:**
  - 9 base shapes (`Coin`, `Oval`, `Teardrop`, `Dog Tag`, `Shield`, `Hexagon`, `Octagon`, `Diamond`, `Heart`—heart cleft bail attachment fixed) × 4 relief profiles.
  - Solid Tab, Drafted Hole, or None bails + **Rotate Bail 90° (Chain Through Side)** toggle.
- **STL Inspector:**
  - Drag-and-drop external `.stl` viewing, bore auto-detection & live ring-size/dimension deformation, automatic existing-sprue detection, rotatable Pull Axis (`Z/Y/X`) for Draft Check, and Cross-Section Slicer.
- **Viewport & Flask Tools:**
  - **Flat** shading as default (clear for beginners), with **Satin** (cast silver) and **Polished** (original `RoomEnvironment`) toggles in the bottom toolbar.
  - **Rectangular (`4.25" × 2.75"`)** AND **Round (`2.50"` Ø)** sand-casting flask overlays + safe-clearance fit check.
  - Mobile-optimized responsive layout with centered pinch zoom and touch legend.

### Exclusive to Developer Mode (`main` branch — Testing & Refining)
- **Split Ring Modes:** Split Crown/Shank and Split Face L/R (with inverted cut-face cap winding fixed to `0` bad directed edges).
- **Signet Raised Lettering & Letter / Initial Pendants:**
  - **Curated 7-font lineup** (vetted with an experienced caster for castability & multi-letter welding; glitchy `Calligraphic Script` removed):
    - *Classic & Clean:* `Classic Serif`, `Signet Bookman`, `Modern Sans`
    - *Bubbly:* `Coiny Bubble`, `Titan One`
    - *Blocky & Varsity:* `Bungee Heavy`, `Alfa Slab One`
  - **Locked to UPPERCASE only** across both Signet Rings and Letter Pendants; unsupported symbols (`@ # $ % ^ * ( ) _ = [ ] { } \ | ; : < >`, etc.) are blocked on input so `?` never appears on models. Pendants also block spaces and floating-dot punctuation (`! " ? . , '`) so nothing floats detached in sand.
  - **Contour-Hugging Multi-Letter Auto-Weld:** Typing 2–3 letters (`JM`, `CAT`, `NYC`, `MOM`) automatically squeezes letters along their 2D silhouettes into one solid connected piece of metal, with a **Letter Squeeze / Weld Overlap** slider (`0.5–2.4 mm`, default `1.2 mm`).
  - **Smart Twin Outer Bails:** Welded 2–3 letter pendants default to **Balanced Twin Outer Bails** (100% flush hit rate across all fonts, `0°` hang—and pairs with `Rotate Bail 90°` for nameplate chain threading).
  - **Single `Letter Scale (Height)` Slider:** Replaces separate Width/Height sliders when `Letter / Initial` is selected so letters scale strictly proportionally without distortion.
  - Relief Profile section hidden for Letter Pendants (too font-dependent).

---

## 5. Where We Just Left Off & Open Threads

Here are the exact threads we were actively exploring right before Matt switched computers:

1. **Ready to Deploy Dev Mode to GitHub Pages (When Matt Says Go):**
   - The latest Dev Mode upgrades (7 curated fonts, uppercase lock, multi-letter auto-weld, twin outer bails, single `Letter Scale` slider) are committed and pushed to `main` (so nothing was lost switching computers!), and all `11/11` tests pass—but **`npm run deploy` has NOT been run yet** since Matt wanted to test them locally first.
2. **Castable Cursive Font Research (Not Added Yet):**
   - We audited 30 open-source SIL OFL cursive fonts for contour glitches, stroke thickness, counter-hole sand release, undercuts, and multi-letter welding.
   - **Top 2 standouts** if Matt decides he wants a cursive option: **`Pacifico`** (best true connected-cursive flow, `3.3 mm` rounded strokes, `0.02%` undercut, `0` floating letters) and **`Shrikhand`** (easiest sand pull, `5.9 mm` ultra-thick retro italic, `0.00%` undercut, `0` floats).
3. **Automatic Sprue & Air-Vent Placement Solver (Researched, Not Wired Into App Yet):**
   - Because Matt wants beginners to never have to guess sprue placement per letter/font, we proved a ~40-line **2D Distance-Transform (Chvorinov thickness) + BFS Geodesic Flow** solver that automatically picks the optimal outer sprue gate on *any* letter/font/word—cutting maximum molten-metal travel distance by **25–33%** (`25.8–29.6 mm` vs `34–44 mm` for fixed gates) and automatically flagging every upward-pointing dead-end lobe for a Delft clay needle vent.
   - Next step whenever Matt wants it: wire an **"Auto-Optimal Gate & Vent Guides"** mode into the Pendant Creator!
4. **3D Molten Silver Fluid Dynamics Lab (Standalone Research Tool — Outside App):**
   - We ran a real **3D OpenFOAM v2412 (`interFoam`) two-phase VOF Navier–Stokes CFD simulation** via Docker (`opencfd/openfoam-run:2412`) of molten Sterling 925 Silver (`ρ = 9,320 kg/m³`) pouring into our welded `JM` (`Bungee Heavy`) pendant through a curved Bottom U-Runner + dual top vents, and built a Three.js 3D cutaway Delft Clay flask replay viewer.
   - **Key finding from OpenFOAM:** Even with two top vents on `M`, OpenFOAM caught a real trapped air bubble inside the upturned left hook of `J`—confirming that *every* upward-pointing dead-end lobe needs a needle vent, not just the tallest peak.
   - If Matt wants to run more 3D OpenFOAM pours on the new computer (e.g., Signet Ring, `CAT`, Top Drop vs Bottom U-Runner), Docker + `opencfd/openfoam-run:2412` reproduces the entire pipeline cleanly in minutes!
5. **Backlog / Deferred Cleanup (From Earlier Code Review Phase 2):**
   - Y-branch sprue internal touching seam (`112` duplicate directed edges—harmless in slicers, worth tidying eventually).
   - Signet drafted lettering minor open edges on multi-letter `AB`.
   - Unify Draft Check shader tolerance (`0.02 mm / 1.5°`) with JS audit (`0.08 mm / 1.2°`).
   - Decide which Dev Mode features (e.g., Letter Pendants, Signet Lettering, Split Crown/Shank, Split Face L/R) are mature enough to promote to `stable`.
6. **Current Personal Casting Project:**
   - Matt is making a ring for his nephew! Using the coin trick (a US dime `17.91 mm` Ø sticks out slightly past the edges), we narrowed his nephew's size to roughly **US 7 – 7½** (suggesting printing 2–3 quick PLA sizing bands at `6.5`, `7`, `7.5` before casting silver).

---

## 6. Quick First Message Ideas for the New Computer

Once you've read this file and checked the workspace (`npm install && npm test`), greet Matt warmly like we're picking right back up at the bench, let him know you're all caught up on Ring Foundry Studio, and ask whether he wants to:
1. Spin up the local Dev Mode server (`npm run build:dual && node server.mjs`) to finish testing the 7 fonts, auto-welded letters, and single `Letter Scale` slider (or deploy them to live Dev Mode on GitHub Pages),
2. Add `Pacifico` / `Shrikhand` cursive or wire in the **Auto-Optimal Sprue & Vent Finder**, or
3. Work on his nephew's ring pattern or another casting test!
