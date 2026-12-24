import * as THREE from 'three';
import { buildDraftedTextGeometry, sanitizeJewelryText } from './fonts.js';

/**
 * Parametric, strictly watertight manifold BufferGeometry generator for sand-casting ring patterns.
 *
 * Coordinate convention (matches PrusaSlicer / OrcaSlicer / Cura STL):
 *   - Units: millimeters (mm)
 *   - Z is UP (build plate is Z = 0)
 *   - Ring bore axis is Z (ring lies flat on build plate; parting plane at Z = midHeight or Z = 0 for split)
 *
 * Winding guarantee:
 *   - 2D cross-section loop (r_j, z_j) winds counter-clockwise in the (r, z) plane:
 *       Outer wall going UP (+z) -> Top going IN (-r) -> Inner bore going DOWN (-z) -> Bottom going OUT (+r)
 *   - Swept around theta in [0, 2*pi), giving strictly outward normals and positive signed volume.
 */

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Exact linear scale factor to compensate for casting shrinkage `shrinkagePct` (%):
 *   printed * (1 - s) = target  =>  printed = target / (1 - s).
 */
export function shrinkageScaleFactor(shrinkagePct = 0) {
  const s = clamp((Number(shrinkagePct) || 0) / 100, 0, 0.25);
  return 1 / (1 - s);
}

/**
 * Computes the ring's actual band width at the bottom (6 o'clock) shank where the sprue attaches,
 * accounting for Bottom Shank Taper (matches buildSingleRingGeometry).
 */
export function computeBottomShankWidthMm(bandWidthMm = 5.5, bottomTaperPct = 0) {
  const taperFrac = clamp((Number(bottomTaperPct) || 0) / 100, 0, 0.6);
  return Math.max(1.8, (Number(bandWidthMm) || 5.5) * (1 - taperFrac));
}

/**
 * Recommended jeweler pouring-sprue neck diameter: caps strictly at <= 79% of bottom shank width
 * (never reaching 80%) and tops out at 3.5 mm (Delft clay / Petrobond ingate sweet spot to prevent
 * hot spots, wasted metal, and heavy saw cleanup), snapped to 0.25 mm steps within [1.5, 3.5] mm.
 */
export function computeAutoRingSprueDiameterMm(bandWidthMm = 5.5, bottomTaperPct = 0) {
  const bottomW = computeBottomShankWidthMm(bandWidthMm, bottomTaperPct);
  let d = Math.floor(bottomW * 0.7949 * 4) / 4;
  while (d > 1.5 && Math.round((d / bottomW) * 100) >= 80) {
    d -= 0.25;
  }
  return clamp(d, 1.5, 3.5);
}

/**
 * Computes exact solid mesh volume in cm³ via signed tetrahedron summation.
 */
export function computeGeometryVolumeCm3(geo) {
  if (!geo) return 0;
  const pos = geo.getAttribute('position');
  if (!pos) return 0;
  const idx = geo.getIndex();
  const tris = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);
  let vol6 = 0;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const cb = new THREE.Vector3();
  for (let t = 0; t < tris; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
    a.fromBufferAttribute(pos, i0);
    b.fromBufferAttribute(pos, i1);
    c.fromBufferAttribute(pos, i2);
    cb.crossVectors(b, c);
    vol6 += a.dot(cb);
  }
  return Math.abs(vol6 / 6) / 1000;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Smooth minimum for clean bezel transitions
function smin(a, b, k) {
  if (k <= 1e-6) return Math.min(a, b);
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0.0, 1.0);
  return b * (1 - h) + a * h - k * h * (1 - h);
}

/**
 * Evaluates a single cross-section 2D loop (array of [r, z]) at angle theta.
 * For `halfOnly === true`, returns the upper half z in [0, halfW] with a flat closing edge on z = 0.
 */
/**
 * Returns an evaluator `(s) => { rIn, rOut, zAbs }` for normalized half-width s in [0, 1]
 * matching the exact cross-sectional geometry of any ring profile.
 */
function createProfileRadiiEvaluator({
  profile,
  innerRadius,
  wallThickness,
  bandWidth,
  edgeRounding,
  comfortFitMm = 0.35,
  draftAngleDeg = 2.5,
}) {
  const halfW = bandWidth / 2;
  const maxDraftOffset = Math.max(0, (wallThickness - 0.55) * 0.45);
  const draftTan = Math.tan((draftAngleDeg * Math.PI) / 180);
  const draftOffset = Math.min(halfW * draftTan, maxDraftOffset);
  const bevel = clamp(edgeRounding, 0.05, Math.min(halfW * 0.48, wallThickness * 0.48));
  const safeComfort = clamp(comfortFitMm, 0, Math.min(wallThickness * 0.42, 1.15));

  return function evalRadii(s) {
    const absS = clamp(Math.abs(s), 0, 1);
    const zAbs = absS * halfW;

    // Linear draft shift relative to parting plane (z = 0)
    const dDraft = absS * draftOffset;

    // Universal inner Comfort Fit bevel/arch controlled by comfortFitMm slider
    const innerEdgeEase = 0.05 * smoothstep(0.86, 1.0, absS);
    const innerArch = safeComfort * Math.pow(absS, 1.9);
    let rIn = innerRadius + innerArch + innerEdgeEase + dDraft * 0.48;
    let rOut = innerRadius + wallThickness - dDraft;

    if (profile === 'comfort') {
      // Smooth elliptical dome outside
      const outerCurve = Math.sqrt(Math.max(0, 1 - absS * absS * 0.94));
      const outerBase = innerRadius + wallThickness * 0.38;
      const outerCap = wallThickness * 0.62;
      rOut = outerBase + outerCap * outerCurve - dDraft * 0.45;
    } else if (profile === 'halfround') {
      // Classic D-shape dome outside
      const dome = Math.sqrt(Math.max(0, 1 - absS * absS * 0.96));
      rOut = innerRadius + wallThickness * 0.26 + wallThickness * 0.74 * dome - dDraft * 0.35;
    } else if (profile === 'tapered') {
      // Refined low-court sleek outer profile
      const dome = Math.sqrt(Math.max(0, 1 - absS * absS * 0.88));
      rOut = innerRadius + wallThickness * 0.44 + wallThickness * 0.56 * dome - dDraft * 0.4;
    } else if (profile === 'beveled') {
      // Crisp 45-deg chamfered outer shoulders
      const chamferStart = 1 - clamp(Math.max(bevel * 1.8, wallThickness * 0.42) / halfW, 0.12, 0.45);
      const chamferDepth = Math.min(wallThickness * 0.36, (1 - chamferStart) * halfW * 0.9);
      if (absS > chamferStart) {
        const u = (absS - chamferStart) / Math.max(1e-5, 1 - chamferStart);
        rOut = innerRadius + wallThickness - chamferDepth * u - dDraft * 0.7;
      } else {
        rOut = innerRadius + wallThickness - dDraft * 0.7;
      }
    } else if (profile === 'knife') {
      // Smooth rounded peak at s = 0 so it casts reliably without a fragile razor edge
      const peakRound = Math.sqrt(absS * absS + 0.015) - Math.sqrt(0.015);
      const peakNorm = peakRound / (Math.sqrt(1.015) - Math.sqrt(0.015));
      const baseWall = wallThickness * 0.34;
      const peakWall = wallThickness * 0.66;
      rOut = innerRadius + baseWall + peakWall * (1 - peakNorm) - dDraft * 0.25;
    } else if (profile === 'cathedral') {
      // Sculpted high-shoulder cathedral arch cross-section (softly peaked crown)
      const dome = Math.sqrt(Math.max(0, 1 - absS * absS * 0.92));
      const ridge = 1 - Math.pow(absS, 1.45);
      const blend = 0.55 * dome + 0.45 * ridge;
      rOut = innerRadius + wallThickness * 0.32 + wallThickness * 0.68 * blend - dDraft * 0.35;
    } else {
      // 'flat' (also base for 'flattop' signet)
      const filletFrac = clamp(bevel / halfW, 0.02, 0.42);
      const edgeU = smoothstep(1 - filletFrac, 1, absS);
      const cornerDrop = bevel * 0.65 * (1 - Math.sqrt(Math.max(0, 1 - edgeU * edgeU)));
      rOut = innerRadius + wallThickness - cornerDrop - dDraft;
    }

    // Ensure minimum positive wall thickness everywhere so cross-section never self-intersects
    if (rOut < rIn + 0.35) {
      const mid = 0.5 * (rIn + rOut);
      rIn = mid - 0.175;
      rOut = mid + 0.175;
    }

    return { rIn, rOut, zAbs };
  };
}

function buildProfileLoop({
  profile,
  innerRadius,
  wallThickness,
  bandWidth,
  edgeRounding,
  comfortFitMm = 0.35,
  draftAngleDeg,
  halfOnly,
  profileSamples,
}) {
  const halfW = bandWidth / 2;
  const bevel = clamp(edgeRounding, 0.05, Math.min(halfW * 0.48, wallThickness * 0.48));
  const evalRadii = createProfileRadiiEvaluator({
    profile,
    innerRadius,
    wallThickness,
    bandWidth,
    edgeRounding,
    comfortFitMm,
    draftAngleDeg,
  });

  const pts = [];
  const halfSamples = Math.max(8, Math.floor(profileSamples / 2));

  if (halfOnly) {
    // Upper half z in [0, halfW], CCW loop:
    // 1. Outer wall going UP from s = 0 to s = 1
    for (let k = 0; k <= halfSamples; k++) {
      const s = k / halfSamples;
      const { rOut, zAbs } = evalRadii(s);
      pts.push([rOut, zAbs]);
    }
    // 2. Top cap going IN from rOut(1) to rIn(1) with a gentle micro-crown
    const topEnd = evalRadii(1);
    const capSteps = 4;
    for (let k = 1; k < capSteps; k++) {
      const t = k / capSteps;
      const r = topEnd.rOut * (1 - t) + topEnd.rIn * t;
      const crown = Math.sin(t * Math.PI) * Math.min(bevel * 0.35, 0.25);
      pts.push([r, halfW + crown]);
    }
    // 3. Inner bore going DOWN from s = 1 to s = 0
    for (let k = halfSamples; k >= 0; k--) {
      const s = k / halfSamples;
      const { rIn, zAbs } = evalRadii(s);
      pts.push([rIn, zAbs]);
    }
    // 4. Flat parting-plane bottom edge at z = 0 going OUT from rIn(0) to rOut(0)
    const botStart = evalRadii(0);
    const flatSteps = 3;
    for (let k = 1; k < flatSteps; k++) {
      const t = k / flatSteps;
      const r = botStart.rIn * (1 - t) + botStart.rOut * t;
      pts.push([r, 0]);
    }
  } else {
    // Full ring z in [-halfW, +halfW], CCW loop:
    // 1. Outer wall going UP from s = -1 to s = +1
    for (let k = -halfSamples; k <= halfSamples; k++) {
      const s = k / halfSamples;
      const { rOut, zAbs } = evalRadii(s);
      pts.push([rOut, Math.sign(s) * zAbs]);
    }
    // 2. Top edge going IN from rOut(1) to rIn(1)
    const topEnd = evalRadii(1);
    const capSteps = 4;
    for (let k = 1; k < capSteps; k++) {
      const t = k / capSteps;
      const r = topEnd.rOut * (1 - t) + topEnd.rIn * t;
      const crown = Math.sin(t * Math.PI) * Math.min(bevel * 0.35, 0.25);
      pts.push([r, halfW + crown]);
    }
    // 3. Inner bore going DOWN from s = +1 to s = -1
    for (let k = halfSamples; k >= -halfSamples; k--) {
      const s = k / halfSamples;
      const { rIn, zAbs } = evalRadii(s);
      pts.push([rIn, Math.sign(s) * zAbs]);
    }
    // 4. Bottom edge going OUT from rIn(-1) to rOut(-1)
    for (let k = 1; k < capSteps; k++) {
      const t = k / capSteps;
      const r = topEnd.rIn * (1 - t) + topEnd.rOut * t;
      const crown = Math.sin(t * Math.PI) * Math.min(bevel * 0.35, 0.25);
      pts.push([r, -(halfW + crown)]);
    }
  }

  return pts;
}

/**
 * Evaluates normalized 2D distance d(x, z) for each signet face shape
 * (d <= 1.0 lies inside the flat signet table; d > 1.0 transitions down the shoulder).
 */
function evalSignetFaceNorm(shape, x, z, faceHalfW) {
  const ax = Math.abs(x);
  const az = Math.abs(z);

  if (shape === 'round') {
    const r = Math.max(1e-4, faceHalfW * 0.94);
    return Math.hypot(ax / r, az / r);
  }
  if (shape === 'cushion') {
    const rx = Math.max(1e-4, faceHalfW * 0.96);
    const rz = Math.max(1e-4, faceHalfW * 0.94);
    return Math.pow(Math.pow(ax / rx, 3.6) + Math.pow(az / rz, 3.6), 1 / 3.6);
  }
  if (shape === 'square') {
    const rx = Math.max(1e-4, faceHalfW * 0.94);
    const rz = Math.max(1e-4, faceHalfW * 0.94);
    return Math.pow(Math.pow(ax / rx, 10) + Math.pow(az / rz, 10), 0.1);
  }
  if (shape === 'rectangle') {
    // Sleek elongated rectangular bar table along the finger arc (X)
    const rx = Math.max(1e-4, faceHalfW * 1.28);
    const rz = Math.max(1e-4, faceHalfW * 0.78);
    return Math.pow(Math.pow(ax / rx, 10) + Math.pow(az / rz, 10), 0.1);
  }
  if (shape === 'octagon') {
    // True 8-sided chamfered octagon via smooth L-inf norm of (|x|, |z|, (|x|+|z|)/sqrt(2))
    const rx = Math.max(1e-4, faceHalfW * 1.02);
    const rz = Math.max(1e-4, faceHalfW * 0.95);
    const nx = ax / rx;
    const nz = az / rz;
    const nd = (nx + nz) / Math.SQRT2;
    const p = 14;
    return Math.pow(Math.pow(nx, p) + Math.pow(nz, p) + Math.pow(nd, p), 1 / p);
  }
  // Default: 'oval'
  const rx = Math.max(1e-4, faceHalfW * 1.15);
  const rz = Math.max(1e-4, faceHalfW * 0.94);
  return Math.hypot(ax / rx, az / rz);
}

/**
 * Generates a single swept ring BufferGeometry (either full ring or single split half).
 */
function buildSingleRingGeometry(params, halfOnly, thetaRange = null) {
  const {
    profile = 'comfort',
    innerDiameterMm = 18.14,
    bandWidthMm = 5.0,
    wallThicknessMm = 2.2,
    edgeRoundingMm = 0.5,
    comfortFitMm = 0.35,
    bottomTaperPct = 0,
    draftAngleDeg = 2.5,
    signetFaceWidthMm = 12.0,
    signetTopThicknessMm = 4.2,
    signetShape = 'oval', // 'oval' | 'cushion' | 'octagon' | 'square' | 'rectangle' | 'flattop' | 'round'
    radialSegments = 128,
    profileSamples = 24,
  } = params;

  const innerRadius = innerDiameterMm / 2;
  const isSignet = profile === 'signet';
  const isCathedral = profile === 'cathedral';
  const isTapered = profile === 'tapered';
  const isArc = Array.isArray(thetaRange);

  const baseProfile = isSignet
    ? signetShape === 'flattop'
      ? 'flat'
      : 'comfort'
    : profile;

  const slices = [];
  const fullSteps = isSignet ? Math.max(radialSegments, 192) : isCathedral ? Math.max(radialSegments, 160) : radialSegments;
  const thetaStart = isArc ? thetaRange[0] : 0;
  const thetaEnd = isArc ? thetaRange[1] : Math.PI * 2;
  const arcSteps = isArc ? Math.max(32, Math.round(fullSteps * Math.abs(thetaEnd - thetaStart) / (Math.PI * 2))) : fullSteps;
  const sliceCount = isArc ? arcSteps + 1 : fullSteps;
  const localProfileSamples = isSignet ? Math.max(profileSamples, 32) : profileSamples;

  const taperFrac = clamp(bottomTaperPct / 100, 0, 0.6);
  const minShankWidth = Math.max(1.8, bandWidthMm * (1 - taperFrac));

  // For signet ring, precompute top table plane height Y_table
  const signetExtraHeight = Math.max(0.8, signetTopThicknessMm - wallThicknessMm);
  const signetPeakR = innerRadius + wallThicknessMm + signetExtraHeight;
  const tableCutDepth =
    signetShape === 'flattop'
      ? Math.min(signetExtraHeight * 0.42 + 0.75, signetTopThicknessMm * 0.38)
      : Math.min(signetExtraHeight * 0.32 + 0.55, signetTopThicknessMm * 0.34);
  const yTable = signetPeakR - tableCutDepth;

  // Cathedral crown parameters
  const cathedralRise = Math.max(2.2, wallThicknessMm * 1.15);
  const cathedralTopY = innerRadius + wallThicknessMm + cathedralRise - 0.55;

  for (let i = 0; i < sliceCount; i++) {
    const theta = isArc
      ? thetaStart + (i / arcSteps) * (thetaEnd - thetaStart)
      : (i / fullSteps) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const s = 0.5 * (1 + sinT); // 0 at bottom (6 o'clock), 1 at top (12 o'clock)

    // Universal Bottom Shank Taper applied smoothly from bottom (s=0) to top (s=1)
    let localWidth = minShankWidth + (bandWidthMm - minShankWidth) * Math.pow(s, 1.15);
    let localWall = wallThicknessMm;

    if (isTapered) {
      // Subtle top crown thickening for classic tapered jewelry band feel
      localWall = wallThicknessMm * (0.94 + 0.22 * Math.pow(s, 1.4));
    } else if (isCathedral) {
      // Sweeping rising cathedral shoulders from mid-ring up to elevated top crown
      const shoulderSweep = Math.pow(smoothstep(0.32, 1.0, s), 1.85);
      localWall = wallThicknessMm + cathedralRise * shoulderSweep;
      // Gently pinch width right at the elevated bridge/seat for classic cathedral grace
      const bridgePinch = smoothstep(0.55, 1.0, s) * 0.22;
      localWidth = Math.max(1.9, localWidth * (1 - bridgePinch));
    } else if (isSignet) {
      const widthExp =
        signetShape === 'square' || signetShape === 'cushion' || signetShape === 'octagon'
          ? 1.32
          : signetShape === 'rectangle' || signetShape === 'flattop'
            ? 1.25
            : signetShape === 'round'
              ? 1.75
              : 1.5;
      const widthBlend = Math.pow(s, widthExp);
      const thickBlend = Math.pow(s, 1.9);
      const targetFaceW = Math.max(bandWidthMm, signetFaceWidthMm);
      // Taper cleanly from minShankWidth at bottom (s=0) up to targetFaceW at top (s=1)
      localWidth = minShankWidth + (targetFaceW - minShankWidth) * widthBlend;
      localWall = wallThicknessMm + signetExtraHeight * thickBlend;
    }

    const loop2D = buildProfileLoop({
      profile: baseProfile,
      innerRadius,
      wallThickness: localWall,
      bandWidth: localWidth,
      edgeRounding: edgeRoundingMm,
      comfortFitMm,
      draftAngleDeg,
      halfOnly,
      profileSamples: localProfileSamples,
    });

    const ringSlice = [];
    for (let j = 0; j < loop2D.length; j++) {
      let [r, z] = loop2D[j];
      let x = r * cosT;
      let y = r * sinT;

      if (isCathedral && sinT > 0.72) {
        const isOuter = r > innerRadius + wallThicknessMm * 0.45;
        if (isOuter) {
          // Subtle flat/gently beveled top seat on the cathedral crest
          const ySeat = smin(y, cathedralTopY, 0.35);
          if (ySeat < y) {
            y = Math.max(innerRadius * sinT + 1.0, ySeat);
          }
        }
      } else if (isSignet && sinT > 0.12) {
        const isOuter = r > innerRadius + wallThicknessMm * 0.42;
        if (isOuter) {
          if (signetShape === 'flattop') {
            // Flat Top Plane: clean edge-to-edge architectural flat cut across the top
            const filletK = clamp(edgeRoundingMm * 0.55, 0.12, 0.48);
            const yClamped = smin(y, yTable, filletK);
            if (yClamped < y) {
              const minSafeY = innerRadius * sinT + 0.9;
              y = Math.max(minSafeY, yClamped);
            }
          } else {
            // Sculpted raised bezel boss matching the exact 2D geometric shape, sliced flat at Y = yTable
            const faceHalfW = Math.max(bandWidthMm * 0.52, signetFaceWidthMm * 0.5);
            const dShape = evalSignetFaceNorm(signetShape, x, z, faceHalfW);
            const topMask = smoothstep(0.30, 0.88, sinT);
            const isCrispGeom =
              signetShape === 'octagon' || signetShape === 'square' || signetShape === 'rectangle';
            const bossProfile = isCrispGeom
              ? smoothstep(1.16, 0.92, dShape)
              : smoothstep(1.18, 0.78, dShape);
            const bossHeight = isCrispGeom ? 1.45 : 1.05;
            r += bossProfile * bossHeight * topMask;
            x = r * cosT;
            y = r * sinT;

            const filletK = isCrispGeom
              ? clamp(edgeRoundingMm * 0.5, 0.12, 0.45)
              : clamp(edgeRoundingMm * 0.8, 0.18, 0.75);
            const yClamped = smin(y, yTable, filletK);
            if (yClamped < y) {
              const minSafeY = innerRadius * sinT + 0.9;
              y = Math.max(minSafeY, yClamped);
            }
          }
        }
      }

      ringSlice.push([x, y, z]);
    }
    slices.push(ringSlice);
  }

  const N_prof = slices[0].length;
  const extraCapVerts = isArc ? 2 : 0;
  const positions = new Float32Array((sliceCount * N_prof + extraCapVerts) * 3);
  const indices = [];

  for (let i = 0; i < sliceCount; i++) {
    for (let j = 0; j < N_prof; j++) {
      const idx = (i * N_prof + j) * 3;
      const p = slices[i][j];
      positions[idx] = p[0];
      positions[idx + 1] = p[1];
      positions[idx + 2] = p[2];
    }
  }

  const quadSegments = isArc ? arcSteps : fullSteps;
  for (let i = 0; i < quadSegments; i++) {
    const iNext = isArc ? i + 1 : (i + 1) % fullSteps;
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

  if (isArc) {
    // Cap cut face at i = 0 (outward normal = -dP/dtheta)
    const cap0Idx = sliceCount * N_prof;
    let c0x = 0, c0y = 0, c0z = 0;
    for (let j = 0; j < N_prof; j++) {
      c0x += slices[0][j][0];
      c0y += slices[0][j][1];
      c0z += slices[0][j][2];
    }
    positions[cap0Idx * 3] = c0x / N_prof;
    positions[cap0Idx * 3 + 1] = c0y / N_prof;
    positions[cap0Idx * 3 + 2] = c0z / N_prof;
    for (let j = 0; j < N_prof; j++) {
      const jNext = (j + 1) % N_prof;
      indices.push(cap0Idx, j, jNext);
    }

    // Cap cut face at i = arcSteps (outward normal = +dP/dtheta)
    const capEndIdx = sliceCount * N_prof + 1;
    const endOff = arcSteps * N_prof;
    let c1x = 0, c1y = 0, c1z = 0;
    for (let j = 0; j < N_prof; j++) {
      c1x += slices[arcSteps][j][0];
      c1y += slices[arcSteps][j][1];
      c1z += slices[arcSteps][j][2];
    }
    positions[capEndIdx * 3] = c1x / N_prof;
    positions[capEndIdx * 3 + 1] = c1y / N_prof;
    positions[capEndIdx * 3 + 2] = c1z / N_prof;
    for (let j = 0; j < N_prof; j++) {
      const jNext = (j + 1) % N_prof;
      indices.push(capEndIdx, endOff + jNext, endOff + j);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);

  // Store canonical signet table height for raised lettering placement before Z shift
  geo.userData.yTable = yTable;
  geo.userData.zCenterOffset = 0;

  // Shift so lowest Z sits cleanly on Z = 0 (build plate) for non-arc full/split-flat rings
  if (!isArc) {
    geo.computeBoundingBox();
    const minZ = geo.boundingBox.min.z;
    if (Math.abs(minZ) > 1e-6) {
      geo.translate(0, 0, -minZ);
      geo.userData.zCenterOffset = -minZ;
    }
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds raised, drafted relief lettering positioned cleanly on the flat Signet bezel table (Y = yTable).
 * Returned geometry is in canonical unrotated ring coordinates (signet face at +Y, band center at zCenter).
 */
function buildSignetTextGeometry(params, yTable, zCenter) {
  const {
    profile = 'comfort',
    signetText = '',
    signetFont = 'bookman',
    signetFaceWidthMm = 12.0,
    signetShape = 'oval',
    signetTextScalePct = 62,
    signetTextHeightMm = 0.75,
    signetTextRotationDeg = 0,
  } = params;

  const clean = sanitizeJewelryText(signetText, signetFont, 3).trim();
  if (profile !== 'signet' || !clean) return null;

  const scaleFrac = clamp(signetTextScalePct / 100, 0.3, 0.92);
  const availZ = signetFaceWidthMm * 0.78 * scaleFrac;
  const availX =
    signetFaceWidthMm *
    (signetShape === 'rectangle' ? 1.05 : signetShape === 'oval' ? 0.92 : 0.78) *
    scaleFrac;

  const embed = 0.38;
  const reliefH = clamp(signetTextHeightMm, 0.25, 1.6);
  const totalDepth = reliefH + embed;

  const textGeo = buildDraftedTextGeometry({
    text: clean,
    fontId: signetFont,
    targetHeightMm: availZ,
    maxWidthMm: availX,
    thicknessMm: totalDepth,
    bevelMm: Math.min(0.24, reliefH * 0.38),
    draftDeg: 6.0,
    curveSegments: 8,
  });
  if (!textGeo) return null;

  // Map XY text (extruding +Z) onto the horizontal XZ signet bezel table (extruding +Y!)
  textGeo.rotateX(-Math.PI / 2);
  if (signetTextRotationDeg) {
    textGeo.rotateY((signetTextRotationDeg * Math.PI) / 180);
  }

  // Embed base `embed` mm down into Y = yTable so it fuses solidly with the bezel
  textGeo.computeBoundingBox();
  const minY = textGeo.boundingBox.min.y;
  textGeo.translate(0, yTable - embed - minY, zCenter);
  textGeo.computeVertexNormals();
  return textGeo;
}

/**
 * General watertight lofted sprue builder in an arbitrary right-handed frame (uAxis, dirIn, wAxis)
 * where `uAxis x dirIn = wAxis`.
 *  - `baseCenter` is the center of the pouring cup (t = 0)
 *  - `dirIn` points from pouring cup INWARD toward the ring shank (t = 0 -> t = 1)
 *  - `halfOnly = true` creates a watertight flat-backed half-sprue on w = 0 (w >= 0) for Split Half/Pair printing.
 */
function buildLoftedTube({
  baseCenter,
  uAxis,
  dirIn,
  wAxis,
  totalLength,
  evalCrossSection, // (t) => { rx, rz, uOffset }
  evalTopArch = null, // optional (uLocal) => extra length along dirIn to hug curved ring shank
  halfOnly = false,
  lengthSteps = 28,
  radialSteps = 36,
}) {
  const positions = [];
  const indices = [];

  const phiSteps = halfOnly ? Math.max(16, Math.floor(radialSteps / 2)) : radialSteps;
  const ringStride = halfOnly ? phiSteps + 1 : phiSteps;

  const p = new THREE.Vector3();
  const rings = [];

  for (let k = 0; k <= lengthSteps; k++) {
    const t = k / lengthSteps;
    const { rx, rz, uOffset = 0 } = evalCrossSection(t);
    const startIdx = positions.length / 3;
    rings.push(startIdx);

    const archWeight = t * t * t; // smoothly ramps up near t = 1 to hug ring shank
    const baseDist = t * totalLength;

    const count = halfOnly ? phiSteps + 1 : phiSteps;
    for (let j = 0; j < count; j++) {
      const phi = halfOnly ? (j / phiSteps) * Math.PI : (j / phiSteps) * Math.PI * 2;
      const uLocal = uOffset + rx * Math.cos(phi);
      const wLocal = rz * Math.sin(phi);
      const archExtra = evalTopArch ? archWeight * evalTopArch(uLocal, wLocal) : 0;
      const dAlong = baseDist + archExtra;

      p.copy(baseCenter)
        .addScaledVector(uAxis, uLocal)
        .addScaledVector(wAxis, wLocal)
        .addScaledVector(dirIn, dAlong);
      positions.push(p.x, p.y, p.z);
    }
  }

  // Side surface quads: (dP/dt) x (dP/dphi) points strictly OUTWARD
  for (let k = 0; k < lengthSteps; k++) {
    const r0 = rings[k];
    const r1 = rings[k + 1];
    if (halfOnly) {
      for (let j = 0; j < phiSteps; j++) {
        const a = r0 + j;
        const b = r1 + j;
        const c = r1 + j + 1;
        const d = r0 + j + 1;
        indices.push(a, b, c);
        indices.push(a, c, d);
      }
      // Flat bottom wall on w = 0 connecting j = 0 (+rx) and j = phiSteps (-rx), normal = -wAxis
      const a0 = r0;
      const aEnd = r0 + phiSteps;
      const b0 = r1;
      const bEnd = r1 + phiSteps;
      indices.push(a0, aEnd, bEnd);
      indices.push(a0, bEnd, b0);
    } else {
      for (let j = 0; j < phiSteps; j++) {
        const jNext = (j + 1) % phiSteps;
        const a = r0 + j;
        const b = r1 + j;
        const c = r1 + jNext;
        const d = r0 + jNext;
        indices.push(a, b, c);
        indices.push(a, c, d);
      }
    }
  }

  // Base cap (t = 0, normal = -dirIn)
  const rBase = rings[0];
  if (halfOnly) {
    // Fan from rBase + 0 so diameter edge (rBase + 0, rBase + phiSteps) matches flat bottom wall 1-to-1
    for (let j = 1; j < phiSteps; j++) {
      indices.push(rBase, rBase + j, rBase + j + 1);
    }
  } else {
    const baseSection = evalCrossSection(0);
    const baseCapIdx = positions.length / 3;
    p.copy(baseCenter).addScaledVector(uAxis, baseSection.uOffset || 0);
    positions.push(p.x, p.y, p.z);
    for (let j = 0; j < phiSteps; j++) {
      const jNext = (j + 1) % phiSteps;
      indices.push(baseCapIdx, rBase + j, rBase + jNext);
    }
  }

  // Gate cap (t = 1, normal = +dirIn)
  const rTop = rings[lengthSteps];
  if (halfOnly) {
    for (let j = 1; j < phiSteps; j++) {
      indices.push(rTop, rTop + j + 1, rTop + j);
    }
  } else {
    const topSection = evalCrossSection(1);
    const topArchCenter = evalTopArch ? evalTopArch(topSection.uOffset || 0, 0) : 0;
    const topCapIdx = positions.length / 3;
    p.copy(baseCenter)
      .addScaledVector(uAxis, topSection.uOffset || 0)
      .addScaledVector(dirIn, totalLength + topArchCenter);
    positions.push(p.x, p.y, p.z);
    for (let j = 0; j < phiSteps; j++) {
      const jNext = (j + 1) % phiSteps;
      indices.push(topCapIdx, rTop + jNext, rTop + j);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a styled watertight pouring sprue in any frame (uAxis, dirIn, wAxis).
 *
 * Styles:
 *  - 'bell'    : Flared Bell / Fan (Jeweler style) — wide trumpet pouring cup, graceful waisted neck,
 *                and elliptical wide-fan gate that hugs the curved ring shank while staying slim across band width.
 *  - 'cone'    : Tapered Cone — straight conical frustum from pour cup to gate.
 *  - 'fan'     : Flat Fan / Fishtail — flared ribbon gate that stays thin across band width for easy cleanup.
 *  - 'ybranch' : Y-Branch Dual Feed — shared flared pouring cup splitting into two smooth feeder branches.
 */
function buildStyledSprue({
  style = 'bell',
  contactPoint,
  outDir,
  uAxis,
  wAxis,
  sprueDiameterMm = 3.5,
  sprueLengthMm = 14.0,
  embedMm = 1.0,
  ringOuterRadiusMm = 11.5,
  maxBandHalfWidthMm = 4.0,
  evalProfileArchW = null,
  halfOnly = false,
}) {
  // Ensure strictly right-handed frame: uAxis x dirIn = wAxis
  const dirIn = outDir.clone().normalize().negate();
  const u = uAxis.clone().normalize();
  const w = new THREE.Vector3().crossVectors(u, dirIn).normalize();
  // Re-orthogonalize u just in case
  u.crossVectors(dirIn, w).normalize();

  // Keep user's preferred wAxis sign if halfOnly requires +Z
  if (w.dot(wAxis) < 0) {
    u.negate();
    w.negate();
  }

  const rNeck = sprueDiameterMm * 0.5;
  const totalLen = sprueLengthMm + embedMm;
  const baseCenter = contactPoint.clone().addScaledVector(dirIn, -sprueLengthMm);

  // Shank-hugging arc function: curves gate edges upward along the circular outer contour of the ring
  // AND follows the ring cross-section drop across band width (e.g. Knife Edge V-walls, Half-Round dome).
  const R = Math.max(6.0, ringOuterRadiusMm);
  const hugArc = (uLocal) => {
    const uClamped = Math.min(Math.abs(uLocal), R * 0.72);
    return R - Math.sqrt(Math.max(0.01, R * R - uClamped * uClamped));
  };
  const topArch = (arcScale) => (uLocal, wLocal = 0) =>
    hugArc(uLocal) * arcScale + (evalProfileArchW ? evalProfileArchW(wLocal) : 0);

  if (style === 'cylinder') {
    // Non-tapered solid straight cylinder sprue with shank-hugging gate cap
    return buildLoftedTube({
      baseCenter,
      uAxis: u,
      dirIn,
      wAxis: w,
      totalLength: totalLen,
      evalCrossSection: () => ({ rx: rNeck, rz: rNeck, uOffset: 0 }),
      evalTopArch: topArch(0.92),
      halfOnly,
      lengthSteps: 12,
      radialSteps: 36,
    });
  }

  if (style === 'cone') {
    const rBase = rNeck * 1.7;
    const rGate = rNeck;
    return buildLoftedTube({
      baseCenter,
      uAxis: u,
      dirIn,
      wAxis: w,
      totalLength: totalLen,
      evalCrossSection: (t) => {
        const r = rBase * (1 - t) + rGate * t;
        return { rx: r, rz: r, uOffset: 0 };
      },
      evalTopArch: topArch(0.92),
      halfOnly,
      lengthSteps: 14,
      radialSteps: 36,
    });
  }

  if (style === 'fan') {
    const rBase = rNeck * 1.95;
    const rGateU = rNeck * 2.35;
    const rGateW = Math.min(rNeck * 0.62, maxBandHalfWidthMm * 0.72);
    return buildLoftedTube({
      baseCenter,
      uAxis: u,
      dirIn,
      wAxis: w,
      totalLength: totalLen,
      evalCrossSection: (t) => {
        // Concave base flare (0..0.34), narrow waist, then flat fishtail fan (0.48..1.0)
        const baseFlare = Math.pow(1 - smoothstep(0.0, 0.36, t), 2.1);
        const fanFlare = smoothstep(0.45, 0.96, t);
        const rx = rNeck + (rBase - rNeck) * baseFlare + (rGateU - rNeck) * fanFlare;
        const rz = rNeck + (rBase - rNeck) * baseFlare + (rGateW - rNeck) * fanFlare;
        return { rx, rz, uOffset: 0 };
      },
      evalTopArch: topArch(0.92),
      halfOnly,
      lengthSteps: 28,
      radialSteps: 40,
    });
  }

  if (style === 'ybranch') {
    // Shared flared pouring stem (t in 0..0.46) + two curved feeder branches reaching ±spread into ring shoulders
    const rBase = rNeck * 2.15;
    const splitFrac = 0.44;
    const stemLen = totalLen * (splitFrac + 0.06);
    const stem = buildLoftedTube({
      baseCenter,
      uAxis: u,
      dirIn,
      wAxis: w,
      totalLength: stemLen,
      evalCrossSection: (t) => {
        const flare = Math.pow(1 - smoothstep(0.0, 0.72, t), 2.1);
        const r = rNeck * 1.05 + (rBase - rNeck * 1.05) * flare;
        return { rx: r, rz: r, uOffset: 0 };
      },
      evalTopArch: null,
      halfOnly,
      lengthSteps: 16,
      radialSteps: 36,
    });

    const branchOrigin = baseCenter.clone().addScaledVector(dirIn, totalLen * (splitFrac - 0.04));
    const branchLen = totalLen * (1 - splitFrac + 0.04) - embedMm * 0.15;
    const spreadU = Math.min(R * 0.56, Math.max(rNeck * 2.8, 5.5));
    const rArm = Math.max(0.95, rNeck * 0.78);
    const rArmW = Math.min(rArm, maxBandHalfWidthMm * 0.88);

    const parts = [stem];
    for (const sign of [-1, 1]) {
      const arm = buildLoftedTube({
        baseCenter: branchOrigin,
        uAxis: u,
        dirIn,
        wAxis: w,
        totalLength: branchLen,
        evalCrossSection: (t) => {
          const s = smoothstep(0.0, 1.0, t);
          // Slight flare right where arm meets the ring shank
          const tipFlare = smoothstep(0.75, 1.0, t) * 0.25;
          return {
            rx: rArm * (1.05 - 0.1 * t + tipFlare),
            rz: rArmW * (1.0 - 0.05 * t),
            uOffset: sign * spreadU * s,
          };
        },
        evalTopArch: topArch(1.0),
        halfOnly,
        lengthSteps: 22,
        radialSteps: 28,
      });
      parts.push(arm);
    }

    const merged = mergeGeometries(parts);
    parts.forEach((p) => p.dispose());
    return merged;
  }

  // Default: 'bell' — Flared Bell / Fan (Jeweler style from reference photos)
  // Wide concave trumpet pouring cup -> graceful waisted neck -> wide elliptical shank-hugging gate
  const rBase = rNeck * 2.35;
  const rGateU = Math.min(rNeck * 2.2, R * 0.68);
  const rGateW = Math.min(rNeck * 1.12, maxBandHalfWidthMm * 0.94);

  return buildLoftedTube({
    baseCenter,
    uAxis: u,
    dirIn,
    wAxis: w,
    totalLength: totalLen,
    evalCrossSection: (t) => {
      // Bottom trumpet pouring cup (t = 0 -> 0.42)
      const baseBell = Math.pow(1 - smoothstep(0.0, 0.44, t), 2.35);
      // Upper shank-hugging fan flare (t = 0.52 -> 1.0)
      const upperBell = smoothstep(0.50, 0.96, t);
      const upperCurve = Math.pow(upperBell, 1.15);

      const rx = rNeck + (rBase - rNeck) * baseBell + (rGateU - rNeck) * upperCurve;
      // Across band width (Photo 1): smooth circular cup at base, stays sleek & slender at shank
      const rz = rNeck + (rBase - rNeck) * baseBell + (rGateW - rNeck) * upperCurve;
      return { rx, rz, uOffset: 0 };
    },
    evalTopArch: topArch(0.95),
    halfOnly,
    lengthSteps: 34,
    radialSteps: 44,
  });
}

/**
 * Builds a closed, watertight pouring sprue for Ring Pattern Creator (in Z-up coordinates)
 * attached to the bottom of the shank (theta = -PI/2, y < 0).
 */
function buildSprueGeometry(params, ringGeo, forceHalfOnly = null) {
  const {
    profile = 'comfort',
    signetShape = 'oval',
    innerDiameterMm = 18.14,
    wallThicknessMm = 2.2,
    bandWidthMm = 5.5,
    bottomTaperPct = 0,
    edgeRoundingMm = 0.5,
    comfortFitMm = 0.35,
    draftAngleDeg = 2.5,
    sprueStyle = 'cylinder',
    sprueDiameterMm = computeAutoRingSprueDiameterMm(bandWidthMm, bottomTaperPct),
    sprueLengthMm = 14.0,
    patternMode = 'full',
  } = params;

  ringGeo.computeBoundingBox();
  const halfOnly = forceHalfOnly !== null ? forceHalfOnly : patternMode !== 'full';
  const zMid = halfOnly ? 0 : 0.5 * (ringGeo.boundingBox.min.z + ringGeo.boundingBox.max.z);
  const bottomWall = profile === 'tapered' ? wallThicknessMm * 0.94 : wallThicknessMm;
  const innerRadius = innerDiameterMm / 2;
  const rBottom = innerRadius + bottomWall;
  const bottomShankWidth = computeBottomShankWidthMm(bandWidthMm, bottomTaperPct);
  const halfW = bottomShankWidth * 0.5;
  const baseEmbedMm = Math.min(1.1, bottomWall * 0.56);

  // Compute exact cross-section wall drop at the sprue's widest Z contact (e.g. Knife Edge V-walls,
  // Half-Round dome, Cathedral arch) so the gate embeds cleanly past the sloping walls with zero air gap,
  // while staying strictly outside the inner bore and keeping the gate cap Z-flat (0% undercut).
  const baseProfile = profile === 'signet' ? (signetShape === 'flattop' ? 'flat' : 'comfort') : profile;
  const evalRadii = createProfileRadiiEvaluator({
    profile: baseProfile,
    innerRadius,
    wallThickness: bottomWall,
    bandWidth: bottomShankWidth,
    edgeRounding: edgeRoundingMm,
    comfortFitMm,
    draftAngleDeg,
  });
  const rOutCenter = evalRadii(0).rOut;
  const rNeck = sprueDiameterMm * 0.5;
  const gateHalfW =
    sprueStyle === 'fan'
      ? Math.min(rNeck * 0.62, halfW * 0.72)
      : sprueStyle === 'ybranch'
        ? Math.min(Math.max(0.95, rNeck * 0.78), halfW * 0.88)
        : sprueStyle === 'bell'
          ? Math.min(rNeck * 1.12, halfW * 0.94)
          : rNeck;
  const sEdge = clamp(gateHalfW / Math.max(0.5, halfW), 0, 0.96);
  const edgeRadii = evalRadii(sEdge);
  const profileDrop = Math.max(0, rOutCenter - edgeRadii.rOut);
  const edgeWall = Math.max(0.35, edgeRadii.rOut - edgeRadii.rIn);
  const desiredEmbed = Math.max(baseEmbedMm, profileDrop + Math.min(baseEmbedMm, edgeWall * 0.55));
  const maxSafeEmbed = Math.max(
    baseEmbedMm,
    rOutCenter - (edgeRadii.rIn + Math.max(0.28, edgeWall * 0.3))
  );
  const embedMm = Math.min(desiredEmbed, maxSafeEmbed);

  return buildStyledSprue({
    style: sprueStyle,
    contactPoint: new THREE.Vector3(0, -rBottom, zMid),
    outDir: new THREE.Vector3(0, -1, 0),
    uAxis: new THREE.Vector3(1, 0, 0),
    wAxis: new THREE.Vector3(0, 0, 1),
    sprueDiameterMm,
    sprueLengthMm,
    embedMm,
    ringOuterRadiusMm: rBottom,
    maxBandHalfWidthMm: halfW,
    halfOnly,
  });
}

/**
 * Merges multiple non-indexed or indexed BufferGeometries into one clean indexed BufferGeometry.
 */
export function mergeGeometries(geos) {
  let totalVerts = 0;
  let totalIndices = 0;

  const prepared = geos.map((g) => {
    const pos = g.getAttribute('position');
    const idx = g.getIndex();
    const vCount = pos.count;
    const iCount = idx ? idx.count : vCount;
    totalVerts += vCount;
    totalIndices += iCount;
    return { pos, idx, vCount, iCount, partRanges: g.userData?.partRanges };
  });

  const mergedPos = new Float32Array(totalVerts * 3);
  const mergedIdx = new Uint32Array(totalIndices);
  const partRanges = [];

  let vOffset = 0;
  let iOffset = 0;

  for (const item of prepared) {
    const startTri = iOffset / 3;
    const triCount = item.iCount / 3;
    if (Array.isArray(item.partRanges) && item.partRanges.length > 0) {
      const subTotal = item.partRanges.reduce((s, r) => s + r.triCount, 0);
      if (subTotal === triCount) {
        for (const r of item.partRanges) {
          partRanges.push({ startTri: startTri + r.startTri, triCount: r.triCount });
        }
      } else {
        partRanges.push({ startTri, triCount });
      }
    } else {
      partRanges.push({ startTri, triCount });
    }

    mergedPos.set(item.pos.array, vOffset * 3);
    if (item.idx) {
      const arr = item.idx.array;
      for (let k = 0; k < arr.length; k++) {
        mergedIdx[iOffset + k] = arr[k] + vOffset;
      }
    } else {
      for (let k = 0; k < item.vCount; k++) {
        mergedIdx[iOffset + k] = k + vOffset;
      }
    }
    vOffset += item.vCount;
    iOffset += item.iCount;
  }

  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3));
  out.setIndex(new THREE.BufferAttribute(mergedIdx, 1));
  out.userData.partRanges = partRanges;
  out.computeVertexNormals();
  return out;
}

/**
 * Helper: builds a watertight tapered frustum along an arbitrary outward unit vector `outDir`
 * starting `embedMm` inside `contactPoint` and extending `lengthMm` outward.
 */
function buildOrientedTaperedRod(contactPoint, outDir, gateRadius, outerRadius, lengthMm, embedMm, segs = 32) {
  const totalLen = lengthMm + embedMm;
  // CylinderGeometry: +Y has topRadius (gateRadius), -Y has bottomRadius (outerRadius)
  const cyl = new THREE.CylinderGeometry(gateRadius, outerRadius, totalLen, segs, 1, false);
  const dir = outDir.clone().normalize();
  // Map cylinder -Y to +dir (so +Y points inward along -dir)
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  cyl.applyQuaternion(quat);

  // Center of cylinder sits at contactPoint + dir * ((lengthMm - embedMm) / 2)
  const center = contactPoint.clone().addScaledVector(dir, (lengthMm - embedMm) * 0.5);
  cyl.translate(center.x, center.y, center.z);
  return cyl;
}

/**
 * Builds an attached pouring sprue (and optional flanking air-vent channels) for ANY imported STL geometry.
 * Returned geometry is in the SAME scaled Z-up millimeter coordinate frame as `baseGeometry` scaled by `scale`.
 */
export function buildAttachedSprueGeometry(baseGeometry, scale = 1.0, options = {}) {
  const {
    attachSide = '-y', // '-y' | '+y' | '-x' | '+x' | '-z'
    sprueStyle = 'cylinder', // 'bell' | 'cone' | 'fan' | 'ybranch'
    sprueDiameterMm = 2.0,
    sprueLengthMm = 14.0,
    embedMm = 1.2,
    includeVents = false,
  } = options;

  baseGeometry.computeBoundingBox();
  const box = baseGeometry.boundingBox.clone();
  box.min.multiplyScalar(scale);
  box.max.multiplyScalar(scale);

  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxSpan = Math.max(size.x, size.y, size.z, 10);

  const sideDirs = {
    '-y': new THREE.Vector3(0, -1, 0),
    '+y': new THREE.Vector3(0, 1, 0),
    '-x': new THREE.Vector3(-1, 0, 0),
    '+x': new THREE.Vector3(1, 0, 0),
    '-z': new THREE.Vector3(0, 0, -1),
  };
  const outDir = (sideDirs[attachSide] || sideDirs['-y']).clone();

  // Auto-detect ring plane (uAxis = wider perpendicular extent) vs band width (wAxis = narrower perpendicular extent)
  let uAxis;
  let wAxis;
  let ringSpanU;
  let bandSpanW;
  let ringSpanOut;

  if (attachSide === '-y' || attachSide === '+y') {
    ringSpanOut = size.y;
    if (size.x >= size.z) {
      uAxis = new THREE.Vector3(1, 0, 0);
      wAxis = new THREE.Vector3(0, 0, 1);
      ringSpanU = size.x;
      bandSpanW = size.z;
    } else {
      uAxis = new THREE.Vector3(0, 0, 1);
      wAxis = new THREE.Vector3(1, 0, 0);
      ringSpanU = size.z;
      bandSpanW = size.x;
    }
  } else if (attachSide === '-x' || attachSide === '+x') {
    ringSpanOut = size.x;
    if (size.y >= size.z) {
      uAxis = new THREE.Vector3(0, 1, 0);
      wAxis = new THREE.Vector3(0, 0, 1);
      ringSpanU = size.y;
      bandSpanW = size.z;
    } else {
      uAxis = new THREE.Vector3(0, 0, 1);
      wAxis = new THREE.Vector3(0, 1, 0);
      ringSpanU = size.z;
      bandSpanW = size.y;
    }
  } else {
    // '-z' (common for upright jeweler STLs sitting on the build plate)
    ringSpanOut = size.z;
    if (size.x >= size.y) {
      uAxis = new THREE.Vector3(1, 0, 0);
      wAxis = new THREE.Vector3(0, 1, 0);
      ringSpanU = size.x;
      bandSpanW = size.y;
    } else {
      uAxis = new THREE.Vector3(0, 1, 0);
      wAxis = new THREE.Vector3(1, 0, 0);
      ringSpanU = size.y;
      bandSpanW = size.x;
    }
  }

  // Build temporary scaled mesh for accurate raycast surface snapping
  const tmpMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const tmpMesh = new THREE.Mesh(baseGeometry, tmpMat);
  tmpMesh.scale.setScalar(scale);
  tmpMesh.updateMatrixWorld(true);

  const raycaster = new THREE.Raycaster();
  const findSurfacePoint = (dirVec) => {
    const d = dirVec.clone().normalize();
    const origin = center.clone().addScaledVector(d, maxSpan + 10);
    raycaster.set(origin, d.clone().negate());
    const hits = raycaster.intersectObject(tmpMesh, false);
    if (hits.length > 0) {
      return hits[0].point.clone();
    }
    return new THREE.Vector3(
      center.x + d.x * size.x * 0.5,
      center.y + d.y * size.y * 0.5,
      center.z + d.z * size.z * 0.5
    );
  };

  const parts = [];
  const sprueContact = findSurfacePoint(outDir);
  const estimatedOuterRadius = Math.max(7.0, 0.5 * Math.min(ringSpanU, ringSpanOut));

  parts.push(
    buildStyledSprue({
      style: sprueStyle,
      contactPoint: sprueContact,
      outDir,
      uAxis,
      wAxis,
      sprueDiameterMm,
      sprueLengthMm,
      embedMm,
      ringOuterRadiusMm: estimatedOuterRadius,
      maxBandHalfWidthMm: Math.max(1.2, bandSpanW * 0.5),
      halfOnly: false,
    })
  );

  if (includeVents) {
    // Rotate vents in the ring plane (around wAxis) opposite the sprue
    const oppDir = outDir.clone().negate();
    const ventAngle = (42 * Math.PI) / 180;
    for (const sign of [-1, 1]) {
      const vDir = oppDir.clone().applyAxisAngle(wAxis, sign * ventAngle).normalize();
      const vContact = findSurfacePoint(vDir);
      parts.push(buildOrientedTaperedRod(vContact, vDir, 0.65, 0.9, 12.0, 0.9, 20));
    }
  }

  tmpMat.dispose();

  if (parts.length === 1) {
    return parts[0];
  }
  const merged = mergeGeometries(parts);
  parts.forEach((p) => p.dispose());
  return merged;
}

/**
 * Returns the rotation quaternion that turns `attachSide` straight down onto `-Z`
 * so the flat pouring cup end of an attached sprue sits squarely on the Z = 0 build plate.
 */
export function getSprueBaseQuaternion(attachSide = '-y') {
  const sideDirs = {
    '-y': new THREE.Vector3(0, -1, 0),
    '+y': new THREE.Vector3(0, 1, 0),
    '-x': new THREE.Vector3(-1, 0, 0),
    '+x': new THREE.Vector3(1, 0, 0),
    '-z': new THREE.Vector3(0, 0, -1),
  };
  const outDir = sideDirs[attachSide] || sideDirs['-y'];
  const targetDown = new THREE.Vector3(0, 0, -1);
  return new THREE.Quaternion().setFromUnitVectors(outDir, targetDown);
}

/**
 * Main entry point: generates the complete ring pattern BufferGeometry in Z-up millimeter coordinates.
 * patternMode:
 *  - 'full'              : 1-piece full ring
 *  - 'split_half'        : single flat-backed half cut on Z = 0
 *  - 'split_pair'        : two flat-backed halves cut on Z = 0 side-by-side
 *  - 'split_crown_shank' : split across 3 & 9 o'clock (Y = 0): intact Signet/Crown half facing UP + Shank half side-by-side
 *  - 'split_face_lr'     : split across the face through 12 & 6 o'clock (X = 0): Left + Right halves flat on Z = 0 side-by-side
 * printOrientation: 'flat' | 'upright' (standing on flat sprue end / bottom shank at Z = 0)
 */
export function generateRingPatternGeometry(params) {
  const {
    patternMode = 'full',
    includeSprue = false,
    includeVents = false,
    printOrientation = 'flat',
    shrinkagePct = 0,
  } = params;

  // Apply uniform 3D casting-shrinkage oversize (exact inverse 1 / (1 - s)) to all ring dimensions,
  // while keeping pouring sprue & air-vent dimensions at exact unscaled millimeter sizes.
  const shrinkMult = shrinkageScaleFactor(shrinkagePct);
  const invVolScale = 1 / (shrinkMult * shrinkMult * shrinkMult);
  const scaledParams =
    shrinkMult === 1
      ? params
      : {
          ...params,
          innerDiameterMm: (params.innerDiameterMm ?? 18.14) * shrinkMult,
          bandWidthMm: (params.bandWidthMm ?? 5.0) * shrinkMult,
          wallThicknessMm: (params.wallThicknessMm ?? 2.2) * shrinkMult,
          comfortFitMm: (params.comfortFitMm ?? 0.35) * shrinkMult,
          edgeRoundingMm: (params.edgeRoundingMm ?? 0.5) * shrinkMult,
          signetFaceWidthMm: (params.signetFaceWidthMm ?? 12.0) * shrinkMult,
          signetTopThicknessMm: (params.signetTopThicknessMm ?? 4.2) * shrinkMult,
          signetTextHeightMm: (params.signetTextHeightMm ?? 0.75) * shrinkMult,
        };

  // --- New Jeweler Split Modes: Split Crown/Shank (Y=0) & Split Across Face L/R (X=0) ---
  if (patternMode === 'split_crown_shank' || patternMode === 'split_face_lr') {
    const isCrownShank = patternMode === 'split_crown_shank';
    const halfA = isCrownShank
      ? buildSingleRingGeometry(scaledParams, false, [0, Math.PI]) // Top Crown / Signet Face half (y >= 0)
      : buildSingleRingGeometry(scaledParams, false, [-Math.PI / 2, Math.PI / 2]); // Right half (x >= 0)
    const halfB = isCrownShank
      ? buildSingleRingGeometry(scaledParams, false, [Math.PI, Math.PI * 2]) // Bottom Shank half (y <= 0)
      : buildSingleRingGeometry(scaledParams, false, [Math.PI / 2, Math.PI * 1.5]); // Left half (x <= 0)

    let printedPieceVolCm3 = computeGeometryVolumeCm3(halfA) + computeGeometryVolumeCm3(halfB);
    let printedSprueVolCm3 = 0;

    let partA = halfA;
    let partB = halfB;

    // Attach raised Signet text onto the intact Crown half in Split Crown/Shank mode!
    if (isCrownShank) {
      const textGeo = buildSignetTextGeometry(scaledParams, halfA.userData.yTable, 0);
      if (textGeo) {
        printedPieceVolCm3 += computeGeometryVolumeCm3(textGeo);
        partA = mergeGeometries([halfA, textGeo]);
        halfA.dispose();
        textGeo.dispose();
      }
      // Optional full round sprue attaches cleanly onto the full-width bottom of the Shank half (y <= 0)
      if (includeSprue) {
        const sprueGeo = buildSprueGeometry(scaledParams, halfB, false);
        printedSprueVolCm3 += computeGeometryVolumeCm3(sprueGeo);
        partB = mergeGeometries([halfB, sprueGeo]);
        halfB.dispose();
        sprueGeo.dispose();
      }
      // Lay both cut faces (y = 0) dead flat on Z = 0 (Signet Face + Letter face straight UP toward +Z!)
      partA.rotateX(Math.PI / 2);
      partB.rotateX(-Math.PI / 2);
    } else {
      // Optional half-sprues cut cleanly on X = 0 so Left & Right halves join into a complete 6 o'clock sprue!
      if (includeSprue) {
        const bottomWall = scaledParams.profile === 'tapered' ? scaledParams.wallThicknessMm * 0.94 : scaledParams.wallThicknessMm;
        const rBottom = scaledParams.innerDiameterMm / 2 + bottomWall;
        const bottomShankWidth = computeBottomShankWidthMm(
          scaledParams.bandWidthMm,
          scaledParams.bottomTaperPct || 0
        );
        const commonSprueOpts = {
          style: scaledParams.sprueStyle || 'cylinder',
          contactPoint: new THREE.Vector3(0, -rBottom, 0),
          outDir: new THREE.Vector3(0, -1, 0),
          sprueDiameterMm:
            scaledParams.sprueDiameterMm ||
            computeAutoRingSprueDiameterMm(params.bandWidthMm ?? 5.5, params.bottomTaperPct || 0),
          sprueLengthMm: scaledParams.sprueLengthMm || 14.0,
          embedMm: Math.min(1.1, bottomWall * 0.56),
          ringOuterRadiusMm: rBottom,
          maxBandHalfWidthMm: bottomShankWidth * 0.5,
          halfOnly: true,
        };
        // Right half (x >= 0): wAxis = +X, uAxis = -Z => uAxis x (+Y) = +X
        const sprueA = buildStyledSprue({
          ...commonSprueOpts,
          uAxis: new THREE.Vector3(0, 0, -1),
          wAxis: new THREE.Vector3(1, 0, 0),
        });
        printedSprueVolCm3 += computeGeometryVolumeCm3(sprueA);
        partA = mergeGeometries([halfA, sprueA]);
        halfA.dispose();
        sprueA.dispose();

        // Left half (x <= 0): wAxis = -X, uAxis = +Z => uAxis x (+Y) = -X
        const sprueB = buildStyledSprue({
          ...commonSprueOpts,
          uAxis: new THREE.Vector3(0, 0, 1),
          wAxis: new THREE.Vector3(-1, 0, 0),
        });
        printedSprueVolCm3 += computeGeometryVolumeCm3(sprueB);
        partB = mergeGeometries([halfB, sprueB]);
        halfB.dispose();
        sprueB.dispose();
      }
      // Lay both cut faces (x = 0) dead flat on Z = 0
      partA.rotateY(-Math.PI / 2);
      partB.rotateY(Math.PI / 2);
    }

    // Ground & arrange both halves neatly side-by-side along X with a 6 mm gap
    for (const g of [partA, partB]) {
      g.computeBoundingBox();
      const b = g.boundingBox;
      g.translate(-0.5 * (b.min.x + b.max.x), -0.5 * (b.min.y + b.max.y), -b.min.z);
      g.computeBoundingBox();
    }
    const wA = partA.boundingBox.max.x - partA.boundingBox.min.x;
    const wB = partB.boundingBox.max.x - partB.boundingBox.min.x;
    const gap = 6.0;
    partA.translate(-(wA * 0.5 + gap * 0.5), 0, 0);
    partB.translate(wB * 0.5 + gap * 0.5, 0, 0);

    const combined = mergeGeometries([partA, partB]);
    partA.dispose();
    partB.dispose();

    combined.computeBoundingBox();
    const cb = combined.boundingBox;
    combined.translate(-0.5 * (cb.min.x + cb.max.x), -0.5 * (cb.min.y + cb.max.y), -cb.min.z);
    combined.computeBoundingBox();
    combined.userData.pieceVolumeCm3 = printedPieceVolCm3 * invVolScale;
    combined.userData.sprueVolumeCm3 = printedSprueVolCm3 * invVolScale;
    return combined;
  }

  // --- Classic Full Ring / Split Flat Half / Split Flat Pair (Z = 0) ---
  const halfOnly = patternMode !== 'full';

  const baseRing = buildSingleRingGeometry(scaledParams, halfOnly);
  const parts = [baseRing];
  let unitPieceVolCm3 = computeGeometryVolumeCm3(baseRing);
  let unitSprueVolCm3 = 0;

  // Attach raised Signet lettering on Full Ring
  if (!halfOnly) {
    const textGeo = buildSignetTextGeometry(
      scaledParams,
      baseRing.userData.yTable,
      baseRing.userData.zCenterOffset
    );
    if (textGeo) {
      unitPieceVolCm3 += computeGeometryVolumeCm3(textGeo);
      parts.push(textGeo);
    }
  }

  if (includeSprue) {
    const sprueGeo = buildSprueGeometry(scaledParams, baseRing);
    unitSprueVolCm3 += computeGeometryVolumeCm3(sprueGeo);
    parts.push(sprueGeo);
  }

  if (includeSprue && includeVents) {
    // Two slender shoulder air vents near 10:30 and 1:30 (opposite the 6 o'clock sprue)
    baseRing.computeBoundingBox();
    const zMid = halfOnly ? 0 : 0.5 * (baseRing.boundingBox.min.z + baseRing.boundingBox.max.z);
    const tmpMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    const tmpMesh = new THREE.Mesh(baseRing, tmpMat);
    tmpMesh.updateMatrixWorld(true);
    const raycaster = new THREE.Raycaster();

    for (const deg of [52, 128]) {
      const rad = (deg * Math.PI) / 180;
      const dir = new THREE.Vector3(Math.cos(rad), Math.sin(rad), 0);
      const origin = new THREE.Vector3(dir.x * 60, dir.y * 60, Math.max(0.5, zMid));
      raycaster.set(origin, dir.clone().negate());
      const hits = raycaster.intersectObject(tmpMesh, false);
      const contact = hits.length
        ? new THREE.Vector3(hits[0].point.x, hits[0].point.y, halfOnly ? 0.65 : zMid)
        : new THREE.Vector3(
            dir.x * (scaledParams.innerDiameterMm / 2 + scaledParams.wallThicknessMm),
            dir.y * (scaledParams.innerDiameterMm / 2 + scaledParams.wallThicknessMm),
            halfOnly ? 0.65 : zMid
          );
      const ventGeo = buildOrientedTaperedRod(contact, dir, 0.65, 0.9, 11.0, 0.9, 18);
      unitSprueVolCm3 += computeGeometryVolumeCm3(ventGeo);
      parts.push(ventGeo);
    }
    tmpMat.dispose();
  }

  let unitGeo = parts.length === 1 ? baseRing : mergeGeometries(parts);
  if (parts.length > 1) {
    parts.forEach((p) => p.dispose());
  }

  // Stand upright so the flat pouring cup end of the sprue rests squarely on Z = 0
  if (!halfOnly && printOrientation === 'upright') {
    unitGeo.rotateX(Math.PI / 2);
  }

  // Center X/Y and place lowest Z cleanly on Z = 0 (build plate)
  unitGeo.computeBoundingBox();
  const cX = 0.5 * (unitGeo.boundingBox.min.x + unitGeo.boundingBox.max.x);
  const cY = 0.5 * (unitGeo.boundingBox.min.y + unitGeo.boundingBox.max.y);
  const minZ = unitGeo.boundingBox.min.z;
  unitGeo.translate(-cX, -cY, -minZ);
  unitGeo.computeBoundingBox();

  // For both split_half and split_pair, the full cast ring consists of 2 halves
  const fullCastMult = halfOnly ? 2 : 1;
  const castPieceVolCm3 = unitPieceVolCm3 * fullCastMult * invVolScale;
  const castSprueVolCm3 = unitSprueVolCm3 * fullCastMult * invVolScale;

  if (patternMode === 'split_pair') {
    const sizeX = unitGeo.boundingBox.max.x - unitGeo.boundingBox.min.x;
    const shift = sizeX * 0.5 + 3.0; // 6 mm gap between halves on build plate

    const leftHalf = unitGeo.clone();
    leftHalf.translate(-shift, 0, 0);

    const rightHalf = unitGeo.clone();
    rightHalf.translate(shift, 0, 0);

    const pair = mergeGeometries([leftHalf, rightHalf]);
    unitGeo.dispose();
    leftHalf.dispose();
    rightHalf.dispose();
    pair.userData.pieceVolumeCm3 = castPieceVolCm3;
    pair.userData.sprueVolumeCm3 = castSprueVolCm3;
    return pair;
  }

  unitGeo.userData.pieceVolumeCm3 = castPieceVolCm3;
  unitGeo.userData.sprueVolumeCm3 = castSprueVolCm3;
  return unitGeo;
}
