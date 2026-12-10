# Documentation

Public product docs for [Composio Tools for Obsidian](https://github.com/jaminsmoke/obsidian-composio-tools).

| Doc | Description |
| --- | --- |
| [Usage](usage.md) | Side panel, connections, running tools, note blocks |
| [Blocks](blocks.md) | Note block types (`value`, `fields`, `list`, `table`, `chart`, `timeline`, `button`, `actions`, `form`), variables, cache |
| [Workflows](workflows.md) | Workflow nodes, workspaces and panels |
| [Security](security.md) | API keys, SecretStorage, network surface |
| [Community listing](community.md) | Texts and checklist for community.obsidian.md |
| [Release notes](release-notes.md) | Changelog used by GitHub Releases |
| [Images](images/) | Screenshots linked from the README |

Spanish README: [`README.es.md`](../README.es.md). Internal design notes and the tool catalogue stay in the development vault (`ComposioPluginVault/`), not here.

## Local tool catalogue

`ComposioPluginVault/Documentación/Desarrollo/Conexiones/` is local development data and is not versioned. When present, it enriches the Connections view and block snippets with documented examples; listing, inserting and running tools work without it. There is no generator: the catalogue is maintained by hand from the Composio app catalogue, with one folder per app, a `Catálogo.base` and one note per tool. A fresh clone starts without it and can recreate the notes as needed.
