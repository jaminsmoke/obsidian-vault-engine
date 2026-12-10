import { describe, expect, test } from "bun:test";
import { t, withLocale } from "../../core/i18n";
import { encryptionBackendLabel } from "../../core/security/keys/secure";
import { formatBytes, storeBadge, storeHintText } from "./helpers";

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
  test("SecretStorage gana y sale en verde", () => {
    withLocale("es", () => {
      expect(storeBadge(true, "ninguno")).toEqual({
        cls: "composio-badge is-green",
        text: t("settings.secretStorage"),
      });
    });
  });

  test("el cifrado legado fuerte sale en verde", () => {
    expect(storeBadge(false, "fuerte")).toEqual({
      cls: "composio-badge is-green",
      text: encryptionBackendLabel("fuerte"),
    });
  });

  test("débil y desconocido salen en amarillo", () => {
    expect(storeBadge(false, "débil").cls).toBe("composio-badge is-yellow");
    expect(storeBadge(false, "desconocido").cls).toBe("composio-badge is-yellow");
  });

  test("sin almacén sale en rojo", () => {
    withLocale("es", () => {
      expect(storeBadge(false, "ninguno")).toEqual({
        cls: "composio-badge is-red",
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

  test("con SecretStorage avisa del cifrado legado débil o desconocido", () => {
    expect(storeHintText(true, "débil")).toBe(
      t("settings.storeInSecrets", { legacy: t("settings.storeLegacyWeak") }),
    );
    expect(storeHintText(true, "desconocido")).toBe(
      t("settings.storeInSecrets", { legacy: t("settings.storeLegacyUnknown") }),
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
