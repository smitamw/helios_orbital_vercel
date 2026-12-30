export type PartCategory =
  | 'habitation'
  | 'engines'
  | 'tanks'
  | 'power'
  | 'thermal'
  | 'control'
  | 'aero'
  | 'landing'
  | 'shielding';

export type AttachMode = 'inline' | 'radial' | 'both';

export type SymmetryMode = 'radial' | 'mirror';

export type PropellantType = 'lh2' | 'methalox' | 'argon' | 'xenon';

export type ShieldMaterial = 'polyethylene' | 'water' | 'regolith' | 'tungsten';

export type PaintSchemeId =
  | 'default'
  | 'nasa-white'
  | 'gold-mli'
  | 'stealth-dark'
  | 'stainless'
  | 'mars-orange'
  | 'cobalt-blue';

export type VelocityDisplayMode = 'orbital' | 'surface';

export interface CustomHabitatConfig {
  /** Number of habitable decks / floors (1 to 8) */
  floors: number;
  /** Cylinder outer diameter in meters (3.0 to 12.0 m) */
  diameter: number;
  /** Radiation shielding areal density in g/cm² (0 to 100) */
  shieldingGcm2: number;
  /** Shielding wall material */
  shieldMaterial: ShieldMaterial;
}

export interface EngineSpec {
  propellant: PropellantType;
  /** Vacuum thrust in kN (for variable Isp like VASIMR, thrust at mode=0 high-thrust) */
  thrustKN: number;
  /** Vacuum Isp in seconds (for VASIMR, Isp at mode=0 high-thrust) */
  ispSec: number;
  /** Sea-level (1 atm / 101.3 kPa) Isp in seconds — vacuum nozzles & electric thrusters lose efficiency in dense air */
  ispSeaLevelSec: number;
  /** Optional variable-Isp mode (VASIMR) */
  variableIsp?: {
    minIspSec: number;
    maxIspSec: number;
    /** Constant jet power in kW (0.5 * F * ve) */
    jetPowerKW: number;
  };
  /** Electrical power drawn while firing (kW) */
  activePowerKW: number;
  /** Standby electrical power (kW) */
  standbyPowerKW: number;
  /** Waste heat rejected to spacecraft thermal loop while firing (kW) */
  activeHeatKW: number;
  /** Post-burn / standby decay heat (kW) */
  standbyHeatKW: number;
  /** Unshielded neutron + gamma dose rate at 1 meter while firing (Sv/hr) */
  activeRadSvHr1m: number;
  /** Residual/decay radiation at 1 meter while idle (Sv/hr) */
  idleRadSvHr1m: number;
  /** Plume visual color hex */
  plumeColor: number;
  plumeCoreColor: number;
  /** Optional thrust-vectoring nozzle gimbal range in degrees (e.g., 15° on Raptor-V) */
  gimbalDeg?: number;
  engineClass: 'chemical' | 'solid-ntr' | 'gas-ntr' | 'vasimr' | 'ion';
}

export interface TankSpec {
  propellant: PropellantType;
  /** Propellant mass capacity in kg */
  capacityKg: number;
  /** Active cryocooler power draw in kW */
  cryoPowerKW: number;
}

export interface PowerSpec {
  kind: 'solar' | 'rtg' | 'reactor' | 'battery';
  /** Electrical output in kW (for solar: at 1.0 AU full sun) */
  outputKW: number;
  /** Waste heat produced in kW */
  wasteHeatKW: number;
  /** Unshielded radiation flux at 1m in Sv/hr */
  radSvHr1m: number;
  /** Energy storage in kWh (batteries) */
  batteryKWh?: number;
}

export interface RadiatorSpec {
  /** Max heat rejection at operating temperature (kW) */
  rejectionKW: number;
  /** Peak design radiator temperature (K) */
  operatingTempK: number;
  /** Radiating surface area (both sides combined, m²) */
  areaM2: number;
  /** Emissivity (0..1) */
  emissivity: number;
}

export interface ShieldSpec {
  /** Directional attenuation divisor (e.g., 250 means reduces nuclear flux by 250x) */
  shadowAttenuationFactor: number;
  /** Cone half-angle in degrees covered behind shield */
  coneHalfAngleDeg: number;
}

export interface AerobrakeSpec {
  /** Maximum survivable outer TPS skin temperature (K) */
  maxSkinTempK: number;
  /** Effective blunt-body nose radius (m) lowering stagnation heat flux */
  noseRadiusM: number;
  /** Fraction of convective aerodynamic heat blocked from entering internal core (0..1) */
  insulationFraction: number;
  /** Aerodynamic drag coefficient when aligned into airflow */
  dragCoeff: number;
}

export interface LandingLegSpec {
  /** Deployed downward reach below mount origin (m) */
  deployedDropM: number;
  /** Deployed outward radial splay from mount origin (m) */
  deployedReachM: number;
  /** Max vertical impact speed absorbed cleanly by hydraulic damper (m/s) */
  maxImpactSpeedMS: number;
  /** Hydraulic suspension spring stiffness multiplier */
  springStrength: number;
}

export interface ParachuteSpec {
  /** Semi-deployed drogue canopy drag area (m²) */
  semiDeployAreaM2: number;
  /** Fully-inflated main canopy drag area (m²) */
  fullDeployAreaM2: number;
  /** Canopy drag coefficient */
  dragCoeff: number;
  /** Max safe Mach number before chute shreds */
  maxDeployMach: number;
  /** Max survivable canopy temperature (K) */
  maxTempK: number;
  /** Radar AGL altitude (m) below which main canopy fully inflates */
  fullDeployAltM: number;
}

export interface AeroWingSpec {
  /** Aerodynamic lifting planform area per wing (m²) */
  planformAreaM2: number;
  /** Peak subsonic/hypersonic lift slope coefficient */
  liftCoeff: number;
  /** Max survivable TPS leading-edge temperature (K) */
  maxTempK: number;
  /** Max survivable aerodynamic dynamic pressure (Pa) */
  maxQPa: number;
}

export interface PartDefinition {
  id: string;
  name: string;
  shortName: string;
  category: PartCategory;
  description: string;
  attachMode: AttachMode;
  radialOrientation?: 'outward' | 'vertical';
  /** Default geometry dimensions (meters) */
  diameter: number;
  height: number;
  /** Dry mass in kg (for custom habitats, dynamically computed instead) */
  dryMassKg: number;
  /** Base crew capacity (non-custom command/hab modules) */
  crewCapacity?: number;
  /** Base continuous power consumption (kW) */
  basePowerDrawKW?: number;
  /** Base continuous waste heat (kW) */
  baseHeatKW?: number;
  /** Base habitat ambient radiation shielding (g/cm²) */
  baseShieldingGcm2?: number;
  /** Internal reaction wheel torque [pitch, roll, yaw] in kN·m (pure internal couple, placement-independent) */
  reactionWheelTorqueKNm?: [number, number, number];
  /** RCS thruster force per directional nozzle in kN (torque = r × F around live Center of Mass) */
  rcsForceKN?: number;
  /** Legacy attitude control torque summary in kN·m */
  rcsTorqueKNm?: number;
  /** Whether this part uses CustomHabitatConfig */
  customizableHabitat?: boolean;
  /** Whether this part exposes 4 extra sideways construction attach nodes (+X,-X,+Z,-Z) */
  hasSideAttachPorts?: boolean;
  engine?: EngineSpec;
  tank?: TankSpec;
  power?: PowerSpec;
  radiator?: RadiatorSpec;
  shield?: ShieldSpec;
  aerobrake?: AerobrakeSpec;
  landingLeg?: LandingLegSpec;
  parachute?: ParachuteSpec;
  aeroWing?: AeroWingSpec;
  /** Visual style tag for procedural 3D builder */
  meshStyle: string;
}

export type VabGizmoMode = 'select' | 'translate' | 'rotate';

export interface PartInstance {
  uid: string;
  defId: string;
  placement: 'stack' | 'radial' | 'node';
  /** For radial/node parts: uid of the parent part this is mounted on */
  parentUid?: string;
  /** For node parts: attachment port position in parent local coordinates [x, y, z] */
  attachLocalPos?: [number, number, number];
  /** For node parts: outward unit attachment direction in parent local coordinates [x, y, z] */
  attachDir?: [number, number, number];
  /** For radial parts: 0..1 vertical fraction along parent stack part */
  radialHeightFrac?: number;
  /** For radial parts: Angle around Y axis in radians */
  radialAngle?: number;
  /** Radial symmetry multiplicity (1, 2, 3, or 4) */
  symmetry: 1 | 2 | 3 | 4;
  /** Radial attachment symmetry style: rotational around Y ('radial') or bilateral left/right mirror ('mirror') */
  symmetryMode?: SymmetryMode;
  /** Custom fine-tuned local offset [x, y, z] in meters from VAB offset gizmo */
  offset?: [number, number, number];
  /** Custom fine-tuned local Euler rotation [rx, ry, rz] in radians from VAB rotate gizmo */
  rotation?: [number, number, number];
  /** Custom habitat parameters (only for hab-custom) */
  habConfig?: CustomHabitatConfig;
  /** VASIMR mode slider 0 (High Thrust) .. 1 (High Isp) */
  vasimrMode?: number;
  /** Optional custom spacecraft hull paint scheme */
  paintScheme?: PaintSchemeId;
  /** Whether engine/reactor is toggled on */
  enabled: boolean;
}

export interface SpacecraftBlueprint {
  name: string;
  /** Ordered TOP (+Y) to BOTTOM (-Y) */
  stack: PartInstance[];
  /** Radially attached parts referencing stack uids */
  radials: PartInstance[];
}

export interface ComputedHabitatStats {
  heightM: number;
  diameterM: number;
  floors: number;
  volumeM3: number;
  crewCapacity: number;
  structuralMassKg: number;
  shieldingMassKg: number;
  totalMassKg: number;
  shieldThicknessM: number;
  powerDrawKW: number;
  heatOutputKW: number;
  /** Multiplier applied to ambient GCR/SPE dose (0..1, lower is safer) */
  ambientAttenuation: number;
  /** Multiplier applied to point-source nuclear flux (0..1, lower is safer) */
  nuclearWallAttenuation: number;
}

export interface PartLayoutTransform {
  uid: string;
  /** Center Y in spacecraft local coordinates (meters) */
  y: number;
  height: number;
  radius: number;
}

export type TestEnvironmentId = 'leo' | 'lunar' | 'mars' | 'jupiter' | 'spe';

export interface SpaceEnvironment {
  id: TestEnvironmentId;
  label: string;
  /** Distance from Sun in AU */
  solarAU: number;
  /** Unshielded ambient space radiation in mSv/day (GCR + Van Allen / SPE) */
  ambientRadMSvDay: number;
  /** Solar flux multiplier (1 / AU^2) */
  solarFluxFactor: number;
  isSPE: boolean;
}

export interface EngineeringWarning {
  severity: 'warn' | 'danger';
  message: string;
}

export interface EngineGroupSummary {
  defId: string;
  name: string;
  propellant: PropellantType;
  count: number;
  thrustKN: number;
  ispSec: number;
  powerKW: number;
  heatKW: number;
  enabled: boolean;
  isVasimr: boolean;
}

export interface VesselAnalysis {
  dryMassKg: number;
  propellantMassKg: Record<PropellantType, number>;
  totalPropellantKg: number;
  wetMassKg: number;
  totalDeltaV: number;
  weightedIsp: number;
  totalThrustKN: number;
  maxAccelG: number;
  crewCapacity: number;
  totalHabVolumeM3: number;
  totalHabFloors: number;

  // Power
  solarPowerKW: number;
  nuclearPowerKW: number;
  rtgPowerKW: number;
  totalPowerGenKW: number;
  batteryKWh: number;
  basePowerDrawKW: number;
  enginePowerDrawKW: number;
  peakPowerDrawKW: number;
  powerMarginKW: number;

  // Thermal
  baseHeatKW: number;
  engineHeatKW: number;
  reactorHeatKW: number;
  peakHeatKW: number;
  radiatorCapacityKW: number;
  totalRadiatorAreaM2: number;
  equilibriumTempK: number;
  thermalLoadRatio: number;

  // Radiation (evaluated at worst-case crew module)
  ambientDoseMSvDay: number;
  nuclearDoseMSvDay: number;
  totalDoseMSvDay: number;
  hasNuclearSources: boolean;
  hasShadowShield: boolean;
  bestShieldAttenuation: number;

  // Structure, CoM & Aerodynamic Center of Pressure (CoP)
  totalHeightM: number;
  centerOfMassY: number;
  centerOfMass: [number, number, number];
  centerOfPressureY: number;
  centerOfPressure: [number, number, number];
  /** Static stability margin (CoM.y - CoP.y): positive means CoP is aft of CoM (nose-first stable!) */
  aeroStaticMarginM: number;
  /** Principal moments of inertia [Ix (pitch), Iy (roll), Iz (yaw)] around CoM in kg·m² */
  inertiaKgM2: [number, number, number];
  /** Total reaction wheel torque [pitch, roll, yaw] from Aegis Bridges in kN·m */
  reactionWheelTorqueKNm: [number, number, number];
  /** Placement-dependent RCS thruster torque [pitch, roll, yaw] around CoM in kN·m */
  rcsAxisTorqueKNm: [number, number, number];
  /** Combined control torque [pitch, roll, yaw] in kN·m */
  controlTorqueKNm: [number, number, number];
  /** Max rotational angular acceleration [pitch, roll, yaw] in deg/s² */
  maxAngAccelDegS2: [number, number, number];
  rcsTorqueKNm: number;
  partCount: number;
  hasCommand: boolean;
  hasEngines: boolean;
  hasVasimr: boolean;
  hasReactor: boolean;

  // Aerodynamics & TPS (Aerobraking)
  hasAerobrakeShield: boolean;
  aerobrakeShieldAtTop: boolean;
  hasLandingLegs: boolean;
  landingLegCount: number;
  hasParachutes: boolean;
  parachuteCount: number;
  frontalAreaM2: number;
  sideAreaM2: number;
  noseRadiusM: number;
  maxSkinTempK: number;
  tpsInsulationFraction: number;
  aeroDragCoeff: number;

  engineGroups: EngineGroupSummary[];
  warnings: EngineeringWarning[];
  layoutMap: Map<string, PartLayoutTransform>;
}

export type SasMode =
  | 'stability'
  | 'prograde'
  | 'retrograde'
  | 'normal'
  | 'antinormal'
  | 'radialOut'
  | 'radialIn';

export type FlightCameraMode = 'auto' | 'free' | 'orbital' | 'locked';
