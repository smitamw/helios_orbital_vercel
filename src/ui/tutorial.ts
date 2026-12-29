import { PART_MAP } from '../data/parts';
import { FlightTelemetry } from '../scene/flightScene';
import { PartCategory, SpacecraftBlueprint, VesselAnalysis } from '../types';

const TUTORIAL_SEEN_KEY = 'helios_orbital_works_tutorial_seen_v1';

export interface TutorialHost {
  getMode(): 'vab' | 'flight';
  getBlueprint(): SpacecraftBlueprint;
  getAnalysis(): VesselAnalysis;
  getPlacingDefId(): string | null;
  startGuidedBuildCraft(): void;
  restorePreviousCraft(): boolean;
  hasBackupCraft(): boolean;
  setCategory(cat: PartCategory | 'all'): void;
  setSymmetry(sym: 1 | 2 | 3 | 4): void;
  selectHabitatIfPresent(): void;
  cancelPlacement(): void;
  toast(msg: string): void;
}

type TutorialStepId =
  | 'welcome'
  | 'customize-hab'
  | 'add-tank'
  | 'add-engine'
  | 'add-power'
  | 'add-radiator'
  | 'launch'
  | 'flight-burn'
  | 'flight-explore';

interface TutorialStepContent {
  id: TutorialStepId;
  phase: string;
  mode: 'vab' | 'flight';
  title: string;
  bodyHtml: string;
  objectiveText: string | null;
  completeText?: string;
  autoAdvance: boolean;
  highlightSelector?: string | null;
  scrollHighlightIntoView?: boolean;
  nextLabel?: string;
}

const STEP_ORDER: TutorialStepId[] = [
  'welcome',
  'customize-hab',
  'add-tank',
  'add-engine',
  'add-power',
  'add-radiator',
  'launch',
  'flight-burn',
  'flight-explore',
];

export class TutorialController {
  private host: TutorialHost;
  private active = false;
  private transitioning = false;
  private stepIndex = 0;
  private stepWasCompleteOnEnter = false;
  private autoAdvanceTimer: number | null = null;
  private highlightedEls: HTMLElement[] = [];

  // Per-session progress flags
  private startedGuidedBuild = false;
  private habInteracted = false;
  private flightBurnSec = 0;
  private flightBurnDone = false;

  // Cached DOM references
  private cardEl: HTMLElement;
  private stepBadgeEl: HTMLElement;
  private phaseTagEl: HTMLElement;
  private progressFillEl: HTMLElement;
  private titleEl: HTMLElement;
  private bodyEl: HTMLElement;
  private objectiveEl: HTMLElement;
  private btnClose: HTMLButtonElement;
  private btnBack: HTMLButtonElement;
  private btnSkip: HTMLButtonElement;
  private btnRestore: HTMLButtonElement;
  private btnNext: HTMLButtonElement;

  constructor(host: TutorialHost) {
    this.host = host;

    this.cardEl = document.getElementById('tutorial-card')!;
    this.stepBadgeEl = document.getElementById('tut-step-badge')!;
    this.phaseTagEl = document.getElementById('tut-phase-tag')!;
    this.progressFillEl = document.getElementById('tut-progress-fill')!;
    this.titleEl = document.getElementById('tut-title')!;
    this.bodyEl = document.getElementById('tut-body')!;
    this.objectiveEl = document.getElementById('tut-objective')!;
    this.btnClose = document.getElementById('btn-tut-close') as HTMLButtonElement;
    this.btnBack = document.getElementById('btn-tut-back') as HTMLButtonElement;
    this.btnSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;
    this.btnRestore = document.getElementById('btn-tut-restore') as HTMLButtonElement;
    this.btnNext = document.getElementById('btn-tut-next') as HTMLButtonElement;

    this.bindEvents();
  }

  private bindEvents(): void {
    this.btnClose.addEventListener('click', () => this.close(true));
    this.btnSkip.addEventListener('click', () => this.close(true));

    this.btnBack.addEventListener('click', () => {
      if (this.stepIndex > 0) {
        this.goToStep(this.stepIndex - 1);
      }
    });

    this.btnRestore.addEventListener('click', () => {
      if (this.host.restorePreviousCraft()) {
        this.close(true);
      }
    });

    this.btnNext.addEventListener('click', () => {
      const id = STEP_ORDER[this.stepIndex];
      if (id === 'welcome') {
        this.markSeen();
        this.startedGuidedBuild = true;
        this.habInteracted = false;
        this.flightBurnSec = 0;
        this.flightBurnDone = false;
        this.host.startGuidedBuildCraft();
        this.goToStep(1);
        return;
      }
      if (this.stepIndex >= STEP_ORDER.length - 1) {
        this.close(true);
        this.host.toast('Tutorial complete! Have fun exploring the Solar System.');
        return;
      }
      this.goToStep(this.stepIndex + 1);
    });
  }

  static hasSeenTutorial(): boolean {
    try {
      return localStorage.getItem(TUTORIAL_SEEN_KEY) === '1';
    } catch {
      return false;
    }
  }

  private markSeen(): void {
    try {
      localStorage.setItem(TUTORIAL_SEEN_KEY, '1');
    } catch {
      // ignore storage failures (e.g. private browsing restrictions)
    }
  }

  isActive(): boolean {
    return this.active;
  }

  startIfFirstVisit(): void {
    if (!TutorialController.hasSeenTutorial()) {
      this.start();
    }
  }

  start(): void {
    this.clearAutoAdvance();
    this.active = true;
    this.startedGuidedBuild = false;
    this.habInteracted = false;
    this.flightBurnSec = 0;
    this.flightBurnDone = false;
    document.getElementById('app')?.classList.add('tutorial-active');
    this.cardEl.classList.remove('hidden');
    this.goToStep(0);
  }

  close(markAsSeen: boolean): void {
    this.clearAutoAdvance();
    this.clearHighlights();
    this.active = false;
    if (markAsSeen) {
      this.markSeen();
    }
    const app = document.getElementById('app');
    app?.classList.remove('tutorial-active', 'tutorial-vab');
    this.cardEl.classList.add('hidden');
  }

  notifyHabCustomized(): void {
    if (!this.active) return;
    this.habInteracted = true;
    if (STEP_ORDER[this.stepIndex] === 'customize-hab') {
      this.renderStep();
    }
  }

  onVabStateChange(): void {
    if (!this.active || this.transitioning) return;
    const stepId = STEP_ORDER[this.stepIndex];

    // If user entered VAB during flight steps, bring them back to the Launch step smoothly
    if (this.host.getMode() === 'vab' && stepId === 'flight-burn') {
      this.goToStep(STEP_ORDER.indexOf('launch'));
      return;
    }

    this.evaluateAndRender();
  }

  onModeChanged(mode: 'vab' | 'flight'): void {
    if (!this.active || this.transitioning) return;
    const stepId = STEP_ORDER[this.stepIndex];

    if (mode === 'flight') {
      if (stepId !== 'flight-burn' && stepId !== 'flight-explore') {
        this.markSeen();
        this.goToStep(STEP_ORDER.indexOf('flight-burn'));
        return;
      }
    } else if (mode === 'vab') {
      if (stepId === 'flight-burn') {
        this.goToStep(STEP_ORDER.indexOf('launch'));
        return;
      }
    }

    this.evaluateAndRender();
  }

  onFlightTelemetry(t: FlightTelemetry, dtSec: number): void {
    if (!this.active) return;
    const stepId = STEP_ORDER[this.stepIndex];
    if (stepId !== 'flight-burn' || this.flightBurnDone) return;

    const firing = t.throttle > 0.05 && (t.actualThrustKN > 0 || t.throttle > 0.25);
    if (firing) {
      this.flightBurnSec += dtSec;
      if (this.flightBurnSec >= 0.35) {
        this.flightBurnDone = true;
        this.renderStep();
      }
    }
  }

  syncHighlight(): void {
    if (!this.active) return;
    const content = this.buildStepContent(STEP_ORDER[this.stepIndex]);
    this.applyHighlight(content.highlightSelector ?? null, false);
  }

  private clearAutoAdvance(): void {
    if (this.autoAdvanceTimer !== null) {
      window.clearTimeout(this.autoAdvanceTimer);
      this.autoAdvanceTimer = null;
    }
  }

  private clearHighlights(): void {
    for (const el of this.highlightedEls) {
      el.classList.remove('tutorial-highlight');
    }
    this.highlightedEls = [];
  }

  private applyHighlight(selector: string | null, scrollIntoView: boolean): void {
    this.clearHighlights();
    if (!selector) return;
    const els = Array.from(document.querySelectorAll(selector)) as HTMLElement[];
    for (const el of els) {
      el.classList.add('tutorial-highlight');
      this.highlightedEls.push(el);
    }
    if (scrollIntoView && els.length > 0) {
      els[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  private getRecommendedEngineId(): string {
    const props = this.host.getAnalysis().propellantMassKg;
    if (props.methalox > 0) return 'eng-methalox-vac';
    if (props.lh2 > 0) return 'eng-ntr-solid';
    if (props.argon > 0) return 'eng-vasimr';
    if (props.xenon > 0) return 'eng-hall-ion';
    return 'eng-methalox-vac';
  }

  private getRecommendedRadiatorId(): string {
    return this.host.getAnalysis().peakHeatKW > 600 ? 'rad-wing-med' : 'rad-panel-compact';
  }

  private isStepComplete(id: TutorialStepId): boolean {
    const a = this.host.getAnalysis();
    switch (id) {
      case 'welcome':
        return false;
      case 'customize-hab':
        return this.habInteracted;
      case 'add-tank':
        return a.totalPropellantKg > 0;
      case 'add-engine':
        return a.hasEngines && a.totalDeltaV > 0;
      case 'add-power':
        return a.totalPowerGenKW > 0 && a.powerMarginKW >= 0;
      case 'add-radiator':
        return a.radiatorCapacityKW > 0 && a.thermalLoadRatio <= 1.0;
      case 'launch':
        return this.host.getMode() === 'flight';
      case 'flight-burn':
        return this.flightBurnDone;
      case 'flight-explore':
        return true;
    }
  }

  private goToStep(index: number): void {
    this.clearAutoAdvance();
    this.stepIndex = Math.max(0, Math.min(STEP_ORDER.length - 1, index));
    const id = STEP_ORDER[this.stepIndex];

    this.transitioning = true;
    try {
      // Prepare VAB tabs / symmetry / selection to make each build step effortless
      if (this.host.getMode() === 'vab') {
        if (id === 'customize-hab') {
          this.host.selectHabitatIfPresent();
        } else if (id === 'add-tank') {
          this.host.setCategory('tanks');
        } else if (id === 'add-engine') {
          this.host.setCategory('engines');
        } else if (id === 'add-power') {
          this.host.setCategory('power');
          this.host.setSymmetry(2);
        } else if (id === 'add-radiator') {
          this.host.setCategory('thermal');
          this.host.setSymmetry(2);
        } else if (id === 'launch') {
          this.host.cancelPlacement();
        }
      }
    } finally {
      this.transitioning = false;
    }

    this.stepWasCompleteOnEnter = this.isStepComplete(id);
    this.renderStep(true);
  }

  private evaluateAndRender(): void {
    const id = STEP_ORDER[this.stepIndex];
    const content = this.buildStepContent(id);
    const complete = this.isStepComplete(id);

    this.renderStep(false);

    if (
      content.autoAdvance &&
      complete &&
      !this.stepWasCompleteOnEnter &&
      this.autoAdvanceTimer === null &&
      this.stepIndex < STEP_ORDER.length - 1
    ) {
      const targetIndex = this.stepIndex + 1;
      this.autoAdvanceTimer = window.setTimeout(() => {
        this.autoAdvanceTimer = null;
        if (this.active && this.stepIndex === targetIndex - 1) {
          this.goToStep(targetIndex);
        }
      }, 550);
    }
  }

  private buildStepContent(id: TutorialStepId): TutorialStepContent {
    const placingId = this.host.getPlacingDefId();
    const placingDef = placingId ? PART_MAP[placingId] : null;
    const inFlight = this.host.getMode() === 'flight';

    switch (id) {
      case 'welcome':
        return {
          id,
          phase: 'VAB BASICS',
          mode: inFlight ? 'flight' : 'vab',
          title: 'Welcome to Helios Orbital Works',
          bodyHtml:
            'Design realistic near-future spacecraft in the Vehicle Assembly Bay, then launch and fly them in orbit. Camera controls are the same in both VAB and Flight: <kbd>Right-Drag</kbd> to rotate, <kbd>Left-Drag</kbd> to pan, and <kbd>Scroll</kbd> to zoom. Ready to build and fly your first ship?',
          objectiveText: null,
          autoAdvance: false,
          highlightSelector: null,
          nextLabel: 'Start Guided Build',
        };

      case 'customize-hab':
        return {
          id,
          phase: 'DESIGN · HABITAT',
          mode: 'vab',
          title: 'Customize Your Crew Habitat',
          bodyHtml:
            'Your starter craft has a <strong>Command Bridge</strong> and a <strong>Cylindrical Habitat</strong>. Try adjusting its <strong>Floors</strong>, <strong>Diameter</strong>, or <strong>Radiation Shielding</strong> in the inspector on the right—or click <strong>Inspect Interior</strong> for a cutaway.',
          objectiveText: 'Tweak a habitat slider or toggle Interior Cutaway (optional)',
          completeText: 'Habitat customized! Click Next when ready.',
          autoAdvance: false,
          highlightSelector: '#selected-part-section .hab-config-box:first-child',
          nextLabel: 'Next →',
        };

      case 'add-tank': {
        const placingTank = Boolean(placingDef?.tank);
        return {
          id,
          phase: 'DESIGN · PROPELLANT',
          mode: 'vab',
          title: 'Attach a Propellant Tank',
          bodyHtml: placingTank
            ? 'Move your cursor over the <strong>green attachment node</strong> beneath your habitat and click to snap the tank onto the stack.'
            : 'Engines need matching fuel. Click <strong>Methalox Orbital Tank</strong> on the left, then click the <strong>green node</strong> under your habitat <em>(or double-click an inline part to quick-stack it)</em>.',
          objectiveText: placingTank
            ? 'Click the green node under your habitat to place the tank'
            : 'Select a propellant tank and attach it to the stack',
          completeText: 'Propellant tank mounted!',
          autoAdvance: true,
          highlightSelector: placingTank ? null : '.part-card[data-part-id="tank-methalox-med"]',
          scrollHighlightIntoView: !placingTank,
        };
      }

      case 'add-engine': {
        const recId = this.getRecommendedEngineId();
        const recDef = PART_MAP[recId];
        const placingEng = Boolean(placingDef?.engine);
        return {
          id,
          phase: 'DESIGN · PROPULSION',
          mode: 'vab',
          title: 'Mount a Main Engine',
          bodyHtml: placingEng
            ? 'Click the <strong>bottom green node</strong> beneath your propellant tank to mount the engine.'
            : `Click <strong>${recDef.name}</strong> on the left, then snap it onto the <strong>bottom green node</strong> below your tank to give your ship thrust and delta-v.`,
          objectiveText: placingEng
            ? 'Click the bottom green node below your tank'
            : `Attach ${recDef.shortName} (matching your propellant)`,
          completeText: 'Main propulsion online!',
          autoAdvance: true,
          highlightSelector: placingEng ? null : `.part-card[data-part-id="${recId}"]`,
          scrollHighlightIntoView: !placingEng,
        };
      }

      case 'add-power': {
        const placingPower = Boolean(placingDef?.power);
        return {
          id,
          phase: 'DESIGN · POWER & SYMMETRY',
          mode: 'vab',
          title: 'Mount Radial Solar Wings (Symmetry)',
          bodyHtml: placingPower
            ? 'Hover over the <strong>side hull</strong> of your tank or habitat and click to mount a balanced <strong>2× pair</strong> of solar wings.'
            : 'Your bridge, habitat, and engine draw electricity. With <strong>2× Symmetry</strong> selected, click <strong>Megaflex Photovoltaic Solar Wing</strong> and click the <strong>side hull</strong> to mount them radially <em>(tip: use <strong>⇄</strong> bilateral mirror symmetry for spaceplane wings!)</em>.',
          objectiveText: placingPower
            ? 'Click the side hull of your spacecraft to mount 2× Solar Wings'
            : 'Attach Solar Wings (or another power source) for positive power',
          completeText: 'Electrical power margin nominal!',
          autoAdvance: true,
          highlightSelector: placingPower ? null : '.part-card[data-part-id="pwr-solar-wing"]',
          scrollHighlightIntoView: !placingPower,
        };
      }

      case 'add-radiator': {
        const recId = this.getRecommendedRadiatorId();
        const recDef = PART_MAP[recId];
        const placingRad = Boolean(placingDef?.radiator);
        return {
          id,
          phase: 'DESIGN · THERMAL',
          mode: 'vab',
          title: 'Add Thermal Radiators',
          bodyHtml: placingRad
            ? 'Click the <strong>side hull</strong> of your spacecraft to mount your radiator pair.'
            : `In vacuum, spacecraft reject waste heat through glowing radiators. Click <strong>${recDef.name}</strong> on the left and mount it radially on the hull until <strong>Thermal Rejection</strong> is green.`,
          objectiveText: placingRad
            ? 'Click the side hull to mount your thermal radiators'
            : 'Add radiator capacity to handle peak waste heat',
          completeText: 'Thermal control nominal!',
          autoAdvance: true,
          highlightSelector: placingRad ? null : `.part-card[data-part-id="${recId}"]`,
          scrollHighlightIntoView: !placingRad,
        };
      }

      case 'launch':
        return {
          id,
          phase: 'PRE-FLIGHT CHECK',
          mode: 'vab',
          title: 'Review Telemetry, Save & Launch',
          bodyHtml:
            'Check <strong>Vessel Engineering Analysis</strong> on the right—including <strong>Attitude Control</strong> from your Aegis Bridge reaction wheels (add <strong>RCS Blocks</strong> near the nose or tail on larger ships for extra turning torque!). Click <strong>Save</strong> anytime to add your craft to the <strong>Load Blueprint…</strong> menu, then click <strong>LAUNCH TO ORBIT</strong>.',
          objectiveText: 'Click LAUNCH TO ORBIT in the top-right',
          completeText: 'Launching to Low Earth Orbit!',
          autoAdvance: true,
          highlightSelector: '#btn-toggle-mode',
        };

      case 'flight-burn':
        return {
          id,
          phase: 'FLIGHT · MANEUVER',
          mode: 'flight',
          title: inFlight ? 'Fire Your Engine in Orbit' : 'Launch to Orbit First',
          bodyHtml: inFlight
            ? 'Welcome to Low Earth Orbit! Use <kbd>Right-Drag</kbd> to orbit the camera and <kbd>Left-Drag</kbd> to pan. <strong>SAS</strong> is holding <strong>PROGRADE</strong> using your real reaction wheels &amp; RCS torque. Raise <strong>Throttle</strong> below—or press <kbd>Z</kbd> (Max) / <kbd>Shift</kbd>—to watch your <strong>Apoapsis</strong> rise, then press <kbd>X</kbd> to cut thrust.'
            : 'Click <strong>LAUNCH TO ORBIT</strong> in the top-right to deploy your spacecraft into Low Earth Orbit and test your engine.',
          objectiveText: inFlight
            ? 'Raise throttle to perform an orbital burn'
            : 'Click LAUNCH TO ORBIT to enter Flight Mode',
          completeText: 'Burn confirmed! Watch your orbit grow, cut with X, then click Next.',
          autoAdvance: false,
          highlightSelector: inFlight ? '.throttle-block' : '#btn-toggle-mode',
          nextLabel: 'Next →',
        };

      case 'flight-explore':
        return {
          id,
          phase: 'FLIGHT · COMPLETE',
          mode: 'flight',
          title: 'Mission Complete — Explore Deep Space!',
          bodyHtml:
            'Click any of the <strong>7 KSP-style SAS icons</strong> left of the Navball (Hold, Prograde, Retrograde, Normal, Anti-Normal, Radial Out, Radial In), or toggle SAS On/Off with <kbd>T</kbd> for free Newtonian <kbd>WASD</kbd>/<kbd>QE</kbd> rotation. Speed up time with <kbd>,</kbd>/<kbd>.</kbd>, press <kbd>M</kbd> for <strong>Solar Map View</strong>, or jump to the <strong>Moon</strong> and <strong>Mars</strong> via <strong>Quick Orbit</strong> presets!',
          objectiveText: 'You can replay this tutorial anytime from the VAB lower-left menu.',
          completeText: 'Ready for free flight! Replay anytime from the VAB Tutorial button.',
          autoAdvance: false,
          highlightSelector: inFlight ? '.sas-nav-panel' : null,
          nextLabel: 'Finish Tutorial',
        };
    }
  }

  private renderStep(scrollHighlight = false): void {
    const id = STEP_ORDER[this.stepIndex];
    const content = this.buildStepContent(id);
    const complete = this.isStepComplete(id);
    const total = STEP_ORDER.length;

    const effectiveMode = this.host.getMode();
    document.getElementById('app')?.classList.toggle('tutorial-vab', effectiveMode === 'vab');
    this.cardEl.classList.toggle('mode-vab', effectiveMode === 'vab');
    this.cardEl.classList.toggle('mode-flight', effectiveMode === 'flight');

    this.stepBadgeEl.textContent = `STEP ${this.stepIndex + 1} / ${total}`;
    this.phaseTagEl.textContent = content.phase;
    this.progressFillEl.style.width = `${((this.stepIndex + 1) / total) * 100}%`;
    this.titleEl.textContent = content.title;
    this.bodyEl.innerHTML = content.bodyHtml;

    if (content.objectiveText) {
      this.objectiveEl.classList.remove('hidden');
      this.objectiveEl.classList.toggle('complete', complete);
      this.objectiveEl.innerHTML = complete
        ? `<span class="tut-obj-icon">✓</span><span>${content.completeText ?? content.objectiveText}</span>`
        : `<span class="tut-obj-icon">◎</span><span>${content.objectiveText}</span>`;
    } else {
      this.objectiveEl.classList.add('hidden');
    }

    const isWelcome = id === 'welcome';
    const isLast = this.stepIndex === total - 1;

    this.btnSkip.classList.toggle('hidden', !isWelcome);
    this.btnBack.classList.toggle('hidden', isWelcome || (effectiveMode === 'flight' && id === 'flight-burn'));
    this.btnRestore.classList.toggle(
      'hidden',
      !(isLast && this.startedGuidedBuild && this.host.hasBackupCraft())
    );

    if (content.nextLabel) {
      this.btnNext.textContent = content.nextLabel;
    } else {
      this.btnNext.textContent = complete ? 'Next →' : 'Skip Step →';
    }

    this.btnNext.classList.toggle(
      'btn-primary',
      isWelcome || isLast || complete || id === 'customize-hab'
    );
    this.btnNext.classList.toggle(
      'btn-ghost',
      !(isWelcome || isLast || complete || id === 'customize-hab')
    );

    this.applyHighlight(content.highlightSelector ?? null, scrollHighlight && Boolean(content.scrollHighlightIntoView));
  }
}
