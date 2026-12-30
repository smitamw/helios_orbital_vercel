import * as THREE from 'three';

export type BodyId = 'sun' | 'earth' | 'moon' | 'mars' | 'jupiter';

export interface AtmosphereLayer {
  altM: number;
  densityKgM3: number;
  tempK: number;
}

export interface AtmosphereSpec {
  /** Top boundary of noticeable aerodynamic atmosphere (m) */
  topAltM: number;
  /** Surface/1-bar reference pressure (Pa) */
  surfacePressurePa: number;
  /** Gas specific constant R_specific (J/(kg·K)) & adiabatic index gamma */
  gasConstant: number;
  gamma: number;
  /** Sutton-Graves convective heating coefficient k (SI: W / (m^2 * (kg/m^4)^0.5 * (m/s)^3)) */
  suttonGravesK: number;
  /** Planetary sidereal angular rotation speed around +Y (rad/s) */
  rotationRadS: number;
  /** Dominant entry shock plasma glow color */
  plasmaColorHex: number;
  plasmaCoreColorHex: number;
  /** Atmospheric visual glow shell outer scale relative to radius */
  visualShellScale: number;
  /** Piecewise altitude-density-temperature profile (sorted ascending by altM) */
  layers: AtmosphereLayer[];
}

export interface CelestialBodyDef {
  id: BodyId;
  name: string;
  parent: BodyId | null;
  /** Physical radius in meters */
  radiusM: number;
  /** Standard gravitational parameter mu = G * M (m^3 / s^2) */
  mu: number;
  /** Sphere of influence radius in meters (Infinity for Sun) */
  soiM: number;
  /** Circular orbit radius around parent in meters (0 for Sun) */
  orbitRadiusM: number;
  /** Initial orbital phase angle in radians */
  initialPhaseRad: number;
  /** Average distance from Sun in AU */
  nominalAU: number;
  /** Sidereal rotation rate around +Y in rad/s (scales directly with timewarp!) */
  rotationRadS: number;
  /** Radiation belt peak mSv/day (Van Allen / Jovian) */
  beltPeakMSvDay: number;
  /** Radiation belt inner & outer radii in body radii */
  beltInnerR: number;
  beltOuterR: number;
  colorHex: number;
  atmosphereColorHex?: number;
  atmosphere?: AtmosphereSpec;
}

export const AU_M = 1.495978707e11;

export const CELESTIAL_BODIES: Record<BodyId, CelestialBodyDef> = {
  sun: {
    id: 'sun',
    name: 'Sol (Deep Space)',
    parent: null,
    radiusM: 6.9634e8,
    mu: 1.3271244e20,
    soiM: Infinity,
    orbitRadiusM: 0,
    initialPhaseRad: 0,
    nominalAU: 0,
    rotationRadS: (2 * Math.PI) / (25.38 * 86400),
    beltPeakMSvDay: 0,
    beltInnerR: 0,
    beltOuterR: 0,
    colorHex: 0xfff0c4,
  },
  earth: {
    id: 'earth',
    name: 'Earth',
    parent: 'sun',
    radiusM: 6.371e6,
    mu: 3.986004418e14,
    soiM: 9.24e8,
    orbitRadiusM: 1.0 * AU_M,
    initialPhaseRad: 0.3,
    nominalAU: 1.0,
    rotationRadS: (2 * Math.PI) / 86164, // Real 23h 56m 4s sidereal Earth day!
    beltPeakMSvDay: 38.0,
    beltInnerR: 1.2,
    beltOuterR: 4.8,
    colorHex: 0x3b86e0,
    atmosphereColorHex: 0x56b4ff,
    atmosphere: {
      // US Standard Atmosphere 1976 + MSISE upper thermosphere
      topAltM: 175_000,
      surfacePressurePa: 101325,
      gasConstant: 287.05,
      gamma: 1.4,
      suttonGravesK: 1.7415e-4,
      rotationRadS: (2 * Math.PI) / 86164,
      plasmaColorHex: 0xff6e24,
      plasmaCoreColorHex: 0xfff0c2,
      visualShellScale: 1.028,
      layers: [
        { altM: 0, densityKgM3: 1.225, tempK: 288 },
        { altM: 15_000, densityKgM3: 0.1948, tempK: 217 },
        { altM: 30_000, densityKgM3: 0.01841, tempK: 227 },
        { altM: 50_000, densityKgM3: 1.027e-3, tempK: 271 },
        { altM: 65_000, densityKgM3: 1.63e-4, tempK: 233 },
        { altM: 80_000, densityKgM3: 1.846e-5, tempK: 199 },
        { altM: 95_000, densityKgM3: 1.39e-6, tempK: 189 },
        { altM: 115_000, densityKgM3: 4.29e-8, tempK: 300 },
        { altM: 145_000, densityKgM3: 2.8e-9, tempK: 620 },
        { altM: 175_000, densityKgM3: 3.5e-10, tempK: 780 },
      ],
    },
  },
  moon: {
    id: 'moon',
    name: 'Luna (Moon)',
    parent: 'earth',
    radiusM: 1.7374e6,
    mu: 4.9048695e12,
    soiM: 6.61e7,
    orbitRadiusM: 3.844e8,
    initialPhaseRad: 1.15,
    nominalAU: 1.0,
    rotationRadS: (2 * Math.PI) / (27.32166 * 86400), // Tidally locked lunar sidereal period
    beltPeakMSvDay: 0,
    beltInnerR: 0,
    beltOuterR: 0,
    colorHex: 0x9aa0a8,
  },
  mars: {
    id: 'mars',
    name: 'Mars',
    parent: 'sun',
    radiusM: 3.3895e6,
    mu: 4.282837e13,
    soiM: 5.77e8,
    orbitRadiusM: 1.5237 * AU_M,
    initialPhaseRad: 0.85,
    nominalAU: 1.524,
    rotationRadS: (2 * Math.PI) / 88642, // Real 24h 37m Martian sol!
    beltPeakMSvDay: 0,
    beltInnerR: 0,
    beltOuterR: 0,
    colorHex: 0xc9643a,
    atmosphereColorHex: 0xe68b55,
    atmosphere: {
      // Mars-GRAM realistic CO2 atmosphere profile
      topAltM: 140_000,
      surfacePressurePa: 636,
      gasConstant: 188.9,
      gamma: 1.29,
      suttonGravesK: 1.896e-4,
      rotationRadS: (2 * Math.PI) / 88642,
      plasmaColorHex: 0xff473b,
      plasmaCoreColorHex: 0xffd2b8,
      visualShellScale: 1.036,
      layers: [
        { altM: 0, densityKgM3: 0.02, tempK: 215 },
        { altM: 15_000, densityKgM3: 5.2e-3, tempK: 192 },
        { altM: 30_000, densityKgM3: 1.15e-3, tempK: 170 },
        { altM: 45_000, densityKgM3: 2.3e-4, tempK: 155 },
        { altM: 60_000, densityKgM3: 4.2e-5, tempK: 145 },
        { altM: 80_000, densityKgM3: 4.4e-6, tempK: 140 },
        { altM: 105_000, densityKgM3: 2.6e-7, tempK: 138 },
        { altM: 140_000, densityKgM3: 2.5e-9, tempK: 145 },
      ],
    },
  },
  jupiter: {
    id: 'jupiter',
    name: 'Jupiter',
    parent: 'sun',
    radiusM: 6.9911e7,
    mu: 1.26686534e17,
    soiM: 4.82e10,
    orbitRadiusM: 5.204 * AU_M,
    initialPhaseRad: 1.9,
    nominalAU: 5.204,
    rotationRadS: (2 * Math.PI) / 35730, // Real 9h 55m Jovian day!
    beltPeakMSvDay: 185.0,
    beltInnerR: 1.15,
    beltOuterR: 12.0,
    colorHex: 0xd4a678,
    atmosphereColorHex: 0xdfb88f,
    atmosphere: {
      // H2/He upper atmosphere above 1-bar cloud deck
      topAltM: 520_000,
      surfacePressurePa: 100_000,
      gasConstant: 3600,
      gamma: 1.43,
      suttonGravesK: 0.65e-4,
      rotationRadS: (2 * Math.PI) / 35730,
      plasmaColorHex: 0x5ccfff,
      plasmaCoreColorHex: 0xf0fcff,
      visualShellScale: 1.018,
      layers: [
        { altM: 0, densityKgM3: 0.16, tempK: 165 },
        { altM: 60_000, densityKgM3: 0.018, tempK: 135 },
        { altM: 140_000, densityKgM3: 8.5e-4, tempK: 155 },
        { altM: 240_000, densityKgM3: 2.2e-5, tempK: 210 },
        { altM: 360_000, densityKgM3: 4.5e-7, tempK: 340 },
        { altM: 520_000, densityKgM3: 1.5e-9, tempK: 650 },
      ],
    },
  },
};

export interface Vec3D {
  x: number;
  y: number;
  z: number;
}

export function vAdd(a: Vec3D, b: Vec3D): Vec3D {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function vSub(a: Vec3D, b: Vec3D): Vec3D {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function vScale(a: Vec3D, s: number): Vec3D {
  return { x: a.x * s, y: a.y * s, z: a.z * s };
}

export function vLen(a: Vec3D): number {
  return Math.hypot(a.x, a.y, a.z);
}

export function vDot(a: Vec3D, b: Vec3D): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function vCross(a: Vec3D, b: Vec3D): Vec3D {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function vNorm(a: Vec3D): Vec3D {
  const l = vLen(a);
  if (l < 1e-12) return { x: 0, y: 1, z: 0 };
  return { x: a.x / l, y: a.y / l, z: a.z / l };
}

export interface AtmosphereSample {
  inAtmosphere: boolean;
  densityKgM3: number;
  pressurePa: number;
  tempK: number;
  speedOfSoundMS: number;
  suttonGravesK: number;
  plasmaColorHex: number;
  plasmaCoreColorHex: number;
  topAltM: number;
}

/**
 * Interpolates piecewise log-density and linear temperature across atmospheric layers.
 */
export function sampleAtmosphere(bodyId: BodyId, altitudeM: number): AtmosphereSample {
  const body = CELESTIAL_BODIES[bodyId];
  const atmo = body.atmosphere;
  if (!atmo || altitudeM >= atmo.topAltM) {
    return {
      inAtmosphere: false,
      densityKgM3: 0,
      pressurePa: 0,
      tempK: 2.7,
      speedOfSoundMS: 300,
      suttonGravesK: 0,
      plasmaColorHex: 0xff7b29,
      plasmaCoreColorHex: 0xfff0c2,
      topAltM: atmo?.topAltM ?? 0,
    };
  }

  const alt = Math.max(0, altitudeM);
  const layers = atmo.layers;
  let lo = layers[0];
  let hi = layers[layers.length - 1];

  for (let i = 0; i < layers.length - 1; i++) {
    if (alt >= layers[i].altM && alt <= layers[i + 1].altM) {
      lo = layers[i];
      hi = layers[i + 1];
      break;
    }
  }

  const span = Math.max(1, hi.altM - lo.altM);
  const t = Math.max(0, Math.min(1, (alt - lo.altM) / span));
  // Smooth log-linear interpolation of density (physically exact exponential scale height!)
  const logRho =
    Math.log(lo.densityKgM3) * (1 - t) + Math.log(hi.densityKgM3) * t;
  const densityKgM3 = Math.exp(logRho);
  const tempK = lo.tempK * (1 - t) + hi.tempK * t;
  const pressurePa = densityKgM3 * atmo.gasConstant * tempK;
  const speedOfSoundMS = Math.sqrt(atmo.gamma * atmo.gasConstant * tempK);

  return {
    inAtmosphere: true,
    densityKgM3,
    pressurePa,
    tempK,
    speedOfSoundMS,
    suttonGravesK: atmo.suttonGravesK,
    plasmaColorHex: atmo.plasmaColorHex,
    plasmaCoreColorHex: atmo.plasmaCoreColorHex,
    topAltM: atmo.topAltM,
  };
}

export interface AeroStateResult {
  inAtmosphere: boolean;
  densityKgM3: number;
  mach: number;
  dynamicPressurePa: number;
  dragAccelVec: Vec3D;
  dragG: number;
  /** Stagnation convective + radiative heat flux (kW/m^2) */
  heatFluxKWm2: number;
  /** Total aerodynamic thermal power entering spacecraft hull/shield (kW) */
  aeroHeatInputKW: number;
  /** Whether the spacecraft's Aerobrake Heat Shield is aligned into the hypersonic airstream */
  shieldProtected: boolean;
  /** Effective max survivable skin temperature for current orientation (K) */
  effectiveMaxSkinTempK: number;
  /** Normalized air-relative velocity vector (world space) */
  airVelDir: Vec3D;
  airSpeedMS: number;
  plasmaColorHex: number;
  plasmaCoreColorHex: number;
}

export interface ShipAeroParams {
  massKg: number;
  frontalAreaM2: number;
  sideAreaM2: number;
  noseRadiusM: number;
  hasAerobrakeShield: boolean;
  aerobrakeShieldAtTop: boolean;
  maxSkinTempK: number;
  tpsInsulationFraction: number;
  aeroDragCoeff: number;
  /** Ship local +Y forward axis in world coordinates */
  noseWorldDir: Vec3D;
}

/**
 * Computes realistic hypersonic/orbital aerodynamic drag, dynamic pressure, Mach number,
 * and Sutton-Graves convective + hypervelocity radiative heating!
 */
export function computeAtmosphericAero(
  bodyId: BodyId,
  r: Vec3D,
  v: Vec3D,
  ship: ShipAeroParams
): AeroStateResult {
  const body = CELESTIAL_BODIES[bodyId];
  const altM = vLen(r) - body.radiusM;
  const atmo = sampleAtmosphere(bodyId, altM);

  if (!atmo.inAtmosphere || atmo.densityKgM3 <= 1e-12) {
    return {
      inAtmosphere: false,
      densityKgM3: 0,
      mach: 0,
      dynamicPressurePa: 0,
      dragAccelVec: { x: 0, y: 0, z: 0 },
      dragG: 0,
      heatFluxKWm2: 0,
      aeroHeatInputKW: 0,
      shieldProtected: false,
      effectiveMaxSkinTempK: ship.hasAerobrakeShield ? ship.maxSkinTempK : 1750,
      airVelDir: vNorm(v),
      airSpeedMS: vLen(v),
      plasmaColorHex: atmo.plasmaColorHex,
      plasmaCoreColorHex: atmo.plasmaCoreColorHex,
    };
  }

  // Account for planetary atmospheric co-rotation: v_atmo = omega x r (omega around +Y)
  const omega = body.atmosphere?.rotationRadS ?? 0;
  const vAtmo: Vec3D = { x: omega * r.z, y: 0, z: -omega * r.x };
  const vAir = vSub(v, vAtmo);
  const vAirMag = vLen(vAir);
  const airVelDir = vNorm(vAir);

  // Angle of attack between ship nose (+Y) and airstream
  const cosAoA = vDot(ship.noseWorldDir, airVelDir);
  const absCos = Math.min(1, Math.abs(cosAoA));
  const sinAoA = Math.sqrt(Math.max(0, 1 - absCos * absCos));

  // Is the Aerobrake Heat Shield facing into the hypersonic windstream (within ~35°)?
  const shieldFacingWind = ship.hasAerobrakeShield
    ? ship.aerobrakeShieldAtTop
      ? cosAoA > 0.78
      : cosAoA < -0.78
    : false;

  // Effective cross-section & drag coefficient (blunt body vs broadside tumbling)
  const areaEff = ship.frontalAreaM2 * absCos + ship.sideAreaM2 * sinAoA;
  const cdEff =
    (shieldFacingWind ? ship.aeroDragCoeff : 0.92) * absCos + 1.38 * sinAoA;

  const qPa = 0.5 * atmo.densityKgM3 * vAirMag * vAirMag;
  const dragForceN = qPa * cdEff * areaEff;
  const dragAccelMag = ship.massKg > 1 ? dragForceN / ship.massKg : 0;
  const dragAccelVec = vScale(airVelDir, -dragAccelMag);
  const dragG = dragAccelMag / 9.80665;
  const mach = vAirMag / Math.max(50, atmo.speedOfSoundMS);

  // Sutton-Graves Convective Stagnation Heating: q_dot = k * sqrt(rho / Rn) * v^3  (W/m^2)
  const effectiveRn = shieldFacingWind ? ship.noseRadiusM : Math.min(2.1, ship.noseRadiusM * 0.65);
  const qConvWm2 =
    atmo.suttonGravesK *
    Math.sqrt(atmo.densityKgM3 / Math.max(0.5, effectiveRn)) *
    Math.pow(vAirMag, 3);

  // Hypervelocity Shock-Layer Radiative Heating (significant above ~7.5 km/s on Earth / ~4.5 km/s on Mars)
  const radThresh = bodyId === 'mars' ? 4200 : 7200;
  const qRadWm2 =
    vAirMag > radThresh
      ? 3.2e-4 * Math.pow(atmo.densityKgM3, 1.15) * Math.pow(vAirMag - radThresh + 1500, 3.2)
      : 0;

  // Exposed broadside increases effective heating slightly on thin unshielded hull walls
  const aoaHeatPenalty = shieldFacingWind ? 1.0 : 1.0 + sinAoA * 0.32;
  const heatFluxWm2 = (qConvWm2 + qRadWm2) * aoaHeatPenalty;
  const heatFluxKWm2 = heatFluxWm2 / 1000;

  // Total thermal power absorbed by the spacecraft windward face
  const wettedArea = Math.max(8, areaEff * 0.55);
  const aeroHeatInputKW = heatFluxKWm2 * wettedArea;

  // Effective survivable skin limit depends on whether the heat shield is actually pointed into the wind!
  const effectiveMaxSkinTempK = shieldFacingWind ? ship.maxSkinTempK : 1750;

  return {
    inAtmosphere: true,
    densityKgM3: atmo.densityKgM3,
    mach,
    dynamicPressurePa: qPa,
    dragAccelVec,
    dragG,
    heatFluxKWm2,
    aeroHeatInputKW,
    shieldProtected: shieldFacingWind,
    effectiveMaxSkinTempK,
    airVelDir,
    airSpeedMS: vAirMag,
    plasmaColorHex: atmo.plasmaColorHex,
    plasmaCoreColorHex: atmo.plasmaCoreColorHex,
  };
}

/**
 * Analytic circular-ephemeris state of a body relative to its parent at time tSec.
 */
export function getBodyStateRelativeParent(
  bodyId: BodyId,
  tSec: number
): { pos: Vec3D; vel: Vec3D } {
  const b = CELESTIAL_BODIES[bodyId];
  if (!b.parent || b.orbitRadiusM <= 0) {
    return { pos: { x: 0, y: 0, z: 0 }, vel: { x: 0, y: 0, z: 0 } };
  }
  const parent = CELESTIAL_BODIES[b.parent];
  const n = Math.sqrt(parent.mu / Math.pow(b.orbitRadiusM, 3));
  const theta = b.initialPhaseRad + n * tSec;
  const r = b.orbitRadiusM;
  const speed = n * r;
  return {
    pos: { x: r * Math.cos(theta), y: 0, z: -r * Math.sin(theta) },
    vel: { x: -speed * Math.sin(theta), y: 0, z: -speed * Math.cos(theta) },
  };
}

export function getBodyHeliocentricState(
  bodyId: BodyId,
  tSec: number
): { pos: Vec3D; vel: Vec3D } {
  if (bodyId === 'sun') {
    return { pos: { x: 0, y: 0, z: 0 }, vel: { x: 0, y: 0, z: 0 } };
  }
  const b = CELESTIAL_BODIES[bodyId];
  const rel = getBodyStateRelativeParent(bodyId, tSec);
  if (!b.parent || b.parent === 'sun') return rel;
  const parentState = getBodyHeliocentricState(b.parent, tSec);
  return {
    pos: vAdd(parentState.pos, rel.pos),
    vel: vAdd(parentState.vel, rel.vel),
  };
}

export interface OrbitalElements {
  altitudeM: number;
  speedMS: number;
  eccentricity: number;
  semiMajorAxisM: number;
  periapsisAltM: number;
  apoapsisAltM: number;
  periodSec: number;
  semiLatusRectumM: number;
  pHat: Vec3D;
  qHat: Vec3D;
  hHat: Vec3D;
  trueAnomalyRad: number;
}

export function computeOrbitalElements(
  r: Vec3D,
  v: Vec3D,
  bodyId: BodyId
): OrbitalElements {
  const body = CELESTIAL_BODIES[bodyId];
  const mu = body.mu;
  const rMag = Math.max(1, vLen(r));
  const vMag = vLen(v);

  const h = vCross(r, v);
  const hMag = vLen(h);
  const hHat = hMag > 1e-6 ? vScale(h, 1 / hMag) : { x: 0, y: 1, z: 0 };

  const vCrossH = vCross(v, h);
  const eVec = vSub(vScale(vCrossH, 1 / mu), vScale(r, 1 / rMag));
  const e = vLen(eVec);

  const energy = 0.5 * vMag * vMag - mu / rMag;
  const a = Math.abs(energy) > 1e-9 ? -mu / (2 * energy) : Infinity;
  const p = (hMag * hMag) / mu;

  const rp = p / (1 + e);
  const ra = e < 0.9999 ? p / (1 - e) : Infinity;
  const periodSec = e < 0.9999 && a > 0 ? 2 * Math.PI * Math.sqrt((a * a * a) / mu) : Infinity;

  let pHat: Vec3D;
  if (e > 1e-4) {
    pHat = vScale(eVec, 1 / e);
  } else {
    pHat = vScale(r, 1 / rMag);
  }
  const qHat = vNorm(vCross(hHat, pHat));

  const cosNu = vDot(r, pHat) / rMag;
  const sinNu = vDot(r, qHat) / rMag;
  const trueAnomalyRad = Math.atan2(sinNu, cosNu);

  return {
    altitudeM: rMag - body.radiusM,
    speedMS: vMag,
    eccentricity: e,
    semiMajorAxisM: a,
    periapsisAltM: rp - body.radiusM,
    apoapsisAltM: Number.isFinite(ra) ? ra - body.radiusM : Infinity,
    periodSec,
    semiLatusRectumM: p,
    pHat,
    qHat,
    hHat,
    trueAnomalyRad,
  };
}

export function sampleOrbitTrajectory(
  elems: OrbitalElements,
  segments = 144
): Vec3D[] {
  const pts: Vec3D[] = [];
  const { eccentricity: e, semiLatusRectumM: p, pHat, qHat, trueAnomalyRad } = elems;
  if (!Number.isFinite(p) || p <= 0) return pts;

  if (e < 0.995) {
    for (let i = 0; i <= segments; i++) {
      const nu = (i / segments) * Math.PI * 2;
      const rad = p / (1 + e * Math.cos(nu));
      const c = Math.cos(nu);
      const s = Math.sin(nu);
      pts.push({
        x: rad * (c * pHat.x + s * qHat.x),
        y: rad * (c * pHat.y + s * qHat.y),
        z: rad * (c * pHat.z + s * qHat.z),
      });
    }
  } else {
    const maxNu = Math.acos(-1 / Math.max(1.005, e)) * 0.88;
    const minNu = Math.max(-maxNu, trueAnomalyRad - Math.PI * 0.75);
    const endNu = Math.min(maxNu, trueAnomalyRad + Math.PI * 0.75);
    for (let i = 0; i <= segments; i++) {
      const nu = minNu + (i / segments) * (endNu - minNu);
      const denom = 1 + e * Math.cos(nu);
      if (denom <= 0.02) continue;
      const rad = p / denom;
      const c = Math.cos(nu);
      const s = Math.sin(nu);
      pts.push({
        x: rad * (c * pHat.x + s * qHat.x),
        y: rad * (c * pHat.y + s * qHat.y),
        z: rad * (c * pHat.z + s * qHat.z),
      });
    }
  }
  return pts;
}

/**
 * Velocity-Verlet orbital integrator supporting continuous thrust AND real-time atmospheric drag
 * evaluated at every substep for rock-solid ultra-low aerobraking accuracy!
 */
export function integrateOrbitVerlet(
  r: Vec3D,
  v: Vec3D,
  thrustAccel: Vec3D,
  mu: number,
  dtSec: number,
  substeps = 16,
  extraAccelFn?: (pos: Vec3D, vel: Vec3D) => Vec3D
): { r: Vec3D; v: Vec3D } {
  const h = dtSec / substeps;
  let rx = r.x;
  let ry = r.y;
  let rz = r.z;
  let vx = v.x;
  let vy = v.y;
  let vz = v.z;

  const totalAccel = (
    x: number,
    y: number,
    z: number,
    curVx: number,
    curVy: number,
    curVz: number
  ): [number, number, number] => {
    const r2 = x * x + y * y + z * z;
    const invR3 = -mu / (r2 * Math.sqrt(r2) + 1e-12);
    let ax = x * invR3 + thrustAccel.x;
    let ay = y * invR3 + thrustAccel.y;
    let az = z * invR3 + thrustAccel.z;
    if (extraAccelFn) {
      const ex = extraAccelFn({ x, y, z }, { x: curVx, y: curVy, z: curVz });
      ax += ex.x;
      ay += ex.y;
      az += ex.z;
    }
    return [ax, ay, az];
  };

  let [ax, ay, az] = totalAccel(rx, ry, rz, vx, vy, vz);

  for (let i = 0; i < substeps; i++) {
    const hh = 0.5 * h * h;
    rx += vx * h + ax * hh;
    ry += vy * h + ay * hh;
    rz += vz * h + az * hh;

    // Predict midpoint velocity for drag evaluation
    const vpx = vx + ax * h;
    const vpy = vy + ay * h;
    const vpz = vz + az * h;

    const [ax2, ay2, az2] = totalAccel(rx, ry, rz, vpx, vpy, vpz);
    vx += 0.5 * (ax + ax2) * h;
    vy += 0.5 * (ay + ay2) * h;
    vz += 0.5 * (az + az2) * h;
    ax = ax2;
    ay = ay2;
    az = az2;
  }

  return {
    r: { x: rx, y: ry, z: rz },
    v: { x: vx, y: vy, z: vz },
  };
}

export function isInPlanetaryEclipse(
  shipRelBody: Vec3D,
  bodyToSunDir: Vec3D,
  bodyRadiusM: number
): boolean {
  const alongSun = vDot(shipRelBody, bodyToSunDir);
  if (alongSun >= 0) return false;
  const r2 = vDot(shipRelBody, shipRelBody);
  const perp2 = Math.max(0, r2 - alongSun * alongSun);
  return perp2 < bodyRadiusM * bodyRadiusM;
}

export interface PlanetaryShadowResult {
  /** 1.0 = full direct sunlight, 0.0 = total umbra shadow, (0..1) = smooth penumbra terminator */
  sunlightFactor: number;
  /** True when > 50% of solar disc is eclipsed */
  inEclipse: boolean;
  /** 0..1 warm reddish-amber sunset scattering factor inside Earth/Mars penumbra */
  penumbraWarmth: number;
  occluderBodyId: BodyId | null;
}

/**
 * Physically accurate multi-body solar-disc umbra & penumbra shadow computation!
 * Accounts for the true angular radii of Sol and every planet/moon (including Earth eclipsing Luna!).
 */
export function computePlanetaryShadow(shipHelio: Vec3D, tSec: number): PlanetaryShadowResult {
  const toSun = vScale(shipHelio, -1);
  const dSun = Math.max(CELESTIAL_BODIES.sun.radiusM * 1.1, vLen(toSun));
  const dirSun = vScale(toSun, 1 / dSun);
  const alphaSun = Math.asin(Math.min(0.99, CELESTIAL_BODIES.sun.radiusM / dSun));

  let minSunlight = 1.0;
  let maxWarmth = 0.0;
  let occluder: BodyId | null = null;

  for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
    const bDef = CELESTIAL_BODIES[bid];
    const bHelio = getBodyHeliocentricState(bid, tSec).pos;
    const toBody = vSub(bHelio, shipHelio);
    const dBody = vLen(toBody);
    if (dBody <= bDef.radiusM * 0.5 || dBody >= dSun) continue;

    const cosSep = vDot(toBody, dirSun) / dBody;
    if (cosSep <= 0) continue; // body is on opposite side of spacecraft from Sun

    const sep = Math.acos(Math.max(-1, Math.min(1, cosSep)));
    const alphaBody = Math.asin(Math.min(0.99999, bDef.radiusM / dBody));

    if (sep >= alphaBody + alphaSun) continue;

    let factor: number;
    if (sep <= alphaBody - alphaSun) {
      factor = 0.0;
    } else {
      const span = Math.max(1e-6, 2 * alphaSun);
      const u = Math.max(0, Math.min(1, (sep - (alphaBody - alphaSun)) / span));
      factor = u * u * (3 - 2 * u);
    }

    if (factor < minSunlight) {
      minSunlight = factor;
      occluder = bid;
      if ((bid === 'earth' || bid === 'mars') && factor > 0.005 && factor < 0.99) {
        maxWarmth = Math.sin(factor * Math.PI);
      } else {
        maxWarmth = 0;
      }
    }
  }

  return {
    sunlightFactor: minSunlight,
    inEclipse: minSunlight < 0.5,
    penumbraWarmth: maxWarmth,
    occluderBodyId: occluder,
  };
}

export function computeFlightSpaceRadiation(
  bodyId: BodyId,
  rMag: number,
  speActive: boolean
): { ambientUnshieldedMSvDay: number; inBelt: boolean; beltName: string } {
  const body = CELESTIAL_BODIES[bodyId];
  let gcr = 1.85;
  let belt = 0;
  let inBelt = false;
  let beltName = '';

  if (bodyId === 'earth') {
    const rRatio = rMag / body.radiusM;
    gcr = rRatio < 1.5 ? 0.72 : rRatio < 3.0 ? 1.25 : 1.82;
    if (rRatio >= body.beltInnerR && rRatio <= body.beltOuterR) {
      const u = (rRatio - body.beltInnerR) / (body.beltOuterR - body.beltInnerR);
      belt = body.beltPeakMSvDay * Math.sin(u * Math.PI);
      if (belt > 3.0) {
        inBelt = true;
        beltName = 'Van Allen Belt';
      }
    }
  } else if (bodyId === 'jupiter') {
    const rRatio = rMag / body.radiusM;
    if (rRatio >= body.beltInnerR && rRatio <= body.beltOuterR) {
      const decay = Math.exp(-(rRatio - body.beltInnerR) * 0.28);
      belt = body.beltPeakMSvDay * decay;
      if (belt > 5.0) {
        inBelt = true;
        beltName = 'Jovian Radiation Belt';
      }
    }
  }

  const speDose = speActive ? 48.0 : 0;
  return {
    ambientUnshieldedMSvDay: gcr + belt + speDose,
    inBelt,
    beltName,
  };
}

export type OrbitPresetId =
  | 'leo'
  | 'earth-aerobrake'
  | 'earth-descent'
  | 'geo'
  | 'lunar'
  | 'lunar-skim'
  | 'lunar-landing'
  | 'mars'
  | 'mars-aerocapture'
  | 'mars-descent'
  | 'deep'
  | 'jupiter';

/**
 * Helper to construct exact Keplerian state vector (r, v) at true anomaly nu (rad)
 * for an elliptical orbit defined by periapsis & apoapsis altitudes.
 */
function makeEllipticalAtNu(
  bodyId: BodyId,
  peAltM: number,
  apAltM: number,
  nuRad: number,
  inclinationRad = 0
): { bodyId: BodyId; pos: Vec3D; vel: Vec3D } {
  const b = CELESTIAL_BODIES[bodyId];
  const rp = b.radiusM + peAltM;
  const ra = b.radiusM + apAltM;
  const a = 0.5 * (rp + ra);
  const e = (ra - rp) / (ra + rp);
  const p = a * (1 - e * e);
  const rMag = p / (1 + e * Math.cos(nuRad));
  const hFactor = Math.sqrt(b.mu / p);

  // Perifocal coords (pHat = +X, qHat = -Z tilted by inclination)
  const xp = rMag * Math.cos(nuRad);
  const yq = rMag * Math.sin(nuRad);

  const vxp = -hFactor * Math.sin(nuRad);
  const vyq = hFactor * (e + Math.cos(nuRad));

  const ci = Math.cos(inclinationRad);
  const si = Math.sin(inclinationRad);

  return {
    bodyId,
    pos: { x: xp, y: yq * si, z: -yq * ci },
    vel: { x: vxp, y: vyq * si, z: -vyq * ci },
  };
}

/** Converts geographic (latDeg, lonDeg) into world-space unit normal at current body rotation rotY */
export function latLonToWorldDir(latDeg: number, lonDeg: number, rotY: number): Vec3D {
  const lat = (latDeg * Math.PI) / 180;
  const phi = ((lonDeg + 180) * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  const bx = -Math.cos(phi) * cosLat;
  const by = Math.sin(lat);
  const bz = Math.sin(phi) * cosLat;
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  return vNorm({
    x: bx * c + bz * s,
    y: by,
    z: -bx * s + bz * c,
  });
}

export function makeOrbitPreset(
  preset: OrbitPresetId,
  tSec: number
): { bodyId: BodyId; pos: Vec3D; vel: Vec3D } {
  if (preset === 'leo') {
    const b = CELESTIAL_BODIES.earth;
    const r = b.radiusM + 450_000;
    const v = Math.sqrt(b.mu / r);
    return { bodyId: 'earth', pos: { x: r, y: 0, z: 0 }, vel: { x: 0, y: 0, z: -v } };
  }
  if (preset === 'earth-aerobrake') {
    // High-energy Earth aerobraking pass: 6,800 km × 74 km dipping right through upper atmosphere!
    // Spawns at nu = -0.145 rad (~92 km altitude, descending cleanly into 74 km plasma peak!)
    return makeEllipticalAtNu('earth', 74_000, 6_800_000, -0.145, 0.14);
  }
  if (preset === 'earth-descent') {
    // Sunlit Grand Canyon / Colorado Plateau descent (~36.06°N, -112.12°W, 4.9 km ASL = ~2.7 km above rims, 4.1 km above Colorado River!)
    // Showcases real NOAA ETOPO2 + Grand Canyon gorge & 600+ km horizon-reaching macro terrain!
    const b = CELESTIAL_BODIES.earth;
    const dir = latLonToWorldDir(36.06, -112.12, b.rotationRadS * tSec);
    const r = b.radiusM + 4_900;
    const pos = vScale(dir, r);
    const omega = b.rotationRadS;
    const vSurf: Vec3D = { x: omega * pos.z, y: 0, z: -omega * pos.x };
    const tan = vNorm(vCross({ x: 0, y: 1, z: 0 }, dir));
    const vel = vAdd(vSurf, vAdd(vScale(dir, -145), vScale(tan, 85)));
    return { bodyId: 'earth', pos, vel };
  }
  if (preset === 'geo') {
    const b = CELESTIAL_BODIES.earth;
    const rp = b.radiusM + 2_200_000;
    const ra = b.radiusM + 24_000_000;
    const a = 0.5 * (rp + ra);
    const vp = Math.sqrt(b.mu * (2 / rp - 1 / a));
    return { bodyId: 'earth', pos: { x: rp, y: 0, z: 0 }, vel: { x: 0, y: vp * 0.15, z: -vp * 0.988 } };
  }
  if (preset === 'lunar') {
    const b = CELESTIAL_BODIES.moon;
    const r = b.radiusM + 220_000;
    const v = Math.sqrt(b.mu / r);
    return { bodyId: 'moon', pos: { x: r, y: 0, z: 0 }, vel: { x: 0, y: 0, z: -v } };
  }
  if (preset === 'lunar-skim') {
    // Ultra-low sunlit crater-skimming pass 3.2 km above the Moon's procedural terrain!
    const st = makeEllipticalAtNu('moon', 3_200, 22_000, -0.18, 0.14);
    // Rotate onto sunlit dayside (Sun is near -X/+Z at t=0) for crisp crater lighting
    return {
      bodyId: 'moon',
      pos: { x: -st.pos.x, y: st.pos.y, z: -st.pos.z },
      vel: { x: -st.vel.x, y: st.vel.y, z: -st.vel.z },
    };
  }
  if (preset === 'lunar-landing') {
    // Sunlit powered landing approach ~2.2 km above dramatic real NASA LOLA craters & Mare Orientale rims!
    const b = CELESTIAL_BODIES.moon;
    const dir = latLonToWorldDir(-18.5, -96.5, b.rotationRadS * tSec);
    const r = b.radiusM + 2_600;
    const pos = vScale(dir, r);
    // Gentle ~28 m/s descent + ~15 m/s lateral velocity over sunlit lunar craters
    const ref = { x: 0, y: 1, z: 0 };
    const tan = vNorm(vCross(ref, dir));
    const vel = vAdd(vScale(dir, -28), vScale(tan, 15));
    return { bodyId: 'moon', pos, vel };
  }
  if (preset === 'mars') {
    const b = CELESTIAL_BODIES.mars;
    const r = b.radiusM + 400_000;
    const v = Math.sqrt(b.mu / r);
    return { bodyId: 'mars', pos: { x: r, y: 0, z: 0 }, vel: { x: 0, y: 0, z: -v } };
  }
  if (preset === 'mars-aerocapture') {
    // Mars interplanetary aerocapture pass: 24,000 km × 42 km CO2 atmosphere entry!
    // Spawns at nu = -0.17 rad (~66 km altitude, diving swiftly into crimson plasma!)
    return makeEllipticalAtNu('mars', 42_000, 24_000_000, -0.17, 0.12);
  }
  if (preset === 'mars-descent') {
    // Sunlit golden-hour descent directly over colossal Valles Marineris (Coprates Chasma, -13.8°S, -60.5°W)!
    // Rim plateau sits at +3.7 km ASL while canyon floor drops to -3.8 km ASL (7.5 km true MOLA canyon walls!)
    const b = CELESTIAL_BODIES.mars;
    const dir = latLonToWorldDir(-13.8, -60.5, b.rotationRadS * tSec);
    const r = b.radiusM + 6_200;
    const pos = vScale(dir, r);
    const omega = b.rotationRadS;
    const vSurf: Vec3D = { x: omega * pos.z, y: 0, z: -omega * pos.x };
    const tan = vNorm(vCross({ x: 0, y: 1, z: 0 }, dir));
    const vel = vAdd(vSurf, vAdd(vScale(dir, -135), vScale(tan, 80)));
    return { bodyId: 'mars', pos, vel };
  }
  if (preset === 'jupiter') {
    // Dramatic sunlit 3/4 orbit ~175,000 km above Jupiter's turbulent banded cloud decks & limb haze!
    const b = CELESTIAL_BODIES.jupiter;
    const r = b.radiusM + 175_000_000;
    const v = Math.sqrt(b.mu / r);
    const pDir = vNorm({ x: 0.72, y: 0.14, z: 0.68 });
    const vDir = vNorm(vCross({ x: 0, y: 1, z: 0 }, pDir));
    return { bodyId: 'jupiter', pos: vScale(pDir, r), vel: vScale(vDir, -v) };
  }
  // Deep Space heliocentric transfer orbit at 1.2 AU
  const sun = CELESTIAL_BODIES.sun;
  const r = 1.2 * AU_M;
  const v = Math.sqrt(sun.mu / r);
  return { bodyId: 'sun', pos: { x: r, y: 0, z: 0 }, vel: { x: 0, y: 0, z: -v } };
}

export function vec3DToThree(v: Vec3D, target = new THREE.Vector3()): THREE.Vector3 {
  return target.set(v.x, v.y, v.z);
}
