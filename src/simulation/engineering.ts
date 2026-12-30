import * as THREE from 'three';
import {
  computeHabitatStats,
  DEFAULT_HAB_CONFIG,
  getEngineCurrentPerformance,
  getPartDimensions,
  PART_MAP,
  PROPELLANT_INFO,
  SHIELD_MATERIALS,
} from '../data/parts';
import {
  EngineGroupSummary,
  EngineeringWarning,
  PartInstance,
  PartLayoutTransform,
  PropellantType,
  SpacecraftBlueprint,
  SpaceEnvironment,
  VesselAnalysis,
} from '../types';

const G0 = 9.80665;
const STEFAN_BOLTZMANN = 5.670374419e-8;

export function computeStackLayout(
  blueprint: SpacecraftBlueprint
): { layoutMap: Map<string, PartLayoutTransform>; totalHeightM: number } {
  const layoutMap = new Map<string, PartLayoutTransform>();
  let totalHeight = 0;
  const dims: { inst: PartInstance; diameter: number; height: number }[] = [];

  for (const inst of blueprint.stack) {
    const def = PART_MAP[inst.defId];
    if (!def) continue;
    const d = getPartDimensions(def, inst.habConfig);
    dims.push({ inst, diameter: d.diameter, height: d.height });
    totalHeight += d.height;
  }

  // Place stack top-to-bottom centered at Y = 0
  let cursorTop = totalHeight / 2;
  for (const item of dims) {
    const centerY = cursorTop - item.height / 2;
    layoutMap.set(item.inst.uid, {
      uid: item.inst.uid,
      y: centerY,
      height: item.height,
      radius: item.diameter / 2,
    });
    cursorTop -= item.height;
  }

  return { layoutMap, totalHeightM: totalHeight };
}

export function getPartMassKg(inst: PartInstance): number {
  const def = PART_MAP[inst.defId];
  if (!def) return 0;
  if (def.customizableHabitat) {
    const stats = computeHabitatStats(inst.habConfig ?? DEFAULT_HAB_CONFIG);
    return stats.totalMassKg * inst.symmetry;
  }
  return def.dryMassKg * inst.symmetry;
}

/**
 * Evaluates radiation dose rate (mSv/day) inside a specific crew compartment
 * given the entire spacecraft layout and active nuclear sources.
 */
export function computeCompartmentRadiation(
  targetY: number,
  targetShieldGcm2: number,
  targetAmbientAtten: number,
  targetNuclearWallAtten: number,
  blueprint: SpacecraftBlueprint,
  layoutMap: Map<string, PartLayoutTransform>,
  env: SpaceEnvironment,
  reactorOnline = true,
  enginesFiringFraction = 1.0,
  propellantFillFractions?: Record<PropellantType, number>,
  intactCountByUid?: Map<string, number>
): {
  ambientMSvDay: number;
  nuclearMSvDay: number;
  totalMSvDay: number;
  bestShadowFactor: number;
} {
  // 1. Ambient radiation (GCR vs SPE solar proton storm)
  let ambientAtten = targetAmbientAtten;
  if (env.isSPE) {
    // Solar particle event protons attenuate far more strongly with mass shielding than relativistic GCR
    ambientAtten = Math.max(0.015, Math.pow(0.5, targetShieldGcm2 / 11));
  }
  const ambientMSvDay = env.ambientRadMSvDay * ambientAtten;

  // 2. Collect intact nuclear sources (reactors, engines, RTGs) — destroyed/detached parts emit ZERO radiation!
  const sources: { y: number; svHr1m: number }[] = [];

  const allParts = [...blueprint.stack, ...blueprint.radials];
  const byUid = new Map<string, PartInstance>();
  for (const inst of allParts) byUid.set(inst.uid, inst);

  const resolvePartY = (inst: PartInstance): number => {
    if (inst.placement === 'stack') {
      return layoutMap.get(inst.uid)?.y ?? 0;
    }
    let cur: PartInstance | undefined = inst;
    const seen = new Set<string>();
    while (cur && cur.parentUid && !seen.has(cur.uid)) {
      seen.add(cur.uid);
      const stackLayout = layoutMap.get(cur.parentUid);
      if (stackLayout) {
        const frac = cur.radialHeightFrac ?? 0.5;
        return cur.placement === 'radial'
          ? stackLayout.y - stackLayout.height / 2 + frac * stackLayout.height
          : stackLayout.y + (cur.attachLocalPos?.[1] ?? 0);
      }
      cur = byUid.get(cur.parentUid);
    }
    return 0;
  };

  for (const inst of allParts) {
    const def = PART_MAP[inst.defId];
    if (!def) continue;

    // Live damage adaptation: scale radial/stack count strictly by intact units still attached to the craft!
    const liveCount = intactCountByUid
      ? intactCountByUid.get(inst.uid) ?? 0
      : inst.placement === 'radial'
      ? inst.symmetry
      : 1;
    if (liveCount <= 0) continue;

    const y = resolvePartY(inst);

    if (def.power && def.power.radSvHr1m > 0) {
      if (def.power.kind === 'reactor') {
        const activeMult = inst.enabled && reactorOnline ? 1.0 : 0.015; // shutdown fission product decay
        sources.push({ y, svHr1m: def.power.radSvHr1m * liveCount * activeMult });
      } else {
        // RTG always radiates mildly
        sources.push({ y, svHr1m: def.power.radSvHr1m * liveCount });
      }
    }

    if (def.engine && (def.engine.activeRadSvHr1m > 0 || def.engine.idleRadSvHr1m > 0)) {
      const rate =
        inst.enabled && enginesFiringFraction > 0.001
          ? def.engine.idleRadSvHr1m +
            (def.engine.activeRadSvHr1m - def.engine.idleRadSvHr1m) * enginesFiringFraction
          : def.engine.idleRadSvHr1m;
      sources.push({ y, svHr1m: rate * liveCount });
    }
  }

  // 3. Collect intact inline shielding barriers (Shadow Shields + Cryogenic Propellant Tanks!)
  const shields: { y: number; factor: number }[] = [];
  for (const inst of blueprint.stack) {
    if (intactCountByUid && (intactCountByUid.get(inst.uid) ?? 0) <= 0) continue;
    const def = PART_MAP[inst.defId];
    const t = layoutMap.get(inst.uid);
    if (!def || !t) continue;

    if (def.shield) {
      shields.push({ y: t.y, factor: def.shield.shadowAttenuationFactor });
    } else if (def.tank) {
      const fill = propellantFillFractions
        ? propellantFillFractions[def.tank.propellant] ?? 1
        : 1;
      // Hydrogen-rich propellants between reactor and crew give authentic neutron moderation
      const fullFactor =
        def.tank.propellant === 'lh2'
          ? 14
          : def.tank.propellant === 'methalox'
          ? 9
          : 4;
      const effectiveFactor = 1 + (fullFactor - 1) * Math.max(0.08, fill);
      shields.push({ y: t.y, factor: effectiveFactor });
    }
  }

  let nuclearMSvDay = 0;
  let bestShadowFactor = 1;

  for (const src of sources) {
    const dist = Math.max(1.8, Math.abs(targetY - src.y));
    const minY = Math.min(targetY, src.y);
    const maxY = Math.max(targetY, src.y);

    // Multiply all shields physically situated between source and crew module
    let interveningAtten = 1;
    for (const sh of shields) {
      if (sh.y > minY + 0.1 && sh.y < maxY - 0.1) {
        interveningAtten *= sh.factor;
      }
    }
    if (interveningAtten > bestShadowFactor) {
      bestShadowFactor = interveningAtten;
    }

    // Unshielded Sv/hr at distance d -> mSv/day (* 1000 * 24)
    const fluxMSvDay = ((src.svHr1m / (dist * dist)) * 24000) / interveningAtten;
    nuclearMSvDay += fluxMSvDay * targetNuclearWallAtten;
  }

  return {
    ambientMSvDay,
    nuclearMSvDay,
    totalMSvDay: ambientMSvDay + nuclearMSvDay,
    bestShadowFactor,
  };
}

/**
 * Full spacecraft engineering analysis used live in the VAB and as initial state for flight.
 */
export function analyzeVessel(
  blueprint: SpacecraftBlueprint,
  env: SpaceEnvironment
): VesselAnalysis {
  const { layoutMap, totalHeightM } = computeStackLayout(blueprint);
  const allParts = [...blueprint.stack, ...blueprint.radials];

  let dryMassKg = 0;
  const propellantMassKg: Record<PropellantType, number> = {
    lh2: 0,
    methalox: 0,
    argon: 0,
    xenon: 0,
  };

  let weightedMassX = 0;
  let weightedMassY = 0;
  let weightedMassZ = 0;
  let weightedAeroX = 0;
  let weightedAeroY = 0;
  let weightedAeroZ = 0;
  let totalAeroWeight = 0;

  // Pre-resolve exact 3D frames for stack & sideways-node parts so bilateral mirror, inertia & RCS lever arms match 3D rendering!
  const partCenterMap = new Map<string, [number, number, number]>();
  const partFrameMap = new Map<
    string,
    { pos: THREE.Vector3; quat: THREE.Quaternion; radius: number; height: number }
  >();
  for (const inst of blueprint.stack) {
    const t = layoutMap.get(inst.uid);
    if (!t) continue;
    const ox = inst.offset?.[0] ?? 0;
    const oy = inst.offset?.[1] ?? 0;
    const oz = inst.offset?.[2] ?? 0;
    const pos = new THREE.Vector3(ox, t.y + oy, oz);
    const quat = inst.rotation
      ? new THREE.Quaternion().setFromEuler(
          new THREE.Euler(inst.rotation[0], inst.rotation[1], inst.rotation[2])
        )
      : new THREE.Quaternion();
    partCenterMap.set(inst.uid, [pos.x, pos.y, pos.z]);
    partFrameMap.set(inst.uid, { pos, quat, radius: t.radius, height: t.height });
  }

  // Iteratively resolve sideways-node & radial descendants
  for (let pass = 0; pass < 6; pass++) {
    for (const inst of blueprint.radials) {
      if (partCenterMap.has(inst.uid)) continue;
      const def = PART_MAP[inst.defId];
      if (!def) continue;
      const parentFrame = inst.parentUid ? partFrameMap.get(inst.parentUid) : undefined;
      const parentCenter = inst.parentUid ? partCenterMap.get(inst.parentUid) : undefined;
      if (!parentCenter) continue;
      const parentH = parentFrame?.height ?? 4;
      const parentR = parentFrame?.radius ?? 2;
      const ox = inst.offset?.[0] ?? 0;
      const oy = inst.offset?.[1] ?? 0;
      const oz = inst.offset?.[2] ?? 0;

      if (inst.placement === 'node' && inst.attachLocalPos && inst.attachDir) {
        const dims = getPartDimensions(def, inst.habConfig);
        const halfOut = dims.height * 0.5;
        const pPos = parentFrame?.pos ?? new THREE.Vector3(...parentCenter);
        const pQuat = parentFrame?.quat ?? new THREE.Quaternion();
        const localPort = new THREE.Vector3(...inst.attachLocalPos);
        const localDir = new THREE.Vector3(...inst.attachDir).normalize();
        const portWorld = localPort.applyQuaternion(pQuat).add(pPos);
        const outWorld = localDir.applyQuaternion(pQuat).normalize();
        const baseQuat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          outWorld
        );
        const rotQuat = inst.rotation
          ? new THREE.Quaternion().setFromEuler(
              new THREE.Euler(inst.rotation[0], inst.rotation[1], inst.rotation[2])
            )
          : new THREE.Quaternion();
        const worldPos = portWorld
          .clone()
          .addScaledVector(outWorld, halfOut)
          .add(new THREE.Vector3(ox, oy, oz).applyQuaternion(baseQuat));
        const worldQuat = baseQuat.clone().multiply(rotQuat);
        partCenterMap.set(inst.uid, [worldPos.x, worldPos.y, worldPos.z]);
        partFrameMap.set(inst.uid, {
          pos: worldPos,
          quat: worldQuat,
          radius: dims.diameter * 0.5,
          height: dims.height,
        });
      } else {
        // Radial placement: rotational averages to centerline (0, y, 0); bilateral mirror preserves Z offset (0, y, sin(a)*r)!
        const frac = inst.radialHeightFrac ?? 0.5;
        const yOff = (frac - 0.5) * parentH;
        const rReach = parentR + (def.aeroWing ? def.height * 0.42 : def.diameter * 0.5);
        const a = inst.radialAngle ?? 0;
        const isMirror = inst.symmetryMode === 'mirror';
        const latX = !isMirror && inst.symmetry === 1 ? Math.cos(a) * rReach : 0;
        const latZ = isMirror || inst.symmetry === 1 ? Math.sin(a) * rReach : 0;
        partCenterMap.set(inst.uid, [
          parentCenter[0] + latX + ox,
          parentCenter[1] + yOff + oy,
          parentCenter[2] + latZ + (isMirror ? 0 : oz),
        ]);
      }
    }
  }

  const massBodies: {
    pos: THREE.Vector3;
    massKg: number;
    radiusM: number;
    heightM: number;
    isOutward: boolean;
  }[] = [];
  const rcsCopies: { pos: THREE.Vector3; quat: THREE.Quaternion; forceKN: number }[] = [];
  const rwTorqueKNm: [number, number, number] = [0, 0, 0];

  let crewCapacity = 0;
  let totalHabVolumeM3 = 0;
  let totalHabFloors = 0;
  let hasCommand = false;
  let hasEngines = false;
  let hasVasimr = false;
  let hasReactor = false;
  let hasNuclearSources = false;
  let hasShadowShield = false;

  // Aerodynamics & TPS tracking
  let hasAerobrakeShield = false;
  let aerobrakeShieldAtTop = true;
  let hasLandingLegs = false;
  let landingLegCount = 0;
  let hasParachutes = false;
  let parachuteCount = 0;
  let maxRadiusM = 1.8;
  let sideAreaM2 = 0;
  let noseRadiusM = 1.9;
  let maxSkinTempK = 1750;
  let tpsInsulationFraction = 0.35;
  let aeroDragCoeff = 0.92;

  // Power accumulators
  let solarPowerKW = 0;
  let nuclearPowerKW = 0;
  let rtgPowerKW = 0;
  let batteryKWh = 40; // small baseline avionics backup battery
  let basePowerDrawKW = 0;
  let enginePowerDrawKW = 0;

  // Thermal accumulators
  let baseHeatKW = 0;
  let engineHeatKW = 0;
  let reactorHeatKW = 0;
  let radiatorCapacityKW = 0;
  let totalRadiatorAreaM2 = 0;
  let weightedRadEmissivityArea = 0;
  let maxRadiatorDesignTempK = 450;

  // Engine tracking by definition
  const engineGroupMap = new Map<string, EngineGroupSummary>();
  // Track crew modules to evaluate worst-case radiation
  const crewModules: {
    y: number;
    shieldGcm2: number;
    ambientAtten: number;
    nuclearWallAtten: number;
  }[] = [];

  for (const inst of allParts) {
    const def = PART_MAP[inst.defId];
    if (!def) continue;

    const isMirror = inst.placement === 'radial' && inst.symmetryMode === 'mirror';
    const mult = inst.placement === 'radial' ? (isMirror ? 2 : inst.symmetry) : 1;
    const center3 = partCenterMap.get(inst.uid) ?? [0, 0, 0];
    const partX = center3[0];
    const partY = center3[1];
    const partZ = center3[2];

    let partDryMass = def.dryMassKg * mult;
    let partPropMass = 0;

    if (def.id === 'cmd-bridge') {
      hasCommand = true;
    }

    if (def.customizableHabitat) {
      const cfg = inst.habConfig ?? DEFAULT_HAB_CONFIG;
      const stats = computeHabitatStats(cfg);
      partDryMass = stats.totalMassKg * mult;
      crewCapacity += stats.crewCapacity * mult;
      totalHabVolumeM3 += stats.volumeM3 * mult;
      totalHabFloors += stats.floors * mult;
      basePowerDrawKW += stats.powerDrawKW * mult;
      baseHeatKW += stats.heatOutputKW * mult;
      crewModules.push({
        y: partY,
        shieldGcm2: cfg.shieldingGcm2,
        ambientAtten: stats.ambientAttenuation,
        nuclearWallAtten: stats.nuclearWallAttenuation,
      });
    } else {
      if (def.crewCapacity) {
        crewCapacity += def.crewCapacity * mult;
        const baseShield = def.baseShieldingGcm2 ?? 12;
        const mat = SHIELD_MATERIALS.polyethylene;
        crewModules.push({
          y: partY,
          shieldGcm2: baseShield,
          ambientAtten: 0.22 + 0.78 * Math.pow(0.5, baseShield / mat.ambientHalfValueGcm2),
          nuclearWallAtten: Math.max(0.02, Math.pow(0.5, baseShield / mat.nuclearHalfValueGcm2)),
        });
      }
      if (def.basePowerDrawKW) basePowerDrawKW += def.basePowerDrawKW * mult;
      if (def.baseHeatKW) baseHeatKW += def.baseHeatKW * mult;
    }

    if (def.reactionWheelTorqueKNm) {
      rwTorqueKNm[0] += def.reactionWheelTorqueKNm[0] * mult;
      rwTorqueKNm[1] += def.reactionWheelTorqueKNm[1] * mult;
      rwTorqueKNm[2] += def.reactionWheelTorqueKNm[2] * mult;
    }

    if (def.tank) {
      partPropMass = def.tank.capacityKg * mult;
      propellantMassKg[def.tank.propellant] += partPropMass;
      basePowerDrawKW += def.tank.cryoPowerKW * mult;
      baseHeatKW += def.tank.cryoPowerKW * mult;
    }

    if (def.power) {
      if (def.power.kind === 'solar') {
        solarPowerKW += def.power.outputKW * env.solarFluxFactor * mult;
        baseHeatKW += def.power.wasteHeatKW * env.solarFluxFactor * mult;
      } else if (def.power.kind === 'rtg') {
        rtgPowerKW += def.power.outputKW * mult;
        baseHeatKW += def.power.wasteHeatKW * mult;
        hasNuclearSources = true;
      } else if (def.power.kind === 'reactor') {
        hasReactor = true;
        hasNuclearSources = true;
        if (inst.enabled) {
          nuclearPowerKW += def.power.outputKW * mult;
          reactorHeatKW += def.power.wasteHeatKW * mult;
        }
      } else if (def.power.kind === 'battery') {
        batteryKWh += (def.power.batteryKWh ?? 0) * mult;
        baseHeatKW += def.power.wasteHeatKW * mult;
      }
    }

    if (def.radiator) {
      radiatorCapacityKW += def.radiator.rejectionKW * mult;
      totalRadiatorAreaM2 += def.radiator.areaM2 * mult;
      weightedRadEmissivityArea += def.radiator.areaM2 * def.radiator.emissivity * mult;
      maxRadiatorDesignTempK = Math.max(maxRadiatorDesignTempK, def.radiator.operatingTempK);
    }

    if (def.shield) {
      hasShadowShield = true;
    }

    if (def.aerobrake) {
      hasAerobrakeShield = true;
      aerobrakeShieldAtTop = partY >= 0;
      maxSkinTempK = Math.max(maxSkinTempK, def.aerobrake.maxSkinTempK);
      noseRadiusM = Math.max(noseRadiusM, def.aerobrake.noseRadiusM);
      tpsInsulationFraction = Math.max(tpsInsulationFraction, def.aerobrake.insulationFraction);
      aeroDragCoeff = Math.max(aeroDragCoeff, def.aerobrake.dragCoeff);
    }

    if (def.landingLeg) {
      hasLandingLegs = true;
      landingLegCount += mult;
    }

    if (def.parachute) {
      hasParachutes = true;
      parachuteCount += mult;
    }

    if (inst.placement === 'stack') {
      const t = layoutMap.get(inst.uid);
      if (t) {
        maxRadiusM = Math.max(maxRadiusM, t.radius);
        sideAreaM2 += t.radius * 2 * t.height;
      }
    } else if (def.aeroWing) {
      sideAreaM2 += def.aeroWing.planformAreaM2 * mult;
    } else if (def.radiator) {
      sideAreaM2 += def.radiator.areaM2 * 0.45 * mult;
    } else if (def.power?.kind === 'solar') {
      sideAreaM2 += 42 * mult;
    }

    if (def.engine) {
      hasEngines = true;
      if (def.engine.engineClass === 'vasimr') hasVasimr = true;
      if (def.engine.activeRadSvHr1m > 0) hasNuclearSources = true;

      const perf = getEngineCurrentPerformance(def, inst.vasimrMode ?? 0.5);
      if (inst.enabled) {
        enginePowerDrawKW += def.engine.activePowerKW * mult;
        engineHeatKW += def.engine.activeHeatKW * mult;
      } else {
        basePowerDrawKW += def.engine.standbyPowerKW * mult;
        baseHeatKW += def.engine.standbyHeatKW * mult;
      }

      const existing = engineGroupMap.get(def.id);
      if (existing) {
        existing.count += mult;
        existing.thrustKN += perf.thrustKN * mult;
        existing.powerKW += def.engine.activePowerKW * mult;
        existing.heatKW += def.engine.activeHeatKW * mult;
        existing.enabled = existing.enabled || inst.enabled;
      } else {
        engineGroupMap.set(def.id, {
          defId: def.id,
          name: def.shortName,
          propellant: def.engine.propellant,
          count: mult,
          thrustKN: perf.thrustKN * mult,
          ispSec: perf.ispSec,
          powerKW: def.engine.activePowerKW * mult,
          heatKW: def.engine.activeHeatKW * mult,
          enabled: inst.enabled,
          isVasimr: def.engine.engineClass === 'vasimr',
        });
      }
    }

    dryMassKg += partDryMass;
    const totalPartMass = partDryMass + partPropMass;
    const dims = getPartDimensions(def, inst.habConfig);
    const unitTotalMass = totalPartMass / Math.max(1, mult);

    if (inst.placement === 'radial' && inst.parentUid && partFrameMap.has(inst.parentUid)) {
      const parentFrame = partFrameMap.get(inst.parentUid)!;
      const frac = inst.radialHeightFrac ?? 0.5;
      const baseAngle = inst.radialAngle ?? 0;
      const localAttachY = (frac - 0.5) * parentFrame.height;
      const isVert = def.radialOrientation === 'vertical';
      const isTank = Boolean(def.tank);
      const offsetR = isVert
        ? parentFrame.radius + def.diameter * 0.5 + (isTank ? 0.18 : 0.05)
        : parentFrame.radius - 0.06;
      const reachOut =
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
          ? 0
          : def.rcsForceKN
          ? 0.35
          : 1.2;

      for (let k = 0; k < mult; k++) {
        const isMirroredCopy = isMirror && k === 1;
        const a = isMirroredCopy ? Math.PI - baseAngle : baseAngle + (k * Math.PI * 2) / mult;
        const mountLocal = new THREE.Vector3(Math.cos(a) * offsetR, localAttachY, Math.sin(a) * offsetR);
        const mountWorldPos = mountLocal
          .applyQuaternion(parentFrame.quat)
          .add(parentFrame.pos);
        const mountWorldQuat = parentFrame.quat
          .clone()
          .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a));
        const offVec = inst.offset
          ? new THREE.Vector3(inst.offset[0], inst.offset[1], isMirroredCopy ? -inst.offset[2] : inst.offset[2])
          : new THREE.Vector3();
        const rotEuler = inst.rotation
          ? new THREE.Euler(
              isMirroredCopy ? -inst.rotation[0] : inst.rotation[0],
              isMirroredCopy ? -inst.rotation[1] : inst.rotation[1],
              inst.rotation[2]
            )
          : new THREE.Euler();
        const copyQuat = mountWorldQuat
          .clone()
          .multiply(new THREE.Quaternion().setFromEuler(rotEuler));
        const copyPos = new THREE.Vector3(reachOut, 0, 0)
          .applyEuler(rotEuler)
          .add(offVec)
          .applyQuaternion(mountWorldQuat)
          .add(mountWorldPos);

        weightedMassX += unitTotalMass * copyPos.x;
        weightedMassY += unitTotalMass * copyPos.y;
        weightedMassZ += unitTotalMass * copyPos.z;
        massBodies.push({
          pos: copyPos,
          massKg: unitTotalMass,
          radiusM: Math.max(dims.diameter * 0.5, reachOut * 0.45),
          heightM: dims.height,
          isOutward: !isVert,
        });
        if (def.rcsForceKN) {
          rcsCopies.push({ pos: copyPos, quat: copyQuat, forceKN: def.rcsForceKN });
        }
      }
    } else {
      const pPos = new THREE.Vector3(partX, partY, partZ);
      const pQuat = partFrameMap.get(inst.uid)?.quat ?? new THREE.Quaternion();
      weightedMassX += totalPartMass * partX;
      weightedMassY += totalPartMass * partY;
      weightedMassZ += totalPartMass * partZ;
      massBodies.push({
        pos: pPos,
        massKg: totalPartMass,
        radiusM: dims.diameter * 0.5,
        heightM: dims.height,
        isOutward: false,
      });
      if (def.rcsForceKN) {
        rcsCopies.push({ pos: pPos, quat: pQuat, forceKN: def.rcsForceKN });
      }
    }

    // Aerodynamic Center of Pressure (CoP) weight: wings/fins & blunt heat shields dominate aero authority!
    let partAeroW = 0;
    if (def.aeroWing) {
      partAeroW = def.aeroWing.planformAreaM2 * (def.aeroWing.liftCoeff * 3.6) * mult;
    } else if (def.aerobrake) {
      partAeroW = Math.PI * (dims.diameter * 0.5) * (dims.diameter * 0.5) * 2.4 * mult;
    } else if (def.power?.kind === 'solar') {
      partAeroW = 72 * 1.25 * mult;
    } else if (def.radiator) {
      partAeroW = def.radiator.areaM2 * 0.55 * mult;
    } else {
      const sideA = dims.diameter * dims.height;
      const frontA = Math.PI * (dims.diameter * 0.5) * (dims.diameter * 0.5);
      partAeroW = (sideA * 0.52 + frontA * 0.32) * mult;
    }
    weightedAeroX += partAeroW * partX;
    weightedAeroY += partAeroW * partY;
    weightedAeroZ += partAeroW * partZ;
    totalAeroWeight += partAeroW;
  }

  const totalPropellantKg =
    propellantMassKg.lh2 +
    propellantMassKg.methalox +
    propellantMassKg.argon +
    propellantMassKg.xenon;
  const wetMassKg = dryMassKg + totalPropellantKg;
  const centerOfMass: [number, number, number] =
    wetMassKg > 0
      ? [weightedMassX / wetMassKg, weightedMassY / wetMassKg, weightedMassZ / wetMassKg]
      : [0, 0, 0];
  const centerOfMassY = centerOfMass[1];
  const centerOfPressure: [number, number, number] =
    totalAeroWeight > 0
      ? [
          weightedAeroX / totalAeroWeight,
          weightedAeroY / totalAeroWeight,
          weightedAeroZ / totalAeroWeight,
        ]
      : [0, 0, 0];
  const centerOfPressureY = centerOfPressure[1];
  const aeroStaticMarginM = centerOfMassY - centerOfPressureY;

  // Principal moments of inertia [Ix (pitch), Iy (roll), Iz (yaw)] around live Center of Mass (kg·m²)
  const comVec = new THREE.Vector3(centerOfMass[0], centerOfMass[1], centerOfMass[2]);
  let ix = 0;
  let iy = 0;
  let iz = 0;
  for (const b of massBodies) {
    const m = b.massKg;
    if (m <= 0) continue;
    const r = b.radiusM;
    const h = b.heightM;
    const dx = b.pos.x - comVec.x;
    const dy = b.pos.y - comVec.y;
    const dz = b.pos.z - comVec.z;
    const iSelfAxis = 0.5 * m * r * r;
    const iSelfTrans = m * (0.25 * r * r + (h * h) / 12);
    ix += (b.isOutward ? iSelfAxis : iSelfTrans) + m * (dy * dy + dz * dz);
    iy += (b.isOutward ? iSelfTrans : iSelfAxis) + m * (dx * dx + dz * dz);
    iz += iSelfTrans + m * (dx * dx + dy * dy);
  }
  const inertiaKgM2: [number, number, number] = [
    Math.max(1.5e4, ix),
    Math.max(8e3, iy),
    Math.max(1.5e4, iz),
  ];

  // Exact placement-dependent RCS torque (sum of r_k × F_{k,j} over all 5 nozzles of every RCS block!)
  const rcsNozzleLocalForceDirs = [
    new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, 0, -1),
    new THREE.Vector3(0, 0, 1),
  ];
  const rcsPos: [number, number, number] = [0, 0, 0];
  const rcsNeg: [number, number, number] = [0, 0, 0];
  const tmpArm = new THREE.Vector3();
  const tmpForce = new THREE.Vector3();
  const tmpTau = new THREE.Vector3();
  for (const rc of rcsCopies) {
    tmpArm.copy(rc.pos).sub(comVec);
    for (const dir of rcsNozzleLocalForceDirs) {
      tmpForce.copy(dir).applyQuaternion(rc.quat).multiplyScalar(rc.forceKN);
      tmpTau.crossVectors(tmpArm, tmpForce);
      if (tmpTau.x > 0) rcsPos[0] += tmpTau.x;
      else rcsNeg[0] += -tmpTau.x;
      if (tmpTau.y > 0) rcsPos[1] += tmpTau.y;
      else rcsNeg[1] += -tmpTau.y;
      if (tmpTau.z > 0) rcsPos[2] += tmpTau.z;
      else rcsNeg[2] += -tmpTau.z;
    }
  }
  const rcsAxisTorqueKNm: [number, number, number] = [
    0.5 * (rcsPos[0] + rcsNeg[0]),
    0.5 * (rcsPos[1] + rcsNeg[1]),
    0.5 * (rcsPos[2] + rcsNeg[2]),
  ];
  const controlTorqueKNm: [number, number, number] = [
    rwTorqueKNm[0] + rcsAxisTorqueKNm[0],
    rwTorqueKNm[1] + rcsAxisTorqueKNm[1],
    rwTorqueKNm[2] + rcsAxisTorqueKNm[2],
  ];
  const radToDeg = 180 / Math.PI;
  const maxAngAccelDegS2: [number, number, number] = [
    ((controlTorqueKNm[0] * 1000) / inertiaKgM2[0]) * radToDeg,
    ((controlTorqueKNm[1] * 1000) / inertiaKgM2[1]) * radToDeg,
    ((controlTorqueKNm[2] * 1000) / inertiaKgM2[2]) * radToDeg,
  ];
  const rcsTorqueKNm = Math.max(controlTorqueKNm[0], controlTorqueKNm[2]);

  // Propulsion & Multi-Mode Tsiolkovsky Delta-V
  const engineGroups = Array.from(engineGroupMap.values());
  let totalThrustKN = 0;
  let totalMassFlowKgS = 0;

  // Group enabled thrust & weighted Isp by propellant type
  const propModes: { propellant: PropellantType; thrustKN: number; ispSec: number; fuelKg: number }[] =
    [];
  const propList: PropellantType[] = ['methalox', 'lh2', 'xenon', 'argon'];

  for (const p of propList) {
    let fKN = 0;
    let mdot = 0;
    for (const g of engineGroups) {
      if (g.enabled && g.propellant === p && g.thrustKN > 0) {
        fKN += g.thrustKN;
        mdot += (g.thrustKN * 1000) / (g.ispSec * G0);
      }
    }
    if (fKN > 0 && mdot > 0) {
      const effIsp = (fKN * 1000) / (mdot * G0);
      totalThrustKN += fKN;
      totalMassFlowKgS += mdot;
      if (propellantMassKg[p] > 0) {
        propModes.push({ propellant: p, thrustKN: fKN, ispSec: effIsp, fuelKg: propellantMassKg[p] });
      }
    }
  }

  const weightedIsp =
    totalMassFlowKgS > 0 ? (totalThrustKN * 1000) / (totalMassFlowKgS * G0) : 0;

  // Compute optimal sequential delta-v (burn lower-Isp propellant first to minimize dry mass during high-Isp cruise)
  propModes.sort((a, b) => a.ispSec - b.ispSec);
  let totalDeltaV = 0;
  let currentMass = wetMassKg;
  for (const mode of propModes) {
    const finalMass = Math.max(dryMassKg, currentMass - mode.fuelKg);
    if (currentMass > finalMass && finalMass > 0) {
      totalDeltaV += mode.ispSec * G0 * Math.log(currentMass / finalMass);
      currentMass = finalMass;
    }
  }

  const maxAccelG = wetMassKg > 0 ? (totalThrustKN * 1000) / (wetMassKg * G0) : 0;

  // Power totals
  const totalPowerGenKW = solarPowerKW + nuclearPowerKW + rtgPowerKW;
  const peakPowerDrawKW = basePowerDrawKW + enginePowerDrawKW;
  const powerMarginKW = totalPowerGenKW - peakPowerDrawKW;

  // Thermal totals & physical Stefan-Boltzmann radiator equilibrium temperature
  const peakHeatKW = baseHeatKW + reactorHeatKW + engineHeatKW;
  const effectiveHullRadiatingArea = Math.max(25, totalHeightM * 8 * 0.35);
  const totalEmissiveArea = weightedRadEmissivityArea + effectiveHullRadiatingArea * 0.45;
  const equilibriumTempK = Math.pow(
    (peakHeatKW * 1000) / (STEFAN_BOLTZMANN * Math.max(10, totalEmissiveArea)) + Math.pow(240, 4),
    0.25
  );
  const thermalLoadRatio =
    radiatorCapacityKW > 0 ? peakHeatKW / radiatorCapacityKW : peakHeatKW > 25 ? 9.9 : 0.2;

  // Radiation analysis across all crew modules (report worst-case compartment!)
  let worstAmbient = 0;
  let worstNuclear = 0;
  let worstTotal = 0;
  let bestShieldAttenuation = 1;

  if (crewModules.length > 0) {
    for (const cm of crewModules) {
      const r = computeCompartmentRadiation(
        cm.y,
        cm.shieldGcm2,
        cm.ambientAtten,
        cm.nuclearWallAtten,
        blueprint,
        layoutMap,
        env,
        true,
        1.0
      );
      if (r.totalMSvDay >= worstTotal) {
        worstAmbient = r.ambientMSvDay;
        worstNuclear = r.nuclearMSvDay;
        worstTotal = r.totalMSvDay;
        bestShieldAttenuation = r.bestShadowFactor;
      }
    }
  } else {
    worstAmbient = env.ambientRadMSvDay;
    worstTotal = worstAmbient;
  }

  // Generate actionable aerospace engineering warnings
  const warnings: EngineeringWarning[] = [];

  if (!hasCommand && crewCapacity === 0) {
    warnings.push({
      severity: 'danger',
      message:
        'No Crew Module (Aegis Bridge or Habitat) installed — spacecraft will be uncontrollable in flight!',
    });
  }

  if (rcsCopies.length > 0 && totalPropellantKg <= 0) {
    warnings.push({
      severity: 'warn',
      message:
        'RCS Thruster Blocks installed with no propellant tanks — RCS thrusters require onboard fuel to fire!',
    });
  }

  if (controlTorqueKNm[0] <= 0.1 && controlTorqueKNm[1] <= 0.1 && controlTorqueKNm[2] <= 0.1) {
    warnings.push({
      severity: 'danger',
      message:
        'No attitude control authority! Add an Aegis Bridge (reaction wheels) or RCS Thruster Blocks to rotate in space.',
    });
  } else if (Math.min(maxAngAccelDegS2[0], maxAngAccelDegS2[2]) < 2.2) {
    warnings.push({
      severity: 'warn',
      message: `Sluggish pitch/yaw control (${Math.min(
        maxAngAccelDegS2[0],
        maxAngAccelDegS2[2]
      ).toFixed(1)}°/s²). Place RCS Blocks further from Center of Mass or add another Aegis Bridge.`,
    });
  }

  if (!hasEngines) {
    warnings.push({
      severity: 'warn',
      message: 'No propulsion engine mounted. Add an NTR, VASIMR, Ion, or Methalox engine.',
    });
  } else {
    for (const g of engineGroups) {
      if (g.enabled && propellantMassKg[g.propellant] <= 0) {
        warnings.push({
          severity: 'danger',
          message: `${g.name} has NO ${PROPELLANT_INFO[g.propellant].formula} propellant tank!`,
        });
      }
    }
  }

  if (powerMarginKW < -0.5) {
    warnings.push({
      severity: 'danger',
      message: `Power deficit of ${Math.abs(powerMarginKW).toFixed(0)} kW at ${env.label}. Add a Nuclear Reactor or Solar Wings.`,
    });
  } else if (totalPowerGenKW > 0 && powerMarginKW < peakPowerDrawKW * 0.1) {
    warnings.push({
      severity: 'warn',
      message: 'Tight electrical margin (<10%). Consider extra power capacity or batteries.',
    });
  }

  if (thermalLoadRatio > 1.02) {
    warnings.push({
      severity: 'danger',
      message: `Thermal overload (${(thermalLoadRatio * 100).toFixed(0)}% of radiator capacity, eq. ${Math.round(
        equilibriumTempK
      )} K). Add Heat-Pipe or C-C Radiator Wings!`,
    });
  } else if (thermalLoadRatio > 0.85) {
    warnings.push({
      severity: 'warn',
      message: `High thermal load (${(thermalLoadRatio * 100).toFixed(0)}%). Radiators will run hot during burns.`,
    });
  }

  if (crewCapacity > 0) {
    if (worstNuclear > 5.0) {
      warnings.push({
        severity: 'danger',
        message: `Severe nuclear dose (${worstNuclear.toFixed(
          1
        )} mSv/day) at crew quarters! Place a Shadow Shield & Spine Truss between nuclear units and habitat, and raise habitat shielding.`,
      });
    } else if (worstTotal > 4.0) {
      warnings.push({
        severity: 'warn',
        message: `Elevated crew radiation (${worstTotal.toFixed(
          2
        )} mSv/day). Increase Custom Habitat shielding (g/cm²) for deep-space storms.`,
      });
    }
  }

  const partCount =
    blueprint.stack.length +
    blueprint.radials.reduce(
      (acc, r) => acc + (r.placement === 'node' ? 1 : r.symmetryMode === 'mirror' ? 2 : r.symmetry),
      0
    );

  return {
    dryMassKg,
    propellantMassKg,
    totalPropellantKg,
    wetMassKg,
    totalDeltaV,
    weightedIsp,
    totalThrustKN,
    maxAccelG,
    crewCapacity,
    totalHabVolumeM3,
    totalHabFloors,
    solarPowerKW,
    nuclearPowerKW,
    rtgPowerKW,
    totalPowerGenKW,
    batteryKWh,
    basePowerDrawKW,
    enginePowerDrawKW,
    peakPowerDrawKW,
    powerMarginKW,
    baseHeatKW,
    engineHeatKW,
    reactorHeatKW,
    peakHeatKW,
    radiatorCapacityKW,
    totalRadiatorAreaM2,
    equilibriumTempK,
    thermalLoadRatio,
    ambientDoseMSvDay: worstAmbient,
    nuclearDoseMSvDay: worstNuclear,
    totalDoseMSvDay: worstTotal,
    hasNuclearSources,
    hasShadowShield,
    bestShieldAttenuation,
    totalHeightM,
    centerOfMassY,
    centerOfMass,
    centerOfPressureY,
    centerOfPressure,
    aeroStaticMarginM,
    inertiaKgM2,
    reactionWheelTorqueKNm: rwTorqueKNm,
    rcsAxisTorqueKNm,
    controlTorqueKNm,
    maxAngAccelDegS2,
    rcsTorqueKNm,
    partCount,
    hasCommand,
    hasEngines,
    hasVasimr,
    hasReactor,
    hasAerobrakeShield,
    aerobrakeShieldAtTop,
    hasLandingLegs,
    landingLegCount,
    hasParachutes,
    parachuteCount,
    frontalAreaM2: Math.PI * maxRadiusM * maxRadiusM,
    sideAreaM2: Math.max(Math.PI * maxRadiusM * maxRadiusM, sideAreaM2),
    noseRadiusM,
    maxSkinTempK,
    tpsInsulationFraction,
    aeroDragCoeff,
    engineGroups,
    warnings,
    layoutMap,
  };
}
