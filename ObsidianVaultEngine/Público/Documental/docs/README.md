# Manual de Vault Engine

Documentación pública de [Vault Engine for Obsidian](https://github.com/jaminsmoke/obsidian-vault-engine), el plugin para ejecutar las herramientas de tus apps conectadas a Composio sin salir de Obsidian.

## Orden de lectura

| # | Guía | Qué cubre |
| --- | --- | --- |
| 1 |[Primeros pasos](getting-started.md)) | Instalar, guardar la clave del proyecto, elegir un User ID, conectar tu primera app y tu primer bloque en una nota. |
| 2 |[Panel y uso](usage.md)) | Abrir el panel, la vista de Conexiones, ejecutar e insertar herramientas, barra de documento e integraciones opcionales. |
| 3 |[Bloques](blocks.md)) | Los 9 tipos de bloque (`value`, `fields`, `list`, `table`, `chart`, `timeline`, `button`, `actions`, `form`) y la variante en línea `composio:`, con variables, refresco y caché. |
| 4 [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md))) | Lógica, workflows (`.workflow`), work pages y paneles: nodos, eventos, panel Details y publicación en Bases. |
| 5[Seguridad](ObsidianVaultEngine/SECURITY.md)))) | Almacenamiento de la clave (SecretStorage), clave acotada recomendada, superficie de red y modo seguro de bloques. |

En español; la ficha principal del repositorio está en inglé[`README.md`](ObsidianVaultEngine/README.md)))) ·[`README.es.md`](README.es.md)).

## Referencia del repositorio

[Notas de release](ObsidianVaultEngine/Público/Documental/docs/release-notes.md))) — historial de versiones que generan las releases de GitHub.
- [Ficha para el catálogo de Obsidian](community.md) — textos y checklist para community.obsidian.md.
- [Capturas](images/) — imágenes enlazadas desde el README y este manual.

> The public tool catalogue lives at `ObsidianVaultEngine/Público/Documental/Conexiones/` (local, not versioned). Internal design notes live under `ObsidianVaultEngine/Privado/Documental/Documentación/` (also local). Spanish README:[`README.es.md`](README.es.md)).
>
> **Vault System:** the repo root is the Obsidian Project Vault (`.obsidian` + `project-vault.json`). Content is split into `Público/` and `Privado/` with Documental · Código · Lógica subvaults. Each zone and subvault has a control panel: open it from the gear next to its name in the explorer, from the folder context menu, or with the *Open the Project Vault panel* command for the project level. Containment problems (a public subvault under the private zone, a `vault.json` whose zone does not match its folder) are listed in that panel and announced once when the vault loads. The optional `root` field in `project-vault.json` names a real project folder (for example `ObsidianVaultEngine`): zones then live under it, `project-vault.json` stays at the vault root next to `.obsidian`, and the explorer shows that folder with Obsidian's own collapse. Without `root`, the project covers the vault root. Zone folder names are fixed by the protocol: a different `zones` value is normalized to `Privado`/`Público` with a warning; the npm package root is `ObsidianVaultEngine/Público/Código/`; workflows live under `ObsidianVaultEngine/Público/Lógica/` and `ObsidianVaultEngine/Privado/Lógica/`; this manual is `ObsidianVaultEngine/Público/Documental/docs/`.

## Local tool catalogue

`ObsidianVaultEngine/Público/Documental/Conexiones/` is local development data and is not versioned. When present, it enriches the Connections view and block snippets with documented examples; listing, inserting and running tools work without it. There is no generator: the catalogue is maintained by hand from the Composio app catalogue, with one folder per app, a `Catálogo.base` and one note per tool. A fresh clone starts without it and can recreate the notes as needed.
