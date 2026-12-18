import * as THREE from 'three';
import {
  mergeGeometries,
  buildAttachedSprueGeometry,
  getSprueBaseQuaternion,
  shrinkageScaleFactor,
  computeGeometryVolumeCm3,
} from './ringGeometry.js';
import { buildDraftedTextGeometry, computeMeshCenterOfMassXY, sanitizeJewelryText } from './fonts.js';

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export const PENDANT_SHAPES = [
  { id: 'coin', name: 'Coin / Medallion', description: 'Classic circular medallion — timeless for sand textures or stamping.' },
  { id: 'oval', name: 'Oval Medallion', description: 'Elegant vertical oval silhouette with smooth uniform draft.' },
  { id: 'teardrop', name: 'Teardrop / Pear', description: 'Organic tapered teardrop with a sand-friendly rounded tip.' },
  { id: 'dogtag', name: 'Dog Tag / Bar', description: 'Clean rounded rectangle / vertical bar pendant.' },
  { id: 'shield', name: 'Shield / Crest', description: 'Bold heraldic crest silhouette — great for statement castings.' },
  { id: 'hexagon', name: 'Hexagon', description: '6-sided geometric medallion with softened corners.' },
  { id: 'octagon', name: 'Octagon', description: '8-sided chamfered geometric medallion.' },
  { id: 'diamond', name: 'Diamond / Kite', description: 'Sharp faceted kite/diamond silhouette with eased points.' },
  { id: 'heart', name: 'Heart', description: 'Softly sculpted heart with castable top cleft and full draft.' },
  { id: 'letter', name: 'Letter / Initial', description: 'Custom A–Z initial pendant with automatic Center-of-Mass balanced top bail(s).' },
];

export const PENDANT_PROFILES = [
  {
    id: 'flat_bevel',
    name: 'Flat-Back Beveled',
    description: 'Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free.',
  },
  {
    id: 'flat_dome',
    name: 'Flat-Back Domed',
    description: 'Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand.',
  },
  {
    id: 'coin_rim',
    name: 'Raised Coin Rim',
    description: 'Flat back with drafted outer border rim and gently recessed center field (0% undercuts).',
  },
  {
    id: 'double_sided',
    name: 'Double-Sided Pillow',
    description: 'Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways.',
  },
];

export const PENDANT_BAILS = [
  {
    id: 'solid_tab',
    name: 'Solid Tab (Drill Later)',
    description: 'Tapered top bail tab with no fragile sand hole — drill cleanly after casting.',
  },
  {
    id: 'drilled_tab',
    name: 'Tab w/ Drafted Hole',
    description: 'Integrated bail eyelet with a generous drafted through-hole.',
  },
  {
    id: 'none',
    name: 'No Bail (Plain)',
    description: 'Clean silhouette — drill into top edge or solder a jump ring after casting.',
  },
];

/**
 * Evaluates a regular n-gon radius at angle theta (with softened corners for crisp sand packing).
 */
function regularPolygonRadius(theta, sides, phaseOffset = 0, cornerSoft = 0.04) {
  const sector = (2 * Math.PI) / sides;
  const a = (((theta - phaseOffset) % sector) + sector) % sector - sector * 0.5;
  const raw = Math.cos(sector * 0.5) / Math.max(0.1, Math.cos(a));
  // Smooth out sharp vertex tip slightly so sand doesn't crumble at corners
  return 1 / Math.pow(Math.pow(1 / raw, 1 / (1 - cornerSoft * 8)) + cornerSoft * 0.15, 1 - cornerSoft * 8);
}

/**
 * Evaluates a clean CCW closed 2D contour (array of [x, y]) centered around (0, 0)
 * fitting inside [-halfW, +halfW] x [-halfH, +halfH].
 * Guarantees star-shapedness around (0, 0) so shrinking inward never self-intersects!
 */
function samplePendantContour(shape, widthMm, heightMm, samples = 96) {
  const halfW = widthMm * 0.5;
  const halfH = heightMm * 0.5;
  const pts = [];

  if (shape === 'coin') {
    const r = Math.min(halfW, halfH);
    for (let i = 0; i < samples; i++) {
      const th = (i / samples) * Math.PI * 2;
      pts.push([r * Math.cos(th), r * Math.sin(th)]);
    }
    return pts;
  }

  if (shape === 'oval') {
    for (let i = 0; i < samples; i++) {
      const th = (i / samples) * Math.PI * 2;
      pts.push([halfW * Math.cos(th), halfH * Math.sin(th)]);
    }
    return pts;
  }

  if (shape === 'dogtag') {
    // Superellipse-blended rounded rectangle (exact star-shaped contour with crisp rounded corners)
    const rCorner = Math.min(halfW, halfH) * 0.34;
    const innerW = Math.max(0.5, halfW - rCorner);
    const innerH = Math.max(0.5, halfH - rCorner);
    // Trace perimeter evenly around 4 rounded corners
    const cornerSegs = Math.max(6, Math.floor(samples / 8));
    const straightSegs = Math.max(4, Math.floor(samples / 8));
    const corners = [
      { cx: innerW, cy: innerH, a0: 0, a1: Math.PI * 0.5 },
      { cx: -innerW, cy: innerH, a0: Math.PI * 0.5, a1: Math.PI },
      { cx: -innerW, cy: -innerH, a0: Math.PI, a1: Math.PI * 1.5 },
      { cx: innerW, cy: -innerH, a0: Math.PI * 1.5, a1: Math.PI * 2 },
    ];
    for (let c = 0; c < 4; c++) {
      const cur = corners[c];
      const next = corners[(c + 1) % 4];
      for (let k = 0; k < cornerSegs; k++) {
        const a = cur.a0 + (k / cornerSegs) * (cur.a1 - cur.a0);
        pts.push([cur.cx + rCorner * Math.cos(a), cur.cy + rCorner * Math.sin(a)]);
      }
      const pEndX = cur.cx + rCorner * Math.cos(cur.a1);
      const pEndY = cur.cy + rCorner * Math.sin(cur.a1);
      const pNextX = next.cx + rCorner * Math.cos(next.a0);
      const pNextY = next.cy + rCorner * Math.sin(next.a0);
      for (let k = 0; k < straightSegs; k++) {
        const t = k / straightSegs;
        pts.push([pEndX + (pNextX - pEndX) * t, pEndY + (pNextY - pEndY) * t]);
      }
    }
    return pts;
  }

  if (shape === 'teardrop') {
    // Classic pear/teardrop: full rounded bottom, soft castable tip at top (+Y)
    for (let i = 0; i < samples; i++) {
      // th = 0 at +X, +PI/2 at +Y (top tip), -PI/2 at -Y (rounded bottom)
      const th = (i / samples) * Math.PI * 2;
      const sinT = Math.sin(th); // -1 at bottom, +1 at top
      const cosT = Math.cos(th);
      // Width narrows gracefully as y approaches +halfH, keeping a rounded tip
      const topFrac = 0.5 * (1 + sinT); // 0 bottom -> 1 top
      const widthEnvelope = Math.pow(1 - 0.72 * Math.pow(topFrac, 1.35), 0.75);
      // Subtle round-bottom fullness
      const x = halfW * cosT * (0.28 + 0.88 * widthEnvelope);
      const y = halfH * sinT;
      pts.push([x, y]);
    }
    // Normalize exact X extent to halfW
    let maxX = 0;
    for (const p of pts) maxX = Math.max(maxX, Math.abs(p[0]));
    if (maxX > 1e-4) {
      const sx = halfW / maxX;
      for (const p of pts) p[0] *= sx;
    }
    return pts;
  }

  if (shape === 'shield') {
    // Classic heraldic crest: slightly arched flat top, gently tapering sides, pointed curved base
    for (let i = 0; i < samples; i++) {
      const th = (i / samples) * Math.PI * 2;
      const cosT = Math.cos(th);
      const sinT = Math.sin(th);

      // Ray-intersect with clean superellipse-like shield boundary
      let x, y;
      if (sinT >= 0.42) {
        // Upper crest edge (gently arched flat top)
        const u = clamp(cosT / Math.max(0.2, Math.sqrt(1 - 0.42 * 0.42)), -1, 1);
        const sideFactor = Math.min(1, Math.abs(cosT) / Math.max(0.01, sinT * 1.12));
        if (sideFactor < 0.92) {
          x = halfW * (cosT / Math.max(0.42, sinT)) * 0.92;
          x = clamp(x, -halfW, halfW);
          y = halfH * (0.94 + 0.06 * Math.cos((x / halfW) * Math.PI * 0.5));
        } else {
          x = Math.sign(cosT) * halfW;
          y = halfH * 0.94;
        }
      } else {
        // Tapered sides & curved heraldic base
        const tDown = clamp((0.42 - sinT) / 1.42, 0, 1);
        const taper = Math.pow(1 - Math.pow(tDown, 1.85), 0.72);
        x = Math.sign(cosT) * halfW * Math.max(0.0, taper) * Math.min(1, Math.abs(cosT) * 1.35 + 0.15 * (1 - tDown));
        y = halfH * (0.94 - 1.94 * Math.pow(tDown, 0.95));
      }
      pts.push([x, y]);
    }
    // Smooth pass to soften sharp crest corners for clean sand release
    const smoothed = [];
    for (let i = 0; i < samples; i++) {
      const prev = pts[(i - 1 + samples) % samples];
      const cur = pts[i];
      const next = pts[(i + 1) % samples];
      smoothed.push([
        0.22 * prev[0] + 0.56 * cur[0] + 0.22 * next[0],
        0.22 * prev[1] + 0.56 * cur[1] + 0.22 * next[1],
      ]);
    }
    // Re-center and normalize cleanly to [-halfW, halfW] x [-halfH, halfH]
    return normalizeContour(smoothed, halfW, halfH);
  }

  if (shape === 'hexagon') {
    for (let i = 0; i < samples; i++) {
      const th = (i / samples) * Math.PI * 2;
      const r = regularPolygonRadius(th, 6, Math.PI / 6, 0.04);
      pts.push([halfW * r * Math.cos(th), halfH * r * Math.sin(th)]);
    }
    return normalizeContour(pts, halfW, halfH);
  }

  if (shape === 'octagon') {
    for (let i = 0; i < samples; i++) {
      const th = (i / samples) * Math.PI * 2;
      const r = regularPolygonRadius(th, 8, Math.PI / 8, 0.035);
      pts.push([halfW * r * Math.cos(th), halfH * r * Math.sin(th)]);
    }
    return normalizeContour(pts, halfW, halfH);
  }

  if (shape === 'diamond') {
    // Faceted kite/diamond (slightly wider at y = +0.15*halfH for classic jewelry proportions)
    const verts = [
      [0, halfH],
      [-halfW, halfH * 0.14],
      [0, -halfH],
      [halfW, halfH * 0.14],
    ];
    const perEdge = Math.max(8, Math.floor(samples / 4));
    const raw = [];
    for (let e = 0; e < 4; e++) {
      const a = verts[e];
      const b = verts[(e + 1) % 4];
      for (let k = 0; k < perEdge; k++) {
        const t = k / perEdge;
        raw.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    // 2 gentle corner-easing passes so diamond tips fill cleanly in sand
    let cur = raw;
    for (let pass = 0; pass < 3; pass++) {
      const nxt = [];
      const n = cur.length;
      for (let i = 0; i < n; i++) {
        const p0 = cur[(i - 1 + n) % n];
        const p1 = cur[i];
        const p2 = cur[(i + 1) % n];
        nxt.push([0.25 * p0[0] + 0.5 * p1[0] + 0.25 * p2[0], 0.25 * p0[1] + 0.5 * p1[1] + 0.25 * p2[1]]);
      }
      cur = nxt;
    }
    return normalizeContour(cur, halfW, halfH);
  }

  if (shape === 'heart') {
    // Classic smooth heart (CCW around origin, softened top cleft for sand castability)
    for (let i = 0; i < samples; i++) {
      // Parametric heart runs clockwise as t goes 0..2pi, so reverse t for CCW!
      const t = (1 - i / samples) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      // Slightly soften the sharp top dip (-cos(4t) reduced from -1 to -0.45) so sand doesn't chip
      const y = 13 * Math.cos(t) - 4.6 * Math.cos(2 * t) - 1.6 * Math.cos(3 * t) - 0.45 * Math.cos(4 * t);
      pts.push([x, y]);
    }
    return normalizeContour(pts, halfW, halfH);
  }

  // Fallback circle
  for (let i = 0; i < samples; i++) {
    const th = (i / samples) * Math.PI * 2;
    pts.push([halfW * Math.cos(th), halfH * Math.sin(th)]);
  }
  return pts;
}

function normalizeContour(pts, halfW, halfH) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of pts) {
    if (p[0] < minX) minX = p[0];
    if (p[0] > maxX) maxX = p[0];
    if (p[1] < minY) minY = p[1];
    if (p[1] > maxY) maxY = p[1];
  }
  const cx = 0.5 * (minX + maxX);
  const cy = 0.5 * (minY + maxY);
  const sx = (2 * halfW) / Math.max(1e-4, maxX - minX);
  const sy = (2 * halfH) / Math.max(1e-4, maxY - minY);
  const out = pts.map(([x, y]) => [(x - cx) * sx, (y - cy) * sy]);

  // Verify CCW winding via signed area; reverse if CW
  let area2 = 0;
  for (let i = 0; i < out.length; i++) {
    const a = out[i];
    const b = out[(i + 1) % out.length];
    area2 += a[0] * b[1] - b[0] * a[1];
  }
  if (area2 < 0) out.reverse();
  return out;
}

/**
 * Lofts a closed 2D CCW contour across radial-height layers `[{ scale, z }, ...]`
 * into a 100% watertight, strictly outward-normal BufferGeometry.
 * Because `scale` shrinks monotonically away from the parting plane, 0.00% undercuts is guaranteed.
 */
function loftLayeredContour(contour, layers, bottomCapZ, topCapZ) {
  const N = contour.length;
  const M = layers.length;
  const positions = [];
  const indices = [];

  // Ring vertices
  for (let k = 0; k < M; k++) {
    const { scale, z } = layers[k];
    for (let i = 0; i < N; i++) {
      positions.push(contour[i][0] * scale, contour[i][1] * scale, z);
    }
  }

  // Side quads between layer k and k + 1 (outward normals for CCW contour moving +z / inward)
  for (let k = 0; k < M - 1; k++) {
    const r0 = k * N;
    const r1 = (k + 1) * N;
    for (let i = 0; i < N; i++) {
      const iNext = (i + 1) % N;
      const a = r0 + i;
      const b = r0 + iNext;
      const c = r1 + iNext;
      const d = r1 + i;
      indices.push(a, b, c);
      indices.push(a, c, d);
    }
  }

  // Bottom center cap (normal = -Z)
  const botCenter = positions.length / 3;
  positions.push(0, 0, bottomCapZ);
  for (let i = 0; i < N; i++) {
    const iNext = (i + 1) % N;
    indices.push(botCenter, iNext, i);
  }

  // Top center cap (normal = +Z)
  const topCenter = positions.length / 3;
  positions.push(0, 0, topCapZ);
  const topRing = (M - 1) * N;
  for (let i = 0; i < N; i++) {
    const iNext = (i + 1) % N;
    indices.push(topCenter, topRing + i, topRing + iNext);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the main pendant body with strictly positive draft and 0.00% undercuts.
 */
function buildPendantBody(params) {
  const {
    shape = 'coin',
    profile = 'flat_bevel',
    widthMm = 22.0,
    heightMm = 28.0,
    thicknessMm = 3.2,
    edgeBevelMm = 0.65,
    draftAngleDeg = 4.0,
  } = params;

  const contour = samplePendantContour(shape, widthMm, heightMm, 96);
  const avgR = 0.25 * (widthMm + heightMm);
  const draftTan = Math.tan((clamp(draftAngleDeg, 1.0, 14.0) * Math.PI) / 180);
  const safeBevel = clamp(edgeBevelMm, 0.12, Math.min(thicknessMm * 0.45, avgR * 0.35));

  const layers = [];
  let botCapZ = 0;
  let topCapZ = thicknessMm;

  if (profile === 'flat_dome') {
    // Flat back on Z = 0, smooth cabochon dome rising to Z = thicknessMm
    const steps = 16;
    const baseDraft = Math.min(0.18, (thicknessMm * draftTan) / Math.max(2, avgR));
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const ang = u * Math.PI * 0.5;
      // Gently pull inward even on first step so base edge has clean positive draft (no 0° cliff)
      const domeScale = Math.cos(ang);
      const scale = Math.max(0.03, domeScale * (1 - baseDraft * Math.sin(ang) * 0.45));
      const z = thicknessMm * Math.sin(ang);
      if (k < steps) layers.push({ scale, z });
    }
    botCapZ = 0;
    topCapZ = thicknessMm;
  } else if (profile === 'double_sided') {
    // Symmetrical pillow/beveled medallion across mid-plane Z = thicknessMm / 2
    const halfH = thicknessMm * 0.5;
    const halfDraftFrac = Math.min(0.22, (halfH * draftTan) / Math.max(2, avgR));
    const bevelFrac = Math.min(0.22, safeBevel / Math.max(2, avgR));
    const zFlat = Math.max(0.15, halfH - safeBevel * 0.7);
    const steps = 6;

    // Bottom half: rising from z = 0 up to z = halfH (scale expands monotonically to 1.0 at mid-plane!)
    for (let k = steps; k >= 1; k--) {
      const u = k / steps;
      const bevelU = smoothstep(0.5, 1.0, u);
      const sc = 1.0 - halfDraftFrac * u - bevelFrac * (1 - Math.sqrt(Math.max(0, 1 - bevelU * bevelU)));
      const z = halfH - (zFlat * Math.min(1, u * 1.25) + (halfH - zFlat) * bevelU);
      layers.push({ scale: Math.max(0.15, sc), z: Math.max(0, z) });
    }
    // Mid parting plane (widest scale = 1.0)
    layers.push({ scale: 1.0, z: halfH });
    // Top half: rising from z = halfH up to z = thicknessMm (scale shrinks monotonically!)
    for (let k = 1; k <= steps; k++) {
      const u = k / steps;
      const bevelU = smoothstep(0.5, 1.0, u);
      const sc = 1.0 - halfDraftFrac * u - bevelFrac * (1 - Math.sqrt(Math.max(0, 1 - bevelU * bevelU)));
      const z = halfH + (zFlat * Math.min(1, u * 1.25) + (halfH - zFlat) * bevelU);
      layers.push({ scale: Math.max(0.15, sc), z: Math.min(thicknessMm, z) });
    }
    botCapZ = 0;
    topCapZ = thicknessMm;
  } else if (profile === 'coin_rim') {
    // Flat back on Z = 0, drafted outer border rim, gently recessed center field with positive inner draft!
    const draftFrac = Math.min(0.22, (thicknessMm * draftTan) / Math.max(2, avgR));
    const rimOuter = Math.max(0.75, 1.0 - draftFrac - 0.04);
    const rimWidthFrac = clamp(1.8 / Math.max(4, avgR), 0.1, 0.22);
    const rimInner = Math.max(0.45, rimOuter - rimWidthFrac);
    const recessDepth = Math.min(thicknessMm * 0.36, 1.15);
    const fieldZ = Math.max(1.1, thicknessMm - recessDepth);
    // Inner recess wall slopes INWARD as Z drops from thicknessMm -> fieldZ => dot(n, +Z) > +0.5 (0% undercuts!)
    const innerDraftDrop = Math.max(0.06, (recessDepth * 0.75) / Math.max(3, avgR));
    const fieldOuter = Math.max(0.25, rimInner - innerDraftDrop);

    // Outer drafted wall
    layers.push({ scale: 1.0, z: 0 });
    layers.push({ scale: 1.0 - draftFrac * 0.55, z: thicknessMm * 0.55 });
    layers.push({ scale: 1.0 - draftFrac * 0.9, z: thicknessMm - safeBevel * 0.45 });
    // Rounded rim crest
    layers.push({ scale: rimOuter, z: thicknessMm });
    layers.push({ scale: rimInner, z: thicknessMm });
    // Drafted inner wall sloping down & inward into the coin field
    layers.push({ scale: 0.5 * (rimInner + fieldOuter), z: 0.5 * (thicknessMm + fieldZ) });
    layers.push({ scale: fieldOuter, z: fieldZ });

    botCapZ = 0;
    topCapZ = fieldZ;
  } else {
    // Default: 'flat_bevel' — Flat back on Z = 0, clean drafted sides & rounded bevel top
    const wallH = Math.max(0.3, thicknessMm - safeBevel);
    const draftFrac = Math.min(0.24, (wallH * draftTan) / Math.max(2, avgR));
    const bevelFrac = Math.min(0.24, safeBevel / Math.max(2, avgR));

    layers.push({ scale: 1.0, z: 0 });
    layers.push({ scale: 1.0 - draftFrac * 0.5, z: wallH * 0.5 });
    layers.push({ scale: 1.0 - draftFrac, z: wallH });

    const bevelSteps = 5;
    for (let k = 1; k <= bevelSteps; k++) {
      const u = k / bevelSteps;
      const a = u * Math.PI * 0.5;
      const sc = 1.0 - draftFrac - bevelFrac * (1 - Math.cos(a));
      const z = wallH + safeBevel * Math.sin(a);
      layers.push({ scale: Math.max(0.15, sc), z });
    }
    botCapZ = 0;
    topCapZ = thicknessMm;
  }

  return loftLayeredContour(contour, layers, botCapZ, topCapZ);
}

/**
 * Finds the exact top surface Y of `bodyGeo` right at x = 0 (critical for shapes with a top dip like Heart!).
 */
function findCenterTopY(bodyGeo, zSample) {
  bodyGeo.computeBoundingBox();
  const maxY = bodyGeo.boundingBox.max.y;
  const tmpMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const tmpMesh = new THREE.Mesh(bodyGeo, tmpMat);
  tmpMesh.updateMatrixWorld(true);

  const raycaster = new THREE.Raycaster(
    new THREE.Vector3(0, maxY + 10, zSample),
    new THREE.Vector3(0, -1, 0)
  );
  const hits = raycaster.intersectObject(tmpMesh, false);
  tmpMat.dispose();

  return hits.length > 0 ? hits[0].point.y : maxY;
}

/**
 * Builds a sand-castable top bail tab at 12 o'clock (+Y):
 *  - 'solid_tab'  : drafted solid tab (zero fragile sand hole; drill after cast)
 *  - 'drilled_tab': watertight drafted eyelet ring with generous through-hole (0% undercuts)
 * Automatically snaps to the actual x = 0 top contour (e.g. Heart cleft) and adds a drafted
 * bridge stem when the center dips below the top lobes so the bail is always 100% attached.
 */
function buildBailGeometry(params, bodyGeo) {
  const {
    bailStyle = 'solid_tab',
    bailHoleDiamMm = 3.6,
    bailRotate90 = false,
    thicknessMm = 3.2,
    draftAngleDeg = 4.0,
    profile = 'flat_bevel',
  } = params;

  if (bailStyle === 'none') return null;

  bodyGeo.computeBoundingBox();
  const maxY = bodyGeo.boundingBox.max.y;
  const bailThickness = Math.min(thicknessMm, Math.max(2.0, thicknessMm * 0.85));
  const isDouble = profile === 'double_sided';
  const useSymmetric = isDouble || bailRotate90;
  const zOffset = useSymmetric ? 0.5 * (thicknessMm - bailThickness) : 0;
  const zMid = thicknessMm * 0.5;
  const zProbe = isDouble ? thicknessMm * 0.5 : Math.min(0.35, bailThickness * 0.25);

  const centerTopY = findCenterTopY(bodyGeo, zProbe);
  const dipDepth = Math.max(0, maxY - centerTopY);

  const applyBailRotation = (geo) => {
    if (!bailRotate90) return geo;
    geo.translate(0, 0, -zMid);
    geo.rotateY(Math.PI / 2);
    geo.translate(0, 0, zMid);
    geo.computeVertexNormals();
    return geo;
  };

  if (bailStyle === 'solid_tab') {
    const tabW = Math.max(5.5, bailHoleDiamMm + 3.2);
    const baseTabH = Math.max(6.2, bailHoleDiamMm + 3.8);
    // Span from well inside the x = 0 top surface (cleft) up past the highest lobes
    const embed = 2.2;
    const tabBottomY = centerTopY - embed;
    const tabTopY = Math.max(centerTopY + baseTabH * 0.72, maxY + baseTabH * 0.52);
    const tabH = tabTopY - tabBottomY;

    const tabGeo = buildPendantBody({
      shape: 'oval',
      profile: useSymmetric ? 'double_sided' : 'flat_bevel',
      widthMm: tabW,
      heightMm: tabH,
      thicknessMm: bailThickness,
      edgeBevelMm: Math.min(0.45, bailThickness * 0.2),
      draftAngleDeg: Math.max(3.5, draftAngleDeg),
    });
    tabGeo.translate(0, 0.5 * (tabBottomY + tabTopY), zOffset);
    return applyBailRotation(tabGeo);
  }

  // 'drilled_tab': watertight drafted eyelet torus with 0.00% undercuts!
  const innerR = Math.max(1.3, bailHoleDiamMm * 0.5);
  const wallT = Math.max(1.6, bailHoleDiamMm * 0.48);
  const outerR = innerR + wallT;
  const draftTan = Math.tan((clamp(Math.max(4.0, draftAngleDeg), 2, 14) * Math.PI) / 180);
  const segsTheta = 48;

  // Build CCW 2D cross-section loop in (r, z)
  const loop = [];
  if (useSymmetric) {
    const halfH = bailThickness * 0.5;
    const dOff = Math.min(halfH * draftTan, wallT * 0.3);
    const bev = Math.min(0.35, wallT * 0.22);
    // Outer wall from -halfH -> 0 -> +halfH (widest at z=0!)
    loop.push([outerR - dOff - bev * 0.5, -halfH]);
    loop.push([outerR, 0]);
    loop.push([outerR - dOff - bev * 0.5, halfH]);
    // Inner bore from +halfH -> 0 -> -halfH (narrowest at z=0!)
    loop.push([innerR + dOff + bev * 0.4, halfH]);
    loop.push([innerR, 0]);
    loop.push([innerR + dOff + bev * 0.4, -halfH]);
  } else {
    // Flat back on z = 0 (parting plane), drafted inward on outside & outward on inside as z rises!
    const dOff = Math.min(bailThickness * draftTan, wallT * 0.34);
    const bev = Math.min(0.35, wallT * 0.22);
    loop.push([outerR, 0]);
    loop.push([outerR - dOff, bailThickness - bev]);
    loop.push([outerR - dOff - bev * 0.6, bailThickness]);
    loop.push([innerR + dOff + bev * 0.5, bailThickness]);
    loop.push([innerR + dOff, bailThickness - bev]);
    loop.push([innerR, 0]);
  }

  const N_prof = loop.length;
  const positions = new Float32Array(segsTheta * N_prof * 3);
  const indices = [];

  for (let i = 0; i < segsTheta; i++) {
    const th = (i / segsTheta) * Math.PI * 2;
    const cosT = Math.cos(th);
    const sinT = Math.sin(th);
    for (let j = 0; j < N_prof; j++) {
      const idx = (i * N_prof + j) * 3;
      const [r, z] = loop[j];
      positions[idx] = r * cosT;
      positions[idx + 1] = r * sinT;
      positions[idx + 2] = z + (useSymmetric ? bailThickness * 0.5 : 0);
    }
  }

  for (let i = 0; i < segsTheta; i++) {
    const iNext = (i + 1) % segsTheta;
    for (let j = 0; j < N_prof; j++) {
      const jNext = (j + 1) % N_prof;
      const a = i * N_prof + j;
      const b = iNext * N_prof + j;
      const c = iNext * N_prof + jNext;
      const d = i * N_prof + jNext;
      indices.push(a, b, c);
      indices.push(a, c, d);
    }
  }

  const eyelet = new THREE.BufferGeometry();
  eyelet.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  eyelet.setIndex(indices);

  // Position eyelet high enough to clear lobes on Heart while embedding cleanly on convex tops
  const eyeletCenterY =
    dipDepth > 0.6
      ? Math.max(centerTopY + innerR + wallT * 0.45, maxY + innerR * 0.25)
      : centerTopY + innerR + wallT * 0.25;
  eyelet.translate(0, eyeletCenterY, zOffset);
  eyelet.computeVertexNormals();

  const eyeletBottomY = eyeletCenterY - outerR;
  if (eyeletBottomY > centerTopY - 1.0) {
    // Add a solid drafted bridge stem fusing the eyelet down into the cleft (e.g., Heart)
    const stemBottomY = centerTopY - 2.2;
    const stemTopY = eyeletCenterY - innerR - wallT * 0.2;
    const stemH = Math.max(2.5, stemTopY - stemBottomY);
    const stemW = Math.max(3.6, wallT * 2.15);
    const stemGeo = buildPendantBody({
      shape: 'dogtag',
      profile: useSymmetric ? 'double_sided' : 'flat_bevel',
      widthMm: stemW,
      heightMm: stemH,
      thicknessMm: bailThickness,
      edgeBevelMm: Math.min(0.4, bailThickness * 0.18),
      draftAngleDeg: Math.max(3.5, draftAngleDeg),
    });
    stemGeo.translate(0, 0.5 * (stemBottomY + stemTopY), zOffset);
    const combinedBail = mergeGeometries([eyelet, stemGeo]);
    eyelet.dispose();
    stemGeo.dispose();
    return applyBailRotation(combinedBail);
  }

  return applyBailRotation(eyelet);
}

/**
 * Builds a single sand-castable top bail unit (solid tab OR drafted eyelet) centered at `(attachX, attachY)`.
 * Automatically fuses solidly down into `attachY` with optional drafted bridge stem if `attachY < clearY`.
 */
function buildSingleBailAtPoint({
  attachX,
  attachY,
  clearY,
  bailStyle,
  bailHoleDiamMm,
  bailRotate90 = false,
  thicknessMm,
  draftAngleDeg,
  isDouble,
  scaleMult = 1.0,
}) {
  const bailThickness = Math.min(thicknessMm, Math.max(1.8, thicknessMm * 0.85));
  const useSymmetric = isDouble || bailRotate90;
  const zOffset = useSymmetric ? 0.5 * (thicknessMm - bailThickness) : 0;
  const zMid = thicknessMm * 0.5;
  const holeDiam = bailHoleDiamMm * scaleMult;
  const dipDepth = Math.max(0, clearY - attachY);

  const applyBailRotation = (geo) => {
    if (!bailRotate90) return geo;
    geo.translate(-attachX, 0, -zMid);
    geo.rotateY(Math.PI / 2);
    geo.translate(attachX, 0, zMid);
    geo.computeVertexNormals();
    return geo;
  };

  if (bailStyle === 'solid_tab') {
    const tabW = Math.max(4.6, holeDiam + 2.8);
    const baseTabH = Math.max(5.4, holeDiam + 3.4);
    const embed = 1.8;
    const tabBottomY = attachY - embed;
    const tabTopY = Math.max(attachY + baseTabH * 0.82, clearY + baseTabH * 0.55);
    const tabH = tabTopY - tabBottomY;

    const tabGeo = buildPendantBody({
      shape: 'oval',
      profile: useSymmetric ? 'double_sided' : 'flat_bevel',
      widthMm: tabW,
      heightMm: tabH,
      thicknessMm: bailThickness,
      edgeBevelMm: Math.min(0.42, bailThickness * 0.2),
      draftAngleDeg: Math.max(3.5, draftAngleDeg),
    });
    tabGeo.translate(attachX, 0.5 * (tabBottomY + tabTopY), zOffset);
    return applyBailRotation(tabGeo);
  }

  // 'drilled_tab': watertight drafted eyelet torus with 0.00% undercuts
  const innerR = Math.max(1.1, holeDiam * 0.5);
  const wallT = Math.max(1.4, holeDiam * 0.46);
  const outerR = innerR + wallT;
  const draftTan = Math.tan((clamp(Math.max(4.0, draftAngleDeg), 2, 14) * Math.PI) / 180);
  const segsTheta = 44;

  const loop = [];
  if (useSymmetric) {
    const halfH = bailThickness * 0.5;
    const dOff = Math.min(halfH * draftTan, wallT * 0.3);
    const bev = Math.min(0.32, wallT * 0.22);
    loop.push([outerR - dOff - bev * 0.5, -halfH]);
    loop.push([outerR, 0]);
    loop.push([outerR - dOff - bev * 0.5, halfH]);
    loop.push([innerR + dOff + bev * 0.4, halfH]);
    loop.push([innerR, 0]);
    loop.push([innerR + dOff + bev * 0.4, -halfH]);
  } else {
    const dOff = Math.min(bailThickness * draftTan, wallT * 0.34);
    const bev = Math.min(0.32, wallT * 0.22);
    loop.push([outerR, 0]);
    loop.push([outerR - dOff, bailThickness - bev]);
    loop.push([outerR - dOff - bev * 0.6, bailThickness]);
    loop.push([innerR + dOff + bev * 0.5, bailThickness]);
    loop.push([innerR + dOff, bailThickness - bev]);
    loop.push([innerR, 0]);
  }

  const N_prof = loop.length;
  const positions = new Float32Array(segsTheta * N_prof * 3);
  const indices = [];

  for (let i = 0; i < segsTheta; i++) {
    const th = (i / segsTheta) * Math.PI * 2;
    const cosT = Math.cos(th);
    const sinT = Math.sin(th);
    for (let j = 0; j < N_prof; j++) {
      const idx = (i * N_prof + j) * 3;
      const [r, z] = loop[j];
      positions[idx] = r * cosT;
      positions[idx + 1] = r * sinT;
      positions[idx + 2] = z + (useSymmetric ? bailThickness * 0.5 : 0);
    }
  }

  for (let i = 0; i < segsTheta; i++) {
    const iNext = (i + 1) % segsTheta;
    for (let j = 0; j < N_prof; j++) {
      const jNext = (j + 1) % N_prof;
      const a = i * N_prof + j;
      const b = iNext * N_prof + j;
      const c = iNext * N_prof + jNext;
      const d = i * N_prof + jNext;
      indices.push(a, b, c);
      indices.push(a, c, d);
    }
  }

  const eyelet = new THREE.BufferGeometry();
  eyelet.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  eyelet.setIndex(indices);

  const eyeletCenterY =
    dipDepth > 0.6
      ? Math.max(attachY + innerR + wallT * 0.42, clearY + innerR * 0.2)
      : attachY + innerR + wallT * 0.22;
  eyelet.translate(attachX, eyeletCenterY, zOffset);
  eyelet.computeVertexNormals();

  const eyeletBottomY = eyeletCenterY - outerR;
  if (eyeletBottomY > attachY - 0.8) {
    const stemBottomY = attachY - 1.9;
    const stemTopY = eyeletCenterY - innerR - wallT * 0.2;
    const stemH = Math.max(2.2, stemTopY - stemBottomY);
    const stemW = Math.max(3.2, wallT * 2.0);
    const stemGeo = buildPendantBody({
      shape: 'dogtag',
      profile: useSymmetric ? 'double_sided' : 'flat_bevel',
      widthMm: stemW,
      heightMm: stemH,
      thicknessMm: bailThickness,
      edgeBevelMm: Math.min(0.38, bailThickness * 0.18),
      draftAngleDeg: Math.max(3.5, draftAngleDeg),
    });
    stemGeo.translate(attachX, 0.5 * (stemBottomY + stemTopY), zOffset);
    const combinedBail = mergeGeometries([eyelet, stemGeo]);
    eyelet.dispose();
    stemGeo.dispose();
    return applyBailRotation(combinedBail);
  }

  return applyBailRotation(eyelet);
}

/**
 * Analyzes a Letter Pendant's exact 2D Center of Mass (X_com) and top roofline islands
 * to automatically place balanced top bail(s) without distorting or altering the letter!
 *
 * - Closed-top letters (A, B, C, D, E, F, G, I, O, P, Q, R, S, T, Z): single bail snapped directly to X_com.
 * - Split-top / open-top letters (H, K, M, N, U, V, X, Y): Twin balanced top bails on left & right peaks
 *   so a chain threads through both top tips and the letter hangs 100% level without extra bars!
 * - Single-stem asymmetric letters (L, J): single bail placed on the top stem shoulder closest to X_com.
 */
function buildBalancedLetterBails(params, bodyGeo) {
  const {
    bailStyle = 'solid_tab',
    bailHoleDiamMm = 3.6,
    bailRotate90 = false,
    letterBailLayout = 'auto', // 'auto' | 'single' | 'twin'
    letterBailOffsetPct = 0, // manual X nudge (-100..+100%)
    thicknessMm = 3.2,
    draftAngleDeg = 4.0,
  } = params;

  if (bailStyle === 'none') {
    return { geo: null, balanceInfo: { strategy: 'none', note: 'No bail (plain letter blank).' } };
  }

  bodyGeo.computeBoundingBox();
  const box = bodyGeo.boundingBox;
  const minX = box.min.x;
  const maxX = box.max.x;
  const maxY = box.max.y;
  const spanX = Math.max(2, maxX - minX);
  const spanY = Math.max(4, maxY - box.min.y);
  const zProbe = Math.min(0.4, thicknessMm * 0.28);

  const com = computeMeshCenterOfMassXY(bodyGeo);

  // Sample top roofline across 72 vertical downward rays at z = zProbe
  const tmpMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const tmpMesh = new THREE.Mesh(bodyGeo, tmpMat);
  tmpMesh.updateMatrixWorld(true);
  const rc = new THREE.Raycaster();

  const samples = 72;
  const xs = [];
  const ys = [];
  for (let i = 0; i < samples; i++) {
    const x = minX + ((i + 0.5) / samples) * spanX;
    rc.set(new THREE.Vector3(x, maxY + 10, zProbe), new THREE.Vector3(0, -1, 0));
    const hits = rc.intersectObject(tmpMesh, false);
    xs.push(x);
    ys.push(hits.length > 0 ? hits[0].point.y : -Infinity);
  }
  tmpMat.dispose();

  // Identify contiguous "crown islands" reaching within the top 18% of letter height
  const crownThreshold = maxY - spanY * 0.18;
  const islands = [];
  let cur = null;
  for (let i = 0; i < samples; i++) {
    if (ys[i] >= crownThreshold) {
      if (!cur) {
        cur = { startIdx: i, endIdx: i, minX: xs[i], maxX: xs[i], peakY: ys[i], peakX: xs[i] };
      } else {
        cur.endIdx = i;
        cur.maxX = xs[i];
        if (ys[i] > cur.peakY) {
          cur.peakY = ys[i];
          cur.peakX = xs[i];
        }
      }
    } else if (cur) {
      islands.push(cur);
      cur = null;
    }
  }
  if (cur) islands.push(cur);

  // Merge tiny micro-gaps (< 1.0 mm) caused by aliasing or hairline notches on a single top bar
  const mergedIslands = [];
  for (const isl of islands) {
    const prev = mergedIslands[mergedIslands.length - 1];
    if (prev && isl.minX - prev.maxX < 1.0) {
      prev.endIdx = isl.endIdx;
      prev.maxX = isl.maxX;
      if (isl.peakY > prev.peakY) {
        prev.peakY = isl.peakY;
        prev.peakX = isl.peakX;
      }
    } else {
      mergedIslands.push({ ...isl });
    }
  }

  // Helper: sample top Y strictly on a crown island (or globally if no islands exist)
  const sampleTopInIsland = (isl, targetX) => {
    let bestIdx = isl.startIdx;
    let bestDist = Infinity;
    for (let i = isl.startIdx; i <= isl.endIdx; i++) {
      if (ys[i] < crownThreshold) continue;
      const d = Math.abs(xs[i] - targetX);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return { x: xs[bestIdx], y: ys[bestIdx] };
  };

  const sampleTopAtX = (targetX) => {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < samples; i++) {
      if (ys[i] < crownThreshold) continue;
      const d = Math.abs(xs[i] - targetX);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    if (!Number.isFinite(ys[bestIdx])) {
      for (let i = 0; i < samples; i++) {
        if (Number.isFinite(ys[i]) && Math.abs(xs[i] - targetX) < bestDist) {
          bestDist = Math.abs(xs[i] - targetX);
          bestIdx = i;
        }
      }
    }
    return { x: xs[bestIdx], y: ys[bestIdx] };
  };

  // Decide single vs twin top bails:
  // - Welded 2-3 letter pendants default to Balanced Twin Outer Bails (nameplate necklace style) so they hang 100% level!
  // - Single open-top letters with 2+ distinct top peaks (H, K, M, N, U, V, W, X, Y) also use Twin Top Bails in 'auto' mode.
  const charCount = bodyGeo.userData?.charCount || 1;
  const isMultiChar = charCount >= 2;
  const canPlaceTwin = mergedIslands.length >= 2 || (isMultiChar && mergedIslands.length === 1 && spanX >= 10);
  const useTwin =
    letterBailLayout === 'twin'
      ? canPlaceTwin
      : letterBailLayout === 'auto'
        ? isMultiChar
          ? canPlaceTwin
          : mergedIslands.length >= 2
        : false;

  const manualShiftMm = (clamp(letterBailOffsetPct, -100, 100) / 100) * (spanX * 0.42);

  if (useTwin && canPlaceTwin) {
    let leftPt;
    let rightPt;
    if (mergedIslands.length >= 2) {
      // Place balanced twin bails on the leftmost and rightmost top peaks!
      const leftIsl = mergedIslands[0];
      const rightIsl = mergedIslands[mergedIslands.length - 1];
      const leftW = leftIsl.maxX - leftIsl.minX;
      const rightW = rightIsl.maxX - rightIsl.minX;
      const leftX = leftW > spanX * 0.52 ? leftIsl.minX + Math.min(5.5, leftW * 0.25) : 0.5 * (leftIsl.minX + leftIsl.maxX);
      const rightX = rightW > spanX * 0.52 ? rightIsl.maxX - Math.min(5.5, rightW * 0.25) : 0.5 * (rightIsl.minX + rightIsl.maxX);
      leftPt = sampleTopInIsland(leftIsl, leftX);
      rightPt = sampleTopInIsland(rightIsl, rightX);
    } else {
      // Continuous wide welded top roof (e.g. TT, BB): place twin bails symmetrically on outer quarters
      const isl = mergedIslands[0];
      const islW = isl.maxX - isl.minX;
      leftPt = sampleTopInIsland(isl, isl.minX + islW * 0.22);
      rightPt = sampleTopInIsland(isl, isl.maxX - islW * 0.22);
    }

    const bailL = buildSingleBailAtPoint({
      attachX: leftPt.x,
      attachY: leftPt.y,
      clearY: leftPt.y,
      bailStyle,
      bailHoleDiamMm,
      bailRotate90,
      thicknessMm,
      draftAngleDeg,
      isDouble: false,
      scaleMult: 0.82, // sleek twin eyelets proportioned cleanly to letter peaks
    });
    const bailR = buildSingleBailAtPoint({
      attachX: rightPt.x,
      attachY: rightPt.y,
      clearY: rightPt.y,
      bailStyle,
      bailHoleDiamMm,
      bailRotate90,
      thicknessMm,
      draftAngleDeg,
      isDouble: false,
      scaleMult: 0.82,
    });

    const merged = mergeGeometries([bailL, bailR]);
    bailL.dispose();
    bailR.dispose();
    return {
      geo: merged,
      balanceInfo: {
        strategy: 'twin',
        comX: com.x,
        note: isMultiChar
          ? `Welded ${charCount}-letter pendant — Balanced Twin Outer Bails keep the word 100% level on a chain.`
          : `Balanced Twin Top Bails on both outer peaks (keeps open-top letter 100% level without extra bars).`,
      },
    };
  }

  // Single top bail: target X_com (+ optional manual nudge), snapped cleanly onto nearest top crown solid point
  const desiredX = com.x + manualShiftMm;
  let attachPt = null;

  if (mergedIslands.length > 0) {
    // Pick the crown island point closest to desiredX (inset from island edges for a strong join)
    let bestPt = null;
    let bestDist = Infinity;
    for (const isl of mergedIslands) {
      const margin = Math.min(1.4, (isl.maxX - isl.minX) * 0.28);
      const cx = clamp(desiredX, isl.minX + margin, isl.maxX - margin);
      const dist = Math.abs(cx - desiredX);
      if (dist < bestDist) {
        bestDist = dist;
        bestPt = sampleTopInIsland(isl, cx);
      }
    }
    attachPt = bestPt;
  }

  if (!attachPt) {
    attachPt = sampleTopAtX(desiredX);
  }

  const singleGeo = buildSingleBailAtPoint({
    attachX: attachPt.x,
    attachY: attachPt.y,
    clearY: attachPt.y,
    bailStyle,
    bailHoleDiamMm,
    bailRotate90,
    thicknessMm,
    draftAngleDeg,
    isDouble: false,
    scaleMult: 0.92,
  });

  const offsetFromCom = Math.abs(attachPt.x - com.x);
  const note =
    offsetFromCom < 1.2
      ? `Balanced Single Top Bail aligned directly over Center of Mass (X = ${attachPt.x.toFixed(1)} mm).`
      : `Single Top Bail anchored to nearest solid top shoulder to Center of Mass (Δ ${offsetFromCom.toFixed(1)} mm — preserves exact letter shape).`;

  return {
    geo: singleGeo,
    balanceInfo: {
      strategy: 'single',
      comX: com.x,
      attachX: attachPt.x,
      note,
    },
  };
}

/**
 * Main entry point: generates a 100% watertight, sand-castable pendant pattern BufferGeometry (Z-up mm).
 */
export function generatePendantPatternGeometry(params) {
  const {
    shape = 'coin',
    letterChar = 'A',
    letterFont = 'bookman',
    shrinkagePct = 0,
    includeSprue = false,
    includeVents = false,
    sprueStyle = 'cylinder',
    sprueDiameterMm = 2.0,
    sprueLengthMm = 14.0,
    printOrientation = 'flat', // 'flat' | 'upright'
  } = params;

  const shrinkMult = shrinkageScaleFactor(shrinkagePct);
  const invVolScale = 1 / (shrinkMult * shrinkMult * shrinkMult);
  const scaledParams = {
    ...params,
    widthMm: params.widthMm * shrinkMult,
    heightMm: params.heightMm * shrinkMult,
    thicknessMm: params.thicknessMm * shrinkMult,
    edgeBevelMm: (params.edgeBevelMm ?? 0.65) * shrinkMult,
    bailHoleDiamMm: (params.bailHoleDiamMm ?? 3.6) * shrinkMult,
  };

  let body;
  let bail = null;
  let balanceInfo = null;

  if (shape === 'letter') {
    const cleanLetter = sanitizeJewelryText(letterChar, letterFont, 3, { pendantSafe: true }).trim() || 'A';
    const weldOverlapMm = (params.letterWeldMm ?? 1.2) * shrinkMult;
    body = buildDraftedTextGeometry({
      text: cleanLetter,
      fontId: letterFont,
      targetHeightMm: scaledParams.heightMm,
      maxWidthMm: null, // Scale uniformly by Letter Scale (Height) without distorting or clamping width
      thicknessMm: scaledParams.thicknessMm,
      bevelMm: scaledParams.edgeBevelMm,
      draftDeg: scaledParams.draftAngleDeg,
      curveSegments: 10,
      weldMultiChar: true,
      weldOverlapMm,
      pendantSafe: true,
    });
    if (!body) {
      body = buildPendantBody({ ...scaledParams, shape: 'coin' });
    }
    const res = buildBalancedLetterBails(scaledParams, body);
    bail = res.geo;
    balanceInfo = res.balanceInfo;
  } else {
    body = buildPendantBody(scaledParams);
    bail = buildBailGeometry(scaledParams, body);
  }

  const parts = [body];
  if (bail) parts.push(bail);

  let combined = parts.length === 1 ? body : mergeGeometries(parts);
  if (parts.length > 1) parts.forEach((p) => p.dispose());

  const printedPieceVolCm3 = computeGeometryVolumeCm3(combined);
  let printedSprueVolCm3 = 0;

  if (includeSprue) {
    // Attach pouring sprue cleanly to bottom (-Y) of pendant (opposite top bail!)
    const sprueGeo = buildAttachedSprueGeometry(combined, 1.0, {
      attachSide: '-y',
      sprueStyle,
      sprueDiameterMm,
      sprueLengthMm,
      embedMm: 1.2,
      includeVents,
    });
    printedSprueVolCm3 = computeGeometryVolumeCm3(sprueGeo);
    const withSprue = mergeGeometries([combined, sprueGeo]);
    combined.dispose();
    sprueGeo.dispose();
    combined = withSprue;
  }

  if (includeSprue && printOrientation === 'upright') {
    combined.applyQuaternion(getSprueBaseQuaternion('-y'));
  }

  combined.computeBoundingBox();
  const cx = 0.5 * (combined.boundingBox.min.x + combined.boundingBox.max.x);
  const cy = 0.5 * (combined.boundingBox.min.y + combined.boundingBox.max.y);
  const minZ = combined.boundingBox.min.z;
  combined.translate(-cx, -cy, -minZ);
  combined.computeBoundingBox();
  combined.computeBoundingSphere();
  if (balanceInfo) {
    combined.userData.balanceInfo = balanceInfo;
  }
  combined.userData.pieceVolumeCm3 = printedPieceVolCm3 * invVolScale;
  combined.userData.sprueVolumeCm3 = printedSprueVolCm3 * invVolScale;

  return combined;
}
