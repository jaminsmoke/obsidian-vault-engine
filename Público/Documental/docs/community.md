# Ficha para el catálogo de Obsidian

Datos para [community.obsidian.md](https://community.obsidian.md/). El alta se hace con la cuenta de Obsidian, vinculando el GitHub del autor; no hay PR en `obsidian-releases`.

| Campo | Valor |
| --- | --- |
| Nombre | Vault Engine Tools |
| ID | `vault-engine` |
| Autor | JaminSmoke |
| Repositorio | https://github.com/jaminsmoke/obsidian-vault-engine |
| Descripción (manifiesto) | Turn your vault into a workflow engine: run Composio tools, blocks and automations from a side panel or embedded in your notes. |
| Versión mínima de Obsidian | 1.15.1 |
| Licencia | MIT |
| Plataforma | Solo escritorio |
| Web del autor | https://github.com/jaminsmoke |
| Apoyo | https://github.com/sponsors/jaminsmoke |

## Estado Community (migración de id)

El listing antiguo (`composio-tools`, nombre «Vault Engine») queda **archivado** y no se desarchiva: el repo GitHub antiguo ya no existe. El nombre exacto «Vault Engine» sigue ocupado por ese entry, así que el producto nuevo se publica como **Vault Engine Tools** (`vault-engine`) en `jaminsmoke/obsidian-vault-engine`.

Alta: **New plugin** → URL del repo nuevo → release **0.8.1+**. Después, cada tag vía CI actualiza Community sin reenviar. Si el staff borra el archivado, se podrá renombrar el visible a «Vault Engine» sin cambiar el id.

Migración local: instala en `.obsidian/plugins/vault-engine/`; al primer arranque se copian ajustes desde `composio-tools` si existen.

## Texto de la ficha (español)

> Ejecuta las herramientas de tus apps conectadas a Composio sin salir de Obsidian. Conecta cuentas desde el panel, consulta el catálogo en Ajustes e inserta bloques `composio` en tus notas (datos, tablas, listas, formularios). También puedes automatizar con workflows bajo Lógica. Requiere una cuenta de Composio y funciona solo en escritorio.

## Texto de la ficha (inglés)

> Run your Composio tools without leaving Obsidian. Connect accounts from the side panel, browse the catalogue in Settings, and embed `composio` blocks in your notes (values, tables, lists, forms). You can also automate with workflows under Logic folders. Requires a Composio account; desktop only.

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
