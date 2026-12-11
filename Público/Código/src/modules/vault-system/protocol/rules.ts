import type { MessageKey } from "../../../core/i18n/en";
import type { VaultTreeRole } from "../model/tree";
import type {
  OptionalVaultRules,
  ProjectVaultSnapshot,
  PublicAccess,
  VaultType,
  VaultZone,
} from "../model/types";

/** Hecho de protocolo fijo (solo lectura en el panel). */
export type ProtocolFact = {
  id: string;
  messageKey: MessageKey;
  /** Valor concreto del nodo que el panel muestra junto a la explicación (P196). */
  value?: string;
};

/** Capa de opcionales en la cascada project → zone → subvault. */
export type RuleLayer = {
  scope: VaultTreeRole;
  rules: OptionalVaultRules;
};

/** Resultado resuelto: valor efectivo + de dónde viene. */
export type ResolvedOptionalField<T> = {
  value: T | undefined;
  source: VaultTreeRole | undefined;
};

export type ResolvedOptionalRules = {
  title: ResolvedOptionalField<string>;
  publicAccess: ResolvedOptionalField<PublicAccess>;
};

/**
 * Cascada de opcionales: si coinciden / solo un nivel define → hereda;
 * si difieren → gana el más específico (último en `layers`).
 * `layers` debe ir de general a específico (project → zone → subvault).
 */
export function resolveOptionalRules(layers: readonly RuleLayer[]): ResolvedOptionalRules {
  return {
    title: resolveField(layers, (rules) => rules.title),
    publicAccess: resolveField(layers, (rules) => rules.publicAccess),
  };
}

function resolveField<T>(
  layers: readonly RuleLayer[],
  pick: (rules: OptionalVaultRules) => T | undefined,
): ResolvedOptionalField<T> {
  let value: T | undefined;
  let source: VaultTreeRole | undefined;
  for (const layer of layers) {
    const next = pick(layer.rules);
    if (next === undefined) continue;
    value = next;
    source = layer.scope;
  }
  return { value, source };
}

/** True si publicAccess es legal en este nodo tipado. */
export function allowsPublicAccessRule(zone: VaultZone, type: VaultType): boolean {
  return zone === "private" && type === "logica";
}

/**
 * Clamp de opcionales contra invariantes de protocolo.
 * Descarta claves ilegales (p. ej. publicAccess fuera de Lógica privada).
 */
export function clampOptionalRules(
  rules: OptionalVaultRules,
  context: { zone?: VaultZone; type?: VaultType },
): OptionalVaultRules {
  const out: OptionalVaultRules = {};
  if (rules.title !== undefined && rules.title.trim()) {
    out.title = rules.title.trim();
  }
  if (
    rules.publicAccess !== undefined &&
    context.zone !== undefined &&
    context.type !== undefined &&
    allowsPublicAccessRule(context.zone, context.type)
  ) {
    out.publicAccess = rules.publicAccess;
  }
  return out;
}

/** Capas opcionales del snapshot para un nodo concreto. */
export function optionalLayersForTarget(
  snapshot: ProjectVaultSnapshot,
  target:
    | { kind: "project" }
    | { kind: "zone"; zone: VaultZone }
    | { kind: "subvault"; path: string },
): RuleLayer[] {
  const projectRules: OptionalVaultRules = {
    ...(snapshot.protocol.rules ?? {}),
    title: snapshot.protocol.title,
  };
  const layers: RuleLayer[] = [{ scope: "project", rules: projectRules }];

  if (target.kind === "project") return layers;

  if (target.kind === "zone") {
    const zoneRules = snapshot.protocol.zoneRules?.[target.zone] ?? {};
    layers.push({ scope: "zone", rules: { ...zoneRules } });
    return layers;
  }

  const sub = snapshot.subvaults.find((entry) => entry.path === target.path);
  if (!sub) return layers;
  const zoneRules = snapshot.protocol.zoneRules?.[sub.protocol.zone] ?? {};
  layers.push({ scope: "zone", rules: { ...zoneRules } });
  const subRules: OptionalVaultRules = {
    ...(sub.protocol.rules ?? {}),
    title: sub.protocol.title,
    ...(sub.protocol.publicAccess !== undefined
      ? { publicAccess: sub.protocol.publicAccess }
      : {}),
  };
  layers.push({ scope: "subvault", rules: subRules });
  return layers;
}

/** Hechos de protocolo fijos según el nodo, con el valor concreto (P196). */
export function protocolFactsFor(
  target:
    | { kind: "project"; id: string; zones?: { private: string; public: string } }
    | { kind: "zone"; zone: VaultZone; path?: string }
    | { kind: "subvault"; type: VaultType; zone: VaultZone; path?: string },
): ProtocolFact[] {
  switch (target.kind) {
    case "project": {
      const zones = target.zones
        ? `${target.zones.private}, ${target.zones.public}`
        : undefined;
      return [
        { id: "project-id", messageKey: "vs.protocol.projectId", value: target.id },
        { id: "project-zones", messageKey: "vs.protocol.projectZones", value: zones },
      ];
    }
    case "zone":
      if (target.zone === "private") {
        return [
          { id: "private-local", messageKey: "vs.protocol.privateLocalOk", value: target.path },
          { id: "private-no-remote", messageKey: "vs.protocol.privateNoRemote" },
          { id: "private-no-publish", messageKey: "vs.protocol.privateNoPublish" },
        ];
      }
      return [
        {
          id: "public-publishable",
          messageKey: "vs.protocol.publicPublishable",
          value: target.path,
        },
      ];
    case "subvault": {
      const facts: ProtocolFact[] = [
        { id: "subvault-type", messageKey: "vs.protocol.subvaultType", value: target.type },
        { id: "subvault-zone", messageKey: "vs.protocol.subvaultZone", value: target.zone },
      ];
      if (target.zone === "private") {
        facts.push({
          id: "private-no-remote",
          messageKey: "vs.protocol.privateNoRemote",
          value: target.path,
        });
      }
      return facts;
    }
    default: {
      const _exhaustive: never = target;
      return _exhaustive;
    }
  }
}

/** Parsea un bloque `rules` / `zoneRules.*` tolerante (ignora claves desconocidas). */
export function parseOptionalVaultRules(raw: unknown): OptionalVaultRules | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const record = raw as Record<string, unknown>;
  const out: OptionalVaultRules = {};
  if (typeof record.title === "string" && record.title.trim()) {
    out.title = record.title.trim();
  }
  if (record.publicAccess === "deny" || record.publicAccess === "allow") {
    out.publicAccess = record.publicAccess;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}
