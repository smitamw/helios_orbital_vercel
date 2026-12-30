import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  computeHabitatStats,
  DEFAULT_HAB_CONFIG,
  getEngineCurrentPerformance,
  PART_MAP,
  SHIELD_MATERIALS,
} from '../data/parts';
import { analyzeVessel, computeCompartmentRadiation } from '../simulation/engineering';
import {
  AU_M,
  BodyId,
  CELESTIAL_BODIES,
  computeAtmosphericAero,
  computeFlightSpaceRadiation,
  computeOrbitalElements,
  computePlanetaryShadow,
  getBodyHeliocentricState,
  getBodyStateRelativeParent,
  integrateOrbitVerlet,
  latLonToWorldDir,
  makeOrbitPreset,
  OrbitalElements,
  OrbitPresetId,
  PlanetaryShadowResult,
  sampleAtmosphere,
  sampleOrbitTrajectory,
  ShipAeroParams,
  vAdd,
  vCross,
  vDot,
  Vec3D,
  vec3DToThree,
  vLen,
  vNorm,
  vScale,
  vSub,
} from '../simulation/orbital';
import { NavballState } from '../ui/navball';
import {
  FlightCameraMode,
  PropellantType,
  SasMode,
  SpacecraftBlueprint,
  VelocityDisplayMode,
  VesselAnalysis,
} from '../types';
import {
  applyLandingLegPose,
  applyRadiatorDeployPose,
  applySolarPanelDeployPose,
  BuiltPartHandles,
  EngineGimbalRig,
  LandingLegRig,
} from './partMeshes';
import {
  bodyHasSolidTerrain,
  PlanetaryTerrainLOD,
  sampleTerrainAtWorldPos,
} from './planetaryTerrain';
import {
  createExplosionFireballMaterial,
  createExplosionShockwaveMaterial,
  createJupiterAtmosphere,
  createPlanetaryAtmosphere,
  ExplosionFireballUniforms,
  JupiterAtmosphereMeshes,
  OpticalSunLensflare,
  PlanetaryAtmosphereMeshes,
} from './shaders';
import { getProceduralTextures, kelvinToEmissiveColor } from './textures';
import {
  AssembledVessel,
  buildVesselObject,
  FlightPartHandle,
  updateEnginePlumes,
  updateRadiatorMaterials,
} from './vesselBuilder';

const G0 = 9.80665;
const RCS_ISP_SEC = 280;
const STEFAN_BOLTZMANN = 5.670374419e-8;

export interface DestructionReport {
  cause: 'impact' | 'thermal' | 'structural';
  title: string;
  summary: string;
  bodyName: string;
  altitudeM: number;
  speedMS: number;
  peakHeatFluxKWm2: number;
  peakSkinTempK: number;
  peakDragG: number;
  kineticEnergyGJ: number;
}

export interface CelestialScreenLabel {
  id: BodyId | 'ship';
  name: string;
  distText: string;
  colorHex: string;
  x: number;
  y: number;
  visible: boolean;
  isTinyDot: boolean;
  isActiveBody: boolean;
}

export interface FlightTelemetry {
  bodyId: BodyId;
  bodyName: string;
  elements: OrbitalElements;
  helioAU: number;
  solarFluxPct: number;
  inEclipse: boolean;
  sunlightFactor: number;
  shadowOccluderName: string | null;
  sunShipVisibility: number;
  metSec: number;
  timeWarp: number;
  throttle: number;
  actualThrustKN: number;
  remainingDeltaV: number;
  wetMassKg: number;

  propellants: Record<PropellantType, { currentKg: number; maxKg: number }>;

  powerGenKW: number;
  powerDrawKW: number;
  batteryPct: number;
  batteryKWh: number;
  batteryMaxKWh: number;
  electricThrottleFactor: number;
  hasSolarPanels: boolean;
  solarPanelsDeployed: boolean;
  solarDeployFrac: number;
  solarFeatherMode: boolean;
  solarWindAngleDeg: number;
  hasRadiators: boolean;
  radiatorsDeployed: boolean;
  radiatorDeployFrac: number;

  coreTempK: number;
  heatInKW: number;
  heatOutKW: number;
  thermalThrottleFactor: number;

  // Per-Part Atmospheric Entry & Aerobraking Telemetry
  inAtmosphere: boolean;
  atmoTopAltM: number;
  atmoDensityKgM3: number;
  atmoPressureKPa: number;
  mach: number;
  dynamicPressureKPa: number;
  dragG: number;
  heatFluxKWm2: number;
  skinTempK: number;
  maxSkinTempK: number;
  hasAerobrakeShield: boolean;
  shieldProtected: boolean;
  aeroHeatSoakKW: number;
  aeroTorqueKNm: number;
  hottestPartName: string;
  detachedPartsCount: number;
  detachedFlyingCount: number;
  intactCrewParts: number;
  totalCrewParts: number;

  // Parachutes, Aero Forces Overlay, Atmospheric Isp & Velocity Mode
  hasParachutes: boolean;
  chutesArmed: boolean;
  chutesStateLabel: string;
  aeroOverlayEnabled: boolean;
  velocityMode: VelocityDisplayMode;
  displaySpeedMS: number;
  atmoPressureAtm: number;
  liveEffectiveIspSec: number;
  liveAtmoEffPct: number;

  // Collision / Landing Gear / Procedural Terrain LOD State
  radarAltM: number;
  terrainLodLabel: string;
  hasLandingLegs: boolean;
  gearDeployed: boolean;
  inGroundContact: boolean;
  destroyed: boolean;
  softLanded: boolean;
  destructionReport: DestructionReport | null;

  radRateMSvDay: number;
  ambientRadMSvDay: number;
  nuclearRadMSvDay: number;
  cumulativeDoseMSv: number;
  inBelt: boolean;
  beltName: string;
  speActive: boolean;

  sasMode: SasMode;
  sasEnabled: boolean;
  hasCrewControl: boolean;
  controlsLockedByWarp: boolean;
  hasIntactRcs: boolean;
  rcsOutOfFuel: boolean;
  cameraMode: FlightCameraMode;
  effectiveCameraMode: 'free' | 'orbital' | 'locked';
  mapView: boolean;
  reactorOnline: boolean;
  vasimrMode: number;
  vasimrIspSec: number;
  alerts: { severity: 'warn' | 'danger'; message: string }[];
}

interface DebrisPiece {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  lifeSec: number;
  maxLifeSec: number;
  tempK: number;
  coolRateK: number;
  dragCoeff: number;
}

interface ExplosionFireballLobe {
  mesh: THREE.Mesh;
  uniforms: ExplosionFireballUniforms;
  offsetDir: THREE.Vector3;
  driftSpeed: number;
  baseRadius: number;
  maxScale: number;
  delaySec: number;
  durationSec: number;
}

interface ExplosionSparkBurst {
  points: THREE.Points;
  positions: Float32Array;
  velocities: Float32Array;
  colors: Float32Array;
  tempsK: Float32Array;
  count: number;
  ageSec: number;
  maxAgeSec: number;
}

interface VolumetricExplosionFX {
  group: THREE.Group;
  ageSec: number;
  maxAgeSec: number;
  lobes: ExplosionFireballLobe[];
  coreFlash: THREE.Mesh;
  coreBaseRadius: number;
  shockRings: {
    mesh: THREE.Mesh;
    uniforms: { uProgress: { value: number }; uColor: { value: THREE.Color } };
    maxScale: number;
    durationSec: number;
    billboard: boolean;
  }[];
  light: THREE.PointLight;
  peakLightIntensity: number;
  sparks: ExplosionSparkBurst;
}

// Cached realistic structural debris shard geometries + radial spark glow texture (zero GC spikes during blasts!)
let cachedShardGeos: THREE.BufferGeometry[] | null = null;
let cachedFireballGeo: THREE.IcosahedronGeometry | null = null;
let cachedSparkTex: THREE.CanvasTexture | null = null;

function getExplosionSharedAssets(): {
  shardGeos: THREE.BufferGeometry[];
  fireballGeo: THREE.IcosahedronGeometry;
  sparkTex: THREE.CanvasTexture;
} {
  if (!cachedFireballGeo) {
    cachedFireballGeo = new THREE.IcosahedronGeometry(1.0, 3);
  }
  if (!cachedSparkTex) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0.0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(255,235,190,0.92)');
    g.addColorStop(0.65, 'rgba(255,140,40,0.35)');
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    cachedSparkTex = new THREE.CanvasTexture(c);
  }
  if (!cachedShardGeos) {
    // 0: Curved torn fuselage hull arc plate (sheared cylindrical shell sector with jagged rim)
    const hullArc = new THREE.CylinderGeometry(1.0, 1.04, 1.4, 10, 4, true, 0, 1.15);
    const haPos = hullArc.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < haPos.count; i++) {
      const vx = haPos.getX(i);
      const vy = haPos.getY(i);
      const vz = haPos.getZ(i);
      const jag = Math.sin(vx * 7.3 + vy * 5.1) * 0.14 + Math.cos(vz * 8.9 - vy * 3.7) * 0.1;
      haPos.setXYZ(i, vx * (1 + jag * 0.35), vy + jag * 0.42, vz * (1 + jag * 0.35));
    }
    hullArc.computeVertexNormals();

    // 1: Crumpled torn Gold Kapton MLI foil sheet
    const foilSheet = new THREE.PlaneGeometry(1.25, 0.95, 5, 4);
    const fsPos = foilSheet.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < fsPos.count; i++) {
      const vx = fsPos.getX(i);
      const vy = fsPos.getY(i);
      const crinkle = Math.sin(vx * 6.2 + vy * 4.8) * 0.18 + Math.cos(vx * 11.4 - vy * 9.2) * 0.11;
      fsPos.setXYZ(i, vx * (0.88 + Math.abs(crinkle)), vy * (0.9 + crinkle * 0.3), crinkle);
    }
    foilSheet.computeVertexNormals();

    // 2: Snapped & bent titanium structural truss strut / spar
    const bentStrut = new THREE.BoxGeometry(0.18, 2.2, 0.22, 1, 6, 1);
    const bsPos = bentStrut.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < bsPos.count; i++) {
      const vx = bsPos.getX(i);
      const vy = bsPos.getY(i);
      const vz = bsPos.getZ(i);
      const bend = vy > 0.15 ? (vy - 0.15) * (vy - 0.15) * 0.32 : 0;
      bsPos.setXYZ(i, vx + bend, vy, vz + bend * 0.4);
    }
    bentStrut.computeVertexNormals();

    // 3: Fractured cryogenic tank dome bulkhead wedge
    const domeShard = new THREE.SphereGeometry(0.95, 8, 6, 0, 1.35, 0.35, 1.05);
    const dsPos = domeShard.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < dsPos.count; i++) {
      const vx = dsPos.getX(i);
      const vy = dsPos.getY(i);
      const vz = dsPos.getZ(i);
      const warp = 1 + Math.sin(vx * 8.1 + vz * 6.7) * 0.11;
      dsPos.setXYZ(i, vx * warp, vy * warp, vz * warp);
    }
    domeShard.computeVertexNormals();

    // 4: Jagged charred TPS / alloy structural chunk
    const alloyChunk = new THREE.DodecahedronGeometry(0.52, 0);
    const acPos = alloyChunk.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < acPos.count; i++) {
      const vx = acPos.getX(i);
      const vy = acPos.getY(i);
      const vz = acPos.getZ(i);
      const sx = 1.25 + Math.sin(vx * 9 + vy * 5) * 0.35;
      const sy = 0.45 + Math.cos(vy * 7 + vz * 11) * 0.22;
      const sz = 0.95 + Math.sin(vz * 8 - vx * 6) * 0.32;
      acPos.setXYZ(i, vx * sx, vy * sy, vz * sz);
    }
    alloyChunk.computeVertexNormals();

    cachedShardGeos = [hullArc, foilSheet, bentStrut, domeShard, alloyChunk];
  }
  return {
    shardGeos: cachedShardGeos,
    fireballGeo: cachedFireballGeo,
    sparkTex: cachedSparkTex,
  };
}

interface DetachedPartBody {
  object: THREE.Object3D;
  /** Independent double-precision world position relative to active celestial body center (m) */
  worldPos: Vec3D;
  /** Independent double-precision world velocity relative to active celestial body (m/s) */
  worldVel: Vec3D;
  quat: THREE.Quaternion;
  angVel: THREE.Vector3;
  radiusM: number;
  heightM: number;
  frontalAreaM2: number;
  sideAreaM2: number;
  wingPlanformM2: number;
  isWingPanel: boolean;
  aeroLiftCoeff: number;
  isAerobrakeShield: boolean;
  massKg: number;
  tempK: number;
  settledOnGround: boolean;
  settledBodyFixedPos: Vec3D | null;
  settledBodyFixedQuat: THREE.Quaternion;
  lifeSec: number;
  maxLifeSec: number;
}

interface PerPartAeroSummary {
  inAtmosphere: boolean;
  densityKgM3: number;
  mach: number;
  dynamicPressurePa: number;
  totalAeroAccelWorld: Vec3D;
  dragG: number;
  peakHeatFluxKWm2: number;
  aeroHeatSoakKW: number;
  maxSkinTempK: number;
  hottestSkinTempK: number;
  hottestPartName: string;
  aeroTorqueLocalNm: THREE.Vector3;
  aeroTorqueMagKNm: number;
  shieldProtected: boolean;
  solarWindAngleDeg: number;
  airVelDirWorld: Vec3D;
  airSpeedMS: number;
  plasmaColorHex: number;
  plasmaCoreColorHex: number;
  failedParts: { part: FlightPartHandle; cause: DestructionReport['cause']; reason: string }[];
}

export class FlightSceneController {
  // === DUAL-CAMERA MULTI-PASS ARCHITECTURE ===
  /** Camera & Scene 1: Distant Celestial Backdrop (Planets, Pure-White Sun, Background Stars, Orbits) */
  readonly celestialScene: THREE.Scene;
  readonly celestialCamera: THREE.PerspectiveCamera;
  /** Camera & Scene 2: Local Spacecraft (Ship Parts, Reentry Shaders, Plumes, Streaks, Debris) */
  readonly shipScene: THREE.Scene;
  readonly shipCamera: THREE.PerspectiveCamera;
  /** Pass 3: Optical Sun Lensflare Overlay (occluded by both planets & spacecraft geometry!) */
  readonly flareScene: THREE.Scene;

  readonly controls: OrbitControls;
  private camLocalProxy: THREE.PerspectiveCamera;
  private cameraMode: FlightCameraMode = 'auto';
  private lastEffectiveCamMode: 'free' | 'orbital' | 'locked' = 'orbital';
  private camFrameQuat = new THREE.Quaternion();
  private freeFrameQuat = new THREE.Quaternion();
  private camRollOffsetQuat = new THREE.Quaternion();
  private savedFlightCamPos: THREE.Vector3 | null = null;
  private savedMapCamPosByBody: Partial<Record<BodyId, THREE.Vector3>> = {};
  private celestialLabels: CelestialScreenLabel[] = [];
  private lastNavballState: NavballState | null = null;
  onCameraModeChange?: (mode: FlightCameraMode, effective: 'free' | 'orbital' | 'locked') => void;
  onVelocityModeChange?: (mode: VelocityDisplayMode) => void;
  onAeroOverlayChange?: (enabled: boolean) => void;
  onChutesChange?: (stateLabel: string) => void;
  onSasChange?: (enabled: boolean, mode: SasMode) => void;

  private active = false;
  private blueprint: SpacecraftBlueprint | null = null;
  private baseAnalysis: VesselAnalysis | null = null;
  private vessel: AssembledVessel | null = null;
  private cutaway = false;

  // Orbital State (Double precision!)
  private bodyId: BodyId = 'earth';
  private pos: Vec3D = { x: 6.821e6, y: 0, z: 0 };
  private vel: Vec3D = { x: 0, y: 0, z: -7640 };
  private metSec = 0;
  private lastPreset: OrbitPresetId = 'leo';
  private lastCustomDrop: {
    bodyId: BodyId;
    latDeg: number;
    lonDeg: number;
    altitudeM: number;
    ensureDaylight: boolean;
  } | null = null;

  // Ship Attitude & Controls
  private shipQuat = new THREE.Quaternion();
  private angularVel = new THREE.Vector3();
  private throttle = 0;
  private timeWarp = 1;
  private sasEnabled = true;
  private sasMode: SasMode = 'prograde';
  private sasHoldQuat = new THREE.Quaternion();
  private velocityMode: VelocityDisplayMode = 'orbital';
  private mapView = false;
  private solarPanelsDeployed = true;
  private solarDeployFrac = 1;
  private solarFeatherMode = false;
  private radiatorsDeployed = true;
  private radiatorDeployFrac = 1;
  private landingGearDeployed = false;
  private gearDeployFrac = 0;
  private chutesArmed = false;
  private aeroOverlayEnabled = false;
  private inGroundContact = false;
  private lastRadarAltM = 450_000;
  private contactPointsTouching = 0;

  // Dynamic Resources & Subsystems
  private propCurrent: Record<PropellantType, number> = {
    lh2: 0,
    methalox: 0,
    argon: 0,
    xenon: 0,
  };
  private propMax: Record<PropellantType, number> = {
    lh2: 0,
    methalox: 0,
    argon: 0,
    xenon: 0,
  };
  private enabledEngineDefs = new Set<string>();
  private reactorOnline = true;
  private vasimrMode = 0.5;
  private batteryKWh = 40;
  private batteryMaxKWh = 40;
  private coreTempK = 310;
  private skinTempK = 285;
  private cumulativeDoseMSv = 0;
  private speActive = false;
  private recentPartLossMessages: { msg: string; expireAt: number }[] = [];

  // Peak pass stats & Destruction state
  private destroyed = false;
  private softLanded = false;
  private landedBodyFixedPos: Vec3D | null = null;
  private landedBodyFixedQuat = new THREE.Quaternion();
  private destructionReport: DestructionReport | null = null;
  private peakHeatFluxKWm2 = 0;
  private peakSkinTempK = 285;
  private peakDragG = 0;

  // Keyboard input state
  private keys = new Set<string>();

  // Celestial Scene Objects
  private celestialSunLight: THREE.DirectionalLight;
  private celestialAmbientLight: THREE.HemisphereLight;
  private skyboxMesh: THREE.Mesh;
  private bodyMeshes: Record<BodyId, THREE.Group>;
  private atmosphereShaders: Partial<Record<BodyId, PlanetaryAtmosphereMeshes>> = {};
  private jupiterAtmosphere: JupiterAtmosphereMeshes | null = null;
  private earthClouds: THREE.Mesh | null = null;
  private orbitLine: THREE.Line;
  private mapReferenceOrbits: THREE.Group;
  private planetOrbitRings: Partial<Record<'moon' | 'earth' | 'mars' | 'jupiter', THREE.Line>> = {};

  // Ship Scene Objects
  private shipSunLight: THREE.DirectionalLight;
  private shipAmbientLight: THREE.HemisphereLight;
  private progradeArrow: THREE.ArrowHelper;
  private terrainLOD: PlanetaryTerrainLOD;
  private aeroOverlayGroup: THREE.Group;
  private aeroDragArrows: THREE.ArrowHelper[] = [];
  private aeroLiftArrows: THREE.ArrowHelper[] = [];
  private aeroNetArrow: THREE.ArrowHelper;

  // Optical Sun Lensflare + Spacecraft Occlusion Raycaster
  private sunFlare: OpticalSunLensflare;
  private shipRaycaster = new THREE.Raycaster();
  private sunShipVisibility = 1.0;
  private viewportW = window.innerWidth;
  private viewportH = window.innerHeight;

  // Ambient Plasma Illumination & Sleek 3D Hypersonic Ablation Streak Lines!
  private plasmaFxGroup: THREE.Group;
  private plasmaLight: THREE.PointLight;
  private streakPositions: Float32Array;
  private streakSpeeds: Float32Array;
  private streakLengths: Float32Array;
  private streakLines: THREE.LineSegments;

  // 3D Explosion, Detached Physics Parts & Per-Part Debris FX
  private debrisGroup: THREE.Group;
  private debrisPieces: DebrisPiece[] = [];
  private detachedBodies: DetachedPartBody[] = [];
  private hadDetachedParts = false;
  private explosions: VolumetricExplosionFX[] = [];

  private lastTelemetry: FlightTelemetry | null = null;

  constructor(container: HTMLElement, rendererDom: HTMLElement) {
    const aspect = container.clientWidth / Math.max(1, container.clientHeight);
    this.viewportW = container.clientWidth;
    this.viewportH = container.clientHeight;

    // 1. Celestial Scene + Dedicated Celestial Camera (Stars, Sun, Planets, Atmospheres, Orbit Lines)
    this.celestialScene = new THREE.Scene();
    this.celestialScene.background = new THREE.Color(0x02040a);

    this.celestialCamera = new THREE.PerspectiveCamera(50, aspect, 0.005, 4_000_000_000);
    this.celestialCamera.position.set(0, 0, 0);

    // Realistic deep-space planetary lighting: pitch-dark nightsides with crisp high-contrast solar irradiance
    this.celestialAmbientLight = new THREE.HemisphereLight(0x1a2436, 0x050810, 0.022);
    this.celestialScene.add(this.celestialAmbientLight);

    this.celestialSunLight = new THREE.DirectionalLight(0xfffcf5, 3.55);
    this.celestialSunLight.position.set(1000, 100, 0);
    this.celestialScene.add(this.celestialSunLight);

    this.skyboxMesh = this.createMilkyWaySkybox();
    this.celestialScene.add(this.skyboxMesh);

    this.bodyMeshes = this.createCelestialMeshes();
    for (const id of Object.keys(this.bodyMeshes) as BodyId[]) {
      this.celestialScene.add(this.bodyMeshes[id]);
    }

    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38d6ff,
      transparent: true,
      opacity: 0.78,
    });
    this.orbitLine = new THREE.Line(lineGeo, lineMat);
    this.orbitLine.frustumCulled = false;
    this.celestialScene.add(this.orbitLine);

    this.mapReferenceOrbits = new THREE.Group();
    this.celestialScene.add(this.mapReferenceOrbits);
    this.initPlanetOrbitRings();

    // 2. Local Spacecraft Scene + Dedicated Ship Camera (Log-depth Frustum extending past planetary horizon!)
    this.shipScene = new THREE.Scene();
    this.shipCamera = new THREE.PerspectiveCamera(50, aspect, 0.15, 2_800_000);
    this.shipCamera.position.set(28, 16, 36);

    this.terrainLOD = new PlanetaryTerrainLOD();
    this.shipScene.add(this.terrainLOD.group);

    this.shipAmbientLight = new THREE.HemisphereLight(0x101828, 0x060910, 0.12);
    this.shipScene.add(this.shipAmbientLight);

    this.shipSunLight = new THREE.DirectionalLight(0xfffdf8, 3.45);
    this.shipSunLight.position.set(1000, 100, 0);
    this.shipScene.add(this.shipSunLight);

    this.camLocalProxy = new THREE.PerspectiveCamera(50, aspect, 0.15, 2_800_000);
    this.camLocalProxy.position.set(28, 16, 36);

    this.controls = new OrbitControls(this.camLocalProxy, rendererDom);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.screenSpacePanning = true;
    this.controls.panSpeed = 1.05;
    this.controls.rotateSpeed = 0.85;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.PAN,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.ROTATE,
    };
    this.controls.minPolarAngle = 0.06;
    this.controls.maxPolarAngle = Math.PI - 0.06;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 2400;
    this.controls.enabled = false;

    this.progradeArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 0, 0),
      14,
      0x32e88a,
      2.2,
      1.0
    );
    this.progradeArrow.visible = false;
    this.shipScene.add(this.progradeArrow);

    // 3D Aerodynamic Forces Overlay (/ key: Red = Drag, Cyan = Lift, Yellow = Net Aero Force)
    this.aeroOverlayGroup = new THREE.Group();
    this.aeroOverlayGroup.visible = false;
    this.aeroNetArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, -1, 0),
      new THREE.Vector3(0, 0, 0),
      10,
      0xffd43b,
      2.0,
      1.15
    );
    this.aeroOverlayGroup.add(this.aeroNetArrow);
    this.shipScene.add(this.aeroOverlayGroup);

    // Companion plasma illumination light + 3D hypersonic ablation streak lines (in Ship Scene!)
    this.plasmaFxGroup = new THREE.Group();
    this.plasmaFxGroup.visible = false;

    this.plasmaLight = new THREE.PointLight(0xff7733, 0, 110);
    this.plasmaLight.position.set(0, 14, 0);

    const streakCount = 70;
    this.streakPositions = new Float32Array(streakCount * 6);
    this.streakSpeeds = new Float32Array(streakCount);
    this.streakLengths = new Float32Array(streakCount);
    for (let i = 0; i < streakCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const rad = 2.2 + Math.random() * 6.5;
      const x = Math.cos(a) * rad;
      const y = 10 - Math.random() * 68;
      const z = Math.sin(a) * rad;
      const len = 3.5 + Math.random() * 6.5;
      this.streakPositions[i * 6] = x;
      this.streakPositions[i * 6 + 1] = y;
      this.streakPositions[i * 6 + 2] = z;
      this.streakPositions[i * 6 + 3] = x;
      this.streakPositions[i * 6 + 4] = y - len;
      this.streakPositions[i * 6 + 5] = z;
      this.streakSpeeds[i] = 55 + Math.random() * 105;
      this.streakLengths[i] = len;
    }
    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute('position', new THREE.BufferAttribute(this.streakPositions, 3));
    this.streakLines = new THREE.LineSegments(
      streakGeo,
      new THREE.LineBasicMaterial({
        color: 0xffb860,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );

    this.plasmaFxGroup.add(this.plasmaLight, this.streakLines);
    this.shipScene.add(this.plasmaFxGroup);

    this.debrisGroup = new THREE.Group();
    this.shipScene.add(this.debrisGroup);

    // 3. Dedicated Optical Lensflare Overlay Scene (rendered last, occluded by planets AND ship!)
    this.flareScene = new THREE.Scene();
    this.sunFlare = new OpticalSunLensflare();
    this.flareScene.add(this.sunFlare.group);

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
  }

  /**
   * Executes the multi-camera rendering pipeline:
   *  Pass 1: Celestial Camera renders Background Stars, Pure-White Sun, Planets, Rayleigh/Mie Atmospheres & Orbits
   *  Pass 2: Ship Camera clears depth & renders the local Spacecraft, Procedural Per-Part Reentry Plasma & Debris
   *  Pass 3: Optical Sun Lensflare composites on top (occluded by both planets AND spacecraft hull/wings!)
   */
  render(renderer: THREE.WebGLRenderer): void {
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = true;
    renderer.render(this.celestialScene, this.celestialCamera);

    if (!this.mapView) {
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(this.shipScene, this.shipCamera);
    }

    if (this.sunFlare.group.visible) {
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(this.flareScene, this.celestialCamera);
    }

    renderer.autoClear = prevAutoClear;
  }

  private createMilkyWaySkybox(): THREE.Mesh {
    const tex = getProceduralTextures().milkyWay;
    const geo = new THREE.SphereGeometry(2_000_000, 64, 48);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: tex },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform sampler2D uMap;
        varying vec2 vUv;
        void main() {
          vec3 raw = texture2D(uMap, vUv).rgb;
          // Lift Milky Way starfields & galactic dust clouds clearly while preserving deep velvety cosmos!
          vec3 col = pow(max(raw, vec3(0.0)), vec3(0.84)) * 1.95;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    // Tilt galactic plane (~62.6° real galactic inclination to the ecliptic!)
    mesh.rotation.set(0.42, 0.78, 1.09);
    mesh.frustumCulled = false;
    mesh.renderOrder = -100;
    return mesh;
  }

  private initPlanetOrbitRings(): void {
    const makeRing = (colorHex: number): THREE.Line => {
      const pts: THREE.Vector3[] = [];
      const segs = 256;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.45,
          depthWrite: false,
        })
      );
      line.frustumCulled = false;
      return line;
    };

    const ringDefs: { id: 'moon' | 'earth' | 'mars' | 'jupiter'; color: number }[] = [
      { id: 'moon', color: 0xb8c6da },
      { id: 'earth', color: 0x4ca8ff },
      { id: 'mars', color: 0xf27d52 },
      { id: 'jupiter', color: 0xe8b878 },
    ];
    for (const def of ringDefs) {
      const ring = makeRing(def.color);
      ring.visible = false;
      this.planetOrbitRings[def.id] = ring;
      this.mapReferenceOrbits.add(ring);
    }
  }

  private createCelestialMeshes(): Record<BodyId, THREE.Group> {
    const tex = getProceduralTextures();
    const highSphereGeo = new THREE.SphereGeometry(1, 128, 96);

    // 1. Earth
    const earthGroup = new THREE.Group();
    const earthMat = new THREE.MeshPhongMaterial({
      map: tex.planetEarth,
      normalMap: tex.planetEarthNormal,
      normalScale: new THREE.Vector2(0.65, 0.65),
      specularMap: tex.planetEarthSpecular,
      specular: new THREE.Color(0x5282c2),
      shininess: 32,
    });
    earthGroup.add(new THREE.Mesh(highSphereGeo, earthMat));

    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(1.0055, 96, 64),
      new THREE.MeshLambertMaterial({
        color: 0xffffff,
        map: tex.planetEarthClouds,
        alphaMap: tex.planetEarthClouds,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      })
    );
    this.earthClouds = clouds;
    earthGroup.add(clouds);

    const earthAtmo = createPlanetaryAtmosphere({
      atmoScale: 1.055,
      rayleighHex: 0x3b8eff,
      sunsetHex: 0xff5a22,
      intensity: 1.18,
    });
    earthGroup.add(earthAtmo.surfaceHazeMesh, earthAtmo.haloMesh);
    this.atmosphereShaders.earth = earthAtmo;

    // 2. Moon
    const moonGroup = new THREE.Group();
    moonGroup.add(
      new THREE.Mesh(
        highSphereGeo,
        new THREE.MeshStandardMaterial({
          map: tex.planetMoon,
          bumpMap: tex.planetMoon,
          bumpScale: 0.015,
          roughness: 0.96,
          metalness: 0.01,
        })
      )
    );

    // 3. Mars
    const marsGroup = new THREE.Group();
    marsGroup.add(
      new THREE.Mesh(
        highSphereGeo,
        new THREE.MeshStandardMaterial({
          map: tex.planetMars,
          bumpMap: tex.planetMars,
          bumpScale: 0.01,
          roughness: 0.9,
          metalness: 0.01,
        })
      )
    );
    const marsAtmo = createPlanetaryAtmosphere({
      atmoScale: 1.062,
      rayleighHex: 0xde7a4b,
      sunsetHex: 0x5d87d6,
      intensity: 0.88,
    });
    marsGroup.add(marsAtmo.surfaceHazeMesh, marsAtmo.haloMesh);
    this.atmosphereShaders.mars = marsAtmo;

    // 4. Jupiter — Unified Banded Deep-Atmosphere Gas Giant Shader (colored bands ARE the atmosphere!)
    const jupiterGroup = new THREE.Group();
    const jupAtmo = createJupiterAtmosphere(tex.planetJupiter);
    jupiterGroup.add(jupAtmo.cloudDeckMesh, jupAtmo.limbHaloMesh);
    this.jupiterAtmosphere = jupAtmo;

    // 5. Pure-White Blazing Sun Sphere
    const sunGroup = new THREE.Group();
    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 32),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    sunGroup.add(sunCore);

    return {
      sun: sunGroup,
      earth: earthGroup,
      moon: moonGroup,
      mars: marsGroup,
      jupiter: jupiterGroup,
    };
  }

  private clearDebris(): void {
    while (this.debrisGroup.children.length > 0) {
      this.debrisGroup.remove(this.debrisGroup.children[0]);
    }
    this.debrisPieces = [];
    this.detachedBodies = [];
    this.explosions = [];
  }

  private getLiveDryMassKg(): number {
    if (!this.vessel) return this.baseAnalysis?.dryMassKg ?? 1000;
    let sum = 0;
    for (const p of this.vessel.flightParts) {
      if (!p.detached) sum += p.dryMassKg;
    }
    return Math.max(250, sum);
  }

  private getIntactPartCountByDef(defId: string): number {
    if (!this.vessel) return 0;
    let count = 0;
    for (const p of this.vessel.flightParts) {
      if (!p.detached && p.defId === defId) count++;
    }
    return count;
  }

  private getCrewModuleCounts(): { intact: number; total: number } {
    if (!this.vessel) return { intact: 0, total: 0 };
    let total = 0;
    let intact = 0;
    for (const p of this.vessel.flightParts) {
      if (p.isCrewPart) {
        total++;
        if (!p.detached) intact++;
      }
    }
    return { intact, total };
  }

  private hasIntactCrew(): boolean {
    if (this.vessel) return this.getCrewModuleCounts().intact > 0;
    return (this.baseAnalysis?.crewCapacity ?? 0) > 0;
  }

  private isInputAllowed(): boolean {
    return !this.destroyed && this.hasIntactCrew() && this.timeWarp <= 10;
  }

  private getTotalPropellantKg(): number {
    return (
      this.propCurrent.lh2 +
      this.propCurrent.methalox +
      this.propCurrent.argon +
      this.propCurrent.xenon
    );
  }

  private consumeRcsPropellantKg(massKg: number): number {
    if (massKg <= 0) return 1;
    let remaining = massKg;
    for (const p of ['methalox', 'lh2', 'argon', 'xenon'] as PropellantType[]) {
      const avail = this.propCurrent[p];
      if (avail <= 0) continue;
      const take = Math.min(avail, remaining);
      this.propCurrent[p] = Math.max(0, avail - take);
      remaining -= take;
      if (remaining <= 1e-6) break;
    }
    return Math.max(0, Math.min(1, (massKg - remaining) / massKg));
  }

  private spawnVolumetricExplosion(
    worldOrigin: THREE.Vector3,
    radiusM: number,
    cause: DestructionReport['cause'],
    isMajor = false
  ): void {
    const assets = getExplosionSharedAssets();
    const r = Math.max(1.2, Math.min(isMajor ? 10.5 : 5.5, radiusM));
    const isThermal = cause === 'thermal';
    const fxGroup = new THREE.Group();
    fxGroup.position.copy(worldOrigin);

    const lobes: ExplosionFireballLobe[] = [];
    const lobeCount = isMajor ? 8 : 3;
    let maxAge = isMajor ? 7.8 : 2.8;

    for (let i = 0; i < lobeCount; i++) {
      const { material, uniforms } = createExplosionFireballMaterial(
        Math.random() * 100 + i * 13.7,
        isThermal
      );
      const mesh = new THREE.Mesh(assets.fireballGeo, material);
      const dir =
        i === 0
          ? new THREE.Vector3(0, 0, 0)
          : new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      const baseR = i === 0 ? r * 0.85 : r * (0.48 + Math.random() * 0.42);
      const duration = (isMajor ? 4.8 : 1.9) + Math.random() * (isMajor ? 2.6 : 0.9);
      const delay = i === 0 ? 0 : Math.random() * (isMajor ? 0.65 : 0.12);
      mesh.scale.setScalar(0.01);
      fxGroup.add(mesh);
      lobes.push({
        mesh,
        uniforms,
        offsetDir: dir,
        driftSpeed: i === 0 ? 0 : (isMajor ? 3.8 : 2.4) + Math.random() * (isMajor ? 5.2 : 3.2),
        baseRadius: baseR,
        maxScale: isMajor ? 4.2 + Math.random() * 1.8 : 2.6 + Math.random() * 1.0,
        delaySec: delay,
        durationSec: duration,
      });
      maxAge = Math.max(maxAge, delay + duration + 0.25);
    }

    // Blinding incandescent initial flash sphere
    const coreFlash = new THREE.Mesh(
      new THREE.SphereGeometry(1, 18, 14),
      new THREE.MeshBasicMaterial({
        color: isThermal ? 0xffe4aa : 0xfff8e2,
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreFlash.scale.setScalar(r * 0.85);
    fxGroup.add(coreFlash);

    // Expanding turbulent plasma/vapor shockwave rings
    const shockRings: VolumetricExplosionFX['shockRings'] = [];
    const ringCount = isMajor ? 2 : 1;
    for (let i = 0; i < ringCount; i++) {
      const { material, uniforms } = createExplosionShockwaveMaterial(
        isThermal ? 0xff9d4a : i === 0 ? 0xffe2a8 : 0xff8a3c
      );
      const ringMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      if (i === 1) {
        ringMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      }
      fxGroup.add(ringMesh);
      shockRings.push({
        mesh: ringMesh,
        uniforms,
        maxScale: r * (isMajor ? 9.5 - i * 2.2 : 5.2),
        durationSec: isMajor ? 1.35 + i * 0.35 : 0.72,
        billboard: i === 0,
      });
    }

    // Dynamic blast illumination light lighting nearby intact ship modules & debris!
    const peakLight = isMajor ? 75 : 32;
    const light = new THREE.PointLight(isThermal ? 0xff8830 : 0xffbe66, peakLight, r * 28, 1.5);
    fxGroup.add(light);

    // Ballistic glowing incandescent spark/ember burst (THREE.Points with soft additive glow!)
    const sparkCount = isMajor ? 140 : 48;
    const sPos = new Float32Array(sparkCount * 3);
    const sVel = new Float32Array(sparkCount * 3);
    const sCol = new Float32Array(sparkCount * 3);
    const sTemp = new Float32Array(sparkCount);
    for (let i = 0; i < sparkCount; i++) {
      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      const spd = (isMajor ? 14 : 9) + Math.random() * (isMajor ? 48 : 26);
      sPos[i * 3] = dir.x * r * 0.25;
      sPos[i * 3 + 1] = dir.y * r * 0.25;
      sPos[i * 3 + 2] = dir.z * r * 0.25;
      sVel[i * 3] = dir.x * spd;
      sVel[i * 3 + 1] = dir.y * spd;
      sVel[i * 3 + 2] = dir.z * spd;
      sTemp[i] = 1750 + Math.random() * 1400;
      sCol[i * 3] = 1.0;
      sCol[i * 3 + 1] = 0.92;
      sCol[i * 3 + 2] = 0.72;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: isMajor ? 0.85 : 0.55,
      map: assets.sparkTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    sparkPoints.frustumCulled = false;
    fxGroup.add(sparkPoints);

    this.debrisGroup.add(fxGroup);
    this.explosions.push({
      group: fxGroup,
      ageSec: 0,
      maxAgeSec: maxAge,
      lobes,
      coreFlash,
      coreBaseRadius: r * 0.85,
      shockRings,
      light,
      peakLightIntensity: peakLight,
      sparks: {
        points: sparkPoints,
        positions: sPos,
        velocities: sVel,
        colors: sCol,
        tempsK: sTemp,
        count: sparkCount,
        ageSec: 0,
        maxAgeSec: maxAge * 0.95,
      },
    });
  }

  private spawnLocalPartBlast(worldOrigin: THREE.Vector3, radiusM: number, cause: DestructionReport['cause']): void {
    this.spawnVolumetricExplosion(worldOrigin, radiusM, cause, false);
  }

  private spawnRealisticDebrisShards(
    origin: THREE.Vector3,
    spreadRadius: number,
    spreadHeight: number,
    count: number,
    biasDir: THREE.Vector3 | null,
    biasSpeedMin: number,
    biasSpeedRand: number,
    radialSpeedMin: number,
    radialSpeedRand: number,
    hotFraction: number,
    maxLifeSec: number
  ): void {
    const assets = getExplosionSharedAssets();
    const tex = getProceduralTextures();
    // Realistic multi-material aerospace wreckage palette (hull panels, scorched alloy, gold Kapton MLI, dark carbon struts, tank alloy)
    const shardPresets = [
      { geoIdx: 0, color: 0xcad3df, map: tex.hullPanel, metal: 0.58, rough: 0.42, drag: 0.24, doubleSide: true },
      { geoIdx: 1, color: 0xe6b532, map: tex.goldFoil, metal: 0.92, rough: 0.24, drag: 0.68, doubleSide: true },
      { geoIdx: 2, color: 0x3b4454, map: null, metal: 0.82, rough: 0.36, drag: 0.18, doubleSide: false },
      { geoIdx: 3, color: 0xadb8c8, map: tex.hullPanel, metal: 0.72, rough: 0.34, drag: 0.28, doubleSide: true },
      { geoIdx: 4, color: 0x2a2f38, map: tex.tpsTiles, metal: 0.42, rough: 0.68, drag: 0.15, doubleSide: false },
    ];

    for (let i = 0; i < count; i++) {
      const preset = shardPresets[i % shardPresets.length];
      const isHot = Math.random() < hotFraction;
      const startTempK = isHot ? 1150 + Math.random() * 820 : 310;
      const emCol = new THREE.Color();
      kelvinToEmissiveColor(startTempK, emCol);

      const mat = new THREE.MeshStandardMaterial({
        color: preset.color,
        map: preset.map ?? undefined,
        emissive: emCol,
        emissiveIntensity: isHot ? 1.85 : 0,
        metalness: preset.metal,
        roughness: preset.rough,
        side: preset.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
      });

      const mesh = new THREE.Mesh(assets.shardGeos[preset.geoIdx], mat);
      const scaleBase = (0.35 + Math.random() * 0.95) * Math.min(1.6, Math.max(0.65, spreadRadius * 0.35));
      mesh.scale.set(
        scaleBase * (0.75 + Math.random() * 0.6),
        scaleBase * (0.75 + Math.random() * 0.6),
        scaleBase * (0.75 + Math.random() * 0.6)
      );
      mesh.rotation.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);

      const localOff = new THREE.Vector3(
        (Math.random() - 0.5) * spreadRadius * 1.4,
        (Math.random() - 0.5) * spreadHeight,
        (Math.random() - 0.5) * spreadRadius * 1.4
      );
      mesh.position.copy(origin).add(localOff);

      const outDir = localOff.lengthSq() > 0.04
        ? localOff.clone().normalize()
        : new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      // Mix outward blast radial velocity with directional breakup/slipstream bias
      const vel = outDir.multiplyScalar(radialSpeedMin + Math.random() * radialSpeedRand);
      if (biasDir && biasDir.lengthSq() > 0.1) {
        vel.addScaledVector(biasDir, biasSpeedMin + Math.random() * biasSpeedRand);
      }

      this.debrisGroup.add(mesh);
      this.debrisPieces.push({
        mesh,
        vel,
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 9.5,
          (Math.random() - 0.5) * 9.5,
          (Math.random() - 0.5) * 9.5
        ),
        lifeSec: 0,
        maxLifeSec,
        tempK: startTempK,
        coolRateK: 130 + Math.random() * 140,
        dragCoeff: preset.drag,
      });
    }
  }

  private spawnPartBreakoffDebris(
    part: FlightPartHandle,
    ejectionDirWorld: Vec3D,
    isMajor = false
  ): void {
    const worldOrigin = part.localCenter.clone().applyQuaternion(this.shipQuat);
    const aftDir = vec3DToThree(vScale(ejectionDirWorld, -1));
    if (aftDir.lengthSq() > 1e-6) aftDir.normalize();
    else aftDir.set(0, 1, 0);

    const pieces = isMajor ? 22 : 12;
    this.spawnRealisticDebrisShards(
      worldOrigin,
      Math.max(1.8, part.radiusM * 1.15),
      Math.max(1.6, part.heightM * 0.65),
      pieces,
      aftDir,
      isMajor ? 5 : 11,
      isMajor ? 12 : 18,
      isMajor ? 6 : 3.5,
      isMajor ? 16 : 9,
      isMajor ? 0.68 : 0.45,
      11.0
    );
  }

  private setPartReentryVisible(part: FlightPartHandle, visible: boolean): void {
    for (let i = 0; i < part.reentryMeshes.length; i++) {
      part.reentryMeshes[i].visible = visible;
    }
  }

  private stripDestroyedPartResources(target: FlightPartHandle): void {
    // Lose proportional propellant if a tank is destroyed or detached
    if (target.tankPropellant && target.tankCapacityKg > 0) {
      const pt = target.tankPropellant;
      const oldMax = Math.max(1, this.propMax[pt]);
      const frac = this.propCurrent[pt] / oldMax;
      this.propMax[pt] = Math.max(0, this.propMax[pt] - target.tankCapacityKg);
      this.propCurrent[pt] = Math.min(this.propMax[pt], this.propMax[pt] * frac);
    }

    // Lose battery capacity if a battery ring is destroyed or detached
    const pDef = PART_MAP[target.defId];
    if (pDef?.power?.kind === 'battery' && pDef.power.batteryKWh) {
      this.batteryMaxKWh = Math.max(5, this.batteryMaxKWh - pDef.power.batteryKWh);
      this.batteryKWh = Math.min(this.batteryKWh, this.batteryMaxKWh);
    }

    // Cut parachute canopy if a parachute part breaks off
    if (target.parachuteRig) {
      target.parachuteRig.deployState = 'cut';
      target.parachuteRig.deployFrac = 0;
      target.parachuteRig.canopyPivot.visible = false;
    }
  }

  /**
   * Detaches a structurally severed, still-intact 3D part from the spacecraft and launches it
   * as an independent tumbling rigid body under live gravity, drag, and terrain bounce physics!
   */
  private detachIntactPartUnderPhysics(
    target: FlightPartHandle,
    brokenOriginWorld: THREE.Vector3,
    ejectionDirWorld: Vec3D
  ): void {
    if (target.detached || !this.vessel) return;
    target.detached = true;
    this.hadDetachedParts = true;
    this.setPartReentryVisible(target, false);
    this.stripDestroyedPartResources(target);

    // Silence any engine plumes, RCS plumes, and ship-driven radiator glow on THIS detached copy only
    for (const pl of target.plumes) {
      pl.group.visible = false;
      if (pl.light) pl.light.intensity = 0;
    }
    if (target.rcsRig) {
      for (const nz of target.rcsRig.nozzles) {
        nz.plumeGroup.visible = false;
        nz.plumeUniforms.uIntensity.value = 0;
      }
    }
    if (target.radiatorMaterials.length > 0) {
      updateRadiatorMaterials(target.radiatorMaterials, 275);
    }
    if (target.tpsMaterials.length > 0) {
      updateRadiatorMaterials(target.tpsMaterials, 275);
    }

    this.vessel.root.updateMatrixWorld(true);
    const wPos = new THREE.Vector3();
    const wQuat = new THREE.Quaternion();
    target.anchorGroup.getWorldPosition(wPos);
    target.anchorGroup.getWorldQuaternion(wQuat);

    // Reparent the actual intact 3D part mesh directly into debrisGroup in world-relative meters!
    this.debrisGroup.add(target.anchorGroup);
    target.anchorGroup.visible = true;
    target.anchorGroup.position.copy(wPos);
    target.anchorGroup.quaternion.copy(wQuat);

    // Compute physically realistic initial ejection velocity: ship spin tangental vel + outward impulse
    const angVelWorld = this.angularVel.clone().applyQuaternion(this.shipQuat);
    const spinVel = new THREE.Vector3().crossVectors(angVelWorld, wPos);

    const outDir = wPos.clone().sub(brokenOriginWorld);
    if (outDir.lengthSq() < 0.05) {
      outDir.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
    }
    outDir.normalize();

    const aftPush = vec3DToThree(vScale(ejectionDirWorld, -1));
    if (aftPush.lengthSq() > 1e-4) aftPush.normalize();
    else aftPush.set(0, 0, 0);

    const relVel = spinVel
      .addScaledVector(outDir, 3.2 + Math.random() * 2.8)
      .addScaledVector(aftPush, 1.8 + Math.random() * 2.0);

    const worldPos: Vec3D = {
      x: this.pos.x + wPos.x,
      y: this.pos.y + wPos.y,
      z: this.pos.z + wPos.z,
    };
    const worldVel: Vec3D = {
      x: this.vel.x + relVel.x,
      y: this.vel.y + relVel.y,
      z: this.vel.z + relVel.z,
    };

    this.detachedBodies.push({
      object: target.anchorGroup,
      worldPos,
      worldVel,
      quat: wQuat.clone(),
      angVel: new THREE.Vector3(
        (Math.random() - 0.5) * 2.6,
        (Math.random() - 0.5) * 2.6,
        (Math.random() - 0.5) * 2.6
      ),
      radiusM: Math.max(0.6, target.radiusM),
      heightM: Math.max(0.8, target.heightM),
      frontalAreaM2: Math.max(0.5, target.frontalAreaM2),
      sideAreaM2: Math.max(0.8, target.sideAreaM2),
      wingPlanformM2: target.wingPlanformM2,
      isWingPanel: target.isWingPanel,
      aeroLiftCoeff: target.aeroLiftCoeff,
      isAerobrakeShield: target.isAerobrakeShield,
      massKg: Math.max(120, target.dryMassKg),
      tempK: target.tempK,
      settledOnGround: false,
      settledBodyFixedPos: null,
      settledBodyFixedQuat: new THREE.Quaternion(),
      lifeSec: 0,
      maxLifeSec: 90,
    });
  }

  /**
   * Destroys a single part (truss, engine, fuel tank, leg, wing, or even one crew compartment)
   * without blowing up the entire spacecraft. Any remaining intact parts that were connected
   * through it are severed by structural graph BFS and fly away intact under live physics!
   * ONLY triggers total Loss of Vehicle when the very last crew-carrying part is destroyed!
   */
  private destroySinglePart(
    part: FlightPartHandle,
    cause: DestructionReport['cause'],
    reasonText: string,
    ejectionDirWorld: Vec3D,
    speedMS: number,
    altitudeM: number,
    totalTimeSec: number
  ): boolean {
    if (part.detached || this.destroyed || !this.vessel || !this.blueprint) return false;

    this.vessel.root.updateMatrixWorld(true);
    const brokenOriginWorld = new THREE.Vector3();
    part.anchorGroup.getWorldPosition(brokenOriginWorld);

    // 1. Destroy the failed part itself (blast + shrapnel)
    part.detached = true;
    this.hadDetachedParts = true;
    part.anchorGroup.visible = false;
    part.unitGroup.visible = false;
    this.setPartReentryVisible(part, false);
    this.stripDestroyedPartResources(part);

    for (const pl of part.plumes) {
      pl.group.visible = false;
      if (pl.light) pl.light.intensity = 0;
    }
    if (part.rcsRig) {
      for (const nz of part.rcsRig.nozzles) {
        nz.plumeGroup.visible = false;
        nz.plumeUniforms.uIntensity.value = 0;
      }
    }

    if (!part.isFragileRadial) {
      this.spawnLocalPartBlast(brokenOriginWorld, Math.max(1.8, part.radiusM * 0.9), cause);
    }
    this.spawnPartBreakoffDebris(part, ejectionDirWorld, !part.isFragileRadial);

    // 2. Structural connectivity BFS: find every intact part that is now structurally severed!
    const intact = this.vessel.flightParts.filter((fp) => !fp.detached);
    const detachedCountBefore = this.detachedBodies.length;

    if (intact.length > 0) {
      const idxMap = new Map<FlightPartHandle, number>();
      const intactByUid = new Map<string, FlightPartHandle[]>();
      const adj: number[][] = intact.map(() => []);

      intact.forEach((fp, i) => {
        idxMap.set(fp, i);
        const arr = intactByUid.get(fp.uid) ?? [];
        arr.push(fp);
        intactByUid.set(fp.uid, arr);
      });

      const addEdge = (a: number, b: number) => {
        if (a === b) return;
        adj[a].push(b);
        adj[b].push(a);
      };

      // Stack spine edges: consecutive blueprint stack entries are bolted end-to-end
      for (let s = 0; s < this.blueprint.stack.length - 1; s++) {
        const aList = intactByUid.get(this.blueprint.stack[s].uid);
        const bList = intactByUid.get(this.blueprint.stack[s + 1].uid);
        if (aList?.[0] && bList?.[0]) {
          addEdge(idxMap.get(aList[0])!, idxMap.get(bList[0])!);
        }
      }

      // Parent-child attachment edges for radial & sideways-node parts
      for (let i = 0; i < intact.length; i++) {
        const fp = intact[i];
        if (fp.parentUid) {
          const parents = intactByUid.get(fp.parentUid);
          if (parents?.[0]) {
            addEdge(i, idxMap.get(parents[0])!);
          }
        }
      }

      // Extract connected components via BFS
      const visited = new Uint8Array(intact.length);
      const components: FlightPartHandle[][] = [];
      for (let i = 0; i < intact.length; i++) {
        if (visited[i]) continue;
        const comp: FlightPartHandle[] = [];
        const queue: number[] = [i];
        visited[i] = 1;
        while (queue.length > 0) {
          const cur = queue.shift()!;
          comp.push(intact[cur]);
          for (const nxt of adj[cur]) {
            if (!visited[nxt]) {
              visited[nxt] = 1;
              queue.push(nxt);
            }
          }
        }
        components.push(comp);
      }

      // Keep the primary surviving component (most crew modules; tie-break largest dry mass)
      if (components.length > 1) {
        let bestIdx = 0;
        let bestScore = -1;
        for (let c = 0; c < components.length; c++) {
          let crewCnt = 0;
          let massSum = 0;
          for (const fp of components[c]) {
            if (fp.isCrewPart) crewCnt++;
            massSum += fp.dryMassKg;
          }
          const score = crewCnt * 10_000_000 + massSum;
          if (score > bestScore) {
            bestScore = score;
            bestIdx = c;
          }
        }

        // Every severed component breaks free as intact 3D tumbling physics parts!
        for (let c = 0; c < components.length; c++) {
          if (c === bestIdx) continue;
          for (const fp of components[c]) {
            this.detachIntactPartUnderPhysics(fp, brokenOriginWorld, ejectionDirWorld);
          }
        }
      }
    }

    const newlyDetachedIntact = this.detachedBodies.length - detachedCountBefore;

    // 3. Check whether ANY crew-carrying part (or any part at all for uncrewed probes) survives!
    const crew = this.getCrewModuleCounts();
    const intactAny = this.vessel.flightParts.some((fp) => !fp.detached);
    const vehicleLost = crew.total > 0 ? crew.intact === 0 : !intactAny;

    if (vehicleLost) {
      const activeBody = CELESTIAL_BODIES[this.bodyId];
      const liveWetMass =
        this.getLiveDryMassKg() +
        this.propCurrent.lh2 +
        this.propCurrent.methalox +
        this.propCurrent.argon +
        this.propCurrent.xenon;
      const spdStr =
        speedMS >= 1000 ? `${(speedMS / 1000).toFixed(2)} km/s` : `${speedMS.toFixed(1)} m/s`;
      const title =
        cause === 'impact'
          ? `FINAL CREW MODULE LOST ON ${activeBody.name.toUpperCase()}`
          : cause === 'thermal'
          ? `CREW MODULE THERMAL LOSS (${activeBody.name.toUpperCase()})`
          : `FINAL CREW MODULE STRUCTURAL LOSS (${activeBody.name.toUpperCase()})`;
      const summary =
        crew.total > 0
          ? `The last surviving crew module (${part.name}) was destroyed (${reasonText} at ${spdStr}). All crew compartments lost.`
          : `Final structural module (${part.name}) was destroyed (${reasonText} at ${spdStr}).`;
      this.triggerDestruction(cause, title, summary, altitudeM, speedMS, liveWetMass);
      return true;
    }

    // Ship SURVIVES! Report the destroyed part, any severed flying parts, and remaining crew compartments.
    const detachNote =
      newlyDetachedIntact > 0
        ? ` · ${newlyDetachedIntact} connected part${newlyDetachedIntact > 1 ? 's' : ''} broke free!`
        : '';
    const crewNote =
      crew.total > 0
        ? ` — ${crew.intact}/${crew.total} crew module${crew.total > 1 ? 's' : ''} intact!`
        : '';
    this.recentPartLossMessages.push({
      msg: `${part.name} destroyed (${reasonText})${detachNote}${crewNote}`,
      expireAt: totalTimeSec + 9.0,
    });
    if (this.recentPartLossMessages.length > 5) {
      this.recentPartLossMessages.splice(0, this.recentPartLossMessages.length - 5);
    }
    return false;
  }

  private triggerDestruction(
    cause: DestructionReport['cause'],
    title: string,
    summary: string,
    altM: number,
    speedMS: number,
    wetMassKg: number
  ): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.throttle = 0;
    this.timeWarp = 1;
    this.plasmaFxGroup.visible = false;
    if (this.vessel) {
      this.vessel.root.visible = false;
      for (const p of this.vessel.flightParts) {
        this.setPartReentryVisible(p, false);
        if (p.rcsRig) {
          for (const nz of p.rcsRig.nozzles) {
            nz.plumeGroup.visible = false;
            nz.plumeUniforms.uIntensity.value = 0;
          }
        }
      }
    }

    const keGJ = (0.5 * wetMassKg * speedMS * speedMS) / 1e9;
    this.destructionReport = {
      cause,
      title,
      summary,
      bodyName: CELESTIAL_BODIES[this.bodyId].name,
      altitudeM: Math.max(0, altM),
      speedMS,
      peakHeatFluxKWm2: this.peakHeatFluxKWm2,
      peakSkinTempK: this.peakSkinTempK,
      peakDragG: this.peakDragG,
      kineticEnergyGJ: keGJ,
    };

    this.clearDebris();

    const h = this.vessel ? this.vessel.totalHeightM : 28;
    const blastRadius = Math.max(4.4, Math.min(11.0, h * 0.28));
    // Bias upward off ground plane when crashing on a planetary surface so fireball & shards erupt visibly above the terrain!
    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const rMagNow = Math.max(1, vLen(this.pos));
    const isSurfaceImpact =
      bodyHasSolidTerrain(this.bodyId) && rMagNow - activeBody.radiusM < 25_000;
    const localUp = isSurfaceImpact
      ? new THREE.Vector3(this.pos.x / rMagNow, this.pos.y / rMagNow, this.pos.z / rMagNow)
      : new THREE.Vector3(0, 1, 0);
    const blastCenter = isSurfaceImpact ? localUp.clone().multiplyScalar(2.8) : new THREE.Vector3(0, 0, 0);

    this.spawnVolumetricExplosion(blastCenter, blastRadius, cause, true);
    // Secondary sympathetic propellant-tank detonation offset along the wreckage!
    const secOff = blastCenter.clone().add(
      new THREE.Vector3(
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.5) * 3.5,
        (Math.random() - 0.5) * 4.5
      )
    );
    this.spawnVolumetricExplosion(secOff, blastRadius * 0.78, cause, false);

    this.spawnRealisticDebrisShards(
      blastCenter,
      Math.max(4.5, h * 0.24),
      isSurfaceImpact ? 4.0 : h * 0.68,
      64,
      isSurfaceImpact ? localUp : null,
      isSurfaceImpact ? 7.5 : 0,
      isSurfaceImpact ? 14.0 : 0,
      5.0,
      18.5,
      cause === 'thermal' ? 0.85 : 0.72,
      Infinity
    );
  }

  launchBlueprint(blueprint: SpacecraftBlueprint, cutaway: boolean): void {
    this.blueprint = blueprint;
    this.cutaway = cutaway;

    this.baseAnalysis = analyzeVessel(blueprint, {
      id: 'leo',
      label: 'LEO',
      solarAU: 1.0,
      ambientRadMSvDay: 0.75,
      solarFluxFactor: 1.0,
      isSPE: false,
    });

    this.propMax = { ...this.baseAnalysis.propellantMassKg };
    this.propCurrent = { ...this.baseAnalysis.propellantMassKg };

    this.enabledEngineDefs.clear();
    let initialVasimr = 0.5;
    for (const inst of [...blueprint.stack, ...blueprint.radials]) {
      const def = PART_MAP[inst.defId];
      if (def?.engine && inst.enabled) {
        this.enabledEngineDefs.add(def.id);
        if (def.engine.engineClass === 'vasimr' && inst.vasimrMode !== undefined) {
          initialVasimr = inst.vasimrMode;
        }
      }
    }
    this.vasimrMode = initialVasimr;
    this.reactorOnline = this.baseAnalysis.hasReactor;
    this.batteryMaxKWh = Math.max(40, this.baseAnalysis.batteryKWh);
    this.batteryKWh = this.batteryMaxKWh;
    this.coreTempK = 310;
    this.skinTempK = 285;
    this.cumulativeDoseMSv = 0;
    this.speActive = false;
    this.solarPanelsDeployed = true;
    this.solarDeployFrac = 1;
    this.solarFeatherMode = false;
    this.radiatorsDeployed = true;
    this.radiatorDeployFrac = 1;
    this.landingGearDeployed = false;
    this.gearDeployFrac = 0;
    this.chutesArmed = false;
    this.aeroOverlayEnabled = false;
    this.aeroOverlayGroup.visible = false;
    this.velocityMode = 'orbital';
    this.inGroundContact = false;
    this.throttle = 0;
    this.timeWarp = 1;
    this.sasEnabled = true;
    this.sasMode = 'prograde';
    this.sasHoldQuat.copy(this.shipQuat);
    this.mapView = false;
    this.metSec = 0;
    this.sunShipVisibility = 1.0;

    this.destroyed = false;
    this.softLanded = false;
    this.landedBodyFixedPos = null;
    this.hadDetachedParts = false;
    this.destructionReport = null;
    this.recentPartLossMessages = [];
    this.clearDebris();

    this.savedFlightCamPos = null;
    this.savedMapCamPosByBody = {};
    this.insertOrbit('leo');
    this.rebuildVesselMesh();
    this.resetCameraForMode(true);
  }

  private rebuildVesselMesh(): void {
    if (!this.blueprint) return;
    if (this.vessel) {
      this.shipScene.remove(this.vessel.root);
    }
    this.vessel = buildVesselObject(this.blueprint, {
      cutaway: this.cutaway,
      selectedUid: null,
      showAttachNodes: false,
      showRadOverlay: false,
      showComOverlay: false,
      enableReentryShaders: true,
    });
    this.vessel.root.quaternion.copy(this.shipQuat);
    this.shipScene.add(this.vessel.root);
  }

  setCutaway(cutaway: boolean): void {
    this.cutaway = cutaway;
    this.rebuildVesselMesh();
  }

  setActive(active: boolean): void {
    this.active = active;
    this.controls.enabled = active;
  }

  setThrottle(val: number): void {
    if (!this.isInputAllowed()) return;
    this.throttle = Math.max(0, Math.min(1, val));
  }

  setTimeWarp(warp: number): void {
    if (this.destroyed) return;
    this.timeWarp = warp;
  }

  setSasMode(mode: SasMode): void {
    if (!this.isInputAllowed()) return;
    this.sasMode = mode;
    this.sasEnabled = true;
    if (mode === 'stability') {
      this.sasHoldQuat.copy(this.shipQuat);
    }
    this.onSasChange?.(this.sasEnabled, this.sasMode);
  }

  toggleSas(): boolean {
    if (!this.isInputAllowed()) return this.sasEnabled;
    this.sasEnabled = !this.sasEnabled;
    if (this.sasEnabled) {
      this.sasMode = 'stability';
      this.sasHoldQuat.copy(this.shipQuat);
    }
    this.onSasChange?.(this.sasEnabled, this.sasMode);
    return this.sasEnabled;
  }

  getCameraMode(): FlightCameraMode {
    return this.cameraMode;
  }

  setCameraMode(mode: FlightCameraMode): void {
    this.cameraMode = mode;
    const eff = this.computeEffectiveCameraMode();
    if (!this.mapView) {
      this.updateFreeFrameQuat(false);
      this.reprojectProxyToFrame(this.getFrameQuatFor(eff), true);
      this.lastEffectiveCamMode = eff;
    }
    this.onCameraModeChange?.(this.cameraMode, eff);
  }

  cycleCameraMode(): FlightCameraMode {
    const order: FlightCameraMode[] = ['auto', 'free', 'orbital', 'locked'];
    const next = order[(order.indexOf(this.cameraMode) + 1) % order.length];
    this.setCameraMode(next);
    return next;
  }

  private computeEffectiveCameraMode(): 'free' | 'orbital' | 'locked' {
    if (this.mapView) return 'orbital';
    if (this.cameraMode !== 'auto') return this.cameraMode;
    if (this.bodyId === 'sun') return 'orbital';
    const body = CELESTIAL_BODIES[this.bodyId];
    const altM = Math.max(0, vLen(this.pos) - body.radiusM);
    const thresholdM = Math.max(150_000, body.radiusM * 0.25);
    return altM < thresholdM ? 'free' : 'orbital';
  }

  private updateFreeFrameQuat(snap: boolean): void {
    const radialUp = vec3DToThree(vNorm(this.pos)).normalize();
    if (radialUp.lengthSq() < 0.5) radialUp.set(0, 1, 0);

    if (snap) {
      // Build a clean horizon-level orthonormal frame with +Y = local vertical (radial out)
      const worldNorth = Math.abs(radialUp.y) < 0.92
        ? new THREE.Vector3(0, 1, 0)
        : new THREE.Vector3(0, 0, 1);
      const east = new THREE.Vector3().crossVectors(worldNorth, radialUp).normalize();
      const north = new THREE.Vector3().crossVectors(radialUp, east).normalize();
      const m = new THREE.Matrix4().makeBasis(east, radialUp, north);
      this.freeFrameQuat.setFromRotationMatrix(m);
    } else {
      // Parallel-transport previous Free frame to track local planetary vertical smoothly without pole flips
      const prevUp = new THREE.Vector3(0, 1, 0).applyQuaternion(this.freeFrameQuat).normalize();
      const dq = new THREE.Quaternion().setFromUnitVectors(prevUp, radialUp);
      this.freeFrameQuat.premultiply(dq).normalize();
    }
  }

  private getFrameQuatFor(eff: 'free' | 'orbital' | 'locked'): THREE.Quaternion {
    if (eff === 'free') return this.freeFrameQuat.clone();
    if (eff === 'locked') return this.shipQuat.clone();
    return new THREE.Quaternion();
  }

  private reprojectProxyToFrame(newFrameQuat: THREE.Quaternion, smoothRoll: boolean): void {
    const prevCamQuat = this.shipCamera.quaternion.clone();
    const worldPos = this.camLocalProxy.position.clone().applyQuaternion(this.camFrameQuat);
    const worldTarget = this.controls.target.clone().applyQuaternion(this.camFrameQuat);

    const invNew = newFrameQuat.clone().invert();
    const newLocalPos = worldPos.applyQuaternion(invNew);
    const newLocalTarget = worldTarget.applyQuaternion(invNew);

    // Prevent polar gimbal singularity if previous camera happened to sit straight along new +Y/-Y axis
    const rel = newLocalPos.clone().sub(newLocalTarget);
    const dist = Math.max(0.1, rel.length());
    if (Math.abs(rel.y) / dist > 0.992) {
      rel.x += dist * 0.14;
      rel.setLength(dist);
      newLocalPos.copy(newLocalTarget).add(rel);
    }

    this.camLocalProxy.position.copy(newLocalPos);
    this.controls.target.copy(newLocalTarget);
    const prevDamp = this.controls.enableDamping;
    this.controls.enableDamping = false;
    this.controls.update();
    this.controls.enableDamping = prevDamp;

    this.camFrameQuat.copy(newFrameQuat);
    const newCamQuat = this.camFrameQuat.clone().multiply(this.camLocalProxy.quaternion).normalize();
    if (smoothRoll) {
      this.camRollOffsetQuat.copy(newCamQuat).invert().multiply(prevCamQuat).normalize();
    } else {
      this.camRollOffsetQuat.identity();
    }
  }

  private updateCameraRig(dtReal: number): void {
    if (!this.mapView) {
      this.updateFreeFrameQuat(false);
    }

    const eff = this.computeEffectiveCameraMode();
    const targetFrameQuat = this.getFrameQuatFor(eff);

    if (eff !== this.lastEffectiveCamMode) {
      this.reprojectProxyToFrame(targetFrameQuat, true);
      this.lastEffectiveCamMode = eff;
    } else {
      this.camFrameQuat.copy(targetFrameQuat);
    }

    this.controls.update();

    const idQ = new THREE.Quaternion();
    if (this.camRollOffsetQuat.angleTo(idQ) > 0.001) {
      this.camRollOffsetQuat.slerp(idQ, 1 - Math.exp(-10 * dtReal));
    } else {
      this.camRollOffsetQuat.identity();
    }

    this.shipCamera.position.copy(this.camLocalProxy.position).applyQuaternion(this.camFrameQuat);
    this.shipCamera.quaternion
      .copy(this.camFrameQuat)
      .multiply(this.camLocalProxy.quaternion)
      .multiply(this.camRollOffsetQuat)
      .normalize();
    this.shipCamera.up.set(0, 1, 0).applyQuaternion(this.shipCamera.quaternion);
    this.shipCamera.updateMatrixWorld(true);
  }

  setReactorOnline(online: boolean): void {
    if (!this.isInputAllowed()) return;
    this.reactorOnline = online;
  }

  setVasimrMode(mode: number): void {
    if (!this.isInputAllowed()) return;
    this.vasimrMode = Math.max(0, Math.min(1, mode));
  }

  toggleSolarPanelsDeploy(): boolean {
    if (
      !this.isInputAllowed() ||
      !this.vessel ||
      !this.vessel.flightParts.some((p) => !p.detached && Boolean(p.solarRig))
    ) {
      return this.solarPanelsDeployed;
    }
    this.solarPanelsDeployed = !this.solarPanelsDeployed;
    return this.solarPanelsDeployed;
  }

  toggleRadiatorsDeploy(): boolean {
    if (
      !this.isInputAllowed() ||
      !this.vessel ||
      !this.vessel.flightParts.some((p) => !p.detached && Boolean(p.radiatorRig))
    ) {
      return this.radiatorsDeployed;
    }
    this.radiatorsDeployed = !this.radiatorsDeployed;
    return this.radiatorsDeployed;
  }

  toggleSolarFeatherMode(): boolean {
    if (
      !this.isInputAllowed() ||
      !this.solarPanelsDeployed ||
      !this.vessel ||
      !this.vessel.flightParts.some((p) => !p.detached && Boolean(p.solarPivot))
    ) {
      return this.solarFeatherMode;
    }
    this.solarFeatherMode = !this.solarFeatherMode;
    return this.solarFeatherMode;
  }

  toggleLandingGear(): boolean {
    if (
      !this.isInputAllowed() ||
      !this.vessel ||
      !this.vessel.flightParts.some((p) => !p.detached && Boolean(p.landingLegRig))
    ) {
      return this.landingGearDeployed;
    }
    this.landingGearDeployed = !this.landingGearDeployed;
    return this.landingGearDeployed;
  }

  getVelocityMode(): VelocityDisplayMode {
    return this.velocityMode;
  }

  toggleVelocityMode(): VelocityDisplayMode {
    this.velocityMode = this.velocityMode === 'orbital' ? 'surface' : 'orbital';
    this.onVelocityModeChange?.(this.velocityMode);
    return this.velocityMode;
  }

  private getDisplayVelocityWorld(): Vec3D {
    if (this.velocityMode === 'surface' && this.bodyId !== 'sun') {
      const omega = CELESTIAL_BODIES[this.bodyId].rotationRadS;
      const vSurf: Vec3D = { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x };
      return vSub(this.vel, vSurf);
    }
    return this.vel;
  }

  toggleAeroOverlay(): boolean {
    this.aeroOverlayEnabled = !this.aeroOverlayEnabled;
    if (!this.aeroOverlayEnabled) this.aeroOverlayGroup.visible = false;
    this.onAeroOverlayChange?.(this.aeroOverlayEnabled);
    return this.aeroOverlayEnabled;
  }

  getParachuteStatusLabel(): string {
    if (!this.vessel) return 'Stowed';
    const chutes = this.vessel.flightParts.filter((p) => !p.detached && Boolean(p.parachuteRig));
    if (chutes.length === 0) return 'None';
    if (chutes.some((p) => p.parachuteRig!.deployState === 'full')) return 'Full Deployed';
    if (chutes.some((p) => p.parachuteRig!.deployState === 'semi')) return 'Drogue Reefed';
    if (this.chutesArmed && chutes.some((p) => p.parachuteRig!.deployState === 'stowed')) return 'Armed';
    if (chutes.every((p) => p.parachuteRig!.deployState === 'cut')) return 'Cut (Repack)';
    return 'Stowed';
  }

  toggleParachutes(): string {
    if (!this.vessel || !this.isInputAllowed()) return this.getParachuteStatusLabel();
    const chutes = this.vessel.flightParts.filter((p) => !p.detached && Boolean(p.parachuteRig));
    if (chutes.length === 0) return 'None';

    const anyOpen = chutes.some(
      (p) => p.parachuteRig!.deployState === 'semi' || p.parachuteRig!.deployState === 'full'
    );
    if (anyOpen) {
      // Cut open parachutes
      for (const p of chutes) {
        const rig = p.parachuteRig!;
        rig.deployState = 'cut';
        rig.deployFrac = 0;
        rig.canopyPivot.visible = false;
      }
      this.chutesArmed = false;
    } else if (chutes.every((p) => p.parachuteRig!.deployState === 'cut')) {
      // Repack & arm chutes for another pass!
      for (const p of chutes) {
        p.parachuteRig!.deployState = 'stowed';
        p.parachuteRig!.deployFrac = 0;
      }
      this.chutesArmed = true;
    } else {
      this.chutesArmed = !this.chutesArmed;
    }
    const lbl = this.getParachuteStatusLabel();
    this.onChutesChange?.(lbl);
    return lbl;
  }

  toggleEngineDef(defId: string): boolean {
    if (!this.isInputAllowed()) return this.enabledEngineDefs.has(defId);
    if (this.enabledEngineDefs.has(defId)) {
      this.enabledEngineDefs.delete(defId);
      return false;
    }
    this.enabledEngineDefs.add(defId);
    return true;
  }

  getEnabledEngineDefs(): Set<string> {
    return this.enabledEngineDefs;
  }

  toggleSpeStorm(): boolean {
    this.speActive = !this.speActive;
    return this.speActive;
  }

  toggleMapView(): boolean {
    // Save current manual camera offset before switching between Flight & Map views!
    if (this.mapView) {
      this.savedMapCamPosByBody[this.bodyId] = this.camLocalProxy.position.clone();
    } else {
      this.savedFlightCamPos = this.camLocalProxy.position.clone();
    }
    this.mapView = !this.mapView;
    this.resetCameraForMode(false);
    return this.mapView;
  }

  getCelestialLabels(): CelestialScreenLabel[] {
    return this.celestialLabels;
  }

  getNavballState(): NavballState | null {
    return this.lastNavballState;
  }

  revertToLastOrbit(): void {
    if (this.baseAnalysis) {
      this.propCurrent = { ...this.propMax };
      this.batteryKWh = this.batteryMaxKWh;
    }
    if (this.lastCustomDrop) {
      const d = this.lastCustomDrop;
      this.dropAtCoordinates(d.bodyId, d.latDeg, d.lonDeg, d.altitudeM, d.ensureDaylight);
      return;
    }
    this.insertOrbit(this.lastPreset);
  }

  insertOrbit(preset: OrbitPresetId): void {
    this.lastPreset = preset;
    this.lastCustomDrop = null;
    let state = makeOrbitPreset(preset, this.metSec);

    // For scenic planetary landing / canyon descent presets, ensure the landmark is in sunlit morning/daylight
    // even if the player previously time-warped many hours into the planet's nightside!
    if (preset === 'earth-descent' || preset === 'mars-descent' || preset === 'lunar-landing') {
      const b = CELESTIAL_BODIES[state.bodyId];
      if (Math.abs(b.rotationRadS) > 1e-9) {
        const bodyHelio = getBodyHeliocentricState(state.bodyId, this.metSec).pos;
        const sunDir = vNorm(vScale(bodyHelio, -1));
        const posDir = vNorm(state.pos);
        const sunDot = vDot(posDir, sunDir);
        if (sunDot < 0.34) {
          // Solve minimal forward rotation around +Y to place landmark ~30° sunlit morning side!
          const curAz = Math.atan2(posDir.z, posDir.x);
          const sunAz = Math.atan2(sunDir.z, sunDir.x);
          const desiredAz = sunAz + 0.58; // Crisp sunlit ~33° off sub-solar for dramatic canyon wall shadows!
          let dRot = curAz - desiredAz;
          while (dRot < 0) dRot += Math.PI * 2;
          dRot = dRot % (Math.PI * 2);
          this.metSec += dRot / b.rotationRadS;
          state = makeOrbitPreset(preset, this.metSec);
        }
      }
    }

    this.bodyId = state.bodyId;
    this.pos = state.pos;
    this.vel = state.vel;

    // Ensure low-altitude descent presets ALWAYS clear real NASA DEM mountain peaks safely!
    if (
      bodyHasSolidTerrain(this.bodyId) &&
      (preset === 'earth-descent' || preset === 'mars-descent' || preset === 'lunar-landing')
    ) {
      const b = CELESTIAL_BODIES[this.bodyId];
      const rotY = b.rotationRadS * this.metSec;
      const surf = sampleTerrainAtWorldPos(this.bodyId, this.pos, rotY);
      const minAgl = preset === 'lunar-landing' ? 1_800 : 2_800;
      const curR = vLen(this.pos);
      const minSafeR = b.radiusM + surf.elevationM + minAgl;
      if (curR < minSafeR) {
        this.pos = vScale(vNorm(this.pos), minSafeR);
      }
    }
    this.throttle = 0;
    this.timeWarp = 1;
    this.angularVel.set(0, 0, 0);

    this.destroyed = false;
    this.softLanded = false;
    this.landedBodyFixedPos = null;
    this.inGroundContact = false;
    this.chutesArmed = false;
    this.destructionReport = null;
    this.skinTempK = 285;
    this.peakHeatFluxKWm2 = 0;
    this.peakSkinTempK = 285;
    this.peakDragG = 0;
    this.recentPartLossMessages = [];
    this.clearDebris();

    // If any parts had detached/reparented during a previous pass, reconstruct the intact spacecraft!
    if (this.hadDetachedParts) {
      this.hadDetachedParts = false;
      this.rebuildVesselMesh();
    }

    // Restore full tank & battery capacities whenever inserting a fresh orbit/pass
    if (this.baseAnalysis) {
      this.propMax = { ...this.baseAnalysis.propellantMassKg };
      this.propCurrent = { ...this.propMax };
      this.batteryMaxKWh = Math.max(40, this.baseAnalysis.batteryKWh);
      this.batteryKWh = this.batteryMaxKWh;
    }

    const isDescentPreset =
      preset === 'lunar-landing' || preset === 'earth-descent' || preset === 'mars-descent';
    this.velocityMode = isDescentPreset ? 'surface' : 'orbital';

    // Auto-deploy landing gear & spawn at exact sunlit Radar AGL upright for Descent / Landing presets!
    if (isDescentPreset) {
      this.landingGearDeployed = true;
      this.gearDeployFrac = 1.0;
      const body = CELESTIAL_BODIES[this.bodyId];
      const rotY = this.bodyMeshes[this.bodyId].rotation.y;
      const tSample = sampleTerrainAtWorldPos(this.bodyId, this.pos, rotY);
      const targetAgl = preset === 'lunar-landing' ? 950 : preset === 'earth-descent' ? 3_200 : 2_800;
      const exactR = body.radiusM + tSample.elevationM + targetAgl;
      this.pos = vScale(vNorm(this.pos), exactR);
    } else {
      this.landingGearDeployed = false;
      this.gearDeployFrac = 0.0;
    }

    if (this.vessel) {
      for (const p of this.vessel.flightParts) {
        p.detached = false;
        p.tempK = 285;
        p.heatFluxKWm2 = 0;
        p.anchorGroup.visible = true;
        p.unitGroup.visible = true;
        this.setPartReentryVisible(p, false);
        if (p.solarRig) {
          applySolarPanelDeployPose(p.solarRig, this.solarDeployFrac);
        }
        if (p.radiatorRig) {
          applyRadiatorDeployPose(p.radiatorRig, this.radiatorDeployFrac);
        }
        if (p.landingLegRig) {
          p.landingLegRig.compressionM = 0;
          applyLandingLegPose(p.landingLegRig, this.gearDeployFrac);
        }
        if (p.parachuteRig) {
          p.parachuteRig.deployState = 'stowed';
          p.parachuteRig.deployFrac = 0;
          p.parachuteRig.canopyPivot.visible = false;
        }
      }
    }

    this.sasEnabled = this.hasIntactCrew();
    if (isDescentPreset) {
      this.sasMode = 'radialOut';
      const upDir = vec3DToThree(vNorm(this.pos));
      this.shipQuat.setFromUnitVectors(new THREE.Vector3(0, 1, 0), upDir);
    } else {
      this.sasMode =
        this.baseAnalysis?.hasAerobrakeShield && !this.baseAnalysis.aerobrakeShieldAtTop
          ? 'retrograde'
          : 'prograde';
      const targetDir =
        this.sasMode === 'retrograde'
          ? vec3DToThree(vScale(vNorm(this.vel), -1))
          : vec3DToThree(vNorm(this.vel));
      this.shipQuat.setFromUnitVectors(new THREE.Vector3(0, 1, 0), targetDir);
    }
    this.sasHoldQuat.copy(this.shipQuat);
    this.angularVel.set(0, 0, 0);
    if (this.vessel) {
      this.vessel.root.visible = !this.mapView;
      this.vessel.root.quaternion.copy(this.shipQuat);
    }
    this.rebuildMapReferenceOrbits();
    this.updateFreeFrameQuat(true);
    // Keep player's manual zoom distance — only update horizon frame / map SOI framing if needed!
    if (this.mapView) {
      this.resetCameraForMode(false);
    } else {
      const eff = this.computeEffectiveCameraMode();
      this.lastEffectiveCamMode = eff;
      this.camFrameQuat.copy(this.getFrameQuatFor(eff));
      this.camRollOffsetQuat.identity();
    }
  }

  /**
   * Drops the spacecraft directly over any planet at exact geographic (latDeg, lonDeg) and
   * target altitude above real DEM terrain (AGL) with matching surface co-rotation velocity!
   */
  dropAtCoordinates(
    bodyId: BodyId,
    latDeg: number,
    lonDeg: number,
    altitudeM: number,
    ensureDaylight = true
  ): { actualAltAglM: number; terrainElevM: number } {
    const safeBody: BodyId = CELESTIAL_BODIES[bodyId] && bodyId !== 'sun' ? bodyId : 'earth';
    const clampedLat = Math.max(-89.9, Math.min(89.9, latDeg));
    const clampedLon = Math.max(-180, Math.min(180, lonDeg));
    const targetAltM = Math.max(0, altitudeM);
    this.lastCustomDrop = {
      bodyId: safeBody,
      latDeg: clampedLat,
      lonDeg: clampedLon,
      altitudeM: targetAltM,
      ensureDaylight,
    };

    const b = CELESTIAL_BODIES[safeBody];
    if (ensureDaylight && Math.abs(b.rotationRadS) > 1e-9 && Math.abs(clampedLat) < 86) {
      const dir0 = latLonToWorldDir(clampedLat, clampedLon, b.rotationRadS * this.metSec);
      const bodyHelio = getBodyHeliocentricState(safeBody, this.metSec).pos;
      const sunDir = vNorm(vScale(bodyHelio, -1));
      if (vDot(dir0, sunDir) < 0.34) {
        const curAz = Math.atan2(dir0.z, dir0.x);
        const sunAz = Math.atan2(sunDir.z, sunDir.x);
        const desiredAz = sunAz + 0.56; // Sunlit ~32° morning angle for dramatic terrain shadows
        let dRot = curAz - desiredAz;
        while (dRot < 0) dRot += Math.PI * 2;
        dRot = dRot % (Math.PI * 2);
        this.metSec += dRot / b.rotationRadS;
      }
    }

    const rotY = b.rotationRadS * this.metSec;
    for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
      this.bodyMeshes[bid].rotation.y = CELESTIAL_BODIES[bid].rotationRadS * this.metSec;
    }

    this.bodyId = safeBody;
    this.throttle = 0;
    this.timeWarp = 1;
    this.angularVel.set(0, 0, 0);

    this.destroyed = false;
    this.softLanded = false;
    this.landedBodyFixedPos = null;
    this.inGroundContact = false;
    this.chutesArmed = false;
    this.destructionReport = null;
    this.skinTempK = 285;
    this.peakHeatFluxKWm2 = 0;
    this.peakSkinTempK = 285;
    this.peakDragG = 0;
    this.recentPartLossMessages = [];
    this.clearDebris();

    if (this.hadDetachedParts) {
      this.hadDetachedParts = false;
      this.rebuildVesselMesh();
    }

    if (this.baseAnalysis) {
      this.propMax = { ...this.baseAnalysis.propellantMassKg };
      this.propCurrent = { ...this.propMax };
      this.batteryMaxKWh = Math.max(40, this.baseAnalysis.batteryKWh);
      this.batteryKWh = this.batteryMaxKWh;
    }

    const lowDrop = targetAltM <= 15_000;
    this.velocityMode = 'surface';
    this.landingGearDeployed = lowDrop;
    this.gearDeployFrac = lowDrop ? 1.0 : 0.0;

    if (this.vessel) {
      for (const p of this.vessel.flightParts) {
        p.detached = false;
        p.tempK = 285;
        p.heatFluxKWm2 = 0;
        p.anchorGroup.visible = true;
        p.unitGroup.visible = true;
        this.setPartReentryVisible(p, false);
        if (p.solarRig) {
          applySolarPanelDeployPose(p.solarRig, this.solarDeployFrac);
        }
        if (p.radiatorRig) {
          applyRadiatorDeployPose(p.radiatorRig, this.radiatorDeployFrac);
        }
        if (p.landingLegRig) {
          p.landingLegRig.compressionM = 0;
          applyLandingLegPose(p.landingLegRig, this.gearDeployFrac);
        }
        if (p.parachuteRig) {
          p.parachuteRig.deployState = 'stowed';
          p.parachuteRig.deployFrac = 0;
          p.parachuteRig.canopyPivot.visible = false;
        }
      }
    }

    const dir = latLonToWorldDir(clampedLat, clampedLon, rotY);
    const hasTerrain = bodyHasSolidTerrain(safeBody);
    const terrainElevM = hasTerrain
      ? sampleTerrainAtWorldPos(safeBody, vScale(dir, b.radiusM), rotY).elevationM
      : 0;

    const shipHalfH = Math.max(4, (this.baseAnalysis?.totalHeightM ?? 16) * 0.48);
    const hasIntactLegs =
      this.vessel?.flightParts.some((p) => !p.detached && Boolean(p.landingLegRig)) ??
      this.baseAnalysis?.hasLandingLegs ??
      false;
    const legDrop = hasIntactLegs && this.gearDeployFrac > 0.4 ? 2.4 * this.gearDeployFrac : 0;

    // Place bottom of hull/landing pads cleanly at targetAltM above exact DEM surface
    const clearanceAboveGroundM = Math.max(1.5, targetAltM);
    const exactR = b.radiusM + terrainElevM + shipHalfH + legDrop + clearanceAboveGroundM;
    this.pos = vScale(dir, exactR);

    // Match planetary sidereal rotation so craft drops straight down over exact (lat, lon)
    const omega = b.rotationRadS;
    this.vel = { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x };
    this.lastRadarAltM = targetAltM;

    this.sasEnabled = this.hasIntactCrew();
    this.sasMode = 'radialOut';
    const upDir = vec3DToThree(dir).normalize();
    this.shipQuat.setFromUnitVectors(new THREE.Vector3(0, 1, 0), upDir);
    this.sasHoldQuat.copy(this.shipQuat);
    this.angularVel.set(0, 0, 0);

    if (this.vessel) {
      this.vessel.root.visible = !this.mapView;
      this.vessel.root.quaternion.copy(this.shipQuat);
    }
    this.rebuildMapReferenceOrbits();
    this.updateFreeFrameQuat(true);
    if (this.mapView) {
      this.resetCameraForMode(false);
    } else {
      const eff = this.computeEffectiveCameraMode();
      this.lastEffectiveCamMode = eff;
      this.camFrameQuat.copy(this.getFrameQuatFor(eff));
      this.camRollOffsetQuat.identity();
    }

    return { actualAltAglM: targetAltM, terrainElevM };
  }

  private getDefaultMapCamPos(bodyId: BodyId): THREE.Vector3 {
    const KM_PER_M = 0.001;
    const b = CELESTIAL_BODIES[bodyId];
    if (bodyId === 'sun') return new THREE.Vector3(0, 220_000_000, 260_000_000);
    if (bodyId === 'jupiter') return new THREE.Vector3(0, 720_000, 880_000);
    const rKm = b.radiusM * KM_PER_M;
    return new THREE.Vector3(0, rKm * 2.8, rKm * 3.4);
  }

  private resetCameraForMode(forceDefaultDistance = false): void {
    this.updateFreeFrameQuat(true);
    const eff = this.computeEffectiveCameraMode();
    this.lastEffectiveCamMode = eff;
    this.camFrameQuat.copy(this.getFrameQuatFor(eff));
    this.camRollOffsetQuat.identity();

    this.controls.target.set(0, 0, 0);
    if (this.mapView) {
      const rKm = CELESTIAL_BODIES[this.bodyId].radiusM * 0.001;
      this.controls.minDistance = Math.max(250, rKm * 1.18);
      this.controls.maxDistance = 3_000_000_000;
      this.controls.zoomSpeed = 1.65;
      const savedMap = !forceDefaultDistance ? this.savedMapCamPosByBody[this.bodyId] : undefined;
      if (savedMap) {
        this.camLocalProxy.position.copy(savedMap);
      } else {
        this.camLocalProxy.position.copy(this.getDefaultMapCamPos(this.bodyId));
      }
    } else {
      const h = this.vessel ? Math.max(20, this.vessel.totalHeightM) : 34;
      this.controls.minDistance = 8;
      this.controls.maxDistance = 600;
      this.controls.zoomSpeed = 1.0;
      if (!forceDefaultDistance && this.savedFlightCamPos) {
        this.camLocalProxy.position.copy(this.savedFlightCamPos);
      } else {
        this.camLocalProxy.position.set(h * 0.9, h * 0.45, h * 1.15);
      }
    }
    const prevDamp = this.controls.enableDamping;
    this.controls.enableDamping = false;
    this.controls.update();
    this.controls.enableDamping = prevDamp;

    this.shipCamera.position.copy(this.camLocalProxy.position).applyQuaternion(this.camFrameQuat);
    this.shipCamera.quaternion.copy(this.camFrameQuat).multiply(this.camLocalProxy.quaternion);
    this.shipCamera.up.set(0, 1, 0).applyQuaternion(this.shipCamera.quaternion);
    this.shipCamera.updateMatrixWorld(true);
  }

  resize(width: number, height: number): void {
    this.viewportW = width;
    this.viewportH = height;
    const aspect = width / Math.max(1, height);
    this.camLocalProxy.aspect = aspect;
    this.camLocalProxy.updateProjectionMatrix();
    this.shipCamera.aspect = aspect;
    this.shipCamera.updateProjectionMatrix();
    this.celestialCamera.aspect = aspect;
    this.celestialCamera.updateProjectionMatrix();
  }

  getTelemetry(): FlightTelemetry | null {
    return this.lastTelemetry;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (!this.active) return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const k = e.key.toLowerCase();
    this.keys.add(k);

    if (this.destroyed) return;
    if (this.isInputAllowed()) {
      if (k === 'z') this.throttle = 1;
      if (k === 'x') this.throttle = 0;
      if (k === 't') this.toggleSas();
      if (k === 'g') this.toggleLandingGear();
      if (k === 'p') this.toggleParachutes();
    }
    if (k === 'm') this.toggleMapView();
    if (k === 'v') this.cycleCameraMode();
    if (e.key === '/') {
      e.preventDefault();
      this.toggleAeroOverlay();
    }
    if (k === '.') {
      const steps = [1, 10, 100, 1000, 10000, 100000];
      const idx = steps.indexOf(this.timeWarp);
      if (idx >= 0 && idx < steps.length - 1) this.timeWarp = steps[idx + 1];
    }
    if (k === ',') {
      const steps = [1, 10, 100, 1000, 10000, 100000];
      const idx = steps.indexOf(this.timeWarp);
      if (idx > 0) this.timeWarp = steps[idx - 1];
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.key.toLowerCase());
  };

  private rebuildMapReferenceOrbits(): void {
    // Persistent planetary & lunar orbit rings are dynamically positioned around their parent bodies in updateVisuals()!
  }

  private checkSoiTransitions(): void {
    const curBody = CELESTIAL_BODIES[this.bodyId];
    const rMag = vLen(this.pos);

    if (curBody.parent && rMag > curBody.soiM) {
      const bState = getBodyStateRelativeParent(this.bodyId, this.metSec);
      this.pos = vAdd(this.pos, bState.pos);
      this.vel = vAdd(this.vel, bState.vel);
      this.bodyId = curBody.parent;
      this.rebuildMapReferenceOrbits();
      return;
    }

    if (this.bodyId === 'earth') {
      const moonState = getBodyStateRelativeParent('moon', this.metSec);
      const relPos = vSub(this.pos, moonState.pos);
      if (vLen(relPos) < CELESTIAL_BODIES.moon.soiM * 0.96) {
        this.pos = relPos;
        this.vel = vSub(this.vel, moonState.vel);
        this.bodyId = 'moon';
        this.rebuildMapReferenceOrbits();
        return;
      }
    } else if (this.bodyId === 'sun') {
      for (const bid of ['earth', 'mars', 'jupiter'] as BodyId[]) {
        const bState = getBodyStateRelativeParent(bid, this.metSec);
        const relPos = vSub(this.pos, bState.pos);
        if (vLen(relPos) < CELESTIAL_BODIES[bid].soiM * 0.95) {
          this.pos = relPos;
          this.vel = vSub(this.vel, bState.vel);
          this.bodyId = bid;
          this.rebuildMapReferenceOrbits();
          return;
        }
      }
    }
  }

  private buildAeroParams(wetMassKg: number): ShipAeroParams {
    const a = this.baseAnalysis!;
    const nose = new THREE.Vector3(0, 1, 0).applyQuaternion(this.shipQuat).normalize();
    return {
      massKg: wetMassKg,
      frontalAreaM2: a.frontalAreaM2,
      sideAreaM2: a.sideAreaM2,
      noseRadiusM: a.noseRadiusM,
      hasAerobrakeShield: a.hasAerobrakeShield,
      aerobrakeShieldAtTop: a.aerobrakeShieldAtTop,
      maxSkinTempK: a.maxSkinTempK,
      tpsInsulationFraction: a.tpsInsulationFraction,
      aeroDragCoeff: a.aeroDragCoeff,
      noseWorldDir: { x: nose.x, y: nose.y, z: nose.z },
    };
  }

  /**
   * Smoothly articulates solar panel pivots toward the Sun (Sun-Track mode) or edge-on
   * into the oncoming airstream (Edge-Feather aerobraking mode), updating world transforms
   * BEFORE aerodynamics and procedural reentry shaders read each panel's live angle!
   */
  private updateSolarPanelArticulation(
    sunDirWorld: THREE.Vector3,
    windDirWorld: THREE.Vector3,
    dtReal: number
  ): void {
    if (!this.vessel || this.destroyed) return;
    this.vessel.root.quaternion.copy(this.shipQuat);
    this.vessel.root.updateMatrixWorld(true);

    const parentWorldQ = new THREE.Quaternion();
    const invParentQ = new THREE.Quaternion();
    const targetDirLocal = new THREE.Vector3();

    for (const p of this.vessel.flightParts) {
      if (p.detached || !p.solarPivot || !p.solarPivot.parent) continue;

      p.solarPivot.parent.getWorldQuaternion(parentWorldQ);
      invParentQ.copy(parentWorldQ).invert();

      let desiredRx: number;
      if (!this.solarPanelsDeployed && this.solarDeployFrac < 0.85) {
        // Align wing flat with armored stowage canister while retracted/retracting
        desiredRx = 0;
      } else if (this.solarFeatherMode) {
        // Feather flat +Y panel face normal perpendicular to oncoming airstream (edge-on!)
        targetDirLocal.copy(windDirWorld).applyQuaternion(invParentQ);
        desiredRx = Math.atan2(-targetDirLocal.y, targetDirLocal.z);
      } else {
        // Sun-track: align flat +Y photovoltaic face normal directly at the Sun!
        targetDirLocal.copy(sunDirWorld).applyQuaternion(invParentQ);
        desiredRx = Math.atan2(targetDirLocal.z, targetDirLocal.y);
      }

      // Shortest angular interpolation so panels rotate smoothly like real gimbals
      let delta = desiredRx - p.solarPivot.rotation.x;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta < -Math.PI) delta += Math.PI * 2;
      p.solarPivot.rotation.x += delta * Math.min(1, dtReal * 5.0);
    }

    this.vessel.root.updateMatrixWorld(true);
  }

  /**
   * 5-ray solar disc occlusion check against all intact spacecraft meshes!
   * Smoothly hides the optical Sun lensflare whenever the Sun passes behind the ship.
   */
  private updateSunShipOcclusion(sunDirWorld: THREE.Vector3, dtReal: number): void {
    if (this.mapView || this.destroyed || !this.vessel) {
      this.sunShipVisibility = 1.0;
      return;
    }

    const activeOccluders: THREE.Object3D[] = [];
    for (const p of this.vessel.flightParts) {
      if (!p.detached && p.unitGroup.visible) {
        for (const m of p.occluderMeshes) activeOccluders.push(m);
      }
    }

    if (activeOccluders.length === 0) {
      this.sunShipVisibility = 1.0;
      return;
    }

    // Build small orthonormal solar-disc sampling offsets (±0.0075 rad ≈ solar angular radius)
    const refUp =
      Math.abs(sunDirWorld.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tangentU = new THREE.Vector3().crossVectors(sunDirWorld, refUp).normalize();
    const tangentV = new THREE.Vector3().crossVectors(sunDirWorld, tangentU).normalize();
    const discRad = 0.0075;

    const offsets: [number, number][] = [
      [0, 0],
      [discRad, 0],
      [-discRad, 0],
      [0, discRad],
      [0, -discRad],
    ];

    let clearRays = 0;
    const camOrigin = this.shipCamera.position;
    const sampleDir = new THREE.Vector3();

    this.shipRaycaster.near = 0.2;
    this.shipRaycaster.far = 2000;

    for (const [du, dv] of offsets) {
      sampleDir
        .copy(sunDirWorld)
        .addScaledVector(tangentU, du)
        .addScaledVector(tangentV, dv)
        .normalize();
      this.shipRaycaster.set(camOrigin, sampleDir);
      const hits = this.shipRaycaster.intersectObjects(activeOccluders, false);
      if (hits.length === 0) clearRays++;
    }

    const targetVis = clearRays / offsets.length;
    const alpha = 1 - Math.exp(-dtReal * 22);
    this.sunShipVisibility += (targetVis - this.sunShipVisibility) * alpha;
    if (Math.abs(this.sunShipVisibility - targetVis) < 0.005) {
      this.sunShipVisibility = targetVis;
    }
  }

  /**
   * Computes authentic per-part aerodynamic drag, lifting-body & fin/solar-panel lift,
   * aerodynamic torque around Center of Mass, wake shielding behind heat shields,
   * individual part heating (explicitly sensitive to live articulated solar panel angle!),
   * and drives every part's procedural KSP-style GLSL reentry plasma shader!
   */
  private evaluatePerPartAerodynamics(
    wetMassKg: number,
    dtSim: number,
    timeSec: number
  ): PerPartAeroSummary {
    const body = CELESTIAL_BODIES[this.bodyId];
    const altM = vLen(this.pos) - body.radiusM;
    const atmo = sampleAtmosphere(this.bodyId, altM);

    const omega = body.atmosphere?.rotationRadS ?? 0;
    const vAtmo: Vec3D = { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x };
    const vAir = vSub(this.vel, vAtmo);
    const vAirMag = vLen(vAir);
    const airVelDirWorld = vNorm(vAir);
    const windWorldVec = vec3DToThree(airVelDirWorld).normalize();

    // Always track live angle of solar panels relative to velocity (even in vacuum for HUD!)
    let avgSolarWindAngleDeg = 0;
    let solarCount = 0;
    const tmpWorldQ = new THREE.Quaternion();
    if (this.vessel) {
      for (const p of this.vessel.flightParts) {
        if (!p.detached && p.solarPivot) {
          p.solarPivot.getWorldQuaternion(tmpWorldQ);
          const nWorld = p.panelFaceNormalLocal.clone().applyQuaternion(tmpWorldQ).normalize();
          const sinA = Math.min(1, Math.abs(nWorld.dot(windWorldVec)));
          avgSolarWindAngleDeg += (Math.asin(sinA) * 180) / Math.PI;
          solarCount++;
        }
      }
      if (solarCount > 0) avgSolarWindAngleDeg /= solarCount;
    }

    if (!atmo.inAtmosphere || atmo.densityKgM3 <= 1e-12 || !this.vessel || !this.baseAnalysis) {
      this.aeroOverlayGroup.visible = false;
      if (this.vessel) {
        const coolAlpha = 1 - Math.exp(-dtSim / 14.0);
        for (const p of this.vessel.flightParts) {
          p.tempK += (275 - p.tempK) * coolAlpha;
          p.heatFluxKWm2 = 0;
          p.lastDragN = 0;
          this.setPartReentryVisible(p, false);
        }
      }
      return {
        inAtmosphere: false,
        densityKgM3: 0,
        mach: 0,
        dynamicPressurePa: 0,
        totalAeroAccelWorld: { x: 0, y: 0, z: 0 },
        dragG: 0,
        peakHeatFluxKWm2: 0,
        aeroHeatSoakKW: 0,
        maxSkinTempK: this.baseAnalysis?.hasAerobrakeShield
          ? this.baseAnalysis.maxSkinTempK
          : 1750,
        hottestSkinTempK: this.skinTempK,
        hottestPartName: 'Hull',
        aeroTorqueLocalNm: new THREE.Vector3(),
        aeroTorqueMagKNm: 0,
        shieldProtected: false,
        solarWindAngleDeg: avgSolarWindAngleDeg,
        airVelDirWorld,
        airSpeedMS: vAirMag,
        plasmaColorHex: atmo.plasmaColorHex,
        plasmaCoreColorHex: atmo.plasmaCoreColorHex,
        failedParts: [],
      };
    }

    const qPa = 0.5 * atmo.densityKgM3 * vAirMag * vAirMag;
    const mach = vAirMag / Math.max(50, atmo.speedOfSoundMS);
    const speedNorm = Math.max(0, Math.min(1, (vAirMag - 1200) / 8500));

    const invShipQuat = this.shipQuat.clone().invert();
    const windLocal = windWorldVec.clone().applyQuaternion(invShipQuat).normalize();
    const comLocal = new THREE.Vector3(
      this.baseAnalysis.centerOfMass[0],
      this.baseAnalysis.centerOfMass[1],
      this.baseAnalysis.centerOfMass[2]
    );

    let activeShield: FlightPartHandle | null = null;
    for (const p of this.vessel.flightParts) {
      if (!p.detached && p.isAerobrakeShield) {
        const shieldFacingDot =
          p.localCenter.y >= this.baseAnalysis.centerOfMassY ? windLocal.y : -windLocal.y;
        if (shieldFacingDot > 0.78) {
          activeShield = p;
          break;
        }
      }
    }

    const radThresh = this.bodyId === 'mars' ? 4200 : 7200;
    const qRadWm2 =
      vAirMag > radThresh
        ? 3.2e-4 * Math.pow(atmo.densityKgM3, 1.15) * Math.pow(vAirMag - radThresh + 1500, 3.2)
        : 0;

    const totalForceLocal = new THREE.Vector3();
    const totalTorqueLocal = new THREE.Vector3();
    const aeroOverlayEntries: {
      originWorld: THREE.Vector3;
      dragWorld: THREE.Vector3;
      liftWorld: THREE.Vector3;
    }[] = [];
    let peakHeatFluxKWm2 = 0;
    let totalHeatSoakKW = 0;
    let hottestTempK = 275;
    let hottestPartName = 'Hull';
    let hottestPartLimitK = activeShield ? activeShield.maxTempK : 1750;
    const failedParts: { part: FlightPartHandle; cause: DestructionReport['cause']; reason: string }[] = [];

    const upAxis = new THREE.Vector3(0, 1, 0);

    for (const p of this.vessel.flightParts) {
      if (p.detached) {
        this.setPartReentryVisible(p, false);
        continue;
      }

      // Live deploy state for retractable solar wings, thermal radiators & articulated landing legs!
      const isRetractableSolar = Boolean(p.solarRig);
      const isRetractableRad = Boolean(p.radiatorRig);
      const isLandingLeg = Boolean(p.landingLegRig);
      const panelDeployFrac = isRetractableSolar
        ? this.solarDeployFrac
        : isRetractableRad
        ? this.radiatorDeployFrac
        : 1.0;
      const legOpenFrac = isLandingLeg ? this.gearDeployFrac : 0;

      // 1. Wake occlusion behind active Aerobrake Heat Shield
      //    - Open landing legs splay far outside the heat shield wake into the hypersonic shock layer!
      //    - Closed landing legs and retracted solar/radiator canisters tuck tightly inside the fuselage wake!
      let exposure = 1.0;
      const effRadialSpan = isLandingLeg
        ? p.radiusM * (0.28 + 0.95 * legOpenFrac) + 3.1 * legOpenFrac
        : isRetractableSolar || isRetractableRad
        ? 0.45 + (p.radiusM * 0.35) * panelDeployFrac
        : p.radiusM * 0.35;

      if (activeShield && p !== activeShield) {
        const rel = p.localCenter.clone().sub(activeShield.localCenter);
        const alongWind = rel.dot(windLocal);
        if (alongWind < -0.4) {
          const perp = rel.clone().addScaledVector(windLocal, -alongWind).length();
          const wakeR = activeShield.radiusM * (1.0 + Math.min(0.28, -alongWind * 0.01));
          if (perp + effRadialSpan <= wakeR) {
            exposure = isLandingLeg ? 0.05 + 0.08 * legOpenFrac : 0.08;
          } else {
            const overshoot = (perp + effRadialSpan - wakeR) / Math.max(1.0, p.radiusM);
            exposure = Math.min(1.0, (isLandingLeg ? 0.1 + 0.25 * legOpenFrac : 0.14) + overshoot * 0.86);
          }
        }
      } else if (!activeShield && p.placement === 'stack') {
        const alongShip = p.localCenter.clone().sub(comLocal).dot(windLocal);
        if (alongShip < -2.0 && Math.abs(windLocal.y) > 0.85) {
          exposure = 0.62;
        }
      } else if (!activeShield && isLandingLeg) {
        // Closed landing legs sit tucked flush in sleek fuselage fairing; open legs stick out into full flow!
        exposure = 0.32 + 0.88 * legOpenFrac;
      }

      // 2. Part-specific orientation relative to airstream (using live world rotation!)
      p.unitGroup.getWorldQuaternion(tmpWorldQ);
      const partAxisLocal = upAxis
        .clone()
        .applyQuaternion(tmpWorldQ)
        .applyQuaternion(invShipQuat)
        .normalize();
      const cosA = Math.min(1, Math.abs(partAxisLocal.dot(windLocal)));
      const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

      let areaEff: number;
      let cdEff: number;
      const liftDir = new THREE.Vector3();
      let liftForceN = 0;
      let panelSinAlpha = sinA;

      if (p.isWingPanel) {
        // Compute exact panel face normal from articulated solarPivot (or radiator unitGroup) in ship-local frame!
        const orientObj = p.solarPivot ?? p.unitGroup;
        orientObj.getWorldQuaternion(tmpWorldQ);
        const panelNormalLocal = p.panelFaceNormalLocal
          .clone()
          .applyQuaternion(tmpWorldQ)
          .applyQuaternion(invShipQuat)
          .normalize();

        const dotN = panelNormalLocal.dot(windLocal);
        const sinAlpha = Math.min(1, Math.abs(dotN));
        const cosAlpha = Math.sqrt(Math.max(0, 1 - sinAlpha * sinAlpha));
        panelSinAlpha = sinAlpha;

        const livePlanform = p.wingPlanformM2 * panelDeployFrac;
        const liveFrontal =
          isRetractableSolar || isRetractableRad
            ? 0.95 + (p.frontalAreaM2 - 0.95) * panelDeployFrac
            : p.frontalAreaM2;

        areaEff = liveFrontal * cosAlpha + livePlanform * sinAlpha;
        cdEff = (0.28 + 0.48 * (1 - panelDeployFrac)) * cosAlpha + (1.52 * panelDeployFrac + 0.72 * (1 - panelDeployFrac)) * sinAlpha;

        // Aerodynamic lift perpendicular to wind proportional to sin(2*alpha) * live deployed planform!
        const liftCoeff = p.aeroLiftCoeff * sinAlpha * cosAlpha * (dotN >= 0 ? -1 : 1);
        liftDir.copy(panelNormalLocal).addScaledVector(windLocal, -dotN);
        if (liftDir.lengthSq() > 1e-6 && livePlanform > 0.2) {
          liftDir.normalize();
          liftForceN = qPa * livePlanform * liftCoeff * exposure;
        }
      } else if (isLandingLeg) {
        // Closed landing legs form a streamlined fairing; open legs present splayed struts & broad footpads!
        const legAreaMult = 0.26 + 1.48 * legOpenFrac;
        areaEff = (p.frontalAreaM2 * cosA + p.sideAreaM2 * sinA) * legAreaMult;
        cdEff = (0.62 + 0.68 * legOpenFrac) * cosA + (0.85 + 0.55 * legOpenFrac) * sinA;

        const dotAxis = partAxisLocal.dot(windLocal);
        liftDir.copy(partAxisLocal).addScaledVector(windLocal, -dotAxis);
        if (liftDir.lengthSq() > 1e-6) {
          liftDir.normalize();
          const liftSign = dotAxis >= 0 ? -1 : 1;
          liftForceN = qPa * p.sideAreaM2 * (0.1 + 0.34 * legOpenFrac) * sinA * cosA * liftSign * exposure;
        }
      } else {
        areaEff = p.frontalAreaM2 * cosA + p.sideAreaM2 * sinA;
        cdEff = (p.isAerobrakeShield ? 1.48 : 0.88) * cosA + 1.22 * sinA;

        const dotAxis = partAxisLocal.dot(windLocal);
        liftDir.copy(partAxisLocal).addScaledVector(windLocal, -dotAxis);
        if (liftDir.lengthSq() > 1e-6) {
          liftDir.normalize();
          const liftSign = dotAxis >= 0 ? -1 : 1;
          liftForceN = qPa * p.sideAreaM2 * 0.32 * sinA * cosA * liftSign * exposure;
        }
      }

      let dragForceN = qPa * cdEff * areaEff * exposure;
      // Add live deployed parachute canopy drag (always streams out cleanly behind the ship in full airflow!)
      if (
        p.parachuteRig &&
        (p.parachuteRig.deployState === 'semi' || p.parachuteRig.deployState === 'full') &&
        p.parachuteRig.deployFrac > 0.02
      ) {
        const pSpec = PART_MAP[p.defId]?.parachute;
        if (pSpec) {
          const f = p.parachuteRig.deployFrac;
          const chuteArea =
            f <= 0.4
              ? pSpec.semiDeployAreaM2 * (f / 0.4)
              : pSpec.semiDeployAreaM2 +
                (pSpec.fullDeployAreaM2 - pSpec.semiDeployAreaM2) * ((f - 0.4) / 0.6);
          dragForceN += qPa * pSpec.dragCoeff * chuteArea;
        }
      }
      p.lastDragN = dragForceN;

      const dragVecLocal = windLocal.clone().multiplyScalar(-dragForceN);
      const liftVecLocal = liftDir.clone().multiplyScalar(liftForceN);
      const partForceLocal = dragVecLocal.clone().add(liftVecLocal);
      totalForceLocal.add(partForceLocal);

      if (this.aeroOverlayEnabled) {
        const originWorld = p.localCenter.clone().applyQuaternion(this.shipQuat);
        const dragWorld = dragVecLocal.clone().applyQuaternion(this.shipQuat);
        const liftWorld = liftVecLocal.clone().applyQuaternion(this.shipQuat);
        aeroOverlayEntries.push({ originWorld, dragWorld, liftWorld });
      }

      // 3. Per-Part Aerodynamic Torque: tau_i = (r_i - r_CoM) x F_i
      const arm = p.localCenter.clone().sub(comLocal);
      const partTorque = new THREE.Vector3().crossVectors(arm, partForceLocal);
      totalTorqueLocal.add(partTorque);

      // 4. Per-Part Sutton-Graves Heating (depends on solar/radiator deploy state & open/closed landing legs!)
      const partRn = p.isAerobrakeShield
        ? Math.max(4.5, p.radiusM * 1.15)
        : isLandingLeg
        ? Math.max(0.32, p.radiusM * (1.28 - 0.88 * legOpenFrac))
        : isRetractableSolar || isRetractableRad
        ? Math.max(0.55, p.radiusM * (0.38 * panelDeployFrac + 0.95 * (1 - panelDeployFrac)))
        : Math.max(0.55, p.radiusM * (p.isWingPanel ? 0.38 : 0.72));
      const qConvPartWm2 =
        atmo.suttonGravesK *
        Math.sqrt(atmo.densityKgM3 / partRn) *
        Math.pow(vAirMag, 3);

      const wingOpenFactor = 0.22 + 1.55 * Math.pow(panelSinAlpha, 0.75);
      const angleHeatFactor = p.isWingPanel
        ? isRetractableSolar || isRetractableRad
          ? 0.48 * (1 - panelDeployFrac) + wingOpenFactor * panelDeployFrac
          : wingOpenFactor
        : isLandingLeg
        ? 0.28 + 1.24 * legOpenFrac + (0.14 + 0.36 * legOpenFrac) * sinA
        : 0.85 + 0.3 * sinA;

      const partHeatFluxWm2 = (qConvPartWm2 + qRadWm2) * exposure * angleHeatFactor;
      const partHeatFluxKWm2 = partHeatFluxWm2 / 1000;
      p.heatFluxKWm2 = partHeatFluxKWm2;

      const eqPartTempK =
        partHeatFluxKWm2 > 0.02
          ? Math.pow(
              (partHeatFluxKWm2 * 1000) / (0.85 * STEFAN_BOLTZMANN) + Math.pow(275, 4),
              0.25
            )
          : 275;
      const tau = p.isWingPanel && panelDeployFrac > 0.2 ? 4.8 : isLandingLeg ? 5.2 + 3.2 * (1 - legOpenFrac) : 7.5;
      p.tempK += (eqPartTempK - p.tempK) * (1 - Math.exp(-dtSim / tau));

      // Armored stowage canisters raise thermal & structural limits when solar panels/radiators are retracted,
      // while closed landing legs resist reentry far better than exposed splayed struts!
      const effMaxTempK = isRetractableSolar
        ? p.maxTempK + (1780 - p.maxTempK) * Math.pow(1 - panelDeployFrac, 1.5)
        : isRetractableRad
        ? p.maxTempK + (1950 - p.maxTempK) * Math.pow(1 - panelDeployFrac, 1.5)
        : isLandingLeg
        ? p.maxTempK + 360 * (1 - legOpenFrac)
        : p.maxTempK;

      if (partHeatFluxKWm2 > peakHeatFluxKWm2) peakHeatFluxKWm2 = partHeatFluxKWm2;
      if (p.tempK > hottestTempK) {
        hottestTempK = p.tempK;
        hottestPartName = p.name;
        hottestPartLimitK = effMaxTempK;
      }

      const blockFrac = p.isAerobrakeShield ? 0.88 : 0.32;
      totalHeatSoakKW += partHeatFluxKWm2 * Math.max(2, areaEff * 0.35) * (1 - blockFrac) * 0.1;

      // 5. Drive Hierarchy-Attached Procedural KSP-Style Per-Part GLSL Reentry Plasma Shader!
      //    On landing legs, plasma meshes track the live open/closed strut & footpad geometry AND scale
      //    dramatically between tucked closed fairing and splayed open hypersonic shock exposure!
      if (p.reentryMeshes.length > 0 && p.reentryUniforms) {
        const panelVisualScale = p.isWingPanel
          ? isRetractableSolar || isRetractableRad
            ? 0.32 * (1 - panelDeployFrac) + (0.25 + 0.95 * panelSinAlpha) * panelDeployFrac
            : 0.25 + 0.95 * panelSinAlpha
          : isLandingLeg
          ? 0.2 + 1.15 * legOpenFrac
          : 1.0;
        const partIntensity = Math.min(
          1.0,
          Math.pow(Math.max(0, (partHeatFluxKWm2 - 2.0) / 210), 0.56) * panelVisualScale
        );
        const visible = !this.mapView && !this.destroyed && partIntensity > 0.015;
        this.setPartReentryVisible(p, visible);
        if (visible) {
          p.reentryUniforms.uWindDirWorld.value.copy(windWorldVec);
          p.reentryUniforms.uIntensity.value = partIntensity;
          p.reentryUniforms.uSpeedNorm.value = speedNorm;
          const baseTrail = Math.min(
            20,
            Math.max(2.4, (p.radiusM * 1.4 + p.heightM * 0.35) * (0.75 + 1.4 * speedNorm))
          );
          p.reentryUniforms.uTrailLength.value = p.isWingPanel
            ? isRetractableSolar || isRetractableRad
              ? baseTrail * (0.24 * (1 - panelDeployFrac) + (0.3 + 1.05 * panelSinAlpha) * panelDeployFrac)
              : baseTrail * (0.3 + 1.05 * panelSinAlpha)
            : isLandingLeg
            ? baseTrail * (0.32 + 1.2 * legOpenFrac)
            : baseTrail;
          p.reentryUniforms.uTime.value = timeSec;
          p.reentryUniforms.uShockColor.value.setHex(atmo.plasmaColorHex);
          p.reentryUniforms.uCoreColor.value.setHex(atmo.plasmaCoreColorHex);
        }
      }

      // 6. Individual Part Failure Check (Every part fails individually; ship survives until last crew module!)
      const overTemp = p.tempK >= effMaxTempK;
      const effectiveQ =
        qPa *
        exposure *
        (p.isWingPanel
          ? isRetractableSolar || isRetractableRad
            ? 0.28 * (1 - panelDeployFrac) + (0.2 + 0.95 * panelSinAlpha) * panelDeployFrac
            : 0.2 + 0.95 * panelSinAlpha
          : isLandingLeg
          ? 0.32 + 1.05 * legOpenFrac
          : 1.0);
      const isTpsWing = Boolean(PART_MAP[p.defId]?.aeroWing);
      const qLimit = isRetractableSolar
        ? p.maxQPa + (145_000 - p.maxQPa) * Math.pow(1 - panelDeployFrac, 1.5)
        : isRetractableRad
        ? p.maxQPa + (155_000 - p.maxQPa) * Math.pow(1 - panelDeployFrac, 1.5)
        : p.isFragileRadial
        ? p.maxQPa
        : isTpsWing
        ? p.maxQPa
        : p.isCrewPart
        ? 195_000
        : 145_000;
      const overQ = effectiveQ >= qLimit;
      if (overTemp || overQ) {
        failedParts.push({
          part: p,
          cause: overTemp ? 'thermal' : 'structural',
          reason: overTemp
            ? `exceeded ${Math.round(effMaxTempK)} K thermal limit`
            : `sheared under ${(effectiveQ / 1000).toFixed(1)} kPa dynamic pressure`,
        });
      }
    }

    const totalForceWorld = totalForceLocal.clone().applyQuaternion(this.shipQuat);
    const comWorld = comLocal.clone().applyQuaternion(this.shipQuat);
    this.updateAeroForcesOverlay(aeroOverlayEntries, comWorld, totalForceWorld);

    const invM = wetMassKg > 1 ? 1 / wetMassKg : 0;
    const totalAeroAccelWorld: Vec3D = {
      x: totalForceWorld.x * invM,
      y: totalForceWorld.y * invM,
      z: totalForceWorld.z * invM,
    };
    const dragG = vLen(totalAeroAccelWorld) / G0;

    return {
      inAtmosphere: true,
      densityKgM3: atmo.densityKgM3,
      mach,
      dynamicPressurePa: qPa,
      totalAeroAccelWorld,
      dragG,
      peakHeatFluxKWm2,
      aeroHeatSoakKW: totalHeatSoakKW,
      maxSkinTempK: hottestPartLimitK,
      hottestSkinTempK: hottestTempK,
      hottestPartName,
      aeroTorqueLocalNm: totalTorqueLocal,
      aeroTorqueMagKNm: totalTorqueLocal.length() / 1000,
      shieldProtected: activeShield !== null,
      solarWindAngleDeg: avgSolarWindAngleDeg,
      airVelDirWorld,
      airSpeedMS: vAirMag,
      plasmaColorHex: atmo.plasmaColorHex,
      plasmaCoreColorHex: atmo.plasmaCoreColorHex,
      failedParts,
    };
  }

  /**
   * Animates and evaluates radial parachute deployment (Stowed -> Drogue Reefed -> Full Canopy -> Cut),
   * orienting every deployed canopy directly aft along -windDirWorld with organic aerodynamic billowing!
   */
  private updateParachutes(
    windDirWorld: THREE.Vector3,
    dtReal: number,
    timeSec: number
  ): void {
    if (!this.vessel) return;
    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const altM = Math.max(0, vLen(this.pos) - activeBody.radiusM);
    const atmo = sampleAtmosphere(this.bodyId, altM);
    const omega = activeBody.atmosphere?.rotationRadS ?? 0;
    const vAir = vSub(this.vel, { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x });
    const vAirMag = vLen(vAir);
    const mach = atmo.inAtmosphere ? vAirMag / Math.max(50, atmo.speedOfSoundMS) : 0;

    const aftDirWorld = windDirWorld.clone().negate();
    if (aftDirWorld.lengthSq() < 1e-4) aftDirWorld.set(0, 1, 0);
    else aftDirWorld.normalize();

    const parentWorldQ = new THREE.Quaternion();
    const invParentQ = new THREE.Quaternion();
    const localUp = new THREE.Vector3(0, 1, 0);
    const aftLocal = new THREE.Vector3();
    let idx = 0;

    for (const p of this.vessel.flightParts) {
      if (p.detached || !p.parachuteRig) continue;
      const rig = p.parachuteRig;
      const spec = PART_MAP[p.defId]?.parachute;
      if (!spec) continue;
      idx++;

      // Auto-cut deployed chutes cleanly once safely settled on planetary ground!
      if (this.softLanded && (rig.deployState === 'semi' || rig.deployState === 'full')) {
        rig.deployState = 'cut';
        rig.deployFrac = 0;
        rig.canopyPivot.visible = false;
        this.chutesArmed = false;
        continue;
      }

      if (this.chutesArmed && rig.deployState === 'stowed') {
        if (atmo.inAtmosphere && atmo.pressurePa >= 180) {
          rig.deployState = 'semi';
        }
      }

      if (rig.deployState === 'semi') {
        rig.deployFrac = Math.min(0.4, rig.deployFrac + dtReal * 1.45);
        if (this.lastRadarAltM <= spec.fullDeployAltM && vAirMag < 420) {
          rig.deployState = 'full';
        }
      } else if (rig.deployState === 'full') {
        rig.deployFrac = Math.min(1.0, rig.deployFrac + dtReal * 1.15);
      }

      // Shred canopy if deployed into hypersonic/burning shockwave!
      if (
        (rig.deployState === 'semi' || rig.deployState === 'full') &&
        (mach > spec.maxDeployMach || p.tempK > 950)
      ) {
        rig.deployState = 'cut';
        rig.deployFrac = 0;
        rig.canopyPivot.visible = false;
        this.recentPartLossMessages.push({
          msg: `${p.name} canopy shredded at Mach ${mach.toFixed(1)}!`,
          expireAt: timeSec + 7.5,
        });
        continue;
      }

      const open = (rig.deployState === 'semi' || rig.deployState === 'full') && rig.deployFrac > 0.01;
      rig.canopyPivot.visible = open && !this.mapView && !this.destroyed;
      if (open && rig.canopyPivot.parent) {
        rig.canopyPivot.parent.getWorldQuaternion(parentWorldQ);
        invParentQ.copy(parentWorldQ).invert();
        aftLocal.copy(aftDirWorld).applyQuaternion(invParentQ).normalize();
        // Apollo-style multi-chute radial cluster splay (+X is outward radial mount axis!) + gentle sway
        aftLocal.x += 0.28 + Math.sin(timeSec * 2.9 + idx * 1.7) * 0.045;
        aftLocal.z += Math.cos(timeSec * 2.3 + idx * 2.1) * 0.045;
        aftLocal.normalize();
        rig.canopyPivot.quaternion.setFromUnitVectors(localUp, aftLocal);

        const f = rig.deployFrac;
        const flutter = 1.0 + 0.028 * Math.sin(timeSec * 8.5 + idx);
        rig.riserGroup.scale.set(0.32 + 0.68 * f, 0.25 + 0.75 * f, 0.32 + 0.68 * f);
        rig.canopyGroup.scale.set(
          (0.24 + 0.76 * f) * flutter,
          0.32 + 0.68 * f,
          (0.24 + 0.76 * f) * flutter
        );
      }
    }
  }

  private ensureAeroArrowPool(count: number): void {
    while (this.aeroDragArrows.length < count) {
      const dragA = new THREE.ArrowHelper(
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(),
        5,
        0xff3b52,
        1.15,
        0.65
      );
      dragA.visible = false;
      this.aeroOverlayGroup.add(dragA);
      this.aeroDragArrows.push(dragA);

      const liftA = new THREE.ArrowHelper(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(),
        5,
        0x28e4ff,
        1.15,
        0.65
      );
      liftA.visible = false;
      this.aeroOverlayGroup.add(liftA);
      this.aeroLiftArrows.push(liftA);
    }
  }

  private updateAeroForcesOverlay(
    perPartVectors: { originWorld: THREE.Vector3; dragWorld: THREE.Vector3; liftWorld: THREE.Vector3 }[],
    comWorld: THREE.Vector3,
    netForceWorld: THREE.Vector3
  ): void {
    const show = this.aeroOverlayEnabled && !this.mapView && !this.destroyed && perPartVectors.length > 0;
    this.aeroOverlayGroup.visible = show;
    if (!show) return;

    this.ensureAeroArrowPool(perPartVectors.length);
    const scaleArrowLen = (forceN: number) => Math.min(24, Math.max(1.2, Math.log10(1 + forceN / 18) * 5.2));

    for (let i = 0; i < this.aeroDragArrows.length; i++) {
      const dArrow = this.aeroDragArrows[i];
      const lArrow = this.aeroLiftArrows[i];
      if (i >= perPartVectors.length) {
        dArrow.visible = false;
        lArrow.visible = false;
        continue;
      }
      const item = perPartVectors[i];
      const dMag = item.dragWorld.length();
      if (dMag > 5) {
        const len = scaleArrowLen(dMag);
        dArrow.visible = true;
        dArrow.position.copy(item.originWorld);
        dArrow.setDirection(item.dragWorld.clone().divideScalar(dMag));
        dArrow.setLength(len, Math.min(1.8, len * 0.28), Math.min(0.95, len * 0.16));
      } else {
        dArrow.visible = false;
      }

      const lMag = item.liftWorld.length();
      if (lMag > 8) {
        const len = scaleArrowLen(lMag);
        lArrow.visible = true;
        lArrow.position.copy(item.originWorld);
        lArrow.setDirection(item.liftWorld.clone().divideScalar(lMag));
        lArrow.setLength(len, Math.min(1.8, len * 0.28), Math.min(0.95, len * 0.16));
      } else {
        lArrow.visible = false;
      }
    }

    const netMag = netForceWorld.length();
    if (netMag > 10) {
      const nLen = Math.min(28, scaleArrowLen(netMag) * 1.15);
      this.aeroNetArrow.visible = true;
      this.aeroNetArrow.position.copy(comWorld);
      this.aeroNetArrow.setDirection(netForceWorld.clone().divideScalar(netMag));
      this.aeroNetArrow.setLength(nLen, Math.min(2.4, nLen * 0.26), Math.min(1.25, nLen * 0.16));
    } else {
      this.aeroNetArrow.visible = false;
    }
  }

  private updateLandingGearPose(dtReal: number): void {
    if (!this.vessel || this.destroyed) return;
    const hasIntactLegs = this.vessel.flightParts.some(
      (p) => !p.detached && Boolean(p.landingLegRig)
    );
    if (!hasIntactLegs) return;

    const target = this.landingGearDeployed ? 1 : 0;
    const rate = 0.85;
    if (this.gearDeployFrac < target) {
      this.gearDeployFrac = Math.min(target, this.gearDeployFrac + dtReal * rate);
    } else if (this.gearDeployFrac > target) {
      this.gearDeployFrac = Math.max(target, this.gearDeployFrac - dtReal * rate);
    }
    for (const p of this.vessel.flightParts) {
      // Strictly skip detached landing gear so severed parts stay frozen at detachment state!
      if (p.detached || !p.landingLegRig) continue;
      p.landingLegRig.compressionM *= Math.exp(-10 * dtReal);
      applyLandingLegPose(p.landingLegRig, this.gearDeployFrac);
    }
  }

  private updateDeployablePanelsPose(dtReal: number): void {
    if (!this.vessel || this.destroyed) return;
    const rate = 0.62; // ~1.6s smooth motorized retraction/deployment

    const solarTarget = this.solarPanelsDeployed ? 1 : 0;
    if (this.solarDeployFrac < solarTarget) {
      this.solarDeployFrac = Math.min(solarTarget, this.solarDeployFrac + dtReal * rate);
    } else if (this.solarDeployFrac > solarTarget) {
      this.solarDeployFrac = Math.max(solarTarget, this.solarDeployFrac - dtReal * rate);
    }

    const radTarget = this.radiatorsDeployed ? 1 : 0;
    if (this.radiatorDeployFrac < radTarget) {
      this.radiatorDeployFrac = Math.min(radTarget, this.radiatorDeployFrac + dtReal * rate);
    } else if (this.radiatorDeployFrac > radTarget) {
      this.radiatorDeployFrac = Math.max(radTarget, this.radiatorDeployFrac - dtReal * rate);
    }

    for (const p of this.vessel.flightParts) {
      // Detached panels stay strictly frozen at their detachment state!
      if (p.detached) continue;
      if (p.solarRig) {
        applySolarPanelDeployPose(p.solarRig, this.solarDeployFrac);
      }
      if (p.radiatorRig) {
        applyRadiatorDeployPose(p.radiatorRig, this.radiatorDeployFrac);
      }
    }
  }

  /**
   * Multi-point rigid-body terrain collision, hydraulic landing leg suspension,
   * Coulomb surface friction, and slope tipping/righting torque solver!
   */
  private resolveTerrainCollisions(
    wetMassKg: number,
    dtSim: number,
    dtReal: number,
    totalTimeSec: number,
    thrustAccel: Vec3D,
    actualThrustKN: number
  ): void {
    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const planetRotY = this.bodyMeshes[this.bodyId].rotation.y;
    const rMagCenter = vLen(this.pos);
    const sphereAltM = rMagCenter - activeBody.radiusM;
    const shipHalfH = Math.max(4, (this.baseAnalysis?.totalHeightM ?? 16) * 0.48);

    // Sample procedural terrain directly under spacecraft center for Radar Altitude (AGL)
    const centerTerrain = sampleTerrainAtWorldPos(this.bodyId, this.pos, planetRotY);
    const hasIntactLegsNow =
      this.vessel?.flightParts.some((p) => !p.detached && Boolean(p.landingLegRig)) ?? false;
    const legExtraDrop =
      hasIntactLegsNow && this.gearDeployFrac > 0.4 ? 2.4 * this.gearDeployFrac : 0;
    this.lastRadarAltM = Math.max(
      0,
      sphereAltM - centerTerrain.elevationM - (shipHalfH + legExtraDrop)
    );
    this.inGroundContact = false;
    this.contactPointsTouching = 0;

    // 1. Sun & Gas Giant boundary checks
    if (this.bodyId === 'sun') {
      if (sphereAltM <= shipHalfH) {
        this.triggerDestruction(
          'thermal',
          'SOLAR PHOTOSPHERE VAPORIZATION',
          'Spacecraft plunged into Sol and was instantly vaporized.',
          0,
          vLen(this.vel),
          wetMassKg
        );
      }
      return;
    }

    if (!bodyHasSolidTerrain(this.bodyId)) {
      if (sphereAltM <= 0) {
        this.triggerDestruction(
          'structural',
          `CRUSHED IN ${activeBody.name.toUpperCase()} DEEP ATMOSPHERE`,
          `Spacecraft descended past ${activeBody.name}'s 1-bar cloud deck and was crushed by extreme atmospheric pressure.`,
          0,
          vLen(this.vel),
          wetMassKg
        );
      }
      return;
    }

    // Fast-path when comfortably above all real planetary peaks (Olympus Mons reaches +21.2 km!)
    if (sphereAltM > 25_000 || !this.vessel || !this.baseAnalysis) {
      return;
    }

    // Clamp time warp smoothly when approaching procedural terrain (< 600 m Radar AGL, unless already landed!)
    if (!this.softLanded && this.lastRadarAltM < 600 && this.timeWarp > 1) {
      this.timeWarp = 1;
    }

    // Ensure vessel world matrices match current shipQuat & leg poses before reading footpad tips!
    this.vessel.root.position.set(0, 0, 0);
    this.vessel.root.quaternion.copy(this.shipQuat);
    this.vessel.root.updateMatrixWorld(true);

    // Handle liftoff from settled softLanded state & exact body-fixed planetary co-rotation!
    if (this.softLanded) {
      const omega = activeBody.rotationRadS;
      const rotY = omega * this.metSec;

      // Keep spacecraft pinned with 0.000 mm drift to the EXACT rotating point & orientation on the planet!
      if (this.landedBodyFixedPos) {
        const cosR = Math.cos(rotY);
        const sinR = Math.sin(rotY);
        this.pos = {
          x: this.landedBodyFixedPos.x * cosR + this.landedBodyFixedPos.z * sinR,
          y: this.landedBodyFixedPos.y,
          z: -this.landedBodyFixedPos.x * sinR + this.landedBodyFixedPos.z * cosR,
        };
        const qBody = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
        this.shipQuat.copy(qBody).multiply(this.landedBodyFixedQuat).normalize();
      }
      const vSurf: Vec3D = { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x };
      this.vel = vSurf;

      const nUp = vNorm(this.pos);
      const radialThrust = vDot(thrustAccel, nUp);
      const surfGrav = activeBody.mu / (activeBody.radiusM * activeBody.radiusM);
      if (actualThrustKN > 0 && radialThrust > surfGrav * 1.02) {
        this.softLanded = false;
        this.landedBodyFixedPos = null;
        this.inGroundContact = false;
        this.vel = vAdd(this.vel, vScale(nUp, (radialThrust - surfGrav) * dtSim));
        this.pos = vAdd(this.pos, vScale(this.vel, dtSim));
        return;
      }

      this.lastRadarAltM = 0;
      this.inGroundContact = true;
      return;
    }

    // Build real 3D contact colliders from the spacecraft's actual intact parts!
    interface ContactCollider {
      pWorld: THREE.Vector3;
      maxImpactMS: number;
      springK: number;
      dampC: number;
      friction: number;
      part: FlightPartHandle;
      legRig?: LandingLegRig;
    }

    const colliders: ContactCollider[] = [];
    const tmpW = new THREE.Vector3();

    for (const p of this.vessel.flightParts) {
      if (p.detached) continue;

      if (p.landingLegRig) {
        if (this.gearDeployFrac > 0.55) {
          p.landingLegRig.footpadTip.getWorldPosition(tmpW);
          colliders.push({
            pWorld: tmpW.clone(),
            maxImpactMS: 14.5, // Telescoping oleo-pneumatic shock strut absorbs up to 14.5 m/s!
            springK: 42 * wetMassKg,
            dampC: 14 * wetMassKg,
            friction: 0.88,
            part: p,
            legRig: p.landingLegRig,
          });
        }
        continue;
      }

      if (p.placement === 'stack' || p.placement === 'node' || !p.isFragileRadial) {
        const halfH = p.heightM * 0.5;
        const rad = p.radiusM;
        const def = PART_MAP[p.defId];
        // Reinforced pressurized crew modules & TPS heat shields tolerate slightly harder bumps than engines/trusses!
        const tol = p.isCrewPart ? 9.5 : def?.aerobrake ? 8.5 : 6.0;
        const offsets: [number, number, number][] = [
          [0, -halfH, 0],
          [rad, -halfH, 0],
          [-rad, -halfH, 0],
          [0, -halfH, rad],
          [0, -halfH, -rad],
          [rad, halfH, 0],
          [-rad, halfH, 0],
          [0, halfH, rad],
          [0, halfH, -rad],
        ];
        for (const [ox, oy, oz] of offsets) {
          const pt = new THREE.Vector3(ox, oy, oz).applyMatrix4(p.unitGroup.matrixWorld);
          colliders.push({
            pWorld: pt,
            maxImpactMS: tol,
            springK: 78 * wetMassKg,
            dampC: 16 * wetMassKg,
            friction: 0.65,
            part: p,
          });
        }
      } else if (p.isFragileRadial) {
        // Wing/panel outer tip collider (snaps off if spacecraft tips onto side!)
        const tipPt = p.localCenter.clone().multiplyScalar(1.35).applyQuaternion(this.shipQuat);
        colliders.push({
          pWorld: tipPt,
          maxImpactMS: 4.5,
          springK: 36 * wetMassKg,
          dampC: 10 * wetMassKg,
          friction: 0.55,
          part: p,
        });
      }
    }

    // Update exact Radar AGL from lowest intact collider point!
    if (colliders.length > 0) {
      let minClearanceM = Infinity;
      for (const c of colliders) {
        const rPt: Vec3D = {
          x: this.pos.x + c.pWorld.x,
          y: this.pos.y + c.pWorld.y,
          z: this.pos.z + c.pWorld.z,
        };
        const clearance = vLen(rPt) - (activeBody.radiusM + centerTerrain.elevationM);
        if (clearance < minClearanceM) minClearanceM = clearance;
      }
      if (Number.isFinite(minClearanceM)) {
        this.lastRadarAltM = Math.max(0, minClearanceM);
      }
    }

    const omega = activeBody.rotationRadS;
    const vSurf: Vec3D = { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x };
    const vGroundRel = new THREE.Vector3(
      this.vel.x - vSurf.x,
      this.vel.y - vSurf.y,
      this.vel.z - vSurf.z
    );
    const angVelWorld = this.angularVel.clone().applyQuaternion(this.shipQuat);

    const netForce = new THREE.Vector3();
    const netTorque = new THREE.Vector3();
    const avgNormal = new THREE.Vector3();
    const crushDv = new THREE.Vector3();
    const crushTorqueImpulse = new THREE.Vector3();
    let maxPen = 0;
    let touching = 0;
    let legsTouching = 0;
    let brokenThisFrame = 0;

    for (const c of colliders) {
      if (c.part.detached) continue;

      const rPt: Vec3D = {
        x: this.pos.x + c.pWorld.x,
        y: this.pos.y + c.pWorld.y,
        z: this.pos.z + c.pWorld.z,
      };
      const tPt = sampleTerrainAtWorldPos(this.bodyId, rPt, planetRotY);
      const rPtMag = vLen(rPt);
      const pen = activeBody.radiusM + tPt.elevationM - rPtMag;
      if (pen <= 0) continue;

      const rotVelPt = new THREE.Vector3().crossVectors(angVelWorld, c.pWorld);
      const vPt = vGroundRel.clone().add(rotVelPt);
      const vIn = -vPt.dot(tPt.normalWorld);

      // 1. Check real impact speed tolerance — destroy ONLY this part; ship survives until last crew module!
      if (vIn > c.maxImpactMS) {
        const impactSpeed = vGroundRel.length();
        const reasonText = `surface impact at ${
          vIn >= 1000 ? `${(vIn / 1000).toFixed(2)} km/s` : `${vIn.toFixed(1)} m/s`
        } (limit ${c.maxImpactMS.toFixed(1)} m/s)`;
        const vehicleLost = this.destroySinglePart(
          c.part,
          'impact',
          reasonText,
          vNorm(this.vel),
          impactSpeed,
          0,
          totalTimeSec
        );
        if (vehicleLost) {
          this.pos = vAdd(
            this.pos,
            vScale(
              { x: tPt.normalWorld.x, y: tPt.normalWorld.y, z: tPt.normalWorld.z },
              Math.max(0, pen)
            )
          );
          return;
        }

        // Crumple-zone energy absorption: shattering an engine, truss, tank, or leg cushions & tumbles surviving modules!
        brokenThisFrame++;
        const isMajorStruct = !c.part.isFragileRadial && !c.legRig;
        const absorbedSpeed = isMajorStruct
          ? Math.min(14.0, vIn * 0.42)
          : Math.min(5.5, vIn * 0.22);
        crushDv.addScaledVector(tPt.normalWorld, absorbedSpeed);
        const jImp = tPt.normalWorld.clone().multiplyScalar(wetMassKg * absorbedSpeed * 0.35);
        crushTorqueImpulse.add(new THREE.Vector3().crossVectors(c.pWorld, jImp));
        continue;
      }

      // 2. Realistic Hydraulic Suspension Spring-Damper + Coulomb Ground Friction!
      touching++;
      if (c.legRig) {
        legsTouching++;
        c.legRig.compressionM = Math.max(c.legRig.compressionM, Math.min(1.05, pen * 1.18));
        applyLandingLegPose(c.legRig, this.gearDeployFrac);
      }

      const fnMag = Math.max(0, c.springK * pen + c.dampC * Math.max(0, vIn));
      const fNormal = tPt.normalWorld.clone().multiplyScalar(fnMag);

      // Tangential sliding velocity along the local terrain slope
      const vNormalComp = tPt.normalWorld.clone().multiplyScalar(vPt.dot(tPt.normalWorld));
      const vTan = vPt.clone().sub(vNormalComp);
      const vTanMag = vTan.length();
      const fFriction = new THREE.Vector3();
      if (vTanMag > 1e-4) {
        const effFric = vTanMag < 2.2 ? Math.max(c.friction, 1.35) : c.friction;
        const maxFric = effFric * fnMag;
        const stopFric = wetMassKg * vTanMag * 12.5;
        fFriction.copy(vTan).multiplyScalar(-Math.min(maxFric, stopFric) / vTanMag);
      }

      const fTotal = fNormal.add(fFriction);
      netForce.add(fTotal);
      netTorque.add(new THREE.Vector3().crossVectors(c.pWorld, fTotal));
      avgNormal.add(tPt.normalWorld);
      if (pen > maxPen) maxPen = pen;
    }

    // Apply crumple-zone impulse & spin torque from any non-fatal part shatters this frame!
    if (brokenThisFrame > 0) {
      if (this.sasEnabled && this.sasMode !== 'stability' && this.sasMode !== 'radialOut') {
        this.sasMode = 'stability';
        this.sasHoldQuat.copy(this.shipQuat);
      }
      // Cap total crumple dv this frame to realistic deceleration (never rebound faster than incoming speed!)
      const maxCrushDv = Math.min(22, Math.max(4, vGroundRel.length() * 0.72));
      if (crushDv.length() > maxCrushDv) crushDv.setLength(maxCrushDv);
      this.vel.x += crushDv.x;
      this.vel.y += crushDv.y;
      this.vel.z += crushDv.z;

      const lenC = Math.max(8, this.baseAnalysis.totalHeightM);
      const moiC = Math.max(5e5, (1 / 12) * Math.max(1000, wetMassKg) * lenC * lenC);
      const tLocalC = crushTorqueImpulse.clone().applyQuaternion(this.shipQuat.clone().invert());
      const dOmegaC = tLocalC.divideScalar(moiC).clampLength(0, 1.2);
      this.angularVel.add(dOmegaC);
    }

    if (touching > 0) {
      this.inGroundContact = true;
      this.contactPointsTouching = touching;
      avgNormal.normalize();

      // Release orbital SAS lock on terrain contact so the lander physically settles onto slopes!
      if (this.sasEnabled && this.sasMode !== 'stability' && this.sasMode !== 'radialOut') {
        this.sasMode = 'stability';
        this.sasHoldQuat.copy(this.shipQuat);
      }

      // Position de-penetration correction so footpads never sink beneath the 3D terrain surface
      const corr = Math.min(maxPen, 3.5) * 0.88;
      this.pos.x += avgNormal.x * corr;
      this.pos.y += avgNormal.y * corr;
      this.pos.z += avgNormal.z * corr;

      // Apply linear suspension & friction impulse (clamped safely for stability)
      const stepDt = Math.min(0.035, dtSim);
      const dv = netForce.clone().multiplyScalar(stepDt / Math.max(100, wetMassKg));
      const maxDv = Math.max(12, vGroundRel.length() * 1.35 + 4);
      if (dv.length() > maxDv) dv.setLength(maxDv);

      this.vel.x += dv.x;
      this.vel.y += dv.y;
      this.vel.z += dv.z;

      // Cancel residual inward sinking velocity component smoothly
      const newRel = new THREE.Vector3(
        this.vel.x - vSurf.x,
        this.vel.y - vSurf.y,
        this.vel.z - vSurf.z
      );
      const vIntoGround = -newRel.dot(avgNormal);
      if (vIntoGround > 0) {
        const bounce = legsTouching > 0 ? 0.08 : 0.16;
        const corrV = vIntoGround * (1 + bounce);
        this.vel.x += avgNormal.x * corrV;
        this.vel.y += avgNormal.y * corrV;
        this.vel.z += avgNormal.z * corrV;
      }

      // Apply exact rigid-body slope tipping / righting torque!
      const len = Math.max(10, this.baseAnalysis.totalHeightM);
      const moi = Math.max(6e5, (1 / 12) * wetMassKg * len * len);
      const torqueLocal = netTorque.clone().applyQuaternion(this.shipQuat.clone().invert());
      const dOmega = torqueLocal.multiplyScalar(stepDt / moi);
      dOmega.clampLength(0, 1.4);
      this.angularVel.add(dOmega);
      this.angularVel.multiplyScalar(Math.exp(-5.5 * dtReal));

      // Co-rotate spacecraft orientation gently with the planet while in ground contact so terrain doesn't twist under gear!
      if (Math.abs(omega) > 1e-9) {
        const dRotY = omega * dtSim;
        const qStep = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dRotY);
        this.shipQuat.premultiply(qStep).normalize();
      }

      // Apply subtle immediate quaternion settle step on contact even if SAS is in radialOut
      const dq = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(
          this.angularVel.x * dtReal,
          this.angularVel.y * dtReal,
          this.angularVel.z * dtReal
        )
      );
      this.shipQuat.multiply(dq).normalize();

      // Check clean settled touchdown! Lock exact body-fixed coordinates & orientation so ship rotates 1:1 with planet!
      const settledSpeed = Math.hypot(
        this.vel.x - vSurf.x,
        this.vel.y - vSurf.y,
        this.vel.z - vSurf.z
      );
      if (
        touching >= 1 &&
        settledSpeed < 1.35 &&
        this.angularVel.length() < 0.4 &&
        this.throttle < 0.02
      ) {
        this.softLanded = true;
        this.vel = vSurf;
        this.angularVel.set(0, 0, 0);
        this.throttle = 0;

        // Capture exact body-fixed position & attitude at current planetRotY!
        const cInv = Math.cos(-planetRotY);
        const sInv = Math.sin(-planetRotY);
        this.landedBodyFixedPos = {
          x: this.pos.x * cInv + this.pos.z * sInv,
          y: this.pos.y,
          z: -this.pos.x * sInv + this.pos.z * cInv,
        };
        const qBodyInv = new THREE.Quaternion().setFromAxisAngle(
          new THREE.Vector3(0, 1, 0),
          -planetRotY
        );
        this.landedBodyFixedQuat.copy(qBodyInv).multiply(this.shipQuat).normalize();
      }
    }
  }

  /**
   * Simulates every detached spacecraft part as a full independent 3D physical body:
   *  - Exact double-precision Velocity-Verlet Newtonian planetary gravity (integrateOrbitVerlet)
   *  - Orientation-dependent 3D atmospheric drag, wing/hull aerodynamic lift & tumbling torque
   *  - Realistic planetary terrain collision, bounce, Coulomb friction, and body-fixed co-rotation at rest!
   */
  private updateDetachedPartsPhysics(
    dtReal: number,
    dtSim: number,
    planetRotY: number
  ): void {
    if (this.detachedBodies.length === 0) return;

    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const omega = activeBody.rotationRadS;
    const atmoOmega = activeBody.atmosphere?.rotationRadS ?? omega;
    const solid = bodyHasSolidTerrain(this.bodyId);
    const tmpDq = new THREE.Quaternion();
    const tmpEuler = new THREE.Euler();
    const upAxis = new THREE.Vector3(0, 1, 0);
    const wingNormLocal = new THREE.Vector3(0, 0, 1);

    for (let i = this.detachedBodies.length - 1; i >= 0; i--) {
      const db = this.detachedBodies[i];
      db.lifeSec += dtReal;

      const dxShip = db.worldPos.x - this.pos.x;
      const dyShip = db.worldPos.y - this.pos.y;
      const dzShip = db.worldPos.z - this.pos.z;
      const distSqFromShip = dxShip * dxShip + dyShip * dyShip + dzShip * dzShip;

      if (db.lifeSec >= db.maxLifeSec || distSqFromShip > 35_000 * 35_000) {
        this.debrisGroup.remove(db.object);
        this.detachedBodies.splice(i, 1);
        continue;
      }

      // If settled on planetary ground, stay co-rotated 1:1 with the rotating planet!
      if (db.settledOnGround && db.settledBodyFixedPos) {
        const cosR = Math.cos(planetRotY);
        const sinR = Math.sin(planetRotY);
        db.worldPos = {
          x: db.settledBodyFixedPos.x * cosR + db.settledBodyFixedPos.z * sinR,
          y: db.settledBodyFixedPos.y,
          z: -db.settledBodyFixedPos.x * sinR + db.settledBodyFixedPos.z * cosR,
        };
        db.worldVel = {
          x: omega * db.worldPos.z,
          y: 0,
          z: -omega * db.worldPos.x,
        };
        const qBody = new THREE.Quaternion().setFromAxisAngle(upAxis, planetRotY);
        db.quat.copy(qBody).multiply(db.settledBodyFixedQuat).normalize();

        db.object.position.set(
          db.worldPos.x - this.pos.x,
          db.worldPos.y - this.pos.y,
          db.worldPos.z - this.pos.z
        );
        db.object.quaternion.copy(db.quat);
        continue;
      }

      // 1. Evaluate independent 3D orientation-dependent atmospheric drag, lift & aero tumbling torque!
      const rPartMag = Math.max(1, vLen(db.worldPos));
      const altPartM = rPartMag - activeBody.radiusM;
      const atmo = sampleAtmosphere(this.bodyId, altPartM);
      let aeroAccelWorld: Vec3D = { x: 0, y: 0, z: 0 };

      if (atmo.inAtmosphere && atmo.densityKgM3 > 1e-11) {
        const vAtmo: Vec3D = {
          x: atmoOmega * db.worldPos.z,
          y: 0,
          z: -atmoOmega * db.worldPos.x,
        };
        const vAir = vSub(db.worldVel, vAtmo);
        const vAirMag = vLen(vAir);

        if (vAirMag > 0.15) {
          const windWorld = new THREE.Vector3(
            vAir.x / vAirMag,
            vAir.y / vAirMag,
            vAir.z / vAirMag
          );
          const qPa = 0.5 * atmo.densityKgM3 * vAirMag * vAirMag;
          const partAxisWorld = upAxis.clone().applyQuaternion(db.quat).normalize();
          const cosA = Math.min(1, Math.abs(partAxisWorld.dot(windWorld)));
          const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

          let areaEff: number;
          let cdEff: number;
          const liftDir = new THREE.Vector3();
          let liftForceN = 0;
          let torqueAxis = new THREE.Vector3();

          if (db.isWingPanel && db.wingPlanformM2 > 1) {
            const pNorm = wingNormLocal.clone().applyQuaternion(db.quat).normalize();
            const dotN = pNorm.dot(windWorld);
            const sinAlpha = Math.min(1, Math.abs(dotN));
            const cosAlpha = Math.sqrt(Math.max(0, 1 - sinAlpha * sinAlpha));

            areaEff = db.frontalAreaM2 * cosAlpha + db.wingPlanformM2 * sinAlpha;
            cdEff = 0.28 * cosAlpha + 1.55 * sinAlpha;

            liftDir.copy(pNorm).addScaledVector(windWorld, -dotN);
            if (liftDir.lengthSq() > 1e-6) {
              liftDir.normalize();
              const cl = db.aeroLiftCoeff * sinAlpha * cosAlpha * (dotN >= 0 ? -1 : 1);
              liftForceN = qPa * db.wingPlanformM2 * cl;
            }
            torqueAxis.crossVectors(pNorm, windWorld);
          } else {
            areaEff = db.frontalAreaM2 * cosA + db.sideAreaM2 * sinA;
            cdEff = (db.isAerobrakeShield ? 1.48 : 0.95) * cosA + 1.25 * sinA;

            const dotAxis = partAxisWorld.dot(windWorld);
            liftDir.copy(partAxisWorld).addScaledVector(windWorld, -dotAxis);
            if (liftDir.lengthSq() > 1e-6) {
              liftDir.normalize();
              const liftSign = dotAxis >= 0 ? -1 : 1;
              liftForceN = qPa * db.sideAreaM2 * 0.34 * sinA * cosA * liftSign;
            }
            torqueAxis.crossVectors(partAxisWorld, windWorld);
          }

          const dragForceN = qPa * cdEff * areaEff;
          const netForce = windWorld
            .clone()
            .multiplyScalar(-dragForceN)
            .addScaledVector(liftDir, liftForceN);

          const invM = 1 / db.massKg;
          aeroAccelWorld = {
            x: netForce.x * invM,
            y: netForce.y * invM,
            z: netForce.z * invM,
          };

          // Realistic aerodynamic tumbling / fluttering torque + atmospheric spin damping!
          const dtAero = Math.min(0.05, dtSim);
          const moi = Math.max(120, 0.25 * db.massKg * (db.radiusM * db.radiusM + db.heightM * db.heightM));
          const aeroTorqueMag = Math.min(moi * 3.2, (dragForceN * 0.22 + Math.abs(liftForceN) * 0.45) * db.radiusM);
          if (torqueAxis.lengthSq() > 1e-5) {
            torqueAxis.normalize();
            db.angVel.addScaledVector(torqueAxis, (aeroTorqueMag / moi) * dtAero);
          }
          const dampRate = Math.min(2.2, atmo.densityKgM3 * areaEff * 0.08);
          db.angVel.multiplyScalar(Math.exp(-dampRate * dtAero));
          db.angVel.clampLength(0, 7.5);
        }
      }

      // 2. Full Double-Precision Newtonian Gravity + Aero Integration via Velocity-Verlet!
      const substeps = atmo.inAtmosphere ? 16 : 6;
      const nextState = integrateOrbitVerlet(
        db.worldPos,
        db.worldVel,
        aeroAccelWorld,
        activeBody.mu,
        dtSim,
        substeps
      );
      db.worldPos = nextState.r;
      db.worldVel = nextState.v;

      // 3. Tumbling Rigid-Body Rotation
      const dtRot = Math.min(0.08, dtSim);
      tmpEuler.set(db.angVel.x * dtRot, db.angVel.y * dtRot, db.angVel.z * dtRot);
      tmpDq.setFromEuler(tmpEuler);
      db.quat.premultiply(tmpDq).normalize();

      // 4. Planetary Terrain Collision, Bounce, Friction & Co-Rotating Rest!
      const rNowMag = vLen(db.worldPos);
      const altNowM = rNowMag - activeBody.radiusM;
      if (solid && altNowM < 25_000) {
        const t = sampleTerrainAtWorldPos(this.bodyId, db.worldPos, planetRotY);
        const pen = activeBody.radiusM + t.elevationM + db.radiusM * 0.55 - rNowMag;
        if (pen > 0) {
          db.worldPos = {
            x: db.worldPos.x + t.normalWorld.x * pen,
            y: db.worldPos.y + t.normalWorld.y * pen,
            z: db.worldPos.z + t.normalWorld.z * pen,
          };
          const vSurfX = omega * db.worldPos.z;
          const vSurfZ = -omega * db.worldPos.x;
          const vGnd = new THREE.Vector3(
            db.worldVel.x - vSurfX,
            db.worldVel.y,
            db.worldVel.z - vSurfZ
          );
          const vIn = -vGnd.dot(t.normalWorld);
          if (vIn > 0) {
            const bounce = vIn > 1.4 ? 0.32 : 0.0;
            vGnd.addScaledVector(t.normalWorld, vIn * (1 + bounce));
            const vNormalComp = t.normalWorld.clone().multiplyScalar(vGnd.dot(t.normalWorld));
            const vTan = vGnd.clone().sub(vNormalComp);
            const damp = vTan.length() < 1.2 ? 0.92 : 0.45;
            vGnd.sub(vTan.multiplyScalar(damp));
            db.worldVel = {
              x: vGnd.x + vSurfX,
              y: vGnd.y,
              z: vGnd.z + vSurfZ,
            };
            db.angVel.multiplyScalar(vGnd.length() < 0.8 ? 0.35 : 0.75);
            if (vIn > 1.2) {
              db.angVel.x += (Math.random() - 0.5) * Math.min(3.5, vIn * 0.35);
              db.angVel.z += (Math.random() - 0.5) * Math.min(3.5, vIn * 0.35);
            }
          }

          // Settle into exact co-rotating rest on the planet once ground speed & spin drop low!
          const remGndSpeed = Math.hypot(
            db.worldVel.x - vSurfX,
            db.worldVel.y,
            db.worldVel.z - vSurfZ
          );
          if (remGndSpeed < 0.75 && db.angVel.length() < 0.45) {
            db.settledOnGround = true;
            db.angVel.set(0, 0, 0);
            const cInv = Math.cos(-planetRotY);
            const sInv = Math.sin(-planetRotY);
            db.settledBodyFixedPos = {
              x: db.worldPos.x * cInv + db.worldPos.z * sInv,
              y: db.worldPos.y,
              z: -db.worldPos.x * sInv + db.worldPos.z * cInv,
            };
            const qBodyInv = new THREE.Quaternion().setFromAxisAngle(upAxis, -planetRotY);
            db.settledBodyFixedQuat.copy(qBodyInv).multiply(db.quat).normalize();
          }
        }
      }

      // Render in floating-origin ship-centered meters!
      db.object.position.set(
        db.worldPos.x - this.pos.x,
        db.worldPos.y - this.pos.y,
        db.worldPos.z - this.pos.z
      );
      db.object.quaternion.copy(db.quat);
    }
  }

  private updateDebrisFX(dtReal: number): void {
    const tmpCol = new THREE.Color();
    // Compute local ground plane normal & height offset when near a planet so crashed wreckage bounces & rests ON TOP of terrain!
    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const rMag = Math.max(1, vLen(this.pos));
    const altM = rMag - activeBody.radiusM;
    const nearSurface = this.destroyed && bodyHasSolidTerrain(this.bodyId) && altM < 45_000;
    const gMag = nearSurface ? activeBody.mu / (rMag * rMag) : 0;
    const upX = nearSurface ? this.pos.x / rMag : 0;
    const upY = nearSurface ? this.pos.y / rMag : 1;
    const upZ = nearSurface ? this.pos.z / rMag : 0;
    const gDownX = -upX * gMag;
    const gDownY = -upY * gMag;
    const gDownZ = -upZ * gMag;
    let groundPlaneHeightM = -1e9;
    if (nearSurface) {
      const planetRotY = this.bodyMeshes[this.bodyId].rotation.y;
      const surf = sampleTerrainAtWorldPos(this.bodyId, this.pos, planetRotY);
      groundPlaneHeightM = surf.elevationM - altM + 0.35;
    }

    // 1. Update multi-lobe volumetric fireballs, shockwaves, blast point lights & ballistic spark clouds
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const ex = this.explosions[i];
      ex.ageSec += dtReal;
      if (ex.ageSec >= ex.maxAgeSec) {
        this.debrisGroup.remove(ex.group);
        this.explosions.splice(i, 1);
        continue;
      }

      // Peak flash core (blinding white-orange burst over first 0.28 s)
      const flashP = Math.min(1, ex.ageSec / 0.28);
      if (flashP < 1) {
        ex.coreFlash.visible = true;
        ex.coreFlash.scale.setScalar(ex.coreBaseRadius * (0.7 + flashP * 2.6));
        (ex.coreFlash.material as THREE.MeshBasicMaterial).opacity = Math.pow(1 - flashP, 1.8);
      } else {
        ex.coreFlash.visible = false;
      }

      // Dynamic blast PointLight decay with brief turbulent flicker
      const lightP = Math.min(1, ex.ageSec / 1.25);
      const flick = 0.88 + 0.16 * Math.sin(ex.ageSec * 47) + 0.08 * Math.cos(ex.ageSec * 83);
      ex.light.intensity = ex.peakLightIntensity * Math.pow(1 - lightP, 2.2) * flick;

      // Volumetric billowing fireball lobes
      for (const lobe of ex.lobes) {
        const tLocal = ex.ageSec - lobe.delaySec;
        if (tLocal < 0 || tLocal > lobe.durationSec) {
          lobe.mesh.visible = false;
          continue;
        }
        lobe.mesh.visible = true;
        const p = tLocal / lobe.durationSec;
        // Fast blast front expansion decelerating into turbulent billowing smoke cloud (p^0.38)
        const expand = 0.35 + Math.pow(p, 0.38) * lobe.maxScale;
        lobe.mesh.scale.setScalar(lobe.baseRadius * expand);
        lobe.mesh.position.copy(lobe.offsetDir).multiplyScalar(lobe.driftSpeed * Math.pow(tLocal, 0.72));
        lobe.uniforms.uProgress.value = p;
        lobe.uniforms.uTime.value = tLocal;
      }

      // Shader shockwave rings
      for (const sr of ex.shockRings) {
        const p = ex.ageSec / sr.durationSec;
        if (p >= 1) {
          sr.mesh.visible = false;
          continue;
        }
        sr.mesh.visible = true;
        sr.mesh.scale.setScalar(0.8 + Math.pow(p, 0.55) * sr.maxScale);
        if (sr.billboard) {
          sr.mesh.lookAt(this.shipCamera.position);
        }
        sr.uniforms.uProgress.value = p;
      }

      // Ballistic incandescent spark/ember cloud with cooling blackbody color!
      const sp = ex.sparks;
      sp.ageSec += dtReal;
      const spFade = Math.max(0, 1 - sp.ageSec / sp.maxAgeSec);
      const drag = Math.exp(-0.55 * dtReal);
      for (let k = 0; k < sp.count; k++) {
        const idx = k * 3;
        sp.velocities[idx] = (sp.velocities[idx] + gDownX * dtReal * 0.45) * drag;
        sp.velocities[idx + 1] = (sp.velocities[idx + 1] + gDownY * dtReal * 0.45) * drag;
        sp.velocities[idx + 2] = (sp.velocities[idx + 2] + gDownZ * dtReal * 0.45) * drag;
        sp.positions[idx] += sp.velocities[idx] * dtReal;
        sp.positions[idx + 1] += sp.velocities[idx + 1] * dtReal;
        sp.positions[idx + 2] += sp.velocities[idx + 2] * dtReal;

        sp.tempsK[k] = Math.max(450, sp.tempsK[k] - dtReal * 950);
        kelvinToEmissiveColor(sp.tempsK[k], tmpCol);
        sp.colors[idx] = Math.min(1, tmpCol.r * 1.15);
        sp.colors[idx + 1] = Math.min(1, tmpCol.g * 1.1);
        sp.colors[idx + 2] = Math.min(1, tmpCol.b * 1.05);
      }
      (sp.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
      (sp.points.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
      (sp.points.material as THREE.PointsMaterial).opacity = Math.pow(spFade, 1.35);
    }

      // 2. Update tumbling realistic multi-material structural wreckage shards (with cooling glow, drag & ground bounce!)
    for (let i = this.debrisPieces.length - 1; i >= 0; i--) {
      const d = this.debrisPieces[i];
      d.lifeSec += dtReal;
      if (d.lifeSec > d.maxLifeSec) {
        this.debrisGroup.remove(d.mesh);
        this.debrisPieces.splice(i, 1);
        continue;
      }
      if (nearSurface) {
        d.vel.x += gDownX * dtReal;
        d.vel.y += gDownY * dtReal;
        d.vel.z += gDownZ * dtReal;
      }
      d.mesh.position.addScaledVector(d.vel, dtReal);
      d.vel.multiplyScalar(Math.exp(-d.dragCoeff * dtReal));
      d.mesh.rotation.x += d.rotVel.x * dtReal;
      d.mesh.rotation.y += d.rotVel.y * dtReal;
      d.mesh.rotation.z += d.rotVel.z * dtReal;

      // Keep surface-impact wreckage bouncing, skidding, and settling visibly ON TOP of the terrain!
      if (nearSurface) {
        const hRel =
          d.mesh.position.x * upX + d.mesh.position.y * upY + d.mesh.position.z * upZ;
        if (hRel < groundPlaneHeightM) {
          const push = groundPlaneHeightM - hRel;
          d.mesh.position.x += upX * push;
          d.mesh.position.y += upY * push;
          d.mesh.position.z += upZ * push;
          const vUp = d.vel.x * upX + d.vel.y * upY + d.vel.z * upZ;
          if (vUp < 0) {
            const bounce = vUp < -1.8 ? 0.34 : 0;
            d.vel.x -= upX * vUp * (1 + bounce);
            d.vel.y -= upY * vUp * (1 + bounce);
            d.vel.z -= upZ * vUp * (1 + bounce);
            // Tangential skidding friction & spin damping on terrain contact
            d.vel.multiplyScalar(Math.abs(vUp) < 1.8 ? 0.72 : 0.84);
            d.rotVel.multiplyScalar(Math.abs(vUp) < 1.8 ? 0.55 : 0.78);
          }
        }
      }

      if (d.tempK > 520) {
        d.tempK = Math.max(320, d.tempK - d.coolRateK * dtReal);
        const mat = d.mesh.material as THREE.MeshStandardMaterial;
        kelvinToEmissiveColor(d.tempK, mat.emissive);
        mat.emissiveIntensity = d.tempK > 540 ? Math.min(1.9, ((d.tempK - 520) / 850) * 1.65) : 0;
      }
    }
  }

  update(realDtSec: number, totalTimeSec: number): FlightTelemetry | null {
    if (!this.active || !this.blueprint || !this.baseAnalysis) return null;

    const dtReal = Math.min(0.05, Math.max(0.001, realDtSec));

    if (this.destroyed) {
      this.updateCameraRig(dtReal);
      this.celestialCamera.quaternion.copy(this.shipCamera.quaternion);
      this.skyboxMesh.position.copy(this.celestialCamera.position);
      this.updateDebrisFX(dtReal);
      if (this.detachedBodies.length > 0) {
        this.updateDetachedPartsPhysics(
          dtReal,
          dtReal,
          this.bodyMeshes[this.bodyId].rotation.y
        );
      }
      return this.lastTelemetry;
    }

    if (this.debrisPieces.length > 0 || this.explosions.length > 0) {
      this.updateDebrisFX(dtReal);
    }

    const crewControlled = this.hasIntactCrew();
    if (!crewControlled) {
      this.throttle = 0;
      this.sasEnabled = false;
    } else if (this.isInputAllowed()) {
      if (this.keys.has('shift')) this.throttle = Math.min(1, this.throttle + dtReal * 0.55);
      if (this.keys.has('control')) this.throttle = Math.max(0, this.throttle - dtReal * 0.55);
    }

    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const totalPropNow =
      this.propCurrent.lh2 +
      this.propCurrent.methalox +
      this.propCurrent.argon +
      this.propCurrent.xenon;
    const liveDryMassKg = this.getLiveDryMassKg();
    const wetMassKg = liveDryMassKg + totalPropNow;

    const preAeroParams = this.buildAeroParams(wetMassKg);
    const preAero = computeAtmosphericAero(this.bodyId, this.pos, this.vel, preAeroParams);
    if (
      preAero.inAtmosphere &&
      (preAero.dynamicPressurePa > 40 || preAero.heatFluxKWm2 > 6) &&
      this.timeWarp > 10
    ) {
      this.timeWarp = 10;
    }
    if (
      preAero.inAtmosphere &&
      (preAero.dynamicPressurePa > 1200 || preAero.heatFluxKWm2 > 80) &&
      this.timeWarp > 1
    ) {
      this.timeWarp = 1;
    }
    const preAltM = vLen(this.pos) - activeBody.radiusM;
    if (!this.softLanded) {
      if (this.bodyId !== 'sun' && preAltM < 25_000 && this.timeWarp > 10) {
        this.timeWarp = 10;
      }
      if (this.bodyId !== 'sun' && preAltM < 1_200 && this.timeWarp > 1) {
        this.timeWarp = 1;
      }
    }

    const dtSim = dtReal * this.timeWarp;
    this.metSec += dtSim;

    // Sync exact sidereal planetary rotations FIRST so terrain collision, landed lock, and visuals share the exact same planetRotY!
    for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
      this.bodyMeshes[bid].rotation.y = CELESTIAL_BODIES[bid].rotationRadS * this.metSec;
    }
    if (this.earthClouds) {
      this.earthClouds.rotation.y = CELESTIAL_BODIES.earth.rotationRadS * 0.05 * this.metSec;
    }

    // If firmly landed on a rotating planet/moon, immediately advance ship position & attitude 1:1 with the planet!
    if (this.softLanded && this.landedBodyFixedPos) {
      const omegaBody = activeBody.rotationRadS;
      const rotYNow = omegaBody * this.metSec;
      const cosR = Math.cos(rotYNow);
      const sinR = Math.sin(rotYNow);
      this.pos = {
        x: this.landedBodyFixedPos.x * cosR + this.landedBodyFixedPos.z * sinR,
        y: this.landedBodyFixedPos.y,
        z: -this.landedBodyFixedPos.x * sinR + this.landedBodyFixedPos.z * cosR,
      };
      this.vel = { x: omegaBody * this.pos.z, y: 0, z: -omegaBody * this.pos.x };
      const qBody = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotYNow);
      this.shipQuat.copy(qBody).multiply(this.landedBodyFixedQuat).normalize();
    }

    // 1. Heliocentric state & physically exact multi-body planetary umbra/penumbra shadow!
    const bodyHelio = getBodyHeliocentricState(this.bodyId, this.metSec);
    const shipHelio = vAdd(bodyHelio.pos, this.pos);
    const helioDistM = Math.max(CELESTIAL_BODIES.sun.radiusM * 2, vLen(shipHelio));
    const helioAU = helioDistM / AU_M;
    const solarFluxFactor = 1 / (helioAU * helioAU);
    const shipToSunDir = vNorm(vScale(shipHelio, -1));
    const sunDirThree = vec3DToThree(shipToSunDir).normalize();

    const shadow: PlanetaryShadowResult = computePlanetaryShadow(shipHelio, this.metSec);
    const inEclipse = shadow.inEclipse;

    // 2. Articulate Solar Panel Pivots, Landing Gear & Radial Parachutes FIRST so aero/collision read exact poses!
    const omega = activeBody.atmosphere?.rotationRadS ?? 0;
    const vAirPre = vSub(this.vel, { x: omega * this.pos.z, y: 0, z: -omega * this.pos.x });
    const windDirThreePre = vec3DToThree(vNorm(vAirPre)).normalize();
    this.updateLandingGearPose(dtReal);
    this.updateDeployablePanelsPose(dtReal);
    this.updateSolarPanelArticulation(sunDirThree, windDirThreePre, dtReal);
    this.updateParachutes(windDirThreePre, dtReal, totalTimeSec);

    // 3. Evaluate Per-Part Aerodynamics, Lift, Torque & Procedural Reentry Shaders!
    const perPartAero = this.evaluatePerPartAerodynamics(wetMassKg, dtSim, totalTimeSec);
    this.skinTempK = perPartAero.hottestSkinTempK;

    // 4. Attitude Control (skip while firmly landed on planetary surface so body-fixed attitude stays locked!)
    if (!this.softLanded) {
      this.updateAttitude(dtSim, dtReal, perPartAero.aeroTorqueLocalNm, wetMassKg, totalTimeSec);
    } else if (this.vessel) {
      for (const blk of this.vessel.rcsBlocks) {
        for (const nz of blk.nozzles) {
          nz.plumeGroup.visible = false;
          nz.plumeUniforms.uIntensity.value = 0;
        }
      }
    }

    // 5. Electrical Power & Battery (only intact solar panels, reactors & RTGs generate power!)
    let solarGenKW = 0;
    let reactorGenKW = 0;
    let rtgGenKW = 0;
    let liveReactorHeatKW = 0;
    let hasSolarPanels = false;
    if (this.vessel) {
      const qW = new THREE.Quaternion();
      for (const p of this.vessel.flightParts) {
        if (p.detached) continue;
        const pwr = PART_MAP[p.defId]?.power;
        if (!pwr) continue;
        if (pwr.kind === 'solar') {
          hasSolarPanels = true;
          const deployAreaFactor = Math.pow(this.solarDeployFrac, 1.2);
          if (shadow.sunlightFactor > 0.001 && deployAreaFactor > 0.01) {
            let incidence = 1.0;
            if (p.solarPivot) {
              p.solarPivot.getWorldQuaternion(qW);
              const nW = p.panelFaceNormalLocal.clone().applyQuaternion(qW).normalize();
              incidence = Math.abs(nW.dot(sunDirThree));
            }
            solarGenKW +=
              pwr.outputKW * solarFluxFactor * incidence * shadow.sunlightFactor * deployAreaFactor;
          }
        } else if (pwr.kind === 'reactor' && this.reactorOnline) {
          reactorGenKW += pwr.outputKW;
          liveReactorHeatKW += pwr.wasteHeatKW;
        } else if (pwr.kind === 'rtg') {
          rtgGenKW += pwr.outputKW;
        }
      }
    }
    const powerGenKW = solarGenKW + reactorGenKW + rtgGenKW;

    let electricEngineReqKW = 0;
    let nonElectricEngineReqKW = 0;
    for (const g of this.baseAnalysis.engineGroups) {
      if (!this.enabledEngineDefs.has(g.defId)) continue;
      if (this.propCurrent[g.propellant] <= 0.01) continue;
      const intactCount = this.getIntactPartCountByDef(g.defId);
      if (intactCount <= 0) continue;
      const def = PART_MAP[g.defId];
      if (!def?.engine) continue;
      const isElec = def.engine.engineClass === 'vasimr' || def.engine.engineClass === 'ion';
      const req = def.engine.activePowerKW * intactCount * this.throttle;
      if (isElec) electricEngineReqKW += req;
      else nonElectricEngineReqKW += req;
    }

    const baseDrawKW = this.baseAnalysis.basePowerDrawKW;
    const totalPowerReqKW = baseDrawKW + nonElectricEngineReqKW + electricEngineReqKW;
    const netPowerKW = powerGenKW - totalPowerReqKW;
    let electricThrottleFactor = 1.0;

    if (netPowerKW >= 0) {
      this.batteryKWh = Math.min(this.batteryMaxKWh, this.batteryKWh + (netPowerKW * dtSim) / 3600);
    } else {
      const neededKWh = (-netPowerKW * dtSim) / 3600;
      if (this.batteryKWh >= neededKWh) {
        this.batteryKWh -= neededKWh;
      } else {
        this.batteryKWh = 0;
        const availForElec = Math.max(0, powerGenKW - baseDrawKW - nonElectricEngineReqKW);
        electricThrottleFactor =
          electricEngineReqKW > 0.01 ? Math.min(1, availForElec / electricEngineReqKW) : 1;
      }
    }

    // 6. Engine Thrust & Propellant Burn (with live atmospheric pressure Isp degradation!)
    const preBurnAltM = Math.max(0, vLen(this.pos) - activeBody.radiusM);
    const burnAtmoPressureAtm = sampleAtmosphere(this.bodyId, preBurnAltM).pressurePa / 101325;
    const thermalThrottleFactor =
      this.coreTempK > 1420 ? Math.max(0.08, 1 - (this.coreTempK - 1420) / 180) : 1.0;

    let actualThrustKN = 0;
    let engineHeatKW = 0;
    let nuclearEngineFiringFrac = 0;
    let totalEnabledAtmoThrustKN = 0;
    let totalEnabledVacThrustKN = 0;
    let totalEnabledMdotKgS = 0;

    for (const g of this.baseAnalysis.engineGroups) {
      if (!this.enabledEngineDefs.has(g.defId)) continue;
      const intactCount = this.getIntactPartCountByDef(g.defId);
      if (intactCount <= 0) continue;

      const def = PART_MAP[g.defId];
      if (!def?.engine) continue;

      const perf = getEngineCurrentPerformance(def, this.vasimrMode, burnAtmoPressureAtm);
      const perfVac = getEngineCurrentPerformance(def, this.vasimrMode, 0);
      totalEnabledAtmoThrustKN += perf.thrustKN * intactCount;
      totalEnabledVacThrustKN += perfVac.thrustKN * intactCount;
      totalEnabledMdotKgS += (perf.thrustKN * intactCount * 1000) / (Math.max(1, perf.ispSec) * G0);

      const propAvail = this.propCurrent[g.propellant];
      if (propAvail <= 0.01 || this.throttle <= 0.001) continue;

      const isElec = def.engine.engineClass === 'vasimr' || def.engine.engineClass === 'ion';
      const effThrottle =
        this.throttle * thermalThrottleFactor * (isElec ? electricThrottleFactor : 1.0);

      const thrustKN = perf.thrustKN * intactCount * effThrottle;
      const heatTotalKW = def.engine.activeHeatKW * intactCount;
      // Choked throat mass flow mdot = F(P) / (Isp(P) * g0) = F_vac / (Isp_vac * g0) — lower Isp burns same fuel for less thrust!
      const mdotKgS = (thrustKN * 1000) / (Math.max(1, perf.ispSec) * G0);
      const maxBurnKg = mdotKgS * dtSim;

      if (maxBurnKg > propAvail) {
        const frac = propAvail / Math.max(1e-9, maxBurnKg);
        this.propCurrent[g.propellant] = 0;
        actualThrustKN += thrustKN * frac;
        engineHeatKW += heatTotalKW * effThrottle * frac;
      } else {
        this.propCurrent[g.propellant] -= maxBurnKg;
        actualThrustKN += thrustKN;
        engineHeatKW += heatTotalKW * effThrottle;
      }

      if (def.engine.activeRadSvHr1m > 0) {
        nuclearEngineFiringFrac = Math.max(nuclearEngineFiringFrac, effThrottle);
      }
    }

    const liveEffectiveIspSec =
      totalEnabledMdotKgS > 0 ? (totalEnabledAtmoThrustKN * 1000) / (totalEnabledMdotKgS * G0) : 0;
    const liveAtmoEffPct =
      totalEnabledVacThrustKN > 0
        ? Math.round((totalEnabledAtmoThrustKN / totalEnabledVacThrustKN) * 100)
        : 100;

    const updatedPropTotal =
      this.propCurrent.lh2 +
      this.propCurrent.methalox +
      this.propCurrent.argon +
      this.propCurrent.xenon;
    const updatedWetMassKg = this.getLiveDryMassKg() + updatedPropTotal;

    const noseDirThree = new THREE.Vector3(0, 1, 0).applyQuaternion(this.shipQuat).normalize();
    const accelMag = updatedWetMassKg > 0 ? (actualThrustKN * 1000) / updatedWetMassKg : 0;
    const thrustAccel: Vec3D = {
      x: noseDirThree.x * accelMag,
      y: noseDirThree.y * accelMag,
      z: noseDirThree.z * accelMag,
    };

    // 7. Integrate Orbit combining Thrust + Per-Part Aerodynamic Force
    const combinedNonGravAccel = vAdd(thrustAccel, perPartAero.totalAeroAccelWorld);
    const substeps =
      perPartAero.inAtmosphere || this.timeWarp >= 1000
        ? 48
        : this.timeWarp >= 100
        ? 24
        : 12;

    if (!this.softLanded) {
      const nextOrb = integrateOrbitVerlet(
        this.pos,
        this.vel,
        combinedNonGravAccel,
        activeBody.mu,
        dtSim,
        substeps
      );
      this.pos = nextOrb.r;
      this.vel = nextOrb.v;
    }

    if (perPartAero.peakHeatFluxKWm2 > this.peakHeatFluxKWm2) {
      this.peakHeatFluxKWm2 = perPartAero.peakHeatFluxKWm2;
    }
    if (this.skinTempK > this.peakSkinTempK) this.peakSkinTempK = this.skinTempK;
    if (perPartAero.dragG > this.peakDragG) this.peakDragG = perPartAero.dragG;

    // 8. Realistic Multi-Point Rigid-Body Terrain Collisions, Suspension & Failure Checks!
    this.resolveTerrainCollisions(
      updatedWetMassKg,
      dtSim,
      dtReal,
      totalTimeSec,
      thrustAccel,
      actualThrustKN
    );

    // 8b. Simulate full independent gravity + 3D aero physics for any detached spacecraft parts!
    if (this.detachedBodies.length > 0) {
      this.updateDetachedPartsPhysics(
        dtReal,
        dtSim,
        this.bodyMeshes[this.bodyId].rotation.y
      );
    }

    const rMagNow = vLen(this.pos);
    const altitudeM = rMagNow - activeBody.radiusM;

    // Apply per-part atmospheric thermal & aerodynamic pressure failures (ship survives until last crew module!)
    if (!this.destroyed && perPartAero.failedParts.length > 0) {
      for (const fail of perPartAero.failedParts) {
        if (this.destroyed) break;
        this.destroySinglePart(
          fail.part,
          fail.cause,
          fail.reason,
          perPartAero.airVelDirWorld,
          perPartAero.airSpeedMS,
          altitudeM,
          totalTimeSec
        );
      }
    }

    if (!this.destroyed) {
      this.checkSoiTransitions();
    }

    // 9. Core Thermal Loop & Radiators (retracted radiators reject only minimal canister radiation!)
    let intactRadFrac = 1.0;
    let hasRadiators = false;
    if (this.vessel) {
      const radParts = this.vessel.flightParts.filter((p) => Boolean(PART_MAP[p.defId]?.radiator));
      if (radParts.length > 0) {
        const intactRads = radParts.filter((p) => !p.detached).length;
        hasRadiators = intactRads > 0;
        intactRadFrac = intactRads / radParts.length;
      }
    }
    const radDeployEffective = 0.04 + 0.96 * this.radiatorDeployFrac;
    const reactorHeatKW = liveReactorHeatKW;
    const heatInKW =
      this.baseAnalysis.baseHeatKW + reactorHeatKW + engineHeatKW + perPartAero.aeroHeatSoakKW;

    const radAreaEmissive = Math.max(
      14,
      this.baseAnalysis.totalRadiatorAreaM2 * 0.9 * intactRadFrac * radDeployEffective +
        this.baseAnalysis.totalHeightM * 2.5
    );
    const thermalCapKJK = Math.max(3500, this.baseAnalysis.dryMassKg * 0.42);
    const eqTemp = Math.pow(
      (heatInKW * 1000) / (STEFAN_BOLTZMANN * radAreaEmissive) + Math.pow(240, 4),
      0.25
    );
    const heatOutKW =
      (STEFAN_BOLTZMANN * radAreaEmissive * (Math.pow(this.coreTempK, 4) - Math.pow(240, 4))) /
      1000;

    if (dtSim > 15) {
      const alpha = 1 - Math.exp(-dtReal * 2.5);
      this.coreTempK += (eqTemp - this.coreTempK) * alpha;
    } else {
      const dT = ((heatInKW - heatOutKW) / thermalCapKJK) * dtSim * 18;
      this.coreTempK = Math.max(240, Math.min(1750, this.coreTempK + dT));
    }

    // 10. Live Radiation & Cumulative Crew Dose (adapts dynamically to missing/destroyed sources, shields, tanks & crew modules!)
    const envRad = computeFlightSpaceRadiation(this.bodyId, vLen(this.pos), this.speActive);
    const propFracs: Record<PropellantType, number> = {
      lh2: this.propMax.lh2 > 0 ? this.propCurrent.lh2 / this.propMax.lh2 : 0,
      methalox: this.propMax.methalox > 0 ? this.propCurrent.methalox / this.propMax.methalox : 0,
      argon: this.propMax.argon > 0 ? this.propCurrent.argon / this.propMax.argon : 0,
      xenon: this.propMax.xenon > 0 ? this.propCurrent.xenon / this.propMax.xenon : 0,
    };

    const intactCountByUid = new Map<string, number>();
    if (this.vessel) {
      for (const fp of this.vessel.flightParts) {
        if (!fp.detached) {
          intactCountByUid.set(fp.uid, (intactCountByUid.get(fp.uid) ?? 0) + 1);
        }
      }
    }

    const liveEnv = {
      id: 'lunar' as const,
      label: activeBody.name,
      solarAU: helioAU,
      ambientRadMSvDay: envRad.ambientUnshieldedMSvDay,
      solarFluxFactor,
      isSPE: this.speActive,
    };

    let worstAmbient = envRad.ambientUnshieldedMSvDay;
    let worstNuclear = 0;
    let worstTotal = envRad.ambientUnshieldedMSvDay;
    let foundCrew = false;

    for (const inst of [...this.blueprint.stack, ...this.blueprint.radials]) {
      if ((intactCountByUid.get(inst.uid) ?? 0) <= 0) continue;
      const def = PART_MAP[inst.defId];
      if (!def) continue;
      const t = this.baseAnalysis.layoutMap.get(inst.uid);
      const partY = t ? t.y : 0;

      if (def.customizableHabitat) {
        const cfg = inst.habConfig ?? DEFAULT_HAB_CONFIG;
        const stats = computeHabitatStats(cfg);
        const r = computeCompartmentRadiation(
          partY,
          cfg.shieldingGcm2,
          stats.ambientAttenuation,
          stats.nuclearWallAttenuation,
          this.blueprint,
          this.baseAnalysis.layoutMap,
          liveEnv,
          this.reactorOnline,
          nuclearEngineFiringFrac,
          propFracs,
          intactCountByUid
        );
        if (!foundCrew || r.totalMSvDay > worstTotal) {
          worstAmbient = r.ambientMSvDay;
          worstNuclear = r.nuclearMSvDay;
          worstTotal = r.totalMSvDay;
          foundCrew = true;
        }
      } else if (def.crewCapacity && def.crewCapacity > 0) {
        const baseSh = def.baseShieldingGcm2 ?? 14;
        const mat = SHIELD_MATERIALS.polyethylene;
        const r = computeCompartmentRadiation(
          partY,
          baseSh,
          0.22 + 0.78 * Math.pow(0.5, baseSh / mat.ambientHalfValueGcm2),
          Math.max(0.02, Math.pow(0.5, baseSh / mat.nuclearHalfValueGcm2)),
          this.blueprint,
          this.baseAnalysis.layoutMap,
          liveEnv,
          this.reactorOnline,
          nuclearEngineFiringFrac,
          propFracs,
          intactCountByUid
        );
        if (!foundCrew || r.totalMSvDay > worstTotal) {
          worstAmbient = r.ambientMSvDay;
          worstNuclear = r.nuclearMSvDay;
          worstTotal = r.totalMSvDay;
          foundCrew = true;
        }
      }
    }

    this.cumulativeDoseMSv += (worstTotal * dtSim) / 86400;

    // 11. Remaining Delta-V & Orbital Elements
    const elements = computeOrbitalElements(this.pos, this.vel, this.bodyId);

    // 12. Update Dual-Camera Visuals (Celestial Camera + Ship Camera + Planetary Eclipse Shadow!)
    this.updateVisuals(
      elements,
      shipHelio,
      sunDirThree,
      shadow,
      electricThrottleFactor * thermalThrottleFactor,
      perPartAero,
      totalTimeSec,
      dtReal
    );

    // Build live 3D Navball vector state (horizon frame + all 6 orbital/surface direction markers!)
    const radialOutWorld = vec3DToThree(vNorm(this.pos)).normalize();
    const worldNorthRef =
      Math.abs(radialOutWorld.y) < 0.96
        ? new THREE.Vector3(0, 1, 0)
        : new THREE.Vector3(0, 0, 1);
    const eastWorld = new THREE.Vector3().crossVectors(worldNorthRef, radialOutWorld).normalize();
    const northWorld = new THREE.Vector3().crossVectors(radialOutWorld, eastWorld).normalize();
    const displayVelWorld = this.getDisplayVelocityWorld();
    const displaySpeedMS = vLen(displayVelWorld);
    const progradeWorld =
      displaySpeedMS > 0.05
        ? vec3DToThree(vNorm(displayVelWorld)).normalize()
        : radialOutWorld.clone();
    const retrogradeWorld = progradeWorld.clone().negate();
    const hVec = vCross(this.pos, this.vel);
    const normalWorld =
      vLen(hVec) > 1e-4 ? vec3DToThree(vNorm(hVec)).normalize() : new THREE.Vector3(0, 1, 0);
    const antiNormalWorld = normalWorld.clone().negate();
    this.lastNavballState = {
      shipQuat: this.shipQuat.clone(),
      radialOutWorld,
      northWorld,
      eastWorld,
      progradeWorld,
      retrogradeWorld,
      normalWorld,
      antiNormalWorld,
      radialInWorld: radialOutWorld.clone().negate(),
      speedMS: displaySpeedMS,
      velocityMode: this.velocityMode,
      sasMode: this.sasMode,
      sasEnabled: this.sasEnabled,
      destroyed: this.destroyed,
    };

    this.recentPartLossMessages = this.recentPartLossMessages.filter(
      (m) => m.expireAt > totalTimeSec
    );

    const detachedPartsCount = this.vessel
      ? this.vessel.flightParts.filter((p) => p.detached).length
      : 0;
    const crewCounts = this.getCrewModuleCounts();
    const hasIntactLegs = this.vessel
      ? this.vessel.flightParts.some((p) => !p.detached && Boolean(p.landingLegRig))
      : this.baseAnalysis.hasLandingLegs;
    const hasIntactChutes = this.vessel
      ? this.vessel.flightParts.some((p) => !p.detached && Boolean(p.parachuteRig))
      : this.baseAnalysis.hasParachutes;
    const liveAtmoNow = sampleAtmosphere(this.bodyId, Math.max(0, altitudeM));
    const liveAtmoPressureAtm = liveAtmoNow.pressurePa / 101325;
    const liveFinalWetMassKg =
      this.getLiveDryMassKg() +
      this.propCurrent.lh2 +
      this.propCurrent.methalox +
      this.propCurrent.argon +
      this.propCurrent.xenon;
    const remainingDeltaV = this.computeRemainingDeltaV(liveFinalWetMassKg, liveAtmoPressureAtm);

    const alerts: { severity: 'warn' | 'danger'; message: string }[] = [];
    const hasCrewControl = crewCounts.intact > 0;
    const controlsLockedByWarp = this.timeWarp > 10;
    const hasIntactRcs = this.vessel
      ? this.vessel.flightParts.some((p) => !p.detached && Boolean(p.rcsRig) && p.rcsForceN > 0)
      : false;
    const rcsOutOfFuel = hasIntactRcs && this.getTotalPropellantKg() <= 1e-3;

    if (!this.destroyed && !hasCrewControl) {
      alerts.push({
        severity: 'danger',
        message: 'NO CREW MODULES ABOARD — Spacecraft is uncontrollable!',
      });
    }
    if (!this.destroyed && controlsLockedByWarp) {
      alerts.push({
        severity: 'warn',
        message: 'TIME WARP > 10× — Ship inputs locked (press , to slow down).',
      });
    }
    if (!this.destroyed && rcsOutOfFuel) {
      alerts.push({
        severity: 'warn',
        message: 'PROPELLANT DEPLETED — RCS thrusters offline (out of fuel).',
      });
    }
    for (const m of this.recentPartLossMessages) {
      alerts.push({ severity: 'danger', message: m.msg });
    }
    if (!this.destroyed && detachedPartsCount > 0) {
      const crewSummary =
        crewCounts.total > 0
          ? ` · ${crewCounts.intact}/${crewCounts.total} crew module${
              crewCounts.total > 1 ? 's' : ''
            } intact`
          : '';
      alerts.push({
        severity: 'warn',
        message: `HULL DAMAGED: ${detachedPartsCount} part${
          detachedPartsCount > 1 ? 's' : ''
        } destroyed${crewSummary}.`,
      });
    }
    if (perPartAero.inAtmosphere && perPartAero.peakHeatFluxKWm2 > 4) {
      if (this.skinTempK > perPartAero.maxSkinTempK * 0.82) {
        alerts.push({
          severity: 'danger',
          message: `CRITICAL HEATING (${perPartAero.hottestPartName}): ${Math.round(
            this.skinTempK
          )} / ${Math.round(perPartAero.maxSkinTempK)} K!`,
        });
      } else {
        alerts.push({
          severity: 'warn',
          message: `Aerobraking · Mach ${perPartAero.mach.toFixed(1)} · ${perPartAero.peakHeatFluxKWm2.toFixed(
            0
          )} kW/m² (${perPartAero.hottestPartName})`,
        });
      }
      if (this.baseAnalysis.hasAerobrakeShield && !perPartAero.shieldProtected) {
        alerts.push({
          severity: 'danger',
          message: `Aerobrake Shield misaligned! Point ${
            this.baseAnalysis.aerobrakeShieldAtTop ? 'PROGRADE' : 'RETROGRADE'
          } into airstream!`,
        });
      }
    }
    if (this.bodyId !== 'sun' && this.lastRadarAltM < 3_500 && !this.softLanded) {
      alerts.push({
        severity: 'danger',
        message: `TERRAIN PROXIMITY: ${
          this.lastRadarAltM >= 1000
            ? `${(this.lastRadarAltM / 1000).toFixed(2)} km`
            : `${this.lastRadarAltM.toFixed(0)} m`
        } AGL over ${activeBody.name}!${
          hasIntactLegs && !this.landingGearDeployed ? ' Deploy Landing Gear (G)!' : ''
        }`,
      });
    }
    if (this.softLanded) {
      alerts.push({
        severity: 'warn',
        message:
          remainingDeltaV > 5
            ? `LANDED on ${activeBody.name} (${this.contactPointsTouching} contact pts). Throttle up to launch.`
            : `LANDED on ${activeBody.name} — surviving crew safe (${crewCounts.intact}/${crewCounts.total} crew modules intact).`,
      });
    }
    if (inEclipse && this.baseAnalysis.solarPowerKW > 10) {
      alerts.push({ severity: 'warn', message: 'Planetary Eclipse — solar arrays in shadow.' });
    }
    if (electricThrottleFactor < 0.99 && this.throttle > 0.01) {
      alerts.push({
        severity: 'danger',
        message: `Low electrical power! Electric engines at ${(electricThrottleFactor * 100).toFixed(
          0
        )}%.`,
      });
    }
    if (this.coreTempK > 1350) {
      alerts.push({
        severity: 'danger',
        message: `CORE OVERHEAT (${Math.round(this.coreTempK)} K)! Thermal limiter engaged.`,
      });
    }
    if (this.speActive) {
      alerts.push({ severity: 'danger', message: 'X-CLASS SOLAR PARTICLE STORM ACTIVE!' });
    }
    if (envRad.inBelt) {
      alerts.push({
        severity: 'warn',
        message: `Inside ${envRad.beltName} — elevated radiation flux.`,
      });
    }

    const vasimrDef = PART_MAP['eng-vasimr'];
    const vasimrPerf = getEngineCurrentPerformance(vasimrDef, this.vasimrMode, liveAtmoPressureAtm);

    this.lastTelemetry = {
      bodyId: this.bodyId,
      bodyName: activeBody.name,
      elements,
      helioAU,
      solarFluxPct: solarFluxFactor * 100 * shadow.sunlightFactor,
      inEclipse,
      sunlightFactor: shadow.sunlightFactor,
      shadowOccluderName: shadow.occluderBodyId
        ? CELESTIAL_BODIES[shadow.occluderBodyId].name
        : null,
      sunShipVisibility: this.sunShipVisibility,
      metSec: this.metSec,
      timeWarp: this.timeWarp,
      throttle: this.throttle,
      actualThrustKN,
      remainingDeltaV,
      wetMassKg: liveFinalWetMassKg,
      propellants: {
        lh2: { currentKg: this.propCurrent.lh2, maxKg: this.propMax.lh2 },
        methalox: { currentKg: this.propCurrent.methalox, maxKg: this.propMax.methalox },
        argon: { currentKg: this.propCurrent.argon, maxKg: this.propMax.argon },
        xenon: { currentKg: this.propCurrent.xenon, maxKg: this.propMax.xenon },
      },
      powerGenKW,
      powerDrawKW: totalPowerReqKW,
      batteryPct: (this.batteryKWh / this.batteryMaxKWh) * 100,
      batteryKWh: this.batteryKWh,
      batteryMaxKWh: this.batteryMaxKWh,
      electricThrottleFactor,
      hasSolarPanels,
      solarPanelsDeployed: this.solarPanelsDeployed,
      solarDeployFrac: this.solarDeployFrac,
      solarFeatherMode: this.solarFeatherMode,
      solarWindAngleDeg: perPartAero.solarWindAngleDeg,
      hasRadiators,
      radiatorsDeployed: this.radiatorsDeployed,
      radiatorDeployFrac: this.radiatorDeployFrac,
      coreTempK: this.coreTempK,
      heatInKW,
      heatOutKW,
      thermalThrottleFactor,
      inAtmosphere: perPartAero.inAtmosphere,
      atmoTopAltM: activeBody.atmosphere?.topAltM ?? 0,
      atmoDensityKgM3: perPartAero.densityKgM3,
      atmoPressureKPa: liveAtmoNow.pressurePa / 1000,
      mach: perPartAero.mach,
      dynamicPressureKPa: perPartAero.dynamicPressurePa / 1000,
      dragG: perPartAero.dragG,
      heatFluxKWm2: perPartAero.peakHeatFluxKWm2,
      skinTempK: this.skinTempK,
      maxSkinTempK: perPartAero.maxSkinTempK,
      hasAerobrakeShield: this.baseAnalysis.hasAerobrakeShield,
      shieldProtected: perPartAero.shieldProtected,
      aeroHeatSoakKW: perPartAero.aeroHeatSoakKW,
      aeroTorqueKNm: perPartAero.aeroTorqueMagKNm,
      hottestPartName: perPartAero.hottestPartName,
      detachedPartsCount,
      detachedFlyingCount: this.detachedBodies.length,
      intactCrewParts: crewCounts.intact,
      totalCrewParts: crewCounts.total,
      hasParachutes: hasIntactChutes,
      chutesArmed: this.chutesArmed,
      chutesStateLabel: this.getParachuteStatusLabel(),
      aeroOverlayEnabled: this.aeroOverlayEnabled,
      velocityMode: this.velocityMode,
      displaySpeedMS,
      atmoPressureAtm: liveAtmoPressureAtm,
      liveEffectiveIspSec,
      liveAtmoEffPct,
      radarAltM: this.lastRadarAltM,
      terrainLodLabel: this.terrainLOD.getActiveLodLabel(),
      hasLandingLegs: hasIntactLegs,
      gearDeployed: this.landingGearDeployed,
      inGroundContact: this.inGroundContact,
      destroyed: this.destroyed,
      softLanded: this.softLanded,
      destructionReport: this.destructionReport,
      radRateMSvDay: worstTotal,
      ambientRadMSvDay: worstAmbient,
      nuclearRadMSvDay: worstNuclear,
      cumulativeDoseMSv: this.cumulativeDoseMSv,
      inBelt: envRad.inBelt,
      beltName: envRad.beltName,
      speActive: this.speActive,
      sasMode: this.sasMode,
      sasEnabled: this.sasEnabled,
      hasCrewControl,
      controlsLockedByWarp,
      hasIntactRcs,
      rcsOutOfFuel,
      cameraMode: this.cameraMode,
      effectiveCameraMode: this.computeEffectiveCameraMode(),
      mapView: this.mapView,
      reactorOnline: this.reactorOnline,
      vasimrMode: this.vasimrMode,
      vasimrIspSec: vasimrPerf.ispSec,
      alerts,
    };

    return this.lastTelemetry;
  }

  private computeRemainingDeltaV(wetMassKg: number, atmoPressureAtm = 0): number {
    if (!this.baseAnalysis) return 0;
    const liveDryMass = this.getLiveDryMassKg();
    const modes: { isp: number; fuel: number }[] = [];
    for (const p of ['methalox', 'lh2', 'xenon', 'argon'] as PropellantType[]) {
      const fuel = this.propCurrent[p];
      if (fuel <= 0.1) continue;
      let f = 0;
      let mdot = 0;
      for (const g of this.baseAnalysis.engineGroups) {
        if (this.enabledEngineDefs.has(g.defId) && g.propellant === p) {
          const intactCount = this.getIntactPartCountByDef(g.defId);
          if (intactCount <= 0) continue;
          const def = PART_MAP[g.defId];
          if (!def?.engine) continue;
          const perf = getEngineCurrentPerformance(def, this.vasimrMode, atmoPressureAtm);
          f += perf.thrustKN * intactCount;
          mdot += (perf.thrustKN * intactCount * 1000) / (Math.max(1, perf.ispSec) * G0);
        }
      }
      if (f > 0 && mdot > 0) {
        modes.push({ isp: (f * 1000) / (mdot * G0), fuel });
      }
    }
    modes.sort((a, b) => a.isp - b.isp);
    let dv = 0;
    let m = wetMassKg;
    for (const mode of modes) {
      const mEnd = Math.max(liveDryMass, m - mode.fuel);
      if (m > mEnd && mEnd > 0) {
        dv += mode.isp * G0 * Math.log(m / mEnd);
        m = mEnd;
      }
    }
    return dv;
  }

  private computeLiveAttitudeDynamics(wetMassKg: number): {
    comLocal: THREE.Vector3;
    inertia: THREE.Vector3;
    rwMaxNm: THREE.Vector3;
    gimbalMaxNm: THREE.Vector3;
    rcsPosNm: THREE.Vector3;
    rcsNegNm: THREE.Vector3;
    nozzles: {
      tauNm: THREE.Vector3;
      forceN: number;
      plumeGroup: THREE.Group;
      plumeUniforms: { uIntensity: { value: number }; uTime: { value: number } };
    }[];
    gimbals: {
      rig: EngineGimbalRig;
      enabled: boolean;
      firingThrustN: number;
      tauPitchMax: THREE.Vector3;
      tauYawMax: THREE.Vector3;
      dryPitchSign: number;
      dryYawSign: number;
    }[];
  } {
    const comLocal = new THREE.Vector3();
    const inertia = new THREE.Vector3();
    const rwMaxNm = new THREE.Vector3();
    const gimbalMaxNm = new THREE.Vector3();
    const rcsPosNm = new THREE.Vector3();
    const rcsNegNm = new THREE.Vector3();
    const nozzles: {
      tauNm: THREE.Vector3;
      forceN: number;
      plumeGroup: THREE.Group;
      plumeUniforms: { uIntensity: { value: number }; uTime: { value: number } };
    }[] = [];
    const gimbals: {
      rig: EngineGimbalRig;
      enabled: boolean;
      firingThrustN: number;
      tauPitchMax: THREE.Vector3;
      tauYawMax: THREE.Vector3;
      dryPitchSign: number;
      dryYawSign: number;
    }[] = [];

    if (!this.vessel) {
      const len = Math.max(12, this.baseAnalysis?.totalHeightM ?? 24);
      const moi = Math.max(5e5, (1 / 12) * Math.max(1000, wetMassKg) * len * len);
      return {
        comLocal,
        inertia: new THREE.Vector3(moi, moi * 0.25, moi),
        rwMaxNm,
        gimbalMaxNm,
        rcsPosNm,
        rcsNegNm,
        nozzles,
        gimbals,
      };
    }

    // 1. Live propellant fill fractions per propellant type
    const propFill: Record<PropellantType, number> = {
      lh2: this.propMax.lh2 > 0 ? this.propCurrent.lh2 / this.propMax.lh2 : 0,
      methalox: this.propMax.methalox > 0 ? this.propCurrent.methalox / this.propMax.methalox : 0,
      argon: this.propMax.argon > 0 ? this.propCurrent.argon / this.propMax.argon : 0,
      xenon: this.propMax.xenon > 0 ? this.propCurrent.xenon / this.propMax.xenon : 0,
    };

    const altNowM = Math.max(0, vLen(this.pos) - CELESTIAL_BODIES[this.bodyId].radiusM);
    const atmoPressFrac = Math.min(1, sampleAtmosphere(this.bodyId, altNowM).pressurePa / 101325);

    // 2. Live 3D Center of Mass & intact Reaction Wheel torque (from Aegis Bridges)
    let totalMass = 0;
    const partMasses: number[] = [];
    for (const p of this.vessel.flightParts) {
      if (p.detached) {
        partMasses.push(0);
        if (p.rcsRig) {
          for (const nz of p.rcsRig.nozzles) {
            nz.plumeGroup.visible = false;
            nz.plumeUniforms.uIntensity.value = 0;
          }
        }
        if (p.engineGimbalRig) {
          p.engineGimbalRig.pivot.rotation.set(0, 0, 0);
          p.engineGimbalRig.currentPitchRad = 0;
          p.engineGimbalRig.currentYawRad = 0;
        }
        continue;
      }
      const fuelKg =
        p.tankPropellant && p.tankCapacityKg > 0
          ? p.tankCapacityKg * propFill[p.tankPropellant]
          : 0;
      const m = p.dryMassKg + fuelKg;
      partMasses.push(m);
      totalMass += m;
      comLocal.addScaledVector(p.localCenter, m);

      rwMaxNm.x += p.reactionWheelTorqueNm[0];
      rwMaxNm.y += p.reactionWheelTorqueNm[1];
      rwMaxNm.z += p.reactionWheelTorqueNm[2];
    }

    if (totalMass > 1) {
      comLocal.divideScalar(totalMass);
    }

    // 3. Live Principal Moment of Inertia Tensor + RCS Nozzle Torques + Engine TVC Gimbal Jacobians!
    let ix = 0;
    let iy = 0;
    let iz = 0;
    const partShipQuat = new THREE.Quaternion();
    const arm = new THREE.Vector3();
    const forceShip = new THREE.Vector3();
    const dfPitch = new THREE.Vector3();
    const dfYaw = new THREE.Vector3();

    for (let i = 0; i < this.vessel.flightParts.length; i++) {
      const p = this.vessel.flightParts[i];
      const m = partMasses[i];
      if (p.detached || m <= 0) continue;

      const dx = p.localCenter.x - comLocal.x;
      const dy = p.localCenter.y - comLocal.y;
      const dz = p.localCenter.z - comLocal.z;
      const r = p.radiusM;
      const h = p.heightM;
      const isOutward = p.placement === 'radial' && (p.isWingPanel || p.rcsForceN > 0);
      const iSelfAxis = 0.5 * m * r * r;
      const iSelfTrans = m * (0.25 * r * r + (h * h) / 12);
      ix += (isOutward ? iSelfAxis : iSelfTrans) + m * (dy * dy + dz * dz);
      iy += (isOutward ? iSelfTrans : iSelfAxis) + m * (dx * dx + dz * dz);
      iz += iSelfTrans + m * (dx * dx + dy * dy);

      if (p.rcsRig && p.rcsForceN > 0) {
        partShipQuat.copy(p.anchorGroup.quaternion).multiply(p.unitGroup.quaternion);
        arm.copy(p.localCenter).sub(comLocal);
        for (const nz of p.rcsRig.nozzles) {
          forceShip.copy(nz.forceDirLocal).applyQuaternion(partShipQuat).multiplyScalar(p.rcsForceN);
          const tauNm = new THREE.Vector3().crossVectors(arm, forceShip);
          nozzles.push({
            tauNm,
            forceN: p.rcsForceN,
            plumeGroup: nz.plumeGroup,
            plumeUniforms: nz.plumeUniforms,
          });
          if (tauNm.x > 0) rcsPosNm.x += tauNm.x;
          else rcsNegNm.x += -tauNm.x;
          if (tauNm.y > 0) rcsPosNm.y += tauNm.y;
          else rcsNegNm.y += -tauNm.y;
          if (tauNm.z > 0) rcsPosNm.z += tauNm.z;
          else rcsNegNm.z += -tauNm.z;
        }
      }

      if (p.engineGimbalRig) {
        const def = PART_MAP[p.defId];
        const eng = def?.engine;
        const enabled = Boolean(eng && this.enabledEngineDefs.has(p.defId));
        const hasFuel = Boolean(eng && this.propCurrent[eng.propellant] > 0.05);
        let firingThrustN = 0;
        if (enabled && hasFuel && eng && this.throttle > 0.005) {
          const perf = getEngineCurrentPerformance(def, this.vasimrMode);
          const atmoRatio =
            perf.ispSec > 0
              ? Math.max(0.05, (perf.ispSec * (1 - atmoPressFrac) + eng.ispSeaLevelSec * atmoPressFrac) / perf.ispSec)
              : 1;
          firingThrustN = perf.thrustKN * 1000 * this.throttle * atmoRatio;
        }

        partShipQuat.copy(p.anchorGroup.quaternion).multiply(p.unitGroup.quaternion);
        arm.copy(p.localCenter).sub(comLocal);
        const sinMax = Math.sin(p.engineGimbalRig.maxGimbalRad);
        const refForce = Math.max(1, firingThrustN);

        // Positive pivot X rotation tilts exhaust toward -Z -> thrust shifts toward +Z; positive Z tilts exhaust +X -> thrust shifts -X
        dfPitch.set(0, 0, 1).applyQuaternion(partShipQuat).multiplyScalar(refForce * sinMax);
        dfYaw.set(-1, 0, 0).applyQuaternion(partShipQuat).multiplyScalar(refForce * sinMax);

        const tauPitchRef = new THREE.Vector3().crossVectors(arm, dfPitch);
        const tauYawRef = new THREE.Vector3().crossVectors(arm, dfYaw);
        const dryPitchSign = tauPitchRef.x < 0 ? -1 : 1;
        const dryYawSign = tauYawRef.z < 0 ? -1 : 1;

        const tauPitchMax = firingThrustN > 0 ? tauPitchRef : new THREE.Vector3();
        const tauYawMax = firingThrustN > 0 ? tauYawRef : new THREE.Vector3();
        if (firingThrustN > 0) {
          gimbalMaxNm.x += Math.hypot(tauPitchMax.x, tauYawMax.x);
          gimbalMaxNm.y += Math.hypot(tauPitchMax.y, tauYawMax.y);
          gimbalMaxNm.z += Math.hypot(tauPitchMax.z, tauYawMax.z);
        }

        gimbals.push({
          rig: p.engineGimbalRig,
          enabled,
          firingThrustN,
          tauPitchMax,
          tauYawMax,
          dryPitchSign,
          dryYawSign,
        });
      }
    }

    inertia.set(Math.max(1.5e4, ix), Math.max(8e3, iy), Math.max(1.5e4, iz));
    return { comLocal, inertia, rwMaxNm, gimbalMaxNm, rcsPosNm, rcsNegNm, nozzles, gimbals };
  }

  private updateAttitude(
    dtSim: number,
    dtReal: number,
    aeroTorqueLocalNm: THREE.Vector3,
    wetMassKg: number,
    totalTimeSec: number
  ): void {
    const dyn = this.computeLiveAttitudeDynamics(wetMassKg);
    const ix = dyn.inertia.x;
    const iy = dyn.inertia.y;
    const iz = dyn.inertia.z;

    const silenceRcsPlumes = () => {
      for (let i = 0; i < dyn.nozzles.length; i++) {
        dyn.nozzles[i].plumeGroup.visible = false;
        dyn.nozzles[i].plumeUniforms.uIntensity.value = 0;
      }
    };

    const relaxGimbals = () => {
      const rate = Math.exp(-10 * dtReal);
      for (const g of dyn.gimbals) {
        g.rig.currentPitchRad *= rate;
        g.rig.currentYawRad *= rate;
        g.rig.pivot.rotation.set(g.rig.currentPitchRad, 0, g.rig.currentYawRad);
      }
    };

    // Over 10× timewarp: inputs & active control torques are disabled, but the ship continues spinning at timewarp speed!
    if (this.timeWarp > 10) {
      silenceRcsPlumes();
      relaxGimbals();
      const omegaMag = this.angularVel.length();
      if (omegaMag > 1e-7 && Number.isFinite(omegaMag)) {
        const axis = this.angularVel.clone().divideScalar(omegaMag);
        const angle = (omegaMag * dtSim) % (Math.PI * 2);
        const dq = new THREE.Quaternion().setFromAxisAngle(axis, angle);
        this.shipQuat.multiply(dq).normalize();
      }
      return;
    }

    const hasCrew = this.hasIntactCrew();
    const manualPitch = hasCrew ? (this.keys.has('w') ? 1 : 0) - (this.keys.has('s') ? 1 : 0) : 0;
    const manualYaw = hasCrew ? (this.keys.has('d') ? 1 : 0) - (this.keys.has('a') ? 1 : 0) : 0;
    const manualRoll = hasCrew ? (this.keys.has('e') ? 1 : 0) - (this.keys.has('q') ? 1 : 0) : 0;
    const sasActive = hasCrew && this.sasEnabled;

    // Manual pitch/yaw while locked onto an orbital SAS vector smoothly switches to Stability Hold (KSP behavior)
    if (sasActive && this.sasMode !== 'stability' && (manualPitch !== 0 || manualYaw !== 0)) {
      this.sasMode = 'stability';
      this.sasHoldQuat.copy(this.shipQuat);
    }

    // Precompute world target direction for directional SAS modes
    let targetDirWorld: THREE.Vector3 | null = null;
    if (sasActive && this.sasMode !== 'stability') {
      const refVel = this.getDisplayVelocityWorld();
      const vDir = vLen(refVel) > 0.05 ? vNorm(refVel) : vNorm(this.pos);
      const rDir = vNorm(this.pos);
      const hRaw = vCross(this.pos, this.vel);
      const hDir = vLen(hRaw) > 1e-4 ? vNorm(hRaw) : { x: 0, y: 1, z: 0 };

      let tv: Vec3D = vDir;
      switch (this.sasMode) {
        case 'prograde':
          tv = vDir;
          break;
        case 'retrograde':
          tv = vScale(vDir, -1);
          break;
        case 'normal':
          tv = hDir;
          break;
        case 'antinormal':
          tv = vScale(hDir, -1);
          break;
        case 'radialOut':
          tv = rDir;
          break;
        case 'radialIn':
          tv = vScale(rDir, -1);
          break;
      }
      targetDirWorld = vec3DToThree(tv).normalize();
    }

    // Substepped rigid-body Euler integration scaled by dtSim (= dtReal * timeWarp) with NO artificial spin-rate cap!
    const dtEff = Math.min(0.6, Math.max(0.0005, dtSim));
    const omegaStart = this.angularVel.length();
    const maxStep = omegaStart > 3 ? Math.max(0.0015, 0.08 / omegaStart) : 0.012;
    const substeps = Math.max(4, Math.min(80, Math.ceil(dtEff / maxStep)));
    const h = dtEff / substeps;

    const invShipQ = new THREE.Quaternion();
    const errQ = new THREE.Quaternion();
    const thetaErr = new THREE.Vector3();
    const tLocal = new THREE.Vector3();
    const uCmd = new THREE.Vector3();
    const uGimbal = new THREE.Vector3();
    const uRcs = new THREE.Vector3();
    const tauCtrl = new THREE.Vector3();
    const dq = new THREE.Quaternion();
    const omegaAxis = new THREE.Vector3();
    const nozzleRawThr = new Float32Array(dyn.nozzles.length);
    const lastNozzleThrottles = new Float32Array(dyn.nozzles.length);
    const lastGimbalPitch = new Float32Array(dyn.gimbals.length);
    const lastGimbalYaw = new Float32Array(dyn.gimbals.length);

    const computePdEffort = (
      errRad: number,
      omegaRadS: number,
      maxPosNm: number,
      maxNegNm: number,
      axisI: number
    ): number => {
      const maxPosA = maxPosNm / axisI;
      const maxNegA = maxNegNm / axisI;
      const brakingA = errRad >= 0 ? maxNegA : maxPosA;
      if (maxPosA < 1e-6 && maxNegA < 1e-6) return 0;

      // Optimal braking velocity curve bounded purely by actual physical torque/inertia (no artificial rate cap!)
      const absErr = Math.abs(errRad);
      const brakeSpeed = Math.sqrt(1.5 * Math.max(1e-4, brakingA) * absErr);
      const linearSpeed = 2.6 * absErr;
      const desiredOmega = Math.sign(errRad) * Math.min(linearSpeed, brakeSpeed);
      const cmdAlpha = (desiredOmega - omegaRadS) / 0.2;
      const availA = cmdAlpha >= 0 ? maxPosA : maxNegA;
      if (availA < 1e-6) return 0;
      return Math.max(-1, Math.min(1, cmdAlpha / availA));
    };

    for (let s = 0; s < substeps; s++) {
      const hasRcsFuel = this.getTotalPropellantKg() > 1e-3;
      const rcsPosX = hasRcsFuel ? dyn.rcsPosNm.x : 0;
      const rcsPosY = hasRcsFuel ? dyn.rcsPosNm.y : 0;
      const rcsPosZ = hasRcsFuel ? dyn.rcsPosNm.z : 0;
      const rcsNegX = hasRcsFuel ? dyn.rcsNegNm.x : 0;
      const rcsNegY = hasRcsFuel ? dyn.rcsNegNm.y : 0;
      const rcsNegZ = hasRcsFuel ? dyn.rcsNegNm.z : 0;

      const totalPosX = dyn.rwMaxNm.x + dyn.gimbalMaxNm.x + rcsPosX;
      const totalPosY = dyn.rwMaxNm.y + dyn.gimbalMaxNm.y + rcsPosY;
      const totalPosZ = dyn.rwMaxNm.z + dyn.gimbalMaxNm.z + rcsPosZ;
      const totalNegX = dyn.rwMaxNm.x + dyn.gimbalMaxNm.x + rcsNegX;
      const totalNegY = dyn.rwMaxNm.y + dyn.gimbalMaxNm.y + rcsNegY;
      const totalNegZ = dyn.rwMaxNm.z + dyn.gimbalMaxNm.z + rcsNegZ;

      let manualAxisX = false;
      let manualAxisY = false;
      let manualAxisZ = false;

      if (!hasCrew) {
        uCmd.set(0, 0, 0);
      } else if (!sasActive) {
        uCmd.set(manualPitch, manualRoll, manualYaw);
        manualAxisX = manualPitch !== 0;
        manualAxisY = manualRoll !== 0;
        manualAxisZ = manualYaw !== 0;
      } else if (this.sasMode === 'stability') {
        if (manualPitch !== 0 || manualYaw !== 0 || manualRoll !== 0) {
          this.sasHoldQuat.copy(this.shipQuat);
        }
        invShipQ.copy(this.shipQuat).invert();
        errQ.copy(invShipQ).multiply(this.sasHoldQuat);
        if (errQ.w < 0) errQ.set(-errQ.x, -errQ.y, -errQ.z, -errQ.w);
        const vMag = Math.hypot(errQ.x, errQ.y, errQ.z);
        if (vMag > 1e-6) {
          const ang = 2 * Math.atan2(vMag, errQ.w);
          thetaErr.set((errQ.x / vMag) * ang, (errQ.y / vMag) * ang, (errQ.z / vMag) * ang);
        } else {
          thetaErr.set(0, 0, 0);
        }

        manualAxisX = manualPitch !== 0;
        manualAxisY = manualRoll !== 0;
        manualAxisZ = manualYaw !== 0;
        uCmd.x = manualAxisX
          ? manualPitch
          : computePdEffort(thetaErr.x, this.angularVel.x, totalPosX, totalNegX, ix);
        uCmd.y = manualAxisY
          ? manualRoll
          : computePdEffort(thetaErr.y, this.angularVel.y, totalPosY, totalNegY, iy);
        uCmd.z = manualAxisZ
          ? manualYaw
          : computePdEffort(thetaErr.z, this.angularVel.z, totalPosZ, totalNegZ, iz);
      } else if (targetDirWorld) {
        invShipQ.copy(this.shipQuat).invert();
        tLocal.copy(targetDirWorld).applyQuaternion(invShipQ).normalize();
        const cx = tLocal.z;
        const cz = -tLocal.x;
        const cMag = Math.hypot(cx, cz);
        const phi = Math.atan2(cMag, tLocal.y);
        if (cMag > 1e-5) {
          thetaErr.set((cx / cMag) * phi, 0, (cz / cMag) * phi);
        } else if (tLocal.y < 0) {
          thetaErr.set(Math.PI, 0, 0);
        } else {
          thetaErr.set(0, 0, 0);
        }

        manualAxisY = manualRoll !== 0;
        uCmd.x = computePdEffort(thetaErr.x, this.angularVel.x, totalPosX, totalNegX, ix);
        uCmd.y = manualAxisY
          ? manualRoll
          : computePdEffort(0, this.angularVel.y, totalPosY, totalNegY, iy);
        uCmd.z = computePdEffort(thetaErr.z, this.angularVel.z, totalPosZ, totalNegZ, iz);
      }

      // 1. Allocate control effort: Reaction Wheels -> Firing TVC Engine Gimbals -> RCS Thrusters!
      if (!hasCrew) {
        tauCtrl.set(0, 0, 0);
        uGimbal.set(0, 0, 0);
        uRcs.set(0, 0, 0);
      } else {
        const splitAxis = (
          u: number,
          isManual: boolean,
          rwMax: number,
          gimMax: number,
          rcsPos: number,
          rcsNeg: number
        ): { rwNm: number; gimU: number; rcsU: number } => {
          if (isManual) {
            return { rwNm: u * rwMax, gimU: u, rcsU: hasRcsFuel ? u : 0 };
          }
          const avail = u >= 0 ? rwMax + gimMax + rcsPos : rwMax + gimMax + rcsNeg;
          const tauDes = u * avail;
          const rwNm = Math.max(-rwMax, Math.min(rwMax, tauDes));
          let rem = tauDes - rwNm;
          let gimU = 0;
          if (gimMax > 1) {
            const gimNm = Math.max(-gimMax, Math.min(gimMax, rem));
            gimU = gimNm / gimMax;
            rem -= gimNm;
          }
          const rcsAvail = rem >= 0 ? rcsPos : rcsNeg;
          const rcsU =
            hasRcsFuel && rcsAvail > 1 ? Math.max(-1, Math.min(1, rem / rcsAvail)) : 0;
          return { rwNm, gimU, rcsU };
        };

        const spX = splitAxis(uCmd.x, manualAxisX, dyn.rwMaxNm.x, dyn.gimbalMaxNm.x, rcsPosX, rcsNegX);
        const spY = splitAxis(uCmd.y, manualAxisY, dyn.rwMaxNm.y, dyn.gimbalMaxNm.y, rcsPosY, rcsNegY);
        const spZ = splitAxis(uCmd.z, manualAxisZ, dyn.rwMaxNm.z, dyn.gimbalMaxNm.z, rcsPosZ, rcsNegZ);
        tauCtrl.set(spX.rwNm, spY.rwNm, spZ.rwNm);
        uGimbal.set(spX.gimU, spY.gimU, spZ.gimU);
        uRcs.set(spX.rcsU, spY.rcsU, spZ.rcsU);
      }

      // 1B. Real ±15° Thrust-Vectoring Gimbal torque on every firing Raptor-V engine!
      for (let i = 0; i < dyn.gimbals.length; i++) {
        const g = dyn.gimbals[i];
        if (!hasCrew || !g.enabled) {
          lastGimbalPitch[i] = 0;
          lastGimbalYaw[i] = 0;
          continue;
        }
        let gp = 0;
        let gy = 0;
        if (g.firingThrustN > 10) {
          const tpLen = g.tauPitchMax.length();
          const tyLen = g.tauYawMax.length();
          // Project desired TVC command onto each gimbal axis's physical torque sensitivity vector!
          if (tpLen > 1) {
            gp =
              (uGimbal.x * g.tauPitchMax.x +
                uGimbal.y * g.tauPitchMax.y +
                uGimbal.z * g.tauPitchMax.z) /
              tpLen;
          }
          if (tyLen > 1) {
            gy =
              (uGimbal.x * g.tauYawMax.x +
                uGimbal.y * g.tauYawMax.y +
                uGimbal.z * g.tauYawMax.z) /
              tyLen;
          }
          const mag = Math.hypot(gp, gy);
          if (mag > 1) {
            gp /= mag;
            gy /= mag;
          }
          tauCtrl.addScaledVector(g.tauPitchMax, gp);
          tauCtrl.addScaledVector(g.tauYawMax, gy);
        } else if (manualPitch !== 0 || manualYaw !== 0) {
          // Dry hydraulic actuator gimbal test when pilot holds W/S/A/D at 0 throttle (0 physical torque)
          gp = manualPitch * g.dryPitchSign;
          gy = manualYaw * g.dryYawSign;
          const mag = Math.hypot(gp, gy);
          if (mag > 1) {
            gp /= mag;
            gy /= mag;
          }
        }
        lastGimbalPitch[i] = gp;
        lastGimbalYaw[i] = gy;
      }

      // 2. Placement-dependent RCS thruster torques: sum of (r_k - CoM) × F_{k,j}, draining onboard propellant!
      let totalFuelNeededKg = 0;
      const rcsActive = hasCrew && hasRcsFuel && uRcs.lengthSq() > 1e-6;
      for (let i = 0; i < dyn.nozzles.length; i++) {
        if (!rcsActive) {
          nozzleRawThr[i] = 0;
          lastNozzleThrottles[i] = 0;
          continue;
        }
        const nz = dyn.nozzles[i];
        const fRef = nz.forceN * 0.25;
        const tx = nz.tauNm.x;
        const ty = nz.tauNm.y;
        const tz = nz.tauNm.z;
        const sx = Math.abs(tx) > 1e-3 ? Math.sign(tx) * (Math.abs(tx) / (Math.abs(tx) + fRef)) : 0;
        const sy = Math.abs(ty) > 1e-3 ? Math.sign(ty) * (Math.abs(ty) / (Math.abs(ty) + fRef)) : 0;
        const sz = Math.abs(tz) > 1e-3 ? Math.sign(tz) * (Math.abs(tz) / (Math.abs(tz) + fRef)) : 0;
        const thr = Math.max(0, Math.min(1, uRcs.x * sx + uRcs.y * sy + uRcs.z * sz));
        nozzleRawThr[i] = thr;
        if (thr > 0.004) {
          totalFuelNeededKg += ((nz.forceN * thr) / (RCS_ISP_SEC * G0)) * h;
        }
      }

      const fuelFrac =
        totalFuelNeededKg > 0 ? this.consumeRcsPropellantKg(totalFuelNeededKg) : 0;
      for (let i = 0; i < dyn.nozzles.length; i++) {
        const effThr = nozzleRawThr[i] * fuelFrac;
        lastNozzleThrottles[i] = effThr;
        if (effThr > 0.004) {
          tauCtrl.addScaledVector(dyn.nozzles[i].tauNm, effThr);
        }
      }

      // 3. Energy-preserving RK2 gyroscopic step + torque impulse (NO artificial spin-rate clamp!)
      const wx = this.angularVel.x;
      const wy = this.angularVel.y;
      const wz = this.angularVel.z;
      const ke0 = ix * wx * wx + iy * wy * wy + iz * wz * wz;

      const k1x = ((iy - iz) * wy * wz) / ix;
      const k1y = ((iz - ix) * wz * wx) / iy;
      const k1z = ((ix - iy) * wx * wy) / iz;
      const mx = wx + 0.5 * h * k1x;
      const my = wy + 0.5 * h * k1y;
      const mz = wz + 0.5 * h * k1z;
      let gx = wx + (h * ((iy - iz) * my * mz)) / ix;
      let gy = wy + (h * ((iz - ix) * mz * mx)) / iy;
      let gz = wz + (h * ((ix - iy) * mx * my)) / iz;
      const ke1 = ix * gx * gx + iy * gy * gy + iz * gz * gz;
      if (ke0 > 1e-12 && ke1 > 1e-12) {
        const scale = Math.sqrt(ke0 / ke1);
        gx *= scale;
        gy *= scale;
        gz *= scale;
      }

      const nextWx = gx + ((tauCtrl.x + aeroTorqueLocalNm.x) / ix) * h;
      const nextWy = gy + ((tauCtrl.y + aeroTorqueLocalNm.y) / iy) * h;
      const nextWz = gz + ((tauCtrl.z + aeroTorqueLocalNm.z) / iz) * h;

      if (Number.isFinite(nextWx) && Number.isFinite(nextWy) && Number.isFinite(nextWz)) {
        this.angularVel.set(nextWx, nextWy, nextWz);
      }

      const omegaMag = this.angularVel.length();
      if (omegaMag > 1e-7) {
        omegaAxis.copy(this.angularVel).divideScalar(omegaMag);
        dq.setFromAxisAngle(omegaAxis, (omegaMag * h) % (Math.PI * 2));
        this.shipQuat.multiply(dq).normalize();
      }
    }

    // Smoothly actuate Raptor-V 15° TVC hydraulic gimbal pivots!
    const slewAlpha = 1 - Math.exp(-16 * dtReal);
    for (let i = 0; i < dyn.gimbals.length; i++) {
      const g = dyn.gimbals[i];
      const targetP = lastGimbalPitch[i] * g.rig.maxGimbalRad;
      const targetY = lastGimbalYaw[i] * g.rig.maxGimbalRad;
      g.rig.currentPitchRad += (targetP - g.rig.currentPitchRad) * slewAlpha;
      g.rig.currentYawRad += (targetY - g.rig.currentYawRad) * slewAlpha;
      g.rig.pivot.rotation.set(g.rig.currentPitchRad, 0, g.rig.currentYawRad);
    }

    // Update live 3D volumetric cold-gas RCS exhaust plumes on every firing nozzle!
    const showPuffs = !this.mapView && !this.destroyed;
    for (let i = 0; i < dyn.nozzles.length; i++) {
      const nz = dyn.nozzles[i];
      const thr = lastNozzleThrottles[i];
      if (showPuffs && thr > 0.015) {
        const vis = Math.pow(thr, 0.52);
        const jitter = 0.9 + 0.2 * Math.random();
        const radScale = 0.55 + vis * 0.65;
        const lenScale = (1.15 + vis * 4.1) * jitter;
        nz.plumeGroup.visible = true;
        nz.plumeGroup.scale.set(radScale, lenScale, radScale);
        nz.plumeUniforms.uIntensity.value = Math.min(1.0, (0.38 + vis * 0.85) * jitter);
        nz.plumeUniforms.uTime.value = totalTimeSec;
      } else {
        nz.plumeGroup.visible = false;
        nz.plumeUniforms.uIntensity.value = 0;
      }
    }
  }

  private updatePlasmaAmbientFX(
    aero: PerPartAeroSummary,
    timeSec: number,
    dtReal: number
  ): void {
    const show =
      !this.mapView && !this.destroyed && aero.inAtmosphere && aero.peakHeatFluxKWm2 > 2.5;
    if (!show || !this.vessel) {
      this.plasmaFxGroup.visible = false;
      this.plasmaLight.intensity = 0;
      return;
    }

    this.plasmaFxGroup.visible = true;
    const windDirThree = vec3DToThree(aero.airVelDirWorld).normalize();
    this.plasmaFxGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), windDirThree);

    const intensity = Math.min(
      1.0,
      Math.pow(Math.max(0, (aero.peakHeatFluxKWm2 - 2.5) / 240), 0.56)
    );
    const flicker = 0.92 + 0.12 * Math.sin(timeSec * 31) + 0.06 * Math.cos(timeSec * 53);
    const shipHalfH = this.vessel.totalHeightM * 0.5;
    const shipRad = Math.max(3.2, Math.sqrt(this.baseAnalysis!.frontalAreaM2 / Math.PI) * 1.15);

    this.plasmaLight.color.setHex(aero.plasmaColorHex);
    this.plasmaLight.position.set(0, shipHalfH + 6, 0);
    this.plasmaLight.intensity = intensity * 18 * flicker;

    const streakMat = this.streakLines.material as THREE.LineBasicMaterial;
    streakMat.color.setHex(aero.plasmaCoreColorHex);
    streakMat.opacity = Math.min(0.75, intensity * 0.78);
    const posAttr = this.streakLines.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < this.streakSpeeds.length; i++) {
      const step = this.streakSpeeds[i] * (0.8 + intensity * 1.8) * dtReal;
      let yHead = arr[i * 6 + 1] - step;
      const len = this.streakLengths[i] * (0.7 + intensity * 1.1);
      if (yHead < -shipHalfH - 42) {
        const a = Math.random() * Math.PI * 2;
        const rad = shipRad * (0.45 + Math.random() * 1.05);
        const x = Math.cos(a) * rad;
        const z = Math.sin(a) * rad;
        yHead = shipHalfH + Math.random() * 6;
        arr[i * 6] = x;
        arr[i * 6 + 2] = z;
        arr[i * 6 + 3] = x;
        arr[i * 6 + 5] = z;
      }
      arr[i * 6 + 1] = yHead;
      arr[i * 6 + 4] = yHead - len;
    }
    posAttr.needsUpdate = true;

    const shakeMag = Math.min(0.45, (aero.dynamicPressurePa / 18000) * 0.32);
    if (shakeMag > 0.005) {
      this.shipCamera.position.x += (Math.random() - 0.5) * shakeMag;
      this.shipCamera.position.y += (Math.random() - 0.5) * shakeMag;
      this.shipCamera.position.z += (Math.random() - 0.5) * shakeMag;
    }
  }

  private updateVisuals(
    elements: OrbitalElements,
    shipHelio: Vec3D,
    sunDirThree: THREE.Vector3,
    shadow: PlanetaryShadowResult,
    effectivePower: number,
    aero: PerPartAeroSummary,
    timeSec: number,
    dtReal: number
  ): void {
    this.updateCameraRig(dtReal);

    // Sync sunlight across Celestial Scene AND apply real planetary umbra/penumbra shadow + atmospheric extinction!
    this.celestialSunLight.position.copy(sunDirThree).multiplyScalar(2000);
    this.shipSunLight.position.copy(sunDirThree).multiplyScalar(2000);

    const activeBodyLit = CELESTIAL_BODIES[this.bodyId];
    const rMagLit = Math.max(1, vLen(this.pos));
    const altLitM = Math.max(0, rMagLit - activeBodyLit.radiusM);
    const localUpLit =
      this.bodyId !== 'sun'
        ? new THREE.Vector3(this.pos.x / rMagLit, this.pos.y / rMagLit, this.pos.z / rMagLit)
        : new THREE.Vector3(0, 1, 0);

    // Orient HemisphereLight dynamically along true local planetary radial vertical!
    this.shipAmbientLight.position.copy(localUpLit);

    const sunElev = localUpLit.dot(sunDirThree);
    const dayFactor = THREE.MathUtils.smoothstep(sunElev, -0.14, 0.34);
    const twilightFactor = Math.exp(-Math.pow((sunElev - 0.02) / 0.16, 2));
    const atmoTopLit = activeBodyLit.atmosphere?.topAltM ?? 0;
    const atmoLow =
      atmoTopLit > 0 ? 1 - THREE.MathUtils.smoothstep(altLitM, 0, atmoTopLit * 0.72) : 0;
    const planetProx =
      this.bodyId !== 'sun'
        ? Math.min(1, Math.pow(activeBodyLit.radiusM / (activeBodyLit.radiusM + altLitM), 2))
        : 0;

    // Slight atmospheric attenuation & sunset warmth for direct sunlight near planetary horizons
    const horizonExtinction =
      atmoLow > 0.01 ? 1 - atmoLow * 0.28 * (1 - THREE.MathUtils.smoothstep(sunElev, 0.0, 0.4)) : 1;
    this.shipSunLight.intensity = 3.45 * shadow.sunlightFactor * horizonExtinction;
    const totalWarmth = Math.min(
      1,
      shadow.penumbraWarmth + atmoLow * twilightFactor * (this.bodyId === 'earth' ? 0.55 : 0.35)
    );
    if (totalWarmth > 0.005) {
      const w = totalWarmth;
      this.shipSunLight.color.setRGB(1.0, 1.0 - 0.46 * w, 1.0 - 0.74 * w);
    } else {
      this.shipSunLight.color.setRGB(1.0, 0.992, 0.978);
    }

    // Physically motivated planetary sky-dome + planetshine ground-bounce ambient lighting!
    const skyCol = new THREE.Color(0x090d16);
    const groundCol = new THREE.Color(0x05070c);
    let ambIntensity = 0.045;

    if (this.bodyId === 'earth') {
      const daySky = new THREE.Color(0x528ee0);
      const duskSky = new THREE.Color(0x8e5d64);
      const nightSky = new THREE.Color(0x091020);
      const atmoSky = nightSky.clone().lerp(daySky, dayFactor).lerp(duskSky, twilightFactor * 0.45);
      const spaceSky = new THREE.Color(0x0a101d);
      skyCol.copy(spaceSky).lerp(atmoSky, atmoLow);

      const atmoGround = new THREE.Color(0x080c14).lerp(new THREE.Color(0x465242), dayFactor);
      const earthshine = new THREE.Color(0x080e1a).lerp(
        new THREE.Color(0x4c82d4),
        dayFactor * planetProx
      );
      groundCol.copy(earthshine).lerp(atmoGround, atmoLow);

      const spaceAmb = 0.05 + 0.24 * planetProx * dayFactor;
      const atmoAmb = 0.06 + 0.38 * dayFactor + 0.07 * twilightFactor;
      ambIntensity = THREE.MathUtils.lerp(spaceAmb, atmoAmb, atmoLow);
    } else if (this.bodyId === 'mars') {
      const daySky = new THREE.Color(0xc9825c);
      const duskSky = new THREE.Color(0x626282); // Real Martian blue-tinted twilight!
      const nightSky = new THREE.Color(0x080910);
      const atmoSky = nightSky.clone().lerp(daySky, dayFactor).lerp(duskSky, twilightFactor * 0.5);
      const spaceSky = new THREE.Color(0x090c16);
      skyCol.copy(spaceSky).lerp(atmoSky, atmoLow);

      const atmoGround = new THREE.Color(0x0a0808).lerp(new THREE.Color(0x7e4a33), dayFactor);
      const marsshine = new THREE.Color(0x09080c).lerp(
        new THREE.Color(0x9e5e3e),
        dayFactor * planetProx
      );
      groundCol.copy(marsshine).lerp(atmoGround, atmoLow);

      const spaceAmb = 0.045 + 0.16 * planetProx * dayFactor;
      const atmoAmb = 0.05 + 0.27 * dayFactor + 0.05 * twilightFactor;
      ambIntensity = THREE.MathUtils.lerp(spaceAmb, atmoAmb, atmoLow);
    } else if (this.bodyId === 'moon') {
      // Airless Moon: pitch-dark starlit sky overhead, crisp sunlit silver-grey regolith albedo bounce from below!
      skyCol.setHex(0x080b12);
      groundCol.setHex(0x05070b).lerp(new THREE.Color(0x727780), dayFactor * planetProx);
      ambIntensity = 0.038 + 0.19 * planetProx * dayFactor;
    } else if (this.bodyId === 'jupiter') {
      // Deep space overhead, warm ochre-cream cloud-deck planetshine from below!
      skyCol.setHex(0x0b0e17);
      groundCol.setHex(0x08080c).lerp(new THREE.Color(0xc49c6e), dayFactor * planetProx);
      ambIntensity = 0.045 + 0.24 * planetProx * dayFactor;
    } else {
      // Interplanetary deep space
      skyCol.setHex(0x0b101c);
      groundCol.setHex(0x06080f);
      ambIntensity = 0.042;
    }

    // Eclipse attenuation inside planetary umbra
    const eclipseDim = 0.35 + 0.65 * shadow.sunlightFactor;
    this.shipAmbientLight.color.copy(skyCol);
    this.shipAmbientLight.groundColor.copy(groundCol);
    this.shipAmbientLight.intensity = Math.max(0.03, ambIntensity * eclipseDim);

    // Physically accurate sidereal planetary rotation driven strictly by simulated MET (scales 1:1 with timewarp!)
    for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
      this.bodyMeshes[bid].rotation.y = CELESTIAL_BODIES[bid].rotationRadS * this.metSec;
    }
    if (this.earthClouds) {
      this.earthClouds.rotation.y = CELESTIAL_BODIES.earth.rotationRadS * 0.05 * this.metSec;
    }

    // Update Local Ship Scene objects
    if (this.vessel) {
      this.vessel.root.visible = !this.mapView && !this.destroyed;
      this.vessel.root.position.set(0, 0, 0);
      this.vessel.root.quaternion.copy(this.shipQuat);
      this.vessel.root.updateMatrixWorld(true);

      // Strictly update radiator glow, TPS glow, and engine plumes ONLY on intact parts!
      const intactRadMats: THREE.MeshStandardMaterial[] = [];
      const intactTpsMats: THREE.MeshStandardMaterial[] = [];
      const activePlumes: BuiltPartHandles['plumeGroups'] = [];
      for (const fp of this.vessel.flightParts) {
        if (fp.detached) continue;
        intactRadMats.push(...fp.radiatorMaterials);
        intactTpsMats.push(...fp.tpsMaterials);
        activePlumes.push(...fp.plumes);
      }

      const radGlowTempK = 275 + (this.coreTempK - 275) * this.radiatorDeployFrac;
      updateRadiatorMaterials(intactRadMats, radGlowTempK);
      updateRadiatorMaterials(intactTpsMats, Math.min(1050, this.skinTempK * 0.65));

      const altNowM = Math.max(0, vLen(this.pos) - CELESTIAL_BODIES[this.bodyId].radiusM);
      const atmoPressFrac = Math.min(1, sampleAtmosphere(this.bodyId, altNowM).pressurePa / 101325);

      updateEnginePlumes(
        activePlumes,
        this.throttle,
        this.enabledEngineDefs,
        (defId) => {
          const def = PART_MAP[defId];
          return def?.engine ? this.propCurrent[def.engine.propellant] > 0.05 : false;
        },
        effectivePower,
        this.vasimrMode,
        timeSec,
        atmoPressFrac,
        dtReal
      );
    }

    // Update Single Continuous Multi-Noise Planetary Surface & Boulders!
    this.terrainLOD.update(
      this.bodyId,
      this.pos,
      this.bodyMeshes[this.bodyId].rotation.y,
      this.mapView
    );

    this.updatePlasmaAmbientFX(aero, timeSec, dtReal);

    // Check 5-ray spacecraft occlusion of the Sun for optical lensflare fading!
    this.updateSunShipOcclusion(sunDirThree, dtReal);

    const activeBody = CELESTIAL_BODIES[this.bodyId];
    const KM_PER_M = 0.001; // Fixed 1 unit = 1 km true physical scale (ZERO auto-zoom, ZERO planet inflation!)
    const activeBodyHelio = getBodyHeliocentricState(this.bodyId, this.metSec).pos;

    // Velocity arrow is NEVER shown in Flight Camera (replaced by 3D Navball!); orbit line ONLY in Map View!
    this.progradeArrow.visible = false;
    this.orbitLine.visible = this.mapView;

    if (!this.mapView) {
      // ================= DUAL-CAMERA TRUE-SCALE SPACECRAFT VIEW =================
      this.mapReferenceOrbits.visible = false;

      // Sync Celestial Camera orientation & true 1:1 km parallax directly to Ship Camera!
      this.celestialCamera.quaternion.copy(this.shipCamera.quaternion);
      this.celestialCamera.position.copy(this.shipCamera.position).multiplyScalar(KM_PER_M);
      this.celestialCamera.updateMatrixWorld(true);
      this.skyboxMesh.position.copy(this.celestialCamera.position);

      for (const bid of Object.keys(this.bodyMeshes) as BodyId[]) {
        const mesh = this.bodyMeshes[bid];
        const bDef = CELESTIAL_BODIES[bid];
        mesh.visible = true;

        if (bid === this.bodyId) {
          mesh.position.set(-this.pos.x * KM_PER_M, -this.pos.y * KM_PER_M, -this.pos.z * KM_PER_M);
        } else {
          const otherHelio = getBodyHeliocentricState(bid, this.metSec).pos;
          const rel = vSub(otherHelio, shipHelio);
          mesh.position.set(rel.x * KM_PER_M, rel.y * KM_PER_M, rel.z * KM_PER_M);
        }
        // EXACT true physical planetary radius in km!
        mesh.scale.setScalar(bDef.radiusM * KM_PER_M);
      }

      // Update Optical Lensflare with true planetary occluders + penumbra shadow + 5-ray spacecraft occlusion!
      const occluders: { center: THREE.Vector3; radius: number }[] = [];
      for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
        const m = this.bodyMeshes[bid];
        if (m.visible) occluders.push({ center: m.position, radius: m.scale.x });
      }
      this.sunFlare.update(
        this.celestialCamera,
        this.bodyMeshes.sun.position,
        this.viewportW,
        this.viewportH,
        occluders,
        shadow.sunlightFactor <= 0.01,
        this.sunShipVisibility * shadow.sunlightFactor
      );
    } else {
      // ================= TRUE-SCALE MANUAL-ZOOM SOLAR / ORBITAL MAP VIEW =================
      this.mapReferenceOrbits.visible = true;

      this.celestialCamera.position.copy(this.shipCamera.position);
      this.celestialCamera.quaternion.copy(this.shipCamera.quaternion);
      this.celestialCamera.updateMatrixWorld(true);
      this.skyboxMesh.position.copy(this.celestialCamera.position);

      // Place EVERY body at its exact true km offset from activeBody with its exact true physical radius!
      for (const bid of Object.keys(this.bodyMeshes) as BodyId[]) {
        const mesh = this.bodyMeshes[bid];
        const bDef = CELESTIAL_BODIES[bid];
        mesh.visible = true;
        if (bid === this.bodyId) {
          mesh.position.set(0, 0, 0);
        } else {
          const otherHelio = getBodyHeliocentricState(bid, this.metSec).pos;
          const rel = vSub(otherHelio, activeBodyHelio);
          mesh.position.set(rel.x * KM_PER_M, rel.y * KM_PER_M, rel.z * KM_PER_M);
        }
        mesh.scale.setScalar(bDef.radiusM * KM_PER_M);
      }

      const mapOccluders: { center: THREE.Vector3; radius: number }[] = [];
      for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
        const m = this.bodyMeshes[bid];
        if (m.visible) mapOccluders.push({ center: m.position, radius: m.scale.x });
      }
      this.sunFlare.update(
        this.celestialCamera,
        this.bodyMeshes.sun.position,
        this.viewportW,
        this.viewportH,
        mapOccluders,
        false,
        1.0
      );

      // Dynamically position & reveal Lunar and Planetary orbit lines as you zoom out in Map View!
      const camDistActiveKm = this.celestialCamera.position.length();
      const camDistEarthKm = this.celestialCamera.position.distanceTo(this.bodyMeshes.earth.position);

      const moonRing = this.planetOrbitRings.moon;
      if (moonRing) {
        moonRing.position.copy(this.bodyMeshes.earth.position);
        moonRing.scale.setScalar(CELESTIAL_BODIES.moon.orbitRadiusM * KM_PER_M);
        const fadeIn = Math.max(0, Math.min(1, (camDistEarthKm - 24_000) / 110_000));
        const fadeOut = Math.max(0, Math.min(1, (38_000_000 - camDistEarthKm) / 24_000_000));
        const op = (this.bodyId === 'moon' ? Math.max(fadeIn, 0.42) : fadeIn) * fadeOut * 0.52;
        moonRing.visible = op > 0.015;
        (moonRing.material as THREE.LineBasicMaterial).opacity = op;
      }

      const solarFade =
        this.bodyId === 'sun'
          ? 1.0
          : Math.max(0, Math.min(1, (camDistActiveKm - 600_000) / 6_000_000));
      for (const bid of ['earth', 'mars', 'jupiter'] as const) {
        const ring = this.planetOrbitRings[bid];
        if (!ring) continue;
        ring.position.copy(this.bodyMeshes.sun.position);
        ring.scale.setScalar(CELESTIAL_BODIES[bid].orbitRadiusM * KM_PER_M);
        const op = solarFade * 0.56;
        ring.visible = op > 0.015;
        (ring.material as THREE.LineBasicMaterial).opacity = op;
      }

      const trajPoints = sampleOrbitTrajectory(elements, 144);
      const lineVerts = new Float32Array(trajPoints.length * 3);
      for (let i = 0; i < trajPoints.length; i++) {
        lineVerts[i * 3] = trajPoints[i].x * KM_PER_M;
        lineVerts[i * 3 + 1] = trajPoints[i].y * KM_PER_M;
        lineVerts[i * 3 + 2] = trajPoints[i].z * KM_PER_M;
      }
      this.orbitLine.geometry.setAttribute('position', new THREE.BufferAttribute(lineVerts, 3));
      this.orbitLine.geometry.computeBoundingSphere();
    }

    // Project 60 FPS floating Planet / Moon / Sun / Map-View Ship UI Labels!
    this.updateCelestialLabels(shipHelio, activeBody.radiusM);

    // Update Rayleigh/Mie Atmospheric Scattering Shader Uniforms (Earth & Mars)
    for (const bid of ['earth', 'mars'] as BodyId[]) {
      const atmo = this.atmosphereShaders[bid];
      const mesh = this.bodyMeshes[bid];
      if (!atmo || !mesh.visible) continue;
      const rVis = mesh.scale.x;
      const distCam = this.celestialCamera.position.distanceTo(mesh.position);
      const showAtmo = distCam < rVis * 60;
      atmo.haloMesh.visible = showAtmo;
      atmo.surfaceHazeMesh.visible = showAtmo;
      if (!showAtmo) continue;
      const atmoRatio = bid === 'earth' ? 1.055 : 1.062;
      atmo.uniforms.uSunDir.value.copy(sunDirThree);
      atmo.uniforms.uPlanetCenter.value.copy(mesh.position);
      atmo.uniforms.uPlanetRadius.value = rVis;
      atmo.uniforms.uAtmoRadius.value = rVis * atmoRatio;
    }

    // Update Jupiter's Unified Banded Deep-Atmosphere Shader!
    if (this.jupiterAtmosphere && this.bodyMeshes.jupiter.visible) {
      const jMesh = this.bodyMeshes.jupiter;
      const rVis = jMesh.scale.x;
      const distCam = this.celestialCamera.position.distanceTo(jMesh.position);
      const jAtmo = this.jupiterAtmosphere;
      jAtmo.limbHaloMesh.visible = distCam < rVis * 75;
      jAtmo.uniforms.uSunDir.value.copy(sunDirThree);
      jAtmo.uniforms.uPlanetCenter.value.copy(jMesh.position);
      jAtmo.uniforms.uPlanetRadius.value = rVis;
      jAtmo.uniforms.uAtmoRadius.value = rVis * 1.036;
      jAtmo.uniforms.uRotY.value = jMesh.rotation.y;
      jAtmo.uniforms.uTime.value = timeSec;
    }
  }

  private updateCelestialLabels(shipHelio: Vec3D, activeRadiusM: number): void {
    const camPos = this.celestialCamera.position;
    const camFwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.celestialCamera.quaternion);
    const fovRad = (this.celestialCamera.fov * Math.PI) / 180;
    const pxPerRad = this.viewportH / (2 * Math.tan(fovRad * 0.5));
    const altActiveM = vLen(this.pos) - activeRadiusM;

    const labelColors: Record<BodyId, string> = {
      sun: '#fff2b8',
      earth: '#58b4ff',
      moon: '#cbd5e1',
      mars: '#f08056',
      jupiter: '#e6b87d',
    };

    const fmtPlanetDist = (m: number): string => {
      if (m >= 0.1 * AU_M) return `${(m / AU_M).toFixed(2)} AU`;
      if (m >= 1e9) return `${(m / 1e9).toFixed(1)}M km`;
      if (m >= 1e6) return `${(m / 1e3).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`;
      if (m >= 1e3) return `${(m / 1e3).toFixed(0)} km`;
      return `${Math.max(0, m).toFixed(0)} m`;
    };

    const out: CelestialScreenLabel[] = [];
    for (const bid of ['sun', 'earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
      const bDef = CELESTIAL_BODIES[bid];
      const mesh = this.bodyMeshes[bid];
      const isActive = bid === this.bodyId;

      // Hide active body's center label only when right down over its landing terrain (< 12 km AGL) in Flight View
      if (!this.mapView && isActive && altActiveM < 12_000) {
        out.push({
          id: bid,
          name: bDef.name,
          distText: '',
          colorHex: labelColors[bid],
          x: 0,
          y: 0,
          visible: false,
          isTinyDot: false,
          isActiveBody: true,
        });
        continue;
      }

      const toCenter = mesh.position.clone().sub(camPos);
      const distKm = Math.max(0.001, toCenter.length());
      const inFront = toCenter.dot(camFwd) > 0;
      const ndc = mesh.position.clone().project(this.celestialCamera);

      const sx = (ndc.x * 0.5 + 0.5) * this.viewportW;
      const sy = (-ndc.y * 0.5 + 0.5) * this.viewportH;
      const onScreen =
        inFront &&
        ndc.z <= 1.0 &&
        sx >= -20 &&
        sx <= this.viewportW + 20 &&
        sy >= -20 &&
        sy <= this.viewportH + 20;

      const angPx = (mesh.scale.x / distKm) * pxPerRad;
      const realDistFromShipM = isActive
        ? Math.max(0, vLen(this.pos) - bDef.radiusM)
        : Math.max(0, vLen(vSub(getBodyHeliocentricState(bid, this.metSec).pos, shipHelio)) - bDef.radiusM);

      out.push({
        id: bid,
        name: bDef.name,
        distText: fmtPlanetDist(realDistFromShipM),
        colorHex: labelColors[bid],
        x: sx,
        y: sy,
        visible: onScreen,
        isTinyDot: angPx < 4.5,
        isActiveBody: isActive,
      });
    }

    // Green 2D UI Ship Dot + Label in Orbital / Solar Map View (replaces 3D octahedron!)
    if (this.mapView && !this.destroyed) {
      const KM_PER_M = 0.001;
      const shipMapPos = new THREE.Vector3(
        this.pos.x * KM_PER_M,
        this.pos.y * KM_PER_M,
        this.pos.z * KM_PER_M
      );
      const toShip = shipMapPos.clone().sub(camPos);
      const shipDistKm = toShip.length();
      const inFront = toShip.dot(camFwd) > 0;
      const ndc = shipMapPos.clone().project(this.celestialCamera);
      const sx = (ndc.x * 0.5 + 0.5) * this.viewportW;
      const sy = (-ndc.y * 0.5 + 0.5) * this.viewportH;

      // Hide ship marker only if occluded behind an intervening solid planet sphere
      let occluded = false;
      if (inFront && shipDistKm > 0.01) {
        const rayDir = toShip.clone().divideScalar(shipDistKm);
        for (const bid of ['earth', 'moon', 'mars', 'jupiter'] as BodyId[]) {
          const m = this.bodyMeshes[bid];
          if (!m.visible) continue;
          const oc = m.position.clone().sub(camPos);
          const proj = oc.dot(rayDir);
          if (proj > 0 && proj < shipDistKm) {
            const perpSq = oc.lengthSq() - proj * proj;
            const rOcc = m.scale.x * 0.992;
            if (perpSq < rOcc * rOcc) {
              occluded = true;
              break;
            }
          }
        }
      }

      const onScreen =
        inFront &&
        !occluded &&
        ndc.z <= 1.0 &&
        sx >= -20 &&
        sx <= this.viewportW + 20 &&
        sy >= -20 &&
        sy <= this.viewportH + 20;

      const craftName = this.blueprint?.name || 'SPACECRAFT';
      out.push({
        id: 'ship',
        name: craftName,
        distText: `ALT ${fmtPlanetDist(Math.max(0, altActiveM))}`,
        colorHex: '#32e88a',
        x: sx,
        y: sy,
        visible: onScreen,
        isTinyDot: false,
        isActiveBody: false,
      });
    } else {
      out.push({
        id: 'ship',
        name: '',
        distText: '',
        colorHex: '#32e88a',
        x: 0,
        y: 0,
        visible: false,
        isTinyDot: false,
        isActiveBody: false,
      });
    }

    this.celestialLabels = out;
  }
}
