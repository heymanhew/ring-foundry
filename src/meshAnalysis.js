import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';

const stlLoader = new STLLoader();

/**
 * Parses a binary or ASCII STL ArrayBuffer into a THREE.BufferGeometry.
 * Centers X/Y to 0 and places minimum Z on Z = 0 (build plate).
 */
export function parseStlArrayBuffer(buffer) {
  const geo = stlLoader.parse(buffer);
  geo.computeBoundingBox();

  const box = geo.boundingBox;
  const centerX = 0.5 * (box.min.x + box.max.x);
  const centerY = 0.5 * (box.min.y + box.max.y);
  const minZ = box.min.z;

  geo.translate(-centerX, -centerY, -minZ);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();

  if (!geo.getAttribute('normal')) {
    geo.computeVertexNormals();
  }
  return geo;
}

/**
 * Computes exact signed volume (mm^3 and cm^3), surface area (mm^2), triangle count, and dimensions.
 */
export function analyzeGeometry(geometry, scaleFactor = 1.0) {
  const pos = geometry.getAttribute('position');
  const idx = geometry.getIndex();
  const triCount = idx ? idx.count / 3 : pos.count / 3;

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const cb = new THREE.Vector3();
  const ab = new THREE.Vector3();

  let signedVolumeMm3 = 0;
  let areaMm2 = 0;

  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

    vA.fromBufferAttribute(pos, i0).multiplyScalar(scaleFactor);
    vB.fromBufferAttribute(pos, i1).multiplyScalar(scaleFactor);
    vC.fromBufferAttribute(pos, i2).multiplyScalar(scaleFactor);

    // Signed tetrahedron volume: vA . (vB x vC) / 6
    cb.crossVectors(vB, vC);
    signedVolumeMm3 += vA.dot(cb) / 6.0;

    // Triangle area: 0.5 * |(vB - vA) x (vC - vA)|
    ab.subVectors(vB, vA);
    cb.subVectors(vC, vA);
    areaMm2 += 0.5 * ab.cross(cb).length();
  }

  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const sizeX = (box.max.x - box.min.x) * scaleFactor;
  const sizeY = (box.max.y - box.min.y) * scaleFactor;
  const sizeZ = (box.max.z - box.min.z) * scaleFactor;

  const volumeMm3 = Math.abs(signedVolumeMm3);
  const volumeCm3 = volumeMm3 / 1000.0;

  return {
    triangleCount: Math.round(triCount),
    signedVolumeMm3,
    volumeMm3,
    volumeCm3,
    surfaceAreaMm2: areaMm2,
    sizeX,
    sizeY,
    sizeZ,
    invertedNormals: signedVolumeMm3 < 0,
  };
}

/**
 * Audits a mesh for sand-casting undercuts relative to a pull axis ('z' | 'y' | 'x')
 * and a parting plane coordinate along that axis (either single-sided Z=0 or symmetric 2-part cope/drag).
 */
export function auditMeshUndercuts(geometry, options = {}) {
  const {
    pullAxis = 'z',
    partingCoord = null, // null => mid-plane of bounding box
    singleSided = false, // true => entire pattern pulls along +axis from flat back at minCoord
    toleranceDeg = 1.2,
  } = options;

  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const axIdx = pullAxis === 'x' ? 0 : pullAxis === 'y' ? 1 : 2;
  const minC = [box.min.x, box.min.y, box.min.z][axIdx];
  const maxC = [box.max.x, box.max.y, box.max.z][axIdx];
  const splitCoord = partingCoord !== null ? partingCoord : singleSided ? minC : 0.5 * (minC + maxC);

  const pos = geometry.getAttribute('position');
  const idx = geometry.getIndex();
  const triCount = Math.floor(idx ? idx.count / 3 : pos.count / 3);

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const n = new THREE.Vector3();

  const negThresh = -Math.sin((toleranceDeg * Math.PI) / 180);
  const posThresh = Math.sin((toleranceDeg * Math.PI) / 180);

  let totalArea = 0;
  let undercutArea = 0;
  let verticalArea = 0;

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
    const area = 0.5 * n.length();
    if (area < 1e-8) continue;
    n.normalize();

    const cAxis =
      axIdx === 0
        ? (vA.x + vB.x + vC.x) / 3
        : axIdx === 1
          ? (vA.y + vB.y + vC.y) / 3
          : (vA.z + vB.z + vC.z) / 3;

    // Ignore faces lying right on the parting plane itself
    if (Math.abs(cAxis - splitCoord) < 0.08) continue;

    const pullSign = singleSided ? 1 : cAxis >= splitCoord ? 1 : -1;
    const nAxis = axIdx === 0 ? n.x : axIdx === 1 ? n.y : n.z;
    const d = nAxis * pullSign;

    totalArea += area;
    if (d < negThresh) undercutArea += area;
    else if (d < posThresh) verticalArea += area;
  }

  return {
    undercutPct: totalArea > 0 ? (undercutArea / totalArea) * 100 : 0,
    verticalPct: totalArea > 0 ? (verticalArea / totalArea) * 100 : 0,
    cleanRelease: totalArea > 0 ? undercutArea / totalArea < 0.005 : true,
  };
}

/**
 * Exports a BufferGeometry directly to a standard Binary STL ArrayBuffer (in millimeters).
 * Optionally applies a uniform scale factor and re-grounds min Z to 0.
 */
export function exportGeometryToBinaryStl(geometry, options = {}) {
  const { scale = 1.0, headerText = 'Ring Foundry Studio - Sand Casting Pattern (mm)' } = options;

  const pos = geometry.getAttribute('position');
  const idx = geometry.getIndex();
  const triCount = Math.floor(idx ? idx.count / 3 : pos.count / 3);

  // Compute minZ after scaling so exported STL rests cleanly on Z = 0
  geometry.computeBoundingBox();
  const zOffset = -geometry.boundingBox.min.z * scale;

  const byteLength = 84 + triCount * 50;
  const buffer = new ArrayBuffer(byteLength);
  const view = new DataView(buffer);

  // 80-byte ASCII header
  const encoder = new TextEncoder();
  const headerBytes = encoder.encode(headerText.slice(0, 79));
  for (let i = 0; i < 80; i++) {
    view.setUint8(i, i < headerBytes.length ? headerBytes[i] : 32);
  }

  // uint32 triangle count (little-endian)
  view.setUint32(80, triCount, true);

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const normal = new THREE.Vector3();

  let offset = 84;
  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;

    vA.fromBufferAttribute(pos, i0).multiplyScalar(scale);
    vB.fromBufferAttribute(pos, i1).multiplyScalar(scale);
    vC.fromBufferAttribute(pos, i2).multiplyScalar(scale);

    vA.z += zOffset;
    vB.z += zOffset;
    vC.z += zOffset;

    ab.subVectors(vB, vA);
    ac.subVectors(vC, vA);
    normal.crossVectors(ab, ac);
    if (normal.lengthSq() > 1e-18) {
      normal.normalize();
    } else {
      normal.set(0, 0, 1);
    }

    // Normal
    view.setFloat32(offset, normal.x, true); offset += 4;
    view.setFloat32(offset, normal.y, true); offset += 4;
    view.setFloat32(offset, normal.z, true); offset += 4;

    // Vertex 1
    view.setFloat32(offset, vA.x, true); offset += 4;
    view.setFloat32(offset, vA.y, true); offset += 4;
    view.setFloat32(offset, vA.z, true); offset += 4;

    // Vertex 2
    view.setFloat32(offset, vB.x, true); offset += 4;
    view.setFloat32(offset, vB.y, true); offset += 4;
    view.setFloat32(offset, vB.z, true); offset += 4;

    // Vertex 3
    view.setFloat32(offset, vC.x, true); offset += 4;
    view.setFloat32(offset, vC.y, true); offset += 4;
    view.setFloat32(offset, vC.z, true); offset += 4;

    // Attribute byte count = 0
    view.setUint16(offset, 0, true); offset += 2;
  }

  return buffer;
}

export function triggerBinaryDownload(arrayBuffer, filename) {
  const blob = new Blob([arrayBuffer], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
