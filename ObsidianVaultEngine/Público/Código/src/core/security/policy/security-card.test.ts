import { describe, expect, test } from "bun:test";
import { withLocale } from "../../i18n";
import {
  buildSecurityRows,
  overallSecurityLevel,
  securityLevelClass,
} from "./security-card";
import type { BaseUrlCheck } from "../../../integrations/others/composio/settings/settings";

const okUrl: BaseUrlCheck = {
  ok: true,
  motivo: "",
  host: "backend.composio.dev",
  pideConfirmar: false,
};

describe("security-card", () => {
  test("cada acción lleva a un destino concreto con su propia etiqueta (P236)", () => {
    withLocale("es", () => {
      const rows = buildSecurityRows({
        hasKey: false,
        secrets: false,
        strength: "débil",
        allowWriteActions: true,
        toolkits: "",
        urlCheck: okUrl,
      });
      const targets = Object.fromEntries(rows.map((row) => [row.id, row.actionId]));
      expect(targets).toMatchObject({
        store: "open-connection",
        scope: "open-onboarding",
        write: "open-catalog",
        toolkits: "open-catalog",
        url: "open-connection",
      });
      for (const row of rows) {
        expect(row.actionLabel).toBeTruthy();
        expect(row.actionLabel).not.toBe("Ajustes");
      }
    });
  });

  test("marca almacén débil y escritura activa como warn/bad", () => {
    withLocale("es", () => {
      const rows = buildSecurityRows({
        hasKey: true,
        secrets: false,
        strength: "débil",
        allowWriteActions: true,
        toolkits: "",
        urlCheck: okUrl,
      });
      expect(rows.find((row) => row.id === "store")?.level).toBe("warn");
      expect(rows.find((row) => row.id === "write")?.level).toBe("warn");
      expect(rows.find((row) => row.id === "toolkits")?.level).toBe("warn");
      expect(rows.find((row) => row.id === "scope")?.level).toBe("warn");
      expect(overallSecurityLevel(rows)).toBe("warn");
    });
  });

  test("con SecretStorage, writes off y toolkits limitados queda ok salvo alcance", () => {
    withLocale("en", () => {
      const rows = buildSecurityRows({
        hasKey: true,
        secrets: true,
        strength: "fuerte",
        allowWriteActions: false,
        toolkits: "github, gmail",
        urlCheck: okUrl,
      });
      expect(rows.find((row) => row.id === "store")?.level).toBe("ok");
      expect(rows.find((row) => row.id === "write")?.level).toBe("ok");
      expect(rows.find((row) => row.id === "toolkits")?.level).toBe("ok");
      expect(rows.find((row) => row.id === "toolkits")?.detail).toContain("github");
      expect(overallSecurityLevel(rows)).toBe("warn");
      expect(securityLevelClass("ok")).toBe("is-ok");
      expect(securityLevelClass("bad")).toBe("is-bad");
    });
  });

  test("con SecretStorage sin cifrar la fila es warn, nunca ok (P220)", () => {
    withLocale("es", () => {
      const rows = buildSecurityRows({
        hasKey: true,
        secrets: true,
        strength: "débil",
        allowWriteActions: false,
        toolkits: "github",
        urlCheck: okUrl,
      });
      const store = rows.find((row) => row.id === "store");
      expect(store?.level).toBe("warn");
      expect(store?.detail).toContain("sin cifrar");
      expect(overallSecurityLevel(rows)).toBe("warn");
    });
  });

  test("módulo ausente en Linux no es el ámbar de sin cifrar (P223)", () => {
    withLocale("es", () => {
      const rows = buildSecurityRows({
        hasKey: true,
        secrets: true,
        strength: "ninguno",
        allowWriteActions: false,
        toolkits: "github",
        urlCheck: okUrl,
      });
      const store = rows.find((row) => row.id === "store");
      expect(store?.level).toBe("ok");
      expect(store?.detail).toContain("No se puede comprobar");
      expect(store?.detail).not.toContain("sin cifrar");
    });
  });

  test("URL inválida pone la fila en bad", () => {
    withLocale("es", () => {
      const rows = buildSecurityRows({
        hasKey: false,
        secrets: true,
        strength: "fuerte",
        allowWriteActions: false,
        toolkits: "github",
        urlCheck: {
          ok: false,
          motivo: "sin https",
          host: "",
          pideConfirmar: false,
        },
      });
      expect(rows.find((row) => row.id === "url")?.level).toBe("bad");
      expect(rows.find((row) => row.id === "scope")?.level).toBe("bad");
      expect(overallSecurityLevel(rows)).toBe("bad");
    });
  });
});
