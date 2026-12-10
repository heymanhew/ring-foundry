import * as THREE from 'three';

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
function buildProfileLoop({
  profile,
  innerRadius,
  wallThickness,
  bandWidth,
  edgeRounding,
  draftAngleDeg,
  halfOnly,
  profileSamples,
}) {
  const halfW = bandWidth / 2;
  const maxDraftOffset = Math.max(0, (wallThickness - 0.55) * 0.45);
  const draftTan = Math.tan((draftAngleDeg * Math.PI) / 180);
  const draftOffset = Math.min(halfW * draftTan, maxDraftOffset);

  // Sample half-profile along normalized height s in [0, 1] (z = s * halfW)
  // For a given s in [0, 1], compute rIn(s) and rOut(s).
  // Draft widens the wall at s = 0 (parting plane) and narrows it slightly toward s = 1.
  const bevel = clamp(edgeRounding, 0.05, Math.min(halfW * 0.48, wallThickness * 0.48));

  function evalRadii(s) {
    const absS = clamp(Math.abs(s), 0, 1);
    const zAbs = absS * halfW;

    // Linear draft shift relative to parting plane (z = 0)
    const dDraft = absS * draftOffset;

    let rIn = innerRadius + dDraft * 0.65;
    let rOut = innerRadius + wallThickness - dDraft;

    if (profile === 'comfort') {
      // Smooth elliptical dome on both inner and outer surfaces
      // Inner dome gently pulls back near edges (comfort fit curve)
      const innerCurve = Math.pow(absS, 2.2);
      const outerCurve = Math.sqrt(Math.max(0, 1 - absS * absS * 0.94));
      const innerRelief = Math.min(wallThickness * 0.24, 0.55);
      rIn = innerRadius + innerRelief * innerCurve + dDraft * 0.35;
      const outerBase = innerRadius + wallThickness * 0.38;
      const outerCap = wallThickness * 0.62;
      rOut = outerBase + outerCap * outerCurve - dDraft * 0.45;
    } else if (profile === 'halfround') {
      // Flat inner bore with small edge fillet, smooth D-shape dome outside
      const edgeT = smoothstep(1 - bevel / halfW, 1, absS);
      rIn = innerRadius + bevel * 0.45 * edgeT * edgeT + dDraft * 0.6;
      const dome = Math.sqrt(Math.max(0, 1 - absS * absS * 0.96));
      rOut = innerRadius + wallThickness * 0.26 + wallThickness * 0.74 * dome - dDraft * 0.35;
    } else if (profile === 'beveled') {
      // Flat inner bore, crisp 45-deg chamfered outer shoulders
      const innerFillet = smoothstep(1 - bevel / halfW, 1, absS);
      rIn = innerRadius + bevel * 0.4 * innerFillet + dDraft * 0.6;
      const chamferStart = 1 - clamp(Math.max(bevel * 1.8, wallThickness * 0.42) / halfW, 0.12, 0.45);
      const chamferDepth = Math.min(wallThickness * 0.36, (1 - chamferStart) * halfW * 0.9);
      if (absS > chamferStart) {
        const u = (absS - chamferStart) / Math.max(1e-5, 1 - chamferStart);
        rOut = innerRadius + wallThickness - chamferDepth * u - dDraft * 0.7;
      } else {
        rOut = innerRadius + wallThickness - dDraft * 0.7;
      }
    } else if (profile === 'knife') {
      // Peaked triangular ridge on outside, comfort-rounded inside
      const innerCurve = Math.pow(absS, 2.2);
      const innerRelief = Math.min(wallThickness * 0.18, 0.4);
      rIn = innerRadius + innerRelief * innerCurve + dDraft * 0.4;
      // Smooth rounded peak at s = 0 so it casts reliably without a fragile razor edge
      const peakRound = Math.sqrt(absS * absS + 0.015) - Math.sqrt(0.015);
      const peakNorm = peakRound / (Math.sqrt(1.015) - Math.sqrt(0.015));
      const baseWall = wallThickness * 0.34;
      const peakWall = wallThickness * 0.66;
      rOut = innerRadius + baseWall + peakWall * (1 - peakNorm) - dDraft * 0.25;
    } else {
      // 'flat' (also base for 'signet' before signet modulation)
      const filletFrac = clamp(bevel / halfW, 0.02, 0.42);
      const edgeU = smoothstep(1 - filletFrac, 1, absS);
      // Circular-ish corner rounding on outer and inner edges
      const cornerDrop = bevel * 0.65 * (1 - Math.sqrt(Math.max(0, 1 - edgeU * edgeU)));
      rIn = innerRadius + cornerDrop * 0.55 + dDraft * 0.7;
      rOut = innerRadius + wallThickness - cornerDrop - dDraft;
    }

    // Ensure minimum positive wall thickness everywhere so cross-section never self-intersects
    if (rOut < rIn + 0.35) {
      const mid = 0.5 * (rIn + rOut);
      rIn = mid - 0.175;
      rOut = mid + 0.175;
    }

    return { rIn, rOut, zAbs };
  }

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
 * Generates a single swept ring BufferGeometry (either full ring or single split half).
 */
function buildSingleRingGeometry(params, halfOnly) {
  const {
    profile = 'comfort',
    innerDiameterMm = 18.14,
    bandWidthMm = 5.0,
    wallThicknessMm = 2.2,
    edgeRoundingMm = 0.5,
    draftAngleDeg = 2.5,
    signetFaceWidthMm = 12.0,
    signetTopThicknessMm = 4.2,
    signetShape = 'oval', // 'oval' | 'cushion' | 'round'
    radialSegments = 128,
    profileSamples = 24,
  } = params;

  const innerRadius = innerDiameterMm / 2;
  const isSignet = profile === 'signet';

  // Use a prototype loop at theta = 0 to know vertex count per ring slice
  const baseProfile = isSignet ? 'comfort' : profile;

  const slices = [];
  const N_theta = isSignet ? Math.max(radialSegments, 160) : radialSegments;

  // For signet ring, precompute top table plane height Y_table
  const signetExtraHeight = Math.max(0.8, signetTopThicknessMm - wallThicknessMm);
  const signetPeakR = innerRadius + wallThicknessMm + signetExtraHeight;
  // Flat bezel cut slightly below the unclipped peak to form a crisp flat face
  const tableCutDepth = Math.min(signetExtraHeight * 0.32 + 0.55, signetTopThicknessMm * 0.35);
  const yTable = signetPeakR - tableCutDepth;

  for (let i = 0; i < N_theta; i++) {
    const theta = (i / N_theta) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    // For signet rings, modulate bandWidth & wallThickness smoothly around theta
    // Top of ring is theta = +PI/2 (sinT = 1), bottom of shank is theta = -PI/2 (sinT = -1)
    let localWidth = bandWidthMm;
    let localWall = wallThicknessMm;

    if (isSignet) {
      const s = 0.5 * (1 + sinT); // 0 at bottom, 1 at top
      const widthBlend =
        signetShape === 'cushion'
          ? Math.pow(s, 1.35)
          : signetShape === 'round'
            ? Math.pow(s, 1.8)
            : Math.pow(s, 1.55);
      const thickBlend = Math.pow(s, 2.0);
      localWidth = bandWidthMm + Math.max(0, signetFaceWidthMm - bandWidthMm) * widthBlend;
      localWall = wallThicknessMm + signetExtraHeight * thickBlend;
    }

    const loop2D = buildProfileLoop({
      profile: baseProfile,
      innerRadius,
      wallThickness: localWall,
      bandWidth: localWidth,
      edgeRounding: edgeRoundingMm,
      draftAngleDeg,
      halfOnly,
      profileSamples,
    });

    const ringSlice = [];
    for (let j = 0; j < loop2D.length; j++) {
      let [r, z] = loop2D[j];
      let x = r * cosT;
      let y = r * sinT;

      if (isSignet && sinT > 0.15) {
        // Apply flat bezel face sculpting only to outer-facing vertices (outside inner bore)
        const isOuter = r > innerRadius + wallThicknessMm * 0.42;
        if (isOuter) {
          // Shape-specific gentle shoulder sculpting near top face
          const faceHalfW = Math.max(bandWidthMm * 0.55, signetFaceWidthMm * 0.5);
          const normZ = Math.abs(z) / Math.max(1e-4, faceHalfW);
          const normX = Math.abs(x) / Math.max(1e-4, faceHalfW * 1.05);

          if (signetShape === 'cushion') {
            // Superellipse squircle shoulder boost before flat table cut
            const sq = Math.pow(Math.pow(normX, 4) + Math.pow(normZ, 4), 0.25);
            const boost = smoothstep(1.1, 0.65, sq) * 0.9 * smoothstep(0.35, 0.92, sinT);
            r += boost;
            x = r * cosT;
            y = r * sinT;
          } else if (signetShape === 'round') {
            const rad = Math.hypot(normX * 1.08, normZ);
            const boost = smoothstep(1.05, 0.62, rad) * 1.15 * smoothstep(0.35, 0.92, sinT);
            r += boost;
            x = r * cosT;
            y = r * sinT;
          } else {
            // Oval: subtle fullness near face rim
            const rad = Math.hypot(normX * 0.92, normZ);
            const boost = smoothstep(1.12, 0.72, rad) * 0.65 * smoothstep(0.35, 0.92, sinT);
            r += boost;
            x = r * cosT;
            y = r * sinT;
          }

          // Smoothly flatten top face onto Y = yTable (with crisp bezel bevel)
          const filletK = clamp(edgeRoundingMm * 0.85, 0.18, 0.8);
          const yClamped = smin(y, yTable, filletK);
          // Only pull Y inward (never push outward) and keep clear of inner bore
          if (yClamped < y) {
            const minSafeY = innerRadius * sinT + 0.9;
            y = Math.max(minSafeY, yClamped);
          }
        }
      }

      ringSlice.push([x, y, z]);
    }
    slices.push(ringSlice);
  }

  const N_prof = slices[0].length;
  const positions = new Float32Array(N_theta * N_prof * 3);
  const indices = [];

  for (let i = 0; i < N_theta; i++) {
    for (let j = 0; j < N_prof; j++) {
      const idx = (i * N_prof + j) * 3;
      const p = slices[i][j];
      positions[idx] = p[0];
      positions[idx + 1] = p[1];
      positions[idx + 2] = p[2];
    }
  }

  for (let i = 0; i < N_theta; i++) {
    const iNext = (i + 1) % N_theta;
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

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);

  // Shift so lowest Z sits cleanly on Z = 0 (build plate)
  geo.computeBoundingBox();
  const minZ = geo.boundingBox.min.z;
  if (Math.abs(minZ) > 1e-6) {
    geo.translate(0, 0, -minZ);
  }

  geo.computeVertexNormals();
  return geo;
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
      const archExtra = evalTopArch ? archWeight * evalTopArch(uLocal) : 0;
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
    const topArchCenter = evalTopArch ? evalTopArch(topSection.uOffset || 0) : 0;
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
  const R = Math.max(6.0, ringOuterRadiusMm);
  const hugArc = (uLocal) => {
    const uClamped = Math.min(Math.abs(uLocal), R * 0.72);
    return R - Math.sqrt(Math.max(0.01, R * R - uClamped * uClamped));
  };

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
      evalTopArch: null,
      halfOnly,
      lengthSteps: 12,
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
      evalTopArch: (uLocal) => hugArc(uLocal) * 0.92,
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
    const branchLen = totalLen * (1 - splitFrac + 0.04);
    const spreadU = Math.min(R * 0.56, Math.max(rNeck * 2.8, 5.5));
    const rArm = Math.max(0.95, rNeck * 0.78);
    const rArmW = Math.min(rArm, maxBandHalfWidthMm * 0.88);
    const armArchExtra = hugArc(spreadU);

    const parts = [stem];
    for (const sign of [-1, 1]) {
      const arm = buildLoftedTube({
        baseCenter: branchOrigin,
        uAxis: u,
        dirIn,
        wAxis: w,
        totalLength: branchLen + armArchExtra,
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
        evalTopArch: null,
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
    evalTopArch: (uLocal) => hugArc(uLocal) * 0.95,
    halfOnly,
    lengthSteps: 34,
    radialSteps: 44,
  });
}

/**
 * Builds a closed, watertight pouring sprue for Ring Pattern Creator (in Z-up coordinates)
 * attached to the bottom of the shank (theta = -PI/2, y < 0).
 */
function buildSprueGeometry(params, ringGeo) {
  const {
    innerDiameterMm = 18.14,
    wallThicknessMm = 2.2,
    bandWidthMm = 5.5,
    sprueStyle = 'bell',
    sprueDiameterMm = 3.5,
    sprueLengthMm = 14.0,
    patternMode = 'full',
  } = params;

  ringGeo.computeBoundingBox();
  const halfOnly = patternMode !== 'full';
  const zMid = halfOnly ? 0 : 0.5 * (ringGeo.boundingBox.min.z + ringGeo.boundingBox.max.z);
  const rBottom = innerDiameterMm / 2 + wallThicknessMm;

  return buildStyledSprue({
    style: sprueStyle,
    contactPoint: new THREE.Vector3(0, -rBottom, zMid),
    outDir: new THREE.Vector3(0, -1, 0),
    uAxis: new THREE.Vector3(1, 0, 0),
    wAxis: new THREE.Vector3(0, 0, 1),
    sprueDiameterMm,
    sprueLengthMm,
    embedMm: Math.min(1.0, wallThicknessMm * 0.52),
    ringOuterRadiusMm: rBottom,
    maxBandHalfWidthMm: bandWidthMm * 0.5,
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
    return { pos, idx, vCount, iCount };
  });

  const mergedPos = new Float32Array(totalVerts * 3);
  const mergedIdx = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;

  for (const item of prepared) {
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
    sprueStyle = 'bell', // 'bell' | 'cone' | 'fan' | 'ybranch'
    sprueDiameterMm = 3.5,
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
 * patternMode: 'full' | 'split_half' | 'split_pair'
 * printOrientation: 'flat' | 'upright' (standing on flat sprue end / bottom shank at Z = 0)
 */
export function generateRingPatternGeometry(params) {
  const {
    patternMode = 'full',
    includeSprue = false,
    includeVents = false,
    printOrientation = 'flat',
  } = params;
  const halfOnly = patternMode !== 'full';

  const baseRing = buildSingleRingGeometry(params, halfOnly);
  const parts = [baseRing];

  if (includeSprue) {
    parts.push(buildSprueGeometry(params, baseRing));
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
            dir.x * (params.innerDiameterMm / 2 + params.wallThicknessMm),
            dir.y * (params.innerDiameterMm / 2 + params.wallThicknessMm),
            halfOnly ? 0.65 : zMid
          );
      parts.push(buildOrientedTaperedRod(contact, dir, 0.65, 0.9, 11.0, 0.9, 18));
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
    return pair;
  }

  return unitGeo;
}
