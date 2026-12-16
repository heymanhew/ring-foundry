import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import serifData from './fonts/serif.json' with { type: 'json' };
import bookmanData from './fonts/bookman.json' with { type: 'json' };
import sansData from './fonts/sans.json' with { type: 'json' };

const loader = new FontLoader();

const PARSED_FONTS = {
  serif: loader.parse(serifData),
  bookman: loader.parse(bookmanData),
  sans: loader.parse(sansData),
};

export const JEWELRY_FONTS = [
  { id: 'serif', name: 'Classic Serif', description: 'Timeless Palatino-style jewelry serif.' },
  { id: 'bookman', name: 'Signet Bookman', description: 'Bold vintage serif with thick, sand-cast-friendly strokes.' },
  { id: 'sans', name: 'Modern Sans', description: 'Clean contemporary geometric block lettering.' },
];

/**
 * Explicit allowlist of castable characters supported across our jewelry fonts.
 * Blocks unsupported symbols (@ # $ % ^ * ( ) _ = [ ] { } \ | ; : < > / ~ ` etc.)
 * so Three.js FontLoader can never substitute '?' for a missing glyph.
 */
export const SUPPORTED_TEXT_CHAR_RE = /^[A-Za-z0-9&+\-.,!'"? ]$/;

export function getJewelryFont(fontId = 'serif') {
  return PARSED_FONTS[fontId] || PARSED_FONTS.serif;
}

/**
 * Strips any character that is not explicitly allowed or lacks a real glyph in the selected font.
 * Guarantees that unsupported symbols can never be entered or rendered as '?' on 3D geometry.
 */
export function sanitizeJewelryText(raw, fontId = 'bookman', maxLen = 3) {
  const font = getJewelryFont(fontId);
  const glyphs = font?.data?.glyphs || {};
  const str = String(raw ?? '');
  let out = '';
  for (const ch of str) {
    if (!SUPPORTED_TEXT_CHAR_RE.test(ch)) continue;
    if (ch !== ' ' && !Object.prototype.hasOwnProperty.call(glyphs, ch)) continue;
    out += ch;
    if (out.length >= maxLen) break;
  }
  return out;
}

/**
 * Generates a cleanly centered, flat-backed (z >= 0) beveled/drafted 3D text BufferGeometry
 * scaled to fit inside maxWidthMm x maxHeightMm with total height thicknessMm along +Z.
 *
 * Flat back sits on Z = 0; top face has beveled/tapered draft edges so it pulls cleanly from casting sand.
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
}) {
  const clean = sanitizeJewelryText(text, fontId, 4).trim();
  if (!clean) return null;

  const font = getJewelryFont(fontId);
  // Build at canonical font size 100 then scale cleanly to exact mm dimensions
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

  // Compute target scale factor in mm
  let scale = targetHeightMm / rawH;
  if (maxWidthMm && rawW * scale > maxWidthMm) {
    scale = maxWidthMm / rawW;
  }

  const finalSize = 100 * scale;
  const safeBevelZ = Math.min(bevelMm, thicknessMm * 0.42);
  // Subtle outward-to-inward draft taper via top bevel + clean flat back at Z = 0
  const draftExtra = Math.tan((Math.max(1, draftDeg) * Math.PI) / 180) * (thicknessMm * 0.55);
  const safeBevelXY = Math.min(safeBevelZ * 0.85 + draftExtra * 0.35, finalSize * 0.045, 0.55);
  const coreDepth = Math.max(0.25, thicknessMm - safeBevelZ);

  // Build using ExtrudeGeometry directly from font.generateShapes so we can flatten the back on Z = 0
  const shapes = font.generateShapes(clean, finalSize);
  if (!shapes || shapes.length === 0) return null;

  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: coreDepth,
    curveSegments,
    bevelEnabled: safeBevelZ > 0.05 && safeBevelXY > 0.02,
    bevelThickness: safeBevelZ,
    bevelSize: safeBevelXY,
    bevelOffset: -safeBevelXY, // keeps outer silhouette true to font width while sloping top edge inward!
    bevelSegments: 3,
  });

  // Flatten any negative-Z back bevel strictly onto Z = 0 so the back face is 100% flat on the parting plane
  // (eliminating back-side undercuts and ensuring support-free flat printing!)
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    if (pos.getZ(i) < 0) {
      pos.setZ(i, 0);
    }
  }
  pos.needsUpdate = true;

  // Center X and Y around (0, 0) and ensure minZ = 0
  geo.computeBoundingBox();
  const b = geo.boundingBox;
  const cx = 0.5 * (b.min.x + b.max.x);
  const cy = 0.5 * (b.min.y + b.max.y);
  geo.translate(-cx, -cy, -b.min.z);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  geo.computeVertexNormals();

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
    // Weight by upward-facing projection area (exact 2D planar mass of uniform-thickness pendant!)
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
