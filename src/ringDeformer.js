import * as THREE from 'three';

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Returns axis basis vectors for a given bore axis ('x' | 'y' | 'z'):
 *  - boreAxis: unit vector along finger hole (band width direction)
 *  - planeU: first ring-plane axis
 *  - planeV: second ring-plane axis (pointing toward "top / 12 o'clock" of ring)
 */
export function getBoreBasis(boreAxisName = 'z') {
  if (boreAxisName === 'y') {
    // Typical upright jeweler STL (ring stands on Z, bore runs along Y)
    return {
      boreName: 'y',
      boreIdx: 1,
      uIdx: 0, // X
      vIdx: 2, // Z (up = 12 o'clock)
      boreVec: new THREE.Vector3(0, 1, 0),
      uVec: new THREE.Vector3(1, 0, 0),
      vVec: new THREE.Vector3(0, 0, 1),
    };
  }
  if (boreAxisName === 'x') {
    return {
      boreName: 'x',
      boreIdx: 0,
      uIdx: 1, // Y
      vIdx: 2, // Z (up = 12 o'clock)
      boreVec: new THREE.Vector3(1, 0, 0),
      uVec: new THREE.Vector3(0, 1, 0),
      vVec: new THREE.Vector3(0, 0, 1),
    };
  }
  // Default 'z': ring lies flat on build plate (XY plane, +Y = 12 o'clock)
  return {
    boreName: 'z',
    boreIdx: 2,
    uIdx: 0, // X
    vIdx: 1, // Y
    boreVec: new THREE.Vector3(0, 0, 1),
    uVec: new THREE.Vector3(1, 0, 0),
    vVec: new THREE.Vector3(0, 1, 0),
  };
}

/**
 * Rasterizes a 2D line segment onto a grid with a 3x3 conservative stamp
 * so coarse/faceted jeweler STLs never leak 1-pixel diagonal cracks during exterior flood-fill.
 */
function rasterizeSegment(grid, N, x0, y0, x1, y1) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2.0));
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const gx = Math.round(x0 + (x1 - x0) * t);
    const gy = Math.round(y0 + (y1 - y0) * t);
    for (let dy = -1; dy <= 1; dy++) {
      const ny = gy + dy;
      if (ny < 0 || ny >= N) continue;
      for (let dx = -1; dx <= 1; dx++) {
        const nx = gx + dx;
        if (nx >= 0 && nx < N) {
          grid[ny * N + nx] = 1;
        }
      }
    }
  }
}

/**
 * Detects a ring's bore axis, exact finger-hole center, and inner diameter (mm)
 * directly from an arbitrary triangle mesh (BufferGeometry).
 *
 * Immune to attached pouring sprues, heavy signet faces, or cathedral crowns because
 * it slices the mesh across the mid-band plane and finds the largest inscribed circle
 * inside the enclosed interior hole via exterior flood-fill!
 */
export function detectRingBore(geometry, forcedAxis = 'auto') {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const dims = [
    box.max.x - box.min.x,
    box.max.y - box.min.y,
    box.max.z - box.min.z,
  ];

  // Candidate axes to evaluate: if 'auto', try thinnest axis first, then all 3 and pick strongest circular bore
  let candidates;
  if (forcedAxis === 'x' || forcedAxis === 'y' || forcedAxis === 'z') {
    candidates = [forcedAxis];
  } else {
    const order = ['x', 'y', 'z'].sort((a, b) => {
      const idx = { x: 0, y: 1, z: 2 };
      return dims[idx[a]] - dims[idx[b]];
    });
    candidates = order;
  }

  const pos = geometry.getAttribute('position');
  const idx = geometry.getIndex();
  const triCount = Math.floor(idx ? idx.count / 3 : pos.count / 3);

  const getCoord = (vIdx, axisIdx) => {
    if (axisIdx === 0) return pos.getX(vIdx);
    if (axisIdx === 1) return pos.getY(vIdx);
    return pos.getZ(vIdx);
  };

  function analyzeAxis(axisName) {
    const basis = getBoreBasis(axisName);
    const minW = [box.min.x, box.min.y, box.min.z][basis.boreIdx];
    const maxW = [box.max.x, box.max.y, box.max.z][basis.boreIdx];
    const minU = [box.min.x, box.min.y, box.min.z][basis.uIdx];
    const maxU = [box.max.x, box.max.y, box.max.z][basis.uIdx];
    const minV = [box.min.x, box.min.y, box.min.z][basis.vIdx];
    const maxV = [box.max.x, box.max.y, box.max.z][basis.vIdx];

    const spanW = maxW - minW;
    const spanU = maxU - minU;
    const spanV = maxV - minV;
    const midW = 0.5 * (minW + maxW);

    if (spanW < 0.5 || spanU < 5 || spanV < 5) {
      return null;
    }

    // Build a 96x96 2D cross-section grid in (U, V) at the mid-band plane w = midW
    // Pad by 2 cells on all sides so exterior flood-fill always wraps around the entire outside
    const N = 96;
    const pad = 2;
    const usable = N - pad * 2 - 1;
    const spanMax = Math.max(spanU, spanV);
    const cellSize = spanMax / usable;
    const originU = minU - 0.5 * (spanMax - spanU) - pad * cellSize;
    const originV = minV - 0.5 * (spanMax - spanV) - pad * cellSize;

    const toGridU = (u) => (u - originU) / cellSize;
    const toGridV = (v) => (v - originV) / cellSize;

    const solid = new Uint8Array(N * N);

    // Slice triangles across 5 planes near mid-band so asymmetric shanks & coarse meshes seal cleanly
    const slicePlanes = [
      midW - spanW * 0.12,
      midW - spanW * 0.06,
      midW,
      midW + spanW * 0.06,
      midW + spanW * 0.12,
    ];
    const sliceMin = slicePlanes[0];
    const sliceMax = slicePlanes[slicePlanes.length - 1];
    const ptsU = [0, 0, 0];
    const ptsV = [0, 0, 0];
    const ptsW = [0, 0, 0];

    for (let t = 0; t < triCount; t++) {
      const i0 = idx ? idx.getX(t * 3) : t * 3;
      const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

      ptsW[0] = getCoord(i0, basis.boreIdx);
      ptsW[1] = getCoord(i1, basis.boreIdx);
      ptsW[2] = getCoord(i2, basis.boreIdx);

      const tMinW = Math.min(ptsW[0], ptsW[1], ptsW[2]);
      const tMaxW = Math.max(ptsW[0], ptsW[1], ptsW[2]);
      if (tMaxW < sliceMin || tMinW > sliceMax) continue;

      ptsU[0] = getCoord(i0, basis.uIdx);
      ptsU[1] = getCoord(i1, basis.uIdx);
      ptsU[2] = getCoord(i2, basis.uIdx);
      ptsV[0] = getCoord(i0, basis.vIdx);
      ptsV[1] = getCoord(i1, basis.vIdx);
      ptsV[2] = getCoord(i2, basis.vIdx);

      for (const wCut of slicePlanes) {
        if (tMinW > wCut || tMaxW < wCut) continue;
        const hitsU = [];
        const hitsV = [];
        for (let e = 0; e < 3; e++) {
          const a = e;
          const b = (e + 1) % 3;
          const wa = ptsW[a] - wCut;
          const wb = ptsW[b] - wCut;
          if ((wa <= 0 && wb >= 0) || (wa >= 0 && wb <= 0)) {
            const denom = wb - wa;
            if (Math.abs(denom) > 1e-8) {
              const frac = -wa / denom;
              if (frac >= 0 && frac <= 1) {
                hitsU.push(ptsU[a] + (ptsU[b] - ptsU[a]) * frac);
                hitsV.push(ptsV[a] + (ptsV[b] - ptsV[a]) * frac);
              }
            }
          }
        }
        if (hitsU.length >= 2) {
          rasterizeSegment(
            solid,
            N,
            toGridU(hitsU[0]),
            toGridV(hitsV[0]),
            toGridU(hitsU[1]),
            toGridV(hitsV[1])
          );
        }
      }
    }

    // Exterior BFS flood-fill from border
    const visited = new Uint8Array(N * N);
    const queue = new Int32Array(N * N);
    let qHead = 0;
    let qTail = 0;

    const push = (gx, gy) => {
      const k = gy * N + gx;
      if (!visited[k] && !solid[k]) {
        visited[k] = 1;
        queue[qTail++] = k;
      }
    };

    for (let i = 0; i < N; i++) {
      push(i, 0);
      push(i, N - 1);
      push(0, i);
      push(N - 1, i);
    }

    while (qHead < qTail) {
      const k = queue[qHead++];
      const gx = k % N;
      const gy = (k - gx) / N;
      if (gx > 0) push(gx - 1, gy);
      if (gx < N - 1) push(gx + 1, gy);
      if (gy > 0) push(gx, gy - 1);
      if (gy < N - 1) push(gx, gy + 1);
    }

    // Collect interior hole cells (not visited and not solid) and find largest connected hole component
    const holeLabel = new Int32Array(N * N);
    let bestCompCells = [];
    let compId = 0;

    for (let y = 1; y < N - 1; y++) {
      for (let x = 1; x < N - 1; x++) {
        const start = y * N + x;
        if (visited[start] || solid[start] || holeLabel[start]) continue;
        compId++;
        const cells = [];
        let h = 0;
        let tq = 0;
        holeLabel[start] = compId;
        queue[tq++] = start;
        while (h < tq) {
          const cur = queue[h++];
          cells.push(cur);
          const cx = cur % N;
          const cy = (cur - cx) / N;
          for (const [nx, ny] of [[cx - 1, cy], [cx + 1, cy], [cx, cy - 1], [cx, cy + 1]]) {
            if (nx <= 0 || nx >= N - 1 || ny <= 0 || ny >= N - 1) continue;
            const nk = ny * N + nx;
            if (!visited[nk] && !solid[nk] && !holeLabel[nk]) {
              holeLabel[nk] = compId;
              queue[tq++] = nk;
            }
          }
        }
        if (cells.length > bestCompCells.length) {
          bestCompCells = cells;
        }
      }
    }

    if (bestCompCells.length < 25) {
      return null;
    }

    // Compute exact inscribed circle center (max distance to any solid boundary pixel)
    const solidPts = [];
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (solid[y * N + x]) solidPts.push([x, y]);
      }
    }

    let bestDistSq = -1;
    let bestGx = 0;
    let bestGy = 0;
    for (const k of bestCompCells) {
      const gx = k % N;
      const gy = (k - gx) / N;
      let minD2 = Infinity;
      for (let s = 0; s < solidPts.length; s++) {
        const dx = gx - solidPts[s][0];
        const dy = gy - solidPts[s][1];
        const d2 = dx * dx + dy * dy;
        if (d2 < minD2) minD2 = d2;
      }
      if (minD2 > bestDistSq) {
        bestDistSq = minD2;
        bestGx = gx;
        bestGy = gy;
      }
    }

    const roughRadiusMm = Math.sqrt(bestDistSq) * cellSize;
    if (roughRadiusMm < 3.5) {
      return null;
    }

    let centerU = originU + bestGx * cellSize;
    let centerV = originV + bestGy * cellSize;

    // Verify (centerU, centerV) is a TRUE empty through-hole (not the solid filled interior of a pendant/coin!)
    const probeOrigin = new THREE.Vector3();
    const probeArr = [0, 0, 0];
    probeArr[basis.uIdx] = centerU;
    probeArr[basis.vIdx] = centerV;
    probeArr[basis.boreIdx] = minW - 5.0;
    probeOrigin.set(probeArr[0], probeArr[1], probeArr[2]);
    const probeMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    const probeMesh = new THREE.Mesh(geometry, probeMat);
    probeMesh.updateMatrixWorld(true);
    const probeRay = new THREE.Raycaster(probeOrigin, basis.boreVec.clone());
    const holeHits = probeRay.intersectObject(probeMesh, false);
    probeMat.dispose();
    if (holeHits.length > 0) {
      // Solid metal blocks the center -> this is a solid pendant/medallion, NOT a hollow ring bore!
      return null;
    }

    // Sub-millimeter refinement using actual vertices near the mid-band plane
    const bins = 36;
    const binMinR = new Float64Array(bins).fill(Infinity);
    const binU = new Float64Array(bins);
    const binV = new Float64Array(bins);
    const bandTol = Math.max(0.4, spanW * 0.28);

    for (let i = 0; i < pos.count; i++) {
      const wVal = getCoord(i, basis.boreIdx);
      if (Math.abs(wVal - midW) > bandTol) continue;
      const uVal = getCoord(i, basis.uIdx);
      const vVal = getCoord(i, basis.vIdx);
      const r = Math.hypot(uVal - centerU, vVal - centerV);
      if (r < roughRadiusMm * 0.55 || r > roughRadiusMm * 1.45) continue;
      const ang = Math.atan2(vVal - centerV, uVal - centerU);
      const bIdx = Math.floor(((ang + Math.PI) / (2 * Math.PI)) * bins) % bins;
      if (r < binMinR[bIdx]) {
        binMinR[bIdx] = r;
        binU[bIdx] = uVal;
        binV[bIdx] = vVal;
      }
    }

    // Refine center from opposite inner-bore samples if well-populated
    const validRadii = [];
    let sumU = 0;
    let sumV = 0;
    let pairCount = 0;
    for (let b = 0; b < bins; b++) {
      if (Number.isFinite(binMinR[b])) {
        validRadii.push(binMinR[b]);
        const opp = (b + bins / 2) % bins;
        if (Number.isFinite(binMinR[opp])) {
          sumU += 0.5 * (binU[b] + binU[opp]);
          sumV += 0.5 * (binV[b] + binV[opp]);
          pairCount++;
        }
      }
    }

    if (pairCount >= 8) {
      centerU = sumU / pairCount;
      centerV = sumV / pairCount;
    }

    // Recompute median inner radius around refined center
    const refinedRadii = [];
    for (let b = 0; b < bins; b++) {
      if (Number.isFinite(binMinR[b])) {
        refinedRadii.push(Math.hypot(binU[b] - centerU, binV[b] - centerV));
      }
    }
    refinedRadii.sort((a, b) => a - b);
    const innerRadiusMm =
      refinedRadii.length >= 8
        ? refinedRadii[Math.floor(refinedRadii.length * 0.5)]
        : roughRadiusMm;

    // Circularity score: how closely hole area matches pi * r^2
    const holeAreaMm2 = bestCompCells.length * cellSize * cellSize;
    const idealCircleArea = Math.PI * innerRadiusMm * innerRadiusMm;
    const circularity = Math.min(holeAreaMm2, idealCircleArea) / Math.max(holeAreaMm2, idealCircleArea, 1e-4);

    // Center in 3D STL coordinates
    const center3D = new THREE.Vector3();
    const cArr = [0, 0, 0];
    cArr[basis.uIdx] = centerU;
    cArr[basis.vIdx] = centerV;
    cArr[basis.boreIdx] = midW;
    center3D.set(cArr[0], cArr[1], cArr[2]);

    // Prefer realistic jewelry ring bores (6 mm to 28 mm diameter) and high circularity
    const diamMm = innerRadiusMm * 2;
    const sizeFit = diamMm >= 10 && diamMm <= 28 ? 1.25 : 0.7;
    const thinFit = spanW <= Math.min(spanU, spanV) * 1.05 ? 1.2 : 0.75;
    const score = circularity * sizeFit * thinFit * Math.min(1.0, validRadii.length / 24);

    return {
      detected: true,
      boreAxis: axisName,
      basis,
      center: center3D,
      centerU,
      centerV,
      midW,
      spanW,
      innerRadiusMm,
      innerDiameterMm: diamMm,
      circularity,
      score,
    };
  }

  let best = null;
  for (const ax of candidates) {
    const res = analyzeAxis(ax);
    if (res && (!best || res.score > best.score)) {
      best = res;
    }
  }

  if (best) return best;

  // Fallback when no enclosed ring hole is found (e.g. non-ring pendant/charm)
  const fallbackAxis = candidates[0];
  const basis = getBoreBasis(fallbackAxis);
  const center = box.getCenter(new THREE.Vector3());
  const spanW = dims[basis.boreIdx];
  const approxR = Math.max(5.0, Math.min(dims[basis.uIdx], dims[basis.vIdx]) * 0.36);

  return {
    detected: false,
    boreAxis: fallbackAxis,
    basis,
    center,
    centerU: [center.x, center.y, center.z][basis.uIdx],
    centerV: [center.x, center.y, center.z][basis.vIdx],
    midW: [center.x, center.y, center.z][basis.boreIdx],
    spanW,
    innerRadiusMm: approxR,
    innerDiameterMm: approxR * 2,
    circularity: 0,
    score: 0,
  };
}

/**
 * Applies Ring-Aware Cylindrical Mesh Deformation to a cloned BufferGeometry,
 * preserving exact mesh topology (watertightness) and fine surface details.
 *
 * Parameters:
 *  - boreInfo          : output of detectRingBore(geometry)
 *  - targetInnerDiamMm : desired inner diameter (mm, already including any shrinkage)
 *  - widthScalePct     : independent band width multiplier (60..160%)
 *  - wallDeltaMm       : radial wall thickness boost outward while keeping inner bore locked (-0.6..+2.0 mm)
 *  - bottomTaperPct    : narrows bottom 6 o'clock palm shank (0..50%) without touching top 12 o'clock
 *  - comfortFitMm      : rounds inner bore edges outward (0..0.8 mm)
 *  - draftDeg          : adds sand-casting draft taper away from mid parting plane (0..8 deg)
 *  - flipTopBottom     : reverses 12 o'clock / 6 o'clock direction if imported ring is upside-down
 */
export function deformRingGeometry(sourceGeometry, boreInfo, params = {}) {
  const {
    targetInnerDiamMm = boreInfo.innerDiameterMm,
    widthScalePct = 100,
    wallDeltaMm = 0,
    bottomTaperPct = 0,
    comfortFitMm = 0,
    draftDeg = 0,
    flipTopBottom = false,
  } = params;

  const geo = sourceGeometry.clone();
  const pos = geo.getAttribute('position');

  const { basis, centerU, centerV, midW, spanW, innerRadiusMm } = boreInfo;
  const targetR = Math.max(4.0, targetInnerDiamMm * 0.5);
  const deltaR = targetR - innerRadiusMm;
  const widthScale = clamp(widthScalePct / 100, 0.4, 2.5);
  const taperFrac = clamp(bottomTaperPct / 100, 0, 0.55);
  const draftTan = Math.tan((clamp(draftDeg, 0, 12) * Math.PI) / 180);
  const halfSpanW = Math.max(0.5, spanW * 0.5);
  const topSign = flipTopBottom ? -1 : 1;

  // Check if nothing changed (fast identity return)
  const isIdentity =
    Math.abs(deltaR) < 1e-4 &&
    Math.abs(widthScale - 1.0) < 1e-4 &&
    Math.abs(wallDeltaMm) < 1e-4 &&
    taperFrac < 1e-4 &&
    comfortFitMm < 1e-4 &&
    draftTan < 1e-5;

  if (isIdentity) {
    geo.userData.boreCenter = boreInfo.center.clone();
    geo.userData.boreRadius = boreInfo.innerRadiusMm;
    return geo;
  }

  const coords = [0, 0, 0];

  for (let i = 0; i < pos.count; i++) {
    coords[0] = pos.getX(i);
    coords[1] = pos.getY(i);
    coords[2] = pos.getZ(i);

    const du = coords[basis.uIdx] - centerU;
    const dv = coords[basis.vIdx] - centerV;
    const dw = coords[basis.boreIdx] - midW;

    const r = Math.hypot(du, dv);
    const invR = r > 1e-6 ? 1 / r : 0;
    const cosA = du * invR;
    const sinA = dv * invR;

    // 1. True ring size offset (radial shift keeps wall thickness constant!)
    let rNew = r + deltaR;

    // 2. Wall thickness boost (inner bore stays locked at targetR; outer surfaces expand outward)
    if (Math.abs(wallDeltaMm) > 1e-4) {
      const wallMask = smoothstep(innerRadiusMm + 0.15, innerRadiusMm + 1.35, r);
      rNew += wallDeltaMm * wallMask;
    }

    // 3. Band width scaling + Bottom Shank Taper along bore axis W
    let dwNew = dw * widthScale;
    if (taperFrac > 1e-4) {
      // s = 0 at bottom (6 o'clock), s = 1 at top (12 o'clock)
      const s = 0.5 * (1 + sinA * topSign);
      const taperMult = (1 - taperFrac) + taperFrac * Math.pow(s, 1.25);
      dwNew *= taperMult;
    }

    // 4. Comfort Fit (inner edge bevel): pushes vertices near inner bore outward near band edges
    const absNormW = clamp(Math.abs(dw) / halfSpanW, 0, 1);
    if (comfortFitMm > 1e-4) {
      const innerMask = smoothstep(innerRadiusMm + 1.15, innerRadiusMm + 0.12, r);
      rNew += comfortFitMm * Math.pow(absNormW, 2.0) * innerMask;
    }

    // 5. Sand-Casting Draft Taper: widens wall at parting plane (dw=0), narrows slightly toward edges
    if (draftTan > 1e-5) {
      const absDw = Math.abs(dwNew);
      const draftShift = Math.min(absDw * draftTan, 0.85);
      // Outer surfaces pull slightly inward; inner bore pulls slightly outward
      const outerMask = smoothstep(innerRadiusMm + 0.35, innerRadiusMm + 1.4, r);
      const innerMask = 1 - outerMask;
      rNew += draftShift * (0.55 * innerMask - 0.9 * outerMask);
    }

    // Prevent radial collapse through ring center
    rNew = Math.max(0.5, rNew);

    coords[basis.uIdx] = centerU + rNew * cosA;
    coords[basis.vIdx] = centerV + rNew * sinA;
    coords[basis.boreIdx] = midW + dwNew;

    pos.setXYZ(i, coords[0], coords[1], coords[2]);
  }

  pos.needsUpdate = true;

  // Re-center X/Y and ground min Z = 0
  geo.computeBoundingBox();
  const b = geo.boundingBox;
  const cx = 0.5 * (b.min.x + b.max.x);
  const cy = 0.5 * (b.min.y + b.max.y);
  const minZ = b.min.z;
  geo.translate(-cx, -cy, -minZ);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  geo.computeVertexNormals();

  geo.userData.boreCenter = new THREE.Vector3(
    boreInfo.center.x - cx,
    boreInfo.center.y - cy,
    boreInfo.center.z - minZ
  );
  geo.userData.boreRadius = targetR;

  return geo;
}

/**
 * Inspects an imported STL BufferGeometry (along with its detected `boreInfo`) to determine
 * whether the model ALREADY has a pouring sprue attached.
 *
 * - For rings (`boreInfo.detected === true`): checks radial outer extent across 36 angular bins
 *   around the finger-hole center. Plain rings (even heavy 8mm Signet or tall Cathedral crowns)
 *   stay within ~5.5 mm of the median outer shank radius, whereas sprued rings protrude >= 6.8 mm
 *   with a narrower stalk/neck cross-section along one side.
 * - For non-rings / pendants (`boreInfo.detected === false`): checks for a sustained narrow stalk
 *   (>= 8 mm long at < 48% of main body width) extending from either end of the longest axis.
 */
export function detectExistingSprue(geometry, boreInfo) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const pos = geometry.getAttribute('position');

  const axisLabelFromVec = (vec) => {
    const ax = Math.abs(vec.x);
    const ay = Math.abs(vec.y);
    const az = Math.abs(vec.z);
    if (az >= ax && az >= ay) return vec.z >= 0 ? '+Z' : '-Z';
    if (ay >= ax && ay >= az) return vec.y >= 0 ? '+Y' : '-Y';
    return vec.x >= 0 ? '+X' : '-X';
  };

  if (boreInfo && boreInfo.detected) {
    const { basis, centerU, centerV } = boreInfo;
    const bins = 36;
    const binMaxR = new Float64Array(bins).fill(0);

    const coords = [0, 0, 0];
    for (let i = 0; i < pos.count; i++) {
      coords[0] = pos.getX(i);
      coords[1] = pos.getY(i);
      coords[2] = pos.getZ(i);
      const du = coords[basis.uIdx] - centerU;
      const dv = coords[basis.vIdx] - centerV;
      const r = Math.hypot(du, dv);
      const ang = Math.atan2(dv, du);
      const bIdx = Math.floor(((ang + Math.PI) / (2 * Math.PI)) * bins) % bins;
      if (r > binMaxR[bIdx]) binMaxR[bIdx] = r;
    }

    const valid = [];
    let peakBin = 0;
    let peakR = 0;
    for (let b = 0; b < bins; b++) {
      if (binMaxR[b] > 0) {
        valid.push(binMaxR[b]);
        if (binMaxR[b] > peakR) {
          peakR = binMaxR[b];
          peakBin = b;
        }
      }
    }

    if (valid.length >= 12) {
      valid.sort((a, b) => a - b);
      // Lower-median (~40th percentile) represents the true normal side shank radius
      // even on heavy signet rings where the top half flares outward
      const shankOuterR = valid[Math.floor(valid.length * 0.4)];
      const protrusionMm = peakR - shankOuterR;

      if (protrusionMm >= 6.8) {
        const peakAng = ((peakBin + 0.5) / bins) * 2 * Math.PI - Math.PI;
        const dirU = Math.cos(peakAng);
        const dirV = Math.sin(peakAng);

        // Measure lateral neck width in the mid-stalk zone (25%..72% along protrusion beyond shank)
        const neckMinProj = shankOuterR + Math.max(2.0, protrusionMm * 0.25);
        const neckMaxProj = shankOuterR + protrusionMm * 0.72;
        let minLat = Infinity;
        let maxLat = -Infinity;
        let stalkVerts = 0;

        for (let i = 0; i < pos.count; i++) {
          coords[0] = pos.getX(i);
          coords[1] = pos.getY(i);
          coords[2] = pos.getZ(i);
          const du = coords[basis.uIdx] - centerU;
          const dv = coords[basis.vIdx] - centerV;
          const along = du * dirU + dv * dirV;
          if (along >= neckMinProj && along <= neckMaxProj) {
            const lat = -du * dirV + dv * dirU;
            if (lat < minLat) minLat = lat;
            if (lat > maxLat) maxLat = lat;
            stalkVerts++;
          }
        }

        const neckWidth = stalkVerts >= 6 ? maxLat - minLat : Infinity;
        // Genuine sprue stalk is noticeably narrower than the ring's outer diameter
        if (stalkVerts >= 6 && neckWidth < shankOuterR * 1.55) {
          const dir3D = new THREE.Vector3()
            .addScaledVector(basis.uVec, dirU)
            .addScaledVector(basis.vVec, dirV)
            .normalize();
          return {
            detected: true,
            lengthMm: protrusionMm,
            side: axisLabelFromVec(dir3D),
            reason: `Stalk extending ~${protrusionMm.toFixed(1)} mm on ${axisLabelFromVec(dir3D)}`,
          };
        }
      }
    }

    return { detected: false, lengthMm: 0, side: null, reason: null };
  }

  // Fallback for non-ring shapes (e.g., imported sprued pendants):
  // Inspect cross-sectional width profile along the longest bounding-box axis
  const dims = [
    box.max.x - box.min.x,
    box.max.y - box.min.y,
    box.max.z - box.min.z,
  ];
  const order = [0, 1, 2].sort((a, b) => dims[b] - dims[a]);
  const longIdx = order[0];
  const wideIdx = order[1];
  const spanLong = dims[longIdx];
  const spanWide = dims[wideIdx];

  if (spanLong >= 26 && spanWide >= 10) {
    const slices = 24;
    const minL = [box.min.x, box.min.y, box.min.z][longIdx];
    const sliceMinW = new Float64Array(slices).fill(Infinity);
    const sliceMaxW = new Float64Array(slices).fill(-Infinity);
    const coords = [0, 0, 0];

    for (let i = 0; i < pos.count; i++) {
      coords[0] = pos.getX(i);
      coords[1] = pos.getY(i);
      coords[2] = pos.getZ(i);
      const sIdx = clamp(Math.floor(((coords[longIdx] - minL) / spanLong) * slices), 0, slices - 1);
      const wVal = coords[wideIdx];
      if (wVal < sliceMinW[sIdx]) sliceMinW[sIdx] = wVal;
      if (wVal > sliceMaxW[sIdx]) sliceMaxW[sIdx] = wVal;
    }

    const widths = Array.from({ length: slices }, (_, k) =>
      Number.isFinite(sliceMinW[k]) ? sliceMaxW[k] - sliceMinW[k] : 0
    );
    const sliceLen = spanLong / slices;

    // Check both ends (low end = index 0 upward, high end = index slices-1 downward)
    // Handles both straight cones AND wide trumpet-cup Bell sprues (wide flat foot -> narrow waist < 44% -> main body)
    const checkEnd = (fromLow) => {
      const maxSteps = Math.floor(slices * 0.5);
      const endWidths = [];
      for (let step = 0; step < maxSteps; step++) {
        const k = fromLow ? step : slices - 1 - step;
        endWidths.push(widths[k]);
      }

      const tipW = endWidths[0];
      const nextW = endWidths[1];

      // Find the narrowest waist inside the first 40% of the model (at least 2 slices in from the tip)
      let waistIdx = -1;
      let minNeckW = Infinity;
      for (let step = 2; step < Math.min(endWidths.length, 10); step++) {
        const w = endWidths[step];
        if (w > 0.5 && w < minNeckW) {
          minNeckW = w;
          waistIdx = step;
        }
      }

      // Measure how far the sprue stalk (pouring cup + waisted neck) runs before expanding into the main body (> 70% spanWide)
      let stalkEndStep = 0;
      let narrowCount = 0;
      for (let step = 0; step < endWidths.length; step++) {
        const w = endWidths[step];
        if (w < spanWide * 0.45 && w > 0.5) {
          narrowCount++;
          stalkEndStep = step + 1;
        } else if (step <= 4 && w < spanWide * 0.72) {
          // Allow wide flared trumpet pouring cup at the tip (steps 0..4)
          stalkEndStep = step + 1;
        } else {
          break;
        }
      }

      const stalkLenMm = stalkEndStep * sliceLen;
      // Flat pouring cup is widest right at slice 0 (tipW >= nextW * 0.92) and flares noticeably wider than the waist
      const hasTrumpetCup =
        waistIdx >= 2 &&
        minNeckW < spanWide * 0.44 &&
        tipW >= nextW * 0.92 &&
        tipW > minNeckW * 1.18;

      if ((hasTrumpetCup && stalkLenMm >= 8.5 && narrowCount >= 2) || (stalkLenMm >= 11.5 && narrowCount >= 5)) {
        const dirVec = new THREE.Vector3();
        dirVec.setComponent(longIdx, fromLow ? -1 : 1);
        return {
          detected: true,
          lengthMm: stalkLenMm,
          side: axisLabelFromVec(dirVec),
          reason: `Stalk extending ~${stalkLenMm.toFixed(1)} mm on ${axisLabelFromVec(dirVec)}`,
        };
      }
      return null;
    };

    const lowHit = checkEnd(true);
    if (lowHit) return lowHit;
    const highHit = checkEnd(false);
    if (highHit) return highHit;
  }

  return { detected: false, lengthMm: 0, side: null, reason: null };
}
