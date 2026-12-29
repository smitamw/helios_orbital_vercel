import * as THREE from 'three';
import { SasMode, VelocityDisplayMode } from '../types';

export interface NavballState {
  shipQuat: THREE.Quaternion;
  /** Local planetary vertical (+Zenith / sky up) */
  radialOutWorld: THREE.Vector3;
  /** Local surface North (0° heading) */
  northWorld: THREE.Vector3;
  /** Local surface East (90° heading) */
  eastWorld: THREE.Vector3;
  progradeWorld: THREE.Vector3;
  retrogradeWorld: THREE.Vector3;
  normalWorld: THREE.Vector3;
  antiNormalWorld: THREE.Vector3;
  radialInWorld: THREE.Vector3;
  speedMS: number;
  velocityMode: VelocityDisplayMode;
  sasMode: SasMode;
  sasEnabled: boolean;
  destroyed: boolean;
}

interface NavVec {
  x: number; // screen right (+X)
  y: number; // screen up (+Y)
  z: number; // toward ship nose / front hemisphere (+Z)
}

/**
 * High-DPI 3D-projected KSP-style Spacecraft Navball renderer!
 * Projects the spherical artificial horizon (sky/ground hemispheres, pitch ladders,
 * heading meridians with red North line) and all 6 orbital direction icons
 * (Prograde, Retrograde, Normal, Anti-Normal, Radial Out, Radial In).
 */
export class NavballRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private speedEl: HTMLElement | null;
  private hdgEl: HTMLElement | null;
  private pitEl: HTMLElement | null;
  private velTagEl: HTMLElement | null;

  private readonly navRight = new THREE.Vector3();
  private readonly navUp = new THREE.Vector3();
  private readonly navFwd = new THREE.Vector3();

  constructor(
    canvas: HTMLCanvasElement,
    speedEl: HTMLElement | null,
    hdgEl: HTMLElement | null,
    pitEl: HTMLElement | null,
    velTagEl: HTMLElement | null = null
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.speedEl = speedEl;
    this.hdgEl = hdgEl;
    this.pitEl = pitEl;
    this.velTagEl = velTagEl;

    // Sharp 2x retina backing store
    const size = 320;
    this.canvas.width = size;
    this.canvas.height = size;
  }

  private toNav(worldVec: THREE.Vector3): NavVec {
    return {
      x: worldVec.dot(this.navRight),
      y: worldVec.dot(this.navUp),
      z: worldVec.dot(this.navFwd),
    };
  }

  render(state: NavballState): void {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = w * 0.435;

    ctx.clearRect(0, 0, w, h);

    // Ship-nose right-handed Navball camera basis (matches flightScene.ts WASDQE controls!):
    //  +Y = nose forward, -X = screen right (D yaws nose toward -X), -Z = screen up (S pitches nose toward -Z)
    this.navRight.set(-1, 0, 0).applyQuaternion(state.shipQuat).normalize();
    this.navUp.set(0, 0, -1).applyQuaternion(state.shipQuat).normalize();
    this.navFwd.set(0, 1, 0).applyQuaternion(state.shipQuat).normalize();

    const upN = this.toNav(state.radialOutWorld);
    const northN = this.toNav(state.northWorld);
    const eastN = this.toNav(state.eastWorld);

    // Update live Speed / Heading / Pitch digital readouts
    const pitchRad = Math.asin(Math.max(-1, Math.min(1, this.navFwd.dot(state.radialOutWorld))));
    const pitchDeg = Math.round((pitchRad * 180) / Math.PI);
    const northComp = this.navFwd.dot(state.northWorld);
    const eastComp = this.navFwd.dot(state.eastWorld);
    let hdgDeg = Math.round(((Math.atan2(eastComp, northComp) * 180) / Math.PI + 360) % 360);
    if (hdgDeg === 360) hdgDeg = 0;

    if (this.velTagEl) {
      const isSrf = state.velocityMode === 'surface';
      this.velTagEl.textContent = isSrf ? 'SRF' : 'ORB';
      this.velTagEl.classList.toggle('navball-tag-srf', isSrf);
    }
    if (this.speedEl) {
      this.speedEl.textContent =
        state.speedMS >= 1000
          ? `${(state.speedMS / 1000).toFixed(2)} km/s`
          : state.speedMS < 100
          ? `${state.speedMS.toFixed(1)} m/s`
          : `${state.speedMS.toFixed(0)} m/s`;
    }
    if (this.hdgEl) this.hdgEl.textContent = `${String(hdgDeg).padStart(3, '0')}°`;
    if (this.pitEl) {
      this.pitEl.textContent = `${pitchDeg >= 0 ? '+' : ''}${pitchDeg}°`;
    }

    // Outer recessed aerospace instrument bezel ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R + 12, 0, Math.PI * 2);
    const bezelGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    bezelGrad.addColorStop(0, '#2a3952');
    bezelGrad.addColorStop(0.5, '#121b2c');
    bezelGrad.addColorStop(1, '#223149');
    ctx.fillStyle = bezelGrad;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(114, 178, 255, 0.38)';
    ctx.stroke();

    // Subtle degree tick marks around outer bezel
    ctx.strokeStyle = 'rgba(180, 215, 255, 0.25)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r0 = R + (i % 6 === 0 ? 3 : 6);
      const r1 = R + 11;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }
    ctx.restore();

    // ================= 1. CLIPPED 3D ROTATING HORIZON SPHERE =================
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    // Base fill: Ground hemisphere (warm KSP terracotta/ochre brown gradient)
    const groundGrad = ctx.createRadialGradient(
      cx - R * 0.22,
      cy - R * 0.22,
      R * 0.08,
      cx,
      cy,
      R * 1.15
    );
    groundGrad.addColorStop(0, '#a66230');
    groundGrad.addColorStop(0.65, '#7c451e');
    groundGrad.addColorStop(1, '#3b1e0a');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Sky hemisphere fill (deep KSP cerulean blue gradient)
    const skyGrad = ctx.createRadialGradient(
      cx - R * 0.22,
      cy - R * 0.22,
      R * 0.08,
      cx,
      cy,
      R * 1.15
    );
    skyGrad.addColorStop(0, '#3698df');
    skyGrad.addColorStop(0.65, '#1d69a8');
    skyGrad.addColorStop(1, '#0c2f52');

    this.fillSkyHemisphere(ctx, cx, cy, R, upN, skyGrad);

    // Helper: evaluate point on sphere given elevation lat (rad) and azimuth az (rad, 0 = North, +pi/2 = East)
    const spherePt = (lat: number, az: number): NavVec => {
      const cl = Math.cos(lat);
      const sl = Math.sin(lat);
      const ca = Math.cos(az);
      const sa = Math.sin(az);
      return {
        x: sl * upN.x + cl * (ca * northN.x + sa * eastN.x),
        y: sl * upN.y + cl * (ca * northN.y + sa * eastN.y),
        z: sl * upN.z + cl * (ca * northN.z + sa * eastN.z),
      };
    };

    // Helper: stroke any smooth front-hemisphere spherical curve
    const drawSphereCurve = (
      steps: number,
      evalPt: (i: number) => NavVec,
      strokeStyle: string,
      lineWidth: number
    ) => {
      ctx.beginPath();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const p = evalPt(i);
        if (p.z >= -0.02) {
          const sx = cx + p.x * R;
          const sy = cy - p.y * R;
          if (!penDown) {
            ctx.moveTo(sx, sy);
            penDown = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          penDown = false;
        }
      }
      ctx.stroke();
    };

    // Draw latitude pitch circles (-75° .. +75°)
    for (let deg = -75; deg <= 75; deg += 15) {
      const lat = (deg * Math.PI) / 180;
      const isHorizon = deg === 0;
      const isMajor = deg % 30 === 0;
      drawSphereCurve(
        72,
        (i) => spherePt(lat, (i / 72) * Math.PI * 2),
        isHorizon
          ? 'rgba(255, 255, 255, 0.94)'
          : isMajor
          ? 'rgba(255, 255, 255, 0.36)'
          : 'rgba(255, 255, 255, 0.18)',
        isHorizon ? 3.2 : isMajor ? 1.6 : 1.1
      );
    }

    // Draw longitude heading meridians every 30° (0° North in bright KSP red-orange!)
    for (let deg = 0; deg < 360; deg += 30) {
      const az = (deg * Math.PI) / 180;
      const isNorth = deg === 0;
      const isCardinal = deg % 90 === 0;
      drawSphereCurve(
        48,
        (i) => spherePt(-Math.PI * 0.46 + (i / 48) * Math.PI * 0.92, az),
        isNorth
          ? 'rgba(255, 92, 54, 0.92)'
          : isCardinal
          ? 'rgba(255, 255, 255, 0.42)'
          : 'rgba(255, 255, 255, 0.16)',
        isNorth ? 2.8 : isCardinal ? 1.5 : 1.0
      );
    }

    // Draw cardinal compass letters (N, E, S, W) along the artificial horizon & pitch labels (±30°, ±60°)
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cardinals: [number, string, string][] = [
      [0, 'N', '#ff704d'],
      [90, 'E', '#ffffff'],
      [180, 'S', '#ffffff'],
      [270, 'W', '#ffffff'],
    ];
    for (const [deg, lbl, col] of cardinals) {
      const p = spherePt(0.05, (deg * Math.PI) / 180);
      if (p.z > 0.16) {
        const sx = cx + p.x * R;
        const sy = cy - p.y * R;
        ctx.fillStyle = 'rgba(6, 12, 22, 0.65)';
        ctx.fillText(lbl, sx + 1, sy + 1);
        ctx.fillStyle = col;
        ctx.fillText(lbl, sx, sy);
      }
    }

    ctx.font = '600 12px "JetBrains Mono", monospace';
    for (const deg of [-60, -30, 30, 60]) {
      const lat = (deg * Math.PI) / 180;
      for (const azDeg of [0, 90, 180, 270]) {
        const p = spherePt(lat, (azDeg * Math.PI) / 180);
        if (p.z > 0.35) {
          const sx = cx + p.x * R;
          const sy = cy - p.y * R;
          ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
          ctx.fillText(`${Math.abs(deg)}`, sx, sy);
        }
      }
    }

    // Zenith (+) & Nadir (x) pole dots
    for (const [pol, col] of [
      [upN, 'rgba(255,255,255,0.8)'],
      [{ x: -upN.x, y: -upN.y, z: -upN.z }, 'rgba(255,220,180,0.75)'],
    ] as [NavVec, string][]) {
      if (pol.z > 0.1) {
        ctx.beginPath();
        ctx.arc(cx + pol.x * R, cy - pol.y * R, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      }
    }

    // 3D Glass dome limb shading & subtle top-left specular highlight
    const domeShade = ctx.createRadialGradient(cx, cy, R * 0.52, cx, cy, R);
    domeShade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    domeShade.addColorStop(0.78, 'rgba(3, 8, 16, 0.18)');
    domeShade.addColorStop(1, 'rgba(2, 5, 12, 0.62)');
    ctx.fillStyle = domeShade;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    const specGrad = ctx.createRadialGradient(
      cx - R * 0.38,
      cy - R * 0.42,
      R * 0.04,
      cx - R * 0.32,
      cy - R * 0.36,
      R * 0.55
    );
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // ================= 2. ALL 6 KSP ORBITAL DIRECTION ICONS =================
    if (!state.destroyed) {
      const markers: {
        kind: 'prograde' | 'retrograde' | 'normal' | 'antinormal' | 'radialOut' | 'radialIn';
        vec: NavVec;
        sasKey: SasMode | null;
      }[] = [
        { kind: 'radialOut', vec: upN, sasKey: 'radialOut' },
        { kind: 'radialIn', vec: this.toNav(state.radialInWorld), sasKey: 'radialIn' },
        { kind: 'normal', vec: this.toNav(state.normalWorld), sasKey: 'normal' },
        { kind: 'antinormal', vec: this.toNav(state.antiNormalWorld), sasKey: 'antinormal' },
        { kind: 'retrograde', vec: this.toNav(state.retrogradeWorld), sasKey: 'retrograde' },
        { kind: 'prograde', vec: this.toNav(state.progradeWorld), sasKey: 'prograde' },
      ];

      // Draw front-hemisphere markers sorted back-to-front so prograde pops cleanly
      for (const m of markers) {
        if (m.vec.z > -0.06) {
          const alpha = Math.max(0.25, Math.min(1, (m.vec.z + 0.08) * 3.5));
          const sx = cx + m.vec.x * R;
          const sy = cy - m.vec.y * R;
          this.drawOrbitalIcon(
            ctx,
            m.kind,
            sx,
            sy,
            alpha,
            state.sasEnabled && m.sasKey === state.sasMode
          );
        }
      }
    }

    ctx.restore(); // end sphere clip

    // Draw directional rim pointer arrows for off-hemisphere active SAS target (or Prograde)
    if (!state.destroyed) {
      const pointerTargets: { vec: NavVec; color: string }[] = [];
      if (state.sasEnabled && state.sasMode === 'prograde') {
        pointerTargets.push({ vec: this.toNav(state.progradeWorld), color: '#32e88a' });
      } else if (state.sasEnabled && state.sasMode === 'retrograde') {
        pointerTargets.push({ vec: this.toNav(state.retrogradeWorld), color: '#32e88a' });
      } else if (state.sasEnabled && state.sasMode === 'normal') {
        pointerTargets.push({ vec: this.toNav(state.normalWorld), color: '#e856ff' });
      } else if (state.sasEnabled && state.sasMode === 'antinormal') {
        pointerTargets.push({ vec: this.toNav(state.antiNormalWorld), color: '#e856ff' });
      } else if (state.sasEnabled && state.sasMode === 'radialOut') {
        pointerTargets.push({ vec: upN, color: '#38d6ff' });
      } else if (state.sasEnabled && state.sasMode === 'radialIn') {
        pointerTargets.push({ vec: this.toNav(state.radialInWorld), color: '#38d6ff' });
      } else {
        // In Stability Hold or SAS Off, gently point toward Prograde when behind you
        pointerTargets.push({ vec: this.toNav(state.progradeWorld), color: '#32e88a' });
      }

      for (const pt of pointerTargets) {
        if (pt.vec.z <= 0.05) {
          const ang = Math.atan2(-pt.vec.y, pt.vec.x);
          const px = cx + Math.cos(ang) * (R + 5);
          const py = cy + Math.sin(ang) * (R + 5);
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang);
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.moveTo(7, 0);
          ctx.lineTo(-4, -5.5);
          ctx.lineTo(-4, 5.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // ================= 3. FIXED CENTER SPACECRAFT LEVEL RETICLE =================
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    this.traceLevelReticle(ctx, cx, cy);
    ctx.stroke();

    ctx.strokeStyle = '#ffae2b';
    ctx.lineWidth = 3.0;
    this.traceLevelReticle(ctx, cx, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffae2b';
    ctx.fill();
    ctx.restore();
  }

  private traceLevelReticle(ctx: CanvasRenderingContext2D, cx: number, cy: number): void {
    ctx.beginPath();
    // Left wing
    ctx.moveTo(cx - 34, cy);
    ctx.lineTo(cx - 14, cy);
    ctx.lineTo(cx - 8, cy + 8);
    // Right wing
    ctx.moveTo(cx + 34, cy);
    ctx.lineTo(cx + 14, cy);
    ctx.lineTo(cx + 8, cy + 8);
  }

  private fillSkyHemisphere(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    R: number,
    upN: NavVec,
    fillStyle: CanvasGradient
  ): void {
    const xyLen = Math.hypot(upN.x, upN.y);
    if (xyLen < 1e-4) {
      if (upN.z > 0) {
        ctx.fillStyle = fillStyle;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      }
      return;
    }

    // Build exact horizon ellipse semi-axes in Navball screen plane:
    // Major axis (length R) perpendicular to upN in XY plane; minor axis = R * |upN.z| along upN_xy!
    const ux = upN.x / xyLen;
    const uy = upN.y / xyLen;
    // Perpendicular tangent along horizon limb: t = (-uy, ux)
    const tx = -uy;
    const ty = ux;

    // Two limb endpoints where the horizon meets the outer sphere edge (z = 0):
    // P(a) = cos(a) * (tx, ty) + sin(a) * (-upN.z * ux, -upN.z * uy) for a in [0, pi] gives the front (z >= 0) horizon!
    // Check: dot((ux, uy, 0) * (-upN.z) + (0, 0, xyLen), upN) = -upN.z * xyLen + xyLen * upN.z = 0!
    // And since xyLen > 0, sin(a) >= 0 (a in [0, pi]) has z = sin(a) * xyLen >= 0 (FRONT HEMISPHERE!).
    ctx.beginPath();
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = ca * tx - sa * upN.z * ux;
      const py = ca * ty - sa * upN.z * uy;
      const sx = cx + px * R;
      const sy = cy - py * R;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }

    // Close the polygon along the outer rim arc on the +upN (sky) side from a = pi (-t) back to a = 0 (+t)!
    // In canvas coords (+x right, +y down):
    //  a = pi -> (-tx, +ty), a = 0 -> (+tx, -ty), sky center -> (+ux, -uy)
    const angStart = Math.atan2(ty, -tx); // a = pi point
    const angEnd = Math.atan2(-ty, tx); // a = 0 point
    const angSky = Math.atan2(-uy, ux);

    // Pick shortest arc direction passing through angSky
    const norm = (ang: number) => ((ang % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const cwSpan = norm(angEnd - angStart);
    const cwToSky = norm(angSky - angStart);
    const anticlockwise = cwToSky > cwSpan;

    ctx.arc(cx, cy, R + 1, angStart, angEnd, anticlockwise);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }

  private drawOrbitalIcon(
    ctx: CanvasRenderingContext2D,
    kind: 'prograde' | 'retrograde' | 'normal' | 'antinormal' | 'radialOut' | 'radialIn',
    x: number,
    y: number,
    alpha: number,
    highlight: boolean
  ): void {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    const r = highlight ? 12.5 : 10.5;

    // Dark halo backing so icon stays razor-readable over bright blue/brown/white horizon lines!
    const drawWithBacking = (color: string, trace: () => void) => {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(4, 9, 18, 0.82)';
      ctx.lineWidth = highlight ? 5.6 : 4.8;
      trace();
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = highlight ? 2.9 : 2.3;
      trace();
      ctx.stroke();
    };

    if (kind === 'prograde') {
      drawWithBacking('#32e88a', () => {
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        // Top, left, right classic KSP prograde fins
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(0, -r * 1.25);
        ctx.moveTo(-r * 0.72, 0);
        ctx.lineTo(-r * 1.28, 0);
        ctx.moveTo(r * 0.72, 0);
        ctx.lineTo(r * 1.28, 0);
      });
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#32e88a';
      ctx.fill();
    } else if (kind === 'retrograde') {
      drawWithBacking('#32e88a', () => {
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        // Classic KSP retrograde interior X + 3 angled outer fins
        const d = r * 0.44;
        ctx.moveTo(-d, -d);
        ctx.lineTo(d, d);
        ctx.moveTo(d, -d);
        ctx.lineTo(-d, d);
        for (const a of [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6]) {
          ctx.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
          ctx.lineTo(Math.cos(a) * r * 1.24, Math.sin(a) * r * 1.24);
        }
      });
    } else if (kind === 'normal') {
      drawWithBacking('#e856ff', () => {
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.05);
        ctx.lineTo(r * 0.95, r * 0.75);
        ctx.lineTo(-r * 0.95, r * 0.75);
        ctx.closePath();
      });
      ctx.beginPath();
      ctx.arc(0, r * 0.16, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#e856ff';
      ctx.fill();
    } else if (kind === 'antinormal') {
      drawWithBacking('#e856ff', () => {
        ctx.beginPath();
        ctx.moveTo(0, r * 1.05);
        ctx.lineTo(r * 0.95, -r * 0.75);
        ctx.lineTo(-r * 0.95, -r * 0.75);
        ctx.closePath();
        for (const a of [Math.PI / 2, -Math.PI / 6, (-5 * Math.PI) / 6]) {
          ctx.moveTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
          ctx.lineTo(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32);
        }
      });
    } else if (kind === 'radialOut') {
      drawWithBacking('#38d6ff', () => {
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 + Math.PI / 4;
          ctx.moveTo(Math.cos(a) * r * 0.68, Math.sin(a) * r * 0.68);
          ctx.lineTo(Math.cos(a) * r * 1.24, Math.sin(a) * r * 1.24);
        }
      });
    } else {
      // radialIn: circle with 4 inward-pointing ticks + center dot
      drawWithBacking('#38d6ff', () => {
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 + Math.PI / 4;
          ctx.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
          ctx.lineTo(Math.cos(a) * r * 0.28, Math.sin(a) * r * 0.28);
        }
      });
    }

    ctx.restore();
  }
}
