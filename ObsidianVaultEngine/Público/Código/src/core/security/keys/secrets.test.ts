import { describe, expect, test } from "bun:test";
import { withLocale } from "../../i18n";
import {
  LEGACY_PROJECT_API_KEY_SECRET_ID,
  ORG_API_KEY_SECRET_ID,
  PROJECT_API_KEY_SECRET_ID,
  createMemorySecretStore,
  hasLegacyOrgKey,
  resolveSecretOnLoad,
  writeSecret,
} from "./secrets";

describe("resolveSecretOnLoad", () => {
  test("migra una clave cifrada a SecretStorage y pide borrar el legado", () => {
    const store = createMemorySecretStore();
    const outcome = resolveSecretOnLoad(
      "project",
      { encrypted: "blob", secretId: "", plaintext: "" },
      store,
      () => "ak_migrated",
    );
    expect(outcome).toEqual({
      value: "ak_migrated",
      secretId: PROJECT_API_KEY_SECRET_ID,
      clearEncrypted: true,
      dirty: true,
      warning: "",
    });
    expect(store.getSecret(PROJECT_API_KEY_SECRET_ID)).toBe("ak_migrated");
  });

  test("sin clave cifrada ni secreto deja todo vacío", () => {
    const outcome = resolveSecretOnLoad(
      "project",
      { encrypted: "", secretId: "", plaintext: "" },
      createMemorySecretStore(),
      () => null,
    );
    expect(outcome).toEqual({
      value: "",
      secretId: "",
      clearEncrypted: false,
      dirty: false,
      warning: "",
    });
  });

  test("si el descifrado falla no borra el cifrado ni inventa un secreto", () => {
    const store = createMemorySecretStore();
    const outcome = withLocale("es", () =>
      resolveSecretOnLoad(
        "project",
        { encrypted: "roto", secretId: "", plaintext: "" },
        store,
        () => null,
      ),
    );
    expect(outcome.value).toBe("");
    expect(outcome.clearEncrypted).toBe(false);
    expect(outcome.dirty).toBe(false);
    expect(outcome.warning).toContain("descifrar");
    expect(store.listSecrets()).toEqual([]);
  });

  test("lee un secreto ya vinculado y limpia el cifrado legado", () => {
    const store = createMemorySecretStore({
      [PROJECT_API_KEY_SECRET_ID]: "ak_ya",
    });
    const outcome = resolveSecretOnLoad(
      "project",
      { encrypted: "viejo", secretId: PROJECT_API_KEY_SECRET_ID, plaintext: "" },
      store,
      () => "no-debe-usarse",
    );
    expect(outcome.value).toBe("ak_ya");
    expect(outcome.secretId).toBe(PROJECT_API_KEY_SECRET_ID);
    expect(outcome.clearEncrypted).toBe(true);
    expect(outcome.dirty).toBe(true);
  });

  test("migra el secreto del id composio-tools al id vault-engine", () => {
    const store = createMemorySecretStore({
      [LEGACY_PROJECT_API_KEY_SECRET_ID]: "ak_legacy",
    });
    const outcome = resolveSecretOnLoad(
      "project",
      { encrypted: "", secretId: LEGACY_PROJECT_API_KEY_SECRET_ID, plaintext: "" },
      store,
      () => null,
    );
    expect(outcome.value).toBe("ak_legacy");
    expect(outcome.secretId).toBe(PROJECT_API_KEY_SECRET_ID);
    expect(outcome.dirty).toBe(true);
    expect(store.getSecret(PROJECT_API_KEY_SECRET_ID)).toBe("ak_legacy");
  });

  test("sin SecretStorage conserva la clave descifrada y avisa", () => {
    const outcome = withLocale("es", () =>
      resolveSecretOnLoad(
        "project",
        { encrypted: "blob", secretId: "", plaintext: "" },
        null,
        () => "ak_legado",
      ),
    );
    expect(outcome.value).toBe("ak_legado");
    expect(outcome.secretId).toBe("");
    expect(outcome.clearEncrypted).toBe(false);
    expect(outcome.warning).toContain("SecretStorage no está disponible");
  });
});

describe("writeSecret", () => {
  test("guarda y vacía el secreto fijo del plugin", () => {
    const store = createMemorySecretStore();
    expect(writeSecret("project", " ak_nueva ", store)).toEqual({
      ok: true,
      secretId: PROJECT_API_KEY_SECRET_ID,
      warning: "",
    });
    expect(store.getSecret(PROJECT_API_KEY_SECRET_ID)).toBe("ak_nueva");
    expect(writeSecret("project", "", store).secretId).toBe("");
    expect(store.getSecret(PROJECT_API_KEY_SECRET_ID)).toBe("");
  });

  test("sin almacén falla al guardar pero permite borrar (desvincular)", () => {
    expect(writeSecret("project", "ak_x", null).ok).toBe(false);
    expect(writeSecret("project", "", null)).toEqual({
      ok: true,
      secretId: "",
      warning: "",
    });
  });

  test("borra el secreto legado de organización", () => {
    const store = createMemorySecretStore({ [ORG_API_KEY_SECRET_ID]: "org_secreta" });
    expect(writeSecret("org", "", store).secretId).toBe("");
    expect(store.getSecret(ORG_API_KEY_SECRET_ID)).toBe("");
  });
});

describe("hasLegacyOrgKey", () => {
  test("detecta restos en cualquiera de los tres campos", () => {
    expect(hasLegacyOrgKey(null)).toBe(false);
    expect(hasLegacyOrgKey({})).toBe(false);
    expect(hasLegacyOrgKey({ orgApiKey: "  " })).toBe(false);
    expect(hasLegacyOrgKey({ orgApiKeyEncrypted: "blob" })).toBe(true);
    expect(hasLegacyOrgKey({ orgApiKeySecretId: ORG_API_KEY_SECRET_ID })).toBe(true);
    expect(hasLegacyOrgKey({ orgApiKey: "x" })).toBe(true);
  });
});
