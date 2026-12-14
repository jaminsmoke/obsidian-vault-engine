import { t } from "../../../../../core/i18n";
import { providerPresentation } from "../../nodes/providers/presentation";
import type { ProviderNode } from "../../nodes/types";

/**
 * Campos del nodo de proveedor (P272). El proveedor dice cuáles son; si no los
 * declara, se muestran las claves guardadas en `values`.
 */
export function providerProperties(parent: HTMLElement, node: ProviderNode): void {
  const presentation = providerPresentation(node);
  const box = parent.createDiv({ cls: "ve-details-provider" });
  box.createDiv({
    cls: "ve-details-provider-title",
    text: presentation?.title ?? `${node.provider}/${node.op}`,
  });
  const fields = presentation?.fields
    ?? Object.keys(node.values ?? {}).map((key) => ({ key, label: key }));
  if (!fields.length) {
    box.createDiv({ cls: "ve-details-provider-empty", text: t("wf.details.providerEmpty") });
    return;
  }
  for (const field of fields) {
    const value = node.values?.[field.key];
    const row = box.createDiv({ cls: "ve-details-provider-row" });
    row.createSpan({ cls: "ve-details-provider-label", text: field.label });
    row.createSpan({
      cls: "ve-details-provider-value",
      text: value === undefined ? "-" : typeof value === "string" ? value : JSON.stringify(value),
    });
  }
}
