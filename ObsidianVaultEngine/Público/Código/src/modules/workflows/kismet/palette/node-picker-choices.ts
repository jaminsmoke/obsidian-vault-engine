import { t } from "../../../../core/i18n";
import { eventKindList, eventKinds } from "../nodes/families/event/presentation";
import { nodeFamilies, nodeLibrary, type NodeDefinition, type NodeFamily } from "../nodes/library";
import { providerFor } from "../nodes/providers/registry";
import { providerHost } from "../nodes/providers/host";
import type { ProviderHost } from "../nodes/providers/types";

/** Host que se usa al construir el selector; el editor lo fija al abrir la paleta. */
let host: ProviderHost = { composioReady: true, dataview: true, templater: true };

/** Fija el host real (plugins activos, catálogo) para avisar de proveedores sin conexión. */
export function setProviderHost(plugin: Parameters<typeof providerHost>[0]): void {
  host = providerHost(plugin);
}

function activeProviderHost(): ProviderHost {
  return host;
}
import { dataGroupIcons, dataGroupLabel, dataOpHelp, dataOpTitle } from "../nodes/families/data";
import { dataOpList, dataSpec, type DataOp } from "../nodes/families/data/ops";
import { vaultGroupIcons, vaultGroupLabel, vaultOpHelp, vaultOpTitle } from "../nodes/families/vault";
import { vaultOpList, vaultSpec, type VaultOp } from "../nodes/families/vault/ops";
import type { EventKind } from "../nodes/types";

type FirstStepKind = "family" | "type";

export type FirstStepChoice = {
  kind: FirstStepKind;
  family: NodeFamily;
  definition?: NodeDefinition;
  /** Subtipo de Evento ya elegido: el nodo se crea con `event: <kind>`. */
  event?: EventKind;
  /** Operación de Datos ya elegida: el nodo se crea con `op: <op>` (P258). */
  data?: DataOp;
  /** Operación de Vault ya elegida: el nodo se crea con `op: <op>` (P261). */
  vault?: VaultOp;
  title: string;
  detail: string;
  icon: string;
  /** Texto completo para fuzzy (nombre, familia, destino, resumen). */
  searchText: string;
  /** Proveedor no disponible: motivo ya traducido (P269). */
  unavailable?: string;
};

const familyIcons: Record<NodeFamily, string> = {
  event: "zap",
  variable: "variable",
  vault: "folder-tree",
  data: "binary",
  control: "git-branch",
  output: "list-tree",
  http: "globe",
  mcp: "server",
  composio: "plug",
  dataview: "database",
  templater: "file-plus",
};

function familyOrder(): NodeFamily[] {
  return Object.keys(nodeFamilies) as NodeFamily[];
}

/** Motivo traducido si la familia es de un proveedor no disponible (P269). */
function providerUnavailable(family: NodeFamily): string | undefined {
  const provider = providerFor(family);
  if (!provider) return undefined;
  const status = provider.availability(activeProviderHost());
  return status.available || !status.reason ? undefined : t(status.reason as Parameters<typeof t>[0]);
}

/** Entradas del primer paso: familias + todos los tipos (búsqueda global). */
export function buildFirstStepChoices(): FirstStepChoice[] {
  const families: FirstStepChoice[] = familyOrder().map((family) => {
    const defs = Object.values(nodeLibrary).filter((d) => d.family === family);
    const titles = defs.map((d) => d.title).join(" · ");
    const label = nodeFamilies[family].label;
    const unavailable = providerUnavailable(family);
    return {
      kind: "family",
      family,
      title: label,
      detail: unavailable ?? titles,
      icon: familyIcons[family],
      searchText: `${label} ${titles} ${family}`,
      ...(unavailable ? { unavailable } : {}),
    };
  });

  const types: FirstStepChoice[] = Object.values(nodeLibrary).flatMap((definition) => typeChoices(definition));

  return [...families, ...types];
}

/**
 * Un tipo como opción del selector. Evento se abre en sus subtipos
 * («Evento · Intervalo»…), cada uno ya configurado con su `event` (P244).
 */
function typeChoices(definition: NodeDefinition): FirstStepChoice[] {
  const familyLabel = nodeFamilies[definition.family].label;
  if (definition.type === "event") {
    return eventKindList.map((event) => {
      const subtype = eventKinds[event];
      return {
        kind: "type" as const,
        family: definition.family,
        definition,
        event,
        title: `${familyLabel} · ${subtype.title}`,
        detail: subtype.help,
        icon: subtype.icon,
        searchText: `${subtype.title} ${familyLabel} ${definition.title} ${event} ${subtype.help}`,
      };
    });
  }
  if (definition.type === "data") {
    return dataOpList.map((op) => {
      const group = dataGroupLabel(dataSpec(op).group);
      const title = dataOpTitle(op);
      const help = dataOpHelp(op);
      return {
        kind: "type" as const,
        family: definition.family,
        definition,
        data: op,
        title: `${familyLabel} · ${title}`,
        detail: `${group} · ${help}`,
        icon: dataGroupIcons[dataSpec(op).group],
        searchText: `${title} ${group} ${familyLabel} ${op} ${help}`,
      };
    });
  }
  if (definition.type === "vault") {
    return vaultOpList.map((op) => {
      const group = vaultGroupLabel(vaultSpec(op).group);
      const title = vaultOpTitle(op);
      const help = vaultOpHelp(op);
      return {
        kind: "type" as const,
        family: definition.family,
        definition,
        vault: op,
        title: `${familyLabel} · ${title}`,
        detail: `${group} · ${help}`,
        icon: vaultGroupIcons[vaultSpec(op).group],
        searchText: `${title} ${group} ${familyLabel} ${op} ${help}`,
      };
    });
  }
  return [{
    kind: "type",
    family: definition.family,
    definition,
    title: definition.title,
    detail: `${familyLabel} · ${definition.help}`,
    icon: definition.icon,
    searchText: `${definition.title} ${familyLabel} ${definition.family} ${definition.type} ${definition.help}`,
  }];
}

/** Tipos de una familia (segundo paso); en Evento, sus subtipos. */
export function buildFamilyTypeChoices(family: NodeFamily): FirstStepChoice[] {
  const unavailable = providerUnavailable(family);
  return Object.values(nodeLibrary)
    .filter((definition) => definition.family === family)
    .flatMap((definition) => typeChoices(definition))
    .map((choice) => (unavailable ? { ...choice, unavailable } : choice));
}

/** Filtra por subcadena (case-insensitive) sobre searchText; para tests sin FuzzySuggestModal. */
export function filterFirstStepChoices(
  choices: FirstStepChoice[],
  query: string,
): FirstStepChoice[] {
  const q = query.trim().toLowerCase();
  if (!q) return choices;
  return choices.filter((choice) => choice.searchText.toLowerCase().includes(q));
}
