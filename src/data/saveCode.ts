import { DEFAULT_HAB_CONFIG, PAINT_SCHEMES, PART_MAP, SHIELD_MATERIALS } from './parts';
import { nextUid } from './presets';
import {
  CustomHabitatConfig,
  PaintSchemeId,
  PartInstance,
  ShieldMaterial,
  SpacecraftBlueprint,
} from '../types';

const SAVE_CODE_PREFIX = 'HOW1:';

interface CompactPartV1 {
  /** Short local ID (index-based) for compact parentUid references */
  i: number;
  /** Part definition ID */
  d: string;
  /** Placement: omitted = 'stack', 'r' = 'radial', 'n' = 'node' */
  pl?: 'r' | 'n';
  /** Parent short ID (for radial / node parts) */
  p?: number;
  /** Radial height fraction (0..1) */
  rh?: number;
  /** Radial azimuth angle (rad) */
  ra?: number;
  /** Sideways node attach local pos [x,y,z] */
  al?: [number, number, number];
  /** Sideways node attach outward dir [x,y,z] */
  ad?: [number, number, number];
  /** Symmetry count (omitted = 1) */
  sy?: 1 | 2 | 3 | 4;
  /** Symmetry mode: omitted = 'radial', 'm' = bilateral 'mirror' */
  sm?: 'm';
  /** Enabled flag (omitted = true) */
  en?: 0;
  /** VASIMR mode (0..1) */
  vm?: number;
  /** Optional custom hull paint scheme */
  ps?: PaintSchemeId;
  /** Custom habitat config tuple: [floors, diameter, shieldingGcm2, shieldMaterial] */
  hc?: [number, number, number, ShieldMaterial];
  /** Gizmo offset [x,y,z] */
  o?: [number, number, number];
  /** Gizmo / placement Euler rotation [x,y,z] */
  rt?: [number, number, number];
}

interface CompactPayloadV1 {
  v: 1;
  n: string;
  s: CompactPartV1[];
  r: CompactPartV1[];
}

export type DecodeSaveCodeResult =
  | { ok: true; blueprint: SpacecraftBlueprint; partCount: number }
  | { ok: false; error: string };

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function isNonZeroVec3(v?: [number, number, number]): v is [number, number, number] {
  if (!v) return false;
  return Math.abs(v[0]) > 1e-4 || Math.abs(v[1]) > 1e-4 || Math.abs(v[2]) > 1e-4;
}

function fnv1a16(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return ((h >>> 16) ^ (h & 0xffff)).toString(16).padStart(4, '0');
}

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(b64url: string): string {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) b64 += '=';
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function sanitizeVec3(v: unknown): [number, number, number] | undefined {
  if (!Array.isArray(v) || v.length !== 3) return undefined;
  const x = Number(v[0]);
  const y = Number(v[1]);
  const z = Number(v[2]);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return undefined;
  return [x, y, z];
}

function sanitizeHabConfig(raw: unknown): CustomHabitatConfig {
  const validMats = Object.keys(SHIELD_MATERIALS) as ShieldMaterial[];
  if (Array.isArray(raw) && raw.length >= 4) {
    const mat = validMats.includes(raw[3] as ShieldMaterial)
      ? (raw[3] as ShieldMaterial)
      : DEFAULT_HAB_CONFIG.shieldMaterial;
    return {
      floors: Math.max(1, Math.min(8, Math.round(Number(raw[0]) || DEFAULT_HAB_CONFIG.floors))),
      diameter: Math.max(3, Math.min(12, Number(raw[1]) || DEFAULT_HAB_CONFIG.diameter)),
      shieldingGcm2: Math.max(0, Math.min(100, Number(raw[2]) ?? DEFAULT_HAB_CONFIG.shieldingGcm2)),
      shieldMaterial: mat,
    };
  }
  if (raw && typeof raw === 'object') {
    const o = raw as Record<string, unknown>;
    const mat = validMats.includes(o.shieldMaterial as ShieldMaterial)
      ? (o.shieldMaterial as ShieldMaterial)
      : DEFAULT_HAB_CONFIG.shieldMaterial;
    return {
      floors: Math.max(1, Math.min(8, Math.round(Number(o.floors) || DEFAULT_HAB_CONFIG.floors))),
      diameter: Math.max(3, Math.min(12, Number(o.diameter) || DEFAULT_HAB_CONFIG.diameter)),
      shieldingGcm2: Math.max(
        0,
        Math.min(100, Number(o.shieldingGcm2) ?? DEFAULT_HAB_CONFIG.shieldingGcm2)
      ),
      shieldMaterial: mat,
    };
  }
  return { ...DEFAULT_HAB_CONFIG };
}

function countBlueprintParts(bp: SpacecraftBlueprint): number {
  let count = 0;
  for (const p of bp.stack) count += p.symmetry || 1;
  for (const r of bp.radials) count += r.placement === 'node' ? 1 : r.symmetry || 1;
  return count;
}

/**
 * Encodes a SpacecraftBlueprint into a compact, shareable, checksum-verified HOW1 save code.
 */
export function encodeCraftSaveCode(bp: SpacecraftBlueprint): string {
  const uidToShort = new Map<string, number>();
  let nextId = 1;
  for (const p of bp.stack) uidToShort.set(p.uid, nextId++);
  for (const r of bp.radials) {
    if (!uidToShort.has(r.uid)) uidToShort.set(r.uid, nextId++);
  }

  const packPart = (inst: PartInstance): CompactPartV1 => {
    const out: CompactPartV1 = {
      i: uidToShort.get(inst.uid) ?? nextId++,
      d: inst.defId,
    };
    if (inst.placement === 'radial') out.pl = 'r';
    else if (inst.placement === 'node') out.pl = 'n';

    if (inst.parentUid && uidToShort.has(inst.parentUid)) {
      out.p = uidToShort.get(inst.parentUid);
    }
    if (inst.radialHeightFrac !== undefined && inst.placement === 'radial') {
      out.rh = round4(inst.radialHeightFrac);
    }
    if (inst.radialAngle !== undefined && inst.placement === 'radial') {
      out.ra = round4(inst.radialAngle);
    }
    if (inst.attachLocalPos && inst.placement === 'node') {
      out.al = [
        round4(inst.attachLocalPos[0]),
        round4(inst.attachLocalPos[1]),
        round4(inst.attachLocalPos[2]),
      ];
    }
    if (inst.attachDir && inst.placement === 'node') {
      out.ad = [round4(inst.attachDir[0]), round4(inst.attachDir[1]), round4(inst.attachDir[2])];
    }
    if (inst.symmetry && inst.symmetry !== 1) out.sy = inst.symmetry;
    if (inst.placement === 'radial' && inst.symmetryMode === 'mirror') out.sm = 'm';
    if (inst.enabled === false) out.en = 0;
    if (inst.vasimrMode !== undefined) out.vm = round4(inst.vasimrMode);
    if (inst.paintScheme && inst.paintScheme !== 'default') out.ps = inst.paintScheme;
    if (inst.habConfig) {
      out.hc = [
        inst.habConfig.floors,
        round4(inst.habConfig.diameter),
        round4(inst.habConfig.shieldingGcm2),
        inst.habConfig.shieldMaterial,
      ];
    }
    if (isNonZeroVec3(inst.offset)) {
      out.o = [round4(inst.offset[0]), round4(inst.offset[1]), round4(inst.offset[2])];
    }
    if (isNonZeroVec3(inst.rotation)) {
      out.rt = [round4(inst.rotation[0]), round4(inst.rotation[1]), round4(inst.rotation[2])];
    }
    return out;
  };

  const payload: CompactPayloadV1 = {
    v: 1,
    n: (bp.name || 'Untitled Spacecraft').slice(0, 80),
    s: bp.stack.map(packPart),
    r: bp.radials.map(packPart),
  };

  const json = JSON.stringify(payload);
  const b64 = utf8ToBase64Url(json);
  const checksum = fnv1a16(b64);
  return `${SAVE_CODE_PREFIX}${b64}.${checksum}`;
}

function validateRawBlueprintJson(raw: unknown): DecodeSaveCodeResult {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Blueprint JSON must be an object.' };
  }
  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.stack) || obj.stack.length === 0) {
    return { ok: false, error: 'Blueprint has no stack modules.' };
  }

  const name =
    typeof obj.name === 'string' && obj.name.trim().length > 0
      ? obj.name.trim().slice(0, 80)
      : 'Imported Spacecraft';

  const oldToNewUid = new Map<string, string>();
  const stack: PartInstance[] = [];
  for (const item of obj.stack) {
    if (!item || typeof item !== 'object') continue;
    const p = item as Record<string, unknown>;
    const defId = String(p.defId ?? '');
    const def = PART_MAP[defId];
    if (!def) {
      return { ok: false, error: `Unknown part ID in blueprint: "${defId}".` };
    }
    const uid = nextUid('imp');
    if (typeof p.uid === 'string') oldToNewUid.set(p.uid, uid);
    const inst: PartInstance = {
      uid,
      defId,
      placement: 'stack',
      symmetry: 1,
      enabled: p.enabled !== false,
    };
    if (def.customizableHabitat) inst.habConfig = sanitizeHabConfig(p.habConfig);
    if (typeof p.vasimrMode === 'number' && Number.isFinite(p.vasimrMode)) {
      inst.vasimrMode = Math.max(0, Math.min(1, p.vasimrMode));
    }
    if (typeof p.paintScheme === 'string' && p.paintScheme in PAINT_SCHEMES) {
      inst.paintScheme = p.paintScheme as PaintSchemeId;
    }
    const off = sanitizeVec3(p.offset);
    if (off) inst.offset = off;
    const rot = sanitizeVec3(p.rotation);
    if (rot) inst.rotation = rot;
    stack.push(inst);
  }

  if (stack.length === 0) {
    return { ok: false, error: 'Blueprint contains no valid stack parts.' };
  }

  const rawRadials = Array.isArray(obj.radials) ? obj.radials : [];
  // Pre-assign fresh UIDs for all radial/node items so multi-level node parentUid chains map cleanly
  const radialPreUids: string[] = [];
  for (const item of rawRadials) {
    const uid = nextUid('imp');
    radialPreUids.push(uid);
    if (item && typeof item === 'object') {
      const p = item as Record<string, unknown>;
      if (typeof p.uid === 'string') oldToNewUid.set(p.uid, uid);
    }
  }

  const radials: PartInstance[] = [];
  for (let idx = 0; idx < rawRadials.length; idx++) {
    const item = rawRadials[idx];
    if (!item || typeof item !== 'object') continue;
    const p = item as Record<string, unknown>;
    const defId = String(p.defId ?? '');
    const def = PART_MAP[defId];
    if (!def) {
      return { ok: false, error: `Unknown part ID in blueprint: "${defId}".` };
    }
    const placement = p.placement === 'node' ? 'node' : 'radial';
    const mappedParent =
      typeof p.parentUid === 'string' ? oldToNewUid.get(p.parentUid) : undefined;
    if (!mappedParent) continue;

    const symMode =
      placement === 'radial' && p.symmetryMode === 'mirror' ? ('mirror' as const) : undefined;
    const symRaw = Number(p.symmetry ?? 1);
    const sym = (
      placement === 'node' ? 1 : symMode === 'mirror' ? 2 : [1, 2, 3, 4].includes(symRaw) ? symRaw : 1
    ) as 1 | 2 | 3 | 4;

    const inst: PartInstance = {
      uid: radialPreUids[idx],
      defId,
      placement,
      parentUid: mappedParent,
      symmetry: sym,
      symmetryMode: symMode,
      enabled: p.enabled !== false,
    };
    if (placement === 'radial') {
      inst.radialHeightFrac = Math.max(0, Math.min(1, Number(p.radialHeightFrac ?? 0.5)));
      inst.radialAngle = Number.isFinite(Number(p.radialAngle)) ? Number(p.radialAngle) : 0;
    } else {
      inst.attachLocalPos = sanitizeVec3(p.attachLocalPos) ?? [def.diameter * 0.5, 0, 0];
      inst.attachDir = sanitizeVec3(p.attachDir) ?? [1, 0, 0];
    }
    if (def.customizableHabitat) inst.habConfig = sanitizeHabConfig(p.habConfig);
    if (typeof p.vasimrMode === 'number' && Number.isFinite(p.vasimrMode)) {
      inst.vasimrMode = Math.max(0, Math.min(1, p.vasimrMode));
    }
    if (typeof p.paintScheme === 'string' && p.paintScheme in PAINT_SCHEMES) {
      inst.paintScheme = p.paintScheme as PaintSchemeId;
    }
    const off = sanitizeVec3(p.offset);
    if (off) inst.offset = off;
    const rot = sanitizeVec3(p.rotation);
    if (rot) inst.rotation = rot;
    radials.push(inst);
  }

  const bp: SpacecraftBlueprint = { name, stack, radials };
  return { ok: true, blueprint: bp, partCount: countBlueprintParts(bp) };
}

/**
 * Decodes and validates either a compact HOW1:... save code or a raw JSON craft blueprint.
 */
export function decodeCraftSaveCode(rawInput: string): DecodeSaveCodeResult {
  const cleaned = rawInput.trim().replace(/^["'`]+|["'`]+$/g, '');
  if (!cleaned) {
    return { ok: false, error: 'Paste a HOW1:... save code or JSON blueprint.' };
  }

  // Fallback support: allow pasting raw JSON blueprints exported via "Download .json"
  if (cleaned.startsWith('{')) {
    try {
      const parsed = JSON.parse(cleaned) as unknown;
      return validateRawBlueprintJson(parsed);
    } catch {
      return { ok: false, error: 'Invalid JSON syntax.' };
    }
  }

  // Strip accidental line wraps or spaces inside copied HOW1 save codes
  const compact = cleaned.replace(/\s+/g, '');
  if (!compact.startsWith(SAVE_CODE_PREFIX)) {
    return {
      ok: false,
      error: `Save code must start with "${SAVE_CODE_PREFIX}" (or be valid craft JSON).`,
    };
  }

  const body = compact.slice(SAVE_CODE_PREFIX.length);
  const dotIdx = body.lastIndexOf('.');
  if (dotIdx <= 0 || dotIdx >= body.length - 1) {
    return { ok: false, error: 'Save code is incomplete or missing its verification checksum.' };
  }

  const b64 = body.slice(0, dotIdx);
  const givenSum = body.slice(dotIdx + 1).toLowerCase();
  const expectedSum = fnv1a16(b64);
  if (givenSum !== expectedSum) {
    return {
      ok: false,
      error: 'Save code checksum mismatch — part of the code may have been cut off or edited.',
    };
  }

  let payload: CompactPayloadV1;
  try {
    const jsonStr = base64UrlToUtf8(b64);
    payload = JSON.parse(jsonStr) as CompactPayloadV1;
  } catch {
    return { ok: false, error: 'Save code could not be decoded.' };
  }

  if (!payload || payload.v !== 1 || !Array.isArray(payload.s) || payload.s.length === 0) {
    return { ok: false, error: 'Unsupported or empty save code payload.' };
  }

  const shortToUid = new Map<number, string>();
  const allRaw = [...payload.s, ...(Array.isArray(payload.r) ? payload.r : [])];
  for (const item of allRaw) {
    if (item && typeof item.i === 'number') {
      shortToUid.set(item.i, nextUid('imp'));
    }
  }

  const stack: PartInstance[] = [];
  for (const item of payload.s) {
    const def = PART_MAP[item.d];
    if (!def) {
      return { ok: false, error: `Unknown part ID "${item.d}" in save code.` };
    }
    const uid = shortToUid.get(item.i) ?? nextUid('imp');
    const inst: PartInstance = {
      uid,
      defId: item.d,
      placement: 'stack',
      symmetry: 1,
      enabled: item.en !== 0,
    };
    if (def.customizableHabitat) inst.habConfig = sanitizeHabConfig(item.hc);
    if (typeof item.vm === 'number' && Number.isFinite(item.vm)) {
      inst.vasimrMode = Math.max(0, Math.min(1, item.vm));
    }
    if (typeof item.ps === 'string' && item.ps in PAINT_SCHEMES) {
      inst.paintScheme = item.ps as PaintSchemeId;
    }
    const off = sanitizeVec3(item.o);
    if (off) inst.offset = off;
    const rot = sanitizeVec3(item.rt);
    if (rot) inst.rotation = rot;
    stack.push(inst);
  }

  const radials: PartInstance[] = [];
  for (const item of Array.isArray(payload.r) ? payload.r : []) {
    const def = PART_MAP[item.d];
    if (!def) {
      return { ok: false, error: `Unknown part ID "${item.d}" in save code.` };
    }
    const parentUid = item.p !== undefined ? shortToUid.get(item.p) : undefined;
    if (!parentUid) continue;
    const uid = shortToUid.get(item.i) ?? nextUid('imp');
    const placement = item.pl === 'n' ? 'node' : 'radial';
    const symMode =
      placement === 'radial' && item.sm === 'm' ? ('mirror' as const) : undefined;
    const sym = (
      placement === 'node'
        ? 1
        : symMode === 'mirror'
        ? 2
        : [1, 2, 3, 4].includes(item.sy ?? 1)
        ? item.sy ?? 1
        : 1
    ) as 1 | 2 | 3 | 4;

    const inst: PartInstance = {
      uid,
      defId: item.d,
      placement,
      parentUid,
      symmetry: sym,
      symmetryMode: symMode,
      enabled: item.en !== 0,
    };
    if (placement === 'radial') {
      inst.radialHeightFrac = Math.max(0, Math.min(1, Number(item.rh ?? 0.5)));
      inst.radialAngle = Number.isFinite(Number(item.ra)) ? Number(item.ra) : 0;
    } else {
      inst.attachLocalPos = sanitizeVec3(item.al) ?? [def.diameter * 0.5, 0, 0];
      inst.attachDir = sanitizeVec3(item.ad) ?? [1, 0, 0];
    }
    if (def.customizableHabitat) inst.habConfig = sanitizeHabConfig(item.hc);
    if (typeof item.vm === 'number' && Number.isFinite(item.vm)) {
      inst.vasimrMode = Math.max(0, Math.min(1, item.vm));
    }
    if (typeof item.ps === 'string' && item.ps in PAINT_SCHEMES) {
      inst.paintScheme = item.ps as PaintSchemeId;
    }
    const off = sanitizeVec3(item.o);
    if (off) inst.offset = off;
    const rot = sanitizeVec3(item.rt);
    if (rot) inst.rotation = rot;
    radials.push(inst);
  }

  const bp: SpacecraftBlueprint = {
    name:
      typeof payload.n === 'string' && payload.n.trim().length > 0
        ? payload.n.trim().slice(0, 80)
        : 'Imported Spacecraft',
    stack,
    radials,
  };
  return { ok: true, blueprint: bp, partCount: countBlueprintParts(bp) };
}
