import './styles.css';
import * as THREE from 'three';
import {
  computeHabitatStats,
  DEFAULT_HAB_CONFIG,
  getEngineCurrentPerformance,
  PAINT_SCHEMES,
  PART_CATALOG,
  PART_MAP,
  PROPELLANT_INFO,
  SHIELD_MATERIALS,
  SPACE_ENVIRONMENTS,
} from './data/parts';
import { cloneBlueprint, nextUid, PRESET_BLUEPRINTS } from './data/presets';
import { decodeCraftSaveCode, encodeCraftSaveCode } from './data/saveCode';
import {
  CelestialScreenLabel,
  FlightSceneController,
  FlightTelemetry,
} from './scene/flightScene';
import { VabSceneController } from './scene/vabScene';
import { analyzeVessel } from './simulation/engineering';
import { BodyId, OrbitPresetId } from './simulation/orbital';
import { NavballRenderer } from './ui/navball';
import { TutorialController } from './ui/tutorial';
import {
  FlightCameraMode,
  PaintSchemeId,
  PartCategory,
  PartDefinition,
  PartInstance,
  PropellantType,
  SasMode,
  ShieldMaterial,
  SpacecraftBlueprint,
  SymmetryMode,
  TestEnvironmentId,
  VabGizmoMode,
  VesselAnalysis,
} from './types';

const STORAGE_KEY = 'helios_orbital_works_saved_craft_v1';
const USER_BLUEPRINTS_KEY = 'helios_orbital_works_user_blueprints_v1';

interface SavedUserBlueprint {
  id: string;
  name: string;
  savedAt: number;
  blueprint: SpacecraftBlueprint;
}

const BUILTIN_PRESET_LABELS: [string, string][] = [
  ['ares-ntr', 'Ares-IV — Solid-Core NTR Mars Cruiser'],
  ['vanguard-aerobrake', 'Vanguard-VII — Mars Aerocapture Liner (TPS)'],
  ['hermes-winged', 'Hermes-X — Winged Aerobraker & Chute Lander'],
  ['selene-lander', 'Selene-III — Heavy Surface Lander (Landing Legs)'],
  ['helios-vasimr', 'Helios-IX — Megawatt VASIMR Deep-Space Liner'],
  ['prometheus-gcntr', 'Prometheus — Gas-Core Lightbulb Torchship'],
  ['artemis-methalox', 'Artemis-II — Methalox Cislunar Shuttle'],
];

const SAS_MODE_LABELS: Record<SasMode, string> = {
  stability: 'STABILITY HOLD',
  prograde: 'PROGRADE',
  retrograde: 'RETROGRADE',
  normal: 'NORMAL',
  antinormal: 'ANTI-NORMAL',
  radialOut: 'RADIAL OUT',
  radialIn: 'RADIAL IN',
};

// ================= FORMATTERS =================
function fmtDistM(m: number): string {
  if (!Number.isFinite(m)) return 'ESCAPE (∞)';
  const abs = Math.abs(m);
  if (abs >= 1e9) return `${(m / 1e9).toFixed(2)} Gm`;
  if (abs >= 1e6) return `${(m / 1e3).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`;
  if (abs >= 1e3) return `${(m / 1e3).toFixed(1)} km`;
  return `${m.toFixed(0)} m`;
}

function fmtSpeed(ms: number): string {
  if (Math.abs(ms) >= 10000) return `${(ms / 1000).toFixed(2)} km/s`;
  return `${Math.round(ms).toLocaleString()} m/s`;
}

function fmtPower(kw: number): string {
  if (Math.abs(kw) >= 1000) return `${(kw / 1000).toFixed(2)} MW`;
  return `${kw.toFixed(0)} kW`;
}

function fmtThrust(kn: number): string {
  if (kn >= 1000) return `${(kn / 1000).toFixed(2)} MN`;
  if (kn >= 1) return `${kn.toFixed(1)} kN`;
  return `${(kn * 1000).toFixed(0)} N`;
}

function fmtPeriod(sec: number): string {
  if (!Number.isFinite(sec)) return 'Hyperbolic';
  if (sec >= 86400 * 365) return `${(sec / (86400 * 365.25)).toFixed(2)} yr`;
  if (sec >= 86400) return `${(sec / 86400).toFixed(1)} d`;
  if (sec >= 3600) return `${(sec / 3600).toFixed(2)} hr`;
  return `${(sec / 60).toFixed(1)} min`;
}

function fmtMet(sec: number): string {
  const days = Math.floor(sec / 86400);
  const rem = sec % 86400;
  const hrs = Math.floor(rem / 3600);
  const mins = Math.floor((rem % 3600) / 60);
  const s = Math.floor(rem % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `T+ ${String(days).padStart(2, '0')}d ${pad(hrs)}:${pad(mins)}:${pad(s)}`;
}

// ================= APPLICATION STATE =================
class HeliosApp {
  private viewportEl = document.getElementById('viewport')!;
  private renderer: THREE.WebGLRenderer;
  private vabScene: VabSceneController;
  private flightScene: FlightSceneController;
  private navball: NavballRenderer;
  private tutorial!: TutorialController;
  private preTutorialBlueprint: SpacecraftBlueprint | null = null;
  private planetLabelEls = new Map<
    BodyId | 'ship',
    { wrap: HTMLElement; dot: HTMLElement; nameEl: HTMLElement; distEl: HTMLElement }
  >();

  private mode: 'vab' | 'flight' = 'vab';
  private blueprint: SpacecraftBlueprint;
  private analysis!: VesselAnalysis;

  private activeCategory: PartCategory | 'all' = 'all';
  private symmetry: 1 | 2 | 3 | 4 = 2;
  private symmetryMode: SymmetryMode = 'radial';
  private userBlueprints: SavedUserBlueprint[] = [];
  private placingDefId: string | null = null;
  private placingRotDeg: [number, number, number] = [0, 0, 0];
  private selectedUid: string | null = null;
  private gizmoMode: VabGizmoMode = 'select';
  private uiHidden = false;

  private cutaway = false;
  private showRadOverlay = false;
  private showComOverlay = false;
  private testEnvId: TestEnvironmentId = 'leo';

  private clock = new THREE.Clock();
  private lastHudUpdate = 0;

  constructor() {
    // Load saved craft or default Ares-IV NTR Mars Cruiser
    this.blueprint = this.loadInitialBlueprint();
    // Auto-select the customizable habitat on startup so the user immediately sees the Habitat Configurator!
    const defaultHab = this.blueprint.stack.find((p) => p.defId === 'hab-custom');
    this.selectedUid = defaultHab ? defaultHab.uid : this.blueprint.stack[0]?.uid ?? null;

    // WebGL Renderer with logarithmic depth buffer for flawless spacecraft + planetary scale!
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      logarithmicDepthBuffer: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.viewportEl.appendChild(this.renderer.domElement);

    // Initialize VAB & Flight 3D Scenes
    this.vabScene = new VabSceneController(this.viewportEl, this.renderer.domElement, {
      onSelectPart: (uid) => {
        this.selectedUid = uid;
        this.refreshVab();
      },
      onPlaceStackPart: (defId, insertIndex, placeRotation) => {
        this.addStackPart(defId, insertIndex, placeRotation);
      },
      onPlaceNodePart: (defId, parentUid, attachLocalPos, attachDir, placeRotation) => {
        this.addNodePart(defId, parentUid, attachLocalPos, attachDir, placeRotation);
      },
      onPlaceRadialPart: (defId, parentUid, heightFrac, angle, placeRotation) => {
        this.addRadialPart(defId, parentUid, heightFrac, angle, placeRotation);
      },
      onPlacementRotationChange: (eulerDeg) => {
        this.placingRotDeg = eulerDeg;
        this.updatePlacementBannerText();
      },
      onTransformPart: (uid, offset, rotation, isFinal) => {
        const inst = this.findPartByUid(uid);
        if (!inst) return;
        inst.offset = [
          Number(offset[0].toFixed(3)),
          Number(offset[1].toFixed(3)),
          Number(offset[2].toFixed(3)),
        ];
        inst.rotation = [
          Number(rotation[0].toFixed(4)),
          Number(rotation[1].toFixed(4)),
          Number(rotation[2].toFixed(4)),
        ];
        this.updateTransformInspectorReadout(inst);
        if (isFinal) {
          this.analysis = analyzeVessel(this.blueprint, SPACE_ENVIRONMENTS[this.testEnvId]);
          this.renderEngineeringPanel();
        }
      },
    });

    this.flightScene = new FlightSceneController(this.viewportEl, this.renderer.domElement);
    this.navball = new NavballRenderer(
      document.getElementById('flight-navball') as HTMLCanvasElement,
      document.getElementById('navball-speed'),
      document.getElementById('navball-hdg'),
      document.getElementById('navball-pit'),
      document.getElementById('navball-vel-tag')
    );
    this.initPlanetLabelsDOM();

    this.bindUI();
    this.userBlueprints = this.loadUserBlueprints();
    this.renderBlueprintMenu();
    this.renderPartCatalog();
    this.syncCraftNameInput();
    this.refreshVab();
    this.vabScene.frameVessel();

    this.tutorial = new TutorialController({
      getMode: () => this.mode,
      getBlueprint: () => this.blueprint,
      getAnalysis: () => this.analysis,
      getPlacingDefId: () => this.placingDefId,
      startGuidedBuildCraft: () => this.startTutorialCraft(),
      restorePreviousCraft: () => this.restorePreTutorialCraft(),
      hasBackupCraft: () => this.preTutorialBlueprint !== null,
      setCategory: (cat) => this.setActiveCategory(cat),
      setSymmetry: (sym) => this.setSymmetryLevel(sym),
      selectHabitatIfPresent: () => this.selectHabitatIfPresent(),
      cancelPlacement: () => this.cancelPlacement(),
      toast: (msg) => this.toast(msg),
    });
    this.tutorial.startIfFirstVisit();

    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onGlobalKeyDown);

    this.animate();
  }

  private loadInitialBlueprint(): SpacecraftBlueprint {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SpacecraftBlueprint;
        if (parsed && Array.isArray(parsed.stack) && parsed.stack.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore corrupted storage
    }
    return cloneBlueprint(PRESET_BLUEPRINTS['ares-ntr']);
  }

  private loadUserBlueprints(): SavedUserBlueprint[] {
    let list: SavedUserBlueprint[] = [];
    try {
      const raw = localStorage.getItem(USER_BLUEPRINTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          list = parsed.filter(
            (e): e is SavedUserBlueprint =>
              Boolean(
                e &&
                  typeof e.id === 'string' &&
                  typeof e.name === 'string' &&
                  e.blueprint &&
                  Array.isArray(e.blueprint.stack) &&
                  e.blueprint.stack.length > 0
              )
          );
        }
      }
    } catch {
      list = [];
    }

    // One-time migration: if user previously saved a craft to single STORAGE_KEY, surface it in the Blueprint menu!
    if (list.length === 0) {
      try {
        const legacyRaw = localStorage.getItem(STORAGE_KEY);
        if (legacyRaw) {
          const legacyBp = JSON.parse(legacyRaw) as SpacecraftBlueprint;
          if (legacyBp && Array.isArray(legacyBp.stack) && legacyBp.stack.length > 0) {
            list.push({
              id: nextUid('usr'),
              name: (legacyBp.name || 'Saved Spacecraft').trim(),
              savedAt: Date.now(),
              blueprint: cloneBlueprint(legacyBp),
            });
            this.persistUserBlueprints(list);
          }
        }
      } catch {
        // ignore
      }
    }

    list.sort((a, b) => b.savedAt - a.savedAt);
    return list;
  }

  private persistUserBlueprints(list: SavedUserBlueprint[]): void {
    try {
      localStorage.setItem(USER_BLUEPRINTS_KEY, JSON.stringify(list));
    } catch {
      // ignore storage quota errors
    }
  }

  private countCraftParts(bp: SpacecraftBlueprint): number {
    return (
      bp.stack.length +
      bp.radials.reduce(
        (acc, r) => acc + (r.placement === 'node' ? 1 : r.symmetryMode === 'mirror' ? 2 : r.symmetry),
        0
      )
    );
  }

  private renderBlueprintMenu(): void {
    const select = document.getElementById('preset-select') as HTMLSelectElement;
    if (!select) return;
    select.innerHTML = '';

    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Load Blueprint…';
    select.appendChild(placeholder);

    if (this.userBlueprints.length > 0) {
      const userGroup = document.createElement('optgroup');
      userGroup.label = 'My Saved Blueprints';
      for (const entry of this.userBlueprints) {
        const opt = document.createElement('option');
        opt.value = `user:${entry.id}`;
        const parts = this.countCraftParts(entry.blueprint);
        opt.textContent = `★ ${entry.name} (${parts} parts)`;
        userGroup.appendChild(opt);
      }
      select.appendChild(userGroup);
    }

    const builtinGroup = document.createElement('optgroup');
    builtinGroup.label = 'Built-In Blueprints';
    for (const [key, label] of BUILTIN_PRESET_LABELS) {
      const opt = document.createElement('option');
      opt.value = `preset:${key}`;
      opt.textContent = label;
      builtinGroup.appendChild(opt);
    }
    select.appendChild(builtinGroup);
    select.value = '';
  }

  private saveCurrentCraftToLibrary(): void {
    const cleanName = (this.blueprint.name || 'Untitled Spacecraft').trim();
    this.blueprint.name = cleanName;
    this.syncCraftNameInput();

    const snapshot = cloneBlueprint(this.blueprint);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore
    }

    const existingIdx = this.userBlueprints.findIndex(
      (b) => b.name.trim().toLowerCase() === cleanName.toLowerCase()
    );
    let updated = false;
    if (existingIdx >= 0) {
      this.userBlueprints[existingIdx] = {
        ...this.userBlueprints[existingIdx],
        name: cleanName,
        savedAt: Date.now(),
        blueprint: snapshot,
      };
      updated = true;
    } else {
      this.userBlueprints.unshift({
        id: nextUid('usr'),
        name: cleanName,
        savedAt: Date.now(),
        blueprint: snapshot,
      });
    }

    this.userBlueprints.sort((a, b) => b.savedAt - a.savedAt);
    this.persistUserBlueprints(this.userBlueprints);
    this.renderBlueprintMenu();
    this.toast(
      updated
        ? `Updated "${cleanName}" in My Saved Blueprints`
        : `Saved "${cleanName}" to Blueprints menu`
    );
  }

  private syncCraftNameInput(): void {
    const input = document.getElementById('craft-name-input') as HTMLInputElement;
    input.value = this.blueprint.name;
  }

  private toast(msg: string): void {
    const container = document.getElementById('toast-container')!;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  // ================= CRAFT MUTATIONS =================
  private findPartByUid(uid: string | null): PartInstance | null {
    if (!uid) return null;
    return (
      this.blueprint.stack.find((p) => p.uid === uid) ??
      this.blueprint.radials.find((p) => p.uid === uid) ??
      null
    );
  }

  private addStackPart(
    defId: string,
    insertIndex: number,
    placeRotation?: [number, number, number]
  ): void {
    const def = PART_MAP[defId];
    if (!def) return;
    const hasRot =
      placeRotation &&
      (Math.abs(placeRotation[0]) > 1e-3 ||
        Math.abs(placeRotation[1]) > 1e-3 ||
        Math.abs(placeRotation[2]) > 1e-3);
    const inst: PartInstance = {
      uid: nextUid('stk'),
      defId,
      placement: 'stack',
      symmetry: 1,
      rotation: hasRot ? placeRotation : undefined,
      enabled: true,
      habConfig: def.customizableHabitat ? { ...DEFAULT_HAB_CONFIG } : undefined,
      vasimrMode: def.engine?.variableIsp ? 0.5 : undefined,
    };
    const idx = Math.max(0, Math.min(this.blueprint.stack.length, insertIndex));
    this.blueprint.stack.splice(idx, 0, inst);
    this.selectedUid = inst.uid;
    this.cancelPlacement();
    this.refreshVab();
    this.toast(`Attached ${def.shortName} to stack`);
  }

  private addNodePart(
    defId: string,
    parentUid: string,
    attachLocalPos: [number, number, number],
    attachDir: [number, number, number],
    placeRotation?: [number, number, number]
  ): void {
    const def = PART_MAP[defId];
    if (!def) return;
    const hasRot =
      placeRotation &&
      (Math.abs(placeRotation[0]) > 1e-3 ||
        Math.abs(placeRotation[1]) > 1e-3 ||
        Math.abs(placeRotation[2]) > 1e-3);
    const inst: PartInstance = {
      uid: nextUid('nod'),
      defId,
      placement: 'node',
      parentUid,
      attachLocalPos,
      attachDir,
      symmetry: 1,
      rotation: hasRot ? placeRotation : undefined,
      enabled: true,
      habConfig: def.customizableHabitat ? { ...DEFAULT_HAB_CONFIG } : undefined,
      vasimrMode: def.engine?.variableIsp ? 0.5 : undefined,
    };
    this.blueprint.radials.push(inst);
    this.selectedUid = inst.uid;
    this.cancelPlacement();
    this.refreshVab();
    this.toast(`Attached ${def.shortName} to sideways construction node`);
  }

  private addRadialPart(
    defId: string,
    parentUid: string,
    heightFrac: number,
    angle: number,
    placeRotation?: [number, number, number]
  ): void {
    const def = PART_MAP[defId];
    if (!def) return;
    const hasRot =
      placeRotation &&
      (Math.abs(placeRotation[0]) > 1e-3 ||
        Math.abs(placeRotation[1]) > 1e-3 ||
        Math.abs(placeRotation[2]) > 1e-3);
    const isMirror = this.symmetryMode === 'mirror';
    const inst: PartInstance = {
      uid: nextUid('rad'),
      defId,
      placement: 'radial',
      parentUid,
      radialHeightFrac: heightFrac,
      radialAngle: angle,
      symmetry: isMirror ? 2 : this.symmetry,
      symmetryMode: isMirror ? 'mirror' : undefined,
      rotation: hasRot ? placeRotation : undefined,
      enabled: true,
      vasimrMode: def.engine?.variableIsp ? 0.5 : undefined,
    };
    this.blueprint.radials.push(inst);
    this.selectedUid = inst.uid;
    this.cancelPlacement();
    this.refreshVab();
    this.toast(
      isMirror
        ? `Mounted 2× Bilateral Mirror ${def.shortName}`
        : `Mounted ${this.symmetry}× ${def.shortName}`
    );
  }

  private deleteSelectedPart(): void {
    if (!this.selectedUid) return;
    const toRemove = new Set<string>([this.selectedUid]);

    // Recursively collect all radial & sideways-node descendants attached to removed parts
    let added = true;
    while (added) {
      added = false;
      for (const r of this.blueprint.radials) {
        if (r.parentUid && toRemove.has(r.parentUid) && !toRemove.has(r.uid)) {
          toRemove.add(r.uid);
          added = true;
        }
      }
    }

    const stkIdx = this.blueprint.stack.findIndex((p) => p.uid === this.selectedUid);
    if (stkIdx >= 0) {
      this.blueprint.stack.splice(stkIdx, 1);
      this.blueprint.radials = this.blueprint.radials.filter((r) => !toRemove.has(r.uid));
      this.selectedUid =
        this.blueprint.stack[Math.min(stkIdx, this.blueprint.stack.length - 1)]?.uid ?? null;
      this.refreshVab();
      return;
    }

    const radIdx = this.blueprint.radials.findIndex((p) => p.uid === this.selectedUid);
    if (radIdx >= 0) {
      this.blueprint.radials = this.blueprint.radials.filter((r) => !toRemove.has(r.uid));
      this.selectedUid = null;
      this.refreshVab();
    }
  }

  private moveSelectedStackPart(delta: -1 | 1): void {
    if (!this.selectedUid) return;
    const idx = this.blueprint.stack.findIndex((p) => p.uid === this.selectedUid);
    if (idx < 0) return;
    const target = idx + delta;
    if (target < 0 || target >= this.blueprint.stack.length) return;
    const [item] = this.blueprint.stack.splice(idx, 1);
    this.blueprint.stack.splice(target, 0, item);
    this.refreshVab();
  }

  private startPlacement(defId: string): void {
    const def = PART_MAP[defId];
    if (!def) return;

    // If spacecraft stack is completely empty and part is inline, place immediately!
    if (this.blueprint.stack.length === 0 && def.attachMode !== 'radial') {
      this.addStackPart(defId, 0);
      this.vabScene.frameVessel();
      return;
    }

    this.placingDefId = defId;
    this.vabScene.setPlacementMode(def, this.symmetry, this.symmetryMode);
    this.refreshVab();
    this.renderPartCatalog();

    document.getElementById('placement-banner')!.classList.remove('hidden');
    this.updatePlacementBannerText();
    this.tutorial?.onVabStateChange();
  }

  private updatePlacementBannerText(): void {
    if (!this.placingDefId) return;
    const def = PART_MAP[this.placingDefId];
    if (!def) return;
    const bannerText = document.getElementById('placement-banner-text')!;
    const [rx, ry, rz] = this.placingRotDeg;
    const rotStr = `Rot ${rx}°/${ry}°/${rz}° (WASDQE 90° · Space reset)`;
    const symLabel =
      this.symmetryMode === 'mirror' ? '2× Bilateral Mirror' : `${this.symmetry}× radial`;
    if (def.attachMode === 'inline') {
      bannerText.textContent = `Placing ${def.shortName} — Click GREEN stack or CYAN sideways node · ${rotStr}`;
    } else if (def.attachMode === 'radial') {
      bannerText.textContent = `Placing ${symLabel} ${def.shortName} — Click hull surface · ${rotStr}`;
    } else {
      bannerText.textContent = `Placing ${def.shortName} — Click node (stack/sideways) or hull (${symLabel}) · ${rotStr}`;
    }
  }

  private cancelPlacement(): void {
    const wasPlacing = this.placingDefId !== null;
    this.placingDefId = null;
    this.vabScene.setPlacementMode(null, this.symmetry, this.symmetryMode);
    document.getElementById('placement-banner')!.classList.add('hidden');
    this.renderPartCatalog();
    if (wasPlacing) {
      this.tutorial?.onVabStateChange();
    }
  }

  private setActiveCategory(cat: PartCategory | 'all'): void {
    this.activeCategory = cat;
    document.querySelectorAll('.cat-tab').forEach((t) => {
      t.classList.toggle('active', ((t as HTMLElement).dataset.cat || 'all') === cat);
    });
    this.renderPartCatalog();
  }

  private setSymmetryLevel(sym: 1 | 2 | 3 | 4, mode: SymmetryMode = 'radial'): void {
    this.symmetryMode = mode;
    this.symmetry = mode === 'mirror' ? 2 : sym;
    document.querySelectorAll('#parts-panel .sym-btn').forEach((b) => {
      const el = b as HTMLElement;
      const btnMode = (el.dataset.symMode as SymmetryMode) || 'radial';
      const btnSym = Number(el.dataset.sym);
      const isMatch =
        mode === 'mirror'
          ? btnMode === 'mirror'
          : btnMode === 'radial' && btnSym === this.symmetry;
      el.classList.toggle('active', isMatch);
    });
    if (this.placingDefId) {
      this.startPlacement(this.placingDefId);
    }
  }

  private selectHabitatIfPresent(): void {
    const hab = this.blueprint.stack.find((p) => p.defId === 'hab-custom');
    const targetUid = hab ? hab.uid : this.blueprint.stack[0]?.uid ?? null;
    if (targetUid && this.selectedUid !== targetUid) {
      this.selectedUid = targetUid;
      this.refreshVab();
    }
  }

  private startTutorialCraft(): void {
    this.preTutorialBlueprint = cloneBlueprint(this.blueprint);
    if (this.mode === 'flight') {
      this.toggleMode();
    }
    const habUid = nextUid('hab');
    this.blueprint = {
      name: 'Helios Trainer-I',
      stack: [
        { uid: nextUid('cmd'), defId: 'cmd-bridge', placement: 'stack', symmetry: 1, enabled: true },
        {
          uid: habUid,
          defId: 'hab-custom',
          placement: 'stack',
          symmetry: 1,
          enabled: true,
          habConfig: {
            floors: 2,
            diameter: 4.5,
            shieldingGcm2: 20,
            shieldMaterial: 'polyethylene',
          },
        },
      ],
      radials: [],
    };
    this.selectedUid = habUid;
    this.syncCraftNameInput();
    this.cancelPlacement();
    this.refreshVab();
    this.vabScene.frameVessel();
    this.toast('Prepared starter hull: Helios Trainer-I');
  }

  private restorePreTutorialCraft(): boolean {
    if (!this.preTutorialBlueprint) return false;
    const restored = cloneBlueprint(this.preTutorialBlueprint);
    this.preTutorialBlueprint = null;
    this.blueprint = restored;
    if (this.mode === 'flight') {
      this.toggleMode();
    }
    const hab = this.blueprint.stack.find((p) => p.defId === 'hab-custom');
    this.selectedUid = hab ? hab.uid : this.blueprint.stack[0]?.uid ?? null;
    this.syncCraftNameInput();
    this.cancelPlacement();
    this.refreshVab();
    this.vabScene.frameVessel();
    this.toast(`Restored previous spacecraft: ${this.blueprint.name}`);
    return true;
  }

  private setGizmoMode(mode: VabGizmoMode): void {
    this.gizmoMode = mode;
    document.querySelectorAll('.gizmo-btn').forEach((b) => {
      b.classList.toggle('active', (b as HTMLElement).dataset.gizmo === mode);
    });
    if (mode !== 'select' && this.placingDefId) {
      this.cancelPlacement();
    }
    this.vabScene.setGizmoMode(mode, this.selectedUid);
  }

  private updateTransformInspectorReadout(inst: PartInstance): void {
    const offEl = document.getElementById('sel-xform-off');
    const rotEl = document.getElementById('sel-xform-rot');
    if (offEl) {
      const o = inst.offset ?? [0, 0, 0];
      offEl.textContent = `Offset: X ${o[0].toFixed(2)}m · Y ${o[1].toFixed(2)}m · Z ${o[2].toFixed(2)}m`;
    }
    if (rotEl) {
      const r = inst.rotation ?? [0, 0, 0];
      const deg = (rad: number) => Math.round((rad * 180) / Math.PI);
      rotEl.textContent = `Rotate: X ${deg(r[0])}° · Y ${deg(r[1])}° · Z ${deg(r[2])}°`;
    }
  }

  // ================= VAB REFRESH =================
  private refreshVab(): void {
    const env = SPACE_ENVIRONMENTS[this.testEnvId];
    this.analysis = analyzeVessel(this.blueprint, env);

    this.vabScene.rebuildVessel(this.blueprint, {
      cutaway: this.cutaway,
      selectedUid: this.selectedUid,
      showRadOverlay: this.showRadOverlay,
      showComOverlay: this.showComOverlay,
      analysis: this.analysis,
    });

    this.renderEngineeringPanel();
    this.renderSelectedPartInspector();
    this.renderManifest();
    this.tutorial?.onVabStateChange();
  }

  // ================= UI RENDERING =================
  private renderPartCatalog(): void {
    const list = document.getElementById('parts-list')!;
    list.innerHTML = '';

    const filtered = PART_CATALOG.filter(
      (p) => this.activeCategory === 'all' || p.category === this.activeCategory
    );

    for (const def of filtered) {
      const card = document.createElement('div');
      card.className = 'part-card' + (this.placingDefId === def.id ? ' active-place' : '');
      card.dataset.partId = def.id;

      const badgeClass = def.customizableHabitat
        ? 'badge-custom'
        : def.attachMode === 'radial'
        ? 'badge-radial'
        : 'badge-inline';
      const badgeLabel = def.customizableHabitat
        ? 'CUSTOMIZABLE'
        : def.attachMode === 'both'
        ? 'STACK / RADIAL'
        : def.attachMode.toUpperCase();

      const pills: string[] = [];
      if (def.customizableHabitat) {
        pills.push(`<span class="spec-pill good">1–8 Floors</span>`);
        pills.push(`<span class="spec-pill good">3–12m Ø</span>`);
        pills.push(`<span class="spec-pill good">0–100 g/cm² Shield</span>`);
      } else {
        pills.push(`<span class="spec-pill">${(def.dryMassKg / 1000).toFixed(1)} t</span>`);
      }

      if (def.engine) {
        if (def.engine.variableIsp) {
          pills.push(
            `<span class="spec-pill good">${def.engine.variableIsp.minIspSec}–${def.engine.variableIsp.maxIspSec}s Vac · ${def.engine.ispSeaLevelSec}s SL</span>`
          );
        } else {
          pills.push(`<span class="spec-pill good">${def.engine.ispSec}s Vac · ${def.engine.ispSeaLevelSec}s SL</span>`);
          pills.push(`<span class="spec-pill">${fmtThrust(def.engine.thrustKN)}</span>`);
        }
        pills.push(`<span class="spec-pill">${PROPELLANT_INFO[def.engine.propellant].formula}</span>`);
        if (def.engine.gimbalDeg && def.engine.gimbalDeg > 0) {
          pills.push(`<span class="spec-pill good">±${def.engine.gimbalDeg}° Gimbal</span>`);
        }
        if (def.engine.activePowerKW >= 50) {
          pills.push(`<span class="spec-pill warn">⚡ ${fmtPower(def.engine.activePowerKW)}</span>`);
        }
        if (def.engine.activeHeatKW >= 100) {
          pills.push(`<span class="spec-pill warn">🔥 ${fmtPower(def.engine.activeHeatKW)}</span>`);
        }
        if (def.engine.activeRadSvHr1m > 0) {
          pills.push(`<span class="spec-pill rad">☢ Nuclear</span>`);
        }
      }
      if (def.tank) {
        pills.push(
          `<span class="spec-pill good">+${(def.tank.capacityKg / 1000).toFixed(1)} t ${
            PROPELLANT_INFO[def.tank.propellant].formula
          }</span>`
        );
      }
      if (def.power) {
        if (def.power.outputKW > 0) {
          pills.push(`<span class="spec-pill good">+${fmtPower(def.power.outputKW)}</span>`);
        }
        if (def.power.batteryKWh) {
          pills.push(`<span class="spec-pill good">${def.power.batteryKWh} kWh</span>`);
        }
        if (def.power.wasteHeatKW >= 100) {
          pills.push(`<span class="spec-pill warn">🔥 ${fmtPower(def.power.wasteHeatKW)}</span>`);
        }
        if (def.power.radSvHr1m >= 10) {
          pills.push(`<span class="spec-pill rad">☢ High Flux</span>`);
        }
      }
      if (def.radiator) {
        pills.push(`<span class="spec-pill good">-${fmtPower(def.radiator.rejectionKW)}</span>`);
        pills.push(`<span class="spec-pill">${def.radiator.operatingTempK} K</span>`);
      }
      if (def.shield) {
        pills.push(
          `<span class="spec-pill good">☢ ${def.shield.shadowAttenuationFactor}× Shadow Shield</span>`
        );
      }
      if (def.aerobrake) {
        pills.push(`<span class="spec-pill good">☄ ${def.aerobrake.maxSkinTempK} K TPS</span>`);
        pills.push(`<span class="spec-pill good">${def.diameter}m Aeroshell</span>`);
      }
      if (def.landingLeg) {
        pills.push(`<span class="spec-pill good">${def.landingLeg.maxImpactSpeedMS} m/s Shock</span>`);
        pills.push(`<span class="spec-pill good">${def.landingLeg.deployedDropM}m Reach</span>`);
      }
      if (def.parachute) {
        pills.push(`<span class="spec-pill good">🪂 ${def.parachute.fullDeployAreaM2} m² Canopy</span>`);
        pills.push(`<span class="spec-pill">Max Mach ${def.parachute.maxDeployMach}</span>`);
      }
      if (def.aeroWing) {
        pills.push(`<span class="spec-pill good">✈ ${def.aeroWing.planformAreaM2} m² Wing</span>`);
        pills.push(`<span class="spec-pill good">☄ ${def.aeroWing.maxTempK} K TPS</span>`);
      }
      if (def.hasSideAttachPorts) {
        pills.push(`<span class="spec-pill good">+4 Side Nodes</span>`);
      }
      if (def.reactionWheelTorqueKNm) {
        pills.push(`<span class="spec-pill good">⚙ ${def.reactionWheelTorqueKNm[0]} kN·m RW</span>`);
      }
      if (def.rcsForceKN) {
        pills.push(`<span class="spec-pill good">✦ ${def.rcsForceKN} kN RCS</span>`);
      }

      card.innerHTML = `
        <div class="part-card-top">
          <span class="part-name">${def.name}</span>
          <span class="part-badge ${badgeClass}">${badgeLabel}</span>
        </div>
        <div class="part-desc">${def.description}</div>
        <div class="part-specs">${pills.join('')}</div>
      `;

      card.addEventListener('click', () => {
        if (this.placingDefId === def.id) {
          this.cancelPlacement();
        } else {
          this.startPlacement(def.id);
        }
      });

      // Double-click quick-stacks inline parts onto the bottom of the craft
      card.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        if (def.attachMode !== 'radial') {
          this.addStackPart(def.id, this.blueprint.stack.length);
        }
      });

      list.appendChild(card);
    }
    this.tutorial?.syncHighlight();
  }

  private renderSelectedPartInspector(): void {
    const section = document.getElementById('selected-part-section')!;
    const titleEl = document.getElementById('sel-part-title')!;
    const bodyEl = document.getElementById('sel-part-body')!;
    const btnUp = document.getElementById('btn-move-up')!;
    const btnDown = document.getElementById('btn-move-down')!;

    const inst = this.findPartByUid(this.selectedUid);
    if (!inst) {
      section.classList.add('hidden');
      return;
    }
    const def = PART_MAP[inst.defId];
    if (!def) {
      section.classList.add('hidden');
      return;
    }

    section.classList.remove('hidden');
    titleEl.textContent =
      inst.placement === 'radial' && inst.symmetryMode === 'mirror'
        ? `2× MIRROR ${def.shortName.toUpperCase()}`
        : inst.placement === 'radial' && inst.symmetry > 1
        ? `${inst.symmetry}× ${def.shortName.toUpperCase()}`
        : def.shortName.toUpperCase();

    const isStack = inst.placement === 'stack';
    btnUp.classList.toggle('hidden', !isStack);
    btnDown.classList.toggle('hidden', !isStack);

    bodyEl.innerHTML = '';

    // 1. CUSTOMIZABLE CYLINDRICAL MULTI-FLOOR HABITAT CONFIGURATOR!
    if (def.customizableHabitat) {
      if (!inst.habConfig) inst.habConfig = { ...DEFAULT_HAB_CONFIG };
      const cfg = inst.habConfig;
      const stats = computeHabitatStats(cfg);

      const box = document.createElement('div');
      box.className = 'hab-config-box';
      box.innerHTML = `
        <div class="hab-config-title">
          <span>CYLINDRICAL HABITAT DESIGNER</span>
          <button id="btn-hab-cutaway-quick" class="btn btn-xs ${
            this.cutaway ? 'btn-primary' : 'btn-ghost'
          }">${this.cutaway ? 'Hide Cutaway' : 'Inspect Interior'}</button>
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Cylinder Height (Floors)</span>
            <strong id="hab-lbl-floors">${stats.floors} floors · ${stats.heightM.toFixed(1)} m</strong>
          </div>
          <input id="hab-inp-floors" type="range" min="1" max="8" step="1" value="${cfg.floors}" />
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Cylinder Diameter</span>
            <strong id="hab-lbl-diam">${stats.diameterM.toFixed(1)} m</strong>
          </div>
          <input id="hab-inp-diam" type="range" min="3.0" max="12.0" step="0.5" value="${cfg.diameter}" />
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Radiation Shielding</span>
            <strong id="hab-lbl-shield">${cfg.shieldingGcm2} g/cm² (${(
        stats.shieldThicknessM * 100
      ).toFixed(1)} cm)</strong>
          </div>
          <input id="hab-inp-shield" type="range" min="0" max="100" step="2" value="${cfg.shieldingGcm2}" />
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Shielding Wall Material</span>
          </div>
          <select id="hab-inp-mat" class="custom-select">
            ${(Object.keys(SHIELD_MATERIALS) as ShieldMaterial[])
              .map(
                (key) =>
                  `<option value="${key}" ${cfg.shieldMaterial === key ? 'selected' : ''}>${
                    SHIELD_MATERIALS[key].name
                  }</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="hab-derived-grid">
          <div class="hab-stat"><span>CREW CAPACITY</span><strong>${stats.crewCapacity} crew</strong></div>
          <div class="hab-stat"><span>PRESSURIZED VOL</span><strong>${Math.round(
            stats.volumeM3
          ).toLocaleString()} m³</strong></div>
          <div class="hab-stat"><span>HULL + SHIELD MASS</span><strong>${(
            stats.structuralMassKg / 1000
          ).toFixed(1)} + ${(stats.shieldingMassKg / 1000).toFixed(1)} t</strong></div>
          <div class="hab-stat"><span>ECLSS POWER / HEAT</span><strong>${stats.powerDrawKW.toFixed(
            1
          )} kW</strong></div>
          <div class="hab-stat"><span>COSMIC RAY REDUCTION</span><strong>-${Math.round(
            (1 - stats.ambientAttenuation) * 100
          )}% GCR</strong></div>
          <div class="hab-stat"><span>NUCLEAR WALL SHIELD</span><strong>${(
            1 / stats.nuclearWallAttenuation
          ).toFixed(1)}×</strong></div>
        </div>
      `;
      bodyEl.appendChild(box);

      box.querySelector('#btn-hab-cutaway-quick')!.addEventListener('click', () => {
        this.cutaway = !this.cutaway;
        document.getElementById('btn-cutaway')!.classList.toggle('active', this.cutaway);
        this.tutorial?.notifyHabCustomized();
        this.refreshVab();
      });

      const onHabChange = () => {
        cfg.floors = Number((box.querySelector('#hab-inp-floors') as HTMLInputElement).value);
        cfg.diameter = Number((box.querySelector('#hab-inp-diam') as HTMLInputElement).value);
        cfg.shieldingGcm2 = Number((box.querySelector('#hab-inp-shield') as HTMLInputElement).value);
        cfg.shieldMaterial = (box.querySelector('#hab-inp-mat') as HTMLSelectElement)
          .value as ShieldMaterial;
        this.tutorial?.notifyHabCustomized();
        this.refreshVab();
      };

      box.querySelector('#hab-inp-floors')!.addEventListener('input', onHabChange);
      box.querySelector('#hab-inp-diam')!.addEventListener('input', onHabChange);
      box.querySelector('#hab-inp-shield')!.addEventListener('input', onHabChange);
      box.querySelector('#hab-inp-mat')!.addEventListener('change', onHabChange);
    }

    // 2. VASIMR Variable Isp Tuning Slider
    if (def.engine?.variableIsp) {
      const mode = inst.vasimrMode ?? 0.5;
      const perf = getEngineCurrentPerformance(def, mode);
      const wrap = document.createElement('div');
      wrap.className = 'hab-config-box';
      wrap.innerHTML = `
        <div class="hab-config-title"><span>VASIMR PLASMA TUNING</span></div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Specific Impulse / Thrust Gear</span>
            <strong>${Math.round(perf.ispSec).toLocaleString()} s · ${fmtThrust(
        perf.thrustKN * inst.symmetry
      )}</strong>
          </div>
          <input id="sel-vasimr-mode" type="range" min="0" max="1" step="0.02" value="${mode}" />
          <div class="range-labels">
            <span>High Thrust (3,000 s)</span>
            <span>High Isp (11,500 s)</span>
          </div>
        </div>
      `;
      bodyEl.appendChild(wrap);
      wrap.querySelector('#sel-vasimr-mode')!.addEventListener('input', (e) => {
        inst.vasimrMode = Number((e.target as HTMLInputElement).value);
        this.refreshVab();
      });
    }

    // 3. Radial Mount Adjustments (Symmetry, Bilateral Mirror, Height along parent, Angle)
    if (inst.placement === 'radial') {
      const wrap = document.createElement('div');
      wrap.className = 'hab-config-box';
      const isMirror = inst.symmetryMode === 'mirror';
      const deg = Math.round((((inst.radialAngle ?? 0) * 180) / Math.PI + 360) % 360);
      wrap.innerHTML = `
        <div class="hab-config-title"><span>RADIAL MOUNT GEOMETRY</span></div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Symmetry Mode</span>
            <strong>${isMirror ? '2× Mirror (Bilateral)' : `${inst.symmetry}× Radial`}</strong>
          </div>
          <div class="symmetry-control">
            ${([1, 2, 3, 4] as const)
              .map(
                (n) =>
                  `<button class="sym-btn ${
                    !isMirror && inst.symmetry === n ? 'active' : ''
                  }" data-sel-sym="${n}" data-sel-sym-mode="radial">${n}×</button>`
              )
              .join('')}
            <button class="sym-btn sym-mirror-btn ${
              isMirror ? 'active' : ''
            }" data-sel-sym="2" data-sel-sym-mode="mirror" title="Bilateral Left/Right Mirror Symmetry (for spaceplane wings)">⇄ Mirror</button>
          </div>
        </div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Vertical Position</span>
            <strong>${Math.round((inst.radialHeightFrac ?? 0.5) * 100)}%</strong>
          </div>
          <input id="sel-rad-h" type="range" min="0.08" max="0.92" step="0.02" value="${
            inst.radialHeightFrac ?? 0.5
          }" />
        </div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Azimuth Angle</span>
            <strong>${deg}°</strong>
          </div>
          <input id="sel-rad-a" type="range" min="0" max="345" step="15" value="${deg}" />
        </div>
      `;
      bodyEl.appendChild(wrap);
      wrap.querySelectorAll('[data-sel-sym]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const el = btn as HTMLElement;
          const mode = (el.dataset.selSymMode as SymmetryMode) || 'radial';
          if (mode === 'mirror') {
            inst.symmetry = 2;
            inst.symmetryMode = 'mirror';
          } else {
            inst.symmetry = Number(el.dataset.selSym) as 1 | 2 | 3 | 4;
            inst.symmetryMode = undefined;
          }
          this.refreshVab();
        });
      });
      wrap.querySelector('#sel-rad-h')!.addEventListener('input', (e) => {
        inst.radialHeightFrac = Number((e.target as HTMLInputElement).value);
        this.refreshVab();
      });
      wrap.querySelector('#sel-rad-a')!.addEventListener('input', (e) => {
        inst.radialAngle = (Number((e.target as HTMLInputElement).value) * Math.PI) / 180;
        this.refreshVab();
      });
    }

    // 4. Active Toggle for Reactors & Engines + Quick Spec Summary
    if (def.engine || def.power?.kind === 'reactor') {
      const lbl = document.createElement('label');
      lbl.className = 'toggle-row';
      lbl.innerHTML = `
        <span>${def.engine ? 'Engine Enabled in Stage' : 'Nuclear Reactor Online'}</span>
        <input id="sel-enabled-chk" type="checkbox" ${inst.enabled ? 'checked' : ''} />
      `;
      bodyEl.appendChild(lbl);
      lbl.querySelector('#sel-enabled-chk')!.addEventListener('change', (e) => {
        inst.enabled = (e.target as HTMLInputElement).checked;
        this.refreshVab();
      });
    }

    // 5. Hull Paint Scheme Selector (apply to selected part or whole spacecraft!)
    {
      const curScheme: PaintSchemeId = inst.paintScheme ?? 'default';
      const pBox = document.createElement('div');
      pBox.className = 'hab-config-box';
      pBox.innerHTML = `
        <div class="hab-config-title">
          <span>HULL PAINT SCHEME</span>
          <button id="btn-paint-all" class="btn btn-xs btn-ghost" title="Apply this paint scheme to every part on the spacecraft">Paint All</button>
        </div>
        <div class="paint-scheme-grid">
          ${(Object.keys(PAINT_SCHEMES) as PaintSchemeId[])
            .map((key) => {
              const s = PAINT_SCHEMES[key];
              return `<button type="button" class="paint-swatch-btn ${
                curScheme === key ? 'active' : ''
              }" data-paint="${key}">
                <span class="paint-swatch-dot" style="background:${s.swatch}"></span>
                <span>${s.name}</span>
              </button>`;
            })
            .join('')}
        </div>
      `;
      bodyEl.appendChild(pBox);

      pBox.querySelectorAll('[data-paint]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const scheme = (btn as HTMLElement).dataset.paint as PaintSchemeId;
          inst.paintScheme = scheme === 'default' ? undefined : scheme;
          this.refreshVab();
        });
      });

      pBox.querySelector('#btn-paint-all')!.addEventListener('click', () => {
        const scheme = inst.paintScheme;
        for (const p of [...this.blueprint.stack, ...this.blueprint.radials]) {
          p.paintScheme = scheme;
        }
        this.refreshVab();
        this.toast(`Painted whole craft: ${PAINT_SCHEMES[scheme ?? 'default'].name}`);
      });
    }

    // 6. Gizmo Offset & Rotation Quick Controls (available for every placed part!)
    {
      const o = inst.offset ?? [0, 0, 0];
      const r = inst.rotation ?? [0, 0, 0];
      const deg = (rad: number) => Math.round((rad * 180) / Math.PI);
      const xBox = document.createElement('div');
      xBox.className = 'xform-readout-box';
      xBox.innerHTML = `
        <div class="hab-config-title">
          <span>3D GIZMO TRANSFORM</span>
          <button id="btn-reset-xform" class="btn btn-xs btn-ghost">Reset</button>
        </div>
        <div class="xform-vals">
          <span id="sel-xform-off">Offset: X ${o[0].toFixed(2)}m · Y ${o[1].toFixed(2)}m · Z ${o[2].toFixed(2)}m</span>
          <span id="sel-xform-rot">Rotate: X ${deg(r[0])}° · Y ${deg(r[1])}° · Z ${deg(r[2])}°</span>
        </div>
        <div class="ctrl-btn-row">
          <button id="btn-sel-gizmo-move" class="btn btn-xs ${
            this.gizmoMode === 'translate' ? 'btn-primary' : 'btn-ghost'
          }">✥ Offset (2)</button>
          <button id="btn-sel-gizmo-rot" class="btn btn-xs ${
            this.gizmoMode === 'rotate' ? 'btn-primary' : 'btn-ghost'
          }">↻ Rotate (3)</button>
        </div>
      `;
      bodyEl.appendChild(xBox);
      xBox.querySelector('#btn-reset-xform')!.addEventListener('click', () => {
        inst.offset = [0, 0, 0];
        inst.rotation = [0, 0, 0];
        this.refreshVab();
      });
      xBox.querySelector('#btn-sel-gizmo-move')!.addEventListener('click', () => {
        this.setGizmoMode('translate');
        this.renderSelectedPartInspector();
      });
      xBox.querySelector('#btn-sel-gizmo-rot')!.addEventListener('click', () => {
        this.setGizmoMode('rotate');
        this.renderSelectedPartInspector();
      });
    }

    if (!def.customizableHabitat) {
      const desc = document.createElement('div');
      desc.className = 'part-desc';
      desc.style.marginBottom = '0';
      desc.textContent = def.description;
      bodyEl.appendChild(desc);
    }
  }

  private renderEngineeringPanel(): void {
    const a = this.analysis;

    const badge = document.getElementById('eng-status-badge')!;
    const hasDanger = a.warnings.some((w) => w.severity === 'danger');
    const hasWarn = a.warnings.some((w) => w.severity === 'warn');
    badge.className =
      'status-badge ' + (hasDanger ? 'badge-danger' : hasWarn ? 'badge-warn' : 'badge-ok');
    badge.textContent = hasDanger ? 'CRITICAL' : hasWarn ? 'CAUTION' : 'FLIGHT READY';

    document.getElementById('stat-dv')!.textContent = `${Math.round(a.totalDeltaV).toLocaleString()} m/s`;
    document.getElementById('stat-dv-sub')!.textContent =
      a.weightedIsp > 0 ? `Eff Isp: ${Math.round(a.weightedIsp).toLocaleString()} s` : 'No active drive';

    document.getElementById('stat-mass')!.textContent = `${(a.wetMassKg / 1000).toFixed(1)} t`;
    document.getElementById('stat-mass-sub')!.textContent = `Dry: ${(a.dryMassKg / 1000).toFixed(
      1
    )} t · Prop: ${(a.totalPropellantKg / 1000).toFixed(1)} t`;

    document.getElementById('stat-thrust')!.textContent = fmtThrust(a.totalThrustKN);
    document.getElementById('stat-accel')!.textContent = `${a.maxAccelG.toFixed(3)} g · ${a.totalHeightM.toFixed(
      1
    )} m tall`;

    document.getElementById('stat-crew')!.textContent = `${a.crewCapacity} Crew`;
    document.getElementById('stat-hab-vol')!.textContent = `${Math.round(
      a.totalHabVolumeM3
    )} m³ · ${a.totalHabFloors} flr`;

    // Power Bar
    const pwrSummary = document.getElementById('stat-power-summary')!;
    const pwrBar = document.getElementById('bar-power')!;
    const pwrDetail = document.getElementById('stat-power-detail')!;
    const pwrPct =
      a.peakPowerDrawKW > 0
        ? Math.min(100, (a.totalPowerGenKW / a.peakPowerDrawKW) * 100)
        : 100;
    pwrSummary.textContent = `${fmtPower(a.totalPowerGenKW)} / ${fmtPower(a.peakPowerDrawKW)}`;
    pwrSummary.className = 'sub-value ' + (a.powerMarginKW < 0 ? 'accent-red' : 'accent-cyan');
    pwrBar.style.width = `${pwrPct}%`;
    pwrBar.className = 'progress-fill ' + (a.powerMarginKW < 0 ? 'fill-red' : 'fill-cyan');
    pwrDetail.textContent = `Sol ${fmtPower(a.solarPowerKW)} · Nuc ${fmtPower(
      a.nuclearPowerKW
    )} · RTG ${fmtPower(a.rtgPowerKW)} · Bat ${a.batteryKWh.toFixed(0)} kWh`;

    // Thermal Bar
    const thSummary = document.getElementById('stat-thermal-summary')!;
    const thBar = document.getElementById('bar-thermal')!;
    const thDetail = document.getElementById('stat-thermal-detail')!;
    const thPct = Math.min(100, a.thermalLoadRatio * 100);
    thSummary.textContent = `${fmtPower(a.peakHeatKW)} / ${fmtPower(a.radiatorCapacityKW)}`;
    thSummary.className =
      'sub-value ' +
      (a.thermalLoadRatio > 1 ? 'accent-red' : a.thermalLoadRatio > 0.8 ? 'accent-amber' : 'accent-green');
    thBar.style.width = `${thPct}%`;
    thBar.className =
      'progress-fill ' +
      (a.thermalLoadRatio > 1 ? 'fill-red' : a.thermalLoadRatio > 0.75 ? 'fill-amber' : 'fill-green');
    thDetail.textContent = `Eq Temp: ${Math.round(a.equilibriumTempK)} K · Area: ${Math.round(
      a.totalRadiatorAreaM2
    )} m²`;

    // Radiation Bar
    const radSummary = document.getElementById('stat-rad-summary')!;
    const radBar = document.getElementById('bar-rad')!;
    const radDetail = document.getElementById('stat-rad-detail')!;
    radSummary.textContent =
      a.totalDoseMSvDay >= 100
        ? `${Math.round(a.totalDoseMSvDay).toLocaleString()} mSv/day`
        : `${a.totalDoseMSvDay.toFixed(2)} mSv/day`;
    const radDanger = a.totalDoseMSvDay > 8;
    const radWarn = a.totalDoseMSvDay > 2.5;
    radSummary.className =
      'sub-value ' + (radDanger ? 'accent-red' : radWarn ? 'accent-amber' : 'accent-green');
    radBar.style.width = `${Math.min(100, (Math.log10(a.totalDoseMSvDay + 1) / 2.2) * 100)}%`;
    radBar.className =
      'progress-fill ' + (radDanger ? 'fill-red' : radWarn ? 'fill-amber' : 'fill-green');
    radDetail.textContent = `Ambient: ${a.ambientDoseMSvDay.toFixed(
      2
    )} · Nuclear: ${a.nuclearDoseMSvDay.toFixed(2)} mSv/d (Shield ${a.bestShieldAttenuation.toFixed(0)}×)`;

    // Attitude Control Authority Bar (Aegis Bridge Reaction Wheels + Placement-Dependent RCS Thrusters)
    const ctrlSummary = document.getElementById('stat-ctrl-summary')!;
    const ctrlBar = document.getElementById('bar-ctrl')!;
    const ctrlDetail = document.getElementById('stat-ctrl-detail')!;
    const [pDeg, rDeg, yDeg] = a.maxAngAccelDegS2;
    const minPY = Math.min(pDeg, yDeg);
    const ctrlNone = a.controlTorqueKNm[0] <= 0.1 && a.controlTorqueKNm[1] <= 0.1 && a.controlTorqueKNm[2] <= 0.1;
    const ctrlSluggish = !ctrlNone && minPY < 2.5;
    ctrlSummary.textContent = ctrlNone
      ? 'NONE (0°/s²)'
      : `P ${pDeg.toFixed(1)} · Y ${yDeg.toFixed(1)} · R ${rDeg.toFixed(0)}°/s²`;
    ctrlSummary.className =
      'sub-value ' + (ctrlNone ? 'accent-red' : ctrlSluggish ? 'accent-amber' : 'accent-cyan');
    ctrlBar.style.width = `${ctrlNone ? 0 : Math.min(100, (Math.log10(minPY + 1) / 1.55) * 100)}%`;
    ctrlBar.className =
      'progress-fill ' + (ctrlNone ? 'fill-red' : ctrlSluggish ? 'fill-amber' : 'fill-cyan');
    const rwPY = Math.round(0.5 * (a.reactionWheelTorqueKNm[0] + a.reactionWheelTorqueKNm[2]));
    const rcsPY = Math.round(0.5 * (a.rcsAxisTorqueKNm[0] + a.rcsAxisTorqueKNm[2]));
    ctrlDetail.textContent = `RW: ${rwPY.toLocaleString()} kN·m · RCS: ${rcsPY.toLocaleString()} kN·m`;

    // CoM / CoP Stability Legend Pill
    const legendEl = document.getElementById('vab-com-cop-legend');
    if (legendEl) {
      legendEl.classList.toggle('hidden', !this.showComOverlay);
      if (this.showComOverlay) {
        document.getElementById('vab-com-y')!.textContent = `${a.centerOfMassY >= 0 ? '+' : ''}${a.centerOfMassY.toFixed(1)}m`;
        document.getElementById('vab-cop-y')!.textContent = `${a.centerOfPressureY >= 0 ? '+' : ''}${a.centerOfPressureY.toFixed(1)}m`;
        const marginEl = document.getElementById('vab-aero-margin')!;
        const m = a.aeroStaticMarginM;
        const sign = m >= 0 ? '+' : '';
        if (m > 0.4) {
          marginEl.textContent = `AERO STABLE (${sign}${m.toFixed(1)}m CoP aft)`;
          marginEl.className = 'legend-margin accent-green';
        } else if (m >= -0.4) {
          marginEl.textContent = `NEUTRAL (${sign}${m.toFixed(1)}m)`;
          marginEl.className = 'legend-margin accent-amber';
        } else {
          marginEl.textContent = `UNSTABLE (${sign}${m.toFixed(1)}m CoP ahead)`;
          marginEl.className = 'legend-margin accent-red';
        }
      }
    }

    // Warnings List
    const warnList = document.getElementById('engineering-warnings')!;
    warnList.innerHTML = a.warnings
      .map(
        (w) =>
          `<div class="warning-item ${w.severity}"><span>${
            w.severity === 'danger' ? '⛔' : '⚠'
          }</span><span>${w.message}</span></div>`
      )
      .join('');
  }

  private renderManifest(): void {
    const manifestEl = document.getElementById('parts-manifest')!;
    const countEl = document.getElementById('manifest-count')!;
    countEl.textContent = `${this.analysis.partCount} parts`;
    manifestEl.innerHTML = '';

    const visited = new Set<string>();
    const addTree = (inst: PartInstance, depth: number) => {
      if (visited.has(inst.uid)) return;
      visited.add(inst.uid);
      const def = PART_MAP[inst.defId];
      if (!def) return;
      const row = document.createElement('div');
      row.className = 'manifest-row' + (this.selectedUid === inst.uid ? ' selected' : '');

      let extra = '';
      if (def.customizableHabitat && inst.habConfig) {
        extra = `${inst.habConfig.floors}F · ${inst.habConfig.diameter}m · ${inst.habConfig.shieldingGcm2} g/cm²`;
      } else if (inst.placement === 'radial') {
        extra = inst.symmetryMode === 'mirror' ? '2× Mirror' : `${inst.symmetry}× Radial`;
      } else if (inst.placement === 'node') {
        extra = 'Side Node';
      } else {
        extra = 'Stack';
      }

      const indent = depth > 0 ? `${'  '.repeat(depth - 1)}↳ ` : '';
      row.innerHTML = `
        <span>${indent}${def.shortName}</span>
        <span class="manifest-meta">${extra}</span>
      `;
      row.addEventListener('click', () => {
        this.selectedUid = inst.uid;
        this.refreshVab();
      });
      manifestEl.appendChild(row);

      for (const child of this.blueprint.radials) {
        if (child.parentUid === inst.uid) {
          addTree(child, depth + 1);
        }
      }
    };

    for (const s of this.blueprint.stack) {
      addTree(s, 0);
    }
  }

  // ================= MODE SWITCHING =================
  private toggleMode(): void {
    if (this.mode === 'vab') {
      if (this.blueprint.stack.length === 0) {
        this.toast('Add at least one spacecraft module before launching!');
        return;
      }
      this.cancelPlacement();
      this.mode = 'flight';
      this.vabScene.setActive(false);
      this.flightScene.launchBlueprint(cloneBlueprint(this.blueprint), this.cutaway);
      this.flightScene.setActive(true);

      document.getElementById('vab-ui')!.classList.add('hidden');
      document.getElementById('flight-ui')!.classList.remove('hidden');
      const btn = document.getElementById('btn-toggle-mode')!;
      btn.classList.add('in-flight');
      document.getElementById('btn-toggle-mode-label')!.textContent = 'RETURN TO VAB';

      this.initFlightControlsUI();
      this.toast(`Launched ${this.blueprint.name} into 450 km Low Earth Orbit!`);
      this.tutorial?.onModeChanged('flight');
    } else {
      this.mode = 'vab';
      this.flightScene.setActive(false);
      this.vabScene.setActive(true);

      document.getElementById('flight-ui')!.classList.add('hidden');
      document.getElementById('vab-ui')!.classList.remove('hidden');
      const btn = document.getElementById('btn-toggle-mode')!;
      btn.classList.remove('in-flight');
      document.getElementById('btn-toggle-mode-label')!.textContent = 'LAUNCH TO ORBIT';

      this.refreshVab();
      this.tutorial?.onModeChanged('vab');
    }
  }

  private initFlightControlsUI(): void {
    // Show/hide nuclear reactor & VASIMR live panels
    document
      .getElementById('flt-reactor-controls')!
      .classList.toggle('hidden', !this.analysis.hasReactor);
    (document.getElementById('chk-reactor-active') as HTMLInputElement).checked =
      this.analysis.hasReactor;

    document
      .getElementById('flt-vasimr-controls')!
      .classList.toggle('hidden', !this.analysis.hasVasimr);

    // Populate engine group toggles
    const engWrap = document.getElementById('flt-engine-toggles')!;
    engWrap.innerHTML = '';
    const enabledSet = this.flightScene.getEnabledEngineDefs();

    if (this.analysis.engineGroups.length === 0) {
      engWrap.innerHTML = `<span class="sub-detail">No engines installed</span>`;
    } else {
      for (const g of this.analysis.engineGroups) {
        const btn = document.createElement('button');
        btn.className = 'eng-toggle-btn' + (enabledSet.has(g.defId) ? ' active' : '');
        btn.innerHTML = `<span>${g.count}× ${g.name}</span><span>${
          PROPELLANT_INFO[g.propellant].formula
        }</span>`;
        btn.addEventListener('click', () => {
          const on = this.flightScene.toggleEngineDef(g.defId);
          btn.classList.toggle('active', on);
        });
        engWrap.appendChild(btn);
      }
    }

    // Reset slider UI
    (document.getElementById('flt-throttle-slider') as HTMLInputElement).value = '0';
    document.getElementById('flt-throttle-val')!.textContent = '0%';
    document.getElementById('btn-flt-cutaway')!.classList.toggle('active', this.cutaway);
  }

  private renderFlightHUD(t: FlightTelemetry): void {
    document.getElementById('flt-soi-badge')!.textContent = `${t.bodyName.toUpperCase()}`;
    document.getElementById('flt-alt')!.textContent = fmtDistM(t.elements.altitudeM);
    const radarEl = document.getElementById('flt-radar-alt')!;
    radarEl.textContent = fmtDistM(t.radarAltM);
    radarEl.className =
      t.radarAltM < 300 ? 'accent-amber' : t.radarAltM < 5000 ? 'accent-green' : '';
    document.getElementById('flt-terrain-lod')!.textContent = t.terrainLodLabel;
    document.getElementById('flt-vel-label')!.textContent =
      t.velocityMode === 'surface' ? 'SURFACE VEL' : 'ORBITAL VEL';
    document.getElementById('flt-vel')!.textContent = fmtSpeed(t.displaySpeedMS);
    document.getElementById('flt-ap')!.textContent = fmtDistM(t.elements.apoapsisAltM);
    document.getElementById('flt-pe')!.textContent = fmtDistM(t.elements.periapsisAltM);
    document.getElementById('flt-ecc')!.textContent = t.elements.eccentricity.toFixed(3);
    document.getElementById('flt-period')!.textContent = fmtPeriod(t.elements.periodSec);
    document.getElementById('flt-au')!.textContent = `${t.helioAU.toFixed(3)} AU`;
    document.getElementById('flt-dv')!.textContent = `${Math.round(
      t.remainingDeltaV
    ).toLocaleString()} m/s`;
    const ispEl = document.getElementById('flt-isp')!;
    if (t.liveEffectiveIspSec > 0) {
      if (t.atmoPressureAtm > 0.005) {
        ispEl.textContent = `${Math.round(t.liveEffectiveIspSec).toLocaleString()} s (${t.liveAtmoEffPct}% @ ${t.atmoPressureAtm.toFixed(2)} atm)`;
        ispEl.className = t.liveAtmoEffPct < 50 ? 'accent-red' : t.liveAtmoEffPct < 88 ? 'accent-amber' : 'accent-green';
      } else {
        ispEl.textContent = `${Math.round(t.liveEffectiveIspSec).toLocaleString()} s (VAC 100%)`;
        ispEl.className = 'accent-green';
      }
    } else {
      ispEl.textContent = 'No Engine';
      ispEl.className = '';
    }

    // Propellant bars
    const propWrap = document.getElementById('flt-propellants')!;
    const activeProps = (['lh2', 'methalox', 'argon', 'xenon'] as PropellantType[]).filter(
      (p) => t.propellants[p].maxKg > 0
    );
    if (activeProps.length === 0) {
      propWrap.innerHTML = `<div class="sub-detail">No propellant tanks onboard</div>`;
    } else {
      propWrap.innerHTML = activeProps
        .map((p) => {
          const cur = t.propellants[p].currentKg;
          const max = t.propellants[p].maxKg;
          const pct = (cur / max) * 100;
          const info = PROPELLANT_INFO[p];
          return `
            <div class="prop-item">
              <div class="prop-head">
                <span style="color:${info.color}">${info.formula}</span>
                <span>${(cur / 1000).toFixed(1)} / ${(max / 1000).toFixed(1)} t (${pct.toFixed(0)}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%; background:${info.color}"></div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Power & Battery
    const pText = document.getElementById('flt-power-text')!;
    pText.textContent = `${fmtPower(t.powerGenKW)} / ${fmtPower(t.powerDrawKW)}`;
    pText.className = 'sub-value ' + (t.powerGenKW < t.powerDrawKW ? 'accent-amber' : 'accent-cyan');
    const batBar = document.getElementById('flt-bar-battery')!;
    batBar.style.width = `${t.batteryPct}%`;
    batBar.className = 'progress-fill ' + (t.batteryPct < 20 ? 'fill-red' : 'fill-cyan');
    const solarLabel =
      t.sunlightFactor <= 0.02
        ? `SHADOW (${t.shadowOccluderName ?? 'Eclipse'} · 0%)`
        : t.sunlightFactor < 0.98
        ? `PENUMBRA (${Math.round(t.sunlightFactor * 100)}%)`
        : `${t.solarFluxPct.toFixed(0)}%`;
    document.getElementById('flt-power-detail')!.textContent = `Battery: ${t.batteryPct.toFixed(
      0
    )}% · Solar: ${solarLabel}`;

    // Thermal
    const tText = document.getElementById('flt-temp-text')!;
    tText.textContent = `${Math.round(t.coreTempK)} K`;
    tText.className =
      'sub-value ' +
      (t.coreTempK > 1300 ? 'accent-red' : t.coreTempK > 850 ? 'accent-amber' : 'accent-green');
    const tBar = document.getElementById('flt-bar-temp')!;
    tBar.style.width = `${Math.min(100, ((t.coreTempK - 240) / 1300) * 100)}%`;
    tBar.className =
      'progress-fill ' +
      (t.coreTempK > 1300 ? 'fill-red' : t.coreTempK > 850 ? 'fill-amber' : 'fill-green');
    document.getElementById('flt-temp-detail')!.textContent = `Heat In: ${fmtPower(
      t.heatInKW
    )} · Rad Out: ${fmtPower(t.heatOutKW)}`;

    // Aerobraking & Entry TPS Telemetry
    const aeroCard = document.getElementById('flt-aero-card')!;
    const skinEl = document.getElementById('flt-skin-temp')!;
    const skinBar = document.getElementById('flt-bar-skin')!;
    const aeroDetail = document.getElementById('flt-aero-detail')!;
    const aeroStats = document.getElementById('flt-aero-stats')!;

    const skinRatio = Math.max(0, Math.min(1, (t.skinTempK - 260) / (t.maxSkinTempK - 260)));
    skinEl.textContent = `${Math.round(t.skinTempK)} / ${Math.round(t.maxSkinTempK)} K`;
    skinEl.className =
      'sub-value ' +
      (skinRatio > 0.78 ? 'accent-red' : skinRatio > 0.42 ? 'accent-amber' : 'accent-green');
    skinBar.style.width = `${Math.max(4, skinRatio * 100)}%`;
    skinBar.className =
      'progress-fill ' +
      (skinRatio > 0.78 ? 'fill-red' : skinRatio > 0.42 ? 'fill-amber' : 'fill-green');

    const aeroHot = t.inAtmosphere && (t.heatFluxKWm2 > 1.5 || t.dynamicPressureKPa > 0.02);
    aeroCard.classList.toggle('aero-active', aeroHot);
    aeroStats.classList.toggle('hidden', !t.inAtmosphere);

    if (t.inAtmosphere) {
      const tpsStatus = t.hasAerobrakeShield
        ? t.shieldProtected
          ? 'TPS SHIELDED'
          : 'SHIELD MISALIGNED!'
        : 'BARE HULL';
      aeroDetail.textContent = `${tpsStatus} · ρ ${t.atmoDensityKgM3.toExponential(1)} kg/m³`;
      document.getElementById('flt-mach')!.textContent = t.mach.toFixed(1);
      document.getElementById('flt-dynq')!.textContent =
        t.dynamicPressureKPa >= 1
          ? `${t.dynamicPressureKPa.toFixed(2)} kPa`
          : `${(t.dynamicPressureKPa * 1000).toFixed(0)} Pa`;
      document.getElementById('flt-dragg')!.textContent = `${t.dragG.toFixed(2)} g`;
      document.getElementById('flt-qflux')!.textContent = `${t.heatFluxKWm2.toFixed(0)} kW/m²`;
      document.getElementById('flt-torque')!.textContent =
        t.aeroTorqueKNm >= 10
          ? `${t.aeroTorqueKNm.toFixed(0)} kN·m`
          : `${t.aeroTorqueKNm.toFixed(1)} kN·m`;
      document.getElementById('flt-hotpart')!.textContent = t.hottestPartName;
    } else {
      const atmoHint =
        t.atmoTopAltM > 0 ? `Atmo < ${Math.round(t.atmoTopAltM / 1000)} km` : 'Airless Vacuum';
      aeroDetail.textContent = `${atmoHint} · ${
        t.hasAerobrakeShield ? 'HIAD Shield Ready' : 'No Aerobrake Shield'
      }`;
    }

    // Impact / Mission Failure Overlay
    const impOverlay = document.getElementById('impact-overlay')!;
    if (t.destroyed && t.destructionReport) {
      const rep = t.destructionReport;
      impOverlay.classList.remove('hidden');
      document.getElementById('imp-title')!.textContent = rep.title;
      document.getElementById('imp-summary')!.textContent = rep.summary;
      document.getElementById('imp-speed')!.textContent = fmtSpeed(rep.speedMS);
      document.getElementById('imp-alt')!.textContent = fmtDistM(rep.altitudeM);
      document.getElementById('imp-temp')!.textContent = `${Math.round(rep.peakSkinTempK)} K`;
      document.getElementById('imp-flux')!.textContent = `${rep.peakHeatFluxKWm2.toFixed(0)} kW/m²`;
      document.getElementById('imp-g')!.textContent = `${rep.peakDragG.toFixed(2)} g`;
      const kt = rep.kineticEnergyGJ / 4184;
      document.getElementById('imp-ke')!.textContent =
        kt >= 0.05 ? `${kt.toFixed(2)} kt TNT` : `${rep.kineticEnergyGJ.toFixed(1)} GJ`;
    } else {
      impOverlay.classList.add('hidden');
    }

    // Radiation
    const rRate = document.getElementById('flt-rad-rate')!;
    rRate.textContent = `${t.radRateMSvDay.toFixed(2)} mSv/d`;
    rRate.className =
      'sub-value ' +
      (t.radRateMSvDay > 10 ? 'accent-red' : t.radRateMSvDay > 3 ? 'accent-amber' : 'accent-green');
    const dBar = document.getElementById('flt-bar-dose')!;
    dBar.style.width = `${Math.min(100, (t.cumulativeDoseMSv / 500) * 100)}%`;
    dBar.className =
      'progress-fill ' +
      (t.cumulativeDoseMSv > 350 ? 'fill-red' : t.cumulativeDoseMSv > 150 ? 'fill-amber' : 'fill-green');
    document.getElementById('flt-rad-detail')!.textContent = `Dose: ${t.cumulativeDoseMSv.toFixed(
      2
    )} / 500 mSv · Amb ${t.ambientRadMSvDay.toFixed(2)} + Nuc ${t.nuclearRadMSvDay.toFixed(2)}`;

    // VASIMR readout
    document.getElementById('flt-vasimr-readout')!.textContent = `${Math.round(
      t.vasimrIspSec
    ).toLocaleString()} s`;

    // System badge
    const sysBadge = document.getElementById('flt-sys-status')!;
    const hasDanger = t.alerts.some((a) => a.severity === 'danger');
    const hasWarn = t.alerts.some((a) => a.severity === 'warn');
    sysBadge.className =
      'status-badge ' + (hasDanger ? 'badge-danger' : hasWarn ? 'badge-warn' : 'badge-ok');
    sysBadge.textContent = hasDanger ? 'ALERT' : hasWarn ? 'CAUTION' : 'NOMINAL';

    document.getElementById('flt-alerts')!.innerHTML = t.alerts
      .map(
        (al) =>
          `<div class="warning-item ${al.severity}"><span>${
            al.severity === 'danger' ? '⛔' : '⚠'
          }</span><span>${al.message}</span></div>`
      )
      .join('');

    // Bottom deck sync (e.g. if keyboard changed throttle/warp/SAS!)
    const inputsLocked = t.destroyed || !t.hasCrewControl || t.controlsLockedByWarp;
    const thrSlider = document.getElementById('flt-throttle-slider') as HTMLInputElement;
    thrSlider.disabled = inputsLocked;
    if (document.activeElement !== thrSlider || inputsLocked) {
      thrSlider.value = String(Math.round(t.throttle * 100));
    }
    (document.getElementById('btn-thr-zero') as HTMLButtonElement).disabled = inputsLocked;
    (document.getElementById('btn-thr-full') as HTMLButtonElement).disabled = inputsLocked;
    document.querySelector('.throttle-block')?.classList.toggle('controls-locked', inputsLocked);
    document.getElementById('flt-throttle-val')!.textContent = `${Math.round(t.throttle * 100)}%`;
    document.getElementById('flt-thrust-now')!.textContent = fmtThrust(t.actualThrustKN);
    document.getElementById('flt-warp-val')!.textContent =
      t.timeWarp >= 1000 ? `${t.timeWarp / 1000}k×` : `${t.timeWarp}×`;
    document.getElementById('flt-met')!.textContent = fmtMet(t.metSec);

    const sasPanel = document.getElementById('sas-nav-panel')!;
    sasPanel.classList.toggle('sas-on', t.sasEnabled);
    sasPanel.classList.toggle('sas-off', !t.sasEnabled);
    sasPanel.classList.toggle('controls-locked', inputsLocked);
    const sasToggleBtn = document.getElementById('btn-sas-toggle') as HTMLButtonElement;
    sasToggleBtn.classList.toggle('active', t.sasEnabled);
    sasToggleBtn.disabled = inputsLocked;

    document.querySelectorAll('.sas-icon-btn').forEach((b) => {
      const btn = b as HTMLButtonElement;
      btn.disabled = inputsLocked;
      btn.classList.toggle('active', t.sasEnabled && btn.dataset.sas === t.sasMode);
    });
    document.querySelectorAll('.eng-toggle-btn').forEach((b) => {
      (b as HTMLButtonElement).disabled = inputsLocked;
    });
    const reactorChk = document.getElementById('chk-reactor-active') as HTMLInputElement;
    reactorChk.checked = t.reactorOnline;
    reactorChk.disabled = inputsLocked;
    const vasimrSlider = document.getElementById('flt-vasimr-slider') as HTMLInputElement;
    vasimrSlider.disabled = inputsLocked;
    if (document.activeElement !== vasimrSlider || inputsLocked) {
      vasimrSlider.value = String(t.vasimrMode);
    }
    document.querySelectorAll('.warp-btn').forEach((b) => {
      b.classList.toggle('active', Number((b as HTMLElement).dataset.warp) === t.timeWarp);
    });
    document.getElementById('btn-flt-map')!.classList.toggle('active', t.mapView);
    document.getElementById('btn-flt-spe')!.classList.toggle('active', t.speActive);

    const camLabelEl = document.getElementById('flt-cam-effective')!;
    if (t.mapView) {
      camLabelEl.textContent = 'MAP · ORBITAL';
    } else if (t.cameraMode === 'auto') {
      camLabelEl.textContent = `AUTO · ${t.effectiveCameraMode.toUpperCase()}`;
    } else {
      camLabelEl.textContent = t.cameraMode.toUpperCase();
    }
    document.querySelectorAll('.cam-mode-btn').forEach((b) => {
      b.classList.toggle('active', (b as HTMLElement).dataset.cam === t.cameraMode);
    });

    const gearBtn = document.getElementById('btn-flt-gear') as HTMLButtonElement;
    gearBtn.classList.toggle('hidden', !t.hasLandingLegs);
    gearBtn.disabled = inputsLocked;
    if (t.hasLandingLegs) {
      gearBtn.classList.toggle('active', t.gearDeployed);
      gearBtn.textContent = t.gearDeployed ? 'Gear: Deployed (G)' : 'Gear: Stowed (G)';
    }

    const chutesBtn = document.getElementById('btn-flt-chutes') as HTMLButtonElement;
    chutesBtn.classList.toggle('hidden', !t.hasParachutes);
    chutesBtn.disabled = inputsLocked;
    if (t.hasParachutes) {
      const activeChute =
        t.chutesArmed ||
        t.chutesStateLabel === 'Drogue Reefed' ||
        t.chutesStateLabel === 'Full Deployed';
      chutesBtn.classList.toggle('active', activeChute);
      chutesBtn.textContent = `Chutes: ${t.chutesStateLabel} (P)`;
    }

    const aeroBtn = document.getElementById('btn-flt-aero-overlay')!;
    aeroBtn.classList.toggle('active', t.aeroOverlayEnabled);
    aeroBtn.textContent = t.aeroOverlayEnabled ? 'Aero Forces: ON (/)' : 'Aero Forces (/)';

    const solarDeployBtn = document.getElementById('btn-flt-solar-deploy') as HTMLButtonElement;
    solarDeployBtn.classList.toggle('hidden', !t.hasSolarPanels);
    solarDeployBtn.disabled = inputsLocked;
    if (t.hasSolarPanels) {
      solarDeployBtn.classList.toggle('active', t.solarPanelsDeployed);
      const pct = Math.round(t.solarDeployFrac * 100);
      solarDeployBtn.textContent = t.solarPanelsDeployed
        ? pct < 98
          ? `Solar: Deploying (${pct}%)`
          : 'Solar: Deployed'
        : pct > 2
        ? `Solar: Retracting (${pct}%)`
        : 'Solar: Retracted';
    }

    const featherBtn = document.getElementById('btn-flt-solar-feather') as HTMLButtonElement;
    featherBtn.classList.toggle('hidden', !t.hasSolarPanels);
    featherBtn.disabled = inputsLocked || !t.solarPanelsDeployed;
    if (t.hasSolarPanels) {
      featherBtn.classList.toggle('active', t.solarPanelsDeployed && t.solarFeatherMode);
      featherBtn.textContent = !t.solarPanelsDeployed
        ? 'Solar: Stowed in Pod'
        : t.solarFeatherMode
        ? `Solar: Feathered (${Math.round(t.solarWindAngleDeg)}°)`
        : `Solar: Sun-Track (${Math.round(t.solarWindAngleDeg)}°)`;
    }

    const radDeployBtn = document.getElementById('btn-flt-rad-deploy') as HTMLButtonElement;
    radDeployBtn.classList.toggle('hidden', !t.hasRadiators);
    radDeployBtn.disabled = inputsLocked;
    if (t.hasRadiators) {
      radDeployBtn.classList.toggle('active', t.radiatorsDeployed);
      const rPct = Math.round(t.radiatorDeployFrac * 100);
      radDeployBtn.textContent = t.radiatorsDeployed
        ? rPct < 98
          ? `Radiators: Deploying (${rPct}%)`
          : 'Radiators: Deployed'
        : rPct > 2
        ? `Radiators: Retracting (${rPct}%)`
        : 'Radiators: Retracted';
    }
  }

  // ================= EVENT BINDING =================
  private bindUI(): void {
    // Top bar
    const craftNameInput = document.getElementById('craft-name-input') as HTMLInputElement;
    craftNameInput.addEventListener('input', () => {
      this.blueprint.name = craftNameInput.value || 'Untitled Spacecraft';
    });

    const presetSelect = document.getElementById('preset-select') as HTMLSelectElement;
    presetSelect.addEventListener('change', () => {
      const val = presetSelect.value;
      if (!val) return;
      let loaded: SpacecraftBlueprint | null = null;
      if (val.startsWith('user:')) {
        const id = val.slice(5);
        const found = this.userBlueprints.find((b) => b.id === id);
        if (found) loaded = cloneBlueprint(found.blueprint);
      } else {
        const key = val.startsWith('preset:') ? val.slice(7) : val;
        if (PRESET_BLUEPRINTS[key]) loaded = cloneBlueprint(PRESET_BLUEPRINTS[key]);
      }
      presetSelect.value = '';
      if (!loaded) return;

      this.blueprint = loaded;
      const hab = this.blueprint.stack.find((p) => p.defId === 'hab-custom');
      this.selectedUid = hab ? hab.uid : this.blueprint.stack[0]?.uid ?? null;
      this.syncCraftNameInput();
      if (this.mode === 'flight') {
        this.toggleMode(); // return to VAB cleanly so user sees the newly loaded blueprint
      }
      this.cancelPlacement();
      this.refreshVab();
      this.vabScene.frameVessel();
      this.toast(`Loaded blueprint: ${this.blueprint.name}`);
    });

    document.getElementById('btn-save-craft')!.addEventListener('click', () => {
      this.saveCurrentCraftToLibrary();
    });

    // Craft Save Code Export & Import Modal
    const saveCodeOverlay = document.getElementById('save-code-overlay')!;
    const exportArea = document.getElementById('save-code-export-text') as HTMLTextAreaElement;
    const exportMeta = document.getElementById('save-code-export-meta')!;
    const importArea = document.getElementById('save-code-import-text') as HTMLTextAreaElement;
    const importStatus = document.getElementById('save-code-import-status')!;
    const importBtn = document.getElementById('btn-import-save-code') as HTMLButtonElement;

    const validateImportCode = () => {
      const raw = importArea.value;
      if (!raw.trim()) {
        importStatus.className = 'save-code-status';
        importStatus.textContent = 'Paste a save code above to validate and import.';
        importBtn.disabled = true;
        return null;
      }
      const res = decodeCraftSaveCode(raw);
      if (res.ok) {
        importStatus.className = 'save-code-status valid';
        importStatus.textContent = `✓ Ready to import: "${res.blueprint.name}" (${res.partCount} parts)`;
        importBtn.disabled = false;
        return res;
      } else {
        importStatus.className = 'save-code-status invalid';
        importStatus.textContent = `✗ ${res.error}`;
        importBtn.disabled = true;
        return null;
      }
    };

    const openSaveCodeModal = () => {
      const code = encodeCraftSaveCode(this.blueprint);
      exportArea.value = code;
      exportMeta.textContent = `${this.blueprint.name} · ${this.analysis.partCount} parts · ${code.length} chars`;
      importArea.value = '';
      validateImportCode();
      saveCodeOverlay.classList.remove('hidden');
    };

    const closeSaveCodeModal = () => {
      saveCodeOverlay.classList.add('hidden');
    };

    document.getElementById('btn-save-code')!.addEventListener('click', openSaveCodeModal);
    document.getElementById('btn-close-save-code')!.addEventListener('click', closeSaveCodeModal);
    saveCodeOverlay.addEventListener('click', (e) => {
      if (e.target === saveCodeOverlay) closeSaveCodeModal();
    });

    exportArea.addEventListener('click', () => {
      exportArea.select();
    });

    document.getElementById('btn-copy-save-code')!.addEventListener('click', async () => {
      const code = exportArea.value;
      try {
        await navigator.clipboard.writeText(code);
        this.toast(`Copied save code for "${this.blueprint.name}" (${code.length} chars)`);
      } catch {
        exportArea.focus();
        exportArea.select();
        document.execCommand('copy');
        this.toast(`Copied save code for "${this.blueprint.name}"`);
      }
    });

    document.getElementById('btn-download-json')!.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(this.blueprint, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.blueprint.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.toast('Downloaded spacecraft JSON blueprint');
    });

    importArea.addEventListener('input', () => {
      validateImportCode();
    });

    document.getElementById('btn-clear-import-code')!.addEventListener('click', () => {
      importArea.value = '';
      validateImportCode();
      importArea.focus();
    });

    document.getElementById('btn-paste-save-code')!.addEventListener('click', async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          importArea.value = text;
          validateImportCode();
        } else {
          this.toast('Clipboard is empty');
        }
      } catch {
        importArea.focus();
        this.toast('Press Ctrl+V inside the text box to paste your save code');
      }
    });

    importBtn.addEventListener('click', () => {
      const res = validateImportCode();
      if (!res || !res.ok) return;
      this.blueprint = cloneBlueprint(res.blueprint);
      const hab = this.blueprint.stack.find((p) => p.defId === 'hab-custom');
      this.selectedUid = hab ? hab.uid : this.blueprint.stack[0]?.uid ?? null;
      this.syncCraftNameInput();
      if (this.mode === 'flight') {
        this.toggleMode();
      }
      this.cancelPlacement();
      this.refreshVab();
      this.vabScene.frameVessel();
      closeSaveCodeModal();
      this.toast(`Imported "${this.blueprint.name}" (${res.partCount} parts)!`);
    });

    document.getElementById('btn-clear-craft')!.addEventListener('click', () => {
      if (this.mode === 'flight') this.toggleMode();
      const habUid = nextUid('hab');
      this.blueprint = {
        name: 'New Deep-Space Vessel',
        stack: [
          { uid: nextUid('cmd'), defId: 'cmd-bridge', placement: 'stack', symmetry: 1, enabled: true },
          {
            uid: habUid,
            defId: 'hab-custom',
            placement: 'stack',
            symmetry: 1,
            enabled: true,
            habConfig: { ...DEFAULT_HAB_CONFIG },
          },
        ],
        radials: [],
      };
      this.selectedUid = habUid;
      this.syncCraftNameInput();
      this.cancelPlacement();
      this.refreshVab();
      this.vabScene.frameVessel();
      this.toast('Started new spacecraft with Command Deck + Custom Habitat');
    });

    document.getElementById('btn-toggle-mode')!.addEventListener('click', () => this.toggleMode());

    // VAB Categories & Symmetry
    document.querySelectorAll('.cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = ((tab as HTMLElement).dataset.cat as PartCategory | 'all') || 'all';
        this.setActiveCategory(cat);
      });
    });

    document.querySelectorAll('#parts-panel .sym-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = btn as HTMLElement;
        const sym = Number(el.dataset.sym) as 1 | 2 | 3 | 4;
        const mode = (el.dataset.symMode as SymmetryMode) || 'radial';
        this.setSymmetryLevel(sym, mode);
      });
    });

    document.getElementById('btn-start-tutorial')!.addEventListener('click', () => {
      this.tutorial.start();
    });

    // VAB Gizmo Mode Toolbar Buttons (Select / Offset / Rotate)
    document.querySelectorAll('.gizmo-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = (btn as HTMLElement).dataset.gizmo as VabGizmoMode;
        this.setGizmoMode(mode);
        this.renderSelectedPartInspector();
      });
    });

    // VAB Toolbar
    document.getElementById('btn-cutaway')!.addEventListener('click', (e) => {
      this.cutaway = !this.cutaway;
      (e.currentTarget as HTMLElement).classList.toggle('active', this.cutaway);
      this.tutorial?.notifyHabCustomized();
      this.refreshVab();
    });

    document.getElementById('btn-rad-overlay')!.addEventListener('click', (e) => {
      this.showRadOverlay = !this.showRadOverlay;
      (e.currentTarget as HTMLElement).classList.toggle('active', this.showRadOverlay);
      this.refreshVab();
    });

    document.getElementById('btn-com-overlay')!.addEventListener('click', (e) => {
      this.showComOverlay = !this.showComOverlay;
      (e.currentTarget as HTMLElement).classList.toggle('active', this.showComOverlay);
      this.refreshVab();
    });

    document.getElementById('btn-recenter')!.addEventListener('click', () => {
      this.vabScene.frameVessel();
    });

    document.getElementById('vab-dest-select')!.addEventListener('change', (e) => {
      this.testEnvId = (e.target as HTMLSelectElement).value as TestEnvironmentId;
      this.refreshVab();
    });

    document.getElementById('btn-cancel-place')!.addEventListener('click', () => {
      this.cancelPlacement();
      this.refreshVab();
    });

    // Selected part actions
    document.getElementById('btn-delete-part')!.addEventListener('click', () => this.deleteSelectedPart());
    document.getElementById('btn-move-up')!.addEventListener('click', () => this.moveSelectedStackPart(-1));
    document.getElementById('btn-move-down')!.addEventListener('click', () => this.moveSelectedStackPart(1));

    // Flight UI controls
    const thrSlider = document.getElementById('flt-throttle-slider') as HTMLInputElement;
    thrSlider.addEventListener('input', () => {
      this.flightScene.setThrottle(Number(thrSlider.value) / 100);
    });
    document.getElementById('btn-thr-zero')!.addEventListener('click', () => {
      this.flightScene.setThrottle(0);
    });
    document.getElementById('btn-thr-full')!.addEventListener('click', () => {
      this.flightScene.setThrottle(1);
    });

    document.getElementById('btn-sas-toggle')!.addEventListener('click', () => {
      this.flightScene.toggleSas();
    });

    document.querySelectorAll('.sas-icon-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sas = (btn as HTMLElement).dataset.sas as SasMode;
        this.flightScene.setSasMode(sas);
      });
    });

    this.flightScene.onSasChange = (enabled, mode) => {
      this.toast(
        enabled
          ? `SAS: ON — ${SAS_MODE_LABELS[mode]}`
          : 'SAS: OFF — Free Manual Rotation (press T to re-engage)'
      );
    };

    document.querySelectorAll('.warp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.flightScene.setTimeWarp(Number((btn as HTMLElement).dataset.warp));
      });
    });

    // Separate Scenario Menu & Custom Planet/Lat/Lon/Altitude Surface Drop Modal
    const scenarioOverlay = document.getElementById('scenario-overlay')!;
    const openScenarioMenu = () => scenarioOverlay.classList.remove('hidden');
    const closeScenarioMenu = () => scenarioOverlay.classList.add('hidden');

    document.getElementById('btn-flt-scenarios')!.addEventListener('click', openScenarioMenu);
    document.getElementById('btn-close-scenarios')!.addEventListener('click', closeScenarioMenu);
    scenarioOverlay.addEventListener('click', (e) => {
      if (e.target === scenarioOverlay) closeScenarioMenu();
    });

    document.querySelectorAll('.orbit-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = (btn as HTMLElement).dataset.orbit as OrbitPresetId;
        this.flightScene.insertOrbit(preset);
        closeScenarioMenu();
        this.toast(`Inserted spacecraft into ${btn.textContent}`);
      });
    });

    const dropPlanetSel = document.getElementById('drop-planet-select') as HTMLSelectElement;
    const dropLatInput = document.getElementById('drop-lat-input') as HTMLInputElement;
    const dropLonInput = document.getElementById('drop-lon-input') as HTMLInputElement;
    const dropAltInput = document.getElementById('drop-alt-input') as HTMLInputElement;
    const dropDaylightChk = document.getElementById('drop-ensure-daylight') as HTMLInputElement;

    document.querySelectorAll('.drop-landmark-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const el = chip as HTMLElement;
        if (el.dataset.planet) dropPlanetSel.value = el.dataset.planet;
        if (el.dataset.lat) dropLatInput.value = el.dataset.lat;
        if (el.dataset.lon) dropLonInput.value = el.dataset.lon;
        if (el.dataset.alt) dropAltInput.value = el.dataset.alt;
      });
    });

    document.getElementById('btn-drop-craft')!.addEventListener('click', () => {
      const planetId = dropPlanetSel.value as BodyId;
      const lat = Number.parseFloat(dropLatInput.value);
      const lon = Number.parseFloat(dropLonInput.value);
      const alt = Number.parseFloat(dropAltInput.value);
      if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
        this.toast('Enter a valid Latitude between -90° and +90°');
        dropLatInput.focus();
        return;
      }
      if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
        this.toast('Enter a valid Longitude between -180° and +180°');
        dropLonInput.focus();
        return;
      }
      if (!Number.isFinite(alt) || alt < 0) {
        this.toast('Enter a valid Altitude in meters (>= 0)');
        dropAltInput.focus();
        return;
      }
      const res = this.flightScene.dropAtCoordinates(
        planetId,
        lat,
        lon,
        alt,
        dropDaylightChk.checked
      );
      closeScenarioMenu();
      const altLabel = res.actualAltAglM >= 1000
        ? `${(res.actualAltAglM / 1000).toFixed(2)} km`
        : `${Math.round(res.actualAltAglM)} m`;
      const latStr = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
      const lonStr = `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
      this.toast(`Dropped over ${planetId.toUpperCase()} (${latStr}, ${lonStr}) at ${altLabel} AGL`);
    });

    document.getElementById('btn-imp-retry')!.addEventListener('click', () => {
      this.flightScene.revertToLastOrbit();
      document.getElementById('impact-overlay')!.classList.add('hidden');
      this.toast('Reverted spacecraft to pass entry');
    });

    document.getElementById('btn-imp-leo')!.addEventListener('click', () => {
      this.flightScene.revertToLastOrbit();
      this.flightScene.insertOrbit('leo');
      document.getElementById('impact-overlay')!.classList.add('hidden');
      this.toast('Restored spacecraft in 450 km Low Earth Orbit');
    });

    document.getElementById('btn-imp-vab')!.addEventListener('click', () => {
      document.getElementById('impact-overlay')!.classList.add('hidden');
      if (this.mode === 'flight') this.toggleMode();
    });

    document.getElementById('btn-flt-map')!.addEventListener('click', () => {
      this.flightScene.toggleMapView();
    });

    const camToastName = (mode: FlightCameraMode, eff: 'free' | 'orbital' | 'locked'): string => {
      if (mode === 'auto') return `Camera: Auto (${eff === 'free' ? 'Free Horizon' : 'Orbital'})`;
      if (mode === 'free') return 'Camera: Free (Horizon-Aligned)';
      if (mode === 'locked') return 'Camera: Locked (Ship Frame)';
      return 'Camera: Orbital (Inertial)';
    };

    this.flightScene.onCameraModeChange = (mode, eff) => {
      this.toast(camToastName(mode, eff));
    };

    this.flightScene.onVelocityModeChange = (mode) => {
      this.toast(
        mode === 'surface'
          ? 'Velocity Mode: SURFACE (SRF) — Navball & SAS tracking ground velocity'
          : 'Velocity Mode: ORBITAL (ORB) — Navball & SAS tracking inertial orbit'
      );
    };

    this.flightScene.onAeroOverlayChange = (enabled) => {
      this.toast(
        enabled
          ? 'Aerodynamic Forces Overlay: ON (Red: Drag · Cyan: Lift · Yellow: Net)'
          : 'Aerodynamic Forces Overlay: OFF'
      );
    };

    this.flightScene.onChutesChange = (lbl) => {
      this.toast(`Parachutes: ${lbl}`);
    };

    document.getElementById('btn-navball-vel-mode')!.addEventListener('click', () => {
      this.flightScene.toggleVelocityMode();
    });

    document.getElementById('btn-flt-chutes')!.addEventListener('click', () => {
      this.flightScene.toggleParachutes();
    });

    document.getElementById('btn-flt-aero-overlay')!.addEventListener('click', () => {
      this.flightScene.toggleAeroOverlay();
    });

    document.querySelectorAll('.cam-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const camMode = (btn as HTMLElement).dataset.cam as FlightCameraMode;
        this.flightScene.setCameraMode(camMode);
      });
    });

    document.getElementById('btn-flt-cutaway')!.addEventListener('click', (e) => {
      this.cutaway = !this.cutaway;
      (e.currentTarget as HTMLElement).classList.toggle('active', this.cutaway);
      document.getElementById('btn-cutaway')!.classList.toggle('active', this.cutaway);
      this.flightScene.setCutaway(this.cutaway);
    });

    document.getElementById('btn-flt-spe')!.addEventListener('click', () => {
      const on = this.flightScene.toggleSpeStorm();
      this.toast(
        on
          ? 'Solar Particle Event (X-Class CME) triggered! Monitor Habitat Shielding.'
          : 'Solar storm subsided.'
      );
    });

    document.getElementById('btn-flt-gear')!.addEventListener('click', () => {
      const deployed = this.flightScene.toggleLandingGear();
      this.toast(deployed ? 'Landing legs deploying…' : 'Landing legs stowing…');
    });

    document.getElementById('btn-flt-solar-deploy')!.addEventListener('click', () => {
      const deployed = this.flightScene.toggleSolarPanelsDeploy();
      this.toast(
        deployed
          ? 'Deploying photovoltaic solar wings…'
          : 'Retracting solar wings into armored canisters…'
      );
    });

    document.getElementById('btn-flt-solar-feather')!.addEventListener('click', () => {
      const feathered = this.flightScene.toggleSolarFeatherMode();
      this.toast(
        feathered
          ? 'Solar panels feathered edge-on for aerobraking!'
          : 'Solar panels returned to Sun-tracking mode.'
      );
    });

    document.getElementById('btn-flt-rad-deploy')!.addEventListener('click', () => {
      const deployed = this.flightScene.toggleRadiatorsDeploy();
      this.toast(
        deployed
          ? 'Deploying thermal radiator wings…'
          : 'Retracting thermal radiator wings into stowage pods…'
      );
    });

    document.getElementById('chk-reactor-active')!.addEventListener('change', (e) => {
      const online = (e.target as HTMLInputElement).checked;
      this.flightScene.setReactorOnline(online);
      this.toast(online ? 'Nuclear Reactor brought online' : 'Nuclear Reactor SCRAMMED');
    });

    document.getElementById('flt-vasimr-slider')!.addEventListener('input', (e) => {
      this.flightScene.setVasimrMode(Number((e.target as HTMLInputElement).value));
    });
  }

  private onGlobalKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    // Escape closes Craft Save Code modal or Scenario Menu if open
    const scenarioModal = document.getElementById('scenario-overlay');
    if (e.key === 'Escape' && scenarioModal && !scenarioModal.classList.contains('hidden')) {
      scenarioModal.classList.add('hidden');
      return;
    }
    const saveModal = document.getElementById('save-code-overlay');
    if (e.key === 'Escape' && saveModal && !saveModal.classList.contains('hidden')) {
      saveModal.classList.add('hidden');
      return;
    }

    // U key toggles ALL UI elements cleanly on/off in BOTH VAB and Flight Mode!
    if (e.key.toLowerCase() === 'u') {
      this.uiHidden = !this.uiHidden;
      document.getElementById('app')!.classList.toggle('ui-hidden', this.uiHidden);
      return;
    }

    if (this.mode === 'vab') {
      if (e.key === '1') {
        this.setGizmoMode('select');
        this.renderSelectedPartInspector();
      } else if (e.key === '2') {
        this.setGizmoMode('translate');
        this.renderSelectedPartInspector();
      } else if (e.key === '3') {
        this.setGizmoMode('rotate');
        this.renderSelectedPartInspector();
      } else if (e.key === 'Escape' && this.placingDefId) {
        this.cancelPlacement();
        this.refreshVab();
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && this.selectedUid) {
        this.deleteSelectedPart();
      }
    }
  };

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.vabScene.resize(w, h);
    this.flightScene.resize(w, h);
  };

  private initPlanetLabelsDOM(): void {
    const layer = document.getElementById('planet-labels-layer')!;
    layer.innerHTML = '';
    for (const bid of ['sun', 'earth', 'moon', 'mars', 'jupiter', 'ship'] as const) {
      const wrap = document.createElement('div');
      wrap.className = bid === 'ship' ? 'planet-label ship-marker hidden' : 'planet-label hidden';
      wrap.innerHTML = `
        <span class="planet-label-dot"></span>
        <span class="planet-label-tag">
          <span class="planet-label-name"></span>
          <span class="planet-label-dist"></span>
        </span>
      `;
      layer.appendChild(wrap);
      this.planetLabelEls.set(bid, {
        wrap,
        dot: wrap.querySelector('.planet-label-dot') as HTMLElement,
        nameEl: wrap.querySelector('.planet-label-name') as HTMLElement,
        distEl: wrap.querySelector('.planet-label-dist') as HTMLElement,
      });
    }
  }

  private renderPlanetLabels(labels: CelestialScreenLabel[]): void {
    const seen = new Set<BodyId | 'ship'>();
    for (const l of labels) {
      seen.add(l.id);
      const els = this.planetLabelEls.get(l.id);
      if (!els) continue;
      if (!l.visible) {
        els.wrap.classList.add('hidden');
        continue;
      }
      els.wrap.classList.remove('hidden');
      els.wrap.classList.toggle('tiny-dot', l.isTinyDot);
      const dotHalf = l.id === 'ship' ? 4.5 : 4;
      els.wrap.style.transform = `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px) translate(-${dotHalf}px, -50%)`;
      els.dot.style.color = l.colorHex;
      els.nameEl.style.color = l.colorHex;
      els.nameEl.textContent = l.name.toUpperCase();
      els.distEl.textContent = l.distText;
    }
    for (const [id, els] of this.planetLabelEls.entries()) {
      if (!seen.has(id)) els.wrap.classList.add('hidden');
    }
  }

  // ================= MAIN RENDER LOOP =================
  private animate = (): void => {
    requestAnimationFrame(this.animate);
    const dt = this.clock.getDelta();
    const elapsed = this.clock.elapsedTime;

    if (this.mode === 'vab') {
      this.vabScene.update(elapsed);
      this.renderer.render(this.vabScene.scene, this.vabScene.camera);
    } else {
      const tel = this.flightScene.update(dt, elapsed);
      this.flightScene.render(this.renderer);
      const navState = this.flightScene.getNavballState();
      if (navState) this.navball.render(navState);
      this.renderPlanetLabels(this.flightScene.getCelestialLabels());
      if (tel) {
        this.tutorial?.onFlightTelemetry(tel, dt);
        if (tel.destroyed || elapsed - this.lastHudUpdate > 0.08) {
          this.lastHudUpdate = elapsed;
          this.renderFlightHUD(tel);
        }
      }
    }
  };
}

new HeliosApp();
