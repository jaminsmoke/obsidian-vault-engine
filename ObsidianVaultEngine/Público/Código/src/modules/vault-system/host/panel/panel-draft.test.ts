import { describe, expect, test } from "bun:test";
import {
  canEditPublicAccess,
  canEditTitle,
  createDraftState,
  draftBecomesPublic,
  draftChangeList,
  draftDirtyParts,
  isDraftDirty,
  ownPublicAccess,
  protocolJsonFor,
  protocolPathFor,
  showsHealthFor,
} from "./panel-draft";
import type { DashboardTarget } from "../../model/dashboard";
import type { ProjectVaultSnapshot } from "../../model/types";

function snapshot(): ProjectVaultSnapshot {
  return {
    root: "",
    protocol: {
      vaultSystemVersion: 1,
      kind: "project-vault",
      id: "demo",
      title: "Demo",
      zones: { private: "Privado", public: "Público" },
      rules: {
        publicAccess: "deny",
        customRules: [{ id: "lines", kind: "maxLinesPerFile", params: { maxLines: 800 } }],
      },
    },
    git: "none",
    publication: "hidden",
     tracking: { private: "untracked", public: "untracked" },
    subvaults: [
      {
        path: "Privado/Lógica",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "logica",
          zone: "private",
          title: "Lógica",
        },
      },
      {
        path: "Privado/Código",
        protocol: {
          vaultSystemVersion: 1,
          kind: "subvault",
          type: "codigo",
          zone: "private",
          title: "Código",
        },
      },
    ],
    visible: [],
    issues: [],
  };
}

const project: DashboardTarget = { kind: "project" };
const logic: DashboardTarget = { kind: "subvault", path: "Privado/Lógica" };
const code: DashboardTarget = { kind: "subvault", path: "Privado/Código" };
const privateZone: DashboardTarget = { kind: "zone", zone: "private", path: "Privado" };

describe("panel-draft (P232)", () => {
  test("createDraftState lee el nivel abierto y aísla el inicial del borrador", () => {
    const state = createDraftState(snapshot(), project);
    expect(state.draft.title).toBe("Demo");
    expect(state.draft.publicAccess).toBe("deny");
    expect(state.draft.customRules).toHaveLength(1);
    state.draft.customRules[0].params = { maxLines: 10 };
    expect(state.initial.customRules[0].params).toEqual({ maxLines: 800 });
  });

  test("ownPublicAccess devuelve el valor propio, no el heredado", () => {
    expect(ownPublicAccess(snapshot(), project)).toBe("deny");
    expect(ownPublicAccess(snapshot(), privateZone)).toBeUndefined();
    expect(ownPublicAccess(snapshot(), logic)).toBeUndefined();
  });

  test("permisos de edición por tipo de nivel", () => {
    const snap = snapshot();
    expect(canEditTitle(project)).toBe(true);
    expect(canEditTitle(privateZone)).toBe(false);
    expect(canEditPublicAccess(snap, privateZone)).toBe(true);
    expect(canEditPublicAccess(snap, logic)).toBe(true);
    expect(canEditPublicAccess(snap, code)).toBe(false);
    expect(canEditPublicAccess(snap, { kind: "subvault", path: "No/Existe" })).toBe(false);
  });

  test("sin cambios no hay dirty ni lista de cambios", () => {
    const snap = snapshot();
    const state = createDraftState(snap, project);
    expect(isDraftDirty(snap, project, state)).toBe(false);
    expect(draftChangeList(snap, project, state)).toEqual([]);
  });

  test("título con espacios no cuenta como cambio; uno real sí", () => {
    const snap = snapshot();
    const state = createDraftState(snap, project);
    state.draft.title = "  Demo  ";
    expect(isDraftDirty(snap, project, state)).toBe(false);
    state.draft.title = "Otro";
    expect(draftDirtyParts(snap, project, state)).toEqual({
      title: true,
      access: false,
      customRules: false,
    });
    expect(draftChangeList(snap, project, state)).toHaveLength(1);
  });

  test("acceso y reglas propias se detectan por separado", () => {
    const snap = snapshot();
    const state = createDraftState(snap, project);
    state.draft.publicAccess = "allow";
    state.draft.customRules = [];
    const parts = draftDirtyParts(snap, project, state);
    expect(parts.access).toBe(true);
    expect(parts.customRules).toBe(true);
    expect(draftChangeList(snap, project, state)).toHaveLength(2);
  });

  test("acceso en un nivel que no lo admite no ensucia el borrador", () => {
    const snap = snapshot();
    const state = createDraftState(snap, code);
    state.draft.publicAccess = "allow";
    expect(isDraftDirty(snap, code, state)).toBe(false);
  });

  test("draftBecomesPublic solo avisa al pasar a permitir", () => {
    const snap = snapshot();
    expect(draftBecomesPublic(snap, project, "allow")).toBe(true);
    expect(draftBecomesPublic(snap, project, "deny")).toBe(false);
  });

  test("ruta y JSON del protocolo según el nivel", () => {
    const snap = snapshot();
    expect(protocolPathFor(snap, project)).toBe("project-vault.json");
    expect(protocolPathFor(snap, logic)).toBe("Privado/Lógica/vault.json");
    expect(protocolPathFor(snap, { kind: "subvault", path: "X" })).toBe("project-vault.json");
    expect(protocolJsonFor(snap, logic)).toContain("\"logica\"");
    expect(protocolJsonFor(snap, project)).toContain("\"demo\"");
  });

  test("salud solo en Project y zona privada", () => {
    expect(showsHealthFor(project)).toBe(true);
    expect(showsHealthFor(privateZone)).toBe(true);
    expect(showsHealthFor({ kind: "zone", zone: "public", path: "Público" })).toBe(false);
    expect(showsHealthFor(logic)).toBe(false);
  });
});
