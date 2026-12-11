import { expect, test } from "bun:test";
import { t } from "../../../../../core/i18n";
import { eventRunOptions } from "./events";

test("el selector distingue disparadores y desambigua títulos del mismo subtipo por su ID", () => {
  const options = eventRunOptions([
    { type: "event", event: "manual", id: "inicio-1", label: "Actualizar" },
    { type: "event", event: "manual", id: "inicio-2", label: " Actualizar " },
    { type: "event", event: "page-open", id: "pagina", label: "Actualizar" },
    { type: "event", event: "custom", id: "senal", name: "repos.refresh", label: "Actualizar" },
    { type: "event", event: "manual", id: "legado", legacyStart: true },
  ]);
  expect(options).toEqual([
    ["inicio-1", `${t("wf.event.manual")} · inicio-1 — Actualizar`],
    ["inicio-2", `${t("wf.event.manual")} · inicio-2 — Actualizar`],
    ["pagina", `${t("wf.event.pageOpen")} · Actualizar`],
    ["senal", `${t("wf.event.custom")} · Actualizar`],
    ["legado", `${t("wf.event.manual")} · ${t("wf.event.legacy")} · legado`],
  ]);
});
