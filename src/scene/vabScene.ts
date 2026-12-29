import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import {
  PartDefinition,
  SpacecraftBlueprint,
  SymmetryMode,
  VabGizmoMode,
  VesselAnalysis,
} from '../types';
import { buildPartUnitMesh } from './partMeshes';
import {
  AssembledVessel,
  AttachNodeHandle,
  buildVesselObject,
  computeHalfExtentAlongLocalY,
  PartTransformBinding,
  updateRadiatorMaterials,
} from './vesselBuilder';

export interface VabCallbacks {
  onSelectPart: (uid: string | null) => void;
  onPlaceStackPart: (
    defId: string,
    insertIndex: number,
    placeRotation: [number, number, number]
  ) => void;
  onPlaceNodePart: (
    defId: string,
    parentUid: string,
    attachLocalPos: [number, number, number],
    attachDir: [number, number, number],
    placeRotation: [number, number, number]
  ) => void;
  onPlaceRadialPart: (
    defId: string,
    parentUid: string,
    heightFrac: number,
    angle: number,
    placeRotation: [number, number, number]
  ) => void;
  onTransformPart: (
    uid: string,
    offset: [number, number, number],
    rotation: [number, number, number],
    isFinal: boolean
  ) => void;
  onPlacementRotationChange: (eulerDeg: [number, number, number]) => void;
}

export class VabSceneController {
  readonly scene: THREE.Scene;
  readonly camera: THREE.PerspectiveCamera;
  readonly controls: OrbitControls;
  readonly transformControls: TransformControls;

  private container: HTMLElement;
  private callbacks: VabCallbacks;
  private vessel: AssembledVessel | null = null;
  private ghostGroup: THREE.Group;

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };

  private placingDef: PartDefinition | null = null;
  private placingSymmetry: 1 | 2 | 3 | 4 = 1;
  private placingSymmetryMode: SymmetryMode = 'radial';
  private placementQuat = new THREE.Quaternion();
  private hoveredNode: AttachNodeHandle | null = null;
  private hoveredRadial: {
    parentUid: string;
    heightFrac: number;
    angle: number;
  } | null = null;

  private gizmoMode: VabGizmoMode = 'select';
  private activeBinding: PartTransformBinding | null = null;
  private gizmoDragging = false;
  private suppressNextClick = false;
  private shiftHeld = false;
  private active = true;

  constructor(container: HTMLElement, rendererDom: HTMLElement, callbacks: VabCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1320);
    this.scene.fog = new THREE.FogExp2(0x0c1320, 0.0022);

    this.camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.2,
      2000
    );
    this.camera.position.set(28, 12, 34);

    this.controls = new OrbitControls(this.camera, rendererDom);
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
    this.controls.minDistance = 6;
    this.controls.maxDistance = 190;
    this.controls.target.set(0, 0, 0);

    // KSP-style Offset & Rotation 3D Gizmos!
    this.transformControls = new TransformControls(this.camera, rendererDom);
    this.transformControls.setSpace('local');
    this.transformControls.setSize(0.95);
    this.scene.add(this.transformControls.getHelper());

    this.transformControls.addEventListener('dragging-changed', (event) => {
      const dragging = Boolean(event.value);
      this.gizmoDragging = dragging;
      this.controls.enabled = this.active && !dragging;
      if (dragging) {
        this.suppressNextClick = true;
      } else if (this.activeBinding) {
        const p = this.activeBinding.primary.position;
        const r = this.activeBinding.primary.rotation;
        this.callbacks.onTransformPart(
          this.activeBinding.uid,
          [p.x, p.y, p.z],
          [r.x, r.y, r.z],
          true
        );
      }
    });

    this.transformControls.addEventListener('objectChange', () => {
      if (!this.activeBinding) return;
      const p = this.activeBinding.primary.position;
      const r = this.activeBinding.primary.rotation;

      // When holding Shift in Rotate mode, snap absolute Euler angles to the nearest 5 degrees!
      if (this.shiftHeld && this.gizmoMode === 'rotate') {
        const snapRad = THREE.MathUtils.degToRad(5);
        r.set(
          Math.round(r.x / snapRad) * snapRad,
          Math.round(r.y / snapRad) * snapRad,
          Math.round(r.z / snapRad) * snapRad
        );
      }

      for (const m of this.activeBinding.mirrors) {
        if (this.activeBinding.symmetryMode === 'mirror') {
          m.position.set(p.x, p.y, -p.z);
          m.rotation.set(-r.x, -r.y, r.z);
        } else {
          m.position.copy(p);
          m.rotation.copy(r);
        }
      }
      this.callbacks.onTransformPart(
        this.activeBinding.uid,
        [p.x, p.y, p.z],
        [r.x, r.y, r.z],
        false
      );
    });

    const amb = new THREE.HemisphereLight(0x8ec5ff, 0x1a2233, 0.85);
    this.scene.add(amb);

    const keySun = new THREE.DirectionalLight(0xfff6e8, 2.2);
    keySun.position.set(45, 55, 38);
    this.scene.add(keySun);

    const rimCyan = new THREE.DirectionalLight(0x4cb8ff, 0.9);
    rimCyan.position.set(-45, -15, -35);
    this.scene.add(rimCyan);

    const grid = new THREE.GridHelper(120, 30, 0x265b8c, 0x122238);
    grid.position.y = -32;
    this.scene.add(grid);

    const gantryMat = new THREE.MeshBasicMaterial({
      color: 0x23517d,
      transparent: true,
      opacity: 0.25,
    });
    for (const gy of [-24, 0, 24]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(28, 0.08, 8, 64), gantryMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = gy;
      this.scene.add(ring);
    }

    this.ghostGroup = new THREE.Group();
    this.ghostGroup.visible = false;
    this.scene.add(this.ghostGroup);

    rendererDom.addEventListener('pointermove', this.onPointerMove);
    rendererDom.addEventListener('pointerdown', this.onPointerDown);
    rendererDom.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onWindowBlur);
  }

  private getPlacementEuler(): [number, number, number] {
    const e = new THREE.Euler().setFromQuaternion(this.placementQuat, 'XYZ');
    return [e.x, e.y, e.z];
  }

  private getPlacementEulerDeg(): [number, number, number] {
    const [rx, ry, rz] = this.getPlacementEuler();
    const norm = (rad: number) => {
      let d = Math.round(((rad * 180) / Math.PI) / 90) * 90;
      d = ((d % 360) + 360) % 360;
      return d > 180 ? d - 360 : d;
    };
    return [norm(rx), norm(ry), norm(rz)];
  }

  private rotatePlacement90(axis: 'x' | 'y' | 'z', sign: 1 | -1): void {
    const step = (Math.PI / 2) * sign;
    const axisVec =
      axis === 'x'
        ? new THREE.Vector3(1, 0, 0)
        : axis === 'y'
        ? new THREE.Vector3(0, 1, 0)
        : new THREE.Vector3(0, 0, 1);
    const dq = new THREE.Quaternion().setFromAxisAngle(axisVec, step);
    this.placementQuat.premultiply(dq).normalize();
    this.callbacks.onPlacementRotationChange(this.getPlacementEulerDeg());
    this.refreshGhostTransform();
  }

  private setShiftSnap(held: boolean): void {
    this.shiftHeld = held;
    this.transformControls.setRotationSnap(held ? THREE.MathUtils.degToRad(5) : null);
    const badge = document.getElementById('gizmo-snap-badge');
    if (badge) {
      badge.classList.toggle('hidden', !(held && this.active && this.gizmoMode === 'rotate'));
    }
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Shift') {
      this.setShiftSnap(true);
      return;
    }

    // KSP-style WASDQE 90-degree part rotation while placing a part in the VAB!
    if (this.active && this.placingDef) {
      const k = e.key.toLowerCase();
      if (k === 'w') {
        e.preventDefault();
        this.rotatePlacement90('x', 1);
      } else if (k === 's') {
        e.preventDefault();
        this.rotatePlacement90('x', -1);
      } else if (k === 'a') {
        e.preventDefault();
        this.rotatePlacement90('y', -1);
      } else if (k === 'd') {
        e.preventDefault();
        this.rotatePlacement90('y', 1);
      } else if (k === 'q') {
        e.preventDefault();
        this.rotatePlacement90('z', 1);
      } else if (k === 'e') {
        e.preventDefault();
        this.rotatePlacement90('z', -1);
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.placementQuat.identity();
        this.callbacks.onPlacementRotationChange([0, 0, 0]);
        this.refreshGhostTransform();
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    if (e.key === 'Shift') {
      this.setShiftSnap(false);
    }
  };

  private onWindowBlur = (): void => {
    this.setShiftSnap(false);
  };

  setActive(active: boolean): void {
    this.active = active;
    this.controls.enabled = active && !this.gizmoDragging;
    this.transformControls.enabled = active;
    if (!active) {
      this.transformControls.detach();
    }
  }

  setGizmoMode(mode: VabGizmoMode, selectedUid: string | null): void {
    this.gizmoMode = mode;
    this.syncGizmoAttachment(selectedUid);
    this.setShiftSnap(this.shiftHeld);
  }

  private syncGizmoAttachment(selectedUid: string | null): void {
    if (
      !this.active ||
      !this.vessel ||
      this.placingDef !== null ||
      this.gizmoMode === 'select' ||
      !selectedUid
    ) {
      this.activeBinding = null;
      this.transformControls.detach();
      return;
    }

    const binding = this.vessel.transformBindings.get(selectedUid);
    if (!binding) {
      this.activeBinding = null;
      this.transformControls.detach();
      return;
    }

    this.activeBinding = binding;
    this.transformControls.setMode(this.gizmoMode);
    this.transformControls.setTranslationSnap(null);
    this.transformControls.setRotationSnap(this.shiftHeld ? THREE.MathUtils.degToRad(5) : null);
    this.transformControls.attach(binding.primary);
  }

  setPlacementMode(
    def: PartDefinition | null,
    symmetry: 1 | 2 | 3 | 4,
    symmetryMode: SymmetryMode = 'radial'
  ): void {
    const changedDef = this.placingDef?.id !== def?.id;
    this.placingDef = def;
    this.placingSymmetry = symmetryMode === 'mirror' ? 2 : symmetry;
    this.placingSymmetryMode = symmetryMode;
    this.hoveredNode = null;
    this.hoveredRadial = null;
    if (changedDef || !def) {
      this.placementQuat.identity();
      this.callbacks.onPlacementRotationChange([0, 0, 0]);
    }
    if (def) {
      this.activeBinding = null;
      this.transformControls.detach();
    }
    this.rebuildGhostMesh();
  }

  private rebuildGhostMesh(): void {
    while (this.ghostGroup.children.length > 0) {
      this.ghostGroup.remove(this.ghostGroup.children[0]);
    }
    this.ghostGroup.visible = false;
    if (!this.placingDef) return;

    const isMirror =
      this.placingDef.attachMode !== 'inline' && this.placingSymmetryMode === 'mirror';
    const sym = this.placingDef.attachMode === 'inline' ? 1 : isMirror ? 2 : this.placingSymmetry;
    for (let k = 0; k < sym; k++) {
      const dummyInst = {
        uid: 'ghost',
        defId: this.placingDef.id,
        placement:
          this.placingDef.attachMode === 'radial' ? ('radial' as const) : ('stack' as const),
        symmetry: 1 as const,
        enabled: true,
      };
      const built = buildPartUnitMesh(this.placingDef, dummyInst, false, isMirror && k === 1);
      built.group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.material = new THREE.MeshBasicMaterial({
            color: 0x32e88a,
            transparent: true,
            opacity: 0.44,
            wireframe: false,
          });
        }
      });
      this.ghostGroup.add(built.group);
    }
  }

  private refreshGhostTransform(): void {
    if (!this.placingDef || !this.vessel) {
      this.ghostGroup.visible = false;
      return;
    }

    const placeEuler = this.getPlacementEuler();

    // 1. Snapped onto a Stack or Sideways Construction Node!
    if (this.hoveredNode) {
      const node = this.hoveredNode;
      this.ghostGroup.visible = true;
      this.ghostGroup.position.set(0, 0, 0);
      this.ghostGroup.quaternion.identity();

      const child0 = this.ghostGroup.children[0];
      if (!child0) return;
      this.ghostGroup.children.forEach((c, i) => (c.visible = i === 0));

      if (node.kind === 'side') {
        // Align part +Y straight outward along the sideways node, then apply WASDQE 90° rotation!
        const baseQ = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          node.worldDir
        );
        const halfOut = computeHalfExtentAlongLocalY(
          this.placingDef.diameter * 0.5,
          this.placingDef.height,
          placeEuler
        );
        child0.position.copy(node.worldPos).addScaledVector(node.worldDir, halfOut);
        child0.quaternion.copy(baseQ).multiply(this.placementQuat);
      } else {
        child0.position.copy(node.worldPos);
        child0.quaternion.copy(this.placementQuat);
      }
      return;
    }

    // 2. Snapped radially onto a parent module's hull (with 1x-4x symmetry + WASDQE 90° rotation!)
    if (this.hoveredRadial) {
      const parentFrame = this.vessel.partFrames.get(this.hoveredRadial.parentUid);
      if (!parentFrame) {
        this.ghostGroup.visible = false;
        return;
      }

      this.ghostGroup.visible = true;
      this.ghostGroup.position.set(0, 0, 0);
      this.ghostGroup.quaternion.identity();

      const isMirror = this.placingSymmetryMode === 'mirror';
      const sym = isMirror ? 2 : this.placingSymmetry;
      const isVert = this.placingDef.radialOrientation === 'vertical';
      const isTank = Boolean(this.placingDef.tank);
      const offsetR = isVert
        ? parentFrame.radius + this.placingDef.diameter * 0.5 + (isTank ? 0.18 : 0.05)
        : parentFrame.radius - 0.05;
      const localAttachY = (this.hoveredRadial.heightFrac - 0.5) * parentFrame.height;
      const placeE = new THREE.Euler().setFromQuaternion(this.placementQuat, 'XYZ');
      const mirrorPlaceQ = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(-placeE.x, -placeE.y, placeE.z, 'XYZ')
      );

      this.ghostGroup.children.forEach((child, k) => {
        child.visible = k < sym;
        const isMirroredCopy = isMirror && k === 1;
        const a = isMirroredCopy
          ? Math.PI - this.hoveredRadial!.angle
          : this.hoveredRadial!.angle + (k * Math.PI * 2) / sym;
        const localPos = new THREE.Vector3(Math.cos(a) * offsetR, localAttachY, Math.sin(a) * offsetR);
        child.position
          .copy(localPos)
          .applyQuaternion(parentFrame.quaternion)
          .add(parentFrame.position);
        const mountQ = parentFrame.quaternion
          .clone()
          .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a));
        child.quaternion.copy(mountQ).multiply(isMirroredCopy ? mirrorPlaceQ : this.placementQuat);
      });
      return;
    }

    this.ghostGroup.visible = false;
  }

  rebuildVessel(
    blueprint: SpacecraftBlueprint,
    options: {
      cutaway: boolean;
      selectedUid: string | null;
      showRadOverlay: boolean;
      showComOverlay: boolean;
      analysis: VesselAnalysis;
    }
  ): void {
    this.transformControls.detach();
    this.activeBinding = null;

    if (this.vessel) {
      this.scene.remove(this.vessel.root);
    }

    const showAttachNodes =
      this.placingDef !== null &&
      (this.placingDef.attachMode === 'inline' || this.placingDef.attachMode === 'both');

    this.vessel = buildVesselObject(blueprint, {
      cutaway: options.cutaway,
      selectedUid: options.selectedUid,
      showAttachNodes,
      showRadOverlay: options.showRadOverlay,
      showComOverlay: options.showComOverlay,
      enableReentryShaders: false,
      analysis: options.analysis,
    });
    this.scene.add(this.vessel.root);

    const gridObj = this.scene.children.find((c) => c instanceof THREE.GridHelper);
    if (gridObj) {
      gridObj.position.y = Math.min(-18, -this.vessel.totalHeightM / 2 - 7);
    }

    this.syncGizmoAttachment(options.selectedUid);
  }

  updateRadiatorPreview(tempK: number): void {
    if (this.vessel) {
      updateRadiatorMaterials(this.vessel.radiatorMaterials, tempK);
    }
  }

  frameVessel(): void {
    const h = this.vessel ? Math.max(16, this.vessel.totalHeightM) : 30;
    const dist = h * 1.18 + 16;
    this.controls.target.set(0, 1.5, 0);
    this.camera.position.set(dist * 0.72, dist * 0.24, dist * 0.82);
    this.controls.update();
  }

  resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  update(timeSec: number): void {
    if (!this.active) return;
    this.controls.update();

    if (this.vessel && this.vessel.attachNodes.length > 0) {
      const pulse = 1 + 0.12 * Math.sin(timeSec * 5.2);
      for (const n of this.vessel.attachNodes) {
        const isHovered = this.hoveredNode === n;
        const s = isHovered ? 1.42 : pulse;
        n.mesh.scale.setScalar(s);
        const mat = n.mesh.material as THREE.MeshBasicMaterial;
        mat.color.setHex(
          isHovered ? 0xffd166 : n.kind === 'side' ? 0x38d6ff : 0x32e88a
        );
      }
    }
  }

  private updatePointer(e: PointerEvent): void {
    const rect = this.container.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.active || !this.vessel || !this.placingDef || this.gizmoDragging) {
      this.ghostGroup.visible = false;
      return;
    }

    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    this.hoveredNode = null;
    this.hoveredRadial = null;

    // 1. Check stack + sideways construction nodes first if part supports node attachment
    if (this.placingDef.attachMode === 'inline' || this.placingDef.attachMode === 'both') {
      const nodeMeshes = this.vessel.attachNodes.map((n) => n.mesh);
      const hits = this.raycaster.intersectObjects(nodeMeshes, false);
      if (hits.length > 0) {
        this.hoveredNode = hits[0].object.userData.attachNodeHandle as AttachNodeHandle;
        this.refreshGhostTransform();
        return;
      }
    }

    // 2. Check radial hull attachment onto any stack OR sideways module!
    if (this.placingDef.attachMode === 'radial' || this.placingDef.attachMode === 'both') {
      const hits = this.raycaster.intersectObjects(this.vessel.stackHitMeshes, false);
      if (hits.length > 0) {
        const hit = hits[0];
        const parentUid = hit.object.userData.partUid as string | undefined;
        if (!parentUid) return;
        const parentFrame = this.vessel.partFrames.get(parentUid);
        if (!parentFrame) return;

        // Transform world hit point into parentFrame local coordinates (works on sideways modules too!)
        const localPt = hit.point
          .clone()
          .sub(parentFrame.position)
          .applyQuaternion(parentFrame.quaternion.clone().invert());

        const rawFrac = (localPt.y + parentFrame.height * 0.5) / Math.max(0.1, parentFrame.height);
        const heightFrac = Math.max(0.1, Math.min(0.9, rawFrac));
        const rawAngle = Math.atan2(localPt.z, localPt.x);
        const snapRad = Math.PI / 12;
        const angle = Math.round(rawAngle / snapRad) * snapRad;

        this.hoveredRadial = { parentUid, heightFrac, angle };
        this.refreshGhostTransform();
        return;
      }
    }

    this.ghostGroup.visible = false;
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (!this.active) return;
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (!this.active || e.button !== 0 || !this.vessel) return;
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    if (this.gizmoDragging || this.transformControls.axis !== null) {
      return;
    }

    const dist = Math.hypot(
      e.clientX - this.pointerDownPos.x,
      e.clientY - this.pointerDownPos.y
    );
    if (dist > 6) return;

    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);

    if (this.placingDef) {
      const placeRot = this.getPlacementEuler();
      let targetNode = this.hoveredNode;

      // Also raycast nodes directly on click in case cursor didn't move after entering placement mode
      if (!targetNode && this.placingDef.attachMode !== 'radial') {
        const nodeHits = this.raycaster.intersectObjects(
          this.vessel.attachNodes.map((n) => n.mesh),
          false
        );
        if (nodeHits.length > 0) {
          targetNode = nodeHits[0].object.userData.attachNodeHandle as AttachNodeHandle;
        }
      }

      if (targetNode) {
        if (targetNode.kind === 'side' && targetNode.parentUid && targetNode.attachLocalPos && targetNode.attachDir) {
          this.callbacks.onPlaceNodePart(
            this.placingDef.id,
            targetNode.parentUid,
            targetNode.attachLocalPos,
            targetNode.attachDir,
            placeRot
          );
          return;
        }
        if (targetNode.kind === 'stack' && targetNode.insertIndex !== undefined) {
          this.callbacks.onPlaceStackPart(this.placingDef.id, targetNode.insertIndex, placeRot);
          return;
        }
      }

      if (this.hoveredRadial !== null) {
        this.callbacks.onPlaceRadialPart(
          this.placingDef.id,
          this.hoveredRadial.parentUid,
          this.hoveredRadial.heightFrac,
          this.hoveredRadial.angle,
          placeRot
        );
        return;
      }
      return;
    }

    const hits = this.raycaster.intersectObjects(this.vessel.allPartMeshes, false);
    if (hits.length > 0) {
      const uid = hits[0].object.userData.partUid as string | undefined;
      if (uid) {
        this.callbacks.onSelectPart(uid);
        return;
      }
    }
    this.callbacks.onSelectPart(null);
  };
}
