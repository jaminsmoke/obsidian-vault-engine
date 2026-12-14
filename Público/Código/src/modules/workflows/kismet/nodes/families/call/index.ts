import { t } from "../../../../../../core/i18n";
import type { NodeDefinition } from "../../definition";
import { typePalette } from "../../node-palette";

const call: NodeDefinition = {
  type: "call", family: "vault", icon: "workflow", glyph: "call", accent: typePalette.call.accent, prefix: "llamar",
  get title() { return t("wf.node.call.title"); },
  get help() { return t("wf.node.call.help"); },
  size: { width: 340, height: 200 },
  body: ({ workflow }) => {
    if (!workflow) throw new Error(t("wf.chooseWorkflow"));
    return [`workflow: ${workflow}`, "with: {}"];
  },
};

/** Ejecutar workflow vive en Vault; los proveedores viven en `nodes/providers` (P269). */
export const callNode = call;
