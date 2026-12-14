import { describe, expect, test } from "bun:test";
import { withLocale } from "../../core/i18n";
import { buildBrandPills } from "./brand-pills";

describe("pills de la cabecera de Ajustes (P234)", () => {
  test("sin Project Vault ni clave: vault apagado y Composio en aviso", () => {
    const pills = withLocale("es", () =>
      buildBrandPills({
        vaultIssues: null,
        composio: { hasKey: false, urlInvalid: false },
        security: "warn",
      }),
    );
    expect(pills.map((pill) => [pill.id, pill.level])).toEqual([
      ["vault", "off"],
      ["composio", "warn"],
      ["security", "warn"],
    ]);
    expect(pills[1]?.target).toBe("connection");
  });

  test("Project Vault con avisos cuenta los problemas", () => {
    const [vault] = withLocale("en", () =>
      buildBrandPills({
        vaultIssues: 2,
        composio: { hasKey: true, urlInvalid: false },
        security: "ok",
      }),
    );
    expect(vault?.level).toBe("warn");
    expect(vault?.label).toContain("2");
    expect(vault?.target).toBe("general/vaults");
  });

  test("URL inválida manda sobre la clave y lleva a Conexión", () => {
    const pills = buildBrandPills({
      vaultIssues: 0,
      composio: { hasKey: true, urlInvalid: true },
      security: "bad",
    });
    expect(pills[0]?.level).toBe("ok");
    expect(pills[1]?.level).toBe("bad");
    expect(pills[1]?.target).toBe("connection");
    expect(pills[2]?.level).toBe("bad");
  });
});
