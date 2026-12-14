import { describe, expect, test } from "bun:test";
import type { App } from "obsidian";
import { PROJECT_VAULT_IGNORE_FILTERS } from "../hygiene/hygiene";
import { applyProjectVaultHygiene, pendingProjectVaultHygiene } from "./hygiene";

function fakeApp(config: Record<string, unknown> = {}) {
  const writes: Record<string, unknown> = {};
  const vault = {
    config,
    getConfig: (key: string) => config[key],
    setConfig: (key: string, value: unknown) => {
      writes[key] = value;
      config[key] = value;
    },
  };
  const app = {
    vault,
    metadataCache: {
      unresolvedLinks: {},
      updateUserIgnoreFilters: () => undefined,
      isUserIgnored: () => false,
    },
  } as unknown as App;
  return { app, config, writes };
}

describe("higiene del app.json (P191)", () => {
  test("pendiente no escribe nada y describe filtros y extensión", () => {
    const { app, writes } = fakeApp({});
    const pending = pendingProjectVaultHygiene(app);
    expect(pending.filtersAdded).toEqual([...PROJECT_VAULT_IGNORE_FILTERS]);
    expect(pending.showUnsupportedFiles).toBe(true);
    expect(writes).toEqual({});
  });

  test("aplicada escribe filtros y activa las extensiones", () => {
    const { app, writes } = fakeApp({});
    const result = applyProjectVaultHygiene(app);
    expect(writes.userIgnoreFilters).toEqual([...PROJECT_VAULT_IGNORE_FILTERS]);
    expect(writes.showUnsupportedFiles).toBe(true);
    expect(result.changes.filtersAdded).toEqual([...PROJECT_VAULT_IGNORE_FILTERS]);
    expect(result.changes.showUnsupportedFiles).toBe(true);
  });

  test("no repite escrituras si ya estaba aplicada", () => {
    const { app, writes } = fakeApp({
      userIgnoreFilters: [...PROJECT_VAULT_IGNORE_FILTERS],
      showUnsupportedFiles: true,
    });
    const result = applyProjectVaultHygiene(app);
    expect(writes).toEqual({});
    expect(result.changes).toEqual({ filtersAdded: [], showUnsupportedFiles: false });
  });

  test("con syncFilters false no toca la configuración", () => {
    const { app, writes } = fakeApp({});
    applyProjectVaultHygiene(app, { syncFilters: false });
    expect(writes).toEqual({});
  });
});
