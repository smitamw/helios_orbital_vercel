import {
  ComputedHabitatStats,
  CustomHabitatConfig,
  PaintSchemeId,
  PartDefinition,
  PropellantType,
  ShieldMaterial,
  SpaceEnvironment,
  TestEnvironmentId,
} from '../types';

export const PAINT_SCHEMES: Record<
  PaintSchemeId,
  {
    name: string;
    swatch: string;
    hullHex: number;
    accentHex: number;
    metalness: number;
    roughness: number;
  }
> = {
  default: {
    name: 'Factory Finish',
    swatch: '#9fb0c4',
    hullHex: 0xdce4ee,
    accentHex: 0x2b3340,
    metalness: 0.38,
    roughness: 0.42,
  },
  'nasa-white': {
    name: 'Orbital White',
    swatch: '#f2f6fb',
    hullHex: 0xf4f7fc,
    accentHex: 0x1d2430,
    metalness: 0.16,
    roughness: 0.52,
  },
  'gold-mli': {
    name: 'Gold Kapton MLI',
    swatch: '#e8b93a',
    hullHex: 0xeab93b,
    accentHex: 0x5c4212,
    metalness: 0.85,
    roughness: 0.26,
  },
  'stealth-dark': {
    name: 'Obsidian Carbon',
    swatch: '#2e3440',
    hullHex: 0x2c323e,
    accentHex: 0x141820,
    metalness: 0.45,
    roughness: 0.56,
  },
  stainless: {
    name: 'Polished Cryo-Steel',
    swatch: '#ced9e8',
    hullHex: 0xd8e2ee,
    accentHex: 0x6c798c,
    metalness: 0.92,
    roughness: 0.16,
  },
  'mars-orange': {
    name: 'Ares Vermilion',
    swatch: '#e85d2a',
    hullHex: 0xe65b28,
    accentHex: 0xf0f4fa,
    metalness: 0.25,
    roughness: 0.42,
  },
  'cobalt-blue': {
    name: 'Helios Cobalt',
    swatch: '#2d7be8',
    hullHex: 0x276bd4,
    accentHex: 0xcfe0f5,
    metalness: 0.48,
    roughness: 0.34,
  },
};

export const PROPELLANT_INFO: Record<
  PropellantType,
  { name: string; formula: string; color: string }
> = {
  lh2: { name: 'Liquid Hydrogen', formula: 'LH₂', color: '#5ce1ff' },
  methalox: { name: 'Methalox', formula: 'LCH₄/LOX', color: '#ffae42' },
  argon: { name: 'Liquid Argon', formula: 'LAr', color: '#9c7bff' },
  xenon: { name: 'Supercritical Xenon', formula: 'Xe', color: '#4ef5b8' },
};

export const SHIELD_MATERIALS: Record<
  ShieldMaterial,
  {
    name: string;
    densityGcm3: number;
    /** Attenuation scale length for GCR/SPE (g/cm²) */
    ambientHalfValueGcm2: number;
    /** Attenuation scale length for nuclear neutrons + gamma (g/cm²) */
    nuclearHalfValueGcm2: number;
    colorHex: number;
    description: string;
  }
> = {
  polyethylene: {
    name: 'Borated HDPE (Polyethylene)',
    densityGcm3: 0.97,
    ambientHalfValueGcm2: 32,
    nuclearHalfValueGcm2: 14,
    colorHex: 0xc9d8e8,
    description: 'Hydrogen-rich polymer with boron-10: best mass efficiency against cosmic rays & fast neutrons.',
  },
  water: {
    name: 'Hydro-Wall (H₂O Jacket)',
    densityGcm3: 1.0,
    ambientHalfValueGcm2: 35,
    nuclearHalfValueGcm2: 16,
    colorHex: 0x3b8ec4,
    description: 'Dual-use potable water bladder surrounding decks. Excellent proton/neutron moderation.',
  },
  regolith: {
    name: 'Sintered Lunar Regolith',
    densityGcm3: 2.2,
    ambientHalfValueGcm2: 48,
    nuclearHalfValueGcm2: 24,
    colorHex: 0x7d8087,
    description: 'In-situ sintered basalt composite. Compact & durable, heavier per unit protection.',
  },
  tungsten: {
    name: 'Tungsten-Boron Gamma Liner',
    densityGcm3: 14.2,
    ambientHalfValueGcm2: 60,
    nuclearHalfValueGcm2: 11,
    colorHex: 0x4b515c,
    description: 'Ultra-thin high-Z gamma shield ideal against fission reactors (minimal secondary bremsstrahlung with B-liner).',
  },
};

export const FLOOR_HEIGHT_M = 2.8;

export const DEFAULT_HAB_CONFIG: CustomHabitatConfig = {
  floors: 3,
  diameter: 5.5,
  shieldingGcm2: 24,
  shieldMaterial: 'polyethylene',
};

/**
 * Computes physically grounded dimensions, mass, volume, power, heat, and radiation attenuation
 * for a customizable multi-floor cylindrical habitation compartment.
 */
export function computeHabitatStats(cfg: CustomHabitatConfig): ComputedHabitatStats {
  const floors = Math.max(1, Math.min(8, Math.round(cfg.floors)));
  const diameterM = Math.max(3.0, Math.min(12.0, cfg.diameter));
  const shieldingGcm2 = Math.max(0, Math.min(100, cfg.shieldingGcm2));
  const mat = SHIELD_MATERIALS[cfg.shieldMaterial] || SHIELD_MATERIALS.polyethylene;

  const radius = diameterM / 2;
  const heightM = floors * FLOOR_HEIGHT_M;
  const volumeM3 = Math.PI * radius * radius * heightM;

  // Crew capacity scales with usable floor area (~10 m² per crew member in long-duration deep space)
  const floorAreaSingle = Math.PI * (radius - 0.35) * (radius - 0.35);
  const totalDeckArea = floorAreaSingle * floors;
  const crewCapacity = Math.max(2, Math.floor(totalDeckArea / 11.5));

  // Hull + pressurized bulkheads + internal decks + ECLSS racks
  const sideAreaM2 = Math.PI * diameterM * heightM;
  const endcapAreaM2 = 2 * Math.PI * radius * radius;
  const totalOuterSurfaceM2 = sideAreaM2 + endcapAreaM2;

  // Pressure shell Al-Li alloy (~48 kg/m² scaled slightly with diameter hoop stress)
  const hullMassKg = totalOuterSurfaceM2 * (38 + diameterM * 2.4);
  // Internal composite deck plates (~26 kg/m² per deck) + central core shaft
  const decksMassKg = totalDeckArea * 26 + heightM * 180;
  // ECLSS, bunks, medical, galley
  const outfittingMassKg = 950 + crewCapacity * 280;
  const structuralMassKg = Math.round(hullMassKg + decksMassKg + outfittingMassKg);

  // Shielding mass: 1 g/cm² = 10 kg/m²! Exact physics conversion.
  const shieldingMassKg = Math.round(totalOuterSurfaceM2 * shieldingGcm2 * 10);
  const totalMassKg = structuralMassKg + shieldingMassKg;

  // Physical wall thickness of shield layer in meters: (g/cm²) / (g/cm³) = cm -> /100 = m
  const shieldThicknessM = (shieldingGcm2 / mat.densityGcm3) / 100;

  // ECLSS & thermal/lighting power load
  const powerDrawKW = Number((4.0 + crewCapacity * 1.35 + volumeM3 * 0.018).toFixed(1));
  // All electrical energy + ~120 W metabolic heat per crew becomes waste heat
  const heatOutputKW = Number((powerDrawKW + crewCapacity * 0.12).toFixed(1));

  // Radiation attenuation:
  // Ambient GCR has a hard relativistic tail (~18% floor even at heavy shielding), while SPE protons attenuate strongly
  const gcrComponent = 0.22 + 0.78 * Math.pow(0.5, shieldingGcm2 / mat.ambientHalfValueGcm2);
  const ambientAttenuation = Math.max(0.16, Math.min(1.0, gcrComponent));

  // Reactor/NTR fission neutrons & gammas attenuate exponentially with areal density
  const nuclearWallAttenuation = Math.max(
    0.004,
    Math.pow(0.5, shieldingGcm2 / mat.nuclearHalfValueGcm2)
  );

  return {
    heightM,
    diameterM,
    floors,
    volumeM3,
    crewCapacity,
    structuralMassKg,
    shieldingMassKg,
    totalMassKg,
    shieldThicknessM,
    powerDrawKW,
    heatOutputKW,
    ambientAttenuation,
    nuclearWallAttenuation,
  };
}

export const SPACE_ENVIRONMENTS: Record<TestEnvironmentId, SpaceEnvironment> = {
  leo: {
    id: 'leo',
    label: 'Low Earth Orbit (450 km)',
    solarAU: 1.0,
    ambientRadMSvDay: 0.75, // Earth magnetosphere shields ~55% of GCR, slight SAA dose
    solarFluxFactor: 1.0,
    isSPE: false,
  },
  lunar: {
    id: 'lunar',
    label: 'Cislunar Space (1.0 AU)',
    solarAU: 1.0,
    ambientRadMSvDay: 1.85, // Unshielded free-space GCR
    solarFluxFactor: 1.0,
    isSPE: false,
  },
  mars: {
    id: 'mars',
    label: 'Mars Orbit (1.52 AU)',
    solarAU: 1.52,
    ambientRadMSvDay: 1.95,
    solarFluxFactor: 1 / (1.52 * 1.52), // ~43.3%
    isSPE: false,
  },
  jupiter: {
    id: 'jupiter',
    label: 'Jupiter Orbit (5.20 AU)',
    solarAU: 5.2,
    ambientRadMSvDay: 14.5, // Intense Jovian trapped radiation belt environment!
    solarFluxFactor: 1 / (5.2 * 5.2), // ~3.7%
    isSPE: false,
  },
  spe: {
    id: 'spe',
    label: 'Solar Particle Event (X-Class CME)',
    solarAU: 1.0,
    ambientRadMSvDay: 48.0, // Major solar proton storm — heavy habitat shielding required!
    solarFluxFactor: 1.0,
    isSPE: true,
  },
};

export const PART_CATALOG: PartDefinition[] = [
  // ===================== HABITATION & COMMAND =====================
  {
    id: 'cmd-bridge',
    name: 'Aegis Command & Avionics Deck',
    shortName: 'Aegis Bridge',
    category: 'habitation',
    description:
      'Pressurized flight deck with star-trackers, autonomous guidance computer, high-torque CMG reaction wheels (180 kN·m pitch/yaw, 120 kN·m roll), and shielded cockpit.',
    attachMode: 'inline',
    diameter: 3.8,
    height: 2.8,
    dryMassKg: 4200,
    crewCapacity: 2,
    basePowerDrawKW: 6.5,
    baseHeatKW: 6.8,
    baseShieldingGcm2: 18,
    reactionWheelTorqueKNm: [180, 120, 180],
    meshStyle: 'command-bridge',
  },
  {
    id: 'hab-custom',
    name: 'Cylindrical Multi-Floor Habitat',
    shortName: 'Custom Habitat',
    category: 'habitation',
    description:
      'Customizable cylindrical crew module. Configure height in floors (1–8), diameter (3–12 m), and radiation shielding thickness/material.',
    attachMode: 'inline',
    diameter: DEFAULT_HAB_CONFIG.diameter,
    height: DEFAULT_HAB_CONFIG.floors * FLOOR_HEIGHT_M,
    dryMassKg: 14000,
    customizableHabitat: true,
    meshStyle: 'custom-habitat',
  },
  {
    id: 'hab-airlock-hub',
    name: 'Pressurized Docking & Airlock Hub',
    shortName: 'Docking Hub',
    category: 'habitation',
    description:
      '6-way pressurized EVA airlock & construction hub with 4 extra sideways attachment nodes (+X, -X, +Z, -Z) for sideways modules, branches, and radial arrays.',
    attachMode: 'inline',
    hasSideAttachPorts: true,
    diameter: 4.0,
    height: 2.6,
    dryMassKg: 2600,
    crewCapacity: 0,
    basePowerDrawKW: 2.0,
    baseHeatKW: 2.0,
    meshStyle: 'docking-hub',
  },

  // ===================== NEAR-FUTURE ENGINES =====================
  {
    id: 'eng-ntr-solid',
    name: 'Timberwind-SC Solid-Core NTR',
    shortName: 'Solid-Core NTR',
    category: 'engines',
    description:
      'Particle-bed solid-core nuclear thermal rocket using LH₂ propellant. High thrust & 940 s Isp. Emits intense fission radiation when firing.',
    attachMode: 'inline',
    diameter: 3.8,
    height: 4.6,
    dryMassKg: 6800,
    engine: {
      propellant: 'lh2',
      thrustKN: 420,
      ispSec: 940,
      ispSeaLevelSec: 560,
      activePowerKW: 65,
      standbyPowerKW: 8,
      activeHeatKW: 450,
      standbyHeatKW: 45,
      activeRadSvHr1m: 520,
      idleRadSvHr1m: 0.4,
      plumeColor: 0x7ed4ff,
      plumeCoreColor: 0xffffff,
      engineClass: 'solid-ntr',
    },
    meshStyle: 'engine-solid-ntr',
  },
  {
    id: 'eng-ntr-gas',
    name: 'Helios-GC Gas-Core Nuclear Lightbulb',
    shortName: 'Gas-Core NTR',
    category: 'engines',
    description:
      'Closed-cycle uranium plasma gas-core NTR in quartz containment tubes. Extreme 3,200 s Isp & 1.2 MN thrust — demands massive high-temp radiators & heavy shielding!',
    attachMode: 'inline',
    diameter: 4.8,
    height: 6.4,
    dryMassKg: 24500,
    engine: {
      propellant: 'lh2',
      thrustKN: 1200,
      ispSec: 3200,
      ispSeaLevelSec: 1750,
      activePowerKW: 650,
      standbyPowerKW: 40,
      activeHeatKW: 14500,
      standbyHeatKW: 350,
      activeRadSvHr1m: 2800,
      idleRadSvHr1m: 2.5,
      plumeColor: 0x62f2ff,
      plumeCoreColor: 0xeaffff,
      engineClass: 'gas-ntr',
    },
    meshStyle: 'engine-gas-ntr',
  },
  {
    id: 'eng-vasimr',
    name: 'VX-2000 Megawatt VASIMR Drive',
    shortName: 'VASIMR VX-2000',
    category: 'engines',
    description:
      'Variable Specific Impulse Magnetoplasma Rocket (Argon). Tune live between 3,000 s high-thrust and 11,500 s ultra-efficient cruise. Requires 2.8 MWe power & 1 MW cooling.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 2.8,
    height: 4.0,
    dryMassKg: 3800,
    engine: {
      propellant: 'argon',
      thrustKN: 0.125, // 125 N at 3000s (high thrust)
      ispSec: 3000,
      ispSeaLevelSec: 360,
      variableIsp: {
        minIspSec: 3000,
        maxIspSec: 11500,
        jetPowerKW: 1840, // 0.5 * 125 N * (3000 * 9.80665) ≈ 1.84 MW
      },
      activePowerKW: 2800,
      standbyPowerKW: 18,
      activeHeatKW: 980,
      standbyHeatKW: 15,
      activeRadSvHr1m: 0,
      idleRadSvHr1m: 0,
      plumeColor: 0xa46cff,
      plumeCoreColor: 0x8ef3ff,
      engineClass: 'vasimr',
    },
    meshStyle: 'engine-vasimr',
  },
  {
    id: 'eng-hall-ion',
    name: 'X3-HiPEP Nested Hall Ion Cluster',
    shortName: 'Hall Ion Cluster',
    category: 'engines',
    description:
      'Quad nested-channel Hall-effect ion thrusters running on Xenon. High electrical efficiency (4,800 s Isp) for deep-space cruising.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 2.6,
    height: 2.4,
    dryMassKg: 1100,
    engine: {
      propellant: 'xenon',
      thrustKN: 0.024, // 24 N
      ispSec: 4800,
      ispSeaLevelSec: 140,
      activePowerKW: 760,
      standbyPowerKW: 5,
      activeHeatKW: 210,
      standbyHeatKW: 4,
      activeRadSvHr1m: 0,
      idleRadSvHr1m: 0,
      plumeColor: 0x35d6ff,
      plumeCoreColor: 0xc2f8ff,
      engineClass: 'ion',
    },
    meshStyle: 'engine-ion',
  },
  {
    id: 'eng-methalox-vac',
    name: 'Raptor-V Vacuum Methalox Engine',
    shortName: 'Methalox Vac',
    category: 'engines',
    description:
      'Full-flow staged-combustion LCH₄/LOX engine with parabolic radiatively cooled vacuum bell & ±15° TVC gimbal. 2.5 MN thrust, 382 s Isp, zero nuclear radiation, minimal radiator load.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 3.6,
    height: 4.2,
    dryMassKg: 1950,
    engine: {
      propellant: 'methalox',
      thrustKN: 2500,
      ispSec: 382,
      ispSeaLevelSec: 265,
      gimbalDeg: 15,
      activePowerKW: 18,
      standbyPowerKW: 1.5,
      activeHeatKW: 45,
      standbyHeatKW: 1,
      activeRadSvHr1m: 0,
      idleRadSvHr1m: 0,
      plumeColor: 0x4ca6ff,
      plumeCoreColor: 0xffd7a8,
      engineClass: 'chemical',
    },
    meshStyle: 'engine-methalox',
  },

  // ===================== PROPELLANT TANKS =====================
  {
    id: 'tank-lh2-large',
    name: 'Cryo-LH₂ Deep-Space Tank',
    shortName: 'LH₂ Tank (Large)',
    category: 'tanks',
    description:
      'Multi-layer insulated (MLI) cryogenic liquid hydrogen tank with zero-boiloff active cryocooler. Stackable or radially mountable; feeds Solid-Core & Gas-Core NTRs.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 4.8,
    height: 8.6,
    dryMassKg: 2600,
    tank: {
      propellant: 'lh2',
      capacityKg: 15000,
      cryoPowerKW: 14,
    },
    meshStyle: 'tank-lh2',
  },
  {
    id: 'tank-lh2-med',
    name: 'Cryo-LH₂ Inline Tank',
    shortName: 'LH₂ Tank (Med)',
    category: 'tanks',
    description: 'Compact gold-MLI insulated liquid hydrogen tank for nuclear thermal propulsion. Supports inline or radial drop-tank mounting.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 3.8,
    height: 5.2,
    dryMassKg: 1200,
    tank: {
      propellant: 'lh2',
      capacityKg: 6200,
      cryoPowerKW: 7,
    },
    meshStyle: 'tank-lh2',
  },
  {
    id: 'tank-methalox-large',
    name: 'Methalox Cryo Tank (LCH₄/LOX)',
    shortName: 'Methalox (Large)',
    category: 'tanks',
    description:
      'High-density subcooled methane & liquid oxygen common-bulkhead tank for vacuum methalox engines. Stackable or radially mountable.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 4.6,
    height: 7.4,
    dryMassKg: 4100,
    tank: {
      propellant: 'methalox',
      capacityKg: 68000,
      cryoPowerKW: 5,
    },
    meshStyle: 'tank-methalox',
  },
  {
    id: 'tank-methalox-med',
    name: 'Methalox Orbital Tank',
    shortName: 'Methalox (Med)',
    category: 'tanks',
    description: 'Medium-capacity LCH₄/LOX propellant module for orbital maneuvering & lunar transfer. Supports inline or radial booster mounting.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 3.8,
    height: 4.6,
    dryMassKg: 1900,
    tank: {
      propellant: 'methalox',
      capacityKg: 26000,
      cryoPowerKW: 3,
    },
    meshStyle: 'tank-methalox',
  },
  {
    id: 'tank-argon',
    name: 'Cryo-Argon Plasma Tank',
    shortName: 'Argon Tank',
    category: 'tanks',
    description:
      'High-density cryogenic liquid argon tank sized for long-duration VASIMR deep-space spirals. Stackable or radially mountable.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 3.8,
    height: 4.2,
    dryMassKg: 1450,
    tank: {
      propellant: 'argon',
      capacityKg: 14000,
      cryoPowerKW: 4,
    },
    meshStyle: 'tank-argon',
  },
  {
    id: 'tank-xenon',
    name: 'Supercritical Xenon Pod',
    shortName: 'Xenon Spheres',
    category: 'tanks',
    description:
      'Clustered carbon-overwrapped high-pressure titanium spheres holding supercritical xenon for Hall ion drives. Inline or radial mountable.',
    attachMode: 'both',
    radialOrientation: 'vertical',
    diameter: 3.4,
    height: 2.8,
    dryMassKg: 680,
    tank: {
      propellant: 'xenon',
      capacityKg: 4800,
      cryoPowerKW: 0.5,
    },
    meshStyle: 'tank-xenon',
  },

  // ===================== ELECTRICITY GENERATION =====================
  {
    id: 'pwr-solar-wing',
    name: 'Megaflex Photovoltaic Solar Wing',
    shortName: 'Solar Wing',
    category: 'power',
    description:
      'High-efficiency multi-junction solar array (280 kW at 1 AU). Output scales by 1/r² — drops to 43% at Mars & 3.7% at Jupiter.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 1.2,
    height: 1.2,
    dryMassKg: 820,
    power: {
      kind: 'solar',
      outputKW: 280,
      wasteHeatKW: 12,
      radSvHr1m: 0,
    },
    meshStyle: 'solar-wing',
  },
  {
    id: 'pwr-rtg',
    name: 'GPHS-MMRTG Power Pod',
    shortName: 'RTG Pod',
    category: 'power',
    description:
      'Plutonium-238 radioisotope thermoelectric generator. 14 kW reliable power anywhere in the Solar System, zero sunlight required.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 0.8,
    height: 1.6,
    dryMassKg: 290,
    power: {
      kind: 'rtg',
      outputKW: 14,
      wasteHeatKW: 120,
      radSvHr1m: 0.06,
    },
    meshStyle: 'rtg-pod',
  },
  {
    id: 'pwr-reactor-mw',
    name: 'Kilopower-3.5M Fission Reactor',
    shortName: '3.5 MWe Reactor',
    category: 'power',
    description:
      'Closed-Brayton space nuclear fission reactor generating 3.5 MWe continuous power for VASIMR/Ion & habitats. Produces 7.8 MW waste heat & heavy neutron radiation.',
    attachMode: 'inline',
    diameter: 3.6,
    height: 4.0,
    dryMassKg: 9200,
    power: {
      kind: 'reactor',
      outputKW: 3500,
      wasteHeatKW: 7800,
      radSvHr1m: 900,
    },
    meshStyle: 'reactor-mw',
  },
  {
    id: 'pwr-reactor-giga',
    name: 'Prometheus-15M Fast Reactor',
    shortName: '15 MWe Reactor',
    category: 'power',
    description:
      'Liquid-metal-cooled fast-spectrum reactor outputting 15 MWe for multi-VASIMR deep-space cruisers. Generates 26 MW waste heat & severe radiation flux.',
    attachMode: 'inline',
    diameter: 4.4,
    height: 5.4,
    dryMassKg: 23500,
    power: {
      kind: 'reactor',
      outputKW: 15000,
      wasteHeatKW: 26000,
      radSvHr1m: 2400,
    },
    meshStyle: 'reactor-giga',
  },
  {
    id: 'pwr-battery',
    name: 'Solid-State Capacitor Bank',
    shortName: 'Battery Bank',
    category: 'power',
    description:
      'High-discharge lithium-ceramic energy storage ring (500 kWh) bridging eclipses and reactor startup transients.',
    attachMode: 'inline',
    diameter: 3.8,
    height: 1.5,
    dryMassKg: 1450,
    power: {
      kind: 'battery',
      outputKW: 0,
      wasteHeatKW: 2,
      radSvHr1m: 0,
      batteryKWh: 500,
    },
    meshStyle: 'battery-ring',
  },

  // ===================== THERMAL RADIATORS =====================
  {
    id: 'rad-panel-compact',
    name: 'Conformal Ammonia Radiator Fin',
    shortName: 'Compact Radiator',
    category: 'thermal',
    description:
      'Lightweight low-temperature (450 K) radiator fin for habitats, cryocoolers, and chemical/small-ion ships. Rejects 320 kW.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 0.9,
    height: 1.2,
    dryMassKg: 240,
    radiator: {
      rejectionKW: 320,
      operatingTempK: 450,
      areaM2: 140,
      emissivity: 0.88,
    },
    meshStyle: 'rad-compact',
  },
  {
    id: 'rad-wing-med',
    name: 'Ti-H₂O Heat-Pipe Radiator Wing',
    shortName: 'Heat-Pipe Wing',
    category: 'thermal',
    description:
      'Deployable titanium-water heat-pipe radiator (880 K). Rejects 2,400 kW and glows dull orange under high reactor or NTR thermal load.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 1.2,
    height: 1.8,
    dryMassKg: 960,
    radiator: {
      rejectionKW: 2400,
      operatingTempK: 880,
      areaM2: 78,
      emissivity: 0.9,
    },
    meshStyle: 'rad-med',
  },
  {
    id: 'rad-wing-large',
    name: 'Carbon-Carbon High-Temp Radiator',
    shortName: 'C-C Mega Radiator',
    category: 'thermal',
    description:
      'Extreme 1,280 K liquid-metal / carbon-carbon glowing radiator array rejecting 9,500 kW per wing. Essential for Gas-Core NTR & 15 MWe reactors.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 1.4,
    height: 2.2,
    dryMassKg: 2800,
    radiator: {
      rejectionKW: 9500,
      operatingTempK: 1280,
      areaM2: 68,
      emissivity: 0.92,
    },
    meshStyle: 'rad-large',
  },

  // ===================== RADIATION SHIELDING & STRUCTURE =====================
  {
    id: 'shield-aerobrake',
    name: 'HIAD Ceramic Aerobrake Heat Shield',
    shortName: 'Aerobrake Shield',
    category: 'aero',
    description:
      'Flared 8.6 m carbon-phenolic / SiC ceramic Thermal Protection System (TPS) aeroshell for high-energy Earth & Mars aerobraking passes up to 3,150 K.',
    attachMode: 'inline',
    diameter: 8.6,
    height: 1.8,
    dryMassKg: 3400,
    aerobrake: {
      maxSkinTempK: 3150,
      noseRadiusM: 5.2,
      insulationFraction: 0.88,
      dragCoeff: 1.48,
    },
    meshStyle: 'aerobrake-shield',
  },
  {
    id: 'shield-shadow-tungsten',
    name: 'Tungsten-LiH Nuclear Shadow Shield',
    shortName: 'Shadow Shield',
    category: 'shielding',
    description:
      'Conical tungsten & lithium-hydride disc mounted between nuclear reactors/NTRs and the crew habitat. Attenuates nuclear radiation by 300×.',
    attachMode: 'inline',
    diameter: 4.6,
    height: 1.2,
    dryMassKg: 4800,
    shield: {
      shadowAttenuationFactor: 300,
      coneHalfAngleDeg: 18,
    },
    meshStyle: 'shadow-shield',
  },
  {
    id: 'shield-shadow-heavy',
    name: 'Heavy Borated-Tungsten Storm Shield',
    shortName: 'Heavy Shadow Shield',
    category: 'shielding',
    description:
      'Multi-layer tungsten, depleted-uranium-free boron carbide & LiH core shield providing 2,500× attenuation for Gas-Core NTRs and 15 MWe fast reactors.',
    attachMode: 'inline',
    diameter: 5.4,
    height: 1.7,
    dryMassKg: 11200,
    shield: {
      shadowAttenuationFactor: 2500,
      coneHalfAngleDeg: 24,
    },
    meshStyle: 'shadow-shield-heavy',
  },
  {
    id: 'struct-truss-long',
    name: 'Carbon-Composite Backbone Truss (12m)',
    shortName: '12m Spine Truss',
    category: 'shielding',
    description:
      'Open-lattice 12-meter structural spine. Separates crew habitats from nuclear reactors/NTRs to exploit 1/d² inverse-square radiation dropoff & mount radiators.',
    attachMode: 'inline',
    diameter: 2.6,
    height: 12.0,
    dryMassKg: 1150,
    meshStyle: 'truss-long',
  },
  {
    id: 'struct-truss-short',
    name: 'Avionics Spine Truss (6m)',
    shortName: '6m Spine Truss',
    category: 'shielding',
    description: 'Lightweight 6-meter open structural boom for radiator mounting & reactor standoff.',
    attachMode: 'inline',
    diameter: 2.6,
    height: 6.0,
    dryMassKg: 600,
    meshStyle: 'truss-short',
  },
  {
    id: 'struct-adapter',
    name: 'Conical Structural Adapter',
    shortName: 'Hull Adapter',
    category: 'shielding',
    description: 'Structural transition ring bridging wide habitats to narrow tanks and trusses.',
    attachMode: 'inline',
    diameter: 4.6,
    height: 1.6,
    dryMassKg: 480,
    meshStyle: 'adapter',
  },
  {
    id: 'struct-rcs',
    name: 'RCS Attitude Thruster Block',
    shortName: 'RCS Block',
    category: 'control',
    description:
      '5-way radial attitude control thruster cluster (90 kN per nozzle; drains onboard propellant). Torque scales directly with lever arm from Center of Mass — mount near nose & tail for peak pitch/yaw authority!',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 0.7,
    height: 0.7,
    dryMassKg: 160,
    rcsForceKN: 90,
    meshStyle: 'rcs-quad',
  },
  {
    id: 'struct-landing-leg',
    name: 'LT-9 Heavy Telescoping Landing Leg',
    shortName: 'Landing Leg',
    category: 'landing',
    description:
      'Deployable hydraulic oleo-pneumatic landing gear (toggle with G). Extends 5.6 m down and 3.4 m outward to absorb up to 14 m/s planetary touchdown impacts.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 0.9,
    height: 3.6,
    dryMassKg: 480,
    landingLeg: {
      deployedDropM: 5.6,
      deployedReachM: 3.4,
      maxImpactSpeedMS: 14.0,
      springStrength: 1.0,
    },
    meshStyle: 'landing-leg',
  },
  {
    id: 'struct-parachute',
    name: 'Mk-16R Radial Aerobraking Parachute',
    shortName: 'Radial Parachute',
    category: 'landing',
    description:
      'Radially mounted Kevlar-ripstop drogue & main landing parachute (arm/deploy with P). Semi-deploys in upper atmosphere and fully inflates below 2.8 km AGL for safe Earth & Mars touchdowns.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 0.85,
    height: 1.5,
    dryMassKg: 210,
    parachute: {
      semiDeployAreaM2: 38,
      fullDeployAreaM2: 265,
      dragCoeff: 1.42,
      maxDeployMach: 2.35,
      maxTempK: 1180,
      fullDeployAltM: 2800,
    },
    meshStyle: 'parachute',
  },
  {
    id: 'aero-wing-delta',
    name: 'Buran-X Carbon-Carbon Delta Wing',
    shortName: 'Delta Aero Wing',
    category: 'aero',
    description:
      'Massive swept hypersonic lifting delta wing with SiC carbon-carbon leading edge & ceramic TPS belly (2,650 K). Generates high aerodynamic lift, crossrange control, and braking drag during planetary entry.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 1.8,
    height: 8.6,
    dryMassKg: 1850,
    aeroWing: {
      planformAreaM2: 68,
      liftCoeff: 1.55,
      maxTempK: 2650,
      maxQPa: 56000,
    },
    meshStyle: 'aero-wing-delta',
  },
  {
    id: 'aero-wing-fin',
    name: 'Ares-L Lifting Aerobrake Fin',
    shortName: 'Aerobrake Fin',
    category: 'aero',
    description:
      'Large swept ceramic-armored aerodynamic stabilizer & lifting fin (2,550 K). Provides powerful pitch/yaw restoring stability and glide authority in Earth & Mars atmospheres.',
    attachMode: 'radial',
    radialOrientation: 'outward',
    diameter: 1.2,
    height: 5.4,
    dryMassKg: 760,
    aeroWing: {
      planformAreaM2: 32,
      liftCoeff: 1.38,
      maxTempK: 2550,
      maxQPa: 60000,
    },
    meshStyle: 'aero-wing-fin',
  },
];

export const PART_MAP: Record<string, PartDefinition> = Object.fromEntries(
  PART_CATALOG.map((p) => [p.id, p])
);

export function getPartDimensions(
  def: PartDefinition,
  habConfig?: CustomHabitatConfig
): { diameter: number; height: number } {
  if (def.customizableHabitat && habConfig) {
    const stats = computeHabitatStats(habConfig);
    return { diameter: stats.diameterM, height: stats.heightM };
  }
  return { diameter: def.diameter, height: def.height };
}

export function getEngineCurrentPerformance(
  def: PartDefinition,
  vasimrMode = 0.5,
  atmoPressureAtm = 0
): { thrustKN: number; ispSec: number; vacIspSec: number; atmoEfficiency: number } {
  const eng = def.engine;
  if (!eng) return { thrustKN: 0, ispSec: 0, vacIspSec: 0, atmoEfficiency: 1 };

  let vacIspSec = eng.ispSec;
  let vacThrustKN = eng.thrustKN;

  if (eng.variableIsp) {
    const m = Math.max(0, Math.min(1, vasimrMode));
    vacIspSec =
      eng.variableIsp.minIspSec +
      m * (eng.variableIsp.maxIspSec - eng.variableIsp.minIspSec);
    // P_jet (W) = 0.5 * F (N) * ve (m/s) => F (kN) = 2 * P_jet (kW) / ve (m/s)
    const ve = vacIspSec * 9.80665;
    vacThrustKN = (2 * eng.variableIsp.jetPowerKW) / ve;
  }

  const pAtm = Math.max(0, atmoPressureAtm);
  if (pAtm <= 1e-6) {
    return { thrustKN: vacThrustKN, ispSec: vacIspSec, vacIspSec, atmoEfficiency: 1 };
  }

  const slRatio = Math.max(0.02, Math.min(0.98, eng.ispSeaLevelSec / Math.max(1, eng.ispSec)));
  let atmoEfficiency: number;
  if (eng.engineClass === 'vasimr' || eng.engineClass === 'ion') {
    // Magnetoplasma & Hall-effect ion drives quench rapidly in neutral atmospheric gas
    atmoEfficiency = Math.max(
      slRatio * 0.25,
      slRatio + (1 - slRatio) * Math.exp(-pAtm * 14.0)
    );
  } else {
    // Rocket nozzle back-pressure equation: Isp(P) = Isp_vac - (Isp_vac - Isp_SL) * P_atm
    // Continues degrading smoothly above 1 atm (e.g., deep Jupiter atmosphere) down to a realistic floor
    const rawEff = 1 - (1 - slRatio) * pAtm;
    atmoEfficiency = Math.max(slRatio * 0.28, rawEff);
  }

  // Mass flow rate mdot stays choked at nozzle throat -> thrust scales directly with Isp(P) / Isp_vac!
  const ispSec = vacIspSec * atmoEfficiency;
  const thrustKN = vacThrustKN * atmoEfficiency;
  return { thrustKN, ispSec, vacIspSec, atmoEfficiency };
}
