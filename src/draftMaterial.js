import * as THREE from 'three';

/**
 * Creates a custom ShaderMaterial for sand-casting draft angle / undercut visualization.
 *
 * Given a local pull axis (e.g. Z = (0,0,1)) and a parting plane coordinate along that axis:
 *  - For faces above the parting plane (cope half): pull direction is +axis.
 *    dot(normal, +axis) > sin(minDraft) => GREEN (clean release)
 *    abs(dot) <= sin(minDraft)          => AMBER (vertical wall / low draft)
 *    dot(normal, +axis) < -sin(minDraft)=> RED   (undercut — will tear sand!)
 *  - For faces below the parting plane (drag half): pull direction is -axis (symmetric cope/drag!).
 */
export function createDraftAnalysisMaterial({
  pullAxis = new THREE.Vector3(0, 0, 1),
  partingPlaneCoord = 0,
  minDraftDeg = 1.5,
  clippingPlanes = [],
} = {}) {
  const mat = new THREE.ShaderMaterial({
    clipping: true,
    clippingPlanes,
    side: THREE.DoubleSide,
    uniforms: {
      uPullAxis: { value: pullAxis.clone().normalize() },
      uPartingCoord: { value: partingPlaneCoord },
      uMinSin: { value: Math.sin((minDraftDeg * Math.PI) / 180) },
      uLightDir1: { value: new THREE.Vector3(0.55, 0.75, 0.35).normalize() },
      uLightDir2: { value: new THREE.Vector3(-0.6, -0.3, 0.7).normalize() },
    },
    vertexShader: /* glsl */ `
      #include <clipping_planes_pars_vertex>
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldNormal;

      void main() {
        vLocalPos = position;
        vLocalNormal = normalize(normal);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <clipping_planes_pars_fragment>
      uniform vec3 uPullAxis;
      uniform float uPartingCoord;
      uniform float uMinSin;
      uniform vec3 uLightDir1;
      uniform vec3 uLightDir2;

      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldNormal;

      void main() {
        #include <clipping_planes_fragment>

        // Compute true geometric triangle face normal (avoids smoothed-normal bleed across sharp 90° parting edges)
        vec3 geoN = cross(dFdx(vLocalPos), dFdy(vLocalPos));
        vec3 n = length(geoN) > 1e-8 ? normalize(geoN) : normalize(vLocalNormal);
        if (!gl_FrontFacing) n = -n;

        float coord = dot(vLocalPos, uPullAxis);
        // Symmetric two-part flask: above parting plane pulls along +uPullAxis, below along -uPullAxis
        float sideSign = coord >= (uPartingCoord - 0.02) ? 1.0 : -1.0;
        float draftDot = dot(n, uPullAxis * sideSign);

        vec3 goodColor = vec3(0.18, 0.72, 0.45);     // Emerald: clean positive draft
        vec3 warnColor = vec3(0.95, 0.68, 0.16);     // Amber: vertical / near-0 draft
        vec3 badColor  = vec3(0.88, 0.24, 0.24);     // Crimson: undercut!

        vec3 baseColor;
        if (draftDot >= uMinSin) {
          float t = clamp((draftDot - uMinSin) / 0.18, 0.0, 1.0);
          baseColor = mix(vec3(0.45, 0.78, 0.34), goodColor, t);
        } else if (draftDot >= -uMinSin) {
          float t = (draftDot + uMinSin) / max(0.0001, 2.0 * uMinSin);
          baseColor = mix(badColor, warnColor, smoothstep(0.0, 0.35, t));
        } else {
          baseColor = badColor;
        }

        // Subtle parting-line highlight band
        float distToParting = abs(coord - uPartingCoord);
        if (distToParting < 0.14) {
          baseColor = mix(baseColor, vec3(1.0, 0.96, 0.85), 0.55);
        }

        vec3 wn = normalize(vWorldNormal);
        if (!gl_FrontFacing) wn = -wn;
        float diff1 = max(dot(wn, uLightDir1), 0.0);
        float diff2 = max(dot(wn, uLightDir2), 0.0);
        float lit = 0.38 + 0.55 * diff1 + 0.22 * diff2;

        gl_FragColor = vec4(baseColor * lit, 1.0);
      }
    `,
  });

  return mat;
}
