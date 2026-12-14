import { t } from "../../../core/i18n";
import { openWorkflowFence } from "../shared/fence";
import { WORKFLOW_FORMAT_VERSION, serializeWorkflowDocument } from "../kismet/document/format";
import { nodeFamilies, nodeLibrary } from "../kismet/nodes/library";

export type WorkflowTemplateId = "blank" | "read-list" | "branch" | "event-return";

export type WorkflowTemplateChoice = {
  id: WorkflowTemplateId;
  title: string;
  detail: string;
  icon: string;
};

function card(
  fileId: string,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
  ...lines: string[]
) {
  return {
    id: fileId,
    type: "text",
    x,
    y,
    width,
    height,
    color,
    text: openWorkflowFence(...lines),
  };
}

function edge(id: string, from: string, to: string, label?: string) {
  return {
    id,
    fromNode: from,
    fromSide: "right",
    toNode: to,
    toSide: "left",
    toEnd: "arrow",
    ...(label ? { label } : {}),
  };
}

/** Catálogo de plantillas al crear un `.workflow`. */
export function workflowTemplateChoices(): WorkflowTemplateChoice[] {
  return [
    {
      id: "blank",
      title: t("wf.template.blank"),
      detail: t("wf.template.blankHelp"),
      icon: "file",
    },
    {
      id: "read-list",
      title: t("wf.template.readList"),
      detail: t("wf.template.readListHelp"),
      icon: nodeLibrary.dataview.icon,
    },
    {
      id: "branch",
      title: t("wf.template.branch"),
      detail: t("wf.template.branchHelp"),
      icon: nodeLibrary.if.icon,
    },
    {
      id: "event-return",
      title: t("wf.template.eventReturn"),
      detail: t("wf.template.eventReturnHelp"),
      icon: nodeLibrary.return.icon,
    },
  ];
}

/** Documento `.workflow` según plantilla. */
export function buildWorkflowTemplate(
  template: WorkflowTemplateId,
  workflowId: string,
): string {
  const eventColor = nodeFamilies.event.canvas;
  const callColor = nodeFamilies.dataview.canvas;
  const controlColor = nodeFamilies.control.canvas;
  const outputColor = nodeFamilies.output.canvas;

  switch (template) {
    case "blank":
      return serializeWorkflowDocument({
        composioWorkflowVersion: WORKFLOW_FORMAT_VERSION,
        nodes: [
          card(
            "inicio-card", 0, 0, 280, 160, eventColor,
            "type: event",
            "event: manual",
            "id: inicio",
            `workflow: ${workflowId}`,
            `label: ${t("wf.event.manual")}`,
          ),
        ],
        edges: [],
      });
    case "read-list":
      return serializeWorkflowDocument({
        composioWorkflowVersion: WORKFLOW_FORMAT_VERSION,
        nodes: [
          card(
            "inicio-card", 0, 0, 280, 160, eventColor,
            "type: event",
            "event: manual",
            "id: inicio",
            `workflow: ${workflowId}`,
            `label: ${t("wf.event.manual")}`,
          ),
          card(
            "consulta-card", 340, 0, 360, 180, callColor,
            "type: dataview",
            "id: consulta",
            `label: ${t("wf.node.dataview.title")}`,
            "query: LIST",
          ),
          card(
            "resultado-card", 760, 0, 360, 220, outputColor,
            "type: print",
            "id: resultado",
            `label: ${t("wf.node.print.title")}`,
            "format: auto",
          ),
        ],
        edges: [
          edge("e1", "inicio-card", "consulta-card"),
          edge("e2", "consulta-card", "resultado-card"),
        ],
      });
    case "branch":
      return serializeWorkflowDocument({
        composioWorkflowVersion: WORKFLOW_FORMAT_VERSION,
        nodes: [
          card(
            "inicio-card", 0, 80, 280, 160, eventColor,
            "type: event",
            "event: manual",
            "id: inicio",
            `workflow: ${workflowId}`,
            `label: ${t("wf.event.manual")}`,
          ),
          card(
            "condicion-card", 340, 80, 300, 180, controlColor,
            "type: if",
            "id: condicion",
            `label: ${t("wf.node.if.title")}`,
            "op: exists",
          ),
          card(
            "si-card", 720, 0, 320, 180, outputColor,
            "type: print",
            "id: rama-si",
            `label: ${t("wf.editor.yes")}`,
            "format: auto",
          ),
          card(
            "no-card", 720, 220, 320, 180, outputColor,
            "type: print",
            "id: rama-no",
            `label: ${t("wf.editor.no")}`,
            "format: auto",
          ),
        ],
        edges: [
          edge("e1", "inicio-card", "condicion-card"),
          {
            id: "e-si",
            fromNode: "condicion-card",
            fromSide: "right",
            toNode: "si-card",
            toSide: "left",
            toEnd: "arrow",
            label: t("wf.editor.yes"),
          },
          {
            id: "e-no",
            fromNode: "condicion-card",
            fromSide: "right",
            toNode: "no-card",
            toSide: "left",
            toEnd: "arrow",
            label: t("wf.editor.no"),
          },
        ],
      });
    case "event-return":
      return serializeWorkflowDocument({
        composioWorkflowVersion: WORKFLOW_FORMAT_VERSION,
        nodes: [
          card(
            "inicio-card", 0, 0, 280, 160, eventColor,
            "type: event",
            "event: manual",
            "id: inicio",
            `workflow: ${workflowId}`,
            `label: ${t("wf.event.manual")}`,
          ),
          card(
            "salida-card", 340, 0, 300, 160, outputColor,
            "type: return",
            "id: salida",
            `name: ${t("wf.template.returnName")}`,
            `label: ${t("wf.node.return.title")}`,
          ),
        ],
        edges: [edge("e1", "inicio-card", "salida-card")],
      });
    default: {
      const _exhaustive: never = template;
      return _exhaustive;
    }
  }
}
