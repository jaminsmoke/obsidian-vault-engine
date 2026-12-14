import { t } from "../../../../../../core/i18n";
import type { FamilyDefinition, NodeDefinition } from "../../definition";
import { familyPalette, typePalette } from "../../node-palette";
import type { VaultNode } from "../../types";
import { callNode } from "../call";
import { vaultSpec, type VaultGroup, type VaultOp, type VaultPinDecl, type VaultPinKey } from "./ops";

/** Icono Lucide de cada subgrupo de Vault (paleta y Details). */
export const vaultGroupIcons: Record<VaultGroup, string> = {
  cascade: "waypoints",
  browse: "files",
  climb: "arrow-up",
  find: "search",
  read: "file-text",
  workflow: "workflow",
  write: "file-pen",
};

export function vaultGroupLabel(group: VaultGroup): string {
  return t(`wf.vault.group.${group}`);
}

export function vaultOpTitle(op: VaultOp): string {
  return t(`wf.vault.op.${op}`);
}

export function vaultOpHelp(op: VaultOp): string {
  return t(`wf.vault.help.${op}`);
}

/** Etiqueta de un pin: el nombre del campo o `wf.vault.pin.<key>`. */
export function vaultPinLabel(pin: VaultPinDecl): string {
  return pin.label ?? t(`wf.vault.pin.${pin.key as VaultPinKey}`);
}

/** Clave del icono de cabecera del editor según el subgrupo. */
export function vaultGlyph(node: Pick<VaultNode, "op">): string {
  return `vault-${vaultSpec(node.op).group}`;
}

/** YAML inicial. Las operaciones con ajuste obligatorio llevan un ejemplo. */
function body(op: VaultOp): string[] {
  const lines = [`op: ${op}`];
  if (op === "get-zone") lines.push("name: Público");
  if (op === "get-subvault") lines.push("subvault: documental");
  return lines;
}

/**
 * Familia Vault (P261): un solo tipo `vault`, puro en la navegación; la
 * operación (`op`) se elige en la paleta como los subtipos de Evento.
 */
const vault: NodeDefinition = {
  type: "vault", family: "vault", icon: "folder-tree", glyph: "vault", accent: typePalette.vault.accent, prefix: "boveda",
  get title() { return t("wf.node.vault.title"); },
  get help() { return t("wf.node.vault.help"); },
  size: { width: 260, height: 150 },
  body: (creation) => body(creation.vaultOp ?? "get-project"),
};

export const vaultFamily: FamilyDefinition = {
  id: "vault",
  get label() { return t("wf.family.vault"); },
  ...familyPalette.vault,
  nodes: [vault, callNode],
};
