import { t } from "../../../../../core/i18n";
import { ALL_VAULT_TYPES, subvaultTypeDisplay, ZONE_FOLDER, type VaultType } from "../../../../vault-system";
import { vaultGroupLabel, vaultOpHelp, vaultOpTitle, vaultPinLabel } from "../../nodes/families/vault";
import { vaultSpec, type VaultSetting } from "../../nodes/families/vault/ops";
import { formatPinType } from "../../nodes/pin-types";
import type { VaultNode } from "../../nodes/types";
import { codeControl, selectControl, textControl, toggleControl } from "../ui/controls";
import { detailInfo } from "../ui/row";
import { detailSection } from "../ui/section";
import { sectionKey, type PropertyContext } from "./context";
import { hint, property } from "./field";

const label = (setting: VaultSetting) => t(`wf.vault.setting.${setting}`);

function zoneChoices(context: PropertyContext): string[] {
  const zones = context.plugin.projectVault?.protocol.zones;
  return [zones?.private ?? ZONE_FOLDER.private, zones?.public ?? ZONE_FOLDER.public];
}

function settingRow(parent: HTMLElement, context: PropertyContext, node: VaultNode, setting: VaultSetting): void {
  const required = vaultSpec(node.op).required?.includes(setting) ?? false;
  switch (setting) {
    case "name": {
      const choices = zoneChoices(context);
      const current = node.name && choices.includes(node.name) ? node.name : choices[0] ?? ZONE_FOLDER.public;
      property(parent, context, {
        key: "name", label: label("name"), noReset: required,
        control: (cell, commit) => selectControl(cell, {
          value: node.name ?? current, onCommit: commit, choices: choices.map((name) => [name, name] as const),
        }),
      });
      return;
    }
    case "subvault":
      property<VaultType>(parent, context, {
        key: "subvault", label: label("subvault"), noReset: required,
        control: (cell, commit) => selectControl(cell, {
          value: node.subvault ?? "documental", onCommit: commit,
          choices: ALL_VAULT_TYPES.map((type) => [type, subvaultTypeDisplay(type)] as const),
        }),
      });
      return;
    case "pattern":
    case "extension":
      property(parent, context, {
        key: setting, label: label(setting), help: setting === "pattern" ? t("wf.vault.setting.patternHelp") : undefined,
        control: (cell, commit) => textControl(cell, { value: node[setting] ?? "", onCommit: commit }),
        toYaml: (value) => value.trim() || undefined,
      });
      return;
    case "recursive":
      property(parent, context, {
        key: "recursive", label: label("recursive"),
        control: (cell, commit) => toggleControl(cell, { value: node.recursive === true, onCommit: commit }),
        toYaml: (value) => value ? true : undefined,
      });
      return;
    case "overwrite":
      property(parent, context, {
        key: "overwrite", label: label("overwrite"),
        control: (cell, commit) => toggleControl(cell, { value: node.overwrite === true, onCommit: commit }),
        toYaml: (value) => value ? true : undefined,
      });
      return;
    case "confirm":
      property(parent, context, {
        key: "confirm", label: label("confirm"), help: t("wf.vault.setting.confirmHelp"),
        control: (cell, commit) => toggleControl(cell, { value: node.confirm !== false, onCommit: commit }),
        toYaml: (value) => value ? undefined : false,
      });
      if (node.confirm === false) hint(parent, t("wf.vault.deleteBypass"));
      return;
    default: {
      const _exhaustive: never = setting;
      throw new Error(_exhaustive);
    }
  }
}

/** Familia Vault (P261): la operación es fija; aquí se editan sus ajustes y los pines sin cable. */
export function vaultProperties(parent: HTMLElement, context: PropertyContext): void {
  const { node } = context;
  if (node.type !== "vault") return;
  const spec = vaultSpec(node.op);
  const section = detailSection(parent, { key: sectionKey(context, "vault"), title: t("wf.details.section.vaultOp"), memory: context.memory });
  detailInfo(section.body, {
    key: "op", label: t("wf.details.vaultOperation"),
    text: `${vaultOpTitle(node.op)} · ${vaultGroupLabel(spec.group)}`,
  });
  for (const setting of spec.settings) settingRow(section.body, context, node, setting);
  hint(section.body, vaultOpHelp(node.op));
  const inputs = spec.inputs(node).filter((pin) => pin.type.name !== "Project");
  if (!inputs.length) return;
  const values = detailSection(parent, {
    key: sectionKey(context, "vault-values"), title: t("wf.details.section.vaultValues"), memory: context.memory,
  });
  const wired = new Set(context.draft.graph.data.filter((edge) => edge.to === node.id).map((edge) => edge.toPin));
  for (const pin of inputs) {
    const current = node.values?.[pin.key];
    property(values.body, context, {
      key: `values.${pin.key}`, label: `${vaultPinLabel(pin)} (${formatPinType(pin.type)})`, noReset: true,
      control: (cell, commit) => codeControl(cell, {
        value: typeof current === "string" ? current : current === undefined ? "" : context.stringifyYaml(current).trimEnd(),
        rows: 1, onCommit: commit,
      }),
      toYaml: (text) => text.trim() || undefined,
    });
    if (wired.has(pin.key)) values.body.lastElementChild?.classList.add("is-wired");
  }
  hint(values.body, t("wf.details.vaultValuesHelp"));
}
