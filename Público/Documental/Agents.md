---
tags:
  - composio
  - agentes
---

# 🤖 Agents

> [!success] Regla: CLI primero
> El **CLI oficial de Obsidian** es la opción preferida para casi todo: leer y escribir notas, buscar, ejecutar comandos, inspeccionar la interfaz, hacer capturas y revisar el resultado. Funciona en segundo plano, sin traer la ventana al frente ni simular clics.
>
> El **MCP local** (Local REST API) queda como alternativa estructurada para contenido, escritura con concurrencia y eventos. No hace falta para revisiones visuales.

## Capacidades

| Capacidad | CLI `obsidian` | MCP |
| --- | --- | --- |
| Leer / escribir notas | `read`, `create`, `append`, `prepend` | `vault_read`, `vault_write`, `vault_append` |
| Editar por sección | `append heading=`, `property:set` | `vault_patch` (heading, bloque, frontmatter, `ifMatch`) |
| Buscar | `search`, `search:context` | `search_simple`, `search_query` (JsonLogic) |
| Inventario | `files`, `folders`, `tags`, `outline` | `vault_list`, `tag_list` |
| Mover / copiar / borrar | `move`, `rename`, `delete` | `vault_move`, `vault_copy`, `vault_delete` |
| Comandos y UI | `commands`, `command id=`, `open`, `tabs` | `command_list`, `command_execute`, `open_file` |
| Adjuntos | `files ext=`, `file` | `vault_read_binary`, `vault_get_upload_url` |
| Ajustes del vault | `plugins`, `themes`, `snippets`, `properties` | — |
| Historial y sync | `history:*`, `sync:*`, `diff` | — |
| Revisión visual | `dev:screenshot`, `dev:dom`, `dev:css`, `dev:console`, `dev:errors`, `eval` | — |
| Eventos en vivo | — | `events_get_listener_url` (SSE) |

## En corto

- **CLI oficial**: vía principal. Cubre contenido, búsqueda, comandos, ajustes, historial, sync, consola, DOM, CSS, capturas y `eval`.
- **MCP**: segunda vía. Útil para lecturas estructuradas, parches con `ifMatch` y escuchar cambios; no sustituye al CLI para revisar la interfaz.
- Las dos necesitan Obsidian abierto. El CLI acepta `vault=<nombre>` cuando hay más de una bóveda.
- Para una revisión visual, usa el CLI en segundo plano y evita scripts de PowerShell que activen o minimicen ventanas.
- **Project Vault** (raíz del repo): Vault Engine activa «Detect all file extensions» y filtra ruido (`node_modules`, `.git`). Con consentimiento de **Iconic**, aplica iconos Lucide a zonas/subbóvedas. Bóveda CLI: `ObsidianComposioPlugin`.
- **Raíces:** bóveda/git = raíz del repo; programa/npm = `Público/Código/`; manual público = `Público/Documental/docs/`; sandbox = `Privado/Código/`. Comandos: `bun run --cwd Público/Código <script>`.

## Cómo funciona (probado)

### CLI

- Forma: `obsidian vault=<bóveda> <comando> clave=valor`.
- **Siempre termina con código 0**, incluso con un archivo inexistente o un comando inválido. Nunca mires `$?`: mira la salida.
- La salida empieza con `\r\n`; `read` devuelve el markdown tal cual.
- Valores con espacios, entre comillas: `name="Mi Nota"`; `\n` y `\t` se interpretan.
- `eval` devuelve `=> <json>` y es fiable para consultar `app` (notas, vista activa, workspace).
- `dev:screenshot` escribe en `%TEMP%` como `obsidian-screenshot-<n>.png`, donde `<n>` lleva **espacios duros (U+00A0)** como separador de miles. La opción `path=` se ignora: hay que copiar con glob, no con la ruta impresa.
- `dev:dom` devuelve vacío, aunque `dev:errors` y `dev:console` sí responden.
- `dev:console` y `dev:errors` sirven para comprobar que un bloque no dejó errores tras renderizar.

### MCP

- Las 20 tools se comportan como funciones: los errores sí son explícitos, al contrario que el CLI.
- `vault_patch` acepta `ifMatch` para no pisar cambios ajenos; es la vía buena para editar por sección.
- `search_query` evalúa JsonLogic sobre frontmatter, tags y `stat`.
- Requiere Obsidian abierto, igual que el CLI.

## Revisiones visuales

Secuencia preferida, sin traer la ventana al frente ni usar el ratón:

```bash
# 1. Abrir la nota que se quiere revisar (mejor en pestaña nueva)
obsidian vault=ObsidianComposioPlugin open file=Público/Documental/Inicio newtab

# 2. Esperar a que rendericen los bloques y capturar desde Obsidian
obsidian vault=ObsidianComposioPlugin dev:screenshot

# 3. Copiar la captura más reciente
cp "$(ls -t /c/Users/<usuario>/AppData/Local/Temp/obsidian-screenshot-*.png | head -1)" .tmp-visual/inicio.png
```

Para comprobar un elemento concreto sin captura:

```bash
obsidian vault=ObsidianComposioPlugin dev:dom selector=".composio-block" total
obsidian vault=ObsidianComposioPlugin dev:console level=error limit=20
obsidian vault=ObsidianComposioPlugin eval code="app.workspace.activeLeaf?.view?.getViewType()"
```

Si no hace falta abrir otra nota, `dev:screenshot` captura la vista actual y no cambia la navegación. Para revisar una nota distinta, usa `newtab` y cierra la pestaña al terminar.

## Recetas

### Revisar los enlaces de la documentación activa

Esta consulta usa el índice de Obsidian para comprobar los destinos de las notas activas. El catálogo y el historial de fichas se revisan aparte.

```powershell
obsidian vault=ObsidianComposioPlugin eval 'code=Object.entries(app.metadataCache.unresolvedLinks).filter(([path, links]) => path.startsWith("P\u00fablico/Documental/Documentaci\u00f3n/") && path.endsWith(".md") && !path.includes("/Cat\u00e1logo/") && !path.includes("/Backlog/") && Object.keys(links).length)'
```

El índice puede marcar como pendientes referencias de archivos `.canvas` que sí abren. Comprueba los nodos `file` directamente con `app.vault.getFileByPath(node.file)` y los wikilinks del Canvas con `app.metadataCache.getFirstLinkpathDest(link, canvas.path)`.

```bash
# leer, buscar, contar
obsidian vault=ObsidianComposioPlugin read file=Público/Documental/Agents
obsidian vault=ObsidianComposioPlugin search query="MCP" limit=5
obsidian vault=ObsidianComposioPlugin eval code="app.vault.getMarkdownFiles().length"

# añadir dentro de una sección
obsidian vault=ObsidianComposioPlugin append file=Público/Documental/Agents content="- nota" heading="En corto"

# captura: copiar la más reciente, no la ruta impresa
obsidian vault=ObsidianComposioPlugin dev:screenshot
cp "$(ls -t /c/Users/<usuario>/AppData/Local/Temp/obsidian-screenshot-*.png | head -1)" shot.png
```

## Ver también

- [[Panel y uso]] — configuración del MCP local.
- [[Seguridad]] — token y certificado.
- [[Desarrollo]] — flujo de trabajo y publicación.
