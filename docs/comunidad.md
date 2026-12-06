# Ficha para el catálogo de Obsidian

Datos para [community.obsidian.md](https://community.obsidian.md/). El alta se hace con la cuenta de Obsidian, vinculando el GitHub del autor; no hay PR en `obsidian-releases`.

| Campo | Valor |
| --- | --- |
| Nombre | Composio Tools |
| ID | `composio-tools` |
| Autor | JaminSmoke |
| Repositorio | https://github.com/jaminsmoke/obsidian-composio-tools |
| Versión | 0.3.7 |
| Release | https://github.com/jaminsmoke/obsidian-composio-tools/releases/tag/0.3.7 |
| Descripción (manifiesto) | Run your Composio tools without leaving your notes, from a side panel or embedded blocks. |
| Versión mínima de Obsidian | 1.15.1 |
| Licencia | MIT |
| Plataforma | Solo escritorio |
| Web del autor | https://github.com/jaminsmoke |
| Apoyo | https://github.com/sponsors/jaminsmoke |

## Texto de la ficha (español)

> Ejecuta las herramientas de tus apps conectadas a Composio sin salir de Obsidian. El panel lateral permite buscar y ejecutar cualquier tool, y los bloques `composio` muestran datos, tablas, listas y formularios dentro de las notas, con caché y refresco. Requiere una cuenta de Composio y funciona solo en escritorio.

## Texto de la ficha (inglés)

> Run your Composio tools without leaving Obsidian. Browse and execute any tool from the side panel, or embed `value`, `fields`, `table`, `list`, `form` and `button` blocks in your notes with caching and refresh. Requires a Composio account; desktop only.

## Requisitos comprobados

- README con propósito, requisitos, instalación y ejemplo de bloque.
- `LICENSE` MIT en la raíz y en `package.json`.
- Manifiesto con `id`, `name`, `version`, `minAppVersion`, `description`, `author`, `authorUrl`, `fundingUrl`, `isDesktopOnly`; sin campos fuera del esquema.
- `id` único (sin coincidencias en `community-plugins.json`) y sin `obsidian`.
- Descripción de 89 caracteres, sin emoji, termina en punto y sin la palabra «Obsidian».
- Comandos sin el id del plugin.
- Solo se llama a `backend.composio.dev`; sin telemetría ni `eval`.
- Release con tag = versión y assets `main.js`, `manifest.json`, `styles.css` (y `versions.json`).
- Capturas reales en `docs/images/`.

## Pasos manuales

1. Entrar en community.obsidian.md con la cuenta de Obsidian.
2. Vincular el GitHub `jaminsmoke`.
3. Añadir el plugin con la URL del repositorio.
4. Revisar la descripción que propone el directorio y publicar.
