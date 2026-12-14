import { describe, expect, test } from "bun:test";
import { t, withLocale } from "../../core/i18n";
import { encryptionBackendLabel } from "../../core/security/keys/secure";
import { formatBytes, splitInlineCode, storeBadge, storeHintText } from "./helpers";

describe("splitInlineCode (P235)", () => {
  test("separa el código entre comillas invertidas", () => {
    expect(splitInlineCode("Hosts para `format: image` con modo seguro")).toEqual([
      { text: "Hosts para ", code: false },
      { text: "format: image", code: true },
      { text: " con modo seguro", code: false },
    ]);
  });

  test("sin comillas devuelve un único tramo y descarta tramos vacíos", () => {
    expect(splitInlineCode("texto plano")).toEqual([{ text: "texto plano", code: false }]);
    expect(splitInlineCode("`confirm: false`")).toEqual([{ text: "confirm: false", code: true }]);
  });
});

describe("formatBytes", () => {
  test("bytes, kilobytes y megabytes", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(1023)).toBe("1023 B");
    expect(formatBytes(1024)).toBe("1 KB");
    expect(formatBytes(1024 * 1024)).toBe("1.0 MB");
    expect(formatBytes(1024 * 1024 * 1.5)).toBe("1.5 MB");
  });
});

describe("storeBadge", () => {
  test("SecretStorage cifrado sale en verde; sin confirmar, amarillo (P220)", () => {
    withLocale("es", () => {
      expect(storeBadge(true, "fuerte")).toEqual({
        cls: "ve-badge is-green",
        text: t("settings.secretStorage"),
      });
      expect(storeBadge(true, "ninguno")).toEqual({
        cls: "ve-badge is-gray",
        text: t("settings.secretStorageUnverifiable"),
      });
      expect(storeBadge(true, "débil")).toEqual({
        cls: "ve-badge is-yellow",
        text: t("settings.secretStorageUnencrypted"),
      });
    });
  });

  test("el cifrado legado fuerte sale en verde", () => {
    expect(storeBadge(false, "fuerte")).toEqual({
      cls: "ve-badge is-green",
      text: encryptionBackendLabel("fuerte"),
    });
  });

  test("débil y desconocido salen en amarillo", () => {
    expect(storeBadge(false, "débil").cls).toBe("ve-badge is-yellow");
    expect(storeBadge(false, "desconocido").cls).toBe("ve-badge is-yellow");
  });

  test("sin almacén sale en rojo", () => {
    withLocale("es", () => {
      expect(storeBadge(false, "ninguno")).toEqual({
        cls: "ve-badge is-red",
        text: t("settings.noStore"),
      });
    });
  });
});

describe("storeHintText", () => {
  test("con SecretStorage explica dónde se guarda", () => {
    expect(storeHintText(true, "fuerte")).toBe(
      t("settings.storeInSecrets", { legacy: "" }),
    );
  });

  test("con SecretStorage avisa si no cifra o no se puede confirmar (P220)", () => {
    expect(storeHintText(true, "débil")).toBe(
      t("settings.storeSecretsUnencrypted", {
        backend: encryptionBackendLabel("débil"),
      }),
    );
    expect(storeHintText(true, "desconocido")).toBe(
      t("settings.storeSecretsUnknown", {
        backend: encryptionBackendLabel("desconocido"),
      }),
    );
    expect(storeHintText(true, "ninguno")).toBe(
      t("settings.storeSecretsUnverifiable", {
        backend: encryptionBackendLabel("ninguno"),
      }),
    );
  });

  test("sin SecretStorage distingue cada fuerza", () => {
    expect(storeHintText(false, "fuerte")).toBe(t("settings.storeNoSecretsStrong"));
    expect(storeHintText(false, "débil")).toBe(t("settings.storeNoSecretsWeak"));
    expect(storeHintText(false, "desconocido")).toBe(
      t("settings.storeNoSecretsUnknown"),
    );
    expect(storeHintText(false, "ninguno")).toBe(t("settings.storeNoSecretsNone"));
  });
});
