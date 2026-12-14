import { afterEach, expect, mock, test } from "bun:test";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import type { App, RequestUrlParam } from "obsidian";
import type { ComposioTool } from "./client";
import { t, withLocale } from "../../../core/i18n";
import { DEFAULT_SETTINGS, type VaultEngineSettings } from "../../../core/plugin-settings";
import { buildCatalogIndex, isVerified, lookupEntry } from "./catalog";
import { buildBlockSnippet } from "./tools/snippet";

const requestUrl = mock(async (_request: RequestUrlParam) => ({ status: 200, json: {} }));
void mock.module("obsidian", () => ({ requestUrl }));
const { ComposioClient } = await import("./client");

const roots: string[] = [];
afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => rm(root, { recursive: true, force: true })));
  requestUrl.mockReset();
});

test("descarta un catálogo paginado si cambia la configuración durante la petición", async () => {
  for (const change of [{ baseUrl: "https://other.example.test/api" }, { keyRevision: 2 }, { toolkits: "notion" }]) {
    const settings = { ...DEFAULT_SETTINGS, projectApiKey: "synthetic", keyRevision: 1, toolkits: "gmail" };
    const client = new ComposioClient(() => settings, () => Promise.resolve());
    requestUrl.mockClear();
    requestUrl.mockImplementation(() => {
      Object.assign(settings, change);
      return Promise.resolve({ status: 200, json: { items: [], next_cursor: "page-two" } });
    });
    const failure: unknown = await client.listTools().catch((error: unknown) => error);
    expect(failure).toBeInstanceOf(Error);
    expect(requestUrl).toHaveBeenCalledTimes(1);
  }
});

test("una bóveda nueva conecta, resuelve el catálogo, inserta y ejecuta con la cuenta elegida", async () => {
  const root = await mkdtemp(join(tmpdir(), "composio-vault-"));
  roots.push(root);
  const documentation = "Público/Documental/Conexiones";
  const indexPath = `${documentation}/Conexiones.md`;
  const fixture = `${documentation}/Gmail/Catálogo/Perfil/GMAIL_GET_PROFILE.md`;
  const indexNote = Array.from({ length: 10 }, (_, index) => {
    const link = `${documentation}/App${index}/Catálogo.base`;
    return `- [[${link}|Catálogo de App${index}]]`;
  }).join("\n");
  await mkdir(join(root, dirname(indexPath)), { recursive: true });
  await writeFile(join(root, indexPath), indexNote);
  const links = [...indexNote.matchAll(/\[\[([^|\]]+\/Catálogo\.base)\|/g)].map((match) => match[1]);
  expect(new Set(links).size).toBe(10);
  for (const link of links) {
    await mkdir(join(root, dirname(link)), { recursive: true });
    await writeFile(join(root, link), "views: []\n");
    const base = Bun.YAML.parse(await readFile(join(root, link), "utf8"));
    expect(base).toHaveProperty("views");
  }
  const card = [
    "---",
    "slug: GMAIL_GET_PROFILE",
    "toolkit: gmail",
    "nombre: Perfil",
    "familia: Perfil",
    "estado: completado",
    "verificado: true",
    "tipo: lectura",
    "---",
    "",
    "```composio",
    "type: form",
    "tool: GMAIL_GET_PROFILE",
    "submit: Ejecutar",
    "fields:",
    "  - key: user_id",
    "    label: Usuario",
    "    required: true",
    "```",
    "",
  ].join("\r\n");
  const cardLocation = join(root, fixture);
  await mkdir(join(root, dirname(fixture)), { recursive: true });
  await writeFile(cardLocation, card);
  const app = {
    vault: {
      getMarkdownFiles: () => [{ path: relative(root, cardLocation).replace(/\\/g, "/") }],
      cachedRead: (file: { path: string }) => readFile(join(root, file.path), "utf8"),
    },
    metadataCache: { getFileCache: () => null },
  } as unknown as App;

  const settings: VaultEngineSettings = {
    baseUrl: "https://composio.example.test/api/v3.1", projectApiKey: "test-key",
    projectApiKeyEncrypted: "test-key-encrypted",
    projectApiKeySecretId: "", keyRevision: 1,
    projectId: "", projectName: "", userId: "usuario-pruebas", toolkits: "", sessionId: "",
    executionSessionId: "", executionPolicyHash: "",
    sessionVersion: 2, allowWriteActions: false, blockCacheTtl: 60,
    modoSeguro: false, carpetasConfiables: [], permitirConfirmFalse: false,
    dominiosImagenPermitidos: [],
    gruposPlegados: {},
    settingsSection: "status",
    localeMode: "obsidian",
    projectVaultInitSkipped: false,
    onboardingDone: false,
    onboardingSkipped: false,
    pluginsPrompted: false,
    pluginsSkipped: [],
    integrations: {},
    assistedInstall: false,
    projectVaultHygieneConsent: "ask",
  };
  const client = new ComposioClient(() => settings, async () => {});
  const requests: { path: string; args: Record<string, unknown> | null; query: URLSearchParams }[] = [];
  const account = (id: string, user_id = settings.userId, status = "ACTIVE") => ({
    id, user_id, status, toolkit: { slug: "gmail" },
  });
  requestUrl.mockImplementation(async ({ url, body }) => {
    const { pathname, searchParams } = new URL(url);
    const path = pathname.replace("/api/v3.1", "");
    const args = typeof body === "string" ? JSON.parse(body) as Record<string, unknown> : null;
    requests.push({ path, args, query: searchParams });
    if (path === "/tool_router/session") return { status: 200, json: { session_id: "sesion-prueba" } };
    if (path.endsWith("/link")) return {
      status: 200, json: { redirect_url: "https://auth.example.test", connected_account_id: "trabajo" },
    };
    if (path.startsWith("/connected_accounts/")) return { status: 200, json: account("trabajo") };
    if (path === "/connected_accounts") return {
      status: 200,
      json: { items: [account("personal"), account("trabajo"), account("ajena", "otro"), account("anterior", settings.userId, "EXPIRED")] },
    };
    if (path.endsWith("/execute")) return { status: 200, json: { data: { account: args?.account } } };
    throw new Error(`Petición inesperada: ${path}`);
  });
  const link = await client.connectToolkit("gmail");
  expect(link.connected_account_id).toBe("trabajo");
  expect(await client.getConnectedAccount("trabajo")).toMatchObject({ status: "ACTIVE" });
  const accounts = await client.listConnectedAccounts();
  expect(accounts.map((item) => item.id)).toEqual(["personal", "trabajo"]);
  const list = requests.find((item) => item.path === "/connected_accounts");
  expect(list?.query.getAll("user_ids")).toEqual(["usuario-pruebas"]);
  expect(list?.query.getAll("statuses")).toEqual(["ACTIVE"]);
  expect(requests[0].args).toMatchObject({
    user_id: "usuario-pruebas",
    multi_account: { enable: true, require_explicit_selection: true },
  });

  const tool: ComposioTool = {
    slug: "GMAIL_GET_PROFILE", name: "Perfil", description: "", tags: ["readOnlyHint"],
    toolkit: { slug: "gmail", name: "Gmail" },
  };
  const entry = lookupEntry(await buildCatalogIndex(app), tool);
  expect(isVerified(entry)).toBe(true);
  const snippet = buildBlockSnippet(tool, "form", entry, card, accounts[1].id);
  await writeFile(join(root, "Panel.md"), snippet);
  const yaml = (await readFile(join(root, "Panel.md"), "utf8")).split("\n").slice(1, -2).join("\n");
  const block = Bun.YAML.parse(yaml) as { account: string; tool: string; args?: Record<string, unknown>; fields: unknown[] };
  expect(block.fields.length).toBeGreaterThan(0);
  expect(block.account).toBe("trabajo");
  expect(await client.execute(block.tool, block.args ?? {}, block.account)).toEqual({ data: { account: "trabajo" } });
  expect(requests.at(-1)?.args).toEqual({ tool_slug: "GMAIL_GET_PROFILE", arguments: {}, account: "trabajo" });
});

test("una URL base inválida no envía la clave a la red", async () => {
  const settings: VaultEngineSettings = {
    baseUrl: "http://composio.example.test/api/v3.1",
    projectApiKey: "test-key",
    projectApiKeyEncrypted: "test-key-encrypted",
    projectApiKeySecretId: "",
    keyRevision: 1,
    projectId: "",
    projectName: "",
    userId: "usuario-pruebas",
    toolkits: "",
    sessionId: "",
    executionSessionId: "",
    executionPolicyHash: "",
    sessionVersion: 2,
    allowWriteActions: false,
    blockCacheTtl: 60,
    modoSeguro: false,
    carpetasConfiables: [],
    permitirConfirmFalse: false,
    dominiosImagenPermitidos: [],
    gruposPlegados: {},
    settingsSection: "status",
    localeMode: "obsidian",
    projectVaultInitSkipped: false,
    onboardingDone: false,
    onboardingSkipped: false,
    pluginsPrompted: false,
    pluginsSkipped: [],
    integrations: {},
    assistedInstall: false,
    projectVaultHygieneConsent: "ask",
  };
  const client = new ComposioClient(() => settings, async () => {});

  const error = await client.execute("GMAIL_GET_PROFILE", {}).catch((value: unknown) => value);
  expect(error).toBeInstanceOf(Error);
  expect((error as Error).message).toMatch(/https/);
  expect(requestUrl).not.toHaveBeenCalled();
});

test("la sesión de ejecución lleva la política y rechaza tools fuera de ella", async () => {
  const settings: VaultEngineSettings = {
    baseUrl: "https://composio.example.test/api/v3.1",
    projectApiKey: "test-key",
    projectApiKeyEncrypted: "test-key-encrypted",
    projectApiKeySecretId: "",
    keyRevision: 1,
    projectId: "",
    projectName: "",
    userId: "usuario-pruebas",
    toolkits: "GitHub, gmail",
    sessionId: "",
    executionSessionId: "",
    executionPolicyHash: "",
    sessionVersion: 2,
    allowWriteActions: false,
    blockCacheTtl: 60,
    modoSeguro: false,
    carpetasConfiables: [],
    permitirConfirmFalse: false,
    dominiosImagenPermitidos: [],
    gruposPlegados: {},
    settingsSection: "status",
    localeMode: "obsidian",
    projectVaultInitSkipped: false,
    onboardingDone: false,
    onboardingSkipped: false,
    pluginsPrompted: false,
    pluginsSkipped: [],
    integrations: {},
    assistedInstall: false,
    projectVaultHygieneConsent: "ask",
  };
  const bodies: Record<string, unknown>[] = [];
  requestUrl.mockImplementation(async ({ url, body }) => {
    bodies.push(typeof body === "string" ? (JSON.parse(body) as Record<string, unknown>) : {});
    if (url.endsWith("/execute")) return { status: 200, json: { data: { ok: true } } };
    return { status: 200, json: { session_id: `sesion-${bodies.length}` } };
  });
  const client = new ComposioClient(() => settings, async () => {});

  // Una tool de Gmail está permitida: la barrera del cliente no la bloquea.
  const result = await client.execute("GMAIL_GET_PROFILE", {});
  expect(result).toEqual({ data: { ok: true } });
  expect(bodies[0]).toMatchObject({
    user_id: "usuario-pruebas",
    toolkits: { enable: ["github", "gmail"] },
    tags: { disable: ["createHint", "updateHint", "destructiveHint"] },
  });
  expect(settings.executionSessionId).toBe("sesion-1");

  const called = requestUrl.mock.calls.length;
  // La política rechaza antes del primer await, así que el idioma se resuelve dentro de withLocale.
  const error = await withLocale("es", () =>
    client.execute("SLACK_SEND_MESSAGE", {}).catch((value: unknown) => value),
  );
  expect(error).toBeInstanceOf(Error);
  expect((error as Error).message).toMatch(/toolkits permitidos/i);
  expect(requestUrl.mock.calls.length).toBe(called);
});

test("cambiar la política renueva la sesión de ejecución y conserva la de conexiones", async () => {
  const settings: VaultEngineSettings = {
    baseUrl: "https://composio.example.test/api/v3.1",
    projectApiKey: "test-key",
    projectApiKeyEncrypted: "test-key-encrypted",
    projectApiKeySecretId: "",
    keyRevision: 1,
    projectId: "",
    projectName: "",
    userId: "usuario-pruebas",
    toolkits: "github",
    sessionId: "",
    executionSessionId: "",
    executionPolicyHash: "",
    sessionVersion: 2,
    allowWriteActions: false,
    blockCacheTtl: 60,
    modoSeguro: false,
    carpetasConfiables: [],
    permitirConfirmFalse: false,
    dominiosImagenPermitidos: [],
    gruposPlegados: {},
    settingsSection: "status",
    localeMode: "obsidian",
    projectVaultInitSkipped: false,
    onboardingDone: false,
    onboardingSkipped: false,
    pluginsPrompted: false,
    pluginsSkipped: [],
    integrations: {},
    assistedInstall: false,
    projectVaultHygieneConsent: "ask",
  };
  const sessionBodies: Record<string, unknown>[] = [];
  requestUrl.mockImplementation(async ({ body }) => {
    sessionBodies.push(typeof body === "string" ? (JSON.parse(body) as Record<string, unknown>) : {});
    return { status: 200, json: { session_id: `s${sessionBodies.length}` } };
  });
  const client = new ComposioClient(() => settings, async () => {});

  expect(await client.createSession()).toBe("s1");
  expect(await client.createSession(false, "execution")).toBe("s2");
  expect(await client.createSession(false, "execution")).toBe("s2");

  settings.toolkits = "gmail";
  settings.allowWriteActions = true;
  expect(await client.createSession(false, "execution")).toBe("s3");
  expect(await client.createSession()).toBe("s1");

  expect(sessionBodies).toHaveLength(3);
  expect(sessionBodies[2]).toMatchObject({ toolkits: { enable: ["gmail"] } });
  expect(sessionBodies[2].tags).toBeUndefined();
});

test("probeKeyCapabilities: la clave de solo lectura se acepta y queda marcada", async () => {
  const settings = { ...DEFAULT_SETTINGS, projectApiKey: "ak_test0000", keyRevision: 1 };
  const client = new ComposioClient(() => settings, async () => {});
  requestUrl.mockImplementation(async ({ url }) => {
    const path = new URL(url).pathname.replace("/api/v3.1", "");
    if (path === "/tools") return { status: 200, json: { total_items: 7 } };
    if (path === "/tool_router/session") {
      return { status: 403, json: { error: { message: "Missing permission: Session management write" } } };
    }
    throw new Error(`Petición inesperada: ${path}`);
  });

  const probe = await client.probeKeyCapabilities();
  expect(probe).toEqual({ toolCount: 7, scope: "readonly", determined: true });
  expect(settings.projectApiKeyScope).toBe("readonly");
  let caught: unknown;
  try {
    await client.execute("GMAIL_GET_PROFILE", {});
  } catch (error) {
    caught = error;
  }
  expect(caught).toBeInstanceOf(Error);
  expect((caught as Error).message).toMatch(/solo lectura|read-only/i);
});

test("probeKeyCapabilities: con sesión y ejecución el alcance es execute", async () => {
  const settings = { ...DEFAULT_SETTINGS, projectApiKey: "ak_test9999", keyRevision: 1 };
  const client = new ComposioClient(() => settings, async () => {});
  requestUrl.mockImplementation(async ({ url }) => {
    const path = new URL(url).pathname.replace("/api/v3.1", "");
    if (path === "/tools") return { status: 200, json: { total_items: 3 } };
    if (path === "/tool_router/session") return { status: 200, json: { session_id: "s-ok" } };
    throw new Error(`Petición inesperada: ${path}`);
  });

  const probe = await client.probeKeyCapabilities();
  expect(probe.scope).toBe("execute");
  expect(probe.determined).toBe(true);
  expect(settings.projectApiKeyScope).toBe("execute");
});

test("probeKeyCapabilities: 429, 5xx y error de red no degradan ni persisten", async () => {
  for (const failure of [429, 500, 503, "network"] as const) {
    const settings = {
      ...DEFAULT_SETTINGS,
      projectApiKey: "ak_test1111",
      keyRevision: 1,
      projectApiKeyScope: "execute" as const,
    };
    let saves = 0;
    const client = new ComposioClient(() => settings, async () => {
      saves += 1;
    });
    requestUrl.mockImplementation(async ({ url }) => {
      const path = new URL(url).pathname.replace("/api/v3.1", "");
      if (path === "/tools") return { status: 200, json: { total_items: 4 } };
      if (path === "/tool_router/session") {
        if (failure === "network") throw new Error("network down");
        return { status: failure, json: { message: "temporary" } };
      }
      throw new Error(`Petición inesperada: ${path}`);
    });

    const probe = await client.probeKeyCapabilities();
    expect(probe.determined).toBe(false);
    expect(probe.scope).toBe("execute");
    expect(probe.reason).toBeTruthy();
    expect(settings.projectApiKeyScope).toBe("execute");
    expect(saves).toBe(0);
    expect(client.scopeProbe?.determined).toBe(false);
  }
});

test("probeKeyCapabilities: un 429 al probar ejecución no baja un alcance execute", async () => {
  const settings = {
    ...DEFAULT_SETTINGS,
    projectApiKey: "ak_test2222",
    keyRevision: 1,
    projectApiKeyScope: "execute" as const,
  };
  let sessionPosts = 0;
  const client = new ComposioClient(() => settings, async () => {});
  requestUrl.mockImplementation(async ({ url }) => {
    const path = new URL(url).pathname.replace("/api/v3.1", "");
    if (path === "/tools") return { status: 200, json: { total_items: 2 } };
    if (path === "/tool_router/session") {
      sessionPosts += 1;
      if (sessionPosts === 1) return { status: 200, json: { session_id: "s-conn" } };
      return { status: 429, json: { message: "slow down" } };
    }
    throw new Error(`Petición inesperada: ${path}`);
  });

  const probe = await client.probeKeyCapabilities();
  expect(probe.determined).toBe(false);
  expect(settings.projectApiKeyScope).toBe("execute");

  sessionPosts = 0;
  requestUrl.mockImplementation(async ({ url }) => {
    const path = new URL(url).pathname.replace("/api/v3.1", "");
    if (path === "/tools") return { status: 200, json: { total_items: 2 } };
    if (path === "/tool_router/session") return { status: 200, json: { session_id: "s-ok" } };
    if (path.endsWith("/execute")) return { status: 200, json: { data: { ok: true } } };
    throw new Error(`Petición inesperada: ${path}`);
  });
  const again = await client.probeKeyCapabilities();
  expect(again).toMatchObject({ determined: true, scope: "execute" });
  expect(await client.execute("GMAIL_GET_PROFILE", {})).toEqual({ data: { ok: true } });
});

test("listToolkits sigue exigiendo sesión y el aviso de solo lectura no promete ese catálogo", async () => {
  const settings = {
    ...DEFAULT_SETTINGS,
    projectApiKey: "ak_test0000",
    keyRevision: 1,
    projectApiKeyScope: "readonly" as const,
  };
  const client = new ComposioClient(() => settings, async () => {});
  const failure: unknown = await client.listToolkits().catch((error: unknown) => error);
  expect(failure).toBeInstanceOf(Error);
  expect((failure as Error).message).toMatch(/sesión|session/i);
  const es = withLocale("es", () => t("settings.keyValidReadonly"));
  const en = withLocale("en", () => t("settings.keyValidReadonly"));
  expect(es).not.toMatch(/explorar el catálogo/);
  expect(es).toMatch(/catálogo de apps/);
  expect(en).toMatch(/app catalogue/i);
  expect(en).not.toMatch(/browse the catalogue/i);
});
