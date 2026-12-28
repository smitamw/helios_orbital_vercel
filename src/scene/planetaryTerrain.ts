import * as THREE from 'three';
import { BodyId, CELESTIAL_BODIES, Vec3D } from '../simulation/orbital';

// ============================================================================
// DETERMINISTIC 3D CONTINUOUS MULTI-NOISE PLANETARY TERRAIN & BIOME SAMPLER
// ============================================================================

function fract(x: number): number {
  return x - Math.floor(x);
}

function hash3(ix: number, iy: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + iz * 74.7) * 43758.5453123;
  return fract(n);
}

function hash3Vec(ix: number, iy: number, iz: number): [number, number, number] {
  return [
    hash3(ix, iy, iz),
    hash3(ix + 19.19, iy + 47.31, iz + 11.73),
    hash3(ix + 73.13, iy + 7.91, iz + 91.57),
  ];
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function smoothstep01(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/** Smoothly ramps 0 -> 1 as effScaleM shrinks from fadeOutScaleM down to fullScaleM */
function bandWeight(effScaleM: number, fadeOutScaleM: number, fullScaleM: number): number {
  if (effScaleM >= fadeOutScaleM) return 0;
  if (effScaleM <= fullScaleM) return 1;
  return smoothstep01((fadeOutScaleM - effScaleM) / (fadeOutScaleM - fullScaleM));
}

/** Fast deterministic 3D value noise in [0, 1] */
function noise3D(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);
  const fz = smoothstep(z - iz);

  const c000 = hash3(ix, iy, iz);
  const c100 = hash3(ix + 1, iy, iz);
  const c010 = hash3(ix, iy + 1, iz);
  const c110 = hash3(ix + 1, iy + 1, iz);
  const c001 = hash3(ix, iy, iz + 1);
  const c101 = hash3(ix + 1, iy, iz + 1);
  const c011 = hash3(ix, iy + 1, iz + 1);
  const c111 = hash3(ix + 1, iy + 1, iz + 1);

  const x00 = c000 + (c100 - c000) * fx;
  const x10 = c010 + (c110 - c010) * fx;
  const x01 = c001 + (c101 - c001) * fx;
  const x11 = c011 + (c111 - c011) * fx;

  const y0 = x00 + (x10 - x00) * fy;
  const y1 = x01 + (x11 - x01) * fy;

  return y0 + (y1 - y0) * fz;
}

/** Multi-octave 3D FBM in [-1, 1] */
function fbm3D(x: number, y: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += (noise3D(x * freq, y * freq, z * freq) * 2 - 1) * amp;
    norm += amp;
    freq *= 2.08;
    amp *= 0.5;
  }
  return sum / norm;
}

/** Ridged multifractal for sharp alpine/canyon ridges in [0, 1] */
function ridged3D(x: number, y: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(noise3D(x * freq, y * freq, z * freq) * 2 - 1);
    sum += n * n * amp;
    norm += amp;
    freq *= 2.12;
    amp *= 0.48;
  }
  return sum / norm;
}

/**
 * Fast 3D procedural crater bowl + raised ejecta rim profile.
 * Evaluates the 8 surrounding lattice cells for zero seams across the entire sphere!
 */
function craterField3D(x: number, y: number, z: number, rimScale = 0.28): number {
  const bx = Math.floor(x);
  const by = Math.floor(y);
  const bz = Math.floor(z);
  let h = 0;

  // Check full 3x3x3 lattice neighborhood (-1..+1) so craters never clip along integer cell planes!
  for (let dx = -1; dx <= 1; dx++) {
    const cx = bx + dx;
    for (let dy = -1; dy <= 1; dy++) {
      const cy = by + dy;
      for (let dz = -1; dz <= 1; dz++) {
        const cz = bz + dz;
        const [ox, oy, oz] = hash3Vec(cx, cy, cz);
        if (ox > 0.56) continue;

        const px = cx + 0.1 + ox * 0.8;
        const ddx = x - px;
        if (ddx > 0.72 || ddx < -0.72) continue;

        const py = cy + 0.1 + oy * 0.8;
        const ddy = y - py;
        if (ddy > 0.72 || ddy < -0.72) continue;

        const pz = cz + 0.1 + oz * 0.8;
        const ddz = z - pz;
        if (ddz > 0.72 || ddz < -0.72) continue;

        const rad = 0.2 + oy * 0.28; // max outer rim 0.48 * 1.38 = 0.66 < 1.0 cell margin!
        const dist = Math.hypot(ddx, ddy, ddz);
        const u = dist / rad;
        if (u >= 1.38) continue;

        if (u < 0.86) {
          const b = u / 0.86;
          const bowl = b * b - 1.0;
          const floor = Math.max(-0.78, bowl);
          const peak = u < 0.22 ? 0.14 * Math.cos((u / 0.22) * Math.PI * 0.5) : 0;
          h += floor + peak;
        } else {
          const t = (u - 0.86) / (1.38 - 0.86);
          const rim = Math.sin(t * Math.PI) * (1 - t * 0.65) * rimScale;
          h += rim;
        }
      }
    }
  }
  return h;
}

export function bodyHasSolidTerrain(bodyId: BodyId): boolean {
  return bodyId === 'moon' || bodyId === 'mars' || bodyId === 'earth';
}

/**
 * Transforms a world-space unit direction around a planet into its rotating body-fixed frame.
 */
export function worldDirToBodyFixed(
  ux: number,
  uy: number,
  uz: number,
  planetRotY: number
): [number, number, number] {
  const c = Math.cos(-planetRotY);
  const s = Math.sin(-planetRotY);
  return [ux * c + uz * s, uy, -ux * s + uz * c];
}

// ============================================================================
// REAL LARGE-SCALE PLANETARY MAP COLOR SAMPLER (MATCHES THREE.JS SPHERE UVs!)
// ============================================================================

interface PixelMapData {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

const planetMapPixels: Partial<Record<BodyId, PixelMapData>> = {};
let planetMapsVersion = 0;
let planetMapsLoadingStarted = false;

function loadImageToPixels(bodyId: BodyId, url: string): void {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const w = Math.min(1024, img.naturalWidth || 1024);
    const h = Math.min(512, img.naturalHeight || 512);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    planetMapPixels[bodyId] = { width: w, height: h, data: imgData.data };
    planetMapsVersion++;
  };
  img.src = url;
}

function ensurePlanetMapsLoaded(): void {
  if (planetMapsLoadingStarted) return;
  planetMapsLoadingStarted = true;
  loadImageToPixels('earth', '/textures/earth_day.jpg');
  loadImageToPixels('moon', '/textures/moon.jpg');
  loadImageToPixels('mars', '/textures/mars.jpg');
}

/**
 * Bilinearly samples the exact sRGB color from the large-scale NASA planetary texture map
 * at body-fixed unit normal (nx, ny, nz), matching Three.js SphereGeometry's exact UV projection!
 */
function samplePlanetMapColor(
  bodyId: BodyId,
  nx: number,
  ny: number,
  nz: number,
  target: THREE.Color
): boolean {
  const map = planetMapPixels[bodyId];
  if (!map) return false;

  // Exact Three.js SphereGeometry UV inversion:
  // x = -cos(phi)*sin(theta), y = cos(theta), z = sin(phi)*sin(theta)
  let phi = Math.atan2(nz, -nx);
  if (phi < 0) phi += Math.PI * 2;
  const u = phi / (Math.PI * 2);
  const theta = Math.acos(Math.max(-1, Math.min(1, ny)));
  const v = theta / Math.PI;

  const fx = u * (map.width - 1);
  const fy = v * (map.height - 1);
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const x1 = (x0 + 1) % map.width;
  const y1 = Math.min(map.height - 1, y0 + 1);
  const tx = fx - x0;
  const ty = fy - y0;

  const sampleIdx = (x: number, y: number) => (y * map.width + x) * 4;
  const i00 = sampleIdx(x0, y0);
  const i10 = sampleIdx(x1, y0);
  const i01 = sampleIdx(x0, y1);
  const i11 = sampleIdx(x1, y1);

  const d = map.data;
  const lerp = (a: number, b: number, c: number, e: number) => {
    const top = a + (b - a) * tx;
    const bot = c + (e - c) * tx;
    return top + (bot - top) * ty;
  };

  const r = lerp(d[i00], d[i10], d[i01], d[i11]) / 255;
  const g = lerp(d[i00 + 1], d[i10 + 1], d[i01 + 1], d[i11 + 1]) / 255;
  const b = lerp(d[i00 + 2], d[i10 + 2], d[i01 + 2], d[i11 + 2]) / 255;

  target.setRGB(r, g, b, THREE.SRGBColorSpace);
  return true;
}

/** Checks if a given Earth body-fixed coordinate lies on a real NASA ocean pixel! */
function isEarthOceanPixel(nx: number, ny: number, nz: number): boolean {
  const map = planetMapPixels.earth;
  if (!map) return false;
  let phi = Math.atan2(nz, -nx);
  if (phi < 0) phi += Math.PI * 2;
  const x = Math.floor((phi / (Math.PI * 2)) * (map.width - 1));
  const y = Math.floor((Math.acos(Math.max(-1, Math.min(1, ny))) / Math.PI) * (map.height - 1));
  const idx = (y * map.width + x) * 4;
  const r = map.data[idx];
  const g = map.data[idx + 1];
  const b = map.data[idx + 2];
  return b > 70 && b > r * 1.45 && b > g * 1.15;
}

/**
 * Computes continuous weights [w1..w5] for the 5 progressive noise scales as a function of
 * effective spatial resolution effScaleM (in meters). Smaller effScaleM = closer to the ground!
 *   Band 1: Macro continents, basins & giant craters (always active)
 *   Band 2: Regional ridges, hills & medium craters (< ~1,100 m scale)
 *   Band 3: Local craters, mesas & ravines (< ~280 m scale)
 *   Band 4: Fine bouldery regolith & micro-craters (< ~72 m scale)
 *   Band 5: Ultra-fine meter-scale surface ripples (< ~22 m scale)
 */
function computeContinuousNoiseWeights(
  effScaleM: number
): [number, number, number, number, number] {
  const w1 = 1.0;
  const w2 = bandWeight(effScaleM, 1100, 260);
  const w3 = bandWeight(effScaleM, 280, 58);
  const w4 = bandWeight(effScaleM, 72, 16);
  const w5 = bandWeight(effScaleM, 22, 4.5);
  return [w1, w2, w3, w4, w5];
}

/** Smooth 3D domain-warped coordinates so mountain ranges & valleys curve organically with zero grid artifacts */
function warpDomain3D(
  nx: number,
  ny: number,
  nz: number,
  freq: number,
  amp: number
): [number, number, number] {
  const wx = fbm3D(nx * freq + 3.1, ny * freq - 1.7, nz * freq + 5.3, 2);
  const wy = fbm3D(nx * freq - 6.4, ny * freq + 4.2, nz * freq - 2.9, 2);
  const wz = fbm3D(nx * freq + 1.9, ny * freq + 8.5, nz * freq - 4.1, 2);
  return [nx + wx * amp, ny + wy * amp, nz + wz * amp];
}

/** Smoothly terraced elevation profile for layered Martian mesas & tectonic escarpments */
function smoothTerrace(h: number, stepM: number, sharpness = 0.55): number {
  const s = h / stepM;
  const i = Math.floor(s);
  const f = s - i;
  const shaped = f < 0.5 ? 0.5 * Math.pow(f * 2, 1 + sharpness * 2.2) : 1 - 0.5 * Math.pow((1 - f) * 2, 1 + sharpness * 2.2);
  return (i + shaped) * stepM;
}

/** Smooth valley channel profile in [0, 1]: 1.0 along meandering canyon centerlines, 0.0 on surrounding plateaus */
function valleyChannelMask(noiseVal: number, halfWidth: number): number {
  const d = Math.abs(noiseVal);
  if (d >= halfWidth) return 0;
  const t = 1 - d / halfWidth;
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic continuous multi-noise planetary terrain elevation in meters relative to radiusM.
 * Progressively activates deeper noise octaves smoothly as effScaleM shrinks when approaching!
 * Features planet-specific large hills, towering mountain massifs, deep carved valleys, canyons & rilles.
 * Passing effScaleM = 1.0 evaluates full 5-level surface detail (used by touchdown collisions).
 */
export function sampleTerrainHeightM(
  bodyId: BodyId,
  nx: number,
  ny: number,
  nz: number,
  effScaleM = 1.0
): number {
  const [, w2, w3, w4, w5] = computeContinuousNoiseWeights(effScaleM);

  if (bodyId === 'moon') {
    // Domain-warped ancient lunar highland massifs (+2.5 km) vs sunken basaltic mare basins (-1.7 km)
    const [wx, wy, wz] = warpDomain3D(nx, ny, nz, 10, 0.045);
    const basinMacro = fbm3D(wx * 8, wy * 8, wz * 8, 4);
    const massif = Math.pow(Math.max(0, ridged3D(wx * 22, wy * 22, wz * 22, 4) - 0.24), 1.45);
    // Sinuous collapsed lava-tube rilles (deep narrow winding lunar valleys up to -460 m!)
    const rilleNoise = fbm3D(wx * 38 + 4.2, wy * 38 - 1.9, wz * 38 + 2.7, 3);
    const rilleDepth = valleyChannelMask(rilleNoise, 0.068) * 460;

    let h =
      basinMacro * 1450 +
      massif * 2150 -
      rilleDepth +
      craterField3D(nx * 55, ny * 55, nz * 55, 0.36) * 920;

    if (w2 > 0.001) {
      const midHills = fbm3D(nx * 165, ny * 165, nz * 165, 3) * 165;
      h += (craterField3D(nx * 360, ny * 360, nz * 360, 0.34) * 210 + midHills) * w2;
    }
    if (w3 > 0.001) {
      h +=
        (craterField3D(nx * 2100, ny * 2100, nz * 2100, 0.28) * 34 +
          (ridged3D(nx * 1350, ny * 1350, nz * 1350, 2) - 0.45) * 24) *
        w3;
    }
    if (w4 > 0.001) {
      const fine =
        fbm3D(nx * 5800, ny * 5800, nz * 5800, 3) * 10.5 +
        craterField3D(nx * 9200, ny * 9200, nz * 9200, 0.24) * 5.2;
      h += fine * w4;
    }
    if (w5 > 0.001) {
      h += fbm3D(nx * 25000, ny * 25000, nz * 25000, 2) * 2.1 * w5;
    }
    return h;
  }

  if (bodyId === 'mars') {
    // Mars: Dramatic Valles Marineris-style deep tectonic rift canyons (-2.2 km), towering volcanic massifs & terraced mesas (+3.1 km)!
    const [wx, wy, wz] = warpDomain3D(nx, ny, nz, 12, 0.055);
    const dichotomy = fbm3D(wx * 9, wy * 9, wz * 9, 4) * 1150;
    const shieldHills = Math.pow(Math.max(0, ridged3D(wx * 26, wy * 26, wz * 26, 4) - 0.18), 1.35) * 2450;

    // Deep winding Martian rift valleys / chasms with steep terraced walls & broad sediment floor
    const riftField = fbm3D(wx * 21 + 2.5, wy * 21 - 5.1, wz * 21 + 1.3, 3);
    const riftMask = valleyChannelMask(riftField, 0.135);
    // Flat-bottomed canyon floor carve (clamps sharply near bottom like real Valles Marineris!)
    const canyonCarve = Math.min(1.0, riftMask * 1.45) * 2150;

    // Secondary tributary arroyos & dendritic gullies feeding into the deep chasms
    const tributField = fbm3D(wx * 64 - 3.2, wy * 64 + 6.7, wz * 64 - 2.4, 2);
    const tributCarve = valleyChannelMask(tributField, 0.11) * 440;

    const macroRaw = dichotomy + shieldHills - canyonCarve - tributCarve;
    // Apply geological sedimentary mesa terracing to highland slopes & canyon walls!
    const macroTerraced = macroRaw * 0.68 + smoothTerrace(macroRaw, 380, 0.62) * 0.32;

    let h = macroTerraced;
    if (w2 > 0.001) {
      const rollingHills = fbm3D(nx * 130, ny * 130, nz * 130, 3) * 240;
      const craters = craterField3D(nx * 310, ny * 310, nz * 310, 0.28) * 195;
      h += (rollingHills + craters) * w2;
    }
    if (w3 > 0.001) {
      const yardangs = (ridged3D(nx * 1150, ny * 1150, nz * 1150, 3) - 0.42) * 62;
      h += (fbm3D(nx * 1400, ny * 1400, nz * 1400, 3) * 52 + yardangs) * w3;
    }
    if (w4 > 0.001) {
      h += fbm3D(nx * 7400, ny * 7400, nz * 7400, 3) * 9.5 * w4;
    }
    if (w5 > 0.001) {
      h += fbm3D(nx * 23000, ny * 23000, nz * 23000, 2) * 2.0 * w5;
    }
    return h;
  }

  if (bodyId === 'earth') {
    const [wx, wy, wz] = warpDomain3D(nx, ny, nz, 14, 0.048);

    // Continental mountain belt modulation (creates distinct broad plains, big rolling hills, AND towering alpine peaks!)
    const tectonicMask = smoothstep01((fbm3D(wx * 11, wy * 11, wz * 11, 3) + 0.38) / 0.85);
    const rollingHills = (fbm3D(wx * 38, wy * 38, wz * 38, 4) * 0.5 + 0.5) * 920;
    const alpinePeaks =
      Math.pow(Math.max(0, ridged3D(wx * 56, wy * 56, wz * 56, 4) - 0.22), 1.55) *
      3200 *
      (0.28 + 0.72 * tectonicMask);

    // Deep sinuous river valleys & glacial U-shaped canyons cutting cleanly between big hills!
    const riverField = fbm3D(wx * 34 + 7.1, wy * 34 - 3.4, wz * 34 + 2.8, 3);
    const valleyMask = valleyChannelMask(riverField, 0.145);
    const gorgeField = fbm3D(wx * 92 - 2.1, wy * 92 + 5.6, wz * 92 - 4.7, 2);
    const gorgeMask = valleyChannelMask(gorgeField, 0.11);

    const buildEarthLand = (landMask: number): number => {
      let h = (rollingHills + alpinePeaks) * landMask;
      // Carve deep scenic valleys (up to -880 m relative to surrounding hills/ridges!) while keeping dry land >= 4 m
      const valleyDrop = (valleyMask * 780 + gorgeMask * 260) * landMask;
      h = Math.max(4.0, h - valleyDrop);

      if (w2 > 0.001) {
        const foothills =
          (fbm3D(nx * 210, ny * 210, nz * 210, 3) * 0.5 + 0.5) * 260 +
          (ridged3D(nx * 360, ny * 360, nz * 360, 2) - 0.42) * 145;
        h += foothills * landMask * (1 - valleyMask * 0.55) * w2;
      }
      if (w3 > 0.001) {
        const ravines = (ridged3D(nx * 1650, ny * 1650, nz * 1650, 3) - 0.4) * 46;
        h += ravines * landMask * w3;
      }
      if (w4 > 0.001) {
        h += fbm3D(nx * 5400, ny * 5400, nz * 5400, 2) * 10.5 * w4;
      }
      if (w5 > 0.001) {
        h += fbm3D(nx * 18500, ny * 18500, nz * 18500, 2) * 1.9 * w5;
      }
      return Math.max(2.0, h);
    };

    if (planetMapPixels.earth) {
      if (isEarthOceanPixel(nx, ny, nz)) return 0;
      return buildEarthLand(1.0);
    }

    const continent = fbm3D(nx * 10, ny * 10, nz * 10, 4);
    if (continent < -0.06) return 0;
    const landMask = Math.min(1, (continent + 0.06) / 0.22);
    return buildEarthLand(landMask);
  }

  return 0;
}

/**
 * Samples world-space procedural terrain height AND surface normal right under a planet-relative point r.
 */
export function sampleTerrainAtWorldPos(
  bodyId: BodyId,
  rWorld: Vec3D,
  planetRotY: number
): { elevationM: number; normalWorld: THREE.Vector3; unitDirWorld: THREE.Vector3 } {
  const rMag = Math.max(1, Math.hypot(rWorld.x, rWorld.y, rWorld.z));
  const ux = rWorld.x / rMag;
  const uy = rWorld.y / rMag;
  const uz = rWorld.z / rMag;
  const unitDirWorld = new THREE.Vector3(ux, uy, uz);

  if (!bodyHasSolidTerrain(bodyId)) {
    return { elevationM: 0, normalWorld: unitDirWorld.clone(), unitDirWorld };
  }

  const [bx, by, bz] = worldDirToBodyFixed(ux, uy, uz, planetRotY);
  const elev = sampleTerrainHeightM(bodyId, bx, by, bz, 1.0);

  // Finite-difference local terrain normal in world space (~4m baseline)
  const radiusM = CELESTIAL_BODIES[bodyId].radiusM;
  const epsAngle = 4.0 / radiusM;
  const refUp = Math.abs(uy) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const tanU = new THREE.Vector3().crossVectors(refUp, unitDirWorld).normalize();
  const tanV = new THREE.Vector3().crossVectors(unitDirWorld, tanU).normalize();

  const sampleOffset = (du: number, dv: number) => {
    const dx = ux + tanU.x * du + tanV.x * dv;
    const dy = uy + tanU.y * du + tanV.y * dv;
    const dz = uz + tanU.z * du + tanV.z * dv;
    const inv = 1 / Math.hypot(dx, dy, dz);
    const [fx, fy, fz] = worldDirToBodyFixed(dx * inv, dy * inv, dz * inv, planetRotY);
    return sampleTerrainHeightM(bodyId, fx, fy, fz, 1.0);
  };

  const hUp = sampleOffset(epsAngle, 0);
  const hUm = sampleOffset(-epsAngle, 0);
  const hVp = sampleOffset(0, epsAngle);
  const hVm = sampleOffset(0, -epsAngle);

  const stepM = 2 * epsAngle * radiusM;
  const dhdu = (hUp - hUm) / stepM;
  const dhdv = (hVp - hVm) / stepM;

  const normalWorld = unitDirWorld
    .clone()
    .addScaledVector(tanU, -dhdu)
    .addScaledVector(tanV, -dhdv)
    .normalize();

  return { elevationM: elev, normalWorld, unitDirWorld };
}

function sampleTerrainVertexColor(
  bodyId: BodyId,
  nxFixed: number,
  nyFixed: number,
  nzFixed: number,
  elevM: number,
  slope: number,
  fineDetailWeight: number,
  target: THREE.Color
): THREE.Color {
  // Sample exact regional color from the large-scale NASA planetary texture map first!
  if (samplePlanetMapColor(bodyId, nxFixed, nyFixed, nzFixed, target)) {
    // Subtle continuous relief & rock-grain shading that sharpens smoothly as you descend closer!
    const grain =
      fineDetailWeight > 0.02
        ? (noise3D(nxFixed * 9500, nyFixed * 9500, nzFixed * 9500) - 0.5) * 0.14 * fineDetailWeight
        : 0;
    const reliefShade =
      bodyId === 'earth' && elevM <= 1.5
        ? 1.0
        : Math.max(
            0.58,
            Math.min(
              1.32,
              0.94 + (elevM / 3400) * 0.24 - Math.min(0.32, slope * 0.34) + grain
            )
          );
    target.multiplyScalar(reliefShade);
    // Subtle alpine snow-cap whitening on Earth's highest sunlit mountain peaks (> 1,950 m)
    if (bodyId === 'earth' && elevM > 1950) {
      const snowMix = Math.min(0.85, (elevM - 1950) / 1100) * Math.max(0.25, 1 - slope * 0.85);
      target.lerp(new THREE.Color(0.92, 0.95, 0.98), snowMix);
    }
    return target;
  }

  // Fallback while async planet map pixels finish decoding
  if (bodyId === 'moon') {
    const hNorm = Math.max(0, Math.min(1, (elevM + 550) / 1700));
    const base = 0.16 + hNorm * 0.26 + Math.min(0.22, slope * 0.35);
    return target.setRGB(base * 0.96, base * 0.98, base * 1.02);
  }
  if (bodyId === 'mars') {
    if (Math.abs(nyFixed) > 0.88 && elevM > -200) return target.setRGB(0.84, 0.81, 0.79);
    const hNorm = Math.max(0, Math.min(1, (elevM + 600) / 2100));
    const rockMix = Math.min(1, slope * 1.9);
    return target.setRGB(
      (0.64 + hNorm * 0.16) * (1 - rockMix * 0.45),
      (0.31 + hNorm * 0.11) * (1 - rockMix * 0.5),
      (0.18 + hNorm * 0.06) * (1 - rockMix * 0.48)
    );
  }
  return elevM <= 1.5 ? target.setRGB(0.08, 0.24, 0.48) : target.setRGB(0.24, 0.44, 0.22);
}

// ============================================================================
// BIOME-VARIED PROCEDURAL TERRAIN TEXTURE SYNTHESIS (EARTH / MARS / LUNA)
// ============================================================================

type BiomeTexQuad = [
  THREE.CanvasTexture,
  THREE.CanvasTexture,
  THREE.CanvasTexture,
  THREE.CanvasTexture
];

function wrapTex(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Synthesizes a seamlessly tiling 256×256 procedural terrain biome texture! */
function makeBiomeTile(
  kind:
    | 'earth-grass'
    | 'earth-desert'
    | 'earth-rock-snow'
    | 'earth-ocean'
    | 'mars-sand'
    | 'mars-basalt'
    | 'mars-crater-dust'
    | 'mars-ice'
    | 'moon-mare'
    | 'moon-highlands'
    | 'moon-bedrock'
    | 'moon-ejecta'
): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const d = img.data;

  // Periodic smooth tileable pseudo-noise helper using sin/cos harmonics + pixel hash
  const tileNoise = (x: number, y: number, f1: number, f2: number, phase: number): number => {
    const u = (x / size) * Math.PI * 2;
    const v = (y / size) * Math.PI * 2;
    return (
      0.5 +
      0.24 * Math.sin(u * f1 + v * f2 + phase) +
      0.16 * Math.cos(u * (f1 * 2 - 1) - v * (f2 * 2 + 1) + phase * 1.7) +
      0.1 * Math.sin(u * (f1 * 3 + 2) + v * (f2 * 3 - 1) - phase * 0.9)
    );
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const fine = hash3(x, y, 17);
      const med = hash3(x >> 2, y >> 2, 41);
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      let r = 180;
      let g = 180;
      let b = 180;

      if (kind === 'earth-grass') {
        // Lush mottled meadow grass, hedgerow tufts, & rich organic foliage texture
        const tuft = tileNoise(x, y, 5, 4, 0.7) * 0.55 + tileNoise(x, y, 11, 13, 2.3) * 0.45;
        const blade = fine * 0.35 + med * 0.65;
        r = 122 + tuft * 54 + blade * 24;
        g = 172 + tuft * 62 + blade * 22;
        b = 104 + tuft * 40 + blade * 18;
      } else if (kind === 'earth-desert') {
        // Sculpted golden sand dunes with wind-rippled crests & quartz sparkle
        const warp = Math.sin(u * 2 + v * 3) * 0.9 + Math.cos(u * 4 - v * 2) * 0.45;
        const dune = 0.5 + 0.5 * Math.sin(u * 6 + v * 2 + warp);
        const ripple = 0.5 + 0.5 * Math.sin(u * 22 + v * 8 + warp * 2.5);
        const shade = 0.68 + dune * 0.24 + ripple * 0.08 + (fine - 0.5) * 0.08;
        r = 242 * shade;
        g = 208 * shade;
        b = 152 * shade;
      } else if (kind === 'earth-rock-snow') {
        // Stratified alpine granite cliffs & crisp snow/frost pockets
        const strata = tileNoise(x, y, 3, 9, 1.4);
        const crag = tileNoise(x, y, 9, 7, 3.8);
        const snowMask = strata * 0.55 + crag * 0.45 > 0.64 ? 1 : 0;
        const rock = 135 + strata * 48 + fine * 28;
        if (snowMask) {
          r = 228 + fine * 24;
          g = 234 + fine * 20;
          b = 244 + fine * 10;
        } else {
          r = rock * 0.96;
          g = rock * 0.95;
          b = rock * 0.98;
        }
      } else if (kind === 'earth-ocean') {
        // Subtle sunlit ocean wave swells & marine foam crests
        const wave1 = 0.5 + 0.5 * Math.sin(u * 7 + v * 5 + Math.cos(u * 3 - v * 4));
        const wave2 = 0.5 + 0.5 * Math.sin(u * 15 - v * 11 + 1.2);
        const wv = wave1 * 0.65 + wave2 * 0.35;
        r = 148 + wv * 52 + fine * 12;
        g = 178 + wv * 52 + fine * 12;
        b = 205 + wv * 42 + fine * 8;
      } else if (kind === 'mars-sand') {
        // Martian wind-sculpted rusty red sand ripples & iron-oxide dunes
        const warp = Math.sin(u * 3 - v * 2) * 0.85;
        const dune = 0.5 + 0.5 * Math.sin(u * 7 + v * 3 + warp);
        const micro = 0.5 + 0.5 * Math.sin(u * 26 + v * 9 + warp * 2);
        const s = 0.66 + dune * 0.25 + micro * 0.09 + (fine - 0.5) * 0.09;
        r = 238 * s;
        g = 152 * s;
        b = 112 * s;
      } else if (kind === 'mars-basalt') {
        // Dark volcanic Martian basalt rock outcrops, fractured boulders & scree
        const nA = tileNoise(x, y, 6, 8, 2.1);
        const nB = tileNoise(x, y, 14, 11, 0.5);
        const crack = Math.abs(nA - 0.5) < 0.045 ? 0.58 : 1.0;
        const vCol = (106 + nB * 62 + fine * 34) * crack;
        r = vCol * 1.12;
        g = vCol * 0.86;
        b = vCol * 0.78;
      } else if (kind === 'mars-crater-dust') {
        // Dusty ochre impact regolith with pebble gravel
        const n = tileNoise(x, y, 8, 6, 4.2);
        const s = 146 + n * 58 + fine * 32;
        r = s * 1.14;
        g = s * 0.94;
        b = s * 0.78;
      } else if (kind === 'mars-ice') {
        // Polar layered CO2 frost & rosy dust bands
        const band = 0.5 + 0.5 * Math.sin(v * 9 + Math.sin(u * 3) * 0.6);
        r = 224 + band * 26 + (fine - 0.5) * 14;
        g = 216 + band * 28 + (fine - 0.5) * 14;
        b = 218 + band * 28 + (fine - 0.5) * 14;
      } else if (kind === 'moon-mare') {
        // Dark basaltic lunar mare regolith
        const n = tileNoise(x, y, 5, 6, 1.3);
        const vCol = 128 + n * 48 + fine * 30;
        r = vCol * 0.97;
        g = vCol * 0.99;
        b = vCol * 1.03;
      } else if (kind === 'moon-highlands') {
        // Bright pitted anorthosite lunar highlands
        const n = tileNoise(x, y, 7, 9, 2.8);
        const vCol = 176 + n * 48 + fine * 28;
        r = vCol;
        g = vCol;
        b = vCol * 1.02;
      } else if (kind === 'moon-bedrock') {
        // Angular crater-wall fractured lunar breccia & talus rock
        const n = tileNoise(x, y, 10, 12, 0.9);
        const crack = Math.abs(n - 0.5) < 0.05 ? 0.62 : 1.0;
        const vCol = (140 + med * 52 + fine * 40) * crack;
        r = vCol;
        g = vCol;
        b = vCol;
      } else {
        // Powdery bright lunar ejecta dust
        const n = tileNoise(x, y, 4, 5, 3.3);
        const vCol = 194 + n * 42 + fine * 18;
        r = vCol;
        g = vCol;
        b = vCol;
      }

      d[idx] = Math.max(0, Math.min(255, Math.round(r)));
      d[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      d[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Stamp surface-appropriate fine geometric features (pebbles, rocks, micro-craters, canopy flecks)
  if (
    kind === 'moon-mare' ||
    kind === 'moon-highlands' ||
    kind === 'mars-crater-dust' ||
    kind === 'moon-ejecta'
  ) {
    const craterCount = kind === 'moon-highlands' ? 54 : 34;
    for (let i = 0; i < craterCount; i++) {
      const cx = hash3(i, 1, 13) * size;
      const cy = hash3(i, 2, 23) * size;
      const rad = 3 + hash3(i, 3, 37) * 14;
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          const px = cx + ox;
          const py = cy + oy;
          if (px + rad < 0 || px - rad > size || py + rad < 0 || py - rad > size) continue;
          const g = ctx.createRadialGradient(px, py, rad * 0.12, px, py, rad);
          g.addColorStop(0.0, 'rgba(42, 42, 48, 0.45)');
          g.addColorStop(0.7, 'rgba(65, 65, 72, 0.25)');
          g.addColorStop(0.88, 'rgba(242, 242, 248, 0.34)');
          g.addColorStop(1.0, 'rgba(155, 155, 155, 0.0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  } else if (kind === 'mars-basalt' || kind === 'earth-rock-snow' || kind === 'moon-bedrock') {
    for (let i = 0; i < 60; i++) {
      const rx = hash3(i, 5, 19) * size;
      const ry = hash3(i, 7, 29) * size;
      const rw = 4 + hash3(i, 9, 43) * 14;
      const rh = 3 + hash3(i, 11, 53) * 10;
      const dark = i % 2 === 0;
      ctx.fillStyle = dark ? 'rgba(32, 28, 28, 0.34)' : 'rgba(225, 222, 218, 0.26)';
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          if (rx + ox + rw < 0 || rx + ox - rw > size || ry + oy + rh < 0 || ry + oy - rh > size) continue;
          ctx.fillRect(rx + ox, ry + oy, rw, rh);
        }
      }
    }
  } else if (kind === 'earth-grass') {
    for (let i = 0; i < 90; i++) {
      const cx = hash3(i, 3, 11) * size;
      const cy = hash3(i, 6, 17) * size;
      const rad = 4 + hash3(i, 8, 31) * 11;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(48, 92, 34, 0.24)' : 'rgba(148, 196, 86, 0.2)';
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          if (cx + ox + rad < 0 || cx + ox - rad > size || cy + oy + rad < 0 || cy + oy - rad > size) continue;
          ctx.beginPath();
          ctx.arc(cx + ox, cy + oy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  return wrapTex(c);
}

/** Computes normalized 4-channel biome texture blend weights [w0, w1, w2, w3] per vertex! */
function computeBiomeWeights(
  bodyId: BodyId,
  nx: number,
  ny: number,
  nz: number,
  elevM: number,
  slope: number,
  mapCol: THREE.Color
): [number, number, number, number] {
  const macroNoise = fbm3D(nx * 46, ny * 46, nz * 46, 2) * 0.22;
  let w0 = 0;
  let w1 = 0;
  let w2 = 0;
  let w3 = 0;

  if (bodyId === 'earth') {
    // 0: Grassland, 1: Desert Sand Dunes, 2: Alpine Rock & Snow, 3: Ocean Water
    const isOcean = elevM <= 1.2 || (mapCol.b > 0.12 && mapCol.b > mapCol.r * 1.42 && mapCol.b > mapCol.g * 1.12);
    if (isOcean) {
      return [0, 0, 0, 1];
    }
    const lat = Math.abs(ny);
    const rockSnow = smoothstep01((slope - 0.16) / 0.28) * 0.9 + smoothstep01((elevM - 780) / 680) * 0.95 + smoothstep01((lat - 0.74) / 0.14);
    // Warm arid hue on NASA map (Sahara, Arabia, Outback, Gobi, American SW) -> Desert Dunes!
    const aridness =
      smoothstep01((mapCol.r - mapCol.g * 0.94 + 0.03) / 0.14) *
      smoothstep01((mapCol.r - mapCol.b * 1.1) / 0.14) *
      (1 - smoothstep01((lat - 0.68) / 0.16));
    const desertScore = Math.max(0, Math.min(1, aridness + macroNoise * 0.6));
    w2 = Math.max(0, Math.min(1, rockSnow));
    const rem = Math.max(0, 1 - w2);
    w1 = rem * desertScore;
    w0 = rem * (1 - desertScore);
  } else if (bodyId === 'mars') {
    // 0: Red Wind-Rippled Sand, 1: Dark Basalt Rock, 2: Cratered Ochre Gravel, 3: Polar Ice
    const lat = Math.abs(ny);
    w3 = smoothstep01((lat - 0.81) / 0.1) * (elevM > -350 ? 1 : 0.4);
    const rem = 1 - w3;
    const albedo = mapCol.r * 0.5 + mapCol.g * 0.35 + mapCol.b * 0.15;
    const rockScore = Math.max(
      0,
      Math.min(1, smoothstep01((slope - 0.11) / 0.22) * 0.85 + smoothstep01((0.28 - albedo) / 0.18) * 0.75)
    );
    const sandScore = Math.max(0, Math.min(1, 0.58 + macroNoise * 1.4 - rockScore * 0.65));
    w1 = rem * rockScore;
    w0 = rem * (1 - rockScore) * sandScore;
    w2 = rem * (1 - rockScore) * (1 - sandScore);
  } else {
    // Moon — 0: Dark Mare Basalt, 1: Bright Highlands, 2: Crater Rim Bedrock, 3: Ray Ejecta Dust
    const albedo = mapCol.r * 0.33 + mapCol.g * 0.34 + mapCol.b * 0.33;
    w2 = smoothstep01((slope - 0.14) / 0.24);
    const rem = 1 - w2;
    const mare = smoothstep01((0.26 - albedo + macroNoise * 0.2) / 0.16);
    const ejecta = smoothstep01((albedo - 0.38 + macroNoise * 0.18) / 0.18);
    w0 = rem * mare;
    w3 = rem * (1 - mare) * ejecta;
    w1 = rem * (1 - mare) * (1 - ejecta);
  }

  const sum = w0 + w1 + w2 + w3;
  if (sum <= 1e-5) return [1, 0, 0, 0];
  return [w0 / sum, w1 / sum, w2 / sum, w3 / sum];
}

// ============================================================================
// SINGLE CONTINUOUS ADAPTIVE-NOISE 3D TERRAIN SURFACE + SMOOTH SURFACE BOULDERS
// ============================================================================

function createRegolithDetailTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const n1 = hash3(x, y, 13);
      const n2 = hash3(x >> 2, y >> 2, 37);
      const n3 = hash3(x >> 4, y >> 4, 71);
      const v = Math.round(126 + (n1 * 0.35 + n2 * 0.35 + n3 * 0.3) * 116);
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Stamp seamlessly wrapped procedural micro-craters & regolith pockmarks onto the tiled detail texture!
  for (let i = 0; i < 65; i++) {
    const cx = hash3(i, 1, 9) * size;
    const cy = hash3(i, 2, 17) * size;
    const rad = 5 + hash3(i, 3, 29) * 26;
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const px = cx + ox;
        const py = cy + oy;
        if (px + rad < 0 || px - rad > size || py + rad < 0 || py - rad > size) continue;
        const g = ctx.createRadialGradient(px, py, rad * 0.15, px, py, rad);
        g.addColorStop(0.0, 'rgba(58, 61, 68, 0.48)');
        g.addColorStop(0.68, 'rgba(76, 79, 86, 0.32)');
        g.addColorStop(0.86, 'rgba(232, 236, 242, 0.35)');
        g.addColorStop(1.0, 'rgba(155, 155, 155, 0.0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  // UVs are authored in fixed body-surface meters (1 tile = 240 m) so texture never stretches with altitude!
  tex.repeat.set(1, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Smooth monotonic non-linear coordinate warp: concentrates high vertex density directly beneath
 * the spacecraft while stretching seamlessly all the way to the distant planetary horizon.
 */
function warpGridCoord(t: number, centerDensity: number): number {
  const a = Math.abs(t);
  return Math.sign(t) * (centerDensity * a + (1 - centerDensity) * Math.pow(a, 2.75));
}

export class PlanetaryTerrainLOD {
  readonly group = new THREE.Group();

  // ONE single continuous adaptive surface mesh (zero discrete tiers, zero patch seams!)
  private readonly segments = 112;
  private terrainMesh: THREE.Mesh;
  private terrainMaterial: THREE.MeshStandardMaterial;
  private detailTex: THREE.CanvasTexture;
  private biomeTextures: Record<'earth' | 'mars' | 'moon', BiomeTexQuad>;
  private biomeUniforms: {
    uBiome0: { value: THREE.Texture };
    uBiome1: { value: THREE.Texture };
    uBiome2: { value: THREE.Texture };
    uBiome3: { value: THREE.Texture };
    uIsEarthOcean: { value: number };
  };

  // Reusable scratch arrays for zero-GC continuous rebuilds
  private heights: Float32Array;
  private dirsX: Float32Array;
  private dirsY: Float32Array;
  private dirsZ: Float32Array;
  private uOffsets: Float32Array;
  private vOffsets: Float32Array;

  // Anchor & rebuild state
  private anchorPlanetDir = new THREE.Vector3(1, 0, 0);
  private lastBuiltAltM = -1;
  private lastBuiltHalfExtentM = 0;
  private hasBuiltOnce = false;
  private activeBodyId: BodyId | null = null;
  private lastMapVersion = -1;
  private currentNoiseLevel = 0;

  // Deterministic 3D surface boulders smoothly fading in as you approach the landing zone
  private boulderMesh: THREE.InstancedMesh;
  private boulderAnchorDir = new THREE.Vector3(1, 0, 0);
  private lastBoulderKey = '';

  constructor() {
    ensurePlanetMapsLoaded();
    this.detailTex = createRegolithDetailTexture();

    this.biomeTextures = {
      earth: [
        makeBiomeTile('earth-grass'),
        makeBiomeTile('earth-desert'),
        makeBiomeTile('earth-rock-snow'),
        makeBiomeTile('earth-ocean'),
      ],
      mars: [
        makeBiomeTile('mars-sand'),
        makeBiomeTile('mars-basalt'),
        makeBiomeTile('mars-crater-dust'),
        makeBiomeTile('mars-ice'),
      ],
      moon: [
        makeBiomeTile('moon-mare'),
        makeBiomeTile('moon-highlands'),
        makeBiomeTile('moon-bedrock'),
        makeBiomeTile('moon-ejecta'),
      ],
    };

    this.biomeUniforms = {
      uBiome0: { value: this.biomeTextures.moon[0] },
      uBiome1: { value: this.biomeTextures.moon[1] },
      uBiome2: { value: this.biomeTextures.moon[2] },
      uBiome3: { value: this.biomeTextures.moon[3] },
      uIsEarthOcean: { value: 0 },
    };

    const segs = this.segments;
    const vertsPerSide = segs + 1;
    const vertCount = vertsPerSide * vertsPerSide;

    this.heights = new Float32Array(vertCount);
    this.dirsX = new Float32Array(vertCount);
    this.dirsY = new Float32Array(vertCount);
    this.dirsZ = new Float32Array(vertCount);
    this.uOffsets = new Float32Array(vertsPerSide);
    this.vOffsets = new Float32Array(vertsPerSide);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertCount * 3), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(vertCount * 3), 3));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(vertCount * 3), 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(vertCount * 2), 2));
    geo.setAttribute('aBiomeWeights', new THREE.BufferAttribute(new Float32Array(vertCount * 4), 4));

    const indices: number[] = [];
    for (let iz = 0; iz < segs; iz++) {
      for (let ix = 0; ix < segs; ix++) {
        const a = iz * vertsPerSide + ix;
        const b = a + 1;
        const c = (iz + 1) * vertsPerSide + ix;
        const d = c + 1;
        // Outward-facing CCW winding: (b - a) x (c - a) = tanU x tanV = +UP
        indices.push(a, b, c, b, d, c);
      }
    }
    geo.setIndex(indices);

    this.terrainMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: this.detailTex,
      bumpMap: this.detailTex,
      bumpScale: 1.6,
      roughness: 0.92,
      metalness: 0.04,
      transparent: false,
      opacity: 1,
    });

    // Multi-biome dual-scale PBR texture blending while preserving NASA regional colors & full sunlight/shadow!
    const bUniforms = this.biomeUniforms;
    this.terrainMaterial.customProgramCacheKey = () => 'planetary-multi-biome-terrain-v1';
    this.terrainMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uBiome0 = bUniforms.uBiome0;
      shader.uniforms.uBiome1 = bUniforms.uBiome1;
      shader.uniforms.uBiome2 = bUniforms.uBiome2;
      shader.uniforms.uBiome3 = bUniforms.uBiome3;
      shader.uniforms.uIsEarthOcean = bUniforms.uIsEarthOcean;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          attribute vec4 aBiomeWeights;
          varying vec4 vBiomeWeights;
          varying vec2 vBiomeUv;`
        )
        .replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
          vBiomeWeights = aBiomeWeights;
          vBiomeUv = uv;`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform sampler2D uBiome0;
          uniform sampler2D uBiome1;
          uniform sampler2D uBiome2;
          uniform sampler2D uBiome3;
          uniform float uIsEarthOcean;
          varying vec4 vBiomeWeights;
          varying vec2 vBiomeUv;`
        )
        .replace(
          '#include <map_fragment>',
          `vec2 uvMacro = vBiomeUv * 0.45;
          vec2 uvMid = vBiomeUv * 3.8;
          vec2 uvMicro = vBiomeUv * 16.5;
          vec3 b0 = texture2D(uBiome0, uvMacro).rgb * 0.36 + texture2D(uBiome0, uvMid).rgb * 0.38 + texture2D(uBiome0, uvMicro).rgb * 0.26;
          vec3 b1 = texture2D(uBiome1, uvMacro).rgb * 0.36 + texture2D(uBiome1, uvMid).rgb * 0.38 + texture2D(uBiome1, uvMicro).rgb * 0.26;
          vec3 b2 = texture2D(uBiome2, uvMacro).rgb * 0.36 + texture2D(uBiome2, uvMid).rgb * 0.38 + texture2D(uBiome2, uvMicro).rgb * 0.26;
          vec3 b3 = texture2D(uBiome3, uvMacro).rgb * 0.36 + texture2D(uBiome3, uvMid).rgb * 0.38 + texture2D(uBiome3, uvMicro).rgb * 0.26;
          vec4 bw = vBiomeWeights;
          float wSum = max(0.001, bw.x + bw.y + bw.z + bw.w);
          bw /= wSum;
          vec3 biomeTex = b0 * bw.x + b1 * bw.y + b2 * bw.z + b3 * bw.w;
          // Preserve exact NASA regional albedo brightness while blending crisp multi-scale biome patterns!
          float biomeLum = dot(biomeTex, vec3(0.299, 0.587, 0.114));
          vec3 biomeChroma = biomeTex / max(0.16, biomeLum);
          vec3 detailTone = mix(vec3(0.62 + biomeLum * 0.92), biomeTex * 1.65, 0.46);
          diffuseColor.rgb *= mix(vec3(1.0), detailTone * mix(vec3(1.0), biomeChroma, 0.44), 0.90);`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
          if (uIsEarthOcean > 0.5) {
            roughnessFactor = mix(roughnessFactor, 0.24, clamp(vBiomeWeights.w, 0.0, 1.0));
          }`
        );
    };

    this.terrainMesh = new THREE.Mesh(geo, this.terrainMaterial);
    this.terrainMesh.visible = false;
    this.terrainMesh.frustumCulled = false;
    this.group.add(this.terrainMesh);

    // 140 procedural 3D boulders scattered across the close approach zone (fading in smoothly!)
    const rockGeo = new THREE.DodecahedronGeometry(1.0, 1);
    const posAttr = rockGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const s = 0.78 + 0.42 * hash3(Math.round(vx * 10), Math.round(vy * 10), Math.round(vz * 10));
      posAttr.setXYZ(i, vx * s, vy * s * 0.72, vz * s);
    }
    rockGeo.computeVertexNormals();

    const rockMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0.04,
    });
    this.boulderMesh = new THREE.InstancedMesh(rockGeo, rockMat, 140);
    this.boulderMesh.visible = false;
    this.boulderMesh.frustumCulled = false;
    this.group.add(this.boulderMesh);
  }

  getActiveLodLabel(): string {
    if (!this.group.visible || !this.terrainMesh.visible || this.currentNoiseLevel <= 0) {
      return 'ORBITAL GLOBE';
    }
    return `NOISE ${this.currentNoiseLevel.toFixed(1)} / 5.0`;
  }

  private rebuildContinuousTerrain(
    bodyId: BodyId,
    radiusM: number,
    anchorDir: THREE.Vector3,
    altM: number,
    halfExtentM: number,
    centerDensity: number
  ): void {
    const segs = this.segments;
    const vertsPerSide = segs + 1;
    const posArr = (this.terrainMesh.geometry.getAttribute('position') as THREE.BufferAttribute)
      .array as Float32Array;
    const colArr = (this.terrainMesh.geometry.getAttribute('color') as THREE.BufferAttribute)
      .array as Float32Array;
    const uvArr = (this.terrainMesh.geometry.getAttribute('uv') as THREE.BufferAttribute)
      .array as Float32Array;
    const biomeArr = (this.terrainMesh.geometry.getAttribute('aBiomeWeights') as THREE.BufferAttribute)
      .array as Float32Array;

    // Orthonormal tangent basis in body-fixed frame centered at anchorDir
    const refUp =
      Math.abs(anchorDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tanU = new THREE.Vector3().crossVectors(refUp, anchorDir).normalize();
    const tanV = new THREE.Vector3().crossVectors(anchorDir, tanU).normalize();

    const anchorBase = anchorDir.clone().multiplyScalar(radiusM);
    const tmpCol = new THREE.Color();

    // Precompute non-linear warped U and V offsets in meters
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * 2 - 1; // [-1, 1]
      const off = warpGridCoord(t, centerDensity) * halfExtentM;
      this.uOffsets[i] = off;
      this.vOffsets[i] = off;
    }

    const clampedAlt = Math.max(0, altM);

    // 1. Sample continuous multi-octave noise heightfield with per-vertex distance/cell resolution!
    for (let iz = 0; iz <= segs; iz++) {
      const vOff = this.vOffsets[iz];
      const dvCell =
        iz === 0
          ? Math.abs(this.vOffsets[1] - vOff)
          : iz === segs
          ? Math.abs(vOff - this.vOffsets[segs - 1])
          : 0.5 * Math.abs(this.vOffsets[iz + 1] - this.vOffsets[iz - 1]);

      for (let ix = 0; ix <= segs; ix++) {
        const uOff = this.uOffsets[ix];
        const duCell =
          ix === 0
            ? Math.abs(this.uOffsets[1] - uOff)
            : ix === segs
            ? Math.abs(uOff - this.uOffsets[segs - 1])
            : 0.5 * Math.abs(this.uOffsets[ix + 1] - this.uOffsets[ix - 1]);

        const idx = iz * vertsPerSide + ix;
        const wx = anchorBase.x + tanU.x * uOff + tanV.x * vOff;
        const wy = anchorBase.y + tanU.y * uOff + tanV.y * vOff;
        const wz = anchorBase.z + tanU.z * uOff + tanV.z * vOff;
        const inv = 1 / Math.hypot(wx, wy, wz);
        const nx = wx * inv;
        const ny = wy * inv;
        const nz = wz * inv;

        this.dirsX[idx] = nx;
        this.dirsY[idx] = ny;
        this.dirsZ[idx] = nz;

        // Continuous effective resolution scale at this vertex: drives progressive noise octave fade-in!
        const horizDistM = Math.hypot(uOff, vOff);
        const dist3DM = Math.hypot(clampedAlt, horizDistM);
        const localCellM = Math.max(duCell, dvCell);
        const effScaleM = Math.max(localCellM * 1.15, dist3DM * 0.0042);

        let h = sampleTerrainHeightM(bodyId, nx, ny, nz, effScaleM);

        // Smooth outer horizon skirt blend into the nominal planet sphere (zero hard patch edge!)
        const edgeNorm = Math.max(Math.abs(uOff), Math.abs(vOff)) / Math.max(1, halfExtentM);
        if (edgeNorm > 0.76) {
          const edgeT = smoothstep01((edgeNorm - 0.76) / 0.24);
          h = h * (1 - edgeT) - 22.0 * edgeT;
        }

        this.heights[idx] = h;
      }
    }

    // 2. Write curved-planet vertices, seam-free world-locked meter UVs, and NASA-map-matched colors!
    const tileMeters = 240.0;
    const absAx = Math.abs(anchorDir.x);
    const absAy = Math.abs(anchorDir.y);
    const absAz = Math.abs(anchorDir.z);
    const uvAxis = absAy >= absAx && absAy >= absAz ? 'y' : absAx >= absAz ? 'x' : 'z';

    for (let iz = 0; iz <= segs; iz++) {
      const vOff = this.vOffsets[iz];
      const dvSpan = Math.max(
        1,
        this.vOffsets[Math.min(segs, iz + 1)] - this.vOffsets[Math.max(0, iz - 1)]
      );

      for (let ix = 0; ix <= segs; ix++) {
        const uOff = this.uOffsets[ix];
        const duSpan = Math.max(
          1,
          this.uOffsets[Math.min(segs, ix + 1)] - this.uOffsets[Math.max(0, ix - 1)]
        );
        const idx = iz * vertsPerSide + ix;
        const h = this.heights[idx];
        const nx = this.dirsX[idx];
        const ny = this.dirsY[idx];
        const nz = this.dirsZ[idx];
        const rFinal = radiusM + h;

        posArr[idx * 3] = nx * rFinal - anchorBase.x;
        posArr[idx * 3 + 1] = ny * rFinal - anchorBase.y;
        posArr[idx * 3 + 2] = nz * rFinal - anchorBase.z;

        // Seam-free dominant-axis planetary meter UVs (zero date-line seam, zero pole pinch, never stretches!)
        if (uvAxis === 'y') {
          uvArr[idx * 2] = (nx * radiusM) / tileMeters;
          uvArr[idx * 2 + 1] = (nz * radiusM) / tileMeters;
        } else if (uvAxis === 'x') {
          uvArr[idx * 2] = (nz * radiusM) / tileMeters;
          uvArr[idx * 2 + 1] = (ny * radiusM) / tileMeters;
        } else {
          uvArr[idx * 2] = (nx * radiusM) / tileMeters;
          uvArr[idx * 2 + 1] = (ny * radiusM) / tileMeters;
        }

        // True non-uniform-grid slope from neighbors
        const hL = this.heights[iz * vertsPerSide + Math.max(0, ix - 1)];
        const hR = this.heights[iz * vertsPerSide + Math.min(segs, ix + 1)];
        const hD = this.heights[Math.max(0, iz - 1) * vertsPerSide + ix];
        const hU = this.heights[Math.min(segs, iz + 1) * vertsPerSide + ix];
        const slope = Math.hypot((hR - hL) / duSpan, (hU - hD) / dvSpan);

        const dist3DM = Math.hypot(clampedAlt, Math.hypot(uOff, vOff));
        const fineW = bandWeight(dist3DM * 0.005, 80, 12);

        sampleTerrainVertexColor(bodyId, nx, ny, nz, h, slope, fineW, tmpCol);
        colArr[idx * 3] = tmpCol.r;
        colArr[idx * 3 + 1] = tmpCol.g;
        colArr[idx * 3 + 2] = tmpCol.b;

        const [bw0, bw1, bw2, bw3] = computeBiomeWeights(bodyId, nx, ny, nz, h, slope, tmpCol);
        biomeArr[idx * 4] = bw0;
        biomeArr[idx * 4 + 1] = bw1;
        biomeArr[idx * 4 + 2] = bw2;
        biomeArr[idx * 4 + 3] = bw3;
      }
    }

    (this.terrainMesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.terrainMesh.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    (this.terrainMesh.geometry.getAttribute('uv') as THREE.BufferAttribute).needsUpdate = true;
    (this.terrainMesh.geometry.getAttribute('aBiomeWeights') as THREE.BufferAttribute).needsUpdate = true;
    this.terrainMesh.geometry.computeVertexNormals();

    this.anchorPlanetDir.copy(anchorDir);
    this.lastBuiltAltM = clampedAlt;
    this.lastBuiltHalfExtentM = halfExtentM;
    this.hasBuiltOnce = true;
  }

  private rebuildBoulders(
    bodyId: BodyId,
    radiusM: number,
    quantizedFixedDir: THREE.Vector3
  ): void {
    const refUp =
      Math.abs(quantizedFixedDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tanU = new THREE.Vector3().crossVectors(refUp, quantizedFixedDir).normalize();
    const tanV = new THREE.Vector3().crossVectors(quantizedFixedDir, tanU).normalize();
    const anchorBase = quantizedFixedDir.clone().multiplyScalar(radiusM);

    const mat4 = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const euler = new THREE.Euler();
    const scale = new THREE.Vector3();
    const col = new THREE.Color();

    const baseTint =
      bodyId === 'mars'
        ? new THREE.Color(0x7c4129)
        : bodyId === 'earth'
        ? new THREE.Color(0x5d615c)
        : new THREE.Color(0x7a7e85);

    const count = this.boulderMesh.count;
    for (let i = 0; i < count; i++) {
      const [h1, h2, h3] = hash3Vec(
        i * 17 + 3,
        Math.round(quantizedFixedDir.x * 100),
        Math.round(quantizedFixedDir.z * 100)
      );
      const uOff = (h1 * 2 - 1) * 560;
      const vOff = (h2 * 2 - 1) * 560;

      const wx = anchorBase.x + tanU.x * uOff + tanV.x * vOff;
      const wy = anchorBase.y + tanU.y * uOff + tanV.y * vOff;
      const wz = anchorBase.z + tanU.z * uOff + tanV.z * vOff;
      const inv = 1 / Math.hypot(wx, wy, wz);
      const nx = wx * inv;
      const ny = wy * inv;
      const nz = wz * inv;
      const elev = sampleTerrainHeightM(bodyId, nx, ny, nz, 1.0);

      if (bodyId === 'earth' && elev <= 2.5) {
        scale.set(0, 0, 0);
        mat4.compose(pos.set(0, 0, 0), quat, scale);
        this.boulderMesh.setMatrixAt(i, mat4);
        continue;
      }

      const rockSize = 0.55 + Math.pow(h3, 2.2) * 4.2;
      const rFinal = radiusM + elev + rockSize * 0.22;
      pos.set(nx * rFinal - anchorBase.x, ny * rFinal - anchorBase.y, nz * rFinal - anchorBase.z);
      euler.set(h1 * 6.28, h2 * 6.28, h3 * 6.28);
      quat.setFromEuler(euler);
      scale.set(
        rockSize * (0.85 + h1 * 0.4),
        rockSize * (0.65 + h2 * 0.35),
        rockSize * (0.85 + h3 * 0.4)
      );
      mat4.compose(pos, quat, scale);
      this.boulderMesh.setMatrixAt(i, mat4);

      col.copy(baseTint);
      if (samplePlanetMapColor(bodyId, nx, ny, nz, col)) {
        col.multiplyScalar(0.68 + h2 * 0.4);
      } else {
        col.multiplyScalar(0.75 + h2 * 0.45);
      }
      this.boulderMesh.setColorAt(i, col);
    }

    this.boulderAnchorDir.copy(quantizedFixedDir);
    this.boulderMesh.instanceMatrix.needsUpdate = true;
    if (this.boulderMesh.instanceColor) this.boulderMesh.instanceColor.needsUpdate = true;
  }

  /**
   * Updates the single continuous adaptive planetary terrain surface around the spacecraft.
   * Continuously introduces deeper multi-octave noise & finer resolution as altitude decreases!
   */
  update(
    bodyId: BodyId,
    shipPosRelBody: Vec3D,
    planetRotY: number,
    mapView: boolean
  ): void {
    const body = CELESTIAL_BODIES[bodyId];
    const rMag = Math.hypot(shipPosRelBody.x, shipPosRelBody.y, shipPosRelBody.z);
    const altM = rMag - body.radiusM;
    const maxTerrainAltM = 140_000;

    if (mapView || !bodyHasSolidTerrain(bodyId) || altM > maxTerrainAltM) {
      this.group.visible = false;
      this.terrainMesh.visible = false;
      this.boulderMesh.visible = false;
      this.currentNoiseLevel = 0;
      return;
    }

    this.group.visible = true;
    this.terrainMesh.visible = true;

    const clampedAlt = Math.max(0, altM);
    // Smoothly scale horizon extent & center vertex density with altitude (no discrete LOD jumps!)
    const halfExtentM = Math.min(88_000, Math.max(6_500, 5_600 + Math.sqrt(clampedAlt) * 260));
    const altLog = Math.max(0, Math.min(1, Math.log10(Math.max(15, clampedAlt) / 15) / 3.85));
    const centerDensity = 0.018 + altLog * 0.305;
    const centerCellM = ((halfExtentM * 2) / this.segments) * centerDensity;

    // Live continuous noise octave readout at spacecraft nadir (smoothly ramps 1.0 -> 5.0!)
    const nadirEffScaleM = Math.max(centerCellM * 1.15, clampedAlt * 0.0042);
    const [w1, w2, w3, w4, w5] = computeContinuousNoiseWeights(nadirEffScaleM);
    this.currentNoiseLevel = w1 + w2 + w3 + w4 + w5;

    // Smoothly increase micro-bump strength as you approach the surface
    const proximity01 = 1 - altLog;
    this.terrainMaterial.bumpScale = 0.15 + proximity01 * proximity01 * 1.85;

    // Smooth opacity dissolve only at the top orbital transition (72 km -> 110 km); opaque solid below!
    if (clampedAlt > 72_000) {
      const fade = Math.max(0, 1 - (clampedAlt - 72_000) / (maxTerrainAltM - 72_000));
      if (!this.terrainMaterial.transparent) {
        this.terrainMaterial.transparent = true;
        this.terrainMaterial.needsUpdate = true;
      }
      this.terrainMaterial.opacity = fade;
    } else {
      if (this.terrainMaterial.transparent) {
        this.terrainMaterial.transparent = false;
        this.terrainMaterial.opacity = 1;
        this.terrainMaterial.needsUpdate = true;
      }
    }

    const ux = shipPosRelBody.x / Math.max(1, rMag);
    const uy = shipPosRelBody.y / Math.max(1, rMag);
    const uz = shipPosRelBody.z / Math.max(1, rMag);
    const [fx, fy, fz] = worldDirToBodyFixed(ux, uy, uz, planetRotY);
    const curFixedDir = new THREE.Vector3(fx, fy, fz).normalize();

    const forceRebuild =
      !this.hasBuiltOnce ||
      this.activeBodyId !== bodyId ||
      this.lastMapVersion !== planetMapsVersion;

    if (forceRebuild) {
      this.activeBodyId = bodyId;
      this.lastMapVersion = planetMapsVersion;
      this.lastBoulderKey = '';
      if (bodyId === 'earth' || bodyId === 'mars' || bodyId === 'moon') {
        const quad = this.biomeTextures[bodyId];
        this.biomeUniforms.uBiome0.value = quad[0];
        this.biomeUniforms.uBiome1.value = quad[1];
        this.biomeUniforms.uBiome2.value = quad[2];
        this.biomeUniforms.uBiome3.value = quad[3];
        this.biomeUniforms.uIsEarthOcean.value = bodyId === 'earth' ? 1 : 0;
      }
    }

    // Check smooth horizontal drift OR smooth altitude/extent change to trigger continuous morph update
    const surfaceDriftM = curFixedDir.angleTo(this.anchorPlanetDir) * body.radiusM;
    const driftThresholdM = Math.max(16, centerCellM * 2.2);
    const altDelta = Math.abs(clampedAlt - this.lastBuiltAltM);
    const altThresholdM = Math.max(18, this.lastBuiltAltM * 0.085);
    const extentDeltaRatio =
      this.lastBuiltHalfExtentM > 0
        ? Math.abs(halfExtentM - this.lastBuiltHalfExtentM) / this.lastBuiltHalfExtentM
        : 1;

    if (
      forceRebuild ||
      surfaceDriftM > driftThresholdM ||
      altDelta > altThresholdM ||
      extentDeltaRatio > 0.06
    ) {
      this.rebuildContinuousTerrain(
        bodyId,
        body.radiusM,
        curFixedDir,
        clampedAlt,
        halfExtentM,
        centerDensity
      );
    }

    // Transform single continuous terrain mesh from body-fixed into floating-origin world meters
    const cosR = Math.cos(planetRotY);
    const sinR = Math.sin(planetRotY);

    const axFixed = this.anchorPlanetDir.x * body.radiusM;
    const ayFixed = this.anchorPlanetDir.y * body.radiusM;
    const azFixed = this.anchorPlanetDir.z * body.radiusM;
    const axWorld = axFixed * cosR + azFixed * sinR;
    const ayWorld = ayFixed;
    const azWorld = -axFixed * sinR + azFixed * cosR;

    this.terrainMesh.position.set(
      axWorld - shipPosRelBody.x,
      ayWorld - shipPosRelBody.y,
      azWorld - shipPosRelBody.z
    );
    this.terrainMesh.rotation.set(0, planetRotY, 0);

    // Scatter deterministic 3D boulders smoothly within 3.8 km altitude!
    if (clampedAlt < 3_800) {
      this.boulderMesh.visible = true;
      const bSnapRad = 180 / body.radiusM;
      const qx = Math.round(fx / bSnapRad) * bSnapRad;
      const qy = Math.round(fy / bSnapRad) * bSnapRad;
      const qz = Math.round(fz / bSnapRad) * bSnapRad;
      const qLen = Math.hypot(qx, qy, qz) || 1;
      const qDir = new THREE.Vector3(qx / qLen, qy / qLen, qz / qLen);
      const bKey = `${bodyId}:${Math.round(fx / bSnapRad)}:${Math.round(fy / bSnapRad)}:${Math.round(
        fz / bSnapRad
      )}`;

      if (this.lastBoulderKey !== bKey) {
        this.lastBoulderKey = bKey;
        this.rebuildBoulders(bodyId, body.radiusM, qDir);
      }

      const bxFixed = this.boulderAnchorDir.x * body.radiusM;
      const byFixed = this.boulderAnchorDir.y * body.radiusM;
      const bzFixed = this.boulderAnchorDir.z * body.radiusM;
      const bxWorld = bxFixed * cosR + bzFixed * sinR;
      const byWorld = byFixed;
      const bzWorld = -bxFixed * sinR + bzFixed * cosR;

      this.boulderMesh.position.set(
        bxWorld - shipPosRelBody.x,
        byWorld - shipPosRelBody.y,
        bzWorld - shipPosRelBody.z
      );
      this.boulderMesh.rotation.set(0, planetRotY, 0);
    } else {
      this.boulderMesh.visible = false;
    }
  }
}
