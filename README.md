# Vault Engine Tools

Run the tools of your connected apps from [Composio](https://composio.dev) without leaving Obsidian: a tools panel inside Settings to browse and execute tools, and note blocks to render data, tables, lists and forms.

[Español](README.es.md) · English

Detailed usage and security notes live in [`ObsidianVaultEngine/Público/Documental/docs/`](ObsidianVaultEngine/Público/Documental/docs/README.md). The project vault (repo root: `Público/` / `Privado/`) keeps internal design notes; the npm package root is `ObsidianVaultEngine/Público/Código/`.

## Requirements

- Obsidian **1.15.1** or later, on desktop (stores the API key in SecretStorage, with Electron `safeStorage` as fallback).
- A [Composio](https://composio.dev) account with at least one connected app and its **Project API key**.

## Installation

**From the community directory**: Settings → Community plugins → Browse → search for “Vault Engine Tools”.

**Manual**:

1. Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/jaminsmoke/obsidian-vault-engine/releases/latest).
2. Copy them to `<vault>/.obsidian/plugins/vault-engine/`.
3. Enable **Vault Engine Tools** in Settings → Community plugins.

> Migrating from **Composio Tools** / the archived **Vault Engine** listing (`composio-tools`): install **Vault Engine Tools** (`vault-engine`). On first launch it copies your previous settings if present. Then disable or remove the old plugin.

## Screenshots

Connections panel: every app in the project, with search, **All / Connected** tabs and a Connect Link for each app.

![Composio connections panel](ObsidianVaultEngine/Público/Documental/docs/images/panel/panel.png)

Settings: connection status, encrypted keys and behaviour controls. The identifying text is hidden in this capture.

![Composio settings](ObsidianVaultEngine/Público/Documental/docs/images/getting-started/ajustes.png)

`fields` block in a note: several values from a single call.

![Note block](ObsidianVaultEngine/Público/Documental/docs/images/blocks/bloque.png)

Workflow in Canvas: an event, a tool call and a published output, connected by execution and data lines.

![Workflow in Canvas](workflow.png)

Work page: runs a workflow and shows its named output, with a **Run workflow** button.

![Work page](workpage.png)

## What it does

- Creates a Composio session with your `user_id`.
- Lists the available tools and builds a form from their schema.
- Executes the tool and shows the result; write actions ask for confirmation and can be disabled in settings.
- Fills content fields from the open note.
- Inserts the result into the note, at the cursor or at the end.
- **Connections** tab: lists every app in the project (with **All** / **Connected** tabs and full-catalogue search), marks the connected ones and opens each Connect Link.
- Caches the app catalogue and the compressed tool list on disk so the panel opens without waiting for the network; size and clearing live in Settings.
- **Logical workflows**: `.workflow` / `.workpage` under `ObsidianVaultEngine/Público/Lógica/` or `ObsidianVaultEngine/Privado/Lógica/` (flat or free folders; no `workspace.json`). Example: `ObsidianVaultEngine/Público/Lógica/GitHub/Repositories List/`.

## Note blocks

A `composio` code block with YAML calls a tool and renders the result inside the note:

````markdown
```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
props:
  - path: full_name
    label: Repository
  - path: stargazers_count
    label: Stars
    format: number
args:
  owner: obsidianmd
  repo: obsidian-releases
```
````

Available types: `value`, `fields`, `list`, `table`, `chart`, `timeline`, `form`, `button` and `actions`, plus the inline `composio:` variant. See [`ObsidianVaultEngine/Público/Documental/docs/blocks/blocks.md`](blocks.md) for fields, formats, variables and cache. All of them share a cache keyed by `tool + args`, TTL, refresh on open or on an interval, variables (`{{title}}`, `{{content}}`, `{{selection}}`…), confirmation before writing and the global write permission.

## Configuration

1. Open **Settings → Vault Engine**.
2. Paste the **Project API key** of your Composio project.
   - Composio → Settings → Project Settings → API Keys.
3. Choose a **User ID**. It is your identifier inside the project (for example `mi-usuario`), not a login.
4. Optional: limit toolkits with a comma-separated list (`gmail, github, slack`).
5. Press **Test connection**.

## Usage

- Open the panel in **Settings → Vault Engine → Tools**, or from the puzzle icon, the **Open settings** or **Open Composio tools** commands or the **Vault Engine** status bar item.
- Search for a tool, fill in the fields and press **Run**.
- **Use current note** fills content fields from the open note.
- **Insert result** pastes the JSON into the note.
- In **Connections**, press **Connect**, authorize in the browser and the plugin waits for the account to become active.
- If an app has multiple accounts, choose which one to use before running a tool. **Insert block** saves that account selection in the note and uses the catalogue example when available.

## Privacy and network

- The plugin only talks to the Composio API (`https://backend.composio.dev/api/v3.1`). There is no telemetry, analytics or requests to other services.
- The Project API key is stored in Obsidian **SecretStorage**; `data.json` only keeps the secret id. If SecretStorage is missing, the plugin falls back to Electron `safeStorage`. On Linux, a `basic_text` backend is treated as weak encryption and shown as a warning. The Organization API key is no longer used or stored.
- It does not use the Composio SDK: it talks to the REST v3.1 API directly.

## License

MIT. See [license](ObsidianVaultEngine/Público/Código/node_modules/ms/license.md).

If you want to support development: [GitHub Sponsors](https://github.com/sponsors/jaminsmoke).

## Development

The npm package lives under `ObsidianVaultEngine/Público/Código/`. The repo root keeps `README.md`, `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `icon.svg` and `scripts/`:

```bash
cd ObsidianVaultEngine/Público/Código
bun install
bun run build
bun test
bun run lint
```

Or from the repo root: `bun run --cwd ObsidianVaultEngine/Público/Código <script>`.

Tests live beside the module they cover (`ObsidianVaultEngine/Público/Código/src/**/*.test.ts`), not in a separate `test/` folder. Build outputs `main.js` and `styles.css` next to `package.json`, together with `manifest.json` and `versions.json`.

Copy `main.js`, `manifest.json`, `styles.css` and `versions.json` to
`<vault>/.obsidian/plugins/vault-engine/` and enable the plugin.

Enable the pre-commit hook (lint, tests and build) once per clone:

```bash
bun run --cwd ObsidianVaultEngine/Público/Código setup:hooks
```

## Releasing a version

1. Bump the version in the three files at once:

```bash
bun run --cwd ObsidianVaultEngine/Público/Código bump 0.4.0
```

2. Create and push the tag:

```bash
git tag 0.4.0
git push origin 0.4.0
```

The **Release** workflow checks that the tag matches the manifest and that `versions.json` contains the version, builds, and attaches `main.js`, `manifest.json`, `styles.css` and `versions.json`. The **CI** workflow builds on every push to `main` and on every pull request.
