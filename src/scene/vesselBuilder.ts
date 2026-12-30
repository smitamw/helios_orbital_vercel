import * as THREE from 'three';
import { computeHabitatStats, DEFAULT_HAB_CONFIG, getPartDimensions, PART_MAP } from '../data/parts';
import { computeStackLayout } from '../simulation/engineering';
import {
  PartDefinition,
  PartInstance,
  PartLayoutTransform,
  PropellantType,
  SpacecraftBlueprint,
  SymmetryMode,
  VesselAnalysis,
} from '../types';
import {
  buildPartUnitMesh,
  BuiltPartHandles,
  EngineGimbalRig,
  LandingLegRig,
  ParachuteRig,
  RadiatorRig,
  RcsBlockRig,
  SolarPanelRig,
} from './partMeshes';
import { createPartReentryMaterial, PartReentryUniforms } from './shaders';
import { kelvinToEmissiveColor } from './textures';

export interface AttachNodeHandle {
  mesh: THREE.Mesh;
  kind: 'stack' | 'side';
  /** For stack nodes: insertion index into blueprint.stack */
  insertIndex?: number;
  /** For side/branch nodes: parent uid, local attach pos & outward unit direction */
  parentUid?: string;
  attachLocalPos?: [number, number, number];
  attachDir?: [number, number, number];
  worldPos: THREE.Vector3;
  worldDir: THREE.Vector3;
}

export interface PartTransformBinding {
  uid: string;
  primary: THREE.Group;
  mirrors: THREE.Group[];
  placement: 'stack' | 'radial' | 'node';
  symmetryMode: SymmetryMode;
}

export interface PartFrameInfo {
  uid: string;
  defId: string;
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  radius: number;
  height: number;
}

export interface FlightPartHandle {
  uid: string;
  parentUid?: string;
  copyIndex: number;
  defId: string;
  name: string;
  placement: 'stack' | 'radial' | 'node';
  anchorGroup: THREE.Group;
  unitGroup: THREE.Group;
  solarPivot?: THREE.Object3D;
  solarRig?: SolarPanelRig;
  radiatorRig?: RadiatorRig;
  landingLegRig?: LandingLegRig;
  parachuteRig?: ParachuteRig;
  rcsRig?: RcsBlockRig;
  engineGimbalRig?: EngineGimbalRig;
  plumes: BuiltPartHandles['plumeGroups'];
  radiatorMaterials: THREE.MeshStandardMaterial[];
  tpsMaterials: THREE.MeshStandardMaterial[];
  rcsForceN: number;
  reactionWheelTorqueNm: [number, number, number];
  aeroLiftCoeff: number;
  panelFaceNormalLocal: THREE.Vector3;
  /** Hierarchy-attached reentry plasma clone meshes that automatically follow landing-leg, solar, radiator & gimbal motion! */
  reentryMeshes: THREE.Mesh[];
  reentryUniforms: PartReentryUniforms | null;
  occluderMeshes: THREE.Mesh[];
  localCenter: THREE.Vector3;
  radiusM: number;
  heightM: number;
  frontalAreaM2: number;
  sideAreaM2: number;
  wingPlanformM2: number;
  isWingPanel: boolean;
  isAerobrakeShield: boolean;
  isFragileRadial: boolean;
  isCrewPart: boolean;
  dryMassKg: number;
  tankPropellant?: PropellantType;
  tankCapacityKg: number;
  maxTempK: number;
  maxQPa: number;
  tempK: number;
  heatFluxKWm2: number;
  lastDragN: number;
  detached: boolean;
}

export interface AssembledVessel {
  root: THREE.Group;
  partsGroup: THREE.Group;
  overlayGroup: THREE.Group;
  nodesGroup: THREE.Group;
  attachNodes: AttachNodeHandle[];
  stackHitMeshes: THREE.Object3D[];
  allPartMeshes: THREE.Object3D[];
  radiatorMaterials: THREE.MeshStandardMaterial[];
  tpsMaterials: THREE.MeshStandardMaterial[];
  plumes: BuiltPartHandles['plumeGroups'];
  solarPivots: THREE.Object3D[];
  solarRigs: SolarPanelRig[];
  radiatorRigs: RadiatorRig[];
  landingLegs: LandingLegRig[];
  parachutes: ParachuteRig[];
  rcsBlocks: RcsBlockRig[];
  engineGimbals: EngineGimbalRig[];
  layoutMap: Map<string, PartLayoutTransform>;
  partFrames: Map<string, PartFrameInfo>;
  transformBindings: Map<string, PartTransformBinding>;
  flightParts: FlightPartHandle[];
  totalHeightM: number;
}

function tagTree(obj: THREE.Object3D, partUid: string, isHostBody: boolean): void {
  obj.traverse((child) => {
    child.userData.partUid = partUid;
    child.userData.isStack = isHostBody;
  });
}

/**
 * Computes half-extent of a cylindrical part along anchor's outward +Y axis given an Euler rotation.
 * Keeps sideways/90°-rotated parts sitting cleanly flush against attachment ports!
 */
export function computeHalfExtentAlongLocalY(
  radius: number,
  height: number,
  rot?: [number, number, number]
): number {
  const halfH = height * 0.5;
  if (!rot) return halfH;
  const up = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(rot[0], rot[1], rot[2]));
  const c = Math.min(1, Math.abs(up.y));
  const s = Math.sqrt(Math.max(0, 1 - c * c));
  return halfH * c + radius * s;
}

/**
 * Attaches live hierarchy-following procedural reentry plasma clones directly onto every solid
 * sub-mesh of a part. Because each plasma clone is parented to its source mesh at identity transform,
 * articulated parts (open/closed landing legs, retracting solar panels & radiators, gimbaling bells)
 * automatically carry their exact procedural plasma envelope into every live pose!
 */
function attachLiveReentryShell(
  sourceGroup: THREE.Object3D,
  excludeRoots: Set<THREE.Object3D>
): { meshes: THREE.Mesh[]; uniforms: PartReentryUniforms } {
  const { material, uniforms } = createPartReentryMaterial();
  const srcMeshes: THREE.Mesh[] = [];

  const collect = (node: THREE.Object3D) => {
    if (excludeRoots.has(node) || node.userData.isReentryShell) return;
    if ((node as THREE.Mesh).isMesh) {
      const m = node as THREE.Mesh;
      if (m.geometry) srcMeshes.push(m);
    }
    for (const c of node.children) collect(c);
  };
  collect(sourceGroup);

  const plasmaMeshes: THREE.Mesh[] = [];
  for (const m of srcMeshes) {
    const cloneMesh = new THREE.Mesh(m.geometry, material);
    cloneMesh.visible = false;
    cloneMesh.frustumCulled = false;
    cloneMesh.userData.isReentryShell = true;
    m.add(cloneMesh);
    plasmaMeshes.push(cloneMesh);
  }

  return { meshes: plasmaMeshes, uniforms };
}

function estimatePartAeroSpec(
  def: PartDefinition,
  radiusM: number,
  heightM: number
): {
  frontalAreaM2: number;
  sideAreaM2: number;
  wingPlanformM2: number;
  isWingPanel: boolean;
  isFragileRadial: boolean;
  maxTempK: number;
  maxQPa: number;
} {
  if (def.aeroWing) {
    return {
      frontalAreaM2: Math.max(2.4, def.aeroWing.planformAreaM2 * 0.09),
      sideAreaM2: def.aeroWing.planformAreaM2 * 0.65,
      wingPlanformM2: def.aeroWing.planformAreaM2,
      isWingPanel: true,
      isFragileRadial: false,
      maxTempK: def.aeroWing.maxTempK,
      maxQPa: def.aeroWing.maxQPa,
    };
  }
  if (def.power?.kind === 'solar') {
    return {
      frontalAreaM2: 3.5,
      sideAreaM2: 44,
      wingPlanformM2: 82,
      isWingPanel: true,
      isFragileRadial: true,
      maxTempK: 1350,
      maxQPa: 18_000,
    };
  }
  if (def.radiator) {
    const plan = def.radiator.areaM2 * 0.5;
    return {
      frontalAreaM2: 2.2,
      sideAreaM2: plan * 0.45,
      wingPlanformM2: plan,
      isWingPanel: true,
      isFragileRadial: true,
      maxTempK: Math.max(1550, def.radiator.operatingTempK + 420),
      maxQPa: def.id === 'rad-wing-large' ? 42_000 : 32_000,
    };
  }
  if (def.aerobrake) {
    const area = Math.PI * radiusM * radiusM;
    return {
      frontalAreaM2: area,
      sideAreaM2: area * 0.35,
      wingPlanformM2: 0,
      isWingPanel: false,
      isFragileRadial: false,
      maxTempK: def.aerobrake.maxSkinTempK,
      maxQPa: 220_000,
    };
  }
  if (def.parachute) {
    return {
      frontalAreaM2: 0.45,
      sideAreaM2: 0.72,
      wingPlanformM2: 0,
      isWingPanel: false,
      isFragileRadial: false,
      maxTempK: 2250,
      maxQPa: 185_000,
    };
  }
  if (def.attachMode === 'radial') {
    return {
      frontalAreaM2: Math.max(0.8, radiusM * heightM),
      sideAreaM2: Math.max(1.2, radiusM * heightM * 1.4),
      wingPlanformM2: 0,
      isWingPanel: false,
      isFragileRadial: true,
      maxTempK: 1750,
      maxQPa: 85_000,
    };
  }
  const front = Math.PI * radiusM * radiusM;
  const side = radiusM * 2 * heightM;
  return {
    frontalAreaM2: front,
    sideAreaM2: side,
    wingPlanformM2: 0,
    isWingPanel: false,
    isFragileRadial: false,
    maxTempK: def.shield ? 2250 : 1750,
    maxQPa: 145_000,
  };
}

export function buildVesselObject(
  blueprint: SpacecraftBlueprint,
  options: {
    cutaway: boolean;
    selectedUid: string | null;
    showAttachNodes: boolean;
    showRadOverlay: boolean;
    showComOverlay: boolean;
    enableReentryShaders?: boolean;
    analysis?: VesselAnalysis;
  }
): AssembledVessel {
  const root = new THREE.Group();
  const partsGroup = new THREE.Group();
  const overlayGroup = new THREE.Group();
  const nodesGroup = new THREE.Group();
  root.add(partsGroup, overlayGroup, nodesGroup);

  const { layoutMap, totalHeightM } = computeStackLayout(blueprint);
  const partFrames = new Map<string, PartFrameInfo>();
  const radiatorMaterials: THREE.MeshStandardMaterial[] = [];
  const tpsMaterials: THREE.MeshStandardMaterial[] = [];
  const plumes: BuiltPartHandles['plumeGroups'] = [];
  const solarPivots: THREE.Object3D[] = [];
  const solarRigs: SolarPanelRig[] = [];
  const radiatorRigs: RadiatorRig[] = [];
  const landingLegs: LandingLegRig[] = [];
  const parachutes: ParachuteRig[] = [];
  const rcsBlocks: RcsBlockRig[] = [];
  const engineGimbals: EngineGimbalRig[] = [];
  const stackHitMeshes: THREE.Object3D[] = [];
  const allPartMeshes: THREE.Object3D[] = [];
  const transformBindings = new Map<string, PartTransformBinding>();
  const flightParts: FlightPartHandle[] = [];

  const enableReentry = Boolean(options.enableReentryShaders);

  // 1. Build inline stack parts (main vertical spine)
  for (const inst of blueprint.stack) {
    const def = PART_MAP[inst.defId];
    const t = layoutMap.get(inst.uid);
    if (!def || !t) continue;

    const anchorGroup = new THREE.Group();
    anchorGroup.position.set(0, t.y, 0);

    const xformGroup = new THREE.Group();
    if (inst.offset) xformGroup.position.set(inst.offset[0], inst.offset[1], inst.offset[2]);
    if (inst.rotation) xformGroup.rotation.set(inst.rotation[0], inst.rotation[1], inst.rotation[2]);

    const built = buildPartUnitMesh(def, inst, options.cutaway);
    xformGroup.add(built.group);
    anchorGroup.add(xformGroup);

    let reentryMeshes: THREE.Mesh[] = [];
    let reentryUniforms: PartReentryUniforms | null = null;
    if (enableReentry) {
      const plumeRoots = new Set<THREE.Object3D>(built.plumeGroups.map((p) => p.group));
      const shell = attachLiveReentryShell(built.group, plumeRoots);
      reentryMeshes = shell.meshes;
      reentryUniforms = shell.uniforms;
    }

    tagTree(anchorGroup, inst.uid, true);
    partsGroup.add(anchorGroup);

    const ox = inst.offset?.[0] ?? 0;
    const oy = inst.offset?.[1] ?? 0;
    const oz = inst.offset?.[2] ?? 0;
    const worldPos = new THREE.Vector3(ox, t.y + oy, oz);
    const worldQuat = new THREE.Quaternion().setFromEuler(xformGroup.rotation);
    partFrames.set(inst.uid, {
      uid: inst.uid,
      defId: def.id,
      position: worldPos.clone(),
      quaternion: worldQuat.clone(),
      radius: t.radius,
      height: t.height,
    });

    transformBindings.set(inst.uid, {
      uid: inst.uid,
      primary: xformGroup,
      mirrors: [],
      placement: 'stack',
      symmetryMode: 'radial',
    });

    radiatorMaterials.push(...built.radiatorMaterials);
    tpsMaterials.push(...built.tpsMaterials);
    plumes.push(...built.plumeGroups);
    solarPivots.push(...built.solarPivots);
    solarRigs.push(...built.solarRigs);
    radiatorRigs.push(...built.radiatorRigs);
    landingLegs.push(...built.landingLegs);
    rcsBlocks.push(...built.rcsBlocks);
    engineGimbals.push(...built.engineGimbals);

    const unitOccluderMeshes: THREE.Mesh[] = [];
    built.group.traverse((child) => {
      if (child.userData.isReentryShell) return;
      if ((child as THREE.Mesh).isMesh) {
        const m = child as THREE.Mesh;
        stackHitMeshes.push(m);
        allPartMeshes.push(m);
        unitOccluderMeshes.push(m);
      }
    });

    const aeroSpec = estimatePartAeroSpec(def, t.radius, t.height);
    const unitDryMass = def.customizableHabitat
      ? computeHabitatStats(inst.habConfig ?? DEFAULT_HAB_CONFIG).totalMassKg
      : def.dryMassKg;
    flightParts.push({
      uid: inst.uid,
      parentUid: inst.parentUid,
      copyIndex: 0,
      defId: def.id,
      name: def.shortName,
      placement: 'stack',
      anchorGroup,
      unitGroup: xformGroup,
      rcsRig: built.rcsBlocks[0],
      engineGimbalRig: built.engineGimbals[0],
      plumes: built.plumeGroups,
      radiatorMaterials: built.radiatorMaterials,
      tpsMaterials: built.tpsMaterials,
      rcsForceN: (def.rcsForceKN ?? 0) * 1000,
      reactionWheelTorqueNm: def.reactionWheelTorqueKNm
        ? [
            def.reactionWheelTorqueKNm[0] * 1000,
            def.reactionWheelTorqueKNm[1] * 1000,
            def.reactionWheelTorqueKNm[2] * 1000,
          ]
        : [0, 0, 0],
      aeroLiftCoeff: 0.32,
      panelFaceNormalLocal: new THREE.Vector3(0, 0, 1),
      reentryMeshes,
      reentryUniforms,
      occluderMeshes: unitOccluderMeshes,
      localCenter: worldPos.clone(),
      radiusM: t.radius,
      heightM: t.height,
      frontalAreaM2: aeroSpec.frontalAreaM2,
      sideAreaM2: aeroSpec.sideAreaM2,
      wingPlanformM2: aeroSpec.wingPlanformM2,
      isWingPanel: aeroSpec.isWingPanel,
      isAerobrakeShield: Boolean(def.aerobrake),
      isFragileRadial: false,
      isCrewPart: Boolean(def.customizableHabitat || (def.crewCapacity ?? 0) > 0),
      dryMassKg: unitDryMass,
      tankPropellant: def.tank?.propellant,
      tankCapacityKg: def.tank?.capacityKg ?? 0,
      maxTempK: aeroSpec.maxTempK,
      maxQPa: aeroSpec.maxQPa,
      tempK: 285,
      heatFluxKWm2: 0,
      lastDragN: 0,
      detached: false,
    });

    if (options.selectedUid === inst.uid) {
      const selMat = new THREE.MeshBasicMaterial({
        color: 0x38d6ff,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const selBox = new THREE.Mesh(
        new THREE.CylinderGeometry(t.radius + 0.16, t.radius + 0.16, t.height + 0.12, 24, 1, true),
        selMat
      );
      selBox.position.copy(worldPos);
      selBox.quaternion.copy(worldQuat);
      overlayGroup.add(selBox);
    }
  }

  // 2. Build sideways / node-attached branch parts ('node') in multi-pass topological order!
  const nodeParts = blueprint.radials.filter((r) => r.placement === 'node');
  const placedNodeUids = new Set<string>();
  const occupiedPortKeys = new Set<string>();

  for (let pass = 0; pass < Math.max(1, nodeParts.length); pass++) {
    let progressed = false;
    for (const inst of nodeParts) {
      if (placedNodeUids.has(inst.uid)) continue;
      const def = PART_MAP[inst.defId];
      if (!def || !inst.parentUid) continue;
      const parentFrame = partFrames.get(inst.parentUid);
      if (!parentFrame) continue;

      placedNodeUids.add(inst.uid);
      progressed = true;

      const dims = getPartDimensions(def, inst.habConfig);
      const rad = dims.diameter * 0.5;
      const h = dims.height;

      const localPort = new THREE.Vector3(
        inst.attachLocalPos?.[0] ?? parentFrame.radius,
        inst.attachLocalPos?.[1] ?? 0,
        inst.attachLocalPos?.[2] ?? 0
      );
      const localDir = new THREE.Vector3(
        inst.attachDir?.[0] ?? 1,
        inst.attachDir?.[1] ?? 0,
        inst.attachDir?.[2] ?? 0
      ).normalize();

      // Mark this port occupied so we don't draw a duplicate green node inside the attached module
      const portKey = `${inst.parentUid}:${Math.round(localDir.x)}:${Math.round(
        localDir.y
      )}:${Math.round(localDir.z)}`;
      occupiedPortKeys.add(portKey);

      const portWorld = localPort
        .clone()
        .applyQuaternion(parentFrame.quaternion)
        .add(parentFrame.position);
      const outDirWorld = localDir.clone().applyQuaternion(parentFrame.quaternion).normalize();

      // Base anchor aligns part +Y directly outward along the attachment node direction
      const baseQuat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        outDirWorld
      );
      const halfOut = computeHalfExtentAlongLocalY(rad, h, inst.rotation);
      const anchorGroup = new THREE.Group();
      anchorGroup.position.copy(portWorld).addScaledVector(outDirWorld, halfOut);
      anchorGroup.quaternion.copy(baseQuat);

      const xformGroup = new THREE.Group();
      if (inst.offset) xformGroup.position.set(inst.offset[0], inst.offset[1], inst.offset[2]);
      if (inst.rotation) xformGroup.rotation.set(inst.rotation[0], inst.rotation[1], inst.rotation[2]);

      const built = buildPartUnitMesh(def, inst, options.cutaway);
      xformGroup.add(built.group);
      anchorGroup.add(xformGroup);

      let reentryMeshes: THREE.Mesh[] = [];
      let reentryUniforms: PartReentryUniforms | null = null;
      if (enableReentry) {
        const plumeRoots = new Set<THREE.Object3D>(built.plumeGroups.map((p) => p.group));
        const shell = attachLiveReentryShell(built.group, plumeRoots);
        reentryMeshes = shell.meshes;
        reentryUniforms = shell.uniforms;
      }

      tagTree(anchorGroup, inst.uid, true);
      partsGroup.add(anchorGroup);

      const partWorldQuat = baseQuat
        .clone()
        .multiply(new THREE.Quaternion().setFromEuler(xformGroup.rotation));
      const partWorldPos = anchorGroup.position
        .clone()
        .add(xformGroup.position.clone().applyQuaternion(baseQuat));

      partFrames.set(inst.uid, {
        uid: inst.uid,
        defId: def.id,
        position: partWorldPos.clone(),
        quaternion: partWorldQuat.clone(),
        radius: rad,
        height: h,
      });

      transformBindings.set(inst.uid, {
        uid: inst.uid,
        primary: xformGroup,
        mirrors: [],
        placement: 'node',
        symmetryMode: 'radial',
      });

      radiatorMaterials.push(...built.radiatorMaterials);
      tpsMaterials.push(...built.tpsMaterials);
      plumes.push(...built.plumeGroups);
      solarPivots.push(...built.solarPivots);
      solarRigs.push(...built.solarRigs);
      radiatorRigs.push(...built.radiatorRigs);
      landingLegs.push(...built.landingLegs);
      rcsBlocks.push(...built.rcsBlocks);
      engineGimbals.push(...built.engineGimbals);

      const unitOccluderMeshes: THREE.Mesh[] = [];
      built.group.traverse((child) => {
        if (child.userData.isReentryShell) return;
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          stackHitMeshes.push(m);
          allPartMeshes.push(m);
          unitOccluderMeshes.push(m);
        }
      });

      const aeroSpec = estimatePartAeroSpec(def, rad, h);
      const unitDryMass = def.customizableHabitat
        ? computeHabitatStats(inst.habConfig ?? DEFAULT_HAB_CONFIG).totalMassKg
        : def.dryMassKg;
      flightParts.push({
        uid: inst.uid,
        parentUid: inst.parentUid,
        copyIndex: 0,
        defId: def.id,
        name: def.shortName,
        placement: 'node',
        anchorGroup,
        unitGroup: xformGroup,
        rcsRig: built.rcsBlocks[0],
        engineGimbalRig: built.engineGimbals[0],
        plumes: built.plumeGroups,
        radiatorMaterials: built.radiatorMaterials,
        tpsMaterials: built.tpsMaterials,
        rcsForceN: (def.rcsForceKN ?? 0) * 1000,
        reactionWheelTorqueNm: def.reactionWheelTorqueKNm
          ? [
              def.reactionWheelTorqueKNm[0] * 1000,
              def.reactionWheelTorqueKNm[1] * 1000,
              def.reactionWheelTorqueKNm[2] * 1000,
            ]
          : [0, 0, 0],
        aeroLiftCoeff: 0.32,
        panelFaceNormalLocal: new THREE.Vector3(0, 0, 1),
        reentryMeshes,
        reentryUniforms,
        occluderMeshes: unitOccluderMeshes,
        localCenter: partWorldPos.clone(),
        radiusM: rad,
        heightM: h,
        frontalAreaM2: aeroSpec.frontalAreaM2,
        sideAreaM2: aeroSpec.sideAreaM2,
        wingPlanformM2: aeroSpec.wingPlanformM2,
        isWingPanel: aeroSpec.isWingPanel,
        isAerobrakeShield: Boolean(def.aerobrake),
        isFragileRadial: false,
        isCrewPart: Boolean(def.customizableHabitat || (def.crewCapacity ?? 0) > 0),
        dryMassKg: unitDryMass,
        tankPropellant: def.tank?.propellant,
        tankCapacityKg: def.tank?.capacityKg ?? 0,
        maxTempK: aeroSpec.maxTempK,
        maxQPa: aeroSpec.maxQPa,
        tempK: 285,
        heatFluxKWm2: 0,
        lastDragN: 0,
        detached: false,
      });

      if (options.selectedUid === inst.uid) {
        const selBox = new THREE.Mesh(
          new THREE.CylinderGeometry(rad + 0.16, rad + 0.16, h + 0.12, 24, 1, true),
          new THREE.MeshBasicMaterial({
            color: 0x38d6ff,
            wireframe: true,
            transparent: true,
            opacity: 0.45,
          })
        );
        selBox.position.copy(partWorldPos);
        selBox.quaternion.copy(partWorldQuat);
        overlayGroup.add(selBox);
      }
    }
    if (!progressed) break;
  }

  // 3. Build radially attached parts (including radial cylindrical fuel tanks, engines, wings, legs!)
  for (const inst of blueprint.radials) {
    if (inst.placement !== 'radial') continue;
    const def = PART_MAP[inst.defId];
    if (!def || !inst.parentUid) continue;
    const parentFrame = partFrames.get(inst.parentUid);
    if (!parentFrame) continue;

    const frac = inst.radialHeightFrac ?? 0.5;
    const baseAngle = inst.radialAngle ?? 0;
    const localAttachY = (frac - 0.5) * parentFrame.height;
    const isMirror = inst.symmetryMode === 'mirror';
    const sym = isMirror ? 2 : inst.symmetry || 1;
    const xformCopies: THREE.Group[] = [];

    for (let k = 0; k < sym; k++) {
      const isMirroredCopy = isMirror && k === 1;
      const angle = isMirroredCopy
        ? Math.PI - baseAngle
        : baseAngle + (k * Math.PI * 2) / sym;
      const built = buildPartUnitMesh(def, inst, options.cutaway, isMirroredCopy);

      const isVert = def.radialOrientation === 'vertical';
      const isTank = Boolean(def.tank);
      const offsetR = isVert
        ? parentFrame.radius + def.diameter * 0.5 + (isTank ? 0.18 : 0.05)
        : parentFrame.radius - 0.06;

      // Position relative to parentFrame (works on BOTH vertical stack modules AND sideways node modules!)
      const localMountPos = new THREE.Vector3(
        Math.cos(angle) * offsetR,
        localAttachY,
        Math.sin(angle) * offsetR
      );
      const mountWorldPos = localMountPos
        .clone()
        .applyQuaternion(parentFrame.quaternion)
        .add(parentFrame.position);
      const mountWorldQuat = parentFrame.quaternion
        .clone()
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -angle));

      const anchorGroup = new THREE.Group();
      anchorGroup.position.copy(mountWorldPos);
      anchorGroup.quaternion.copy(mountWorldQuat);

      const xformGroup = new THREE.Group();
      if (inst.offset) {
        xformGroup.position.set(
          inst.offset[0],
          inst.offset[1],
          isMirroredCopy ? -inst.offset[2] : inst.offset[2]
        );
      }
      if (inst.rotation) {
        xformGroup.rotation.set(
          isMirroredCopy ? -inst.rotation[0] : inst.rotation[0],
          isMirroredCopy ? -inst.rotation[1] : inst.rotation[1],
          inst.rotation[2]
        );
      }

      if (isVert) {
        const strutLen = def.diameter * 0.52 + 0.22;
        const strutMat = new THREE.MeshStandardMaterial({
          color: 0x3a4454,
          metalness: 0.75,
          roughness: 0.35,
        });
        if (isTank) {
          // Twin structural radial decoupler cross-struts for radial cylindrical fuel tanks!
          for (const sy of [def.height * 0.28, -def.height * 0.28]) {
            const strut = new THREE.Mesh(new THREE.BoxGeometry(strutLen, 0.36, 0.34), strutMat);
            strut.position.set(-strutLen * 0.52, sy, 0);
            xformGroup.add(strut);
          }
        } else {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(strutLen, 0.45, 0.35), strutMat);
          strut.position.set(-strutLen * 0.5, def.height * 0.25, 0);
          xformGroup.add(strut);
        }
      }

      xformGroup.add(built.group);
      anchorGroup.add(xformGroup);

      const unitSolarPivot = built.solarPivots[0];
      let reentryMeshes: THREE.Mesh[] = [];
      let reentryUniforms: PartReentryUniforms | null = null;
      if (enableReentry) {
        const excludeRoots = new Set<THREE.Object3D>([
          ...built.plumeGroups.map((p) => p.group),
          ...built.parachutes.map((c) => c.canopyPivot),
          ...built.rcsBlocks.flatMap((b) => b.nozzles.map((n) => n.plumeGroup)),
        ]);
        const shell = attachLiveReentryShell(built.group, excludeRoots);
        reentryMeshes = shell.meshes;
        reentryUniforms = shell.uniforms;
      }

      tagTree(anchorGroup, inst.uid, false);
      partsGroup.add(anchorGroup);
      xformCopies.push(xformGroup);

      radiatorMaterials.push(...built.radiatorMaterials);
      tpsMaterials.push(...built.tpsMaterials);
      plumes.push(...built.plumeGroups);
      solarPivots.push(...built.solarPivots);
      solarRigs.push(...built.solarRigs);
      radiatorRigs.push(...built.radiatorRigs);
      landingLegs.push(...built.landingLegs);
      parachutes.push(...built.parachutes);
      rcsBlocks.push(...built.rcsBlocks);
      engineGimbals.push(...built.engineGimbals);

      const nonSolidRoots = new Set<THREE.Object3D>([
        ...built.plumeGroups.map((p) => p.group),
        ...built.rcsBlocks.flatMap((b) => b.nozzles.map((n) => n.plumeGroup)),
      ]);
      const unitOccluderMeshes: THREE.Mesh[] = [];
      const collectSolidMeshes = (node: THREE.Object3D) => {
        if (nonSolidRoots.has(node) || node.userData.isReentryShell) return;
        if ((node as THREE.Mesh).isMesh) {
          const m = node as THREE.Mesh;
          allPartMeshes.push(m);
          unitOccluderMeshes.push(m);
        }
        for (const c of node.children) collectSolidMeshes(c);
      };
      collectSolidMeshes(built.group);

      const aeroSpec = estimatePartAeroSpec(def, def.diameter / 2, def.height);
      const wingReach =
        def.power?.kind === 'solar'
          ? 7.2
          : def.id === 'aero-wing-delta'
          ? 5.6
          : def.id === 'aero-wing-fin'
          ? 3.4
          : def.id === 'rad-wing-large'
          ? 8.0
          : def.id === 'rad-wing-med'
          ? 5.6
          : def.id === 'rad-panel-compact'
          ? 3.0
          : isVert
          ? 0.0
          : def.rcsForceKN
          ? 0.35
          : 1.5;

      const localWingPos = new THREE.Vector3(wingReach, 0, 0)
        .applyEuler(xformGroup.rotation)
        .add(xformGroup.position)
        .applyQuaternion(mountWorldQuat)
        .add(mountWorldPos);

      const isSolar = def.power?.kind === 'solar';
      const unitLegRig = built.landingLegs[0];
      const unitChuteRig = built.parachutes[0];
      flightParts.push({
        uid: inst.uid,
        parentUid: inst.parentUid,
        copyIndex: k,
        defId: def.id,
        name: sym > 1 ? `${def.shortName} #${k + 1}` : def.shortName,
        placement: 'radial',
        anchorGroup,
        unitGroup: xformGroup,
        solarPivot: unitSolarPivot,
        solarRig: built.solarRigs[0],
        radiatorRig: built.radiatorRigs[0],
        landingLegRig: unitLegRig,
        parachuteRig: unitChuteRig,
        rcsRig: built.rcsBlocks[0],
        engineGimbalRig: built.engineGimbals[0],
        plumes: built.plumeGroups,
        radiatorMaterials: built.radiatorMaterials,
        tpsMaterials: built.tpsMaterials,
        rcsForceN: (def.rcsForceKN ?? 0) * 1000,
        reactionWheelTorqueNm: def.reactionWheelTorqueKNm
          ? [
              def.reactionWheelTorqueKNm[0] * 1000,
              def.reactionWheelTorqueKNm[1] * 1000,
              def.reactionWheelTorqueKNm[2] * 1000,
            ]
          : [0, 0, 0],
        aeroLiftCoeff: def.aeroWing?.liftCoeff ?? (aeroSpec.isWingPanel ? 1.18 : 0.32),
        panelFaceNormalLocal: isSolar ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1),
        reentryMeshes,
        reentryUniforms,
        occluderMeshes: unitOccluderMeshes,
        localCenter: localWingPos,
        radiusM: Math.max(def.diameter / 2, wingReach * 0.45),
        heightM: def.height,
        frontalAreaM2: aeroSpec.frontalAreaM2,
        sideAreaM2: aeroSpec.sideAreaM2,
        wingPlanformM2: aeroSpec.wingPlanformM2,
        isWingPanel: aeroSpec.isWingPanel,
        isAerobrakeShield: false,
        isFragileRadial: !isTank && aeroSpec.isFragileRadial,
        isCrewPart: Boolean(def.customizableHabitat || (def.crewCapacity ?? 0) > 0),
        dryMassKg: def.dryMassKg,
        tankPropellant: def.tank?.propellant,
        tankCapacityKg: def.tank?.capacityKg ?? 0,
        maxTempK: aeroSpec.maxTempK,
        maxQPa: aeroSpec.maxQPa,
        tempK: 285,
        heatFluxKWm2: 0,
        lastDragN: 0,
        detached: false,
      });

      if (options.selectedUid === inst.uid) {
        const marker = new THREE.Mesh(
          new THREE.SphereGeometry(0.55, 12, 10),
          new THREE.MeshBasicMaterial({
            color: 0x38d6ff,
            wireframe: true,
            transparent: true,
            opacity: 0.72,
          })
        );
        marker.position.copy(mountWorldPos);
        overlayGroup.add(marker);
      }
    }

    if (xformCopies.length > 0) {
      transformBindings.set(inst.uid, {
        uid: inst.uid,
        primary: xformCopies[0],
        mirrors: xformCopies.slice(1),
        placement: 'radial',
        symmetryMode: isMirror ? 'mirror' : 'radial',
      });
    }
  }

  // 4. Interactive KSP-style Green Attachment Nodes (Stack + 4 Sideways Docking Hub Ports + Branch Ends!)
  const attachNodes: AttachNodeHandle[] = [];
  if (options.showAttachNodes) {
    const stackNodeMat = new THREE.MeshBasicMaterial({
      color: 0x32e88a,
      transparent: true,
      opacity: 0.85,
    });
    const sideNodeMat = new THREE.MeshBasicMaterial({
      color: 0x38d6ff, // Crisp cyan-emerald tint distinguishes sideways construction ports!
      transparent: true,
      opacity: 0.88,
    });
    const nodeRingMat = new THREE.MeshBasicMaterial({
      color: 0xb8ffe0,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });

    const addStackNode = (y: number, insertIndex: number, radiusScale = 0.72) => {
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(radiusScale, 16, 12),
        stackNodeMat.clone()
      );
      sphere.position.set(0, y, 0);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(radiusScale * 1.35, 12, 10), nodeRingMat);
      sphere.add(halo);
      nodesGroup.add(sphere);

      const handle: AttachNodeHandle = {
        mesh: sphere,
        kind: 'stack',
        insertIndex,
        worldPos: new THREE.Vector3(0, y, 0),
        worldDir: new THREE.Vector3(0, insertIndex === 0 ? 1 : -1, 0),
      };
      sphere.userData.attachNodeHandle = handle;
      attachNodes.push(handle);
    };

    const addSideNode = (
      parentFrame: PartFrameInfo,
      localPos: [number, number, number],
      localDir: [number, number, number],
      radiusScale = 0.56
    ) => {
      const key = `${parentFrame.uid}:${Math.round(localDir[0])}:${Math.round(
        localDir[1]
      )}:${Math.round(localDir[2])}`;
      if (occupiedPortKeys.has(key)) return;

      const worldPos = new THREE.Vector3(localPos[0], localPos[1], localPos[2])
        .applyQuaternion(parentFrame.quaternion)
        .add(parentFrame.position);
      const worldDir = new THREE.Vector3(localDir[0], localDir[1], localDir[2])
        .applyQuaternion(parentFrame.quaternion)
        .normalize();

      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(radiusScale, 16, 12),
        sideNodeMat.clone()
      );
      sphere.position.copy(worldPos);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(radiusScale * 1.38, 12, 10), nodeRingMat);
      sphere.add(halo);
      nodesGroup.add(sphere);

      const handle: AttachNodeHandle = {
        mesh: sphere,
        kind: 'side',
        parentUid: parentFrame.uid,
        attachLocalPos: localPos,
        attachDir: localDir,
        worldPos,
        worldDir,
      };
      sphere.userData.attachNodeHandle = handle;
      attachNodes.push(handle);
    };

    // A. Main stack nodes
    if (blueprint.stack.length === 0) {
      addStackNode(0, 0, 1.0);
    } else {
      const first = layoutMap.get(blueprint.stack[0].uid);
      if (first) addStackNode(first.y + first.height / 2 + 0.45, 0, 0.8);
      for (let i = 0; i < blueprint.stack.length - 1; i++) {
        const cur = layoutMap.get(blueprint.stack[i].uid);
        if (!cur) continue;
        addStackNode(cur.y - cur.height / 2, i + 1, 0.52);
      }
      const last = layoutMap.get(blueprint.stack[blueprint.stack.length - 1].uid);
      if (last) addStackNode(last.y - last.height / 2 - 0.45, blueprint.stack.length, 0.8);
    }

    // B. 4 Extra Sideways Construction Attach Nodes on every Pressurized Docking & Airlock Hub (+X, -X, +Z, -Z)!
    for (const frame of partFrames.values()) {
      const def = PART_MAP[frame.defId];
      if (!def) continue;
      if (def.hasSideAttachPorts) {
        const portDist = frame.radius * 0.92 + 0.3;
        addSideNode(frame, [portDist, 0, 0], [1, 0, 0], 0.58);
        addSideNode(frame, [-portDist, 0, 0], [-1, 0, 0], 0.58);
        addSideNode(frame, [0, 0, portDist], [0, 0, 1], 0.58);
        addSideNode(frame, [0, 0, -portDist], [0, 0, -1], 0.58);
      }
    }

    // C. Outer free end construction node on every sideways 'node' part (for chaining sideways wings/modules!)
    for (const inst of nodeParts) {
      const frame = partFrames.get(inst.uid);
      const def = PART_MAP[inst.defId];
      if (!frame || !def || def.engine) continue;
      addSideNode(frame, [0, frame.height * 0.5 + 0.2, 0], [0, 1, 0], 0.54);
    }
  }

  // 5. Radiation Field & Shadow Shield Cone Visualization
  if (options.showRadOverlay) {
    for (const inst of blueprint.stack) {
      const def = PART_MAP[inst.defId];
      const t = layoutMap.get(inst.uid);
      if (!def || !t) continue;

      const rad = (def.power?.radSvHr1m ?? 0) + (def.engine?.activeRadSvHr1m ?? 0);
      if (rad > 10) {
        const radRadius = Math.min(14, 3.8 + Math.log10(rad) * 2.4);
        const aura = new THREE.Mesh(
          new THREE.SphereGeometry(radRadius, 24, 18),
          new THREE.MeshBasicMaterial({
            color: 0xff3b5c,
            transparent: true,
            opacity: 0.14,
            depthWrite: false,
          })
        );
        aura.position.set(0, t.y, 0);
        overlayGroup.add(aura);

        const wire = new THREE.Mesh(
          new THREE.SphereGeometry(radRadius, 14, 10),
          new THREE.MeshBasicMaterial({
            color: 0xff5a7a,
            transparent: true,
            opacity: 0.28,
            wireframe: true,
          })
        );
        wire.position.set(0, t.y, 0);
        overlayGroup.add(wire);
      }

      if (def.shield) {
        const coneH = Math.max(16, totalHeightM * 0.72);
        const halfRad = (def.shield.coneHalfAngleDeg * Math.PI) / 180;
        const topR = t.radius + Math.tan(halfRad) * coneH * 0.45;
        const cone = new THREE.Mesh(
          new THREE.CylinderGeometry(topR, t.radius * 1.05, coneH, 28, 1, true),
          new THREE.MeshBasicMaterial({
            color: 0x32e88a,
            transparent: true,
            opacity: 0.11,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        cone.position.set(0, t.y + coneH / 2 + t.height * 0.35, 0);
        overlayGroup.add(cone);
      }
    }
  }

  // 6. Center of Mass (CoM), Center of Pressure (CoP) & Thrust Vector Overlay (always visible through hull!)
  if (options.showComOverlay && options.analysis) {
    const [cx, cy, cz] = options.analysis.centerOfMass;
    const [px, py, pz] = options.analysis.centerOfPressure;
    const comPos = new THREE.Vector3(cx, cy, cz);
    const copPos = new THREE.Vector3(px, py, pz);

    // --- Center of Mass (CoM): Classic KSP-style Yellow/Black Sphere + Orthogonal Gimbal Rings + Crosshairs ---
    const comGroup = new THREE.Group();
    comGroup.position.copy(comPos);

    const comSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 20, 16),
      new THREE.MeshBasicMaterial({
        color: 0xffd026,
        depthTest: false,
        depthWrite: false,
        transparent: true,
        opacity: 0.96,
      })
    );
    comSphere.renderOrder = 50;
    comGroup.add(comSphere);

    const darkRingMat = new THREE.MeshBasicMaterial({
      color: 0x0b0f16,
      depthTest: false,
      depthWrite: false,
    });
    const goldRingMat = new THREE.MeshBasicMaterial({
      color: 0xffd026,
      depthTest: false,
      depthWrite: false,
    });

    for (const rot of [
      [0, 0, 0],
      [Math.PI / 2, 0, 0],
      [0, Math.PI / 2, 0],
    ] as [number, number, number][]) {
      const rDark = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.1, 10, 32), darkRingMat);
      rDark.rotation.set(rot[0], rot[1], rot[2]);
      rDark.renderOrder = 51;
      comGroup.add(rDark);

      const rGold = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.055, 8, 32), goldRingMat);
      rGold.rotation.set(rot[0], rot[1], rot[2]);
      rGold.renderOrder = 51;
      comGroup.add(rGold);
    }

    // Crosshair pins along X, Y, Z axes around CoM
    const pinGeo = new THREE.CylinderGeometry(0.055, 0.055, 4.4, 8);
    const pinY = new THREE.Mesh(pinGeo, goldRingMat);
    pinY.renderOrder = 51;
    const pinX = new THREE.Mesh(pinGeo, goldRingMat);
    pinX.rotation.z = Math.PI / 2;
    pinX.renderOrder = 51;
    const pinZ = new THREE.Mesh(pinGeo, goldRingMat);
    pinZ.rotation.x = Math.PI / 2;
    pinZ.renderOrder = 51;
    comGroup.add(pinX, pinY, pinZ);
    overlayGroup.add(comGroup);

    // --- Center of Pressure (CoP / Aerodynamic Center): Classic Electric Blue/Cyan Sphere + Fin Cross + Aero Arrow ---
    const copGroup = new THREE.Group();
    copGroup.position.copy(copPos);

    const copSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.88, 20, 16),
      new THREE.MeshBasicMaterial({
        color: 0x26b8ff,
        depthTest: false,
        depthWrite: false,
        transparent: true,
        opacity: 0.94,
      })
    );
    copSphere.renderOrder = 52;
    copGroup.add(copSphere);

    const cyanMat = new THREE.MeshBasicMaterial({
      color: 0x62e2ff,
      depthTest: false,
      depthWrite: false,
    });
    const copRingH = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.085, 10, 32), cyanMat);
    copRingH.rotation.x = Math.PI / 2;
    copRingH.renderOrder = 53;
    copGroup.add(copRingH);

    // 4 Swept aerodynamic indicator fins around CoP sphere
    const finGeo = new THREE.BoxGeometry(2.8, 0.14, 0.55);
    const finA = new THREE.Mesh(finGeo, cyanMat);
    finA.renderOrder = 53;
    const finB = new THREE.Mesh(finGeo, cyanMat);
    finB.rotation.y = Math.PI / 2;
    finB.renderOrder = 53;
    copGroup.add(finA, finB);

    // Aerodynamic lift/pressure vector arrow emerging from CoP
    const copArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 0, 0),
      4.4,
      0x38d6ff,
      1.25,
      0.72
    );
    copArrow.traverse((obj) => {
      const m = (obj as THREE.Mesh).material;
      if (m && !Array.isArray(m)) {
        m.depthTest = false;
        m.depthWrite = false;
      }
      obj.renderOrder = 53;
    });
    copGroup.add(copArrow);
    overlayGroup.add(copGroup);

    // --- Stability Spine connecting CoM <-> CoP (Green = Stable CoP aft of CoM, Amber = Neutral, Red = Unstable!) ---
    if (comPos.distanceTo(copPos) > 0.2) {
      const margin = options.analysis.aeroStaticMarginM;
      const linkColor = margin > 0.4 ? 0x32e88a : margin > -0.4 ? 0xffb02e : 0xff4d6a;
      const linkGeo = new THREE.BufferGeometry().setFromPoints([comPos, copPos]);
      const linkLine = new THREE.Line(
        linkGeo,
        new THREE.LineBasicMaterial({
          color: linkColor,
          depthTest: false,
          depthWrite: false,
        })
      );
      linkLine.renderOrder = 49;
      overlayGroup.add(linkLine);
    }

    if (options.analysis.totalThrustKN > 0) {
      const arrowLen = Math.max(8, totalHeightM * 0.35);
      const arrow = new THREE.ArrowHelper(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(cx, -totalHeightM / 2 - 2, cz),
        arrowLen,
        0xff66cc,
        2.2,
        1.2
      );
      overlayGroup.add(arrow);
    }
  }

  if (options.analysis && radiatorMaterials.length > 0) {
    updateRadiatorMaterials(radiatorMaterials, options.analysis.equilibriumTempK);
  }

  return {
    root,
    partsGroup,
    overlayGroup,
    nodesGroup,
    attachNodes,
    stackHitMeshes,
    allPartMeshes,
    radiatorMaterials,
    tpsMaterials,
    plumes,
    solarPivots,
    solarRigs,
    radiatorRigs,
    landingLegs,
    parachutes,
    rcsBlocks,
    engineGimbals,
    layoutMap,
    partFrames,
    transformBindings,
    flightParts,
    totalHeightM,
  };
}

const tempColor = new THREE.Color();

export function updateRadiatorMaterials(
  materials: THREE.MeshStandardMaterial[],
  tempK: number
): void {
  kelvinToEmissiveColor(tempK, tempColor);
  const intensity = tempK < 520 ? 0 : Math.min(2.6, 0.35 + ((tempK - 520) / 600) * 1.45);
  for (const mat of materials) {
    mat.emissive.copy(tempColor);
    mat.emissiveIntensity = intensity;
  }
}

export function updateEnginePlumes(
  plumes: BuiltPartHandles['plumeGroups'],
  throttle: number,
  enabledEngineDefIds: Set<string>,
  propellantHasFuel: (defId: string) => boolean,
  powerFactor: number,
  vasimrMode: number,
  timeSec: number,
  atmoPressureFrac = 0,
  dtReal = 0.016
): void {
  // Continuous atmospheric adaptation:
  //  pAtmo = 0.0 (vacuum: wide billowing under-expanded fan, zero shock diamonds)
  //  pAtmo = 0.05..0.4 (mid-atmosphere: expanding luminous cone, faint broad shock waves)
  //  pAtmo = 1.0 (sea level: tightly collimated over-expanded supersonic jet + crisp Mach shock diamonds!)
  const pAtmo = Math.max(0, Math.min(1, atmoPressureFrac));
  const pCurve = Math.pow(pAtmo, 0.44);
  const shockVis = Math.max(0, Math.min(1, (pAtmo - 0.025) / 0.36));
  const dt = Math.min(0.05, Math.max(0.004, dtReal));

  for (const p of plumes) {
    const def = PART_MAP[p.defId];
    if (!def?.engine) continue;
    const eng = def.engine;
    const cls = p.engineClass;
    const isElectric = cls === 'vasimr' || cls === 'ion';
    const effThrottle =
      throttle *
      (enabledEngineDefIds.has(p.defId) && propellantHasFuel(p.defId) ? 1 : 0) *
      (isElectric ? powerFactor : 1);

    if (effThrottle <= 0.005) {
      p.group.visible = false;
      if (p.light) p.light.intensity = 0;
      continue;
    }

    p.group.visible = true;
    const seedOffset = p.uid.length * 2.13;
    const nR = Math.max(0.28, p.nozzleR);
    // Scale physical plume prominence dynamically from actual engine thrust & Isp specs!
    const thrustScale = Math.max(0.68, Math.min(1.55, Math.pow(Math.max(15, eng.thrustKN) / 650, 0.26)));
    const ispNorm = Math.max(0.75, Math.min(2.1, eng.ispSec / 420));
    const rumble =
      cls === 'chemical'
        ? 0.94 + 0.06 * Math.sin(timeSec * 58 + seedOffset) + 0.03 * Math.cos(timeSec * 93)
        : cls === 'gas-ntr'
        ? 0.95 + 0.055 * Math.sin(timeSec * 38 + seedOffset)
        : 0.98 + 0.02 * Math.sin(timeSec * 24 + seedOffset);

    const cu = p.coreUniforms;
    const ou = p.outerUniforms;

    let coreLen = 18 * thrustScale;
    let outerLen = 22 * thrustScale;
    let coreExpVac = 3.2 * ispNorm;
    let coreExpSL = 0.12;
    let outerExpVac = 5.4 * ispNorm;
    let outerExpSL = 0.62;
    let shockFreq = 5.2;
    let flowSpeed = 4.6;
    let vacSpread = 3.8;
    let slSpread = 0.35;
    let particleSizeScale = 1.0;

    // 1. Configure Engine-Spec & Atmospheric-Pressure Volumetric Shader Uniforms!
    if (cls === 'chemical') {
      // Methalox (LCH4 / LOX, 2500 kN):
      // Sea level: intense cobalt-violet inner methane flame + golden-orange fuel-rich afterburning sheath + razor Mach diamonds!
      // Vacuum: massive gossamer peach-violet / blue-white under-expanded bell plume!
      coreLen = (15.0 + pCurve * 8.5) * thrustScale * (0.42 + 0.68 * effThrottle) * rumble;
      outerLen = coreLen * (1.28 - pCurve * 0.12);
      coreExpVac = 4.1;
      coreExpSL = 0.06;
      outerExpVac = 6.8;
      outerExpSL = 0.68;
      shockFreq = 5.6;
      flowSpeed = 6.2 + pCurve * 2.2;
      vacSpread = 5.2;
      slSpread = 0.42;
      particleSizeScale = 1.15;

      // Core color: translucent electric cobalt-violet methane combustion core (lets Mach diamonds shine cleanly inside!)
      cu.uCoreColor.value.setRGB(0.95, 0.92, 1.0);
      cu.uMidColor.value.setRGB(0.46 - pCurve * 0.16, 0.56 - pCurve * 0.04, 1.0);
      cu.uTailColor.value.setRGB(
        0.98 * pCurve + 0.44 * (1 - pCurve),
        0.44 * pCurve + 0.52 * (1 - pCurve),
        0.12 * pCurve + 0.98 * (1 - pCurve)
      );

      // Outer sheath: fiery golden-orange afterburning fuel-rich shear layer at sea level -> gossamer violet bell in vacuum!
      ou.uCoreColor.value.setRGB(1.0, 0.74 - pCurve * 0.12, 0.46 - pCurve * 0.28);
      ou.uMidColor.value.setRGB(
        0.54 * (1 - pCurve) + 1.0 * pCurve,
        0.48 * (1 - pCurve) + 0.48 * pCurve,
        0.98 * (1 - pCurve) + 0.1 * pCurve
      );
      ou.uTailColor.value.setRGB(
        0.38 * (1 - pCurve) + 0.96 * pCurve,
        0.34 * (1 - pCurve) + 0.24 * pCurve,
        0.86 * (1 - pCurve) + 0.04 * pCurve
      );

      cu.uBrightness.value = (0.42 + pCurve * 0.24) * effThrottle;
      ou.uBrightness.value = (0.28 + pCurve * 0.34) * effThrottle;
      cu.uPinchAmp.value = pCurve * 0.28;
      ou.uPinchAmp.value = pCurve * 0.16;
      cu.uShockIntensity.value = shockVis * 0.58;
      ou.uShockIntensity.value = shockVis * 0.14;
      cu.uTurbAmp.value = 0.05 + pCurve * 0.06;
      ou.uTurbAmp.value = 0.08 + pCurve * 0.12;
      cu.uWaveAmp.value = 0;
      ou.uWaveAmp.value = 0;

      p.shockMat.uniforms.uColor.value.setRGB(0.58, 0.82, 1.0);
      p.shockMat.uniforms.uCoreColor.value.setRGB(1.0, 0.96, 0.88);
    } else if (cls === 'solid-ntr') {
      // Solid-Core NTR (Superheated LH2, 920s Isp): crystal-clean incandescent white -> pale ice-cyan hydrogen lance!
      coreLen = (17.5 + pCurve * 6.5) * thrustScale * (0.45 + 0.65 * effThrottle) * rumble;
      outerLen = coreLen * 1.24;
      coreExpVac = 3.6;
      coreExpSL = 0.08;
      outerExpVac = 5.6;
      outerExpSL = 0.52;
      shockFreq = 5.0;
      flowSpeed = 5.5 + pCurve * 1.6;
      vacSpread = 4.2;
      slSpread = 0.34;
      particleSizeScale = 1.05;

      cu.uCoreColor.value.setRGB(1.0, 1.0, 1.0);
      cu.uMidColor.value.setRGB(0.76, 0.94, 1.0);
      cu.uTailColor.value.setRGB(0.46, 0.82, 1.0);

      ou.uCoreColor.value.setRGB(0.86, 0.96, 1.0);
      ou.uMidColor.value.setRGB(0.54, 0.85, 1.0);
      ou.uTailColor.value.setRGB(0.32, 0.66, 0.98);

      cu.uBrightness.value = (0.48 + pCurve * 0.26) * effThrottle;
      ou.uBrightness.value = (0.24 + pCurve * 0.24) * effThrottle;
      cu.uPinchAmp.value = pCurve * 0.24;
      ou.uPinchAmp.value = pCurve * 0.12;
      cu.uShockIntensity.value = shockVis * 0.52;
      ou.uShockIntensity.value = shockVis * 0.12;
      cu.uTurbAmp.value = 0.035 + pCurve * 0.04;
      ou.uTurbAmp.value = 0.055 + pCurve * 0.07;
      cu.uWaveAmp.value = 0;
      ou.uWaveAmp.value = 0;

      p.shockMat.uniforms.uColor.value.setRGB(0.68, 0.92, 1.0);
      p.shockMat.uniforms.uCoreColor.value.setRGB(1.0, 1.0, 1.0);
    } else if (cls === 'gas-ntr') {
      // Gas-Core Nuclear Lightbulb Torch (2600s Isp, 1800 kN): blazing UV-cyan radiative plasma spear!
      coreLen = (24.0 + pCurve * 7.5) * thrustScale * (0.48 + 0.68 * effThrottle) * rumble;
      outerLen = coreLen * 1.26;
      coreExpVac = 4.2;
      coreExpSL = 0.16;
      outerExpVac = 6.5;
      outerExpSL = 0.72;
      shockFreq = 4.5;
      flowSpeed = 7.4 + pCurve * 2.0;
      vacSpread = 4.8;
      slSpread = 0.48;
      particleSizeScale = 1.35;

      cu.uCoreColor.value.setRGB(0.95, 1.0, 1.0);
      cu.uMidColor.value.setRGB(0.36, 0.96, 1.0);
      cu.uTailColor.value.setRGB(0.14, 0.74, 1.0);

      ou.uCoreColor.value.setRGB(0.62, 0.98, 1.0);
      ou.uMidColor.value.setRGB(0.22, 0.86, 1.0);
      ou.uTailColor.value.setRGB(0.18, 0.48, 1.0);

      cu.uBrightness.value = (0.62 + pCurve * 0.30) * effThrottle;
      ou.uBrightness.value = (0.34 + pCurve * 0.28) * effThrottle;
      cu.uPinchAmp.value = pCurve * 0.26;
      ou.uPinchAmp.value = pCurve * 0.14;
      cu.uShockIntensity.value = shockVis * 0.58;
      ou.uShockIntensity.value = shockVis * 0.16;
      cu.uTurbAmp.value = 0.06 + pCurve * 0.07;
      ou.uTurbAmp.value = 0.09 + pCurve * 0.1;
      cu.uWaveAmp.value = 0;
      ou.uWaveAmp.value = 0;

      p.shockMat.uniforms.uColor.value.setRGB(0.32, 0.96, 1.0);
      p.shockMat.uniforms.uCoreColor.value.setRGB(1.0, 1.0, 1.0);
    } else if (cls === 'vasimr') {
      // Live Isp-Reactive VASIMR Magnetic Nozzle (3,000s thick magenta -> 11,500s razor-long electric violet!)
      coreLen = (12.0 + vasimrMode * 13.5) * (0.48 + 0.65 * effThrottle) * rumble;
      outerLen = coreLen * 1.18;
      coreExpVac = 1.85 - vasimrMode * 1.25;
      coreExpSL = 0.18;
      outerExpVac = 3.2 - vasimrMode * 1.85;
      outerExpSL = 0.42;
      shockFreq = 3.4;
      flowSpeed = 4.2 + vasimrMode * 3.6;
      vacSpread = 2.6 - vasimrMode * 1.3;
      slSpread = 0.36;
      particleSizeScale = 0.95 - vasimrMode * 0.25;

      const hue = 0.84 - vasimrMode * 0.19; // magenta (0.84) -> electric indigo-violet (0.65)
      tempColor.setHSL(hue, 0.92, 0.86);
      cu.uCoreColor.value.copy(tempColor);
      tempColor.setHSL(hue, 0.95, 0.62);
      cu.uMidColor.value.copy(tempColor);
      tempColor.setHSL(hue - 0.05, 0.92, 0.48);
      cu.uTailColor.value.copy(tempColor);

      tempColor.setHSL(hue, 0.88, 0.68);
      ou.uCoreColor.value.copy(tempColor);
      tempColor.setHSL(hue - 0.03, 0.92, 0.54);
      ou.uMidColor.value.copy(tempColor);
      tempColor.setHSL(hue - 0.08, 0.9, 0.38);
      ou.uTailColor.value.copy(tempColor);

      cu.uBrightness.value = 0.72 * effThrottle;
      ou.uBrightness.value = (0.34 - vasimrMode * 0.08) * effThrottle;
      cu.uPinchAmp.value = pCurve * 0.14;
      ou.uPinchAmp.value = pCurve * 0.08;
      cu.uShockIntensity.value = shockVis * 0.35;
      ou.uShockIntensity.value = 0;
      cu.uTurbAmp.value = 0.03;
      ou.uTurbAmp.value = 0.05;
      cu.uWaveAmp.value = 0.85;
      ou.uWaveAmp.value = 0.55;
    } else {
      // Nested Hall-Effect Xenon Ion Cluster (4 collimated turquoise beamlets!)
      coreLen = 13.5 * (0.48 + 0.62 * effThrottle);
      outerLen = coreLen * 1.15;
      coreExpVac = 0.48;
      coreExpSL = 0.16;
      outerExpVac = 1.05;
      outerExpSL = 0.32;
      shockFreq = 2.0;
      flowSpeed = 3.8;
      vacSpread = 0.95;
      slSpread = 0.28;
      particleSizeScale = 0.62;

      cu.uCoreColor.value.setRGB(0.76, 1.0, 1.0);
      cu.uMidColor.value.setRGB(0.18, 0.92, 1.0);
      cu.uTailColor.value.setRGB(0.08, 0.62, 1.0);

      ou.uCoreColor.value.setRGB(0.32, 0.94, 1.0);
      ou.uMidColor.value.setRGB(0.12, 0.78, 1.0);
      ou.uTailColor.value.setRGB(0.06, 0.48, 0.96);

      cu.uBrightness.value = 0.68 * effThrottle;
      ou.uBrightness.value = 0.28 * effThrottle;
      cu.uPinchAmp.value = 0;
      ou.uPinchAmp.value = 0;
      cu.uShockIntensity.value = 0;
      ou.uShockIntensity.value = 0;
      cu.uTurbAmp.value = 0.015;
      ou.uTurbAmp.value = 0.025;
      cu.uWaveAmp.value = 0;
      ou.uWaveAmp.value = 0;
    }

    // Apply shared geometry & expansion uniforms to volumetric core and outer sheath
    const beamNozzleR = cls === 'ion' ? nR * 0.25 : nR;
    cu.uTime.value = timeSec + seedOffset;
    cu.uThrottle.value = effThrottle;
    cu.uNozzleR.value = beamNozzleR;
    cu.uLength.value = coreLen;
    cu.uStartRad.value = cls === 'chemical' ? 0.86 - pCurve * 0.1 : 0.84;
    cu.uExpansion.value = coreExpVac * (1 - pCurve) + coreExpSL * pCurve;
    cu.uExpPower.value = 1.28 - pCurve * 0.32;
    cu.uShockFreq.value = shockFreq;
    cu.uFlowSpeed.value = flowSpeed;
    cu.uNoiseScale.value = cls === 'vasimr' ? 4.2 : 5.6;
    cu.uEdgeSoftness.value = 1.35 + (1 - pCurve) * 0.45;

    ou.uTime.value = timeSec + seedOffset + 1.7;
    ou.uThrottle.value = effThrottle;
    ou.uNozzleR.value = beamNozzleR;
    ou.uLength.value = outerLen;
    ou.uStartRad.value = cls === 'chemical' ? 1.02 - pCurve * 0.06 : 0.98;
    ou.uExpansion.value = outerExpVac * (1 - pCurve) + outerExpSL * pCurve;
    ou.uExpPower.value = 1.18 - pCurve * 0.24;
    ou.uShockFreq.value = shockFreq;
    ou.uFlowSpeed.value = flowSpeed * 0.82;
    ou.uNoiseScale.value = 4.2;
    ou.uEdgeSoftness.value = 1.95 + (1 - pCurve) * 0.65;

    // 2. Sculpted 3D Volumetric Mach Shock Diamonds (visible in atmosphere, absent in vacuum!)
    const showShocks = !isElectric && shockVis > 0.02;
    p.shockGroup.visible = showShocks;
    if (showShocks) {
      const shockCount = p.shockMeshes.length;
      const cellSpacing = coreLen / (shockFreq * 1.04);
      p.shockMat.uniforms.uOpacity.value = Math.min(0.95, shockVis * 0.92 * effThrottle * rumble);
      for (let k = 0; k < shockCount; k++) {
        const dm = p.shockMeshes[k];
        const yNode = -(k + 0.54) * cellSpacing;
        if (-yNode > coreLen * 0.86) {
          dm.visible = false;
          continue;
        }
        dm.visible = true;
        const decay = Math.pow(1 - k / (shockCount + 0.5), 0.68);
        const pulse = 0.93 + 0.1 * Math.sin(timeSec * 52 + k * 1.45 + seedOffset);
        const radW = nR * (0.50 + (1 - pCurve) * 0.26) * decay * pulse;
        const lenY = cellSpacing * 0.34 * decay * (0.88 + pCurve * 0.22);
        dm.position.set(0, yNode, 0);
        dm.scale.set(radW, lenY, radW);
      }
    }

    // 3. High-Density Volumetric Flow Wisps, Turbulence Eddies & Combustion Sparks (540-720 particles!)
    const count = p.particleCount;
    const activeSpread = vacSpread * (1 - pCurve) + slSpread * pCurve;
    const pos = p.positions;
    const col = p.colors;
    const sizes = p.sizes;
    const alphas = p.alphas;
    const ages = p.ages;
    const seeds = p.seeds;
    const pFlowRate = flowSpeed * 0.44;
    const baseSize = (1.35 + (1 - pCurve) * 1.05) * nR * particleSizeScale;

    for (let i = 0; i < count; i++) {
      const sRad = seeds[i * 3];
      const sAng = seeds[i * 3 + 1];
      const sJit = seeds[i * 3 + 2];

      let age = ages[i] + dt * pFlowRate * (0.78 + sJit * 0.48);
      if (age >= 1.0) age -= Math.floor(age);
      ages[i] = age;

      const y = -0.1 - age * outerLen * 1.04;
      const shockWave = Math.sin(age * shockFreq * Math.PI * 2 - timeSec * 16);
      const shockPinch = 1.0 - pCurve * 0.2 * shockWave * Math.exp(-age * 1.4);
      const expCurve = Math.pow(age, 1.24 - pCurve * 0.28);

      if (cls === 'ion') {
        const beamIdx = i % 4;
        const bAng = (beamIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bOff = nR * 0.52;
        const localR = (0.12 + expCurve * activeSpread * 0.34) * Math.sqrt(sRad);
        const angle = sAng + timeSec * 1.6;
        pos[i * 3] = Math.cos(bAng) * bOff + Math.cos(angle) * localR;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(bAng) * bOff + Math.sin(angle) * localR;
      } else {
        const coreBias = Math.pow(sRad, 0.65 + pCurve * 0.35);
        const radEnv = nR * (0.76 + expCurve * activeSpread) * shockPinch;
        const swirl =
          cls === 'gas-ntr'
            ? timeSec * 6.4 + age * 7.5
            : cls === 'vasimr'
            ? timeSec * (3.6 + vasimrMode * 4.2) + age * 9.0
            : timeSec * 2.4;
        const angle = sAng + swirl;
        const rLocal = radEnv * coreBias;
        const turb = (sJit - 0.5) * (0.18 + age * (0.45 + pCurve * 0.42)) * nR;
        pos[i * 3] = Math.cos(angle) * rLocal + turb;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(angle) * rLocal - turb * 0.65;
      }

      const isSpark = cls === 'chemical' && pCurve > 0.2 && sJit > 0.84;
      const shockNode =
        showShocks && sRad < 0.32
          ? Math.pow(Math.max(0, Math.sin(age * shockFreq * Math.PI)), 7.0) * shockVis * (1 - age * 0.5)
          : 0;

      let cr = 1;
      let cg = 1;
      let cb = 1;
      let alpha = 0.24;

      if (cls === 'chemical') {
        if (isSpark) {
          // Bright fiery combustion spark/ember streak at sea level!
          cr = 1.0;
          cg = 0.84 - age * 0.45;
          cb = 0.35 - age * 0.3;
          alpha = (0.55 + pCurve * 0.35) * (1 - age) * effThrottle;
        } else {
          const vacR = 0.48 + (1 - age) * 0.52;
          const vacG = 0.54 + (1 - age) * 0.38;
          const vacB = 1.0;

          const slR = sRad < 0.38 ? 0.68 + (1 - age) * 0.32 : 1.0;
          const slG = sRad < 0.38 ? 0.76 + (1 - age) * 0.22 : 0.72 - age * 0.44;
          const slB = sRad < 0.38 ? 1.0 : Math.max(0.08, 0.38 - age * 0.34);

          cr = Math.min(1, vacR * (1 - pCurve) + slR * pCurve + shockNode * 0.35);
          cg = Math.min(1, vacG * (1 - pCurve) + slG * pCurve + shockNode * 0.32);
          cb = Math.min(1, vacB * (1 - pCurve) + slB * pCurve + shockNode * 0.3);
          alpha = (0.11 + pCurve * 0.08 + shockNode * 0.2) * Math.pow(1 - age, 0.92) * effThrottle;
        }
      } else if (cls === 'solid-ntr') {
        cr = Math.min(1, 0.74 + (1 - age) * 0.26 + shockNode * 0.2);
        cg = Math.min(1, 0.92 + (1 - age) * 0.08 + shockNode * 0.08);
        cb = 1.0;
        alpha = (0.11 + pCurve * 0.08 + shockNode * 0.18) * Math.pow(1 - age, 0.94) * effThrottle;
      } else if (cls === 'gas-ntr') {
        cr = Math.min(1, 0.34 + (1 - age) * 0.66 + shockNode * 0.35);
        cg = Math.min(1, 0.92 + (1 - age) * 0.08);
        cb = 1.0;
        alpha = (0.15 + pCurve * 0.10 + shockNode * 0.22) * Math.pow(1 - age, 0.84) * effThrottle;
      } else if (cls === 'vasimr') {
        const rfWave = Math.pow(
          Math.max(0, Math.sin((age * 5.2 - timeSec * (flowSpeed * 0.55)) * Math.PI)),
          4.0
        );
        const hue = 0.84 - vasimrMode * 0.19;
        tempColor.setHSL(hue, 0.92, 0.6 + rfWave * 0.22 + (1 - age) * 0.12);
        cr = tempColor.r;
        cg = tempColor.g;
        cb = tempColor.b;
        alpha = (0.18 + rfWave * 0.22) * Math.pow(1 - age, 0.9) * effThrottle;
      } else {
        cr = 0.18 + (1 - age) * 0.36;
        cg = 0.9 + (1 - age) * 0.1;
        cb = 1.0;
        alpha = 0.2 * Math.pow(1 - age, 0.95) * effThrottle;
      }

      const entryFade = Math.min(1, age * 18);
      col[i * 3] = cr;
      col[i * 3 + 1] = cg;
      col[i * 3 + 2] = cb;
      alphas[i] = Math.min(0.92, alpha * entryFade);

      const grow = isSpark ? 0.28 + age * 0.22 : 0.72 + age * (2.8 - pCurve * 1.45);
      sizes[i] = baseSize * grow * (0.76 + sJit * 0.54) * (1 + shockNode * 0.35);
    }

    const geo = p.points.geometry;
    (geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (geo.getAttribute('aColor') as THREE.BufferAttribute).needsUpdate = true;
    (geo.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true;
    (geo.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;

    // 4. Animate incandescent throat glow disc + spec/pressure-adaptive PointLight
    p.throatGlow.scale.set(
      (0.92 + 0.24 * effThrottle) * rumble,
      0.38 + 0.24 * pCurve,
      (0.92 + 0.24 * effThrottle) * rumble
    );
    const tgMat = p.throatGlow.material as THREE.MeshBasicMaterial;
    tgMat.opacity = Math.min(0.96, (0.55 + 0.4 * effThrottle) * rumble);
    if (cls === 'chemical') {
      tgMat.color.setRGB(1.0, 0.9 - pCurve * 0.06, 0.78 - pCurve * 0.22);
    } else if (cls === 'vasimr') {
      tgMat.color.setHSL(0.84 - vasimrMode * 0.19, 0.9, 0.76);
    }

    if (p.light) {
      const baseInt =
        (cls === 'gas-ntr'
          ? 12.0
          : cls === 'chemical'
          ? 7.2 + pCurve * 4.5
          : cls === 'solid-ntr'
          ? 6.2
          : cls === 'vasimr'
          ? 4.4
          : 2.8) * thrustScale;
      p.light.intensity = baseInt * effThrottle * rumble;
      if (cls === 'chemical') {
        p.light.color.setRGB(1.0, 0.72 - pCurve * 0.14, 0.56 - pCurve * 0.38);
      } else if (cls === 'vasimr') {
        p.light.color.setHSL(0.84 - vasimrMode * 0.19, 0.9, 0.65);
      }
    }
  }
}
