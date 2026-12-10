# Ficha para el catálogo de Obsidian

Datos para [community.obsidian.md](https://community.obsidian.md/). El alta se hace con la cuenta de Obsidian, vinculando el GitHub del autor; no hay PR en `obsidian-releases`.

| Campo | Valor |
| --- | --- |
| Nombre | Vault Engine |
| ID | `composio-tools` |
| Autor | JaminSmoke |
| Repositorio | https://github.com/jaminsmoke/obsidian-composio-tools |
| Versión | 0.7.43 |
| Release | https://github.com/jaminsmoke/obsidian-composio-tools/releases/tag/0.7.43 |
| Ficha pública | https://community.obsidian.md/plugins/composio-tools |
| Perfil | https://community.obsidian.md/users/jaminsmoke |
| Descripción (manifiesto) | Turn your vault into a workflow engine: run Composio tools, blocks and automations from a side panel or embedded in your notes. |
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
- Capturas reales en [`docs/images/`](images/).

## Alta realizada

1. Sesión iniciada en community.obsidian.md con la cuenta de Obsidian.
2. GitHub vinculado: `jaminsmoke`.
3. Perfil público con el usuario `jaminsmoke`.
4. Plugin añadido con la URL del repositorio y ficha publicada el 6 de diciembre de 2026.

Revisión automática completada sobre 0.3.7 (`28b03fe`), sin fallos:

- **Pass**: comportamiento (Vault Read), verificación de build (reproduce `main.js` byte a byte) y ausencia de ofuscación.
- **Recomendaciones** (no bloquean): añadir attestations de GitHub a los assets y no adjuntar `versions.json` al release.
- **Avisos**: `minimatch` 9.0.9 en dependencias de desarrollo (advisory `>=7.0.0 <11.0.1`) y varios avisos de `@typescript-eslint` en `src/blocks.ts` y `src/secure.ts`.

El cuerpo de la ficha se genera desde `README.md`, que ahora está en inglés; el español vive en `README.es.md`. Las capturas viven en esta misma carpeta, en `images/`.

## 0.3.8

Publicada el 6 de diciembre de 2026 (`111c18b`) y revisada por el directorio:

- `src/secure.ts` codifica en base64 sin `Buffer` y `src/blocks.ts` tipa el valor de respaldo; sin avisos de `@typescript-eslint`.
- `minimatch` 11.0.10 en el lock (override de `eslint-plugin-n`): **Pass** en dependencias.
- Attestations de procedencia para `main.js` y `styles.css`: **Pass**.
- Verificación de build: reproduce `main.js` byte a byte. Comportamiento: **Pass**.
- `README.md` en inglés como principal y `README.es.md` en español.
- Única recomendación restante: no adjuntar `versions.json` al release.
