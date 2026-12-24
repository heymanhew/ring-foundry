# Changelog

All notable changes to **Ring Foundry Studio** are documented in this file.

## v2.2.0-dev (`main` — Developer Mode)

### Added (Developer Mode Preview)
- **Curated 7-Font Jewelry Lineup:** `Classic Serif`, `Signet Bookman`, `Modern Sans`, `Coiny Bubble`, `Titan One`, `Bungee Heavy`, and `Alfa Slab One` (locked to uppercase with unsupported/floating-dot symbols blocked so `?` never appears on exported patterns).
- **Contour-Hugging Multi-Letter Auto-Weld:** 2–3 character letter pendants (`JM`, `CAT`, `NYC`, `MOM`) automatically squeeze along their 2D silhouettes into one solid connected piece with a **Letter Squeeze / Weld Overlap** slider, **Balanced Twin Outer Bails**, and a single proportional **Letter Scale** slider.
- **Raised Letters / Monograms on Signet Rings** with font, scale, relief height, and `0° / 90° / 180° / 270°` orientation controls.
- **Jeweler Face-Split Export Modes:** **Split Crown / Shank** (`Y = 0`) and **Split Across Face (L / R ×2)** (`X = 0`) with verified outward cut-face caps.
- **Mobile Scroll-Safe Sliders & Fine-Nudge Steppers:** Thumb-only touch targets, vertical-scroll intent lock, and compact `−` / `+` fine-adjustment buttons across all 38 sliders on touchscreens.
- **Automated Verification Suite (`npm test`):** 12 automated tests covering manifoldness, Manifold-3D single-shell union, STL round-trip, undercuts, shrinkage, weight invariance, font sanitization, multi-letter welding, and ring sizing.

## v2.1.4 (`stable` — Live Release)

### Changed
- **Rebranded & Slimmed "STL Resizer":** Focused the third tab strictly on sand-casting tools slicers don't have—**US Ring Resizing without thinning walls**, **Cross-Section hollow-back check**, **1-click Lay Flat (Z)**, **Draft Check / Flask Fit / Silver Weight**, and **Pouring Sprue attachment**—removing slicer-redundant clutter (multi-file queue, 2-point caliper, uniform % scale, and manual 90° rotate buttons).
- **Beginner-Focused Straight Cylinder Sprue (Stable):** Removed the multi-style sprue dropdown across Ring Creator, Pendant Creator, and STL Resizer in Stable so beginners have one clean, reliable **Straight Cylinder** pouring sprue with zero decision paralysis.
- **Redesigned Sand-Casting Fishtail (Dev Mode):** Replaced the old hourglass fan, Flared Bell, Tapered Cone, and Y-Branch options in Dev Mode with a clean 2-option lineup (**Straight Cylinder** + redesigned straight-stem **Flat Fan / Fishtail** with `≥ 1.5 mm` minimum gate thickness).

## v2.1.3 (`stable`)

### Changed
- **Refined Auto Sprue Cap (`≤ 79%` & `3.5 mm` max):** Ring Creator's Auto sprue now stays strictly at or below `79%` of the tapered bottom shank width (never bumping up to `80%`) and caps at **`3.50 mm`** to avoid thermal hot spots, wasted silver, and heavy saw cleanup on wider bands (manual override still supports up to `6.00 mm`).

## v2.1.2 (`stable`)

### Fixed
- **Knife Edge & Peaked-Profile Sprue Connection:** `buildSprueGeometry` now evaluates each ring profile's exact outer-wall drop at the sprue's widest Z-edges (`createProfileRadiiEvaluator`), seating the sprue gate cleanly past sloping V-walls and domed shoulders with `0.00%` undercuts and verified bore clearance.
- **Independent Tapered Band Memory When Switching Profiles:** **Tapered Band** now keeps its own `35%` default taper independent of other profiles, so clicking into Tapered Band previews at `35%` and switching back to another profile restores your exact adjusted **Bottom Shank Taper** (and Auto sprue diameter).

## v2.1.1 (`stable`)

### Changed & Fixed
- **Proportional Auto Bottom-Shank Sprue Sizing:** Ring Creator sprue neck diameter now defaults to **~78%** (75–80% casting sweet spot) of the actual **bottom (6 o'clock) shank width**—automatically scaling with **Band Width** and **Bottom Shank Taper**, with an **Auto** checkbox, live `%` readout, and expanded `1.5–11.0 mm` range.
- **Local Server Cache Hygiene:** Added `Cache-Control: no-cache, no-store, must-revalidate` for `.html` responses in `server.mjs` so local browser refreshes always load the newest build.

## v2.1.0 (`stable`)

### Added
- **Manifold-3D Boolean Union STL Export:** Automatically fuses overlapping ring, sprue, vent, bail, and letter sub-shells into a single watertight, zero-intersection mesh on export so strict resin and FDM slicers (ELEGOO SatelLite, Chitubox, Lychee, OrcaSlicer, PrusaSlicer) open STLs with zero repair warnings.
- **Visible App Version & Build Stamp:** Semantic version badge in the top bar (plus short commit ID in Dev Mode and embedded in exported STL file headers).
- **Viewport Shading Modes:** Distraction-free **Flat** shading as the default look, plus **Satin** (cast silver finish) and **Polished** (studio environment silver) buttons in the bottom toolbar alongside Gold, Bronze, PLA, and Draft Check.
- **Round Flask Option:** Toggle between Rectangular (`4.25" × 2.75"`) and **Round** (`2.50"` default diameter / `63.5 mm`) sand-casting flasks with circular 3D wall + safe-sand overlay and exact bounding-circle fit checks.
- **`.999 Fine Silver` Alloy Preset:** Verified `10.49 g/cm³` density and `1.9%` casting shrinkage preset in both alloy selectors and the weight table.
- **90° Pendant Bail Rotation Toggle:** Rotate top bails perpendicular to the pendant face (`Chain Through Side`) with automatic sand-casting checklist guidance.
- **Straight Cylinder (Non-Tapered) Sprue:** Set as the default sprue style at **`2.0 mm`** neck diameter across Ring Creator, Pendant Creator, and STL Inspector.
- **No-Sprue Export Confirmation Modal:** Alerts before exporting an STL without an attached pouring sprue (automatically skipped in STL Inspector when an existing sprue is detected).
- **Dual-Channel GitHub Pages Hosting:** Seamless one-click **Dev Mode** toggle between Stable (`/`) and Developer Mode (`/dev/`).

### Fixed
- **UK / AU Ring Size Conversion:** Replaced approximate linear lookup with exact **BS 6820** inner-circumference math (`37.50 mm + 1.25 mm` per full letter, including half-steps above `Z`).
- **Accurate Metal Weight & Melt Charge:** Separated finished piece volume (excluding shrinkage oversize and sprues) from attached sprue volume so melt estimates never double-count the sprue.
- **Full 3D Shrinkage Compensation (`1 / (1 - s)`):** Scaled all ring dimensions uniformly by the exact inverse shrinkage factor while keeping pouring sprues at exact millimeter sizes.
- **Sprue Attachment Audit & Fixes:** Added shank-hugging gate arcs (`hugArc`) to Cylinder, Cone, and Y-Branch sprues, matched the Tapered profile's `0.94×` bottom wall, and eliminated thin-wall Y-Branch bore punch-through.
- **Server & Launcher Hardening:** Fixed `DIST_DIR + path.sep` check, URI decoding, and safe error-handled file streams in `server.mjs`; updated `start.sh`, `start.bat`, and `start.ps1` for fresh git clones.

## v2.0

### Added
- **Pendant Creator** with 9 zero-undercut shapes (Coin, Oval, Teardrop, Dog Tag, Shield, Hexagon, Octagon, Diamond, cleft-bridged Heart), 4 relief profiles, and 3 top bail styles.
- **STL Inspector Ring-Aware Deformers:** Automatic ring bore detection, existing-sprue auto-detection, 6 cylindrical ring deformers, 90° model rotation controls, 2-point caliper, cross-section slicer, and auto-selected pull axis.
- **Sand-Casting Flask Overlay & Live Undercut Audit** with true per-triangle geometric Draft Check shading.
- **Automatic Touch-Optimized Mobile Layout** with HiDPI canvas fix, center-locked pinch zoom, double-tap refocus, and quick-navigation controls.
- **Expanded Ring Profiles:** 8 sand-castable profiles (added Tapered and Cathedral) and 7 Signet shapes, Comfort Fit inner bevel, Bottom Shank Taper, and Reset button.

## v1.0

### Added
- Initial **Ring Pattern Creator** (US 3–15, shrinkage presets, 6 profiles, 4 sprue styles, Flat/Upright & Split Half/Pair exports) and local offline **STL Viewer**.
