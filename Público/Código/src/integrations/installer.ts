import type { RecommendedPlugin } from "./plugins";

export type AssistedManifest = {
  id: string;
  name: string;
  version: string;
  [key: string]: unknown;
};

/** Parte interna de `app.plugins` que usa el instalador; no es API pública. */
export type AssistedHost = {
  installPlugin: (
    repo: string,
    version: string,
    manifest: AssistedManifest,
  ) => Promise<boolean>;
  enablePluginAndSave: (id: string) => Promise<boolean>;
};

export type AssistedInstallResult =
  | { ok: true }
  | { ok: false; reason: "unsupported" | "install" | "enable" };

type ManagerLike = Partial<AssistedHost>;

/** Lee `app.plugins` de forma defensiva; sin los métodos, devuelve null. */
export function assistedHost(app: unknown): AssistedHost | null {
  if (typeof app !== "object" || app === null) return null;
  const manager = (app as { plugins?: unknown }).plugins;
  if (typeof manager !== "object" || manager === null) return null;
  const candidate = manager as ManagerLike;
  const installPlugin = candidate.installPlugin;
  const enablePluginAndSave = candidate.enablePluginAndSave;
  if (
    typeof installPlugin !== "function" ||
    typeof enablePluginAndSave !== "function"
  ) {
    return null;
  }
  return {
    installPlugin: (repo, version, manifest) =>
      installPlugin.call(manager, repo, version, manifest) as Promise<boolean>,
    enablePluginAndSave: (id) =>
      enablePluginAndSave.call(manager, id) as Promise<boolean>,
  };
}

/** URL del manifest del último release oficial del repo. */
export function latestManifestUrl(repo: string): string {
  return `https://github.com/${repo}/releases/latest/download/manifest.json`;
}

/** Valida el manifest descargado antes de pasarlo al instalador. */
export function parseManifest(
  value: unknown,
  expectedId: string,
): AssistedManifest | null {
  if (typeof value !== "object" || value === null) return null;
  const data = value as Record<string, unknown>;
  if (data.id !== expectedId) return null;
  if (typeof data.version !== "string" || !data.version.trim()) return null;
  if (typeof data.name !== "string" || !data.name.trim()) return null;
  return data as AssistedManifest;
}

/** Resuelve el manifest del último release; null si no se pudo validar. */
export async function resolveLatestManifest(
  fetchJson: (url: string) => Promise<unknown>,
  recommended: RecommendedPlugin,
): Promise<AssistedManifest | null> {
  try {
    const data = await fetchJson(latestManifestUrl(recommended.repo));
    return parseManifest(data, recommended.id);
  } catch {
    return null;
  }
}

/** Instala y habilita con la API interna; el llamador debe haber confirmado. */
export async function installAssisted(
  app: unknown,
  recommended: RecommendedPlugin,
  manifest: AssistedManifest,
): Promise<AssistedInstallResult> {
  const host = assistedHost(app);
  if (!host) return { ok: false, reason: "unsupported" };
  const installed = await host.installPlugin(
    recommended.repo,
    manifest.version,
    manifest,
  );
  if (!installed) return { ok: false, reason: "install" };
  const enabled = await host.enablePluginAndSave(manifest.id);
  return enabled ? { ok: true } : { ok: false, reason: "enable" };
}
