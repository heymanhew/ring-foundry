# Contributing to Ring Foundry Studio

Thank you for your interest in improving **Ring Foundry Studio**! Whether you are a jeweler sharing sand-casting bench knowledge, a 3D printing hobbyist reporting a slicer issue, or a developer submitting code, contributions are welcome.

---

## Ways to Contribute

- **Report bugs or casting issues:** Open a [Bug Report](https://github.com/heymanhew/ring-foundry/issues/new/choose) — screenshots of slicer warnings, 3D print artifacts, or cast ring measurements are super helpful.
- **Suggest new profiles, tools, or foundry presets:** Open a [Feature Request](https://github.com/heymanhew/ring-foundry/issues/new/choose).
- **Submit code improvements:** Fork the repository, make your changes on a feature branch, run `npm test`, and open a Pull Request targeting **`main`**.

---

## Core Sand-Casting Design Rules

Ring Foundry Studio is built specifically for **two-part sand casting** (Delft clay, Petrobond, etc.). Before proposing or implementing any new ring profile, pendant shape, bail, or sprue:

1. **Audit for undercuts:** New base patterns must release cleanly from packed sand along their parting plane (target `<= 0.5%` overhang in `auditMeshUndercuts`). If an optional mode introduces an intentional overhang (such as a 90°-rotated open bail hole or face-split ring arch), flag it honestly in the **Sand-Casting Checklist**.
2. **Watertight, outward-oriented meshes:** All generated geometries must have positive signed volume, zero NaNs, grounded `minZ = 0` on the build plate, and **0 open or inverted directed edges**.
3. **Accurate metallurgy & sizing:** Use verified standards — GIA / Jewelers of America US diameters (`11.63 + 0.8128 * US`), ISO 8653 EU circumference (`π * D`), BS 6820 UK/AU circumference (`37.50 + 1.25 * n`), and exact `1 / (1 - s)` casting shrinkage compensation.

---

## Branch Workflow

| Branch | Purpose | Live URL |
|---|---|---|
| **`main`** | Active development & experimental previews (**target all PRs here**) | https://heymanhew.github.io/ring-foundry/dev/ |
| **`stable`** | Tested novice-friendly release (promoted from `main` by maintainer) | https://heymanhew.github.io/ring-foundry/ |
| **`gh-pages`** | Generated static site (do **not** edit manually) | Published via `npm run deploy` |

---

## Local Development Setup

Requires **Node.js 18+**.

```bash
git clone https://github.com/heymanhew/ring-foundry.git
cd ring-foundry
npm install
npm run dev      # Start Vite dev server at http://localhost:4173
```

### Verification Before Opening a Pull Request

Run both the automated geometry/sizing test suite and a production build:

```bash
npm test         # Runs scripts/verify-geometry.mjs (manifold, undercut, shrinkage, sizing)
npm run build    # Verifies the Vite production bundle compiles cleanly
```

If you change 3D geometry, materials, or UI controls, please also verify visually in a browser (desktop and narrow/mobile viewport) with zero console or WebGL errors.

---

## Code Style & Conduct

- Keep dependencies minimal — Ring Foundry Studio is intentionally lightweight and 100% client-side (`three` is the only runtime dependency).
- Follow the formatting rules in [`.editorconfig`](./.editorconfig).
- All participants are expected to follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
