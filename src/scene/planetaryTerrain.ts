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

interface DemGridData {
  width: number;
  height: number;
  /** Exact real-world elevation in meters (NASA MOLA / LOLA / NOAA ETOPO2) */
  elevM: Float32Array;
}

const planetMapPixels: Partial<Record<BodyId, PixelMapData>> = {};
const planetDemGrids: Partial<Record<BodyId, DemGridData>> = {};
let planetMapsVersion = 0;
let planetMapsLoadingStarted = false;

function loadImageToPixels(bodyId: BodyId, url: string): void {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const w = Math.min(2048, img.naturalWidth || 2048);
    const h = Math.min(1024, img.naturalHeight || 1024);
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

/**
 * Decodes our lossless 16-bit RG-packed global planetary DEM PNG (NASA MOLA / NASA LOLA / NOAA ETOPO2)
 * into a native Float32Array of exact real-world meters!
 */
function loadDemGrid(bodyId: BodyId, url: string, minM: number, maxM: number): void {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (!w || !h) return;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, w, h);
    const d = ctx.getImageData(0, 0, w, h).data;
    const count = w * h;
    const elevM = new Float32Array(count);
    const scale = (maxM - minM) / 65535;
    for (let i = 0; i < count; i++) {
      const p = i * 4;
      const u16 = (d[p] << 8) | d[p + 1];
      elevM[i] = minM + u16 * scale;
    }
    planetDemGrids[bodyId] = { width: w, height: h, elevM };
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
  loadDemGrid('mars', '/textures/mars_dem.png', -9000, 22000);
  loadDemGrid('moon', '/textures/moon_dem.png', -10000, 11000);
  loadDemGrid('earth', '/textures/earth_dem.png', -11000, 9000);
}

export function hasRealDemLoaded(bodyId: BodyId): boolean {
  return Boolean(planetDemGrids[bodyId]);
}

/** Catmull-Rom 1D cubic interpolation helper for silky-smooth, ridge-preserving DEM terrain */
function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

/**
 * Bicubically samples the real global NASA MOLA / LOLA / NOAA ETOPO2 digital elevation model
 * in exact physical meters at body-fixed unit normal (nx, ny, nz).
 */
function sampleRealDemHeightM(
  bodyId: BodyId,
  nx: number,
  ny: number,
  nz: number
): number | null {
  const dem = planetDemGrids[bodyId];
  if (!dem) return null;

  let phi = Math.atan2(nz, -nx);
  if (phi < 0) phi += Math.PI * 2;
  const u = phi / (Math.PI * 2);
  const theta = Math.acos(Math.max(-1, Math.min(1, ny)));
  const v = theta / Math.PI;

  const w = dem.width;
  const h = dem.height;
  const fx = u * w - 0.5;
  const fy = v * h - 0.5;
  const ix = Math.floor(fx);
  const iy = Math.floor(fy);
  const tx = fx - ix;
  const ty = fy - iy;

  const data = dem.elevM;
  const xm1 = ((ix - 1) % w + w) % w;
  const x0 = ((ix % w) + w) % w;
  const x1 = (ix + 1 + w) % w;
  const x2 = (ix + 2 + w) % w;

  const sampleRow = (ry: number): number => {
    const cy = ry < 0 ? 0 : ry >= h ? h - 1 : ry;
    const rowOff = cy * w;
    return catmullRom(
      data[rowOff + xm1],
      data[rowOff + x0],
      data[rowOff + x1],
      data[rowOff + x2],
      tx
    );
  };

  const r0 = sampleRow(iy - 1);
  const r1 = sampleRow(iy);
  const r2 = sampleRow(iy + 1);
  const r3 = sampleRow(iy + 2);
  return catmullRom(r0, r1, r2, r3, ty);
}

// High-resolution Grand Canyon Colorado River gorge polyline (lonDeg, latDeg, halfWidthKm, depthM)
// Sharpens the iconic 16–24 km wide, 1.6 km deep Grand Canyon beyond 8 km global ETOPO2 grid spacing!
const GRAND_CANYON_NODES: [number, number, number, number][] = [
  [-111.78, 36.18, 7.5, 1150],
  [-111.95, 36.04, 9.5, 1450],
  [-112.12, 36.09, 11.5, 1580],
  [-112.34, 36.20, 10.5, 1520],
  [-112.56, 36.34, 9.5, 1420],
  [-112.82, 36.28, 8.5, 1320],
  [-113.10, 36.18, 8.0, 1180],
  [-113.42, 35.86, 7.0, 950],
];

function sampleEarthGrandCanyonCarveM(nx: number, ny: number, nz: number): number {
  // Ultra-fast early reject outside Arizona/Colorado Plateau bounding box (~99.95% of Earth!)
  if (ny < 0.575 || ny > 0.606 || nx < -0.42 || nx > -0.24 || nz < 0.68 || nz > 0.80) {
    return 0;
  }
  const latDeg = Math.asin(Math.max(-1, Math.min(1, ny))) * (180 / Math.PI);
  let phi = Math.atan2(nz, -nx);
  if (phi < 0) phi += Math.PI * 2;
  const lonDeg = (phi / (Math.PI * 2)) * 360 - 180;
  if (latDeg < 35.4 || latDeg > 36.8 || lonDeg < -113.8 || lonDeg > -111.3) {
    return 0;
  }

  const cosLat = Math.cos(latDeg * (Math.PI / 180));
  const kmPerDegLat = 111.32;
  const kmPerDegLon = 111.32 * cosLat;

  // Meander warp so the gorge walls have realistic temples, buttes & side alcoves
  const warpLat = (fbm3D(nx * 260, ny * 260, nz * 260, 2) - 0.0) * 0.035;
  const warpLon = (fbm3D(nx * 260 + 5.1, ny * 260 - 3.3, nz * 260 + 2.4, 2) - 0.0) * 0.045;
  const pLon = lonDeg + warpLon;
  const pLat = latDeg + warpLat;

  let bestCarve = 0;
  for (let i = 0; i < GRAND_CANYON_NODES.length - 1; i++) {
    const [ax, ay, aw, ad] = GRAND_CANYON_NODES[i];
    const [bx, by, bw, bd] = GRAND_CANYON_NODES[i + 1];
    const abx = (bx - ax) * kmPerDegLon;
    const aby = (by - ay) * kmPerDegLat;
    const apx = (pLon - ax) * kmPerDegLon;
    const apy = (pLat - ay) * kmPerDegLat;
    const abLenSq = Math.max(0.01, abx * abx + aby * aby);
    const t = Math.max(0, Math.min(1, (apx * abx + apy * aby) / abLenSq));
    const dx = apx - abx * t;
    const dy = apy - aby * t;
    const distKm = Math.hypot(dx, dy);
    const halfW = aw + (bw - aw) * t;
    if (distKm >= halfW) continue;

    const u = distKm / halfW; // 0 = Colorado River centerline, 1 = Rim
    // Classic stepped Grand Canyon profile: steep Coconino/Redwall upper rim -> Tonto bench -> deep Inner Gorge!
    const rimDrop = 1 - smoothstep01((u - 0.42) / 0.58);
    const innerGorge = 1 - smoothstep01(u / 0.24);
    const depth = (ad + (bd - ad) * t) * (rimDrop * 0.66 + innerGorge * 0.34);
    if (depth > bestCarve) bestCarve = depth;
  }
  return bestCarve;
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
 * Fast real-altitude macro terrain elevation (meters relative to nominal planetary radiusM)
 * driven directly by NASA MOLA (Mars), NASA LOLA (Moon), and NOAA ETOPO2 (Earth) global DEMs!
 * Used by the Horizon Macro Terrain mesh extending all the way to the curved planetary horizon
 * AND as the exact large-scale elevation foundation for high-detail near terrain.
 */
export function sampleMacroTerrainHeightM(
  bodyId: BodyId,
  nx: number,
  ny: number,
  nz: number
): number {
  const demH = sampleRealDemHeightM(bodyId, nx, ny, nz);

  if (bodyId === 'mars') {
    if (demH !== null) {
      // Exact NASA MOLA real altitudes: Valles Marineris 7.5–9 km deep, Olympus Mons +21 km, Hellas -8 km!
      return demH;
    }
    const [wx, wy, wz] = warpDomain3D(nx, ny, nz, 12, 0.055);
    const dichotomy = fbm3D(wx * 9, wy * 9, wz * 9, 4) * 1150;
    const shieldHills = Math.pow(Math.max(0, ridged3D(wx * 26, wy * 26, wz * 26, 4) - 0.18), 1.35) * 2450;
    const riftField = fbm3D(wx * 21 + 2.5, wy * 21 - 5.1, wz * 21 + 1.3, 3);
    const canyonCarve = Math.min(1.0, valleyChannelMask(riftField, 0.135) * 1.45) * 2150;
    return dichotomy + shieldHills - canyonCarve;
  }

  if (bodyId === 'moon') {
    if (demH !== null) {
      // Exact NASA LOLA real lunar altitudes (-8.8 km South Pole–Aitken Basin to +10.5 km farside highlands)
      return demH;
    }
    const [wx, wy, wz] = warpDomain3D(nx, ny, nz, 10, 0.045);
    return (
      fbm3D(wx * 8, wy * 8, wz * 8, 4) * 1450 +
      Math.pow(Math.max(0, ridged3D(wx * 22, wy * 22, wz * 22, 4) - 0.24), 1.45) * 2150 +
      craterField3D(nx * 55, ny * 55, nz * 55, 0.36) * 920
    );
  }

  if (bodyId === 'earth') {
    if (demH !== null) {
      if (demH <= 0.5) return 0;
      const gcCarve = sampleEarthGrandCanyonCarveM(nx, ny, nz);
      if (gcCarve > 0) {
        return Math.max(420, demH - gcCarve);
      }
      return demH;
    }
    if (planetMapPixels.earth && isEarthOceanPixel(nx, ny, nz)) return 0;
    const [wx, wy, wz] = warpDomain3D(nx, ny, nz, 14, 0.048);
    const continent = fbm3D(nx * 10, ny * 10, nz * 10, 4);
    if (!planetMapPixels.earth && continent < -0.06) return 0;
    const landMask = planetMapPixels.earth ? 1.0 : Math.min(1, (continent + 0.06) / 0.22);
    const rollingHills = (fbm3D(wx * 38, wy * 38, wz * 38, 4) * 0.5 + 0.5) * 920;
    const alpinePeaks =
      Math.pow(Math.max(0, ridged3D(wx * 56, wy * 56, wz * 56, 4) - 0.22), 1.55) * 3200;
    return Math.max(2.0, (rollingHills + alpinePeaks) * landMask);
  }

  return 0;
}

/**
 * Deterministic continuous planetary terrain elevation in meters relative to radiusM.
 * Combines real NASA MOLA / LOLA / NOAA ETOPO2 global altitude data with progressive
 * multi-scale geological detail (stratified canyon walls, craters, ridges, rocks) as you approach!
 */
export function sampleTerrainHeightM(
  bodyId: BodyId,
  nx: number,
  ny: number,
  nz: number,
  effScaleM = 1.0
): number {
  const [, w2, w3, w4, w5] = computeContinuousNoiseWeights(effScaleM);
  const macroH = sampleMacroTerrainHeightM(bodyId, nx, ny, nz);

  if (bodyId === 'moon') {
    let h = macroH;
    if (w2 > 0.001) {
      const midHills = fbm3D(nx * 165, ny * 165, nz * 165, 3) * 115;
      h += (craterField3D(nx * 360, ny * 360, nz * 360, 0.34) * 155 + midHills) * w2;
    }
    if (w3 > 0.001) {
      h +=
        (craterField3D(nx * 2100, ny * 2100, nz * 2100, 0.28) * 32 +
          (ridged3D(nx * 1350, ny * 1350, nz * 1350, 2) - 0.45) * 22) *
        w3;
    }
    if (w4 > 0.001) {
      const fine =
        fbm3D(nx * 5800, ny * 5800, nz * 5800, 3) * 9.0 +
        craterField3D(nx * 9200, ny * 9200, nz * 9200, 0.24) * 4.8;
      h += fine * w4;
    }
    if (w5 > 0.001) {
      h += fbm3D(nx * 25000, ny * 25000, nz * 25000, 2) * 1.9 * w5;
    }
    return h;
  }

  if (bodyId === 'mars') {
    // Preserve exact real MOLA canyon & mountain altitudes while adding stratified sedimentary canyon ledges!
    let h = macroH;
    if (w2 > 0.001) {
      const terraced = smoothTerrace(macroH, 420, 0.56);
      const strataMix = (terraced - macroH) * 0.26;
      const rollingHills = fbm3D(nx * 145, ny * 145, nz * 145, 3) * 145;
      const craters = craterField3D(nx * 320, ny * 320, nz * 320, 0.28) * 135;
      h += (strataMix + rollingHills + craters) * w2;
    }
    if (w3 > 0.001) {
      const yardangs = (ridged3D(nx * 1150, ny * 1150, nz * 1150, 3) - 0.42) * 52;
      h += (fbm3D(nx * 1400, ny * 1400, nz * 1400, 3) * 42 + yardangs) * w3;
    }
    if (w4 > 0.001) {
      h += fbm3D(nx * 7400, ny * 7400, nz * 7400, 3) * 8.5 * w4;
    }
    if (w5 > 0.001) {
      h += fbm3D(nx * 23000, ny * 23000, nz * 23000, 2) * 1.8 * w5;
    }
    return h;
  }

  if (bodyId === 'earth') {
    // Oceans sit flat at 0 m sea level!
    if (macroH <= 0.5) return 0;
    const coastFade = Math.min(1, macroH / 120);
    const mountainFactor = Math.min(1.6, 0.35 + (macroH / 2200) * 1.25);

    let h = macroH;
    if (w2 > 0.001) {
      // Stratified canyon ledges + sharp alpine sub-peaks on real mountain ranges
      const terraceDelta = (smoothTerrace(macroH, 260, 0.52) - macroH) * 0.22;
      const foothills =
        fbm3D(nx * 210, ny * 210, nz * 210, 3) * 110 * mountainFactor +
        (ridged3D(nx * 360, ny * 360, nz * 360, 2) - 0.42) * 135 * mountainFactor;
      h += (terraceDelta + foothills) * coastFade * w2;
    }
    if (w3 > 0.001) {
      const ravines = (ridged3D(nx * 1650, ny * 1650, nz * 1650, 3) - 0.4) * 38 * mountainFactor;
      h += ravines * coastFade * w3;
    }
    if (w4 > 0.001) {
      h += fbm3D(nx * 5400, ny * 5400, nz * 5400, 2) * 8.5 * coastFade * w4;
    }
    if (w5 > 0.001) {
      h += fbm3D(nx * 18500, ny * 18500, nz * 18500, 2) * 1.6 * coastFade * w5;
    }
    return Math.max(1.5, h);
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
    // Subtle alpine snow-cap whitening on Earth's highest sunlit mountain peaks (> 3,100 m)
    // and warm stratified sandstone rim tint inside arid canyons (like Grand Canyon!)
    if (bodyId === 'earth') {
      if (elevM > 3100) {
        const snowMix = Math.min(0.86, (elevM - 3100) / 1650) * Math.max(0.22, 1 - slope * 0.82);
        target.lerp(new THREE.Color(0.92, 0.95, 0.98), snowMix);
      } else if (slope > 0.14 && target.r > target.g * 0.95) {
        const strata = 0.5 + 0.5 * Math.sin(elevM * 0.032);
        target.lerp(
          new THREE.Color(0.68 + strata * 0.14, 0.34 + strata * 0.1, 0.22 + strata * 0.06),
          Math.min(0.45, slope * 0.7)
        );
      }
    } else if (bodyId === 'mars' && slope > 0.12) {
      // Exposed dark basalt & ochre sedimentary canyon walls along Valles Marineris escarpments!
      const strata = 0.5 + 0.5 * Math.sin(elevM * 0.018);
      target.multiplyScalar(0.82 + strata * 0.26);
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

interface BiomeTilePair {
  albedo: THREE.CanvasTexture;
  normal: THREE.CanvasTexture;
}

function wrapTex(canvas: HTMLCanvasElement, isColor = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates an exact pixel-matched tangent-space normal map from a seamlessly tiling
 * scalar height buffer using a 3x3 Sobel filter with periodic wraparound!
 */
function buildNormalMapFromHeight(
  heightBuf: Float32Array,
  size: number,
  strength: number
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const at = (x: number, y: number) =>
    heightBuf[((y + size) % size) * size + ((x + size) % size)];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = at(x - 1, y - 1);
      const t = at(x, y - 1);
      const tr = at(x + 1, y - 1);
      const l = at(x - 1, y);
      const r = at(x + 1, y);
      const bl = at(x - 1, y + 1);
      const b = at(x, y + 1);
      const br = at(x + 1, y + 1);

      const dX = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dY = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;

      // Canvas y increases downward while OpenGL UV v increases upward (flipY=true), so -dh/dv = +dh/dy!
      let nx = -dX;
      let ny = dY;
      let nz = 1.0;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;

      const idx = (y * size + x) * 4;
      d[idx] = Math.max(0, Math.min(255, Math.round((nx * 0.5 + 0.5) * 255)));
      d[idx + 1] = Math.max(0, Math.min(255, Math.round((ny * 0.5 + 0.5) * 255)));
      d[idx + 2] = Math.max(0, Math.min(255, Math.round((nz * 0.5 + 0.5) * 255)));
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return wrapTex(c, false);
}

/** Synthesizes a seamlessly tiling 256×256 procedural terrain biome albedo AND its exact matching normal map! */
function makeBiomeTilePair(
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
): BiomeTilePair {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const hBuf = new Float32Array(size * size);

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

  let normalStrength = 1.65;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const pIdx = y * size + x;
      const fine = hash3(x, y, 17);
      const med = hash3(x >> 2, y >> 2, 41);
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      let r = 180;
      let g = 180;
      let b = 180;
      let hVal = 0.5;

      if (kind === 'earth-grass') {
        // Lush mottled meadow grass, hedgerow tufts, & rich organic foliage texture (ZERO craters!)
        const tuft = tileNoise(x, y, 5, 4, 0.7) * 0.55 + tileNoise(x, y, 11, 13, 2.3) * 0.45;
        const blade = fine * 0.35 + med * 0.65;
        r = 122 + tuft * 54 + blade * 24;
        g = 172 + tuft * 62 + blade * 22;
        b = 104 + tuft * 40 + blade * 18;
        hVal = tuft * 0.68 + blade * 0.32;
        normalStrength = 1.25;
      } else if (kind === 'earth-desert') {
        // Sculpted golden sand dunes with wind-rippled crests & quartz sparkle
        const warp = Math.sin(u * 2 + v * 3) * 0.9 + Math.cos(u * 4 - v * 2) * 0.45;
        const dune = 0.5 + 0.5 * Math.sin(u * 6 + v * 2 + warp);
        const ripple = 0.5 + 0.5 * Math.sin(u * 22 + v * 8 + warp * 2.5);
        const shade = 0.68 + dune * 0.24 + ripple * 0.08 + (fine - 0.5) * 0.08;
        r = 242 * shade;
        g = 208 * shade;
        b = 152 * shade;
        hVal = dune * 0.76 + ripple * 0.2 + fine * 0.04;
        normalStrength = 2.0;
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
          hVal = 0.72 + strata * 0.16 + fine * 0.06;
        } else {
          r = rock * 0.96;
          g = rock * 0.95;
          b = rock * 0.98;
          hVal = strata * 0.52 + crag * 0.36 + fine * 0.12;
        }
        normalStrength = 2.35;
      } else if (kind === 'earth-ocean') {
        // Smooth sunlit ocean wave swells & marine foam crests
        const wave1 = 0.5 + 0.5 * Math.sin(u * 7 + v * 5 + Math.cos(u * 3 - v * 4));
        const wave2 = 0.5 + 0.5 * Math.sin(u * 15 - v * 11 + 1.2);
        const wv = wave1 * 0.65 + wave2 * 0.35;
        r = 148 + wv * 52 + fine * 12;
        g = 178 + wv * 52 + fine * 12;
        b = 205 + wv * 42 + fine * 8;
        hVal = wv;
        normalStrength = 0.85;
      } else if (kind === 'mars-sand') {
        // Martian wind-sculpted rusty red sand ripples & iron-oxide dunes
        const warp = Math.sin(u * 3 - v * 2) * 0.85;
        const dune = 0.5 + 0.5 * Math.sin(u * 7 + v * 3 + warp);
        const micro = 0.5 + 0.5 * Math.sin(u * 26 + v * 9 + warp * 2);
        const s = 0.66 + dune * 0.25 + micro * 0.09 + (fine - 0.5) * 0.09;
        r = 238 * s;
        g = 152 * s;
        b = 112 * s;
        hVal = dune * 0.74 + micro * 0.22 + fine * 0.04;
        normalStrength = 2.05;
      } else if (kind === 'mars-basalt') {
        // Dark volcanic Martian basalt rock outcrops, fractured boulders & scree
        const nA = tileNoise(x, y, 6, 8, 2.1);
        const nB = tileNoise(x, y, 14, 11, 0.5);
        const crack = Math.abs(nA - 0.5) < 0.045 ? 0.58 : 1.0;
        const vCol = (106 + nB * 62 + fine * 34) * crack;
        r = vCol * 1.12;
        g = vCol * 0.86;
        b = vCol * 0.78;
        hVal = (nB * 0.65 + fine * 0.25) * crack;
        normalStrength = 2.4;
      } else if (kind === 'mars-crater-dust') {
        // Dusty ochre impact regolith with pebble gravel
        const n = tileNoise(x, y, 8, 6, 4.2);
        const s = 146 + n * 58 + fine * 32;
        r = s * 1.14;
        g = s * 0.94;
        b = s * 0.78;
        hVal = n * 0.65 + fine * 0.35;
        normalStrength = 1.9;
      } else if (kind === 'mars-ice') {
        // Polar layered CO2 frost & rosy dust bands
        const band = 0.5 + 0.5 * Math.sin(v * 9 + Math.sin(u * 3) * 0.6);
        r = 224 + band * 26 + (fine - 0.5) * 14;
        g = 216 + band * 28 + (fine - 0.5) * 14;
        b = 218 + band * 28 + (fine - 0.5) * 14;
        hVal = band * 0.82 + fine * 0.18;
        normalStrength = 1.1;
      } else if (kind === 'moon-mare') {
        // Dark basaltic lunar mare regolith
        const n = tileNoise(x, y, 5, 6, 1.3);
        const vCol = 128 + n * 48 + fine * 30;
        r = vCol * 0.97;
        g = vCol * 0.99;
        b = vCol * 1.03;
        hVal = n * 0.62 + fine * 0.38;
        normalStrength = 1.95;
      } else if (kind === 'moon-highlands') {
        // Bright pitted anorthosite lunar highlands
        const n = tileNoise(x, y, 7, 9, 2.8);
        const vCol = 176 + n * 48 + fine * 28;
        r = vCol;
        g = vCol;
        b = vCol * 1.02;
        hVal = n * 0.66 + fine * 0.34;
        normalStrength = 2.1;
      } else if (kind === 'moon-bedrock') {
        // Angular crater-wall fractured lunar breccia & talus rock
        const n = tileNoise(x, y, 10, 12, 0.9);
        const crack = Math.abs(n - 0.5) < 0.05 ? 0.62 : 1.0;
        const vCol = (140 + med * 52 + fine * 40) * crack;
        r = vCol;
        g = vCol;
        b = vCol;
        hVal = (med * 0.58 + fine * 0.32) * crack;
        normalStrength = 2.35;
      } else {
        // Powdery bright lunar ejecta dust
        const n = tileNoise(x, y, 4, 5, 3.3);
        const vCol = 194 + n * 42 + fine * 18;
        r = vCol;
        g = vCol;
        b = vCol;
        hVal = n * 0.72 + fine * 0.28;
        normalStrength = 1.6;
      }

      hBuf[pIdx] = hVal;
      d[idx] = Math.max(0, Math.min(255, Math.round(r)));
      d[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      d[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  // Helper to stamp a matching height feature into hBuf with exact periodic tiling
  const stampHeightCircle = (cx: number, cy: number, rad: number, fn: (u: number) => number) => {
    const rCeil = Math.ceil(rad);
    for (let dy = -rCeil; dy <= rCeil; dy++) {
      for (let dx = -rCeil; dx <= rCeil; dx++) {
        const dist = Math.hypot(dx, dy);
        if (dist > rad) continue;
        const px = ((Math.round(cx) + dx) % size + size) % size;
        const py = ((Math.round(cy) + dy) % size + size) % size;
        hBuf[py * size + px] += fn(dist / rad);
      }
    }
  };

  // Stamp surface-appropriate fine geometric features into BOTH albedo AND exact matching hBuf!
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
      stampHeightCircle(cx, cy, rad, (u) => {
        if (u < 0.72) {
          const b = u / 0.72;
          return (b * b - 1.0) * 0.42;
        }
        const rimT = (u - 0.72) / 0.28;
        return Math.sin(rimT * Math.PI) * 0.16;
      });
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
      const deltaH = dark ? -0.18 : 0.22;
      const x0 = Math.floor(rx);
      const y0 = Math.floor(ry);
      const wi = Math.ceil(rw);
      const hi = Math.ceil(rh);
      for (let dy = 0; dy < hi; dy++) {
        for (let dx = 0; dx < wi; dx++) {
          const px = ((x0 + dx) % size + size) % size;
          const py = ((y0 + dy) % size + size) % size;
          hBuf[py * size + px] += deltaH;
        }
      }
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
      const tuftH = i % 3 === 0 ? 0.22 : 0.14;
      stampHeightCircle(cx, cy, rad, (u) => (1 - u * u) * tuftH);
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

  return {
    albedo: wrapTex(c, true),
    normal: buildNormalMapFromHeight(hBuf, size, normalStrength),
  };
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

function createNeutralWhiteTexture(): THREE.DataTexture {
  const data = new Uint8Array([255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255]);
  const tex = new THREE.DataTexture(data, 2, 2);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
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

  // High-detail adaptive near terrain mesh (112x112 warped grid)
  private readonly segments = 112;
  private terrainMesh: THREE.Mesh;
  private terrainMaterial: THREE.MeshStandardMaterial;

  // Lower-quality Horizon-Reaching Macro Terrain mesh (polar spherical-cap extending to geometric horizon!)
  private readonly horizonAzSegs = 96;
  private readonly horizonRadRings = 44;
  private horizonMesh: THREE.Mesh;
  private horizonMaterial: THREE.MeshStandardMaterial;
  private horizonAnchorDir = new THREE.Vector3(1, 0, 0);
  private lastHorizonBuiltAltM = -1;
  private lastHorizonRadiusM = 0;
  private hasHorizonBuiltOnce = false;
  private horizonHeights: Float32Array;
  private horizonDirsX: Float32Array;
  private horizonDirsY: Float32Array;
  private horizonDirsZ: Float32Array;

  private uvAnchorTex: THREE.DataTexture;
  private biomeTextures: Record<'earth' | 'mars' | 'moon', BiomeTexQuad>;
  private biomeNormalTextures: Record<'earth' | 'mars' | 'moon', BiomeTexQuad>;
  private biomeUniforms: {
    uBiome0: { value: THREE.Texture };
    uBiome1: { value: THREE.Texture };
    uBiome2: { value: THREE.Texture };
    uBiome3: { value: THREE.Texture };
    uBiomeNorm0: { value: THREE.Texture };
    uBiomeNorm1: { value: THREE.Texture };
    uBiomeNorm2: { value: THREE.Texture };
    uBiomeNorm3: { value: THREE.Texture };
    uNormalStrength: { value: number };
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
    this.uvAnchorTex = createNeutralWhiteTexture();

    const eGrass = makeBiomeTilePair('earth-grass');
    const eDesert = makeBiomeTilePair('earth-desert');
    const eRockSnow = makeBiomeTilePair('earth-rock-snow');
    const eOcean = makeBiomeTilePair('earth-ocean');

    const mSand = makeBiomeTilePair('mars-sand');
    const mBasalt = makeBiomeTilePair('mars-basalt');
    const mCrater = makeBiomeTilePair('mars-crater-dust');
    const mIce = makeBiomeTilePair('mars-ice');

    const lMare = makeBiomeTilePair('moon-mare');
    const lHigh = makeBiomeTilePair('moon-highlands');
    const lBedrock = makeBiomeTilePair('moon-bedrock');
    const lEjecta = makeBiomeTilePair('moon-ejecta');

    this.biomeTextures = {
      earth: [eGrass.albedo, eDesert.albedo, eRockSnow.albedo, eOcean.albedo],
      mars: [mSand.albedo, mBasalt.albedo, mCrater.albedo, mIce.albedo],
      moon: [lMare.albedo, lHigh.albedo, lBedrock.albedo, lEjecta.albedo],
    };

    this.biomeNormalTextures = {
      earth: [eGrass.normal, eDesert.normal, eRockSnow.normal, eOcean.normal],
      mars: [mSand.normal, mBasalt.normal, mCrater.normal, mIce.normal],
      moon: [lMare.normal, lHigh.normal, lBedrock.normal, lEjecta.normal],
    };

    this.biomeUniforms = {
      uBiome0: { value: this.biomeTextures.moon[0] },
      uBiome1: { value: this.biomeTextures.moon[1] },
      uBiome2: { value: this.biomeTextures.moon[2] },
      uBiome3: { value: this.biomeTextures.moon[3] },
      uBiomeNorm0: { value: this.biomeNormalTextures.moon[0] },
      uBiomeNorm1: { value: this.biomeNormalTextures.moon[1] },
      uBiomeNorm2: { value: this.biomeNormalTextures.moon[2] },
      uBiomeNorm3: { value: this.biomeNormalTextures.moon[3] },
      uNormalStrength: { value: 0.9 },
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
      map: this.uvAnchorTex,
      roughness: 0.92,
      metalness: 0.04,
      transparent: false,
      opacity: 1,
    });

    // Multi-biome dual-scale PBR texture + exact pixel-matched tangent-space normal map blending!
    const bUniforms = this.biomeUniforms;
    this.terrainMaterial.customProgramCacheKey = () => 'planetary-multi-biome-terrain-norm-v2';
    this.terrainMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uBiome0 = bUniforms.uBiome0;
      shader.uniforms.uBiome1 = bUniforms.uBiome1;
      shader.uniforms.uBiome2 = bUniforms.uBiome2;
      shader.uniforms.uBiome3 = bUniforms.uBiome3;
      shader.uniforms.uBiomeNorm0 = bUniforms.uBiomeNorm0;
      shader.uniforms.uBiomeNorm1 = bUniforms.uBiomeNorm1;
      shader.uniforms.uBiomeNorm2 = bUniforms.uBiomeNorm2;
      shader.uniforms.uBiomeNorm3 = bUniforms.uBiomeNorm3;
      shader.uniforms.uNormalStrength = bUniforms.uNormalStrength;
      shader.uniforms.uIsEarthOcean = bUniforms.uIsEarthOcean;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          attribute vec4 aBiomeWeights;
          varying vec4 vBiomeWeights;
          varying vec2 vBiomeUv;
          varying vec3 vTerrainEyePos;`
        )
        .replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
          vBiomeWeights = aBiomeWeights;
          vBiomeUv = uv;`
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
          vTerrainEyePos = mvPosition.xyz;`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform sampler2D uBiome0;
          uniform sampler2D uBiome1;
          uniform sampler2D uBiome2;
          uniform sampler2D uBiome3;
          uniform sampler2D uBiomeNorm0;
          uniform sampler2D uBiomeNorm1;
          uniform sampler2D uBiomeNorm2;
          uniform sampler2D uBiomeNorm3;
          uniform float uNormalStrength;
          uniform float uIsEarthOcean;
          varying vec4 vBiomeWeights;
          varying vec2 vBiomeUv;
          varying vec3 vTerrainEyePos;`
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
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
          {
            vec2 uvMacroN = vBiomeUv * 0.45;
            vec2 uvMidN = vBiomeUv * 3.8;
            vec2 uvMicroN = vBiomeUv * 16.5;
            vec3 n0 = (texture2D(uBiomeNorm0, uvMacroN).xyz * 2.0 - 1.0) * 0.36
                    + (texture2D(uBiomeNorm0, uvMidN).xyz * 2.0 - 1.0) * 0.38
                    + (texture2D(uBiomeNorm0, uvMicroN).xyz * 2.0 - 1.0) * 0.26;
            vec3 n1 = (texture2D(uBiomeNorm1, uvMacroN).xyz * 2.0 - 1.0) * 0.36
                    + (texture2D(uBiomeNorm1, uvMidN).xyz * 2.0 - 1.0) * 0.38
                    + (texture2D(uBiomeNorm1, uvMicroN).xyz * 2.0 - 1.0) * 0.26;
            vec3 n2 = (texture2D(uBiomeNorm2, uvMacroN).xyz * 2.0 - 1.0) * 0.36
                    + (texture2D(uBiomeNorm2, uvMidN).xyz * 2.0 - 1.0) * 0.38
                    + (texture2D(uBiomeNorm2, uvMicroN).xyz * 2.0 - 1.0) * 0.26;
            vec3 n3 = (texture2D(uBiomeNorm3, uvMacroN).xyz * 2.0 - 1.0) * 0.36
                    + (texture2D(uBiomeNorm3, uvMidN).xyz * 2.0 - 1.0) * 0.38
                    + (texture2D(uBiomeNorm3, uvMicroN).xyz * 2.0 - 1.0) * 0.26;
            vec4 bwN = vBiomeWeights;
            bwN /= max(0.001, bwN.x + bwN.y + bwN.z + bwN.w);
            vec3 mapN = n0 * bwN.x + n1 * bwN.y + n2 * bwN.z + n3 * bwN.w;
            mapN.xy *= uNormalStrength;
            mapN = normalize(mapN);

            vec3 q0 = dFdx(vTerrainEyePos);
            vec3 q1 = dFdy(vTerrainEyePos);
            vec2 st0 = dFdx(vBiomeUv);
            vec2 st1 = dFdy(vBiomeUv);
            vec3 N = normalize(normal);
            vec3 q1perp = cross(q1, N);
            vec3 q0perp = cross(N, q0);
            vec3 T = q1perp * st0.x + q0perp * st1.x;
            vec3 B = q1perp * st0.y + q0perp * st1.y;
            float det = max(dot(T, T), dot(B, B));
            if (det > 1e-10) {
              float invScale = inversesqrt(det);
              normal = normalize(mat3(T * invScale, B * invScale, N) * mapN);
            }
          }`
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

    // Lower-quality Horizon-Reaching Macro Terrain (polar annular spherical-cap extending out to the true planetary horizon!)
    const hAz = this.horizonAzSegs;
    const hRad = this.horizonRadRings;
    const hCols = hAz + 1;
    const hRows = hRad + 1;
    const hVertCount = hCols * hRows;
    this.horizonHeights = new Float32Array(hVertCount);
    this.horizonDirsX = new Float32Array(hVertCount);
    this.horizonDirsY = new Float32Array(hVertCount);
    this.horizonDirsZ = new Float32Array(hVertCount);

    const hGeo = new THREE.BufferGeometry();
    hGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(hVertCount * 3), 3));
    hGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(hVertCount * 3), 3));
    hGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(hVertCount * 3), 3));

    const hIndices: number[] = [];
    for (let ir = 0; ir < hRad; ir++) {
      for (let ia = 0; ia < hAz; ia++) {
        const a = ir * hCols + ia;
        const b = a + 1;
        const c = (ir + 1) * hCols + ia;
        const d = c + 1;
        // Outward-facing CCW winding on spherical cap: (c - a) x (b - a) = radialOut x tangentCCW = +UP
        hIndices.push(a, c, b, b, c, d);
      }
    }
    hGeo.setIndex(hIndices);

    this.horizonMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.03,
      transparent: false,
      opacity: 1,
    });
    this.horizonMesh = new THREE.Mesh(hGeo, this.horizonMaterial);
    this.horizonMesh.visible = false;
    this.horizonMesh.frustumCulled = false;
    this.group.add(this.horizonMesh);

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
    const demTag = this.activeBodyId && hasRealDemLoaded(this.activeBodyId) ? 'DEM' : 'NOISE';
    const horKm = Math.round(this.lastHorizonRadiusM / 1000);
    return `${demTag} ${this.currentNoiseLevel.toFixed(1)} · ${horKm} km HORIZON`;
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

        // Smoothly blend outer high-detail perimeter right into exact macro DEM height of the Horizon Terrain mesh!
        const edgeNorm = Math.max(Math.abs(uOff), Math.abs(vOff)) / Math.max(1, halfExtentM);
        if (edgeNorm > 0.78) {
          const edgeT = smoothstep01((edgeNorm - 0.78) / 0.22);
          const hMacro = sampleMacroTerrainHeightM(bodyId, nx, ny, nz);
          h = h * (1 - edgeT) + hMacro * edgeT;
        }
        // Vertical skirt drop ONLY on the outermost 1-vertex ring so near mesh plunges cleanly beneath horizonMesh (zero sky seam!)
        if (ix === 0 || ix === segs || iz === 0 || iz === segs) {
          h -= Math.max(140, halfExtentM * 0.014);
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

  /**
   * Rebuilds the lower-quality Horizon-Reaching Macro Terrain mesh extending seamlessly from the
   * outer edge of the near high-detail terrain all the way out to the curved planetary horizon!
   * Uses exact spherical geodesic projection so massive features (like Valles Marineris or Grand Canyon)
   * remain true-scale and undistorted across 300–1,200+ km!
   */
  private rebuildHorizonTerrain(
    bodyId: BodyId,
    radiusM: number,
    anchorDir: THREE.Vector3,
    altM: number,
    nearHalfExtentM: number,
    horizonRadiusM: number
  ): void {
    const hAz = this.horizonAzSegs;
    const hRad = this.horizonRadRings;
    const cols = hAz + 1;

    const posArr = (this.horizonMesh.geometry.getAttribute('position') as THREE.BufferAttribute)
      .array as Float32Array;
    const colArr = (this.horizonMesh.geometry.getAttribute('color') as THREE.BufferAttribute)
      .array as Float32Array;

    const refUp =
      Math.abs(anchorDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tanU = new THREE.Vector3().crossVectors(refUp, anchorDir).normalize();
    const tanV = new THREE.Vector3().crossVectors(anchorDir, tanU).normalize();
    const anchorBase = anchorDir.clone().multiplyScalar(radiusM);
    const tmpCol = new THREE.Color();

    // Subtle planet-authentic atmospheric aerial perspective haze across 100–900 km horizon vistas!
    const hasAtmo = bodyId === 'earth' || bodyId === 'mars';
    const hazeColor =
      bodyId === 'earth'
        ? new THREE.Color(0x6da6e6)
        : bodyId === 'mars'
        ? new THREE.Color(0xc97b52)
        : new THREE.Color(0x000000);
    const hazeScaleDistM = bodyId === 'earth' ? 620_000 : 780_000;

    // Inner radius starts strictly inside ALL 4 sides of the square near mesh (0.56 * nearHalfExtentM) so zero sky seam can EVER appear!
    const rInner = Math.max(1_800, nearHalfExtentM * 0.56);
    const rOuter = Math.max(rInner * 2.4, horizonRadiusM);
    const ringDists = new Float32Array(hRad + 1);
    for (let ir = 0; ir <= hRad; ir++) {
      const t = ir / hRad;
      // Smooth non-linear ring growth: finer spacing across 10–150 km canyon vistas, wider out toward 600+ km horizon!
      ringDists[ir] = rInner + (rOuter - rInner) * (0.12 * t + 0.88 * Math.pow(t, 2.35));
    }

    const cosPhi = new Float32Array(cols);
    const sinPhi = new Float32Array(cols);
    for (let ia = 0; ia <= hAz; ia++) {
      const phi = (ia / hAz) * Math.PI * 2;
      cosPhi[ia] = Math.cos(phi);
      sinPhi[ia] = Math.sin(phi);
    }

    // 1. Sample true spherical geodesic macro DEM heights
    for (let ir = 0; ir <= hRad; ir++) {
      const distM = ringDists[ir];
      const psi = distM / radiusM;
      const cPsi = Math.cos(psi);
      const sPsi = Math.sin(psi);
      const tRing = ir / hRad;

      // Gently depress ONLY deep inside the overlap zone (r < 0.94*nearHalfExtentM) so terrainMesh wins depth cleanly while seam at 1.0 is 0 m offset!
      const overlapT =
        distM < nearHalfExtentM * 0.94
          ? smoothstep01((nearHalfExtentM * 0.94 - distM) / Math.max(1, nearHalfExtentM * 0.24))
          : 0;
      const apronDrop = overlapT * Math.max(18, nearHalfExtentM * 0.0018);

      // Smoothly tuck the final horizon rim into the orbital planet sphere
      const outerT = tRing > 0.88 ? smoothstep01((tRing - 0.88) / 0.12) : 0;

      for (let ia = 0; ia <= hAz; ia++) {
        const idx = ir * cols + ia;
        const tx = cosPhi[ia] * tanU.x + sinPhi[ia] * tanV.x;
        const ty = cosPhi[ia] * tanU.y + sinPhi[ia] * tanV.y;
        const tz = cosPhi[ia] * tanU.z + sinPhi[ia] * tanV.z;

        const nx = anchorDir.x * cPsi + tx * sPsi;
        const ny = anchorDir.y * cPsi + ty * sPsi;
        const nz = anchorDir.z * cPsi + tz * sPsi;

        this.horizonDirsX[idx] = nx;
        this.horizonDirsY[idx] = ny;
        this.horizonDirsZ[idx] = nz;

        let h = sampleMacroTerrainHeightM(bodyId, nx, ny, nz) - apronDrop;
        if (outerT > 0) {
          h = h * (1 - outerT) - 220 * outerT;
        }
        this.horizonHeights[idx] = h;
      }
    }

    // 2. Write curved-planet vertices & NASA-map-matched relief + atmospheric aerial perspective colors!
    for (let ir = 0; ir <= hRad; ir++) {
      const distM = ringDists[ir];
      const drSpan = Math.max(
        50,
        ringDists[Math.min(hRad, ir + 1)] - ringDists[Math.max(0, ir - 1)]
      );
      const daSpan = Math.max(50, (2 * Math.PI * distM * 2) / hAz);
      const aerialMix = hasAtmo
        ? Math.min(0.42, (1 - Math.exp(-distM / hazeScaleDistM)) * 0.52)
        : 0;

      for (let ia = 0; ia <= hAz; ia++) {
        const idx = ir * cols + ia;
        const h = this.horizonHeights[idx];
        const nx = this.horizonDirsX[idx];
        const ny = this.horizonDirsY[idx];
        const nz = this.horizonDirsZ[idx];
        const rFinal = radiusM + h;

        posArr[idx * 3] = nx * rFinal - anchorBase.x;
        posArr[idx * 3 + 1] = ny * rFinal - anchorBase.y;
        posArr[idx * 3 + 2] = nz * rFinal - anchorBase.z;

        const iaL = ia === 0 ? hAz - 1 : ia - 1;
        const iaR = ia === hAz ? 1 : ia + 1;
        const hL = this.horizonHeights[ir * cols + iaL];
        const hR = this.horizonHeights[ir * cols + iaR];
        const hIn = this.horizonHeights[Math.max(0, ir - 1) * cols + ia];
        const hOut = this.horizonHeights[Math.min(hRad, ir + 1) * cols + ia];
        const slope = Math.hypot((hR - hL) / daSpan, (hOut - hIn) / drSpan);

        sampleTerrainVertexColor(bodyId, nx, ny, nz, h, slope, 0, tmpCol);
        if (aerialMix > 0.005) {
          tmpCol.lerp(hazeColor, aerialMix);
        }
        colArr[idx * 3] = tmpCol.r;
        colArr[idx * 3 + 1] = tmpCol.g;
        colArr[idx * 3 + 2] = tmpCol.b;
      }
    }

    (this.horizonMesh.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.horizonMesh.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
    this.horizonMesh.geometry.computeVertexNormals();

    this.horizonAnchorDir.copy(anchorDir);
    this.lastHorizonBuiltAltM = Math.max(0, altM);
    this.lastHorizonRadiusM = rOuter;
    this.hasHorizonBuiltOnce = true;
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
    const maxTerrainAltM = 240_000;

    if (mapView || !bodyHasSolidTerrain(bodyId) || altM > maxTerrainAltM) {
      this.group.visible = false;
      this.terrainMesh.visible = false;
      this.horizonMesh.visible = false;
      this.boulderMesh.visible = false;
      this.currentNoiseLevel = 0;
      return;
    }

    this.group.visible = true;
    this.terrainMesh.visible = true;
    this.horizonMesh.visible = true;

    const ux = shipPosRelBody.x / Math.max(1, rMag);
    const uy = shipPosRelBody.y / Math.max(1, rMag);
    const uz = shipPosRelBody.z / Math.max(1, rMag);
    const [fx, fy, fz] = worldDirToBodyFixed(ux, uy, uz, planetRotY);
    const curFixedDir = new THREE.Vector3(fx, fy, fz).normalize();

    // True height above local real DEM terrain (keeps near detail razor-sharp even on +3.6 km canyon rims or -3.8 km canyon floors!)
    const localGroundM = sampleMacroTerrainHeightM(bodyId, curFixedDir.x, curFixedDir.y, curFixedDir.z);
    const clampedAlt = Math.max(0, altM - localGroundM);

    // Smoothly scale high-detail near extent & center vertex density with AGL altitude
    const halfExtentM = Math.min(82_000, Math.max(8_000, 6_400 + Math.sqrt(clampedAlt) * 245));
    const altLog = Math.max(0, Math.min(1, Math.log10(Math.max(15, clampedAlt) / 15) / 3.85));
    const centerDensity = 0.018 + altLog * 0.305;
    const centerCellM = ((halfExtentM * 2) / this.segments) * centerDensity;

    // Exact geometric planetary horizon distance at current altitude (plus distant mountain rim horizon reach!)
    const hHorizonRef = Math.max(2_400, clampedAlt + Math.max(0, localGroundM) + 1_800);
    const dShipHorizon = Math.sqrt(2 * body.radiusM * hHorizonRef + hHorizonRef * hHorizonRef);
    const dPeakHorizon = Math.sqrt(2 * body.radiusM * 14_000);
    const horizonRadiusM = Math.max(
      halfExtentM * 2.2,
      Math.min(body.radiusM * 0.42, dShipHorizon + dPeakHorizon)
    );

    // Live continuous noise octave readout at spacecraft nadir (smoothly ramps 1.0 -> 5.0!)
    const nadirEffScaleM = Math.max(centerCellM * 1.15, clampedAlt * 0.0042);
    const [w1, w2, w3, w4, w5] = computeContinuousNoiseWeights(nadirEffScaleM);
    this.currentNoiseLevel = w1 + w2 + w3 + w4 + w5;

    // Smoothly increase matched biome normal-map relief strength as you descend closer to the surface
    const proximity01 = 1 - altLog;
    this.biomeUniforms.uNormalStrength.value = 0.18 + proximity01 * proximity01 * 1.12;

    // Smooth opacity dissolve only at the top orbital transition (145 km -> 240 km); opaque solid below!
    if (altM > 145_000) {
      const fade = Math.max(0, 1 - (altM - 145_000) / (maxTerrainAltM - 145_000));
      if (!this.terrainMaterial.transparent) {
        this.terrainMaterial.transparent = true;
        this.terrainMaterial.needsUpdate = true;
      }
      this.terrainMaterial.opacity = fade;
      if (!this.horizonMaterial.transparent) {
        this.horizonMaterial.transparent = true;
        this.horizonMaterial.needsUpdate = true;
      }
      this.horizonMaterial.opacity = fade;
    } else {
      if (this.terrainMaterial.transparent) {
        this.terrainMaterial.transparent = false;
        this.terrainMaterial.opacity = 1;
        this.terrainMaterial.needsUpdate = true;
      }
      if (this.horizonMaterial.transparent) {
        this.horizonMaterial.transparent = false;
        this.horizonMaterial.opacity = 1;
        this.horizonMaterial.needsUpdate = true;
      }
    }

    const forceRebuild =
      !this.hasBuiltOnce ||
      !this.hasHorizonBuiltOnce ||
      this.activeBodyId !== bodyId ||
      this.lastMapVersion !== planetMapsVersion;

    if (forceRebuild) {
      this.activeBodyId = bodyId;
      this.lastMapVersion = planetMapsVersion;
      this.lastBoulderKey = '';
      if (bodyId === 'earth' || bodyId === 'mars' || bodyId === 'moon') {
        const quad = this.biomeTextures[bodyId];
        const normQuad = this.biomeNormalTextures[bodyId];
        this.biomeUniforms.uBiome0.value = quad[0];
        this.biomeUniforms.uBiome1.value = quad[1];
        this.biomeUniforms.uBiome2.value = quad[2];
        this.biomeUniforms.uBiome3.value = quad[3];
        this.biomeUniforms.uBiomeNorm0.value = normQuad[0];
        this.biomeUniforms.uBiomeNorm1.value = normQuad[1];
        this.biomeUniforms.uBiomeNorm2.value = normQuad[2];
        this.biomeUniforms.uBiomeNorm3.value = normQuad[3];
        this.biomeUniforms.uIsEarthOcean.value = bodyId === 'earth' ? 1 : 0;
      }
    }

    // 1. Rebuild high-detail near terrain when moving or changing altitude
    const surfaceDriftM = curFixedDir.angleTo(this.anchorPlanetDir) * body.radiusM;
    const driftThresholdM = Math.max(18, centerCellM * 2.2);
    const altDelta = Math.abs(clampedAlt - this.lastBuiltAltM);
    const altThresholdM = Math.max(20, this.lastBuiltAltM * 0.085);
    const extentDeltaRatio =
      this.lastBuiltHalfExtentM > 0
        ? Math.abs(halfExtentM - this.lastBuiltHalfExtentM) / this.lastBuiltHalfExtentM
        : 1;

    const nearNeedsRebuild =
      forceRebuild ||
      surfaceDriftM > driftThresholdM ||
      altDelta > altThresholdM ||
      extentDeltaRatio > 0.06;

    if (nearNeedsRebuild) {
      this.rebuildContinuousTerrain(
        bodyId,
        body.radiusM,
        curFixedDir,
        clampedAlt,
        halfExtentM,
        centerDensity
      );
    }

    // 2. Rebuild lower-quality Horizon Macro Terrain whenever near extent shifts or ship drifts meaningfully!
    const horDriftM = curFixedDir.angleTo(this.horizonAnchorDir) * body.radiusM;
    const horDriftThreshM = Math.max(850, halfExtentM * 0.08);
    const horRadiusDeltaRatio =
      this.lastHorizonRadiusM > 0
        ? Math.abs(horizonRadiusM - this.lastHorizonRadiusM) / this.lastHorizonRadiusM
        : 1;
    if (
      forceRebuild ||
      horDriftM > horDriftThreshM ||
      horRadiusDeltaRatio > 0.06 ||
      extentDeltaRatio > 0.06 ||
      Math.abs(clampedAlt - this.lastHorizonBuiltAltM) > Math.max(400, this.lastHorizonBuiltAltM * 0.14)
    ) {
      this.rebuildHorizonTerrain(
        bodyId,
        body.radiusM,
        curFixedDir,
        clampedAlt,
        halfExtentM,
        horizonRadiusM
      );
    }

    // Transform both continuous near terrain & horizon macro terrain into floating-origin world meters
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

    const hxFixed = this.horizonAnchorDir.x * body.radiusM;
    const hyFixed = this.horizonAnchorDir.y * body.radiusM;
    const hzFixed = this.horizonAnchorDir.z * body.radiusM;
    const hxWorld = hxFixed * cosR + hzFixed * sinR;
    const hyWorld = hyFixed;
    const hzWorld = -hxFixed * sinR + hzFixed * cosR;

    this.horizonMesh.position.set(
      hxWorld - shipPosRelBody.x,
      hyWorld - shipPosRelBody.y,
      hzWorld - shipPosRelBody.z
    );
    this.horizonMesh.rotation.set(0, planetRotY, 0);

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
