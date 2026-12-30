import * as THREE from 'three';
import {
  computeHabitatStats,
  DEFAULT_HAB_CONFIG,
  FLOOR_HEIGHT_M,
  PAINT_SCHEMES,
  SHIELD_MATERIALS,
} from '../data/parts';
import { CustomHabitatConfig, PaintSchemeId, PartDefinition, PartInstance } from '../types';
import { getProceduralTextures } from './textures';

export interface LandingLegRig {
  upperPivot: THREE.Group;
  pistonGroup: THREE.Group;
  footpadPivot: THREE.Group;
  braceStrut: THREE.Mesh;
  footpadTip: THREE.Object3D;
  uid: string;
  /** Current suspension compression in meters (animated live on touchdown!) */
  compressionM: number;
}

export interface ParachuteRig {
  canopyPivot: THREE.Group;
  riserGroup: THREE.Group;
  canopyGroup: THREE.Group;
  uid: string;
  deployState: 'stowed' | 'semi' | 'full' | 'cut';
  deployFrac: number;
}

export interface RcsNozzleHandle {
  /** Unit thrust force imparted onto the ship in part-local coordinates (opposite of exhaust direction) */
  forceDirLocal: THREE.Vector3;
  /** Plume group at nozzle exit oriented along +Y = exhaust direction */
  plumeGroup: THREE.Group;
  /** Live shader uniforms for intensity & turbulence animation */
  plumeUniforms: {
    uIntensity: { value: number };
    uTime: { value: number };
  };
}

export interface RcsBlockRig {
  uid: string;
  nozzles: RcsNozzleHandle[];
}

export interface EngineGimbalRig {
  uid: string;
  defId: string;
  /** Group centered at the nozzle throat that pivots the parabolic bell & plume up to ±maxGimbalRad */
  pivot: THREE.Group;
  maxGimbalRad: number;
  currentPitchRad: number;
  currentYawRad: number;
}

export interface SolarPanelRig {
  uid: string;
  /** Gimbal pivot that rotates panels to track Sun or feather edge-on */
  pivot: THREE.Group;
  /** Telescoping/folding wing group scaled cleanly into stowage canister on retract */
  extendGroup: THREE.Group;
  /** Current deploy fraction (0 = retracted inside armored canister, 1 = fully extended) */
  deployFrac: number;
}

export interface RadiatorRig {
  uid: string;
  /** Accordion radiator wing group scaled cleanly into armored stowage pod on retract */
  extendGroup: THREE.Group;
  /** Current deploy fraction (0 = retracted inside pod, 1 = fully deployed) */
  deployFrac: number;
}

export interface PlumeVolUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: { value: number };
  uThrottle: { value: number };
  uNozzleR: { value: number };
  uLength: { value: number };
  uStartRad: { value: number };
  uExpansion: { value: number };
  uExpPower: { value: number };
  uPinchAmp: { value: number };
  uShockFreq: { value: number };
  uShockIntensity: { value: number };
  uFlowSpeed: { value: number };
  uNoiseScale: { value: number };
  uEdgeSoftness: { value: number };
  uBrightness: { value: number };
  uTurbAmp: { value: number };
  uWaveAmp: { value: number };
  uCoreColor: { value: THREE.Color };
  uMidColor: { value: THREE.Color };
  uTailColor: { value: THREE.Color };
}

export interface PlumeHandle {
  group: THREE.Group;
  engineClass: 'chemical' | 'solid-ntr' | 'gas-ntr' | 'vasimr' | 'ion';
  coreMeshes: THREE.Mesh[];
  outerMeshes: THREE.Mesh[];
  coreUniforms: PlumeVolUniforms;
  outerUniforms: PlumeVolUniforms;
  shockGroup: THREE.Group;
  shockMeshes: THREE.Mesh[];
  shockMat: THREE.ShaderMaterial;
  points: THREE.Points;
  positions: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  alphas: Float32Array;
  ages: Float32Array;
  seeds: Float32Array;
  particleCount: number;
  nozzleR: number;
  throatGlow: THREE.Mesh;
  light?: THREE.PointLight;
  defId: string;
  uid: string;
}

export interface BuiltPartHandles {
  group: THREE.Group;
  radiatorMaterials: THREE.MeshStandardMaterial[];
  tpsMaterials: THREE.MeshStandardMaterial[];
  plumeGroups: PlumeHandle[];
  solarPivots: THREE.Object3D[];
  solarRigs: SolarPanelRig[];
  radiatorRigs: RadiatorRig[];
  landingLegs: LandingLegRig[];
  parachutes: ParachuteRig[];
  rcsBlocks: RcsBlockRig[];
  engineGimbals: EngineGimbalRig[];
}

/**
 * Evaluates a Rao 80% parabolic rocket nozzle radius along normalized expansion fraction t in [0, 1]
 * (t = 0 at throat, t = 1 at exit lip). Rapidly flares near the throat and smoothly curves toward axial exit!
 */
function evalParabolicBellRadius(t: number, throatR: number, exitR: number): number {
  const u = Math.max(0, Math.min(1, t));
  const omt = 1 - u;
  // Quadratic Bézier control point creates authentic high initial expansion angle (~32°) curving to ~7° exit
  const p1r = throatR + (exitR - throatR) * 0.66;
  return omt * omt * throatR + 2 * omt * u * p1r + u * u * exitR;
}

/**
 * Builds a realistic Rao parabolic rocket engine bell using LatheGeometry:
 *   y = +height/2  (upper converging combustion chamber transition)
 *   y = +height*0.36 (rounded supersonic throat)
 *   y = -height/2  (flared parabolic exit skirt + thickened cooling lip)
 */
function createParabolicBellGeometry(
  throatR: number,
  exitR: number,
  height: number,
  radialSegs = 40,
  profileSegs = 22
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const yTop = height * 0.5;
  const yThroat = height * 0.36;
  const yExit = -height * 0.5;
  const inletR = throatR * 1.28;

  // 1. Short converging chamber-to-throat inlet (top 14% of height)
  const convSteps = 5;
  for (let i = 0; i <= convSteps; i++) {
    const f = i / convSteps;
    const smooth = 0.5 - 0.5 * Math.cos(f * Math.PI);
    const rad = inletR + (throatR - inletR) * smooth;
    const y = yTop + (yThroat - yTop) * f;
    pts.push(new THREE.Vector2(rad, y));
  }

  // 2. Rao parabolic supersonic expansion bell (quadratic Bézier in (r, y) space!)
  const p0r = throatR;
  const p0y = yThroat;
  const p1r = throatR + (exitR - throatR) * 0.66;
  const p1y = yThroat + (yExit - yThroat) * 0.32;
  const p2r = exitR;
  const p2y = yExit;

  for (let i = 1; i <= profileSegs; i++) {
    const u = i / profileSegs;
    const omt = 1 - u;
    const rad = omt * omt * p0r + 2 * omt * u * p1r + u * u * p2r;
    const y = omt * omt * p0y + 2 * omt * u * p1y + u * u * p2y;
    pts.push(new THREE.Vector2(rad, y));
  }

  // Subtle rolled lip return at exit rim for realistic wall thickness under grazing sunlight
  pts.push(new THREE.Vector2(exitR * 0.985, yExit + height * 0.012));

  // Reverse so profile runs strictly bottom-to-top (increasing Y), ensuring OUTWARD vertex normals in Three.js LatheGeometry!
  pts.reverse();

  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.computeVertexNormals();
  return geo;
}

function makeMat(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial(params);
}

/**
 * Builds the customizable multi-floor cylindrical habitat compartment!
 * Supports dynamic floors (1-8), diameter (3-12m), radiation shielding thickness & material,
 * and an optional cutaway view revealing multi-floor decks, core shaft, workstations, and shield wall.
 */
function buildCustomHabitat(
  cfg: CustomHabitatConfig,
  cutaway: boolean
): THREE.Group {
  const tex = getProceduralTextures();
  const stats = computeHabitatStats(cfg);
  const matInfo = SHIELD_MATERIALS[cfg.shieldMaterial] || SHIELD_MATERIALS.polyethylene;

  const group = new THREE.Group();
  const floors = stats.floors;
  const h = stats.heightM;
  const outerR = stats.diameterM / 2;

  // Exaggerate visual shield wall slightly while remaining proportional so 0..100 g/cm² is unmistakable!
  const visualShieldThick =
    cfg.shieldingGcm2 <= 0
      ? 0.03
      : Math.min(outerR * 0.24, Math.max(0.06, stats.shieldThicknessM * 0.72 + 0.04));
  const innerR = Math.max(0.9, outerR - visualShieldThick);

  const hullThetaStart = cutaway ? Math.PI * 0.35 : 0;
  const hullThetaLen = cutaway ? Math.PI * 1.3 : Math.PI * 2;

  const hullTex = tex.hullPanel.clone();
  hullTex.needsUpdate = true;
  hullTex.repeat.set(Math.max(2, Math.round(stats.diameterM * 0.9)), floors);

  // Outer radiation shielding jacket shell
  const shieldColor = new THREE.Color(matInfo.colorHex);
  const outerShellMat = makeMat({
    color: cfg.shieldingGcm2 > 2 ? shieldColor : 0xdde5ef,
    map: hullTex,
    metalness: cfg.shieldMaterial === 'tungsten' ? 0.72 : 0.32,
    roughness: cfg.shieldMaterial === 'regolith' ? 0.85 : 0.45,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
  });

  const outerCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR, outerR, h - 0.12, 40, 1, cutaway, hullThetaStart, hullThetaLen),
    outerShellMat
  );
  group.add(outerCyl);

  // Inner structural Al-Li pressure hull visible when cutaway is open
  if (cutaway) {
    const innerHullMat = makeMat({
      color: 0x263242,
      metalness: 0.45,
      roughness: 0.55,
      side: THREE.BackSide,
    });
    const innerCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR, innerR, h - 0.16, 36, 1, true, hullThetaStart, hullThetaLen),
      innerHullMat
    );
    group.add(innerCyl);

    // Cutaway wall cross-section edges highlighting exact radiation shielding thickness!
    const cutFaceMat = makeMat({
      color: cfg.shieldingGcm2 > 0 ? matInfo.colorHex : 0x778899,
      emissive: cfg.shieldingGcm2 > 0 ? new THREE.Color(matInfo.colorHex).multiplyScalar(0.18) : 0x000000,
      metalness: 0.25,
      roughness: 0.6,
      side: THREE.DoubleSide,
    });

    for (const edgeAngle of [hullThetaStart, hullThetaStart + hullThetaLen]) {
      const wallStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(visualShieldThick, h - 0.14),
        cutFaceMat
      );
      const midR = (innerR + outerR) / 2;
      // Three.js CylinderGeometry theta=0 is +Z, rotating around Y via (sin(theta), cos(theta))
      wallStrip.position.set(Math.sin(edgeAngle) * midR, 0, Math.cos(edgeAngle) * midR);
      wallStrip.rotation.y = edgeAngle + Math.PI / 2;
      group.add(wallStrip);
    }

    // Top & bottom annular cutaway rims showing shield jacket thickness
    const rimGeo = new THREE.RingGeometry(innerR, outerR, 36, 1, hullThetaStart, hullThetaLen);
    for (const yPos of [h / 2 - 0.06, -h / 2 + 0.06]) {
      const rim = new THREE.Mesh(rimGeo, cutFaceMat);
      rim.rotation.x = yPos > 0 ? -Math.PI / 2 : Math.PI / 2;
      rim.rotation.z = Math.PI / 2; // align ring theta with cylinder theta
      rim.position.y = yPos;
      // Use simple cylinder cap instead of tricky ring alignment
      void rim;
    }
  }

  // Top & Bottom Pressurized Bulkheads + Docking Collars
  const bulkheadMat = makeMat({ color: 0x8d9bb0, metalness: 0.65, roughness: 0.35 });
  const darkTrimMat = makeMat({ color: 0x2a3340, metalness: 0.7, roughness: 0.35 });
  const dockingR = Math.min(outerR * 0.68, 2.3);

  for (const sign of [1, -1]) {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(outerR * 0.96, outerR * 1.01, 0.22, 36),
      bulkheadMat
    );
    cap.position.y = sign * (h / 2 - 0.11);
    group.add(cap);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(dockingR, dockingR * 1.06, 0.18, 28),
      darkTrimMat
    );
    collar.position.y = sign * (h / 2 - 0.03);
    group.add(collar);
  }

  // External Structural Ribs & Radiation Shielding Bands per Floor
  const ribMat = makeMat({
    color: cfg.shieldingGcm2 >= 30 ? 0x3b485c : 0x5c6d82,
    metalness: 0.7,
    roughness: 0.32,
  });

  const windowMat = makeMat({
    color: 0xffefd0,
    emissive: 0xffd28a,
    emissiveIntensity: 1.35,
    metalness: 0.1,
    roughness: 0.2,
  });
  const frameMat = makeMat({ color: 0x1d2532, metalness: 0.75, roughness: 0.3 });

  // Vertical external structural stiffeners / hydro-wall conduits
  const stiffenerCount = Math.max(6, Math.round(stats.diameterM * 1.5));
  for (let i = 0; i < stiffenerCount; i++) {
    const a = (i / stiffenerCount) * Math.PI * 2;
    if (cutaway && (a < hullThetaStart || a > hullThetaStart + hullThetaLen)) continue;
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, h - 0.3, 0.09 + visualShieldThick * 0.18),
      ribMat
    );
    beam.position.set(Math.sin(a) * (outerR + 0.02), 0, Math.cos(a) * (outerR + 0.02));
    beam.rotation.y = a;
    group.add(beam);
  }

  // Build every individual floor ring, exterior viewports, AND interior multi-floor decks!
  const deckMat = makeMat({ color: 0x556478, metalness: 0.5, roughness: 0.5 });
  const coreTubeMat = makeMat({ color: 0x8ea4be, metalness: 0.6, roughness: 0.35 });
  const consoleMat = makeMat({
    color: 0x1e2c40,
    emissive: 0x1a70a8,
    emissiveIntensity: 0.55,
    roughness: 0.35,
  });
  const bunkMat = makeMat({ color: 0x8aa0b8, roughness: 0.65, metalness: 0.2 });
  const hydroGreenMat = makeMat({
    color: 0x2ea85d,
    emissive: 0x154f2b,
    emissiveIntensity: 0.4,
    roughness: 0.7,
  });

  // Central transit/elevator core tube spanning all floors
  if (cutaway) {
    const coreR = Math.min(0.68, innerR * 0.28);
    const coreTube = new THREE.Mesh(
      new THREE.CylinderGeometry(coreR, coreR, h - 0.25, 16),
      coreTubeMat
    );
    group.add(coreTube);
  }

  const windowsPerFloor = Math.max(4, Math.min(12, Math.round(stats.diameterM * 1.15)));

  for (let f = 0; f < floors; f++) {
    const floorBottomY = -h / 2 + f * FLOOR_HEIGHT_M;
    const floorMidY = floorBottomY + FLOOR_HEIGHT_M * 0.52;

    // Exterior floor divider band
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(
        outerR + 0.045,
        outerR + 0.045,
        0.16,
        36,
        1,
        cutaway,
        hullThetaStart,
        hullThetaLen
      ),
      ribMat
    );
    band.position.y = floorBottomY + 0.08;
    group.add(band);

    // Exterior illuminated porthole windows on each floor
    for (let w = 0; w < windowsPerFloor; w++) {
      const a = ((w + 0.5) / windowsPerFloor) * Math.PI * 2;
      if (cutaway && (a < hullThetaStart + 0.12 || a > hullThetaStart + hullThetaLen - 0.12)) {
        continue;
      }
      const winGroup = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.1), frameMat);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.3, 0.12), windowMat);
      winGroup.add(frame, pane);
      winGroup.position.set(Math.sin(a) * (outerR + 0.01), floorMidY, Math.cos(a) * (outerR + 0.01));
      winGroup.rotation.y = a;
      group.add(winGroup);
    }

    // Detailed Multi-Floor Interior visible in Cutaway Mode!
    if (cutaway) {
      // Deck floor slab
      const deckPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(innerR - 0.03, innerR - 0.03, 0.14, 32),
        deckMat
      );
      deckPlate.position.y = floorBottomY + 0.09;
      group.add(deckPlate);

      // Floor ambient light ring on central shaft
      const lightRing = new THREE.Mesh(
        new THREE.TorusGeometry(Math.min(0.75, innerR * 0.32), 0.04, 8, 24),
        windowMat
      );
      lightRing.rotation.x = Math.PI / 2;
      lightRing.position.y = floorBottomY + FLOOR_HEIGHT_M - 0.25;
      group.add(lightRing);

      // Furnish each floor distinctly (Command/Lab consoles, Crew Quarters bunks, Hydroponics!)
      const furnitureCount = Math.max(3, Math.min(8, Math.round(innerR * 1.4)));
      const furR = innerR * 0.66;
      for (let k = 0; k < furnitureCount; k++) {
        const a = (k / furnitureCount) * Math.PI * 2 + f * 0.5;
        let mesh: THREE.Mesh;
        if (f % 3 === 1) {
          // Hydroponics / ECLSS plant racks
          mesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.45, 0.45), hydroGreenMat);
          mesh.position.set(Math.sin(a) * furR, floorBottomY + 0.88, Math.cos(a) * furR);
        } else if (f % 3 === 2) {
          // Ops / Science workstation consoles
          mesh = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.05, 0.5), consoleMat);
          mesh.position.set(Math.sin(a) * furR, floorBottomY + 0.68, Math.cos(a) * furR);
        } else {
          // Crew sleeping cabin / stowage racks
          mesh = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.65, 0.55), bunkMat);
          mesh.position.set(Math.sin(a) * furR, floorBottomY + 0.98, Math.cos(a) * furR);
        }
        mesh.rotation.y = a;
        group.add(mesh);
      }
    }
  }

  return group;
}

const PLUME_VOL_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float uTime;
  uniform float uNozzleR;
  uniform float uLength;
  uniform float uStartRad;
  uniform float uExpansion;
  uniform float uExpPower;
  uniform float uPinchAmp;
  uniform float uShockFreq;
  uniform float uTurbAmp;

  varying float vAlong;
  varying float vAngle;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    // Geometry spans y in [-1, 0], unit radius around Y axis
    float along = clamp(-position.y, 0.0, 1.0);
    vAlong = along;
    float ang = atan(position.z, position.x);
    vAngle = ang;

    // Physically driven supersonic expansion envelope + standing Prandtl-Meyer Mach wave pinch!
    float baseProfile = uStartRad + pow(along, uExpPower) * uExpansion;
    float wavePhase = along * uShockFreq * 6.2831853;
    float pinch = 1.0 - uPinchAmp * sin(wavePhase) * exp(-along * 1.45) * smoothstep(0.0, 0.06, along);
    float flutter = 1.0 + uTurbAmp * along * along * (
      sin(ang * 3.0 + along * 14.0 - uTime * 22.0) * 0.55 +
      cos(ang * 5.0 - along * 19.0 + uTime * 31.0) * 0.45
    );
    float r = max(0.06, uNozzleR * baseProfile * pinch * flutter);

    vec3 displaced = vec3(position.x * r, -along * uLength, position.z * r);

    // Approximate radial slope for accurate soft volumetric Fresnel shading
    float dr = uNozzleR * uExpPower * pow(max(0.002, along), max(0.1, uExpPower - 1.0)) * uExpansion;
    vec3 localNorm = normalize(vec3(position.x, dr / max(0.5, uLength), position.z));

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * localNorm);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`;

const PLUME_VOL_FRAG = /* glsl */ `
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform float uThrottle;
  uniform float uShockFreq;
  uniform float uShockIntensity;
  uniform float uFlowSpeed;
  uniform float uNoiseScale;
  uniform float uEdgeSoftness;
  uniform float uBrightness;
  uniform float uWaveAmp;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uTailColor;

  varying float vAlong;
  varying float vAngle;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = p * 2.07 + vec2(3.1, 7.4);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    // Seamless cylindrical periodic coordinates so there is ZERO seam along azimuth!
    vec2 flowUv1 = vec2(cos(vAngle) * 1.45 + sin(vAngle) * 0.6, vAlong * uNoiseScale - uTime * uFlowSpeed);
    vec2 flowUv2 = vec2(sin(vAngle) * 2.1 - cos(vAngle) * 0.8, vAlong * (uNoiseScale * 1.75) - uTime * (uFlowSpeed * 1.38));
    float turb = fbm(flowUv1) * 0.62 + fbm(flowUv2) * 0.38;

    // Soft view-dependent volumetric Fresnel falloff (never hard cone walls!)
    float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float fresnel = pow(clamp(ndv, 0.0, 1.0), uEdgeSoftness);

    // Smooth entry right at nozzle throat & organic turbulent tail dissolve
    float entryFade = smoothstep(0.0, 0.045, vAlong);
    float tailFade = pow(clamp(1.0 - vAlong, 0.0, 1.0), 1.35);
    float tailDissolve = smoothstep(0.0, 0.52, (1.0 - vAlong) + (turb - 0.5) * 0.36);

    // Standing Mach compression bright bands inside volumetric core at sea level / mid-atmosphere
    float shockBand = pow(max(0.0, sin(vAlong * uShockFreq * 3.14159265)), 6.0)
      * uShockIntensity * exp(-vAlong * 1.35) * pow(ndv, 1.4);

    // Traveling magnetic RF pulse rings (used by VASIMR!)
    float rfPulse = uWaveAmp > 0.01
      ? pow(max(0.0, sin((vAlong * 5.2 - uTime * (uFlowSpeed * 0.55)) * 3.14159265)), 4.0) * uWaveAmp
      : 0.0;

    // Multi-stop realistic combustion/plasma axial color ramp
    vec3 col = mix(uCoreColor, uMidColor, smoothstep(0.04, 0.36, vAlong));
    col = mix(col, uTailColor, smoothstep(0.32, 0.92, vAlong));
    col += vec3(1.0, 0.97, 0.92) * shockBand * 1.15;
    col += uCoreColor * rfPulse * 0.65;

    float flowMod = 0.72 + 0.54 * turb;
    float alpha = fresnel * entryFade * tailFade * tailDissolve * flowMod * uBrightness * (0.28 + 0.72 * uThrottle);
    alpha += shockBand * 0.62 * uThrottle;
    alpha += rfPulse * 0.24 * fresnel * tailFade * uThrottle;
    alpha = clamp(alpha, 0.0, 0.98);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col * alpha, alpha);
    #include <logdepthbuf_fragment>
  }
`;

const SHOCK_DIAMOND_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vLocalY;
  void main() {
    vLocalY = position.y;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`;

const SHOCK_DIAMOND_FRAG = /* glsl */ `
  precision mediump float;
  #include <logdepthbuf_pars_fragment>
  uniform vec3 uColor;
  uniform vec3 uCoreColor;
  uniform float uOpacity;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vLocalY;
  void main() {
    float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float soft = pow(clamp(ndv, 0.0, 1.0), 1.35);
    float coreHot = smoothstep(0.85, 0.0, abs(vLocalY));
    vec3 col = mix(uColor, uCoreColor, coreHot * 0.75 + soft * 0.25);
    float alpha = soft * (0.35 + 0.65 * coreHot) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col * alpha, alpha);
    #include <logdepthbuf_fragment>
  }
`;

const PLUME_PARTICLE_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.0, -mvPos.z);
    gl_PointSize = clamp((aSize * 640.0) / dist, 2.0, 240.0);
    #include <logdepthbuf_vertex>
  }
`;

const PLUME_PARTICLE_FRAG = /* glsl */ `
  precision mediump float;
  #include <logdepthbuf_pars_fragment>
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    // Slightly elongated soft gaseous filament wisp (less polka-dot, more flowing exhaust!)
    vec2 q = vec2(p.x * 1.28, p.y * 0.88);
    float r2 = dot(q, q);
    if (r2 > 1.0) discard;
    float soft = exp(-r2 * 2.65) * (1.0 - r2);
    float alpha = soft * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * alpha, alpha);
    #include <logdepthbuf_fragment>
  }
`;

function makePlumeVolUniforms(): PlumeVolUniforms {
  return {
    uTime: { value: 0 },
    uThrottle: { value: 0 },
    uNozzleR: { value: 1.0 },
    uLength: { value: 16.0 },
    uStartRad: { value: 0.88 },
    uExpansion: { value: 1.0 },
    uExpPower: { value: 1.2 },
    uPinchAmp: { value: 0.12 },
    uShockFreq: { value: 5.0 },
    uShockIntensity: { value: 0.6 },
    uFlowSpeed: { value: 4.5 },
    uNoiseScale: { value: 5.0 },
    uEdgeSoftness: { value: 1.6 },
    uBrightness: { value: 0.8 },
    uTurbAmp: { value: 0.06 },
    uWaveAmp: { value: 0.0 },
    uCoreColor: { value: new THREE.Color(0xffffff) },
    uMidColor: { value: new THREE.Color(0x88ccff) },
    uTailColor: { value: new THREE.Color(0x4488ff) },
  };
}

let sharedPlumeCylinderGeo: THREE.CylinderGeometry | null = null;
let sharedShockDiamondGeo: THREE.OctahedronGeometry | null = null;

function getPlumeCylinderGeo(): THREE.CylinderGeometry {
  if (!sharedPlumeCylinderGeo) {
    // Open cylinder spanning y = 0 (nozzle exit) down to y = -1 (plume tail) with 48 axial slices for crisp Mach pinches!
    const geo = new THREE.CylinderGeometry(1, 1, 1, 32, 48, true);
    geo.translate(0, -0.5, 0);
    sharedPlumeCylinderGeo = geo;
  }
  return sharedPlumeCylinderGeo;
}

function getShockDiamondGeo(): THREE.OctahedronGeometry {
  if (!sharedShockDiamondGeo) {
    // Classic biconical Mach shock diamond stretched along exhaust axis
    const geo = new THREE.OctahedronGeometry(1.0, 2);
    geo.scale(0.58, 1.0, 0.58);
    sharedShockDiamondGeo = geo;
  }
  return sharedShockDiamondGeo;
}

/**
 * Creates a multi-layer Volumetric + High-Density Particle exhaust plume per engine!
 * Combines:
 *  1) Continuous Fresnel volumetric core jet (deformed live by ambient pressure & Prandtl-Meyer shock waves)
 *  2) Continuous volumetric outer expansion / afterburning mixing envelope
 *  3) Sculpted 3D luminous Mach shock diamonds along the supersonic centerline (sea-level -> mid-atmo)
 *  4) High-density volumetric exhaust wisps, turbulence filaments & combustion sparks (540-780 particles!)
 *  5) Incandescent throat glow + pressure/spec-adaptive dynamic PointLight
 */
function createPlume(
  def: PartDefinition,
  nozzleY: number,
  nozzleR: number,
  uid: string
): PlumeHandle {
  const eng = def.engine!;
  const group = new THREE.Group();
  group.position.y = nozzleY;
  group.visible = false;

  const cylGeo = getPlumeCylinderGeo();
  const coreUniforms = makePlumeVolUniforms();
  const outerUniforms = makePlumeVolUniforms();

  const coreMat = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: PLUME_VOL_VERT,
    fragmentShader: PLUME_VOL_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const outerMat = new THREE.ShaderMaterial({
    uniforms: outerUniforms,
    vertexShader: PLUME_VOL_VERT,
    fragmentShader: PLUME_VOL_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const coreMeshes: THREE.Mesh[] = [];
  const outerMeshes: THREE.Mesh[] = [];

  if (eng.engineClass === 'ion') {
    // 4 crisp nested volumetric Hall-Effect Xenon ion beamlets aligned with the 4 thruster rings!
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const off = nozzleR * 0.52;
      const cm = new THREE.Mesh(cylGeo, coreMat);
      cm.position.set(Math.cos(a) * off, 0, Math.sin(a) * off);
      cm.frustumCulled = false;
      const om = new THREE.Mesh(cylGeo, outerMat);
      om.position.set(Math.cos(a) * off, 0, Math.sin(a) * off);
      om.frustumCulled = false;
      coreMeshes.push(cm);
      outerMeshes.push(om);
      group.add(om, cm);
    }
  } else {
    const cm = new THREE.Mesh(cylGeo, coreMat);
    cm.frustumCulled = false;
    const om = new THREE.Mesh(cylGeo, outerMat);
    om.frustumCulled = false;
    coreMeshes.push(cm);
    outerMeshes.push(om);
    group.add(om, cm);
  }

  // Sculpted 3D Volumetric Standing Mach Shock Diamonds (6 crisp nodes along centerline!)
  const shockGroup = new THREE.Group();
  shockGroup.visible = false;
  const shockMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0x9ee8ff) },
      uCoreColor: { value: new THREE.Color(0xffffff) },
      uOpacity: { value: 0.0 },
    },
    vertexShader: SHOCK_DIAMOND_VERT,
    fragmentShader: SHOCK_DIAMOND_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide,
  });
  const shockMeshes: THREE.Mesh[] = [];
  const dGeo = getShockDiamondGeo();
  for (let i = 0; i < 6; i++) {
    const dm = new THREE.Mesh(dGeo, shockMat);
    dm.frustumCulled = false;
    shockGroup.add(dm);
    shockMeshes.push(dm);
  }
  group.add(shockGroup);

  // High-Density Volumetric Flow Wisps, Sparks & Plasma Filaments (NOT sparse dots!)
  const particleCount =
    eng.engineClass === 'gas-ntr'
      ? 720
      : eng.engineClass === 'chemical'
      ? 680
      : eng.engineClass === 'solid-ntr'
      ? 560
      : eng.engineClass === 'vasimr'
      ? 540
      : 380;

  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  const alphas = new Float32Array(particleCount);
  const ages = new Float32Array(particleCount);
  const seeds = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    ages[i] = i / particleCount;
    seeds[i * 3] = Math.random(); // radial fraction
    seeds[i * 3 + 1] = Math.random() * Math.PI * 2; // azimuth angle
    seeds[i * 3 + 2] = Math.random(); // turbulence/spark selector
    sizes[i] = 1.0;
    alphas[i] = 0.0;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));

  const mat = new THREE.ShaderMaterial({
    vertexShader: PLUME_PARTICLE_VERT,
    fragmentShader: PLUME_PARTICLE_FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  // Compact incandescent throat glow disc right at nozzle exit plane
  const glowColor =
    eng.engineClass === 'chemical'
      ? 0xffe4b8
      : eng.engineClass === 'gas-ntr'
      ? 0x9cfaff
      : eng.engineClass === 'vasimr'
      ? 0xe8b0ff
      : eng.engineClass === 'ion'
      ? 0x52f2ff
      : 0xe6f8ff;
  const throatGlow = new THREE.Mesh(
    new THREE.SphereGeometry(nozzleR * 0.78, 16, 12),
    new THREE.MeshBasicMaterial({
      color: glowColor,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  throatGlow.scale.set(1.0, 0.42, 1.0);
  throatGlow.position.y = -0.14;

  const lightHex =
    eng.engineClass === 'chemical'
      ? 0xffb46b
      : eng.engineClass === 'gas-ntr'
      ? 0x4df4ff
      : eng.engineClass === 'vasimr'
      ? 0xb866ff
      : eng.engineClass === 'ion'
      ? 0x2ae0ff
      : 0x9ce2ff;
  const light = new THREE.PointLight(lightHex, 0, eng.engineClass === 'gas-ntr' ? 68 : 48);
  light.position.y = -2.6;

  group.add(points, throatGlow, light);

  return {
    group,
    engineClass: eng.engineClass,
    coreMeshes,
    outerMeshes,
    coreUniforms,
    outerUniforms,
    shockGroup,
    shockMeshes,
    shockMat,
    points,
    positions,
    colors,
    sizes,
    alphas,
    ages,
    seeds,
    particleCount,
    nozzleR,
    throatGlow,
    light,
    defId: def.id,
    uid,
  };
}

/**
 * Builds a single instance (one symmetry copy) of any spacecraft part from the catalog.
 */
export function buildPartUnitMesh(
  def: PartDefinition,
  inst: PartInstance,
  cutaway: boolean,
  mirrorZ = false
): BuiltPartHandles {
  const tex = getProceduralTextures();
  const group = new THREE.Group();
  const radiatorMaterials: THREE.MeshStandardMaterial[] = [];
  const tpsMaterials: THREE.MeshStandardMaterial[] = [];
  const plumeGroups: BuiltPartHandles['plumeGroups'] = [];
  const solarPivots: THREE.Object3D[] = [];
  const solarRigs: SolarPanelRig[] = [];
  const radiatorRigs: RadiatorRig[] = [];
  const landingLegs: LandingLegRig[] = [];
  const parachutes: ParachuteRig[] = [];
  const rcsBlocks: RcsBlockRig[] = [];
  const engineGimbals: EngineGimbalRig[] = [];

  const r = def.diameter / 2;
  const h = def.height;

  const whiteHull = makeMat({
    color: 0xdce4ee,
    map: tex.hullPanel,
    metalness: 0.35,
    roughness: 0.42,
  });
  const darkMetal = makeMat({ color: 0x2b3340, metalness: 0.78, roughness: 0.32 });
  const titaniumMat = makeMat({ color: 0x798699, metalness: 0.72, roughness: 0.36 });
  const goldMliMat = makeMat({
    color: 0xe6b93e,
    map: tex.goldFoil,
    metalness: 0.82,
    roughness: 0.28,
  });
  const copperMat = makeMat({ color: 0xc97b45, metalness: 0.85, roughness: 0.25 });

  switch (def.meshStyle) {
    case 'custom-habitat': {
      const habMesh = buildCustomHabitat(inst.habConfig ?? DEFAULT_HAB_CONFIG, cutaway);
      group.add(habMesh);
      break;
    }

    case 'command-bridge': {
      // Tapered armored aerospace command nosecone + docking ring + flush cockpit windows + bolted HGA dish
      const baseH = h * 0.65;
      const baseCenterY = -h * 0.175;
      const baseRTop = r * 0.72;
      const baseRBot = r;
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(baseRTop, baseRBot, baseH, 32),
        whiteHull
      );
      base.position.y = baseCenterY;
      group.add(base);

      const noseH = h * 0.35;
      const noseCenterY = h * 0.325;
      const noseRTop = r * 0.34;
      const noseRBot = r * 0.72;
      const nose = new THREE.Mesh(
        new THREE.CylinderGeometry(noseRTop, noseRBot, noseH, 32),
        darkMetal
      );
      nose.position.y = noseCenterY;
      group.add(nose);

      // Structural separation seam collar between lower hull and upper nosecap
      const seamCollar = new THREE.Mesh(
        new THREE.TorusGeometry(baseRTop + 0.015, 0.045, 10, 32),
        titaniumMat
      );
      seamCollar.rotation.x = Math.PI / 2;
      seamCollar.position.y = baseCenterY + baseH / 2;
      group.add(seamCollar);

      // Forward docking ring seated flush on nose top
      const dock = new THREE.Mesh(
        new THREE.TorusGeometry(noseRTop * 0.92, 0.075, 10, 28),
        titaniumMat
      );
      dock.rotation.x = Math.PI / 2;
      dock.position.y = h * 0.5 - 0.02;
      group.add(dock);

      // Flush recessed armored bridge viewports matched to exact conical hull radius & slope!
      const glassMat = makeMat({
        color: 0x72e2ff,
        emissive: 0x2fb8ff,
        emissiveIntensity: 1.15,
        metalness: 0.2,
        roughness: 0.12,
      });
      const bezelMat = makeMat({ color: 0x1d2532, metalness: 0.8, roughness: 0.3 });

      const baseSlope = Math.atan2(baseRBot - baseRTop, baseH);
      const winY = -0.32;
      const uWin = (winY - (baseCenterY - baseH / 2)) / baseH;
      const hullRAtWin = baseRBot * (1 - uWin) + baseRTop * uWin;

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const winPivot = new THREE.Group();
        winPivot.rotation.y = a;

        // Sink window mount slightly inward along radial +Z so bezel edges stay 100% flush with curved hull
        const winMount = new THREE.Group();
        winMount.position.set(0, winY, hullRAtWin - 0.032);
        winMount.rotation.x = -baseSlope;

        const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.29, 0.14), bezelMat);
        bezel.position.z = -0.02;
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.19, 0.04), glassMat);
        pane.position.z = 0.036;

        winMount.add(bezel, pane);
        winPivot.add(winMount);
        group.add(winPivot);
      }

      // High-Gain Communications Antenna Rig firmly bolted into the nosecone hull!
      const noseSlope = Math.atan2(noseRBot - noseRTop, noseH);
      const mountY = noseCenterY - 0.04;
      const uMount = (mountY - (noseCenterY - noseH / 2)) / noseH;
      const noseRAtMount = noseRBot * (1 - uMount) + noseRTop * uMount;

      const antennaRig = new THREE.Group();
      antennaRig.position.set(noseRAtMount - 0.05, mountY, 0);
      // Local +X points radially outward perpendicular to the tapered nosecone surface
      antennaRig.rotation.z = noseSlope * 0.65;

      // Sturdy hull mounting flange embedded solidly into nose hull
      const flange = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.22, 0.22, 16),
        titaniumMat
      );
      flange.rotation.z = Math.PI / 2;
      flange.position.x = 0.04;
      antennaRig.add(flange);

      // Mast extending directly from flange to gimbal joint
      const mastLen = 0.64;
      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.06, mastLen, 10),
        titaniumMat
      );
      mast.rotation.z = Math.PI / 2;
      mast.position.x = 0.08 + mastLen / 2;
      antennaRig.add(mast);

      // Dual-axis gimbal sphere right at the exact tip of the mast
      const tipX = 0.08 + mastLen;
      const gimbal = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), darkMetal);
      gimbal.position.set(tipX, 0, 0);
      antennaRig.add(gimbal);

      // Concave parabolic reflector dish mounted directly onto the gimbal!
      const dishHolder = new THREE.Group();
      dishHolder.position.set(tipX, 0, 0);
      dishHolder.rotation.z = -0.35;

      const dishProfile: THREE.Vector2[] = [];
      for (let s = 0; s <= 10; s++) {
        const t = s / 10;
        const rad = t * 0.44;
        const depth = t * t * 0.14;
        dishProfile.push(new THREE.Vector2(rad, depth));
      }
      const dishGeo = new THREE.LatheGeometry(dishProfile, 24);
      const dish = new THREE.Mesh(
        dishGeo,
        makeMat({
          color: 0xdce4ee,
          metalness: 0.48,
          roughness: 0.32,
          side: THREE.DoubleSide,
        })
      );
      // Orient parabolic concavity along +X outward
      dish.rotation.z = -Math.PI / 2;
      dish.position.x = 0.04;
      dishHolder.add(dish);

      // Central receiver feed horn attached cleanly to dish apex
      const hornStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.03, 0.26, 8),
        darkMetal
      );
      hornStem.rotation.z = Math.PI / 2;
      hornStem.position.x = 0.17;
      const hornTip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.025, 0.08, 10), copperMat);
      hornTip.rotation.z = Math.PI / 2;
      hornTip.position.x = 0.31;
      dishHolder.add(hornStem, hornTip);

      antennaRig.add(dishHolder);
      group.add(antennaRig);
      break;
    }

    case 'docking-hub': {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.88, r * 0.88, h, 24), whiteHull);
      group.add(core);
      // 4 radial docking airlock ports
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const port = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.82, 0.55, 18), darkMetal);
        port.rotation.z = Math.PI / 2;
        port.rotation.y = a;
        port.position.set(Math.cos(a) * (r * 0.92), 0, Math.sin(a) * (r * 0.92));
        group.add(port);
      }
      // Structural top/bottom flanges
      for (const s of [1, -1]) {
        const fl = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.96, r * 0.96, 0.2, 24),
          titaniumMat
        );
        fl.position.y = s * (h / 2 - 0.1);
        group.add(fl);
      }
      break;
    }

    case 'tank-lh2': {
      // Gold MLI cryogenic domes + external composite cage rings
      const cylH = h * 0.68;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, cylH, 32), goldMliMat);
      group.add(body);
      for (const s of [1, -1]) {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, s > 0 ? 0 : Math.PI / 2, Math.PI / 2),
          goldMliMat
        );
        dome.scale.y = (h * 0.16) / r;
        dome.position.y = s * (cylH / 2);
        group.add(dome);

        const skirt = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.85, r * 0.98, h * 0.16, 24, 1, true),
          whiteHull
        );
        skirt.position.y = s * (h / 2 - h * 0.08);
        if (s < 0) skirt.rotation.x = Math.PI;
        group.add(skirt);
      }
      // Cryo feedline pipes & structural bands
      for (let i = -1; i <= 1; i++) {
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(r + 0.03, 0.06, 8, 32),
          darkMetal
        );
        band.rotation.x = Math.PI / 2;
        band.position.y = i * (cylH * 0.35);
        group.add(band);
      }
      for (let p = 0; p < 2; p++) {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, h * 0.92, 10), titaniumMat);
        pipe.position.set(p === 0 ? r + 0.08 : -(r + 0.08), 0, 0);
        group.add(pipe);
      }
      break;
    }

    case 'tank-methalox': {
      // Stainless / polished alloy cryo tank with black composite stringers
      const stainless = makeMat({
        color: 0xcbd5e2,
        map: tex.hullPanel,
        metalness: 0.78,
        roughness: 0.26,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h - 0.3, 36), stainless);
      group.add(cyl);
      for (const s of [1, -1]) {
        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.95, r * 1.02, 0.22, 32),
          darkMetal
        );
        ring.position.y = s * (h / 2 - 0.11);
        group.add(ring);
      }
      // Orange-amber Methalox identification stripe
      const stripe = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.36, 32),
        makeMat({ color: 0xe88d25, roughness: 0.4, metalness: 0.2 })
      );
      stripe.position.y = h * 0.24;
      group.add(stripe);
      break;
    }

    case 'tank-argon': {
      // Purple-accented cryogenic Argon tank with twin pressure manifolds
      const argonShell = makeMat({
        color: 0xbcc7dc,
        map: tex.hullPanel,
        metalness: 0.55,
        roughness: 0.35,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.94, r * 0.94, h - 0.35, 28), argonShell);
      group.add(cyl);
      const stripe = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.95, r * 0.95, 0.34, 28),
        makeMat({ color: 0x7c5cff, emissive: 0x2c1a70, emissiveIntensity: 0.35, roughness: 0.4 })
      );
      group.add(stripe);
      for (const s of [1, -1]) {
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.84, r * 0.96, 0.22, 24),
          darkMetal
        );
        cap.position.y = s * (h / 2 - 0.11);
        group.add(cap);
      }
      break;
    }

    case 'tank-xenon': {
      // Open titanium cage holding 6 spherical high-pressure supercritical Xenon bottles
      const cageMat = titaniumMat;
      for (const s of [1, -1]) {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 0.92, 0.22, 24), darkMetal);
        plate.position.y = s * (h / 2 - 0.11);
        group.add(plate);
      }
      const sphereMat = makeMat({ color: 0x3ecfa0, metalness: 0.55, roughness: 0.3 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sp = new THREE.Mesh(new THREE.SphereGeometry(r * 0.42, 18, 14), sphereMat);
        sp.position.set(Math.cos(a) * r * 0.54, 0, Math.sin(a) * r * 0.54);
        group.add(sp);
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, h - 0.2, 8), cageMat);
        strut.position.set(Math.cos(a + 0.52) * r * 0.88, 0, Math.sin(a + 0.52) * r * 0.88);
        group.add(strut);
      }
      break;
    }

    case 'engine-solid-ntr': {
      // Upper mount collar + Nuclear reactor drum with control actuator pods + bell nozzle
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r * 0.65, h * 0.18, 24), darkMetal);
      mount.position.y = h * 0.41;
      group.add(mount);

      const reactorDrum = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.52, r * 0.48, h * 0.38, 24),
        makeMat({ color: 0x4b5566, metalness: 0.8, roughness: 0.32 })
      );
      reactorDrum.position.y = h * 0.14;
      group.add(reactorDrum);

      // Control drum actuators & hazard band
      const hazBand = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.54, r * 0.54, 0.26, 24),
        makeMat({ map: tex.hazardStripe, roughness: 0.45, metalness: 0.2 })
      );
      hazBand.position.y = h * 0.26;
      group.add(hazBand);

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, h * 0.32, 10), titaniumMat);
        pod.position.set(Math.cos(a) * r * 0.56, h * 0.14, Math.sin(a) * r * 0.56);
        group.add(pod);
      }

      // High-expansion carbon-carbon Rao parabolic nozzle bell
      const bellH = h * 0.48;
      const nozzle = new THREE.Mesh(
        createParabolicBellGeometry(r * 0.22, r * 0.74, bellH, 36, 20),
        makeMat({ color: 0x262a33, metalness: 0.86, roughness: 0.32, side: THREE.DoubleSide })
      );
      nozzle.position.y = -h * 0.26;
      group.add(nozzle);

      // Regenerative exit reinforcement ring
      const lipRing = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.74, 0.045, 8, 36),
        titaniumMat
      );
      lipRing.rotation.x = Math.PI / 2;
      lipRing.position.y = -h * 0.5;
      group.add(lipRing);

      // Glowing throat interior
      const throat = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.22, 20),
        makeMat({ color: 0x8ad8ff, emissive: 0x3fb2ff, emissiveIntensity: 1.2, side: THREE.DoubleSide })
      );
      throat.rotation.x = Math.PI / 2;
      throat.position.y = -h * 0.09;
      group.add(throat);

      const plume = createPlume(def, -h * 0.5, r * 0.7, inst.uid);
      group.add(plume.group);
      plumeGroups.push(plume);
      break;
    }

    case 'engine-gas-ntr': {
      // Closed-cycle Nuclear Lightbulb Gas-Core NTR: massive glowing cyan quartz plasma-vortex chamber!
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r * 0.78, h * 0.15, 28), darkMetal);
      mount.position.y = h * 0.425;
      group.add(mount);

      // 7 glowing quartz-encased uranium plasma tubes inside armored cage
      const plasmaGlow = makeMat({
        color: 0xaef8ff,
        emissive: 0x3cecff,
        emissiveIntensity: 1.9,
        roughness: 0.15,
        metalness: 0.1,
      });
      const coreCenter = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.26, r * 0.26, h * 0.38, 18), plasmaGlow);
      coreCenter.position.y = h * 0.15;
      group.add(coreCenter);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.18, r * 0.18, h * 0.36, 14), plasmaGlow);
        tube.position.set(Math.cos(a) * r * 0.48, h * 0.15, Math.sin(a) * r * 0.48);
        group.add(tube);

        // External coolant armor rib
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.24, h * 0.44, 0.38), titaniumMat);
        rib.position.set(Math.cos(a + Math.PI / 6) * r * 0.74, h * 0.15, Math.sin(a + Math.PI / 6) * r * 0.74);
        rib.rotation.y = -(a + Math.PI / 6);
        group.add(rib);
      }

      // Containment torus rings
      for (const ry of [h * 0.34, h * 0.15, -h * 0.04]) {
        const tor = new THREE.Mesh(new THREE.TorusGeometry(r * 0.76, 0.16, 10, 32), darkMetal);
        tor.rotation.x = Math.PI / 2;
        tor.position.y = ry;
        group.add(tor);
      }

      // Huge superconducting/regenerative Rao parabolic bell nozzle
      const gasBellH = h * 0.48;
      const bell = new THREE.Mesh(
        createParabolicBellGeometry(r * 0.36, r * 0.96, gasBellH, 42, 22),
        makeMat({ color: 0x353d4d, metalness: 0.86, roughness: 0.26, side: THREE.DoubleSide })
      );
      bell.position.y = -h * 0.26;
      group.add(bell);

      // Regenerative manifold bands along the parabolic contour
      for (const uBand of [0.35, 0.7, 0.98]) {
        const omt = 1 - uBand;
        const bRad = evalParabolicBellRadius(uBand, r * 0.36, r * 0.96);
        const yTh = -h * 0.26 + gasBellH * 0.36;
        const yEx = -h * 0.5;
        const yMid = yTh + (yEx - yTh) * 0.32;
        const bY = omt * omt * yTh + 2 * omt * uBand * yMid + uBand * uBand * yEx;
        const band = new THREE.Mesh(new THREE.TorusGeometry(bRad + 0.02, 0.055, 8, 40), titaniumMat);
        band.rotation.x = Math.PI / 2;
        band.position.y = bY;
        group.add(band);
      }

      // Bright cyan plasma throat glow inside bell
      const gasThroat = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.36, 24),
        plasmaGlow
      );
      gasThroat.rotation.x = Math.PI / 2;
      gasThroat.position.y = -h * 0.09;
      group.add(gasThroat);

      const plume = createPlume(def, -h * 0.5, r * 0.9, inst.uid);
      group.add(plume.group);
      plumeGroups.push(plume);
      break;
    }

    case 'engine-vasimr': {
      // VX-2000 VASIMR: Open frame + 3 copper superconducting solenoid magnets + glowing violet plasma core!
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r * 0.6, h * 0.16, 20), darkMetal);
      mount.position.y = h * 0.42;
      group.add(mount);

      // Central quartz/ceramic plasma acceleration tube
      const plasmaMat = makeMat({
        color: 0xc299ff,
        emissive: 0x8f4dff,
        emissiveIntensity: 1.55,
        roughness: 0.2,
      });
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.26, r * 0.34, h * 0.72, 20), plasmaMat);
      tube.position.y = -h * 0.02;
      group.add(tube);

      // 3 Superconducting Copper/Cryo Magnet Coils (Helicon, ICRH, Magnetic Nozzle)
      const coilY = [h * 0.2, -h * 0.04, -h * 0.32];
      const coilR = [r * 0.56, r * 0.68, r * 0.76];
      coilY.forEach((cy, idx) => {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(coilR[idx], 0.16, 12, 28), copperMat);
        coil.rotation.x = Math.PI / 2;
        coil.position.y = cy;
        group.add(coil);

        const casing = new THREE.Mesh(
          new THREE.CylinderGeometry(coilR[idx] + 0.12, coilR[idx] + 0.12, 0.2, 24, 1, true),
          titaniumMat
        );
        casing.position.y = cy;
        group.add(casing);
      });

      // 4 structural longitudinal rails
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, h * 0.78, 8), darkMetal);
        rail.position.set(Math.cos(a) * r * 0.74, -h * 0.04, Math.sin(a) * r * 0.74);
        group.add(rail);
      }

      const plume = createPlume(def, -h * 0.48, r * 0.52, inst.uid);
      group.add(plume.group);
      plumeGroups.push(plume);
      break;
    }

    case 'engine-ion': {
      // Quad Nested Hall-Effect Ion Thruster Cluster
      const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r * 0.85, h * 0.35, 24), darkMetal);
      base.position.y = h * 0.32;
      group.add(base);

      const ionGlow = makeMat({
        color: 0x62f0ff,
        emissive: 0x1ac8ff,
        emissiveIntensity: 1.7,
        roughness: 0.2,
      });

      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const housing = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.34, r * 0.36, h * 0.48, 20),
          titaniumMat
        );
        housing.position.set(Math.cos(a) * r * 0.46, -h * 0.08, Math.sin(a) * r * 0.46);
        group.add(housing);

        const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.24, 0.07, 10, 22), ionGlow);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(Math.cos(a) * r * 0.46, -h * 0.33, Math.sin(a) * r * 0.46);
        group.add(ring);
      }

      const plume = createPlume(def, -h * 0.38, r * 0.72, inst.uid);
      group.add(plume.group);
      plumeGroups.push(plume);
      break;
    }

    case 'engine-methalox': {
      // Vacuum-optimized Methalox (Raptor-V): dense turbopump powerhead + 15° TVC gimbaled parabolic bell!
      const powerhead = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.44, h * 0.26, 24), titaniumMat);
      powerhead.position.y = h * 0.37;
      group.add(powerhead);

      // Turbopump manifold spheres, preburners & gimbal mount collar
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, h * 0.22, 12), darkMetal);
        pump.position.set(Math.cos(a) * r * 0.48, h * 0.33, Math.sin(a) * r * 0.48);
        group.add(pump);
      }
      const gimbalRing = new THREE.Mesh(new THREE.TorusGeometry(r * 0.34, 0.09, 10, 28), darkMetal);
      gimbalRing.rotation.x = Math.PI / 2;
      gimbalRing.position.y = h * 0.21;
      group.add(gimbalRing);

      // Dual angled hydraulic TVC gimbal actuator cylinders on the powerhead frame
      const actuatorMat = makeMat({ color: 0xcbd5e2, metalness: 0.9, roughness: 0.2 });
      for (const ang of [Math.PI * 0.25, Math.PI * 0.75]) {
        const act = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, h * 0.28, 10), actuatorMat);
        act.position.set(Math.cos(ang) * r * 0.46, h * 0.16, Math.sin(ang) * r * 0.46);
        act.rotation.z = Math.cos(ang) * 0.32;
        act.rotation.x = -Math.sin(ang) * 0.32;
        group.add(act);
      }

      // Gimbal pivot centered at the supersonic throat (y = +h * 0.21) for ±15° thrust vectoring!
      const gimbalPivot = new THREE.Group();
      gimbalPivot.position.y = h * 0.21;
      group.add(gimbalPivot);

      const bellH = h * 0.74;
      const throatR = r * 0.24;
      const exitR = r * 0.94;
      // Position bell so its throat (local +0.36*bellH) sits right near the gimbal pivot and exit hits -h*0.50
      const bellCenterY = -h * 0.71 + bellH * 0.5;
      const bell = new THREE.Mesh(
        createParabolicBellGeometry(throatR, exitR, bellH, 44, 24),
        makeMat({ color: 0x5c6678, metalness: 0.84, roughness: 0.28, side: THREE.DoubleSide })
      );
      bell.position.y = bellCenterY;
      gimbalPivot.add(bell);

      // Inner combustion chamber / throat glow
      const throatDisc = new THREE.Mesh(
        new THREE.CircleGeometry(throatR * 0.96, 22),
        makeMat({ color: 0xffd2a1, emissive: 0xff7a2e, emissiveIntensity: 0.9, side: THREE.DoubleSide })
      );
      throatDisc.rotation.x = Math.PI / 2;
      throatDisc.position.y = bellCenterY + bellH * 0.36;
      gimbalPivot.add(throatDisc);

      // Stiffening regenerative hoops fitted flush onto the Rao parabolic contour
      const yTh = bellCenterY + bellH * 0.36;
      const yEx = bellCenterY - bellH * 0.5;
      const yMid = yTh + (yEx - yTh) * 0.32;
      for (const uBand of [0.22, 0.48, 0.74, 0.985]) {
        const omt = 1 - uBand;
        const rr = evalParabolicBellRadius(uBand, throatR, exitR);
        const yy = omt * omt * yTh + 2 * omt * uBand * yMid + uBand * uBand * yEx;
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(rr + 0.015, 0.048, 8, 40), titaniumMat);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.y = yy;
        gimbalPivot.add(hoop);
      }

      // Mount exhaust plume directly inside gimbalPivot so the jet deflects ±15° with the nozzle bell!
      const plume = createPlume(def, yEx, r * 0.9, inst.uid);
      gimbalPivot.add(plume.group);
      plumeGroups.push(plume);

      engineGimbals.push({
        uid: inst.uid,
        defId: def.id,
        pivot: gimbalPivot,
        maxGimbalRad: THREE.MathUtils.degToRad(def.engine?.gimbalDeg ?? 15),
        currentPitchRad: 0,
        currentYawRad: 0,
      });
      break;
    }

    case 'solar-wing': {
      // Articulated gimbal root + armored stowage canister -> retractable photovoltaic wing along +X!
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.52, 14), darkMetal);
      mount.rotation.z = Math.PI / 2;
      mount.position.x = 0.24;
      group.add(mount);

      const canister = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.44, 1.32), whiteHull);
      canister.position.x = 0.62;
      group.add(canister);

      const canisterCap = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.38, 1.24), darkMetal);
      canisterCap.position.x = 0.9;
      group.add(canisterCap);

      const pivot = new THREE.Group();
      pivot.position.x = 0.88;
      group.add(pivot);
      solarPivots.push(pivot);

      const extendGroup = new THREE.Group();
      pivot.add(extendGroup);

      const wingLen = 13.5;
      const wingW = 3.2;
      const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, wingLen, 10), titaniumMat);
      boom.rotation.z = Math.PI / 2;
      boom.position.x = wingLen / 2;
      extendGroup.add(boom);

      const solTex = tex.solarCell.clone();
      solTex.needsUpdate = true;
      solTex.repeat.set(5, 2);
      const panelMat = makeMat({
        map: solTex,
        color: 0x2a54a8,
        metalness: 0.68,
        roughness: 0.22,
      });

      for (const zOff of [-wingW * 0.54, wingW * 0.54]) {
        const blanket = new THREE.Mesh(new THREE.BoxGeometry(wingLen - 0.6, 0.04, wingW * 0.92), panelMat);
        blanket.position.set(wingLen / 2 + 0.2, 0, zOff);
        extendGroup.add(blanket);
      }

      solarRigs.push({
        uid: inst.uid,
        pivot,
        extendGroup,
        deployFrac: 1,
      });
      break;
    }

    case 'rtg-pod': {
      // Standoff boom + finned Pu-238 RTG cylinder
      const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 10), titaniumMat);
      boom.rotation.z = Math.PI / 2;
      boom.position.x = 1.1;
      group.add(boom);

      const rtgMat = makeMat({
        color: 0x303640,
        emissive: 0x551806,
        emissiveIntensity: 0.55,
        metalness: 0.72,
        roughness: 0.4,
      });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.5, 14), rtgMat);
      body.rotation.z = Math.PI / 2;
      body.position.x = 2.6;
      group.add(body);

      // 8 radial cooling fins on RTG
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.04, 0.36), rtgMat);
        fin.position.set(2.6, Math.sin(a) * 0.35, Math.cos(a) * 0.35);
        fin.rotation.x = -a;
        group.add(fin);
      }
      break;
    }

    case 'reactor-mw':
    case 'reactor-giga': {
      const isGiga = def.meshStyle === 'reactor-giga';
      const coreMat = makeMat({
        color: isGiga ? 0x3b4454 : 0x525d70,
        metalness: 0.82,
        roughness: 0.28,
      });
      const core = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.76, h * 0.78, 24), coreMat);
      group.add(core);

      // Top & bottom structural couplings
      for (const s of [1, -1]) {
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(r * 0.88, r * 0.88, h * 0.12, 24),
          darkMetal
        );
        cap.position.y = s * (h / 2 - h * 0.06);
        group.add(cap);
      }

      // Radiation hazard collar
      const haz = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.79, r * 0.79, 0.32, 24),
        makeMat({ map: tex.hazardStripe, roughness: 0.4, metalness: 0.2 })
      );
      haz.position.y = h * 0.28;
      group.add(haz);

      // Glowing Cherenkov / heat-exchanger telemetry slits & Brayton turbine pods
      const slitMat = makeMat({
        color: isGiga ? 0xffae42 : 0x4fd9ff,
        emissive: isGiga ? 0xff6b1a : 0x1ca4ff,
        emissiveIntensity: 1.4,
      });
      const count = isGiga ? 8 : 6;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const loop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, h * 0.65, 10), titaniumMat);
        loop.position.set(Math.cos(a) * r * 0.86, 0, Math.sin(a) * r * 0.86);
        group.add(loop);

        const slit = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 0.45, 0.08), slitMat);
        slit.position.set(Math.cos(a + Math.PI / count) * r * 0.74, -0.1, Math.sin(a + Math.PI / count) * r * 0.74);
        slit.rotation.y = -(a + Math.PI / count);
        group.add(slit);
      }
      break;
    }

    case 'battery-ring': {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), darkMetal);
      group.add(ring);
      const cellMat = makeMat({
        color: 0x35c9ff,
        emissive: 0x0e6b9c,
        emissiveIntensity: 0.7,
        metalness: 0.4,
        roughness: 0.3,
      });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const cell = new THREE.Mesh(new THREE.BoxGeometry(0.55, h * 0.56, 0.15), cellMat);
        cell.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
        cell.rotation.y = a;
        group.add(cell);
      }
      break;
    }

    case 'rad-compact':
    case 'rad-med':
    case 'rad-large': {
      // Radiator wings extending outward along +X, with dynamic emissive material for thermal glow!
      const isLarge = def.meshStyle === 'rad-large';
      const isMed = def.meshStyle === 'rad-med';
      const wingLen = isLarge ? 15.5 : isMed ? 10.5 : 5.4;
      const wingHeight = isLarge ? 4.4 : isMed ? 3.0 : 1.7;

      const radTex = tex.radiatorRibs.clone();
      radTex.needsUpdate = true;
      radTex.repeat.set(isLarge ? 6 : 4, isLarge ? 3 : 2);

      const radMat = makeMat({
        color: isLarge ? 0x333842 : isMed ? 0x454e5d : 0xb8c5d6,
        map: radTex,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 1.0,
        metalness: 0.58,
        roughness: 0.48,
      });
      radiatorMaterials.push(radMat);

      // Deployment hub & armored stowage housing
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.62, 12), darkMetal);
      hub.rotation.z = Math.PI / 2;
      hub.position.x = 0.3;
      group.add(hub);

      const stowBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, Math.min(2.2, wingHeight * 0.56), 0.44),
        whiteHull
      );
      stowBox.position.x = 0.62;
      group.add(stowBox);

      const extendGroup = new THREE.Group();
      extendGroup.position.x = 0.72;
      group.add(extendGroup);

      const headerPipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, wingLen + 0.4, 10),
        titaniumMat
      );
      headerPipe.rotation.z = Math.PI / 2;
      headerPipe.position.x = wingLen / 2 + 0.1;
      extendGroup.add(headerPipe);

      // Segmented radiator panels (accordion-retractable leaves along the coolant manifold)
      const segments = isLarge ? 4 : isMed ? 3 : 2;
      const segLen = (wingLen - 0.5) / segments;
      for (let s = 0; s < segments; s++) {
        const px = 0.25 + (s + 0.5) * segLen;
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(segLen - 0.14, wingHeight, 0.065),
          radMat
        );
        panel.position.set(px, 0, 0);
        extendGroup.add(panel);

        // Edge stiffener frame
        const brace = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, wingHeight + 0.15, 0.12),
          darkMetal
        );
        brace.position.set(px + segLen * 0.5 - 0.05, 0, 0);
        extendGroup.add(brace);
      }

      radiatorRigs.push({
        uid: inst.uid,
        extendGroup,
        deployFrac: 1,
      });
      break;
    }

    case 'aerobrake-shield': {
      // Seamless one-piece HIAD Carbon-Phenolic / SiC Ceramic Aerobrake Heat Shield!
      const tpsTex = tex.tpsTiles.clone();
      tpsTex.needsUpdate = true;
      tpsTex.repeat.set(8, 3);
      const tpsMat = makeMat({
        color: 0xdce4f0,
        map: tpsTex,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 1.0,
        metalness: 0.24,
        roughness: 0.54,
      });
      tpsMaterials.push(tpsMat);

      // Build a single continuous watertight blunt-cone aeroshell profile (LatheGeometry)
      // spanning y ∈ [-0.50*h, +0.46*h] so there are ZERO detached or floating pieces!
      const yRimBot = -h * 0.34;
      const yRimMid = -h * 0.22;
      const yRimTop = -h * 0.11;
      const rRimTop = r * 0.985;
      const rJoin = r * 0.54;
      const yJoin = h * 0.24;

      // Tangent-continuous spherical stagnation dome capping the conical flare seamlessly
      const flareDy = yJoin - yRimTop;
      const flareDr = rRimTop - rJoin;
      const alpha = Math.atan2(flareDy, flareDr);
      const rDome = rJoin / Math.sin(alpha);
      const yDomeCenter = yJoin - rDome * Math.cos(alpha);
      const yApex = yDomeCenter + rDome;

      const profile: THREE.Vector2[] = [
        // Aft inner bulkhead recess (mates directly onto aft hub)
        new THREE.Vector2(r * 0.36, -h * 0.44),
        new THREE.Vector2(r * 0.84, -h * 0.39),
        // Rounded inflatable outer shoulder lip
        new THREE.Vector2(r * 0.96, yRimBot),
        new THREE.Vector2(r * 1.0, yRimMid),
        new THREE.Vector2(rRimTop, yRimTop),
        // Smooth flared conical ceramic heat-shield face
        new THREE.Vector2(rRimTop + (rJoin - rRimTop) * 0.33, yRimTop + flareDy * 0.33),
        new THREE.Vector2(rRimTop + (rJoin - rRimTop) * 0.67, yRimTop + flareDy * 0.67),
        new THREE.Vector2(rJoin, yJoin),
      ];

      // Blunt spherical forward nose dome (C¹-continuous with flare up to apex at r = 0)
      const domeSegs = 10;
      for (let i = 1; i <= domeSegs; i++) {
        const theta = alpha * (1 - i / domeSegs);
        profile.push(
          new THREE.Vector2(
            i === domeSegs ? 0 : rDome * Math.sin(theta),
            yDomeCenter + rDome * Math.cos(theta)
          )
        );
      }

      const aeroshell = new THREE.Mesh(new THREE.LatheGeometry(profile, 44), tpsMat);
      group.add(aeroshell);

      // Flush reinforced silicon-carbide stagnation nose button ring at apex
      const noseRing = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.24, 0.045, 8, 28),
        darkMetal
      );
      noseRing.rotation.x = Math.PI / 2;
      const thetaRing = Math.asin(Math.min(0.95, (r * 0.24) / rDome));
      noseRing.position.y = yDomeCenter + rDome * Math.cos(thetaRing) - 0.01;
      group.add(noseRing);

      // Subtle concentric inflatable HIAD structural torus ridges flush on the conical skirt
      for (const u of [0.28, 0.64]) {
        const rr = rRimTop + (rJoin - rRimTop) * u;
        const yy = yRimTop + flareDy * u;
        const rib = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.055, 8, 40), tpsMat);
        rib.rotation.x = Math.PI / 2;
        rib.position.y = yy - 0.02;
        group.add(rib);
      }

      // Outer golden-titanium thermal perimeter rim seal seated right on the rounded rim
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(r * 0.992, 0.105, 10, 44),
        goldMliMat
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = yRimMid;
      group.add(rim);

      // Flush aft structural docking collar extending cleanly to y = -h * 0.50
      const hubH = h * 0.28;
      const backHub = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.44, r * 0.42, hubH, 28),
        darkMetal
      );
      backHub.position.y = -h * 0.5 + hubH * 0.5;
      group.add(backHub);

      // Aft bulkhead mounting flange ring
      const aftFlange = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.46, r * 0.44, 0.14, 28),
        titaniumMat
      );
      aftFlange.position.y = -h * 0.5 + 0.07;
      group.add(aftFlange);

      // 8 radial titanium HIAD support struts anchored strictly between aft hub & aeroshell underside
      const upVec = new THREE.Vector3(0, 1, 0);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const pInner = new THREE.Vector3(ca * r * 0.41, -h * 0.43, sa * r * 0.41);
        const pOuter = new THREE.Vector3(ca * r * 0.91, -h * 0.35, sa * r * 0.91);
        const diff = pOuter.clone().sub(pInner);
        const strut = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, diff.length(), 0.16),
          titaniumMat
        );
        strut.position.copy(pInner).addScaledVector(diff, 0.5);
        strut.quaternion.setFromUnitVectors(upVec, diff.normalize());
        group.add(strut);
      }
      // Ensure apex variable used cleanly
      if (yApex < 0) group.position.y = 0;
      break;
    }

    case 'shadow-shield':
    case 'shadow-shield-heavy': {
      // Heavy tungsten-LiH conical shadow shield blocking nuclear radiation!
      const isHeavy = def.meshStyle === 'shadow-shield-heavy';
      const tungstenMat = makeMat({
        color: isHeavy ? 0x3c414d : 0x545d6e,
        metalness: 0.86,
        roughness: 0.3,
      });
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.08, r * 0.76, h * 0.72, 32),
        tungstenMat
      );
      cone.position.y = h * 0.08;
      group.add(cone);

      // LiH Neutron Moderator backing plate
      const lihPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.88, r * 0.84, h * 0.28, 32),
        makeMat({ color: 0x9aa8ba, metalness: 0.45, roughness: 0.45 })
      );
      lihPlate.position.y = -h * 0.36;
      group.add(lihPlate);

      // Radiation hazard band around shield perimeter
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.095, r * 1.05, 0.24, 32),
        makeMat({ map: tex.hazardStripe, roughness: 0.4, metalness: 0.2 })
      );
      band.position.y = h * 0.32;
      group.add(band);
      break;
    }

    case 'truss-long':
    case 'truss-short': {
      // Open-lattice 4-rail carbon-composite spaceframe truss!
      const halfSpan = r * 0.72;
      const bays = def.meshStyle === 'truss-long' ? 6 : 3;
      const bayH = h / bays;

      // Top & bottom mounting rings
      for (const s of [1, -1]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.22, 20), darkMetal);
        ring.position.y = s * (h / 2 - 0.11);
        group.add(ring);
      }

      // 4 longitudinal corner longerons
      const corners: [number, number][] = [
        [halfSpan, halfSpan],
        [-halfSpan, halfSpan],
        [-halfSpan, -halfSpan],
        [halfSpan, -halfSpan],
      ];
      for (const [cx, cz] of corners) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, h - 0.2, 8), titaniumMat);
        rail.position.set(cx, 0, cz);
        group.add(rail);
      }

      // Central coolant & HV power bus conduit running down the spine
      const bus = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, h - 0.2, 12), copperMat);
      group.add(bus);

      // Horizontal frames & X-bracing diagonals on each bay
      const diagLen = Math.hypot(halfSpan * 2, bayH);
      const diagAngle = Math.atan2(halfSpan * 2, bayH);
      for (let b = 0; b < bays; b++) {
        const y0 = -h / 2 + b * bayH;
        const yMid = y0 + bayH / 2;

        for (let side = 0; side < 4; side++) {
          const [x1, z1] = corners[side];
          const [x2, z2] = corners[(side + 1) % 4];
          const mx = (x1 + x2) / 2;
          const mz = (z1 + z2) / 2;
          const rotY = Math.atan2(x2 - x1, z2 - z1);

          // Horizontal batten
          if (b > 0) {
            const batten = new THREE.Mesh(
              new THREE.CylinderGeometry(0.055, 0.055, halfSpan * 2, 6),
              darkMetal
            );
            batten.position.set(mx, y0, mz);
            batten.rotation.order = 'YXZ';
            batten.rotation.y = rotY;
            batten.rotation.x = Math.PI / 2;
            group.add(batten);
          }

          // Diagonal cross strut
          const diag = new THREE.Mesh(
            new THREE.CylinderGeometry(0.045, 0.045, diagLen, 6),
            darkMetal
          );
          diag.position.set(mx, yMid, mz);
          diag.rotation.order = 'YXZ';
          diag.rotation.y = rotY;
          diag.rotation.x = b % 2 === 0 ? diagAngle : -diagAngle;
          group.add(diag);
        }
      }
      break;
    }

    case 'adapter': {
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.18, r * 0.9, h, 32),
        whiteHull
      );
      group.add(cone);
      for (const s of [1, -1]) {
        const rr = s > 0 ? r * 1.18 : r * 0.9;
        const fl = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, 0.16, 32), darkMetal);
        fl.position.y = s * (h / 2 - 0.08);
        group.add(fl);
      }
      break;
    }

    case 'rcs-quad': {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.42), whiteHull);
      pod.position.x = 0.22;
      group.add(pod);

      // 5-way thruster bells mounted flush onto pod faces: +Y, -Y, +Z, -Z, and radial outward +X.
      // Narrow throat (r=0.048) sits at y=0 against the pod; wide open bell mouth (r=0.13) flares outward along +exhaustDir!
      const nozzleSpecs: {
        pos: [number, number, number];
        exhaustDir: [number, number, number];
      }[] = [
        { pos: [0.28, 0.24, 0], exhaustDir: [0, 1, 0] },
        { pos: [0.28, -0.24, 0], exhaustDir: [0, -1, 0] },
        { pos: [0.28, 0, 0.21], exhaustDir: [0, 0, 1] },
        { pos: [0.28, 0, -0.21], exhaustDir: [0, 0, -1] },
        { pos: [0.43, 0, 0], exhaustDir: [1, 0, 0] },
      ];

      const nozzleMat = makeMat({
        color: 0x3b4454,
        metalness: 0.86,
        roughness: 0.28,
        side: THREE.DoubleSide,
      });
      nozzleMat.userData.skipPaint = true;

      const throatDarkMat = makeMat({
        color: 0x0b0f16,
        metalness: 0.3,
        roughness: 0.9,
        side: THREE.DoubleSide,
      });
      throatDarkMat.userData.skipPaint = true;

      const collarGeo = new THREE.CylinderGeometry(0.068, 0.082, 0.065, 12);
      collarGeo.translate(0, 0.02, 0);

      // CylinderGeometry(radiusTop, radiusBottom, height): radiusTop is at +Y (wide exit), radiusBottom at -Y (narrow throat)
      const bellGeo = new THREE.CylinderGeometry(0.13, 0.048, 0.28, 14, 1, true);
      bellGeo.translate(0, 0.14, 0);

      const rimGeo = new THREE.TorusGeometry(0.13, 0.013, 8, 16);
      rimGeo.rotateX(Math.PI / 2);
      rimGeo.translate(0, 0.28, 0);

      const throatCapGeo = new THREE.CircleGeometry(0.048, 12);
      throatCapGeo.rotateX(-Math.PI / 2);
      throatCapGeo.translate(0, 0.03, 0);

      // Volumetric two-layer RCS vacuum exhaust plume (vUv.y = 0 at nozzle throat, 1 at plume tip)
      const outerPlumeGeo = new THREE.CylinderGeometry(0.72, 0.085, 1.0, 16, 1, true);
      outerPlumeGeo.translate(0, 0.5, 0);

      const corePlumeGeo = new THREE.CylinderGeometry(0.22, 0.052, 0.62, 12, 1, true);
      corePlumeGeo.translate(0, 0.31, 0);

      const throatFlashGeo = new THREE.SphereGeometry(0.125, 10, 8);
      throatFlashGeo.translate(0, 0.04, 0);

      const rcsPlumeVert = /* glsl */ `
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 vUv;
        varying vec3 vNormView;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
          #include <logdepthbuf_vertex>
        }
      `;

      const rcsOuterFrag = /* glsl */ `
        precision highp float;
        #include <logdepthbuf_pars_fragment>
        uniform float uIntensity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormView;
        varying vec3 vViewPos;
        void main() {
          float y = vUv.y;
          float axial = pow(max(0.0, 1.0 - y), 1.45) * smoothstep(0.0, 0.06, y);
          float ndv = abs(dot(normalize(vNormView), normalize(vViewPos)));
          float edge = pow(clamp(ndv, 0.0, 1.0), 0.55);
          float streak = 0.88 + 0.12 * sin(vUv.x * 37.699 + uTime * 28.0 - y * 14.0);
          float hot = exp(-y * 5.0);
          vec3 col = mix(vec3(0.58, 0.9, 1.0), vec3(1.0, 1.0, 1.0), hot);
          float alpha = clamp(axial * edge * streak * uIntensity * 0.88, 0.0, 1.0);
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col * (1.2 + 0.7 * hot), alpha);
          #include <logdepthbuf_fragment>
        }
      `;

      const rcsCoreFrag = /* glsl */ `
        precision highp float;
        #include <logdepthbuf_pars_fragment>
        uniform float uIntensity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormView;
        varying vec3 vViewPos;
        void main() {
          float y = vUv.y;
          float axial = pow(max(0.0, 1.0 - y), 1.2) * smoothstep(0.0, 0.04, y);
          float flicker = 0.92 + 0.08 * sin(uTime * 48.0 - y * 18.0);
          vec3 col = mix(vec3(0.75, 0.96, 1.0), vec3(1.0, 1.0, 1.0), exp(-y * 3.0));
          float alpha = clamp(axial * flicker * uIntensity * 0.96, 0.0, 1.0);
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col * 1.8, alpha);
          #include <logdepthbuf_fragment>
        }
      `;

      const rcsFlashFrag = /* glsl */ `
        precision highp float;
        #include <logdepthbuf_pars_fragment>
        uniform float uIntensity;
        varying vec3 vNormView;
        varying vec3 vViewPos;
        void main() {
          float ndv = abs(dot(normalize(vNormView), normalize(vViewPos)));
          float alpha = clamp(pow(ndv, 1.1) * uIntensity * 0.9, 0.0, 1.0);
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(vec3(0.92, 0.98, 1.0) * 1.85, alpha);
          #include <logdepthbuf_fragment>
        }
      `;

      const upVec = new THREE.Vector3(0, 1, 0);
      const nozzles: RcsNozzleHandle[] = [];

      for (const spec of nozzleSpecs) {
        const exhaust = new THREE.Vector3(
          spec.exhaustDir[0],
          spec.exhaustDir[1],
          spec.exhaustDir[2]
        ).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(upVec, exhaust);

        const nozzleGroup = new THREE.Group();
        nozzleGroup.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        nozzleGroup.quaternion.copy(q);

        const collar = new THREE.Mesh(collarGeo, titaniumMat);
        const bell = new THREE.Mesh(bellGeo, nozzleMat);
        const rim = new THREE.Mesh(rimGeo, titaniumMat);
        const throatCap = new THREE.Mesh(throatCapGeo, throatDarkMat);
        nozzleGroup.add(collar, bell, rim, throatCap);
        group.add(nozzleGroup);

        const plumeUniforms = {
          uIntensity: { value: 0 },
          uTime: { value: 0 },
        };

        const outerMat = new THREE.ShaderMaterial({
          uniforms: plumeUniforms,
          vertexShader: rcsPlumeVert,
          fragmentShader: rcsOuterFrag,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const coreMat = new THREE.ShaderMaterial({
          uniforms: plumeUniforms,
          vertexShader: rcsPlumeVert,
          fragmentShader: rcsCoreFrag,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const flashMat = new THREE.ShaderMaterial({
          uniforms: plumeUniforms,
          vertexShader: rcsPlumeVert,
          fragmentShader: rcsFlashFrag,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.FrontSide,
        });

        const plumeGroup = new THREE.Group();
        plumeGroup.position
          .set(spec.pos[0], spec.pos[1], spec.pos[2])
          .addScaledVector(exhaust, 0.24);
        plumeGroup.quaternion.copy(q);
        plumeGroup.visible = false;
        plumeGroup.userData.skipPaint = true;

        const outerMesh = new THREE.Mesh(outerPlumeGeo, outerMat);
        const coreMesh = new THREE.Mesh(corePlumeGeo, coreMat);
        const flashMesh = new THREE.Mesh(throatFlashGeo, flashMat);
        outerMesh.frustumCulled = false;
        coreMesh.frustumCulled = false;
        flashMesh.frustumCulled = false;
        plumeGroup.add(outerMesh, coreMesh, flashMesh);
        group.add(plumeGroup);

        nozzles.push({
          forceDirLocal: exhaust.clone().negate(),
          plumeGroup,
          plumeUniforms,
        });
      }

      rcsBlocks.push({ uid: inst.uid, nozzles });
      break;
    }

    case 'landing-leg': {
      // LT-9 Heavy Telescoping Landing Leg: armored fairing + articulated hydraulic leg + footpad!
      const chromeMat = makeMat({ color: 0xe6edf5, metalness: 0.94, roughness: 0.14 });
      const carbonMat = makeMat({ color: 0x222832, metalness: 0.55, roughness: 0.42 });
      const hazardMat = makeMat({ map: tex.hazardStripe, roughness: 0.45, metalness: 0.2 });

      // Aerodynamic hull mounting fairing bolted flush onto host tank/hull
      const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.35, 0.62), whiteHull);
      fairing.position.set(0.18, 0.15, 0);
      group.add(fairing);

      const fairingCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.32, 0.55, 12),
        darkMetal
      );
      fairingCap.position.set(0.18, 1.55, 0);
      group.add(fairingCap);

      // Lower hinge clevis bracket
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 12), titaniumMat);
      hinge.rotation.x = Math.PI / 2;
      hinge.position.set(0.38, -0.82, 0);
      group.add(hinge);

      // Articulated upper leg strut pivot (local -Y points along leg toward footpad)
      const upperPivot = new THREE.Group();
      upperPivot.position.set(0.38, -0.82, 0);
      group.add(upperPivot);

      const upperStrut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.13, 3.0, 14),
        carbonMat
      );
      upperStrut.position.y = -1.5;
      upperPivot.add(upperStrut);

      const collarBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.175, 0.175, 0.24, 14),
        hazardMat
      );
      collarBand.position.y = -2.78;
      upperPivot.add(collarBand);

      // Telescoping chrome hydraulic oleo-pneumatic shock piston
      const pistonGroup = new THREE.Group();
      pistonGroup.position.y = -2.7;
      upperPivot.add(pistonGroup);

      const pistonRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 2.75, 12),
        chromeMat
      );
      pistonRod.position.y = -1.25;
      pistonGroup.add(pistonRod);

      // Articulated ball-joint ankle + wide circular traction footpad
      const footpadPivot = new THREE.Group();
      footpadPivot.position.y = -2.62;
      pistonGroup.add(footpadPivot);

      const ankle = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), titaniumMat);
      footpadPivot.add(ankle);

      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.68, 0.2, 20),
        darkMetal
      );
      pad.position.y = -0.14;
      footpadPivot.add(pad);

      const padSole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.72, 0.08, 20),
        titaniumMat
      );
      padSole.position.y = -0.26;
      footpadPivot.add(padSole);

      // Exact bottom contact point marker for millimeter-accurate terrain collision physics!
      const footpadTip = new THREE.Object3D();
      footpadTip.position.set(0, -0.31, 0);
      footpadPivot.add(footpadTip);

      // Telescoping diagonal upper deployment actuator brace
      const braceStrut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 1.0, 8),
        titaniumMat
      );
      group.add(braceStrut);

      const rig: LandingLegRig = {
        upperPivot,
        pistonGroup,
        footpadPivot,
        braceStrut,
        footpadTip,
        uid: inst.uid,
        compressionM: 0,
      };
      // Default preview in VAB: deployed so players can immediately verify ground clearance past engines!
      applyLandingLegPose(rig, 1.0);
      landingLegs.push(rig);
      break;
    }

    case 'parachute': {
      // Mk-16R Radial Aerobraking Parachute Canister + Articulated Ripstop Canopy & Shroud Risers!
      const podMat = makeMat({
        color: 0xe6ecf4,
        map: tex.hullPanel,
        metalness: 0.3,
        roughness: 0.44,
      });
      const orangeBandMat = makeMat({
        color: 0xe85826,
        metalness: 0.18,
        roughness: 0.48,
      });

      // Aerodynamic teardrop canister housing bolted flush onto parent hull
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.05, 0.58), podMat);
      body.position.set(0.18, 0, 0);
      group.add(body);

      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.28, 0.32, 14), orangeBandMat);
      topCap.position.set(0.18, 0.68, 0);
      group.add(topCap);

      const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.16, 0.24, 14), darkMetal);
      botCap.position.set(0.18, -0.64, 0);
      group.add(botCap);

      // Articulated parachute pivot (local +Y aligns straight back along -windDirWorld when deployed!)
      const canopyPivot = new THREE.Group();
      canopyPivot.position.set(0.32, 0.55, 0);
      canopyPivot.visible = false;
      canopyPivot.userData.skipPaint = true;
      group.add(canopyPivot);

      const riserGroup = new THREE.Group();
      canopyPivot.add(riserGroup);

      const canopyGroup = new THREE.Group();
      canopyPivot.add(canopyGroup);

      const cordMat = makeMat({ color: 0xd8dee8, roughness: 0.7, metalness: 0.15 });
      const canopyOrange = makeMat({
        color: 0xf25b24,
        roughness: 0.72,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      const canopyWhite = makeMat({
        color: 0xf4f7fc,
        roughness: 0.72,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });

      const riserLen = 14.0;
      const canopyR = 5.6;

      // 8 Kevlar suspension shroud risers fanning from attachment swivel up to canopy skirt
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const pTop = new THREE.Vector3(Math.cos(a) * canopyR * 0.94, riserLen, Math.sin(a) * canopyR * 0.94);
        const len = pTop.length();
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len, 6), cordMat);
        cord.position.copy(pTop).multiplyScalar(0.5);
        cord.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pTop.clone().normalize());
        riserGroup.add(cord);
      }

      // Alternating 8-gore orange-and-white domed parachute canopy with apex spill vent!
      for (let i = 0; i < 8; i++) {
        const phiStart = (i / 8) * Math.PI * 2;
        const phiLen = (Math.PI * 2) / 8 + 0.01;
        const gore = new THREE.Mesh(
          new THREE.SphereGeometry(canopyR, 6, 10, phiStart, phiLen, 0.22, Math.PI * 0.44),
          i % 2 === 0 ? canopyOrange : canopyWhite
        );
        gore.scale.y = 0.72;
        gore.position.y = riserLen - 0.35;
        canopyGroup.add(gore);
      }

      const skirtRing = new THREE.Mesh(
        new THREE.TorusGeometry(canopyR * 0.96, 0.08, 8, 28),
        darkMetal
      );
      skirtRing.rotation.x = Math.PI / 2;
      skirtRing.position.y = riserLen - 0.1;
      canopyGroup.add(skirtRing);

      parachutes.push({
        canopyPivot,
        riserGroup,
        canopyGroup,
        uid: inst.uid,
        deployState: 'stowed',
        deployFrac: 0,
      });
      break;
    }

    case 'aero-wing-delta':
    case 'aero-wing-fin': {
      // Swept Hypersonic Lifting Aerobrake Wings (extends along +X, aerodynamic face normal = +Z!)
      const isDelta = def.meshStyle === 'aero-wing-delta';
      const span = isDelta ? 11.4 : 6.6;
      const rootChord = isDelta ? 8.6 : 5.2;
      const tipChord = isDelta ? 2.1 : 1.7;
      const sweepBack = isDelta ? 5.2 : 2.9; // tip leading edge shifted aft (-Y)
      const thick = isDelta ? 0.36 : 0.24;

      const tpsTex = tex.tpsTiles.clone();
      tpsTex.needsUpdate = true;
      tpsTex.repeat.set(isDelta ? 5 : 3, isDelta ? 4 : 3);
      const tpsBellyMat = makeMat({
        color: 0xd4dde8,
        map: tpsTex,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 1.0,
        metalness: 0.24,
        roughness: 0.56,
        side: THREE.DoubleSide,
      });
      tpsMaterials.push(tpsBellyMat);

      const leadingEdgeMat = makeMat({
        color: 0x262c36,
        metalness: 0.45,
        roughness: 0.52,
      });
      leadingEdgeMat.userData.skipPaint = true;

      // Build swept planform 2D shape in XY (X = span 0..span, Y = chord +rootChord/2 .. -rootChord/2)
      const yLeadRoot = rootChord * 0.5;
      const yTrailRoot = -rootChord * 0.5;
      const yLeadTip = yLeadRoot - sweepBack;
      const yTrailTip = yLeadTip - tipChord;

      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, yLeadRoot);
      wingShape.lineTo(span, yLeadTip);
      wingShape.lineTo(span, yTrailTip);
      wingShape.lineTo(0, yTrailRoot);
      wingShape.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(wingShape, {
        depth: thick,
        bevelEnabled: true,
        bevelThickness: thick * 0.28,
        bevelSize: 0.14,
        bevelSegments: 2,
      });
      extrudeGeo.translate(0, 0, -thick * 0.5);

      const wingMesh = new THREE.Mesh(extrudeGeo, whiteHull);
      group.add(wingMesh);

      // Ceramic TPS thermal tile sheet laminated onto the windward belly face (mirrored cleanly on bilateral copy!)
      const tpsGeo = new THREE.ShapeGeometry(wingShape);
      const tpsTop = new THREE.Mesh(tpsGeo, tpsBellyMat);
      tpsTop.position.z = (mirrorZ ? -1 : 1) * (thick * 0.5 + thick * 0.29);
      tpsTop.userData.skipPaint = true;
      group.add(tpsTop);

      // Carbon-carbon armored swept leading edge spar
      const leStart = new THREE.Vector3(0, yLeadRoot, 0);
      const leEnd = new THREE.Vector3(span, yLeadTip, 0);
      const leDiff = leEnd.clone().sub(leStart);
      const leBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(thick * 0.52, thick * 0.44, leDiff.length() + 0.12, 12),
        leadingEdgeMat
      );
      leBeam.position.copy(leStart).addScaledVector(leDiff, 0.5);
      leBeam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), leDiff.clone().normalize());
      group.add(leBeam);

      // Root structural mounting strake & trailing-edge elevon control surface
      const rootStrake = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, rootChord * 0.94, thick * 1.45),
        darkMetal
      );
      rootStrake.position.set(0.14, 0, 0);
      group.add(rootStrake);

      const teStart = new THREE.Vector3(0.55, yTrailRoot - 0.12, 0);
      const teEnd = new THREE.Vector3(span * 0.92, yTrailTip - 0.1, 0);
      const teDiff = teEnd.clone().sub(teStart);
      const elevon = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, teDiff.length(), thick * 0.65),
        titaniumMat
      );
      elevon.position.copy(teStart).addScaledVector(teDiff, 0.5);
      elevon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), teDiff.clone().normalize());
      group.add(elevon);

      // Tip winglet for Delta Wing
      if (isDelta) {
        const tipCap = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, tipChord * 1.05, thick * 1.1),
          leadingEdgeMat
        );
        tipCap.position.set(span, (yLeadTip + yTrailTip) * 0.5, 0);
        group.add(tipCap);
      }
      break;
    }

    default: {
      const fallback = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), whiteHull);
      group.add(fallback);
    }
  }

  // Apply custom per-part paint scheme (preserving emissive windows, solar cells, radiators, TPS & chute canopy!)
  if (inst.paintScheme && inst.paintScheme !== 'default') {
    applyPaintSchemeToGroup(group, inst.paintScheme, radiatorMaterials, tpsMaterials, tex);
  }

  return {
    group,
    radiatorMaterials,
    tpsMaterials,
    plumeGroups,
    solarPivots,
    solarRigs,
    radiatorRigs,
    landingLegs,
    parachutes,
    rcsBlocks,
    engineGimbals,
  };
}

function applyPaintSchemeToGroup(
  root: THREE.Group,
  schemeId: PaintSchemeId,
  radiatorMaterials: THREE.MeshStandardMaterial[],
  tpsMaterials: THREE.MeshStandardMaterial[],
  tex: ReturnType<typeof getProceduralTextures>
): void {
  const scheme = PAINT_SCHEMES[schemeId];
  if (!scheme) return;
  const skipMats = new Set<THREE.Material>([...radiatorMaterials, ...tpsMaterials]);
  const visitedMats = new Set<THREE.Material>();

  const tintMesh = (obj: THREE.Object3D, skipTree: boolean) => {
    const nowSkip = skipTree || Boolean(obj.userData.skipPaint);
    if (!nowSkip && (obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      const mat = mesh.material;
      if (mat instanceof THREE.MeshStandardMaterial && !skipMats.has(mat) && !mat.userData.skipPaint) {
        // Skip glowing glass/emissive fixtures, solar cell panels, and hazard warning stripes
        const isEmissive = mat.emissiveIntensity > 0.35 && (mat.emissive.r + mat.emissive.g + mat.emissive.b) > 0.25;
        const isSpecialTex = mat.map === tex.solarCell || mat.map === tex.hazardStripe || mat.map === tex.tpsTiles;
        if (!isEmissive && !isSpecialTex) {
          // Clone shared materials once per part so we don't mutate another part's material
          const targetMat = visitedMats.has(mat) ? mat : mat.clone();
          if (!visitedMats.has(mat)) {
            mesh.material = targetMat;
            visitedMats.add(targetMat);
          }
          // Bright hull panels receive primary scheme color; darker trim gets scheme accent!
          const lum = targetMat.color.r * 0.3 + targetMat.color.g * 0.59 + targetMat.color.b * 0.11;
          if (lum > 0.16) {
            targetMat.color.setHex(scheme.hullHex);
            targetMat.metalness = scheme.metalness;
            targetMat.roughness = scheme.roughness;
            if (schemeId === 'gold-mli') {
              targetMat.map = tex.goldFoil;
            }
          } else {
            targetMat.color.setHex(scheme.accentHex);
          }
          targetMat.needsUpdate = true;
        }
      }
    }
    for (const child of obj.children) {
      tintMesh(child, nowSkip);
    }
  };

  tintMesh(root, false);
}

/**
 * Updates a landing leg's articulated kinematic pose:
 *   deployFrac = 0 (sleekly folded up flush against hull) .. 1 (splayed outward & extended down)
 *   rig.compressionM = live hydraulic shock compression when pressing into planetary terrain!
 */
export function applyLandingLegPose(rig: LandingLegRig, deployFrac: number): void {
  const t = Math.max(0, Math.min(1, deployFrac));
  // Smooth ease-in-out curve
  const ease = t * t * (3 - 2 * t);

  // Stowed = folded UP along hull (rotZ ≈ +3.04 rad); Deployed = splayed outward & downward (rotZ ≈ +0.58 rad)
  const rotZ = 3.04 * (1 - ease) + 0.58 * ease;
  rig.upperPivot.rotation.z = rotZ;

  // Telescoping hydraulic piston extends from -0.45 m (stowed) to -2.75 m (deployed) minus live shock compression!
  const comp = Math.max(0, Math.min(1.15, rig.compressionM));
  rig.pistonGroup.position.y = -(0.45 + 2.3 * ease) + comp;

  // Counter-rotate footpad ankle so landing pad sits flat & horizontal when deployed!
  rig.footpadPivot.rotation.z = -rotZ * ease;

  // Position upper actuator brace cleanly between fairing top anchor (0.36, 1.08, 0) and mid-strut attachment point
  const topA = new THREE.Vector3(0.36, 1.08, 0);
  const strutDist = 2.05;
  // Local (0, -strutDist, 0) rotated around +Z by rotZ: x' = strutDist * sin(rotZ), y' = -strutDist * cos(rotZ)
  const botB = new THREE.Vector3(
    0.38 + Math.sin(rotZ) * strutDist,
    -0.82 - Math.cos(rotZ) * strutDist,
    0
  );
  const diff = botB.clone().sub(topA);
  const len = Math.max(0.1, diff.length());
  rig.braceStrut.position.copy(topA).addScaledVector(diff, 0.5);
  rig.braceStrut.scale.set(1, len, 1);
  rig.braceStrut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.normalize());
}

/** Smoothly telescopes & folds a solar panel wing cleanly into its armored stowage canister */
export function applySolarPanelDeployPose(rig: SolarPanelRig, deployFrac: number): void {
  const t = Math.max(0, Math.min(1, deployFrac));
  rig.deployFrac = t;
  const ease = t * t * (3 - 2 * t);
  rig.extendGroup.visible = ease > 0.015;
  rig.extendGroup.scale.set(0.02 + 0.98 * ease, 1.0, 0.18 + 0.82 * ease);
}

/** Smoothly accordions a radiator wing cleanly into its armored stowage housing */
export function applyRadiatorDeployPose(rig: RadiatorRig, deployFrac: number): void {
  const t = Math.max(0, Math.min(1, deployFrac));
  rig.deployFrac = t;
  const ease = t * t * (3 - 2 * t);
  rig.extendGroup.visible = ease > 0.015;
  rig.extendGroup.scale.set(0.02 + 0.98 * ease, 0.34 + 0.66 * ease, 1.0);
}
