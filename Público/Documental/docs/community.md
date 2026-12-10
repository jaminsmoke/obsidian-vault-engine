# Ficha para el catálogo de Obsidian

Datos para [community.obsidian.md](https://community.obsidian.md/). El alta se hace con la cuenta de Obsidian, vinculando el GitHub del autor; no hay PR en `obsidian-releases`.

| Campo | Valor |
| --- | --- |
| Nombre | Vault Engine |
| ID | `vault-engine` |
| Autor | JaminSmoke |
| Repositorio | https://github.com/jaminsmoke/obsidian-composio-tools |
| Descripción (manifiesto) | Turn your vault into a workflow engine: run Composio tools, blocks and automations from a side panel or embedded in your notes. |
| Versión mínima de Obsidian | 1.15.1 |
| Licencia | MIT |
| Plataforma | Solo escritorio |
| Web del autor | https://github.com/jaminsmoke |
| Apoyo | https://github.com/sponsors/jaminsmoke |

## Migración desde Composio Tools

El plugin se publicó primero como **Composio Tools** (`composio-tools`). A partir de **0.8.0** el id de comunidad es **`vault-engine`** (nombre visible: Vault Engine).

1. Instala **Vault Engine** (`vault-engine`) desde Complementos o copia manual a `.obsidian/plugins/vault-engine/`.
2. Al primer arranque, si no hay `data.json` nuevo y existe el de `composio-tools`, se copian los ajustes.
3. Desactiva o desinstala **Composio Tools**. La línea `composio-tools` queda **congelada** (sin features nuevas); el trabajo continúa en Vault Engine.

Checklist de publicación del id nuevo: misma ficha/repo, id `vault-engine` único en el catálogo, release con tag = versión y assets `main.js`, `manifest.json`, `styles.css`.

## Texto de la ficha (español)

> Ejecuta las herramientas de tus apps conectadas a Composio sin salir de Obsidian. El panel lateral permite buscar y ejecutar cualquier tool, y los bloques `composio` muestran datos, tablas, listas y formularios dentro de las notas, con caché y refresco. Requiere una cuenta de Composio y funciona solo en escritorio.

## Texto de la ficha (inglés)

> Run your Composio tools without leaving Obsidian. Browse and execute any tool from the side panel, or embed `value`, `fields`, `table`, `list`, `form` and `button` blocks in your notes with caching and refresh. Requires a Composio account; desktop only.

## Requisitos comprobados

- README con propósito, requisitos, instalación y ejemplo de bloque.
- `LICENSE` MIT en la raíz y en `package.json`.
- Manifiesto con `id`, `name`, `version`, `minAppVersion`, `description`, `author`, `authorUrl`, `fundingUrl`, `isDesktopOnly`; sin campos fuera del esquema.
- `id` único (`vault-engine`) y sin la palabra `obsidian` en el id.
- Descripción sin emoji, termina en punto y sin la palabra «Obsidian».
- Comandos sin el id del plugin en el `id` local.
- Solo se llama a `backend.composio.dev`; sin telemetría ni `eval`.
- Release con tag = versión y assets `main.js`, `manifest.json`, `styles.css` (y `versions.json`).
- Capturas reales en [`docs/images/`](images/).

## Histórico (Composio Tools)

La ficha antigua en community usaba el id `composio-tools`. Queda como referencia de deprecación; no recibir nuevas versiones de producto tras el corte a `vault-engine`.
