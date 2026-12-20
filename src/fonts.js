import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import serifData from './fonts/serif.json' with { type: 'json' };
import bookmanData from './fonts/bookman.json' with { type: 'json' };
import sansData from './fonts/sans.json' with { type: 'json' };
import coinyData from './fonts/coiny.json' with { type: 'json' };
import titanoneData from './fonts/titanone.json' with { type: 'json' };
import bungeeData from './fonts/bungee.json' with { type: 'json' };
import alfaslabData from './fonts/alfaslab.json' with { type: 'json' };

const loader = new FontLoader();

const PARSED_FONTS = {
  serif: loader.parse(serifData),
  bookman: loader.parse(bookmanData),
  sans: loader.parse(sansData),
  coiny: loader.parse(coinyData),
  titanone: loader.parse(titanoneData),
  bungee: loader.parse(bungeeData),
  alfaslab: loader.parse(alfaslabData),
};

export const JEWELRY_FONTS = [
  { id: 'serif', category: 'Classic & Clean', name: 'Classic Serif', description: 'Timeless Palatino-style jewelry serif.' },
  { id: 'bookman', category: 'Classic & Clean', name: 'Signet Bookman', description: 'Bold vintage serif with thick, sand-cast-friendly strokes.' },
  { id: 'sans', category: 'Classic & Clean', name: 'Modern Sans', description: 'Clean contemporary geometric block lettering.' },
  { id: 'coiny', category: 'Bubbly', name: 'Coiny Bubble', description: 'Plump, pillowy rounded bubble lettering — welds cleanly for multi-letter pendants.' },
  { id: 'titanone', category: 'Bubbly', name: 'Titan One', description: 'Heavy bouncy retro bubble display with thick uniform strokes.' },
  { id: 'bungee', category: 'Blocky & Varsity', name: 'Bungee Heavy', description: 'Bold geometric urban block capitals — #1 overall for joined 2–3 letter pendants.' },
  { id: 'alfaslab', category: 'Blocky & Varsity', name: 'Alfa Slab One', description: 'Massive vintage heavy slab-serif block with interlocking weighted feet.' },
];

/**
 * Explicit uppercase-only allowlists of castable characters supported across our jewelry fonts.
 * - Signets support basic punctuation (. ! ? , ' ") because the solid ring bezel holds dots/marks in place.
 * - Pendants restrict to connected single-island glyphs (A-Z, 0-9, & + -) so nothing floats detached in sand!
 */
export const SUPPORTED_TEXT_CHAR_RE = /^[A-Z0-9&+\-.,!'"? ]$/;
export const SUPPORTED_PENDANT_CHAR_RE = /^[A-Z0-9&+\-]$/;

export function getJewelryFont(fontId = 'serif') {
  return PARSED_FONTS[fontId] || PARSED_FONTS.serif;
}

/**
 * Converts input to UPPERCASE and strips any character that is not explicitly allowed
 * or lacks a real glyph in the selected font.
 * Guarantees unsupported symbols can never be entered or rendered as '?' on 3D geometry.
 */
export function sanitizeJewelryText(raw, fontId = 'bookman', maxLen = 3, { pendantSafe = false } = {}) {
  const font = getJewelryFont(fontId);
  const glyphs = font?.data?.glyphs || {};
  const re = pendantSafe ? SUPPORTED_PENDANT_CHAR_RE : SUPPORTED_TEXT_CHAR_RE;
  const str = String(raw ?? '').toUpperCase();
  let out = '';
  for (const ch of str) {
    if (!re.test(ch)) continue;
    if (ch !== ' ' && !Object.prototype.hasOwnProperty.call(glyphs, ch)) continue;
    out += ch;
    if (out.length >= maxLen) break;
  }
  return out;
}

/**
 * Minimal self-contained geometry merger (keeps fonts.js decoupled from ringGeometry.js).
 */
function mergeNonIndexed(geos) {
  const expanded = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let totalVerts = 0;
  for (const g of expanded) totalVerts += g.getAttribute('position').count;
  const positions = new Float32Array(totalVerts * 3);
  const partRanges = [];
  let off = 0;
  for (const g of expanded) {
    const posAttr = g.getAttribute('position');
    const arr = posAttr.array;
    partRanges.push({ startTri: off / 9, triCount: posAttr.count / 3 });
    positions.set(arr, off);
    off += arr.length;
  }
  for (let i = 0; i < expanded.length; i++) {
    if (expanded[i] !== geos[i]) expanded[i].dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.userData.partRanges = partRanges;
  return merged;
}

/**
 * Samples a glyph's 2D shapes (outer loops + holes) across horizontal scanlines in [yLo, yHi]
 * to find exact solid [leftX(row), rightX(row)] edges in local coordinates (shifted so minX = 0).
 */
function sampleGlyphSlices(shapes, yLo, yHi, slices = 72) {
  const polys = shapes.map((s) => ({
    outer: s.getPoints(16),
    holes: (s.holes || []).map((h) => h.getPoints(12)),
  }));
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const { outer } of polys) {
    for (const p of outer) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
  }
  const left = new Float64Array(slices).fill(Infinity);
  const right = new Float64Array(slices).fill(-Infinity);
  const dy = (yHi - yLo) / slices;

  for (let r = 0; r < slices; r++) {
    const y = yLo + (r + 0.5) * dy;
    const xs = [];
    for (const { outer, holes } of polys) {
      const loops = [outer, ...holes];
      for (const pts of loops) {
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const a = pts[j];
          const b = pts[i];
          if ((a.y > y) !== (b.y > y)) {
            xs.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x) - minX);
          }
        }
      }
    }
    if (xs.length >= 2) {
      xs.sort((a, b) => a - b);
      left[r] = xs[0];
      right[r] = xs[xs.length - 1];
    }
  }
  return { minX, maxX, width: Math.max(1e-3, maxX - minX), minY, maxY, left, right };
}

/**
 * Computes exact per-character X offsets (in canonical font units) so adjacent glyphs
 * squeeze together and physically overlap by at least overlapUnits across bridgeSlices vertical rows,
 * turning multi-character pendants into one solid castable piece of metal.
 */
function computeWeldedOffsets(profiles, overlapUnits, bridgeSlices) {
  const slices = profiles[0].left.length;
  const xOffsets = [0];
  // Track accumulated rightmost solid edge of all previously placed glyphs per vertical row
  const accRight = new Float64Array(slices);
  for (let r = 0; r < slices; r++) accRight[r] = profiles[0].right[r];
  let accMaxX = profiles[0].width;

  for (let i = 1; i < profiles.length; i++) {
    const curr = profiles[i];
    const cands = [];
    for (let r = 0; r < slices; r++) {
      if (Number.isFinite(accRight[r]) && accRight[r] > -1e8 && Number.isFinite(curr.left[r]) && curr.left[r] < 1e8) {
        cands.push(accRight[r] - curr.left[r] - overlapUnits);
      }
    }
    cands.sort((a, b) => b - a);
    let offset;
    if (cands.length >= bridgeSlices) {
      offset = cands[bridgeSlices - 1];
    } else if (cands.length > 0) {
      offset = cands[cands.length - 1];
    } else {
      // Fallback for non-overlapping vertical ranges: overlap bounding boxes directly
      offset = accMaxX - overlapUnits;
    }
    // Never let a glyph push backwards past the previous glyph's start (prevents wild overlap on punctuation)
    const minReasonable = xOffsets[i - 1] + profiles[i - 1].width * 0.25;
    if (offset < minReasonable && cands.length < bridgeSlices) {
      offset = minReasonable;
    }
    xOffsets.push(offset);

    for (let r = 0; r < slices; r++) {
      if (Number.isFinite(curr.right[r]) && curr.right[r] > -1e8) {
        const rx = offset + curr.right[r];
        if (!Number.isFinite(accRight[r]) || rx > accRight[r]) accRight[r] = rx;
      }
    }
    accMaxX = Math.max(accMaxX, offset + curr.width);
  }

  let totalMinX = Infinity;
  let totalMaxX = -Infinity;
  for (let i = 0; i < profiles.length; i++) {
    if (xOffsets[i] < totalMinX) totalMinX = xOffsets[i];
    if (xOffsets[i] + profiles[i].width > totalMaxX) totalMaxX = xOffsets[i] + profiles[i].width;
  }
  return { xOffsets, totalWidth: Math.max(1e-3, totalMaxX - totalMinX) };
}

/**
 * Generates a cleanly centered, flat-backed (z >= 0) beveled/drafted 3D text BufferGeometry
 * scaled to fit inside maxWidthMm x maxHeightMm with total height thicknessMm along +Z.
 *
 * When weldMultiChar is true and text has 2+ characters, adjacent letters are squeezed together
 * via contour-hugging 2D slice welding so they overlap solidly into one castable piece of metal.
 */
export function buildDraftedTextGeometry({
  text = 'A',
  fontId = 'serif',
  targetHeightMm = 24.0,
  maxWidthMm = null,
  thicknessMm = 3.2,
  bevelMm = 0.35,
  draftDeg = 4.0,
  curveSegments = 10,
  weldMultiChar = false,
  weldOverlapMm = 1.2,
  pendantSafe = false,
}) {
  const clean = sanitizeJewelryText(text, fontId, 4, { pendantSafe }).trim();
  if (!clean) return null;

  const font = getJewelryFont(fontId);
  const chars = [...clean].filter((c) => !weldMultiChar || c !== ' ');
  if (chars.length === 0) return null;

  // --- Path A: Contour-hugging Auto-Weld for 2-3 character pendants ---
  if (weldMultiChar && chars.length >= 2) {
    const CANON_SIZE = 100;
    const SLICES = 72;
    const rawShapesList = [];
    let gMinY = Infinity;
    let gMaxY = -Infinity;

    for (const ch of chars) {
      const sh = font.generateShapes(ch, CANON_SIZE);
      if (!sh || sh.length === 0) continue;
      rawShapesList.push({ ch, shapes: sh });
      for (const s of sh) {
        for (const p of s.getPoints(12)) {
          if (p.y < gMinY) gMinY = p.y;
          if (p.y > gMaxY) gMaxY = p.y;
        }
      }
    }
    if (rawShapesList.length === 0) return null;

    const rawH = Math.max(1e-3, gMaxY - gMinY);
    const profiles = rawShapesList.map((item) => sampleGlyphSlices(item.shapes, gMinY, gMaxY, SLICES));

    // Pass 1: compute welded layout at targetHeightMm
    let scale = targetHeightMm / rawH;
    const targetBridgeMm = Math.max(1.5, targetHeightMm * 0.08);
    const computeLayout = (sc) => {
      const ovUnits = Math.max(0.25, weldOverlapMm) / sc;
      const sliceH = (rawH * sc) / SLICES;
      const bridgeSlices = Math.max(2, Math.ceil(targetBridgeMm / Math.max(1e-3, sliceH)));
      return computeWeldedOffsets(profiles, ovUnits, bridgeSlices);
    };

    let layout = computeLayout(scale);
    // Pass 2: if total width exceeds maxWidthMm, shrink proportionally AND re-solve exact mm overlap
    if (maxWidthMm && layout.totalWidth * scale > maxWidthMm) {
      scale = maxWidthMm / layout.totalWidth;
      layout = computeLayout(scale);
      if (layout.totalWidth * scale > maxWidthMm) {
        scale = maxWidthMm / layout.totalWidth;
      }
    }

    const finalSize = CANON_SIZE * scale;
    const safeBevelZ = Math.min(bevelMm, thicknessMm * 0.42);
    const draftExtra = Math.tan((Math.max(1, draftDeg) * Math.PI) / 180) * (thicknessMm * 0.55);
    const safeBevelXY = Math.min(safeBevelZ * 0.85 + draftExtra * 0.35, finalSize * 0.045, 0.52);
    const coreDepth = Math.max(0.25, thicknessMm - safeBevelZ);

    const charGeos = [];
    for (let i = 0; i < rawShapesList.length; i++) {
      const ch = rawShapesList[i].ch;
      const shapes = font.generateShapes(ch, finalSize);
      if (!shapes || shapes.length === 0) continue;

      const g = new THREE.ExtrudeGeometry(shapes, {
        depth: coreDepth,
        curveSegments,
        bevelEnabled: safeBevelZ > 0.05 && safeBevelXY > 0.02,
        bevelThickness: safeBevelZ,
        bevelSize: safeBevelXY,
        bevelOffset: -safeBevelXY,
        bevelSegments: 3,
      });

      const pos = g.getAttribute('position');
      for (let v = 0; v < pos.count; v++) {
        if (pos.getZ(v) < 0) pos.setZ(v, 0);
      }
      pos.needsUpdate = true;
      g.computeBoundingBox();

      // Align glyph's left edge to welded xOffsets[i] * scale while preserving true vertical baseline!
      const dx = layout.xOffsets[i] * scale - g.boundingBox.min.x;
      g.translate(dx, 0, -g.boundingBox.min.z);
      charGeos.push(g);
    }

    if (charGeos.length === 0) return null;
    const geo = mergeNonIndexed(charGeos);
    for (const g of charGeos) g.dispose();

    geo.computeBoundingBox();
    const b = geo.boundingBox;
    const cx = 0.5 * (b.min.x + b.max.x);
    const cy = 0.5 * (b.min.y + b.max.y);
    geo.translate(-cx, -cy, -b.min.z);
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    geo.computeVertexNormals();
    geo.userData = { charCount: rawShapesList.length, welded: true };
    return geo;
  }

  // --- Path B: Single character OR standard spaced signet monogram ---
  const rawGeo = new TextGeometry(clean, {
    font,
    size: 100,
    depth: 10,
    curveSegments,
    bevelEnabled: false,
  });
  rawGeo.computeBoundingBox();
  const rawBox = rawGeo.boundingBox;
  const rawW = Math.max(1e-3, rawBox.max.x - rawBox.min.x);
  const rawH = Math.max(1e-3, rawBox.max.y - rawBox.min.y);
  rawGeo.dispose();

  let scale = targetHeightMm / rawH;
  if (maxWidthMm && rawW * scale > maxWidthMm) {
    scale = maxWidthMm / rawW;
  }

  const finalSize = 100 * scale;
  const safeBevelZ = Math.min(bevelMm, thicknessMm * 0.42);
  const draftExtra = Math.tan((Math.max(1, draftDeg) * Math.PI) / 180) * (thicknessMm * 0.55);
  const safeBevelXY = Math.min(safeBevelZ * 0.85 + draftExtra * 0.35, finalSize * 0.045, 0.55);
  const coreDepth = Math.max(0.25, thicknessMm - safeBevelZ);

  const shapes = font.generateShapes(clean, finalSize);
  if (!shapes || shapes.length === 0) return null;

  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: coreDepth,
    curveSegments,
    bevelEnabled: safeBevelZ > 0.05 && safeBevelXY > 0.02,
    bevelThickness: safeBevelZ,
    bevelSize: safeBevelXY,
    bevelOffset: -safeBevelXY,
    bevelSegments: 3,
  });

  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    if (pos.getZ(i) < 0) {
      pos.setZ(i, 0);
    }
  }
  pos.needsUpdate = true;

  geo.computeBoundingBox();
  const b = geo.boundingBox;
  const cx = 0.5 * (b.min.x + b.max.x);
  const cy = 0.5 * (b.min.y + b.max.y);
  geo.translate(-cx, -cy, -b.min.z);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  geo.computeVertexNormals();
  geo.userData = { charCount: chars.length, welded: false };

  return geo;
}

/**
 * Computes the exact 2D horizontal & vertical Center of Mass (centroid) of a 3D mesh's XY footprint
 * using triangle-area-weighted integration (ignoring Z), so letter pendants hang 100% balanced!
 */
export function computeMeshCenterOfMassXY(geometry) {
  const pos = geometry.getAttribute('position');
  const idx = geometry.getIndex();
  const triCount = Math.floor(idx ? idx.count / 3 : pos.count / 3);

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const n = new THREE.Vector3();

  let sumArea = 0;
  let sumX = 0;
  let sumY = 0;

  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

    vA.fromBufferAttribute(pos, i0);
    vB.fromBufferAttribute(pos, i1);
    vC.fromBufferAttribute(pos, i2);

    ab.subVectors(vB, vA);
    ac.subVectors(vC, vA);
    n.crossVectors(ab, ac);
    const projArea = Math.abs(0.5 * n.z);
    if (projArea < 1e-6) continue;

    const cx = (vA.x + vB.x + vC.x) / 3;
    const cy = (vA.y + vB.y + vC.y) / 3;
    sumArea += projArea;
    sumX += cx * projArea;
    sumY += cy * projArea;
  }

  if (sumArea < 1e-5) {
    geometry.computeBoundingBox();
    const b = geometry.boundingBox;
    return { x: 0.5 * (b.min.x + b.max.x), y: 0.5 * (b.min.y + b.max.y) };
  }
  return { x: sumX / sumArea, y: sumY / sumArea };
}
