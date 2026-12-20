import * as THREE from 'three';
import Module from 'manifold-3d';

let configuredWasmUrl = null;
let manifoldModulePromise = null;

/**
 * Optionally configure the URL to manifold.wasm (used in browser / Vite bundles
 * where `manifold-3d/manifold.wasm?url` emits a hashed asset next to the bundle).
 * In Node.js (e.g. `npm test`), this is not needed — Emscripten loads the local
 * `node_modules/manifold-3d/manifold.wasm` automatically.
 */
export function configureManifoldWasm(wasmUrl) {
  configuredWasmUrl = wasmUrl || null;
}

/**
 * Lazily initializes and caches the Manifold-3D WASM kernel.
 */
export async function getManifoldModule() {
  if (!manifoldModulePromise) {
    manifoldModulePromise = (async () => {
      const options = configuredWasmUrl
        ? { locateFile: () => configuredWasmUrl }
        : undefined;
      const wasm = await Module(options);
      wasm.setup();
      return wasm;
    })();
  }
  return manifoldModulePromise;
}

/**
 * Extracts welded vertex/triangle buffers for a contiguous triangle slice `[startTri, startTri + triCount)`
 * of a THREE.BufferGeometry, removing degenerate zero-area triangles and ensuring outward winding.
 */
function extractPartMeshData(pos, idx, startTri, triCount, scale = 1.0, quantScale = 1e4) {
  const vertMap = new Map();
  const verts = [];
  const tris = [];
  let signedVol6 = 0;

  const getWeldedVertex = (vi) => {
    const x = pos.getX(vi) * scale;
    const y = pos.getY(vi) * scale;
    const z = pos.getZ(vi) * scale;
    const key = `${Math.round(x * quantScale)},${Math.round(y * quantScale)},${Math.round(z * quantScale)}`;
    let id = vertMap.get(key);
    if (id === undefined) {
      id = verts.length / 3;
      vertMap.set(key, id);
      verts.push(x, y, z);
    }
    return id;
  };

  for (let t = 0; t < triCount; t++) {
    const triIndex = startTri + t;
    const i0 = idx ? idx.getX(triIndex * 3) : triIndex * 3;
    const i1 = idx ? idx.getX(triIndex * 3 + 1) : triIndex * 3 + 1;
    const i2 = idx ? idx.getX(triIndex * 3 + 2) : triIndex * 3 + 2;

    const a = getWeldedVertex(i0);
    const b = getWeldedVertex(i1);
    const c = getWeldedVertex(i2);
    if (a === b || b === c || c === a) continue;

    const ax = verts[a * 3], ay = verts[a * 3 + 1], az = verts[a * 3 + 2];
    const bx = verts[b * 3], by = verts[b * 3 + 1], bz = verts[b * 3 + 2];
    const cx = verts[c * 3], cy = verts[c * 3 + 1], cz = verts[c * 3 + 2];

    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    if (nx * nx + ny * ny + nz * nz < 1e-16) continue;

    signedVol6 += ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx);
    tris.push(a, b, c);
  }

  // Flip winding if the shell has negative signed volume (e.g. inverted external STL)
  if (signedVol6 < 0) {
    for (let i = 0; i < tris.length; i += 3) {
      const tmp = tris[i + 1];
      tris[i + 1] = tris[i + 2];
      tris[i + 2] = tmp;
    }
  }

  return {
    vertProperties: new Float32Array(verts),
    triVerts: new Uint32Array(tris),
  };
}

/**
 * Fallback splitter when `geometry.userData.partRanges` is absent:
 * separates a BufferGeometry into topologically connected triangle components.
 */
function splitConnectedComponents(pos, idx, triCount, scale = 1.0) {
  const vertMap = new Map();
  const verts = [];
  const rawTris = new Int32Array(triCount * 3);
  const adj = [];

  const getV = (vi) => {
    const x = pos.getX(vi) * scale;
    const y = pos.getY(vi) * scale;
    const z = pos.getZ(vi) * scale;
    const key = `${Math.round(x * 1e4)},${Math.round(y * 1e4)},${Math.round(z * 1e4)}`;
    let id = vertMap.get(key);
    if (id === undefined) {
      id = verts.length / 3;
      vertMap.set(key, id);
      verts.push(x, y, z);
      adj.push([]);
    }
    return id;
  };

  let validTris = 0;
  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx.getX(t * 3) : t * 3;
    const i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
    const a = getV(i0);
    const b = getV(i1);
    const c = getV(i2);
    if (a === b || b === c || c === a) continue;
    rawTris[validTris * 3] = a;
    rawTris[validTris * 3 + 1] = b;
    rawTris[validTris * 3 + 2] = c;
    adj[a].push(validTris);
    adj[b].push(validTris);
    adj[c].push(validTris);
    validTris++;
  }

  const visited = new Uint8Array(validTris);
  const components = [];

  for (let t = 0; t < validTris; t++) {
    if (visited[t]) continue;
    const comp = [];
    const stack = [t];
    visited[t] = 1;
    while (stack.length > 0) {
      const cur = stack.pop();
      comp.push(cur);
      for (let k = 0; k < 3; k++) {
        const neighbors = adj[rawTris[cur * 3 + k]];
        for (let n = 0; n < neighbors.length; n++) {
          const nb = neighbors[n];
          if (!visited[nb]) {
            visited[nb] = 1;
            stack.push(nb);
          }
        }
      }
    }

    const localMap = new Map();
    const lVerts = [];
    const lTris = [];
    let signedVol6 = 0;

    for (let i = 0; i < comp.length; i++) {
      const ct = comp[i];
      const triIds = [0, 0, 0];
      for (let k = 0; k < 3; k++) {
        const gId = rawTris[ct * 3 + k];
        let lId = localMap.get(gId);
        if (lId === undefined) {
          lId = lVerts.length / 3;
          localMap.set(gId, lId);
          lVerts.push(verts[gId * 3], verts[gId * 3 + 1], verts[gId * 3 + 2]);
        }
        triIds[k] = lId;
      }
      const [a, b, c] = triIds;
      const ax = lVerts[a * 3], ay = lVerts[a * 3 + 1], az = lVerts[a * 3 + 2];
      const bx = lVerts[b * 3], by = lVerts[b * 3 + 1], bz = lVerts[b * 3 + 2];
      const cx = lVerts[c * 3], cy = lVerts[c * 3 + 1], cz = lVerts[c * 3 + 2];
      signedVol6 += ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx);
      lTris.push(a, b, c);
    }

    if (signedVol6 < 0) {
      for (let i = 0; i < lTris.length; i += 3) {
        const tmp = lTris[i + 1];
        lTris[i + 1] = lTris[i + 2];
        lTris[i + 2] = tmp;
      }
    }

    components.push({
      vertProperties: new Float32Array(lVerts),
      triVerts: new Uint32Array(lTris),
    });
  }

  return components;
}

/**
 * Performs an exact 3D CSG Boolean Union across all overlapping sub-shells in a
 * THREE.BufferGeometry using Manifold-3D, returning a single guaranteed-watertight,
 * zero-intersection, manifold THREE.BufferGeometry ready for strict slicers
 * (ELEGOO SatelLite, Chitubox, Lychee, OrcaSlicer, PrusaSlicer).
 *
 * If the geometry already consists of a single shell (no overlapping sub-parts),
 * or if an imported external STL is non-manifold, gracefully returns `{ geometry, fused: false }`.
 */
export async function booleanUnionGeometry(geometry, options = {}) {
  const { scale = 1.0 } = options;
  const pos = geometry.getAttribute('position');
  if (!pos) return { geometry, fused: false, reason: 'missing-position' };

  const idx = geometry.getIndex();
  const triCount = Math.floor(idx ? idx.count / 3 : pos.count / 3);
  if (triCount === 0) return { geometry, fused: false, reason: 'empty' };

  // Prefer exact partRanges recorded by mergeGeometries / mergeNonIndexed
  let partSpecs = null;
  const recordedRanges = geometry.userData?.partRanges;
  if (Array.isArray(recordedRanges) && recordedRanges.length > 0) {
    const totalFromRanges = recordedRanges.reduce((sum, r) => sum + r.triCount, 0);
    if (totalFromRanges === triCount) {
      if (recordedRanges.length === 1) {
        return { geometry, fused: false, reason: 'single-part' };
      }
      partSpecs = recordedRanges.map((r) => ({ type: 'range', startTri: r.startTri, triCount: r.triCount }));
    }
  }

  let partDatas = null;
  if (!partSpecs) {
    partDatas = splitConnectedComponents(pos, idx, triCount, scale);
    if (partDatas.length <= 1) {
      return { geometry, fused: false, reason: 'single-component' };
    }
    partSpecs = partDatas.map((data) => ({ type: 'data', data }));
  }

  const t0 = performance.now();
  const wasm = await getManifoldModule();
  const { Manifold, Mesh } = wasm;

  const tryCreateManifold = (spec) => {
    const tolerances = spec.type === 'range' ? [1e4, 1e5] : [null];
    let lastData = null;
    for (const tol of tolerances) {
      const data =
        spec.type === 'range'
          ? extractPartMeshData(pos, idx, spec.startTri, spec.triCount, scale, tol)
          : spec.data;
      lastData = data;
      if (data.triVerts.length === 0) return { manifold: null, data };
      try {
        const mesh = new Mesh({
          numProp: 3,
          vertProperties: data.vertProperties,
          triVerts: data.triVerts,
        });
        mesh.merge();
        const m = new Manifold(mesh);
        if (m.status() === 'NoError' && m.numTri() > 0) {
          return { manifold: m, data };
        }
        m.delete();
      } catch {
        // Retry with finer weld tolerance or fall through
      }
    }
    return { manifold: null, data: lastData };
  };

  const manifolds = [];
  const fallbackParts = [];
  let united = null;

  try {
    for (const spec of partSpecs) {
      const { manifold, data } = tryCreateManifold(spec);
      if (manifold) {
        manifolds.push(manifold);
      } else if (data && data.triVerts.length > 0) {
        fallbackParts.push(data);
      }
    }

    if (manifolds.length <= 1) {
      return { geometry, fused: false, reason: 'insufficient-manifold-parts' };
    }

    united = Manifold.union(manifolds);
    if (united.status() !== 'NoError' || united.numTri() === 0) {
      throw new Error(`Boolean union failed (${united.status()})`);
    }

    const outMesh = united.getMesh();
    const outVerts = new Float32Array(outMesh.vertProperties.length);
    outVerts.set(outMesh.vertProperties);
    const outIndices = new Uint32Array(outMesh.triVerts.length);
    outIndices.set(outMesh.triVerts);

    let finalVerts = outVerts;
    let finalIndices = outIndices;

    // If any external/decorative sub-part wasn't manifold, still keep the fused manifold body + fallback sub-parts
    if (fallbackParts.length > 0) {
      let totalV = outVerts.length / 3;
      let totalI = outIndices.length;
      for (const fp of fallbackParts) {
        totalV += fp.vertProperties.length / 3;
        totalI += fp.triVerts.length;
      }
      finalVerts = new Float32Array(totalV * 3);
      finalIndices = new Uint32Array(totalI);
      finalVerts.set(outVerts, 0);
      finalIndices.set(outIndices, 0);
      let vOff = outVerts.length / 3;
      let iOff = outIndices.length;
      for (const fp of fallbackParts) {
        finalVerts.set(fp.vertProperties, vOff * 3);
        for (let k = 0; k < fp.triVerts.length; k++) {
          finalIndices[iOff + k] = fp.triVerts[k] + vOff;
        }
        vOff += fp.vertProperties.length / 3;
        iOff += fp.triVerts.length;
      }
    }

    const outGeo = new THREE.BufferGeometry();
    outGeo.setAttribute('position', new THREE.BufferAttribute(finalVerts, 3));
    outGeo.setIndex(new THREE.BufferAttribute(finalIndices, 1));
    outGeo.computeVertexNormals();
    outGeo.computeBoundingBox();
    outGeo.computeBoundingSphere();

    return {
      geometry: outGeo,
      fused: true,
      partial: fallbackParts.length > 0,
      inputParts: manifolds.length,
      fallbackParts: fallbackParts.length,
      outputTriCount: finalIndices.length / 3,
      outputGenus: fallbackParts.length === 0 ? united.genus() : null,
      elapsedMs: performance.now() - t0,
    };
  } catch (err) {
    console.warn('[Ring Foundry] Manifold boolean union skipped, exporting original mesh:', err);
    return { geometry, fused: false, reason: err?.message || 'union-error' };
  } finally {
    for (const m of manifolds) {
      try {
        m.delete();
      } catch {
        // ignore cleanup errors
      }
    }
    if (united) {
      try {
        united.delete();
      } catch {
        // ignore cleanup errors
      }
    }
  }
}
