# Contributing

Thanks for your interest in Vault Engine for Obsidian. This plugin is written in TypeScript and built with Bun and esbuild.

## Prerequisites

- [Bun](https://bun.sh/) **1.4.0** (the version pinned in CI)
- Obsidian (desktop) to load the built plugin

## Getting started

The npm package root is `ObsidianVaultEngine/Público/Código/` (the Obsidian Project Vault / git clone root stays the repo root):

```bash
cd ObsidianVaultEngine/Público/Código
bun install --frozen-lockfile
bun run setup:hooks   # optional: enables the pre-commit hook
bun run dev           # watch build while developing
```

From the repo root you can use `bun run --cwd ObsidianVaultEngine/Público/Código <script>`.

Common commands (run inside `ObsidianVaultEngine/Público/Código` unless noted):

| Command | What it does |
| --- | --- |
| `bun run build` | Type-check (`tsc`) and production build (writes `main.js` / `styles.css` next to `package.json`) |
| `bun run lint` | ESLint over the package |
| `bun test` | Run the test suite |
| `bun run bump <version>` | Bump the version in `package.json`, `manifest.json` and `versions.json` (all in the package root) |

The pre-commit hook (`.githooks/pre-commit`) runs lint, tests and the build against `ObsidianVaultEngine/Público/Código`. CI runs the same checks plus `bun audit --audit-level=high` and a secret scan.

## Conventions

- **Files and folders:** kebab-case (`safe-mode.ts`, `settings-mapping.ts`).
- **Types and classes:** PascalCase. **Functions and variables:** camelCase.
- **Keep files small:** ESLint enforces an 800-line maximum per file (`max-lines`, counting non-blank, non-comment lines). Split rather than disabling the rule.
- **Layout of `ObsidianVaultEngine/Público/Código/src/`:** `core/` holds shared building blocks (Composio client, data helpers, security, runtime, i18n), `modules/` holds product capabilities (documents/blocks, workspaces/workflows, vault-system), `host/` extracts logic from the plugin entry point, and `ui/` holds views and settings. `main.ts` stays the plugin entry point. The Obsidian vault is the repo root (`project-vault.json`, `.obsidian/`); the Project Vault lives in `ObsidianVaultEngine/`; `ObsidianVaultEngine/Público/Código/` is the program/npm root; `ObsidianVaultEngine/Privado/Código/` is the local sandbox for prototypes.
- **i18n:** user-visible strings live in `ObsidianVaultEngine/Público/Código/src/core/i18n/` (`es.ts` / `en.ts`) and are accessed with `t("key", { var })`. Both catalogues must keep exactly the same keys; English is the fallback.

## Tests

Tests follow a **SourceSide + SourceMirror** policy:

- **SourceSide:** each test lives next to the module it covers, with the same name and a `.test.ts` suffix (for example `src/core/runtime/errors.test.ts`). There is no top-level `test/` folder.
- **SourceMirror:** the test mirrors the current version of the module. When a module changes behaviour, its test is updated in the same commit; outdated expectations are not kept.
- Fixtures live next to their test or in the closest common ancestor (for example `src/modules/workflows/__fixtures__/`).

## Documentation

- Public, user-facing docs live in [`ObsidianVaultEngine/Público/Documental/docs/`](ObsidianVaultEngine/Público/Documental/docs/README.md) (usage, blocks, workflows, security, release notes).
- The project vault (repo root) keeps internal design notes under `ObsidianVaultEngine/Público/Documental/`. Private/local data under `ObsidianVaultEngine/Privado/` stays out of git — never commit API keys, `data.json`, or the tool catalogue under `Conexiones/`.
- Docs in `ObsidianVaultEngine/Público/Documental/docs/` must render on GitHub: use standard Markdown links and images, not Obsidian wikilinks (`[[...]]`).

## Security

Please do not commit secrets. For vulnerability reports, see [SECURITY.md](SECURITY.md).

## Pull requests

1. Run `bun run lint`, `bun test` and `bun run build` from `ObsidianVaultEngine/Público/Código` — all should pass.
2. Update the sibling test when you change a module (SourceMirror).
3. Keep commits focused; when several people work in parallel on `main`, commit only your own files (for example with an explicit pathspec) so unrelated work in progress is not swept in.
