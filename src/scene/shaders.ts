import * as THREE from 'three';

// ============================================================================
// 1. REALISTIC RAYLEIGH + MIE PLANETARY ATMOSPHERIC SCATTERING SHADERS
// ============================================================================

export interface AtmosphereShaderUniforms {
  uSunDir: { value: THREE.Vector3 };
  uPlanetCenter: { value: THREE.Vector3 };
  uPlanetRadius: { value: number };
  uAtmoRadius: { value: number };
  uRayleighColor: { value: THREE.Color };
  uSunsetColor: { value: THREE.Color };
  uIntensity: { value: number };
}

export interface PlanetaryAtmosphereMeshes {
  haloMesh: THREE.Mesh;
  surfaceHazeMesh: THREE.Mesh;
  uniforms: AtmosphereShaderUniforms;
}

const ATMO_HALO_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`;

const ATMO_HALO_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunDir;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform float uAtmoRadius;
  uniform vec3 uRayleighColor;
  uniform vec3 uSunsetColor;
  uniform float uIntensity;

  varying vec3 vWorldPos;

  vec2 raySphereIntersect(vec3 ro, vec3 rd, vec3 center, float radius) {
    // Numerically stable closest-approach intersection (no b^2 - c cancellation at interplanetary distances!)
    vec3 oc = center - ro;
    float proj = dot(oc, rd);
    vec3 perp = oc - rd * proj;
    float d2 = dot(perp, perp);
    float r2 = radius * radius;
    if (d2 > r2) return vec2(-1.0);
    float halfChord = sqrt(max(0.0, r2 - d2));
    return vec2(proj - halfChord, proj + halfChord);
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorldPos - cameraPosition);

    vec2 atmoHit = raySphereIntersect(ro, rd, uPlanetCenter, uAtmoRadius);
    if (atmoHit.y <= 0.0) discard;

    float tStart = max(0.0, atmoHit.x);
    float tEnd = atmoHit.y;

    // Clip ray if it hits the solid planet body
    vec2 planetHit = raySphereIntersect(ro, rd, uPlanetCenter, uPlanetRadius * 0.9992);
    bool hitsPlanet = planetHit.x > 0.0;
    if (hitsPlanet) {
      tEnd = min(tEnd, planetHit.x);
    }

    float pathLen = max(0.0, tEnd - tStart);
    if (pathLen <= 0.0001) discard;

    float atmoThick = max(0.0001, uAtmoRadius - uPlanetRadius);
    float scaleHeight = atmoThick * 0.24;

    // 8-step physical optical depth & Rayleigh/Mie in-scattering integration
    const int STEPS = 8;
    float dt = pathLen / float(STEPS);
    float cosTheta = dot(rd, normalize(uSunDir));
    float rayleighPhase = 0.75 * (1.0 + cosTheta * cosTheta);
    float g = 0.76;
    float miePhase = (1.0 - g * g) / (4.0 * 3.14159 * pow(max(0.05, 1.0 + g * g - 2.0 * g * cosTheta), 1.5));

    vec3 accumLight = vec3(0.0);
    float opticalDepth = 0.0;

    for (int i = 0; i < STEPS; i++) {
      float t = tStart + (float(i) + 0.5) * dt;
      vec3 p = ro + rd * t;
      vec3 up = p - uPlanetCenter;
      float r = length(up);
      vec3 normalP = up / max(0.0001, r);

      float h = max(0.0, r - uPlanetRadius);
      float density = exp(-h / scaleHeight);
      float stepDepth = density * (dt / atmoThick);
      opticalDepth += stepDepth;

      // Sun illumination across day, orange/blue twilight terminator, and dark nightside
      float sunDot = dot(normalP, normalize(uSunDir));
      float dayFactor = smoothstep(-0.22, 0.28, sunDot);
      float twilightBand = exp(-pow((sunDot - 0.02) / 0.22, 2.0));

      vec3 scatterColor = mix(uRayleighColor, uSunsetColor, twilightBand * 0.72);
      vec3 mieColor = mix(vec3(1.0, 0.95, 0.88), uSunsetColor, twilightBand * 0.65);

      float selfAtten = exp(-opticalDepth * 0.65);
      vec3 inScatter =
        scatterColor * rayleighPhase * 0.88 +
        mieColor * miePhase * 0.42 * (0.35 + 0.65 * twilightBand);

      accumLight += inScatter * stepDepth * dayFactor * selfAtten;
    }

    // Soft outer edge fade & rich crisp limb bloom
    vec3 col = accumLight * uIntensity * 2.4;
    // Tone-map bright Mie/horizon peaks smoothly without harsh clipping
    col = 1.0 - exp(-col * 1.15);

    float alpha = clamp(length(col) * 1.25, 0.0, 1.0);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`;

const ATMO_SURFACE_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`;

const ATMO_SURFACE_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunDir;
  uniform vec3 uRayleighColor;
  uniform vec3 uSunsetColor;
  uniform float uIntensity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.1);

    float sunDot = dot(N, L);
    float dayMask = smoothstep(-0.18, 0.24, sunDot);
    float terminator = exp(-pow((sunDot - 0.03) / 0.20, 2.0));

    // Aerial perspective scattering intensifies toward planet horizon & shifts warm at terminator
    vec3 scatter = mix(uRayleighColor, uSunsetColor, terminator * 0.68);
    float haze = (0.06 + 0.94 * fresnel) * dayMask * uIntensity * 0.72;
    vec3 col = scatter * haze;

    float alpha = clamp(haze * 0.92, 0.0, 0.85);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`;

export function createPlanetaryAtmosphere(params: {
  atmoScale: number;
  rayleighHex: number;
  sunsetHex: number;
  intensity: number;
}): PlanetaryAtmosphereMeshes {
  const uniforms: AtmosphereShaderUniforms = {
    uSunDir: { value: new THREE.Vector3(1, 0, 0) },
    uPlanetCenter: { value: new THREE.Vector3(0, 0, 0) },
    uPlanetRadius: { value: 1 },
    uAtmoRadius: { value: params.atmoScale },
    uRayleighColor: { value: new THREE.Color(params.rayleighHex) },
    uSunsetColor: { value: new THREE.Color(params.sunsetHex) },
    uIntensity: { value: params.intensity },
  };

  const haloMat = new THREE.ShaderMaterial({
    vertexShader: ATMO_HALO_VERT,
    fragmentShader: ATMO_HALO_FRAG,
    uniforms: uniforms as unknown as Record<string, THREE.IUniform>,
    side: THREE.BackSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const surfaceMat = new THREE.ShaderMaterial({
    vertexShader: ATMO_SURFACE_VERT,
    fragmentShader: ATMO_SURFACE_FRAG,
    uniforms: uniforms as unknown as Record<string, THREE.IUniform>,
    side: THREE.FrontSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const haloMesh = new THREE.Mesh(new THREE.SphereGeometry(params.atmoScale, 96, 64), haloMat);
  const surfaceHazeMesh = new THREE.Mesh(new THREE.SphereGeometry(1.0035, 96, 64), surfaceMat);

  return { haloMesh, surfaceHazeMesh, uniforms };
}

export interface JupiterAtmosphereMeshes {
  cloudDeckMesh: THREE.Mesh;
  limbHaloMesh: THREE.Mesh;
  uniforms: {
    uMap: { value: THREE.Texture };
    uSunDir: { value: THREE.Vector3 };
    uPlanetCenter: { value: THREE.Vector3 };
    uPlanetRadius: { value: number };
    uAtmoRadius: { value: number };
    uRotY: { value: number };
    uTime: { value: number };
  };
}

const JUPITER_CLOUD_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`;

const JUPITER_CLOUD_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uMap;
  uniform vec3 uSunDir;
  uniform float uTime;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;
  varying vec2 vUv;

  float jHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float jNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = jHash(i);
    float b = jHash(i + vec2(1.0, 0.0));
    float c = jHash(i + vec2(0.0, 1.0));
    float d = jHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float ndotl = dot(N, L);
    float lat = asin(clamp(vLocalDir.y, -1.0, 1.0)); // [-pi/2, +pi/2]
    float absLat = abs(lat) / 1.5707963;

    // Differential zonal wind profile (equatorial super-rotation vs alternating jet streams)
    float jetProfile = sin(lat * 18.0) * 0.45 + cos(lat * 9.0) * 0.35 + exp(-pow(absLat / 0.22, 2.0)) * 0.9;
    float shearDrift = jetProfile * uTime * 0.00018;

    // Subtle turbulent Kelvin-Helmholtz eddy curl between adjacent belts and zones
    float eddy = (jNoise(vec2(vUv.x * 28.0 + shearDrift * 12.0, vUv.y * 44.0)) - 0.5) * 0.0022;
    vec2 baseUv = vec2(fract(vUv.x + shearDrift), clamp(vUv.y + eddy, 0.002, 0.998));

    // Sample upper bright ammonia cloud tops & slightly deeper ammonium-hydrosulfide cloud deck!
    // Grazing view angles look slightly oblique through the upper translucent cloud layer (depth parallax!)
    float parallax = (1.0 - ndotv) * 0.0032;
    vec3 upperDeck = texture2D(uMap, baseUv).rgb;
    vec3 deepDeck = texture2D(uMap, vec2(fract(baseUv.x + parallax * sign(jetProfile + 0.01)), clamp(baseUv.y + parallax * 0.35, 0.002, 0.998))).rgb;

    // Higher luminance bands (cream/white ammonia zones) sit physically higher in the troposphere than dark russet belts
    float zoneHeight = smoothstep(0.32, 0.78, dot(upperDeck, vec3(0.33, 0.52, 0.15)));
    vec3 cloudAlbedo = mix(deepDeck * vec3(1.04, 0.94, 0.86), upperDeck * vec3(1.04, 1.03, 1.01), 0.42 + 0.46 * zoneHeight);

    // Subtle latitude-averaged band color for smooth atmospheric scattering & upper haze coupling
    vec3 bandAvg = (
      texture2D(uMap, vec2(fract(baseUv.x - 0.03), baseUv.y)).rgb +
      upperDeck +
      texture2D(uMap, vec2(fract(baseUv.x + 0.03), baseUv.y)).rgb
    ) / 3.0;

    // Deep gas-giant atmospheric radiative transfer (Minnaert + Lommel-Seeliger):
    // NO solid-surface hard terminator or specular plastic shine — soft thick gas multiple-scattering!
    float sunWrap = smoothstep(-0.26, 0.24, ndotl);
    float mu0 = max(0.0, ndotl);
    float minnaert = pow(max(0.001, mu0), 0.72) * pow(max(0.08, ndotv), 0.26);
    float multiScatter = smoothstep(-0.18, 0.65, ndotl) * 0.22;
    float diffuse = (minnaert * 1.18 + multiScatter) * sunWrap;

    // Warm russet-amber atmospheric extinction along the deep cloud twilight terminator
    float terminator = exp(-pow((ndotl - 0.02) / 0.21, 2.0));
    vec3 twilightTint = mix(vec3(1.0), vec3(1.22, 0.72, 0.44), terminator * 0.68);

    // Upper H2/He stratospheric haze & Juno-style slate-blue polar aerosol hood
    float limb = pow(1.0 - ndotv, 2.35);
    float extremeLimb = pow(1.0 - ndotv, 4.4);
    float polarMask = smoothstep(0.62, 0.96, absLat);
    vec3 polarHazeCol = vec3(0.42, 0.50, 0.64);
    vec3 bandLimbCol = mix(bandAvg * 1.12, vec3(0.84, 0.80, 0.74), 0.28);
    bandLimbCol = mix(bandLimbCol, polarHazeCol, polarMask * 0.52);

    // As view angle grazes the limb, high-frequency surface contrast softens into banded stratospheric mist!
    vec3 atmosAlbedo = mix(cloudAlbedo, bandLimbCol, clamp(limb * 0.62 + polarMask * 0.22, 0.0, 0.86));

    // Forward/limb gas scattering brightens the sunlit atmospheric horizon seamlessly into the outer halo
    float cosPhase = dot(-V, L);
    float forwardGlow = pow(max(0.0, cosPhase * 0.5 + 0.5), 3.0) * 0.35;
    vec3 limbScatter = mix(bandLimbCol, vec3(1.0, 0.72, 0.46), terminator * 0.55) * (extremeLimb * 0.78 + limb * 0.22) * (sunWrap + forwardGlow * sunWrap);

    // Realistic deep-space starlight floor on Jupiter's unlit nightside
    vec3 nightFill = bandAvg * 0.0025;
    vec3 col = atmosAlbedo * diffuse * twilightTint * 1.15 + limbScatter + nightFill;

    // Gentle filmic shoulder so bright sunlit ammonia clouds never clip flat white
    col = col / (1.0 + col * 0.22);

    gl_FragColor = vec4(col, 1.0);
    #include <logdepthbuf_fragment>
  }
`;

const JUPITER_HALO_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`;

const JUPITER_HALO_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uMap;
  uniform vec3 uSunDir;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform float uAtmoRadius;
  uniform float uRotY;

  varying vec3 vWorldPos;

  vec2 jRaySphere(vec3 ro, vec3 rd, vec3 center, float radius) {
    vec3 oc = center - ro;
    float proj = dot(oc, rd);
    vec3 perp = oc - rd * proj;
    float d2 = dot(perp, perp);
    float r2 = radius * radius;
    if (d2 > r2) return vec2(-1.0);
    float hc = sqrt(max(0.0, r2 - d2));
    return vec2(proj - hc, proj + hc);
  }

  vec3 sampleJupiterBandColor(vec3 worldDir) {
    // Rotate world direction into Jupiter's body-fixed frame so bands track Jupiter's rotation 1:1!
    float c = cos(-uRotY);
    float s = sin(-uRotY);
    vec3 loc = normalize(vec3(
      worldDir.x * c + worldDir.z * s,
      worldDir.y,
      -worldDir.x * s + worldDir.z * c
    ));
    float phi = atan(loc.z, -loc.x);
    if (phi < 0.0) phi += 6.2831853;
    float u = phi / 6.2831853;
    float v = acos(clamp(loc.y, -1.0, 1.0)) / 3.14159265;
    vec3 texBand = texture2D(uMap, vec2(u, v)).rgb;
    float absLat = abs(loc.y);
    vec3 polarTint = vec3(0.45, 0.56, 0.76);
    vec3 h2Rayleigh = vec3(0.76, 0.80, 0.86);
    vec3 col = mix(texBand * 1.18, h2Rayleigh, 0.30);
    return mix(col, polarTint, smoothstep(0.75, 0.98, absLat) * 0.48);
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorldPos - cameraPosition);

    vec2 atmoHit = jRaySphere(ro, rd, uPlanetCenter, uAtmoRadius);
    if (atmoHit.y <= 0.0) discard;

    float tStart = max(0.0, atmoHit.x);
    float tEnd = atmoHit.y;

    // Clip ray cleanly at cloud-top limb (0.999) so halo seamlessly extends the banded atmosphere outward!
    vec2 coreHit = jRaySphere(ro, rd, uPlanetCenter, uPlanetRadius * 0.999);
    if (coreHit.x > 0.0) {
      tEnd = min(tEnd, coreHit.x);
    }

    float pathLen = max(0.0, tEnd - tStart);
    if (pathLen <= 0.0001) discard;

    float atmoThick = max(0.0001, uAtmoRadius - uPlanetRadius);
    float scaleHeight = atmoThick * 0.26;
    vec3 L = normalize(uSunDir);
    float cosTheta = dot(rd, L);
    float rayleighPhase = 0.75 * (1.0 + cosTheta * cosTheta);
    float g = 0.72;
    float miePhase = (1.0 - g * g) / (4.0 * 3.14159 * pow(max(0.06, 1.0 + g * g - 2.0 * g * cosTheta), 1.5));

    const int STEPS = 8;
    float dt = pathLen / float(STEPS);
    vec3 accum = vec3(0.0);
    float optDepth = 0.0;

    for (int i = 0; i < STEPS; i++) {
      float t = tStart + (float(i) + 0.5) * dt;
      vec3 p = ro + rd * t;
      vec3 up = p - uPlanetCenter;
      float r = length(up);
      vec3 nP = up / max(0.0001, r);

      float h = max(0.0, r - uPlanetRadius);
      float dens = exp(-h / scaleHeight);
      float stepD = dens * (dt / atmoThick);
      optDepth += stepD;

      float sunDot = dot(nP, L);
      float dayF = smoothstep(-0.24, 0.28, sunDot);
      float twi = exp(-pow((sunDot - 0.02) / 0.22, 2.0));

      // Banded upper-atmosphere tint directly coupled to Jupiter's latitude bands!
      vec3 bandCol = sampleJupiterBandColor(nP);
      vec3 scatterCol = mix(bandCol, vec3(0.95, 0.56, 0.30), twi * 0.58);
      float atten = exp(-optDepth * 0.72);
      accum += scatterCol * (rayleighPhase * 0.82 + miePhase * 0.28) * stepD * dayF * atten;
    }

    vec3 col = 1.0 - exp(-accum * 1.45);
    float alpha = clamp(length(col) * 1.1, 0.0, 0.92);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`;

/**
 * Unified Banded Gas-Giant Atmospheric Shader for Jupiter:
 * Renders Jupiter's colored cloud bands directly as a deep, multi-layer turbulent atmosphere
 * (no solid surface edge) coupled seamlessly to a latitude-tinted H2/He upper-atmosphere limb halo.
 */
export function createJupiterAtmosphere(jupiterTex: THREE.Texture): JupiterAtmosphereMeshes {
  const atmoScale = 1.036;
  const uniforms = {
    uMap: { value: jupiterTex },
    uSunDir: { value: new THREE.Vector3(1, 0, 0) },
    uPlanetCenter: { value: new THREE.Vector3(0, 0, 0) },
    uPlanetRadius: { value: 1 },
    uAtmoRadius: { value: atmoScale },
    uRotY: { value: 0 },
    uTime: { value: 0 },
  };

  const cloudDeckMat = new THREE.ShaderMaterial({
    vertexShader: JUPITER_CLOUD_VERT,
    fragmentShader: JUPITER_CLOUD_FRAG,
    uniforms,
    side: THREE.FrontSide,
    transparent: false,
    depthWrite: true,
  });

  const limbHaloMat = new THREE.ShaderMaterial({
    vertexShader: JUPITER_HALO_VERT,
    fragmentShader: JUPITER_HALO_FRAG,
    uniforms,
    side: THREE.BackSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const cloudDeckMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), cloudDeckMat);
  const limbHaloMesh = new THREE.Mesh(new THREE.SphereGeometry(atmoScale, 96, 64), limbHaloMat);

  return { cloudDeckMesh, limbHaloMesh, uniforms };
}

// ============================================================================
// 1C. REALISTIC VOLUMETRIC 3D EXPLOSION FIREBALL & SHOCKWAVE SHADERS
// ============================================================================

export interface ExplosionFireballUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uProgress: { value: number };
  uTime: { value: number };
  uSeed: { value: number };
  uHotColor: { value: THREE.Color };
  uMidColor: { value: THREE.Color };
  uSmokeColor: { value: THREE.Color };
}

const FIREBALL_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform float uProgress;
  uniform float uTime;
  uniform float uSeed;

  varying vec3 vNormalDir;
  varying vec3 vWorldPos;
  varying vec3 vLocalDir;
  varying float vDisp;

  float fbHash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float fbNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = fbHash(i);
    float n100 = fbHash(i + vec3(1.0, 0.0, 0.0));
    float n010 = fbHash(i + vec3(0.0, 1.0, 0.0));
    float n110 = fbHash(i + vec3(1.0, 1.0, 0.0));
    float n001 = fbHash(i + vec3(0.0, 0.0, 1.0));
    float n101 = fbHash(i + vec3(1.0, 0.0, 1.0));
    float n011 = fbHash(i + vec3(0.0, 1.0, 1.0));
    float n111 = fbHash(i + vec3(1.0, 1.0, 1.0));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }
  float fbFbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * fbNoise(p);
      p = p * 2.05 + vec3(1.7, 3.1, 2.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(position);
    vLocalDir = dir;
    float n = fbFbm(dir * 2.6 + vec3(uSeed, uTime * 1.4, -uTime * 1.1));
    vDisp = n;
    // Billowing turbulent plasma lobes grow outward as explosion expands
    float dispAmp = 0.14 + uProgress * 0.42;
    vec3 displaced = position * (1.0 + (n - 0.35) * dispAmp);
    vec4 wp = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = wp.xyz;
    vNormalDir = normalize(mat3(modelMatrix) * normalize(normal + dir * (n - 0.5) * 0.45));
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`;

const FIREBALL_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform float uProgress;
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uHotColor;
  uniform vec3 uMidColor;
  uniform vec3 uSmokeColor;

  varying vec3 vNormalDir;
  varying vec3 vWorldPos;
  varying vec3 vLocalDir;
  varying float vDisp;

  float fbHash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.13, 0.29, 0.19));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float fbNoise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(fbHash3(i), fbHash3(i + vec3(1,0,0)), f.x),
          mix(fbHash3(i + vec3(0,1,0)), fbHash3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(fbHash3(i + vec3(0,0,1)), fbHash3(i + vec3(1,0,1)), f.x),
          mix(fbHash3(i + vec3(0,1,1)), fbHash3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 N = normalize(vNormalDir);
    float ndotv = abs(dot(N, V));

    // Animated high-frequency cellular plasma turbulence inside the expanding fireball
    vec3 q = vLocalDir * 5.2 + vec3(uSeed * 3.1, uTime * 2.4, -uTime * 1.9);
    float turb = fbNoise3(q) * 0.62 + fbNoise3(q * 2.2 + 4.1) * 0.38;
    float billow = clamp(vDisp * 0.65 + turb * 0.55, 0.0, 1.0);

    // Core heat decays from blinding white-yellow -> fiery orange -> glowing crimson -> dark soot smoke
    float heat = clamp((1.0 - uProgress * 1.18) + (billow - 0.45) * 0.58 + ndotv * 0.25, 0.0, 1.35);

    vec3 col = uSmokeColor * (0.45 + 0.55 * ndotv);
    col = mix(col, vec3(0.72, 0.14, 0.03), smoothstep(0.16, 0.42, heat));
    col = mix(col, uMidColor * 1.35, smoothstep(0.38, 0.72, heat));
    col = mix(col, uHotColor * 1.85, smoothstep(0.72, 1.08, heat));

    // Soft volumetric edge falloff + wispy dissipation holes late in life
    float softEdge = pow(clamp(ndotv, 0.0, 1.0), 0.72);
    float erode = smoothstep(uProgress * 0.92 - 0.12, uProgress * 0.92 + 0.26, billow);
    float fadeOut = smoothstep(1.0, 0.58, uProgress);
    float alpha = softEdge * erode * fadeOut * 0.94;
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`;

export function createExplosionFireballMaterial(
  seed: number,
  isThermal = false
): { material: THREE.ShaderMaterial; uniforms: ExplosionFireballUniforms } {
  const uniforms: ExplosionFireballUniforms = {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uSeed: { value: seed },
    uHotColor: { value: new THREE.Color(isThermal ? 0xfff0c4 : 0xffffff) },
    uMidColor: { value: new THREE.Color(isThermal ? 0xff6b1c : 0xff9228) },
    uSmokeColor: { value: new THREE.Color(0x1f1918) },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader: FIREBALL_VERT,
    fragmentShader: FIREBALL_FRAG,
    uniforms,
    transparent: true,
    blending: THREE.NormalBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  return { material, uniforms };
}

const SHOCKWAVE_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`;

const SHOCKWAVE_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform float uProgress;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float angle = atan(p.y, p.x);
    float ripple = sin(angle * 11.0 + uProgress * 6.0) * 0.018 + cos(angle * 7.0 - uProgress * 4.0) * 0.014;
    float ringPos = 0.78 + ripple;
    float thickness = mix(0.24, 0.08, uProgress);
    float band = exp(-pow((r - ringPos) / max(0.02, thickness), 2.0));
    float innerWave = exp(-pow((r - (ringPos - 0.16)) / 0.06, 2.0)) * 0.35;
    float fade = pow(max(0.0, 1.0 - uProgress), 1.45);
    float alpha = (band + innerWave) * fade * 0.88;
    if (alpha < 0.005) discard;
    vec3 col = mix(uColor, vec3(1.0, 0.96, 0.86), band * 0.55) * 1.4;
    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`;

export function createExplosionShockwaveMaterial(colorHex = 0xffcf88): {
  material: THREE.ShaderMaterial;
  uniforms: { uProgress: { value: number }; uColor: { value: THREE.Color } };
} {
  const uniforms = {
    uProgress: { value: 0 },
    uColor: { value: new THREE.Color(colorHex) },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader: SHOCKWAVE_VERT,
    fragmentShader: SHOCKWAVE_FRAG,
    uniforms,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  return { material, uniforms };
}

// ============================================================================
// 2. PROCEDURAL OPTICAL SUN LENS FLARE TEXTURES & ASSEMBLY
// ============================================================================

function makeStarburstTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const mid = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Soft wide pure-white core bloom
  const g = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.12, 'rgba(255, 255, 255, 0.88)');
  g.addColorStop(0.32, 'rgba(225, 240, 255, 0.30)');
  g.addColorStop(0.65, 'rgba(170, 210, 255, 0.06)');
  g.addColorStop(1.0, 'rgba(120, 175, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Delicate horizontal cinema anamorphic streak
  const streak = ctx.createLinearGradient(0, mid, size, mid);
  streak.addColorStop(0.0, 'rgba(130, 195, 255, 0.0)');
  streak.addColorStop(0.35, 'rgba(185, 225, 255, 0.25)');
  streak.addColorStop(0.5, 'rgba(255, 255, 255, 0.92)');
  streak.addColorStop(0.65, 'rgba(185, 225, 255, 0.25)');
  streak.addColorStop(1.0, 'rgba(130, 195, 255, 0.0)');
  ctx.fillStyle = streak;
  ctx.fillRect(0, mid - 3, size, 6);

  // Subtle 6-point optical diffraction rays
  ctx.save();
  ctx.translate(mid, mid);
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    const rg = ctx.createLinearGradient(0, 0, mid * 0.82, 0);
    rg.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
    rg.addColorStop(0.5, 'rgba(215, 235, 255, 0.14)');
    rg.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, -1.5, mid * 0.82, 3);
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLensRingTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const mid = size / 2;

  const g = ctx.createRadialGradient(mid, mid, mid * 0.62, mid, mid, mid);
  g.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  g.addColorStop(0.5, 'rgba(90, 175, 255, 0.18)');
  g.addColorStop(0.75, 'rgba(255, 210, 145, 0.32)');
  g.addColorStop(0.88, 'rgba(255, 110, 180, 0.14)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHexGhostTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const mid = size / 2;
  const r = size * 0.42;

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = mid + Math.cos(a) * r;
    const y = mid + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const g = ctx.createRadialGradient(mid, mid, 2, mid, mid, r);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  g.addColorStop(0.75, 'rgba(220, 240, 255, 0.35)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const FLARE_VERT = /* glsl */ `
  uniform vec2 uScreenPos;
  uniform vec2 uScale;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy * uScale + uScreenPos, 0.0, 1.0);
  }
`;

const FLARE_FRAG = /* glsl */ `
  precision mediump float;
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    gl_FragColor = vec4(tex.rgb * uColor * uOpacity, tex.a * uOpacity);
  }
`;

/**
 * Logarithmic-depth-safe, analytic-occluded optical Sun lens flare renderer!
 * Projects realistic starburst, anamorphic streak, chromatic halo, and hex aperture ghosts
 * along the camera optical axis without FramebufferTexture depth-buffer conflicts.
 */
export class OpticalSunLensflare {
  readonly group = new THREE.Group();
  private elements: {
    mesh: THREE.Mesh;
    distance: number;
    sizePx: number;
    baseOpacity: number;
    uniforms: {
      uScreenPos: { value: THREE.Vector2 };
      uScale: { value: THREE.Vector2 };
      uMap: { value: THREE.Texture };
      uColor: { value: THREE.Color };
      uOpacity: { value: number };
    };
  }[] = [];

  constructor() {
    const starburst = makeStarburstTexture();
    const ring = makeLensRingTexture();
    const hex = makeHexGhostTexture();
    const quadGeo = new THREE.PlaneGeometry(2, 2);

    const specs: [THREE.Texture, number, number, number, number][] = [
      [starburst, 540, 0.0, 0xffffff, 0.95],
      [ring, 195, 0.16, 0x9bd4ff, 0.55],
      [hex, 68, 0.34, 0x70c4ff, 0.42],
      [hex, 108, 0.58, 0xffcc88, 0.36],
      [ring, 220, 0.8, 0x95b8ff, 0.42],
      [hex, 54, 1.04, 0xc99eff, 0.35],
    ];

    for (const [tex, sizePx, dist, colHex, op] of specs) {
      const uniforms = {
        uScreenPos: { value: new THREE.Vector2() },
        uScale: { value: new THREE.Vector2(0.2, 0.2) },
        uMap: { value: tex },
        uColor: { value: new THREE.Color(colHex) },
        uOpacity: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({
        vertexShader: FLARE_VERT,
        fragmentShader: FLARE_FRAG,
        uniforms,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(quadGeo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = 9999;
      this.group.add(mesh);
      this.elements.push({ mesh, distance: dist, sizePx, baseOpacity: op, uniforms });
    }
  }

  update(
    camera: THREE.PerspectiveCamera,
    sunWorldPos: THREE.Vector3,
    viewportW: number,
    viewportH: number,
    occluders: { center: THREE.Vector3; radius: number }[],
    inEclipse: boolean,
    shipVisibility = 1.0
  ): void {
    // Check if Sun is in front of camera
    const camPos = camera.position;
    const toSun = sunWorldPos.clone().sub(camPos);
    const sunDist = toSun.length();
    const toSunDir = toSun.clone().divideScalar(Math.max(1e-6, sunDist));

    const camForward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    if (toSunDir.dot(camForward) <= 0.05 || inEclipse || shipVisibility <= 0.01) {
      this.group.visible = false;
      return;
    }

    // Analytic ray-sphere occlusion check against planets (with smooth grazing horizon fade!)
    let visibility = 1.0;
    for (const occ of occluders) {
      const oc = occ.center.clone().sub(camPos);
      const t = oc.dot(toSunDir);
      if (t > 0 && t < sunDist) {
        const perpDist = oc.clone().addScaledVector(toSunDir, -t).length();
        const margin = occ.radius * 0.04;
        if (perpDist < occ.radius - margin * 0.25) {
          visibility = 0;
          break;
        }
        if (perpDist < occ.radius + margin) {
          visibility *= (perpDist - (occ.radius - margin * 0.25)) / (margin * 1.25);
        }
      }
    }

    const ndc = sunWorldPos.clone().project(camera);
    if (ndc.z > 1 || visibility <= 0.01) {
      this.group.visible = false;
      return;
    }

    // Smoothly attenuate flare as Sun exits viewport periphery or is occluded by planets / ship
    const edgeDist = Math.max(Math.abs(ndc.x), Math.abs(ndc.y));
    const screenFade = Math.max(0, Math.min(1, 1 - (edgeDist - 0.95) / 0.45));
    const finalVis = visibility * screenFade * Math.max(0, Math.min(1, shipVisibility));
    if (finalVis <= 0.01) {
      this.group.visible = false;
      return;
    }

    this.group.visible = true;
    const w = Math.max(1, viewportW);
    const h = Math.max(1, viewportH);

    for (const el of this.elements) {
      const sx = ndc.x * (1 - 2 * el.distance);
      const sy = ndc.y * (1 - 2 * el.distance);
      el.uniforms.uScreenPos.value.set(sx, sy);
      el.uniforms.uScale.value.set(el.sizePx / w, el.sizePx / h);
      el.uniforms.uOpacity.value = el.baseOpacity * finalVis;
    }
  }
}

// ============================================================================
// 3. KSP-STYLE PROCEDURAL PER-PART REENTRY PLASMA SHADER
// ============================================================================

export interface PartReentryUniforms {
  uWindDirWorld: { value: THREE.Vector3 };
  uIntensity: { value: number };
  uSpeedNorm: { value: number };
  uTrailLength: { value: number };
  uTime: { value: number };
  uShockColor: { value: THREE.Color };
  uCoreColor: { value: THREE.Color };
}

const REENTRY_PART_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform vec3 uWindDirWorld;
  uniform float uIntensity;
  uniform float uSpeedNorm;
  uniform float uTrailLength;
  uniform float uTime;

  varying float vWindDot;
  varying float vTrailFrac;
  varying float vFresnel;
  varying vec3 vFlowCoord;

  void main() {
    vec4 worldPos4 = modelMatrix * vec4(position, 1.0);
    vec3 worldPos = worldPos4.xyz;
    vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
    vec3 windDir = normalize(uWindDirWorld);

    // Dot product of actual part geometry normal against oncoming hypersonic airstream!
    float windDot = dot(worldNormal, windDir);
    vWindDot = windDot;

    // Windward stagnation shell slightly inflates off the part's real front surface
    float standOff = (0.14 + 0.24 * uIntensity) * smoothstep(-0.3, 0.5, windDot);

    // Grazing & leeward silhouette vertices extrude aft along -windDir forming true KSP Mach wake!
    float leewardMask = smoothstep(0.32, -0.35, windDot);
    float jitter = 0.72 + 0.52 * sin(worldPos.x * 1.9 + worldPos.y * 1.7 + worldPos.z * 2.1 + uTime * 20.0);
    float trailDist = leewardMask * uTrailLength * (0.45 + 0.65 * uSpeedNorm) * jitter;

    // Slight radial expansion of the trailing shock wake envelope
    vec3 perpDir = worldNormal - windDir * windDot;
    float perpLen = length(perpDir);
    vec3 radialOut = perpLen > 0.001 ? perpDir / perpLen : vec3(0.0);

    vec3 displacedWorld =
      worldPos +
      worldNormal * standOff -
      windDir * trailDist +
      radialOut * (trailDist * 0.18 + 0.08);

    vTrailFrac = clamp(leewardMask, 0.0, 1.0);
    vec3 viewDir = normalize(cameraPosition - displacedWorld);
    vFresnel = 1.0 - abs(dot(worldNormal, viewDir));
    vFlowCoord = displacedWorld;

    gl_Position = projectionMatrix * viewMatrix * vec4(displacedWorld, 1.0);
    #include <logdepthbuf_vertex>
  }
`;

const REENTRY_PART_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uWindDirWorld;
  uniform float uIntensity;
  uniform float uSpeedNorm;
  uniform float uTime;
  uniform vec3 uShockColor;
  uniform vec3 uCoreColor;

  varying float vWindDot;
  varying float vTrailFrac;
  varying float vFresnel;
  varying vec3 vFlowCoord;

  float waveNoise(vec3 p) {
    float n = sin(p.x * 1.7 + sin(p.y * 2.3 + p.z * 1.3));
    n += 0.5 * sin(p.y * 3.1 - p.z * 2.7 + sin(p.x * 2.9));
    n += 0.25 * cos(p.z * 5.2 + p.x * 4.1 - p.y * 3.8);
    return n * 0.57 + 0.5;
  }

  void main() {
    if (uIntensity <= 0.01) discard;

    vec3 windDir = normalize(uWindDirWorld);
    float alongFlow = dot(vFlowCoord, windDir);
    vec3 crossFlow = vFlowCoord - windDir * alongFlow;

    // Plasma rushes rapidly aft past the part geometry
    float flowScroll = alongFlow * 0.45 + uTime * (15.0 + 18.0 * uSpeedNorm);
    float turb1 = waveNoise(crossFlow * 0.55 + windDir * flowScroll);
    float turb2 = waveNoise(crossFlow * 1.35 + windDir * (flowScroll * 1.65 + 4.2));
    float plasmaNoise = mix(turb1, turb2, 0.45);

    // Windward stagnation face glows hottest (white-gold core); trailing wake streaks fiery orange-red
    float frontGlow = smoothstep(-0.1, 0.8, vWindDot);
    float wakeGlow = vTrailFrac * (0.35 + 0.65 * plasmaNoise) * (1.0 - vTrailFrac * 0.42);
    float shoulder = pow(clamp(vFresnel, 0.0, 1.0), 1.4) * (0.4 + 0.6 * frontGlow);

    float hotMix = clamp(frontGlow * (0.65 + 0.45 * uSpeedNorm) * uIntensity + shoulder * 0.25, 0.0, 1.0);
    vec3 deepTailColor = uShockColor * vec3(0.95, 0.28, 0.14);
    vec3 col = mix(deepTailColor, uShockColor, clamp(frontGlow + plasmaNoise * 0.5, 0.0, 1.0));
    col = mix(col, uCoreColor, pow(hotMix, 1.45));

    float density = (frontGlow * 0.88 + wakeGlow * 0.85 + shoulder * 0.42) * uIntensity;
    float alpha = clamp(density * (0.62 + 0.48 * plasmaNoise), 0.0, 0.92);

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col * (1.05 + 0.9 * uIntensity), alpha);
    #include <logdepthbuf_fragment>
  }
`;

export function createPartReentryMaterial(): {
  material: THREE.ShaderMaterial;
  uniforms: PartReentryUniforms;
} {
  const uniforms: PartReentryUniforms = {
    uWindDirWorld: { value: new THREE.Vector3(0, 1, 0) },
    uIntensity: { value: 0 },
    uSpeedNorm: { value: 0 },
    uTrailLength: { value: 6.0 },
    uTime: { value: 0 },
    uShockColor: { value: new THREE.Color(0xff6e24) },
    uCoreColor: { value: new THREE.Color(0xfff0c2) },
  };

  const material = new THREE.ShaderMaterial({
    vertexShader: REENTRY_PART_VERT,
    fragmentShader: REENTRY_PART_FRAG,
    uniforms: uniforms as unknown as Record<string, THREE.IUniform>,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  return { material, uniforms };
}
