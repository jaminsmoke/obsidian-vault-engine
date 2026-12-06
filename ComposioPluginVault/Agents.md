---
tags:
  - composio
  - agentes
---

# 🤖 Agents

> [!summary] Dos vías de acceso
> Un agente puede trabajar sobre la bóveda por **MCP** (Local REST API) o por el **CLI** oficial `obsidian`. Las dos necesitan Obsidian abierto; el CLI además necesita `vault=<nombre>` cuando hay más de una bóveda.

## Legends

| Capacidad | MCP | CLI |
| --- | --- | --- |
| Leer / escribir notas | `vault_read`, `vault_write`, `vault_append` | `read`, `create`, `append`, `prepend` |
| Editar por sección | `vault_patch` (heading, bloque, frontmatter, `ifMatch`) | `append heading=`, `property:set` |
| Buscar | `search_simple`, `search_query` (JsonLogic) | `search`, `search:context` |
| Inventario | `vault_list`, `tag_list` | `files`, `folders`, `tags`, `outline` |
| Mover / copiar / borrar | `vault_move`, `vault_copy`, `vault_delete` | `move`, `rename`, `delete` |
| Comandos y UI | `command_list`, `command_execute`, `open_file` | `commands`, `command id=`, `open`, `tabs` |
| Adjuntos | `vault_read_binary`, `vault_get_upload_url` | `files ext=`, `file` |
| Ajustes del vault | — | `plugins`, `themes`, `snippets`, `properties` |
| Historial y sync | — | `history:*`, `sync:*`, `diff` |
| Ver la interfaz | — | `dev:screenshot`, `dev:dom`, `dev:css`, `dev:console`, `eval` |
| Eventos en vivo | `events_get_listener_url` (SSE) | — |

## En corto

- **MCP**: 20 tools, estructuradas y con concurrencia optimista; ideal para leer, parchear y escuchar cambios.
- **CLI**: cubre más superficie (plugins, temas, sync, historial, tareas, bases) y permite inspeccionar y fotografiar la interfaz.
- En la práctica: MCP para el contenido, CLI para el entorno.
- `dev:screenshot` sí funciona: escribe en `%TEMP%` e imprime la ruta (con un detalle tramposo, ver abajo).

## Cómo funciona (probado)

### CLI

- Forma: `obsidian vault=<bóveda> <comando> clave=valor`.
- **Siempre termina con código 0**, incluso con un archivo inexistente o un comando inválido. Nunca mires `$?`: mira la salida.
- La salida empieza con `\r\n`; `read` devuelve el markdown tal cual.
- Valores con espacios, entre comillas: `name="Mi Nota"`; `\n` y `\t` se interpretan.
- `eval` devuelve `=> <json>` y es fiable para consultar `app` (notas, vista activa, workspace).
- `dev:screenshot` escribe en `%TEMP%` como `obsidian-screenshot-<n>.png`, donde `<n>` lleva **espacios duros (U+00A0)** como separador de miles. La opción `path=` se ignora: hay que copiar con glob, no con la ruta impresa.
- `dev:dom` devuelve vacío, aunque `dev:errors` y `dev:console` sí responden.

### MCP

- Las 20 tools se comportan como funciones: los errores sí son explícitos, al contrario que el CLI.
- `vault_patch` acepta `ifMatch` para no pisar cambios ajenos; es la vía buena para editar por sección.
- `search_query` evalúa JsonLogic sobre frontmatter, tags y `stat`.
- Requiere Obsidian abierto, igual que el CLI.

## Recetas

```bash
# leer, buscar, contar
obsidian vault=ComposioPluginVault read file=Agents
obsidian vault=ComposioPluginVault search query="MCP" limit=5
obsidian vault=ComposioPluginVault eval code="app.vault.getMarkdownFiles().length"

# añadir dentro de una sección
obsidian vault=ComposioPluginVault append file=Agents content="- nota" heading="Legends"

# captura: copiar la más reciente, no la ruta impresa
cp "$(ls -t /c/Users/<usuario>/AppData/Local/Temp/obsidian-screenshot-*.png | head -1)" shot.png
```

## Ver también

- [[Panel y uso]] — configuración del MCP local.
- [[Seguridad]] — token y certificado.
