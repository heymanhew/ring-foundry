#!/usr/bin/env node
/**
 * Automated geometry, watertightness (directed-edge manifold), sand-casting undercut,
 * shrinkage/weight invariance, STL round-trip, and international ring-sizing test suite.
 *
 * Run via: npm test
 */
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import {
  ALLOYS,
  RING_PROFILES,
  SIGNET_SHAPES,
  usSizeToDiameterMm,
  diameterMmToUsSize,
  diameterMmToEuSize,
  diameterMmToUkSize,
  usSizeToUkSize,
} from '../src/ringData.js';
import {
  generateRingPatternGeometry,
  shrinkageScaleFactor,
  computeBottomShankWidthMm,
  computeAutoRingSprueDiameterMm,
} from '../src/ringGeometry.js';
import {
  PENDANT_SHAPES,
  PENDANT_PROFILES,
  generatePendantPatternGeometry,
} from '../src/pendantGeometry.js';
import { auditMeshUndercuts, exportGeometryToBinaryStl, parseStlArrayBuffer } from '../src/meshAnalysis.js';
import { JEWELRY_FONTS, sanitizeJewelryText, buildDraftedTextGeometry } from '../src/fonts.js';
import { booleanUnionGeometry } from '../src/manifoldUnion.js';

const exporter = new STLExporter();
const loader = new STLLoader();

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL  ${name}\n        ${err.message}`);
  }
}

function inspectMesh(geo, { checkDirected = true, checkRoundTrip = false } = {}) {
  const pos = geo.getAttribute('position');
  const idx = geo.getIndex();
  const tris = idx ? idx.count / 3 : pos.count / 3;
  assert.ok(tris > 0, 'Mesh has zero triangles');

  for (let i = 0; i < pos.array.length; i++) {
    assert.ok(Number.isFinite(pos.array[i]), `Non-finite vertex coordinate at index ${i}`);
  }

  let vol6 = 0;
  const dirMap = checkDirected ? new Map() : null;
  const topoMap = checkDirected && idx ? new Map() : null;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const cb = new THREE.Vector3();
  const q = (v) =>
    `${Math.round(v.x * 1e4)},${Math.round(v.y * 1e4)},${Math.round(v.z * 1e4)}`;

  for (let t = 0; t < tris; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
    a.fromBufferAttribute(pos, i0);
    b.fromBufferAttribute(pos, i1);
    c.fromBufferAttribute(pos, i2);
    cb.crossVectors(b, c);
    vol6 += a.dot(cb);

    if (dirMap) {
      const ks = [q(a), q(b), q(c)];
      const vs = [i0, i1, i2];
      for (let e = 0; e < 3; e++) {
        const u = ks[e];
        const v = ks[(e + 1) % 3];
        if (u !== v) {
          const key = `${u}->${v}`;
          dirMap.set(key, (dirMap.get(key) || 0) + 1);
        }
        if (topoMap) {
          const tu = vs[e];
          const tv = vs[(e + 1) % 3];
          if (tu !== tv) {
            const tkey = `${tu}->${tv}`;
            topoMap.set(tkey, (topoMap.get(tkey) || 0) + 1);
          }
        }
      }
    }
  }

  const volumeMm3 = vol6 / 6;
  assert.ok(volumeMm3 > 0, `Expected positive outward volume, got ${volumeMm3.toFixed(2)} mm³`);

  if (topoMap) {
    let badTopo = 0;
    for (const [k, cnt] of topoMap) {
      const [u, v] = k.split('->');
      if (cnt !== 1 || topoMap.get(`${v}->${u}`) !== 1) badTopo++;
    }
    assert.equal(badTopo, 0, `Expected 0 non-manifold topological directed edges, found ${badTopo}`);
  }

  let badDirectedEdges = 0;
  if (dirMap) {
    for (const [k, cnt] of dirMap) {
      const [u, v] = k.split('->');
      const rev = dirMap.get(`${v}->${u}`) || 0;
      if (cnt !== rev) {
        badDirectedEdges++;
      }
    }
    assert.equal(
      badDirectedEdges,
      0,
      `Expected 0 open or inverted spatial directed edges (fwd !== rev), found ${badDirectedEdges}`
    );
  }

  geo.computeBoundingBox();
  assert.ok(
    Math.abs(geo.boundingBox.min.z) < 0.01,
    `Expected mesh grounded on Z = 0, got minZ = ${geo.boundingBox.min.z.toFixed(4)}`
  );

  if (checkRoundTrip) {
    const dv = exporter.parse(new THREE.Mesh(geo), { binary: true });
    const parsed = loader.parse(dv.buffer);
    assert.equal(
      parsed.getAttribute('position').count,
      tris * 3,
      'Binary STL round-trip triangle count mismatch'
    );
    parsed.dispose();
  }

  return { tris, volumeMm3, box: geo.boundingBox };
}

console.log('\nRing Foundry Studio — Automated Verification Suite\n');

// ---------------------------------------------------------------------------
// 1. International Ring Size Standards (GIA US, ISO 8653 EU, BS 6820 UK/AU)
// ---------------------------------------------------------------------------
test('US / EU (ISO 8653) / UK (BS 6820) ring size conversions', () => {
  const expected = [
    [3, 14.07, 44.2, 'F½'],
    [5, 15.69, 49.3, 'J½'],
    [6, 16.51, 51.9, 'L½'],
    [7, 17.32, 54.4, 'N½'],
    [8, 18.13, 57.0, 'P½'],
    [9, 18.95, 59.5, 'R½'],
    [10, 19.76, 62.1, 'T½'],
    [11, 20.57, 64.6, 'V½'],
    [12, 21.38, 67.2, 'X½'],
    [13, 22.20, 69.7, 'Z+1'],
    [15, 23.82, 74.8, 'Z+5'],
  ];
  for (const [us, diam, eu, uk] of expected) {
    const d = usSizeToDiameterMm(us);
    assert.ok(Math.abs(d - diam) < 0.02, `US ${us}: expected ID ${diam}, got ${d.toFixed(2)}`);
    assert.ok(Math.abs(diameterMmToUsSize(d) - us) < 1e-6, `Round-trip diameterMmToUsSize(${us})`);
    assert.ok(Math.abs(diameterMmToEuSize(d) - eu) < 0.1, `US ${us}: expected EU ${eu}`);
    assert.equal(diameterMmToUkSize(d), uk, `US ${us}: expected UK ${uk}`);
    assert.equal(usSizeToUkSize(us), uk, `usSizeToUkSize(${us}) mismatch`);
  }
});

// ---------------------------------------------------------------------------
// 2. All 8 Ring Profiles x Pattern Modes (Directed-Edge Watertightness)
// ---------------------------------------------------------------------------
const RING_BASE = {
  innerDiameterMm: 18.95,
  bandWidthMm: 5.5,
  wallThicknessMm: 2.2,
  comfortFitMm: 0.35,
  edgeRoundingMm: 0.45,
  draftAngleDeg: 3.0,
};

test('All 8 ring profiles x 5 pattern modes (0 bad directed edges)', () => {
  const modes = ['full', 'split_half', 'split_pair', 'split_crown_shank', 'split_face_lr'];
  for (const prof of RING_PROFILES) {
    for (const mode of modes) {
      const g = generateRingPatternGeometry({
        ...RING_BASE,
        profile: prof.id,
        patternMode: mode,
      });
      inspectMesh(g, { checkDirected: true, checkRoundTrip: mode === 'full' });
      g.dispose();
    }
  }
});

test('All 7 signet bezel shapes (0 bad directed edges & clean sand release)', () => {
  for (const shape of SIGNET_SHAPES) {
    const g = generateRingPatternGeometry({
      ...RING_BASE,
      profile: 'signet',
      signetShape: shape.id,
      signetFaceWidthMm: 13.0,
      signetTopThicknessMm: 4.0,
      patternMode: 'full',
    });
    inspectMesh(g, { checkDirected: true });
    const audit = auditMeshUndercuts(g, { pullAxis: 'z', singleSided: false });
    assert.ok(audit.undercutPct <= 1.0, `Signet ${shape.id} undercut ${audit.undercutPct.toFixed(1)}%`);
    g.dispose();
  }
});

// ---------------------------------------------------------------------------
// 3. Sand-Casting Sprue Styles (Straight Cylinder + Redesigned Fishtail)
// ---------------------------------------------------------------------------
test('Sprue styles (cylinder, fan) across full & split modes (0 bad directed edges)', () => {
  for (const style of ['cylinder', 'fan']) {
    for (const mode of ['full', 'split_half', 'split_pair']) {
      const g = generateRingPatternGeometry({
        ...RING_BASE,
        patternMode: mode,
        includeSprue: true,
        sprueStyle: style,
        sprueDiameterMm: 3.5,
        sprueLengthMm: 14.0,
      });
      inspectMesh(g, { checkDirected: true, checkRoundTrip: mode === 'full' });
      g.dispose();
    }
  }
});

test('Redesigned Flat Fan / Fishtail sprue has <=0.5% undercut across Comfort & Knife Edge', () => {
  for (const profile of ['comfort', 'knife', 'halfround', 'flat']) {
    const g = generateRingPatternGeometry({
      ...RING_BASE,
      profile,
      patternMode: 'full',
      includeSprue: true,
      sprueStyle: 'fan',
      sprueDiameterMm: 3.5,
      sprueLengthMm: 14.0,
    });
    inspectMesh(g, { checkDirected: true, checkRoundTrip: profile === 'knife' });
    const uc = auditMeshUndercuts(g, { pullAxis: 'z', singleSided: false });
    assert.ok(uc.undercutPct <= 0.5, `Fishtail on ${profile} undercut ${uc.undercutPct.toFixed(2)}%`);
    g.dispose();
  }
});

// ---------------------------------------------------------------------------
// 4. Exact 3D Shrinkage 1/(1-s) & Piece vs Sprue Volume Invariance
// ---------------------------------------------------------------------------
test('Exact 3D shrinkage 1/(1-s) and sprue-independent piece weight', () => {
  const g0 = generateRingPatternGeometry({ ...RING_BASE, shrinkagePct: 0, includeSprue: false });
  const g2 = generateRingPatternGeometry({ ...RING_BASE, shrinkagePct: 2.0, includeSprue: false });
  const g2s = generateRingPatternGeometry({
    ...RING_BASE,
    shrinkagePct: 2.0,
    includeSprue: true,
    sprueStyle: 'cylinder',
  });
  const g2h = generateRingPatternGeometry({
    ...RING_BASE,
    shrinkagePct: 2.0,
    patternMode: 'split_half',
    includeSprue: true,
    sprueStyle: 'cylinder',
  });

  g0.computeBoundingBox();
  g2.computeBoundingBox();
  const sm = shrinkageScaleFactor(2.0);
  const rx = (g2.boundingBox.max.x - g2.boundingBox.min.x) / (g0.boundingBox.max.x - g0.boundingBox.min.x);
  const rz = (g2.boundingBox.max.z - g2.boundingBox.min.z) / (g0.boundingBox.max.z - g0.boundingBox.min.z);
  assert.ok(Math.abs(rx - sm) < 1e-3, `Expected X shrink ratio ${sm.toFixed(5)}, got ${rx.toFixed(5)}`);
  assert.ok(Math.abs(rz - sm) < 1e-3, `Expected Z shrink ratio ${sm.toFixed(5)}, got ${rz.toFixed(5)}`);

  assert.ok(
    Math.abs(g0.userData.pieceVolumeCm3 - g2.userData.pieceVolumeCm3) < 0.002,
    'Piece volume changed with shrinkage'
  );
  assert.ok(
    Math.abs(g2.userData.pieceVolumeCm3 - g2s.userData.pieceVolumeCm3) < 0.002,
    'Piece volume changed when sprue was added'
  );
  assert.ok(
    Math.abs(g2s.userData.pieceVolumeCm3 - g2h.userData.pieceVolumeCm3) < 0.002,
    'Piece volume differed between full and split_half'
  );
  assert.ok(g2s.userData.sprueVolumeCm3 > 0.03, 'Expected non-zero sprueVolumeCm3');

  [g0, g2, g2s, g2h].forEach((g) => g.dispose());
});

// ---------------------------------------------------------------------------
// 5. All 9 Base Pendant Shapes x Profiles (0 bad directed edges & 0% undercut)
// ---------------------------------------------------------------------------
test('All 9 base pendant shapes x 4 profiles (0 bad directed edges & <=0.5% undercut)', () => {
  const baseShapes = PENDANT_SHAPES.filter((s) => s.id !== 'letter');
  for (const shape of baseShapes) {
    for (const prof of PENDANT_PROFILES) {
      const g = generatePendantPatternGeometry({
        shape: shape.id,
        profile: prof.id,
        widthMm: 20,
        heightMm: 24,
        thicknessMm: 3.2,
        edgeBevelMm: 0.65,
        draftAngleDeg: 4.0,
        bailStyle: 'drilled_tab',
        bailHoleDiamMm: 3.6,
        includeSprue: false,
      });
      inspectMesh(g, { checkDirected: true });
      const audit = auditMeshUndercuts(g, {
        pullAxis: 'z',
        singleSided: prof.id !== 'double_sided',
      });
      assert.ok(
        audit.undercutPct <= 0.5,
        `Pendant ${shape.id}/${prof.id} undercut ${audit.undercutPct.toFixed(1)}%`
      );
      g.dispose();
    }
  }
  // Also verify 90-degree rotated bail (solid_tab & drilled_tab on coin, heart, and twin-bail letter M)
  for (const bailStyle of ['solid_tab', 'drilled_tab']) {
    for (const shape of ['coin', 'heart']) {
      const gRot = generatePendantPatternGeometry({
        shape,
        profile: 'flat_bevel',
        widthMm: 22,
        heightMm: 24,
        thicknessMm: 3.2,
        bailStyle,
        bailRotate90: true,
      });
      inspectMesh(gRot, { checkDirected: true, checkRoundTrip: shape === 'coin' && bailStyle === 'drilled_tab' });
      gRot.dispose();
    }
  }
  const gLetterRot = generatePendantPatternGeometry({
    shape: 'letter',
    letterChar: 'M',
    letterFont: 'bookman',
    widthMm: 20,
    heightMm: 24,
    thicknessMm: 3.2,
    bailStyle: 'drilled_tab',
    bailRotate90: true,
    letterBailLayout: 'auto',
  });
  inspectMesh(gLetterRot, { checkDirected: false, checkRoundTrip: true });
  gLetterRot.dispose();

  // Verify .999 Fine Silver alloy preset exists with accurate density & shrinkage
  const fineAg = ALLOYS.find((a) => a.id === 'silver999');
  assert.ok(fineAg, 'Missing silver999 alloy preset');
  assert.equal(fineAg.densityGcm3, 10.49, 'Fine silver density should be 10.49 g/cm³');
  assert.ok(fineAg.shrinkagePct >= 1.5 && fineAg.shrinkagePct <= 2.1, 'Fine silver shrinkage out of range');
});

// ---------------------------------------------------------------------------
// 6. All 26 Letter Pendants A-Z x Active Fonts + Balanced Bail Strategy
// ---------------------------------------------------------------------------
test(`All ${26 * JEWELRY_FONTS.length} Letter Pendants (A-Z x ${JEWELRY_FONTS.length} fonts): outward normals, <=0.5% undercut, balanced bails`, () => {
  const expectedTwin = new Set(['H', 'K', 'M', 'N', 'U', 'V', 'W', 'X', 'Y']);
  for (const font of JEWELRY_FONTS) {
    for (let code = 65; code <= 90; code++) {
      const ch = String.fromCharCode(code);
      const g = generatePendantPatternGeometry({
        shape: 'letter',
        letterChar: ch,
        letterFont: font.id,
        widthMm: 20,
        heightMm: 24,
        thicknessMm: 3.2,
        edgeBevelMm: 0.65,
        draftAngleDeg: 4.0,
        bailStyle: 'drilled_tab',
        bailHoleDiamMm: 3.6,
        letterBailLayout: 'auto',
      });
      inspectMesh(g, { checkDirected: false, checkRoundTrip: ch === 'A' || ch === 'M' });
      const audit = auditMeshUndercuts(g, { pullAxis: 'z', singleSided: true });
      assert.ok(
        audit.undercutPct <= 0.5,
        `Letter ${ch} (${font.id}) undercut ${audit.undercutPct.toFixed(1)}%`
      );
      const strat = g.userData.balanceInfo?.strategy;
      assert.ok(strat === 'single' || strat === 'twin', `Letter ${ch} (${font.id}): invalid bail strategy ${strat}`);
      const wantStrat = expectedTwin.has(ch) ? 'twin' : 'single';
      assert.equal(
        strat,
        wantStrat,
        `Letter ${ch} (${font.id}): expected ${wantStrat} bail, got ${strat}`
      );
      g.dispose();
    }
  }
});

// ---------------------------------------------------------------------------
// 7. Signet Raised Letters (Full & Split Crown/Shank)
// ---------------------------------------------------------------------------
test('Signet raised lettering (full & split_crown_shank) positive volume & STL round-trip', () => {
  for (const mode of ['full', 'split_crown_shank']) {
    const g = generateRingPatternGeometry({
      ...RING_BASE,
      profile: 'signet',
      signetShape: 'oval',
      signetFaceWidthMm: 13.0,
      signetTopThicknessMm: 4.0,
      signetText: 'M',
      signetFont: 'bookman',
      patternMode: mode,
      includeSprue: true,
      sprueStyle: 'cylinder',
    });
    inspectMesh(g, { checkDirected: false, checkRoundTrip: true });
    g.dispose();
  }
});

// ---------------------------------------------------------------------------
// 8. Font Cleanup, Uppercase Lock, Unsupported Symbol Sanitization & Auto-Weld
// ---------------------------------------------------------------------------
test('Final 7 fonts, uppercase lock, and unsupported symbols blocked without "?" fallback', () => {
  assert.deepEqual(
    JEWELRY_FONTS.map((f) => f.id),
    ['serif', 'bookman', 'sans', 'coiny', 'titanone', 'bungee', 'alfaslab'],
    'JEWELRY_FONTS should contain the exact 7 curated fonts'
  );
  assert.equal(sanitizeJewelryText('abc', 'bungee', 3), 'ABC', 'Input must auto-convert to uppercase');
  assert.equal(
    sanitizeJewelryText('a!b? ', 'coiny', 3, { pendantSafe: true }),
    'AB',
    'Pendant-safe sanitizer must strip floating-dot punctuation and spaces'
  );
  const badSymbols = '@#$%^*()_=[]{}\\|;:<>';
  assert.equal(sanitizeJewelryText(badSymbols, 'bookman', 30), '', 'All unsupported symbols must strip to empty string');
  assert.equal(sanitizeJewelryText('a@b#', 'bookman', 3), 'AB', 'Mixed input must uppercase and preserve valid characters only');
  assert.equal(
    buildDraftedTextGeometry({ text: badSymbols, fontId: 'bookman' }),
    null,
    'buildDraftedTextGeometry must return null for unsupported symbols instead of rendering "?"'
  );
  const plainSignet = generateRingPatternGeometry({
    ...RING_BASE,
    profile: 'signet',
    signetShape: 'oval',
    signetText: '',
  });
  const badSignet = generateRingPatternGeometry({
    ...RING_BASE,
    profile: 'signet',
    signetShape: 'oval',
    signetText: '@#$',
  });
  assert.equal(
    badSignet.getAttribute('position').count,
    plainSignet.getAttribute('position').count,
    'Unsupported signet symbols must not render fallback "?" geometry'
  );
  plainSignet.dispose();
  badSignet.dispose();
});

test('Welded 2-letter and 3-letter pendants across all 7 fonts: positive volume, <=0.5% undercut, twin outer bails', () => {
  const words = ['AM', 'JM', 'TT', 'CAT', 'NYC', 'MOM'];
  for (const font of JEWELRY_FONTS) {
    for (const word of words) {
      const g = generatePendantPatternGeometry({
        shape: 'letter',
        letterChar: word,
        letterFont: font.id,
        letterWeldMm: 1.2,
        widthMm: 22,
        heightMm: 24,
        thicknessMm: 3.2,
        edgeBevelMm: 0.6,
        draftAngleDeg: 4.0,
        bailStyle: 'drilled_tab',
        bailHoleDiamMm: 3.6,
        letterBailLayout: 'auto',
      });
      inspectMesh(g, { checkDirected: false, checkRoundTrip: word === 'JM' || word === 'CAT' });
      const audit = auditMeshUndercuts(g, { pullAxis: 'z', singleSided: true });
      assert.ok(
        audit.undercutPct <= 0.5,
        `Welded ${word} (${font.id}) undercut ${audit.undercutPct.toFixed(1)}%`
      );
      assert.equal(
        g.userData.balanceInfo?.strategy,
        'twin',
        `Welded ${word} (${font.id}) should default to twin outer bails in auto mode`
      );
      g.dispose();
    }
  }
});

async function testAsync(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL  ${name}\n        ${err.message}`);
  }
}

function countStlShellsAndDefects(geo) {
  const stl = exportGeometryToBinaryStl(geo);
  const g = parseStlArrayBuffer(stl);
  const pos = g.getAttribute('position');
  const triCount = pos.count / 3;
  const edgeCounts = new Map();
  const adj = new Map();
  const keyV = (i) =>
    `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;

  for (let t = 0; t < triCount; t++) {
    const k0 = keyV(t * 3);
    const k1 = keyV(t * 3 + 1);
    const k2 = keyV(t * 3 + 2);
    for (const [u, v] of [
      [k0, k1],
      [k1, k2],
      [k2, k0],
    ]) {
      const dk = `${u}->${v}`;
      edgeCounts.set(dk, (edgeCounts.get(dk) || 0) + 1);
      if (!adj.has(u)) adj.set(u, new Set());
      if (!adj.has(v)) adj.set(v, new Set());
      adj.get(u).add(v);
      adj.get(v).add(u);
    }
  }

  let openEdges = 0;
  let dupEdges = 0;
  for (const [dk, c] of edgeCounts.entries()) {
    if (c > 1) dupEdges++;
    const [u, v] = dk.split('->');
    if (!edgeCounts.get(`${v}->${u}`)) openEdges++;
  }

  const visited = new Set();
  let shells = 0;
  for (const v of adj.keys()) {
    if (visited.has(v)) continue;
    shells++;
    const q = [v];
    visited.add(v);
    while (q.length) {
      const cur = q.pop();
      for (const n of adj.get(cur)) {
        if (!visited.has(n)) {
          visited.add(n);
          q.push(n);
        }
      }
    }
  }
  g.dispose();
  return { triCount, shells, openEdges, dupEdges };
}

// ---------------------------------------------------------------------------
// 9. Manifold-3D Boolean Union (Single Watertight Shell, 0 Intersections/Defects)
// ---------------------------------------------------------------------------
await testAsync(
  'Manifold-3D boolean union fuses cylinder & fishtail rings, vents, pendants & welded letters cleanly (0 open/dup edges)',
  async () => {
    const cases = [
      {
        label: 'knife + cylinder sprue',
        expectedShells: 1,
        geo: generateRingPatternGeometry({
          ...RING_BASE,
          profile: 'knife',
          orientation: 'upright',
          includeSprue: true,
          sprueStyle: 'cylinder',
        }),
      },
      {
        label: 'comfort + fishtail + vents',
        expectedShells: 1,
        geo: generateRingPatternGeometry({
          ...RING_BASE,
          profile: 'comfort',
          includeSprue: true,
          sprueStyle: 'fan',
          includeVents: true,
        }),
      },
      {
        label: 'knife + fishtail sprue',
        expectedShells: 1,
        geo: generateRingPatternGeometry({
          ...RING_BASE,
          profile: 'knife',
          includeSprue: true,
          sprueStyle: 'fan',
        }),
      },
      {
        label: 'split_pair + cylinder sprues',
        expectedShells: 2,
        geo: generateRingPatternGeometry({
          ...RING_BASE,
          profile: 'knife',
          patternMode: 'split_pair',
          includeSprue: true,
          sprueStyle: 'cylinder',
        }),
      },
      {
        label: 'coin pendant + drilled bail + cylinder sprue',
        expectedShells: 1,
        geo: generatePendantPatternGeometry({
          shape: 'coin',
          profile: 'flat_bevel',
          widthMm: 22,
          heightMm: 24,
          thicknessMm: 3.2,
          edgeBevelMm: 0.65,
          draftAngleDeg: 4.0,
          bailStyle: 'drilled_tab',
          bailHoleDiamMm: 3.6,
          includeSprue: true,
          sprueStyle: 'cylinder',
        }),
      },
      {
        label: 'welded JM pendant + twin bails + cylinder sprue',
        expectedShells: 1,
        geo: generatePendantPatternGeometry({
          shape: 'letter',
          letterChar: 'JM',
          letterFont: 'bungee',
          widthMm: 20,
          heightMm: 24,
          thicknessMm: 3.2,
          edgeBevelMm: 0.65,
          draftAngleDeg: 4.0,
          bailStyle: 'drilled_tab',
          bailHoleDiamMm: 3.6,
          letterBailLayout: 'auto',
          includeSprue: true,
          sprueStyle: 'cylinder',
        }),
      },
    ];

    for (const c of cases) {
      const res = await booleanUnionGeometry(c.geo);
      assert.equal(res.fused, true, `${c.label}: expected fused=true (reason: ${res.reason})`);
      assert.equal(res.partial, false, `${c.label}: expected full union without fallback parts`);
      const st = countStlShellsAndDefects(res.geometry);
      assert.equal(st.shells, c.expectedShells, `${c.label}: expected ${c.expectedShells} shell(s), got ${st.shells}`);
      assert.equal(st.openEdges, 0, `${c.label}: expected 0 open edges, got ${st.openEdges}`);
      assert.equal(st.dupEdges, 0, `${c.label}: expected 0 duplicate directed edges, got ${st.dupEdges}`);
      res.geometry.dispose();
      c.geo.dispose();
    }
  }
);

test('Auto proportional ring sprue sizing caps at <=79% of tapered bottom shank width and max 3.5 mm', () => {
  // Exhaustive sweep across every 0.25 mm band width (2..14 mm) and every 1% taper (0..55%)
  for (let w = 2.0; w <= 14.001; w += 0.25) {
    for (let taper = 0; taper <= 55; taper += 1) {
      const bottomW = computeBottomShankWidthMm(w, taper);
      const sprueD = computeAutoRingSprueDiameterMm(w, taper);
      const displayPct = Math.round((sprueD / bottomW) * 100);
      if (bottomW >= 1.9) {
        assert.ok(
          displayPct <= 79,
          `Band ${w.toFixed(2)}mm / ${taper}% taper -> bottom ${bottomW.toFixed(2)}mm, sprue ${sprueD}mm (${displayPct}%) exceeded 79% cap`
        );
      }
      assert.ok(sprueD >= 1.5 && sprueD <= 3.5, `Auto sprue ${sprueD}mm out of [1.5, 3.5] range`);
    }
  }
  assert.equal(computeAutoRingSprueDiameterMm(5.5, 0), 3.5, 'Standard/wide bands must cap auto sprue at 3.5 mm');
  assert.equal(computeAutoRingSprueDiameterMm(10.0, 0), 3.5, 'Wide bands must cap auto sprue at 3.5 mm');
  // Tapered bottom shank must produce a strictly narrower auto sprue than untapered
  assert.ok(
    computeAutoRingSprueDiameterMm(5.5, 35) < computeAutoRingSprueDiameterMm(5.5, 0),
    'Bottom shank taper must proportionally reduce auto sprue diameter'
  );

  // Knife Edge sprue engagement: gate must embed past sloping V-walls (0% raw undercut, positive bore clearance)
  for (const wall of [2.2, 4.0]) {
    const g = generateRingPatternGeometry({
      ...RING_BASE,
      profile: 'knife',
      bandWidthMm: 5.5,
      wallThicknessMm: wall,
      includeSprue: true,
      sprueStyle: 'cylinder',
      sprueDiameterMm: computeAutoRingSprueDiameterMm(5.5, 0),
    });
    const uc = auditMeshUndercuts(g, { pullAxis: 'z', singleSided: false });
    assert.ok(uc.undercutPct <= 0.5, `Knife edge wall ${wall}mm raw undercut ${uc.undercutPct.toFixed(2)}%`);
    const pos = g.getAttribute('position');
    const idx = g.getIndex();
    const [r0, r1] = g.userData.partRanges;
    let minY = Infinity, maxY = -Infinity;
    for (let t = 0; t < r0.triCount; t++) {
      for (let k = 0; k < 3; k++) {
        const y = pos.getY(idx.getX((r0.startTri + t) * 3 + k));
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    const cy = 0.5 * (minY + maxY);
    const rInner = RING_BASE.innerDiameterMm / 2;
    let minSprueR = Infinity;
    for (let t = 0; t < r1.triCount; t++) {
      for (let k = 0; k < 3; k++) {
        const vi = idx.getX((r1.startTri + t) * 3 + k);
        const r = Math.hypot(pos.getX(vi), pos.getY(vi) - cy);
        if (r < minSprueR) minSprueR = r;
      }
    }
    // Must stay clear of inner bore AND embed past Knife Edge's sloping outer wall at s=0.77
    assert.ok(minSprueR > rInner + 0.25, `Knife edge wall ${wall}mm sprue too close to bore (${minSprueR.toFixed(2)} vs ${rInner.toFixed(2)})`);
    assert.ok(minSprueR < rInner + wall * 0.55, `Knife edge wall ${wall}mm sprue failed to engage sloping V-walls (minR=${minSprueR.toFixed(2)})`);
    g.dispose();
  }
});

console.log(`\nSummary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) process.exit(1);
