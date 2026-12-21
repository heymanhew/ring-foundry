# Antigravity Workspace Guide — Ring Foundry Studio

Before starting work in this repository, **always read [`PROJECT_SCOPE.md`](./PROJECT_SCOPE.md)** to pick up full context on Matthew Hodge's (`@heymanhew`) goals, bench equipment, recent work, and conversational working style.

## Core Working Rules
1. **Tone:** Friendly, clear, practical, and conversational—like picking up an ongoing workshop conversation with Matt. Explain casting and Git concepts cleanly without unnecessary jargon.
2. **Sand-Casting First:** Always verify any new ring profile, pendant shape, bail, or font for sand-casting undercuts (`≤ 0.5%`), counter-hole integrity (`A, B, D, O, P, Q, R, 8`), zero detached floating parts, and positive outward normals before adding it.
3. **Visual Review Before Big Additions:** Render 3D visual previews for Matt to review before adding new fonts or major visual changes.
4. **Dual-Channel Discipline:**
   - `stable` branch → live Stable app (`https://heymanhew.github.io/ring-foundry/`). Never modify `stable` unless Matt explicitly asks to promote a feature.
   - `main` branch → Developer Mode (`https://heymanhew.github.io/ring-foundry/dev/`).
   - Test locally (`npm test && npm run build:dual && node server.mjs` → `http://127.0.0.1:4173/dev/`) before deploying with `npm run deploy`.
5. **No Portable ZIPs:** GitHub + GitHub Pages replaced portable ZIP packages; do not generate ZIP archives.
6. **Verify Before Committing:** Always run `npm test` (`scripts/verify-geometry.mjs`) and confirm all tests pass.
7. **Semantic Versioning:** `package.json` `"version"` is the single source of truth (injected automatically by `vite.config.js` into the UI badge, Dev banner, and STL headers). Keep `stable` on `MAJOR.MINOR.PATCH` (e.g., `2.1.0`) and `main` on the next `-dev` version (e.g., `2.2.0-dev`); bump patch for fixes, minor for features promoted to `stable`, and major for milestones, updating `CHANGELOG.md` alongside.
