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
- Para una revisión visual, usa el CLI en segundo plano; en Windows, evita scripts de PowerShell que activen o minimicen ventanas.
- **Project Vault** (raíz del repo): Vault Engine activa «Detect all file extensions» y filtra ruido (`node_modules`, `.git`). Con consentimiento de **Iconic**, aplica iconos Lucide a zonas/subbóvedas. Bóveda CLI: `ObsidianVaultEngine`.
- **Raíces:** bóveda/git = raíz del repo (README, LICENSE, SECURITY, CONTRIBUTING, icono y `scripts/`); proyecto = `ObsidianVaultEngine/` (solo `Agents.md`, `Público/` y `Privado/`); programa/npm = `ObsidianVaultEngine/Público/Código/` (con `manifest.json`, `versions.json`, `main.js` y `styles.css`); manual público = `ObsidianVaultEngine/Público/Documental/docs/`; lógica = `ObsidianVaultEngine/Público/Lógica/` y `ObsidianVaultEngine/Privado/Lógica/`; sandbox = `ObsidianVaultEngine/Privado/Código/`. Comandos: `bun run --cwd ObsidianVaultEngine/Público/Código <script>`.

## Convenciones de shell

Los ejemplos están en `bash` (macOS, Linux y Git Bash en Windows). Los comandos del CLI son los mismos en PowerShell o `cmd`; allí solo cambian las comillas y la ruta del temporal. Ajusta el nombre de la bóveda si el tuyo no es el del repo:

```bash
VAULT=ObsidianVaultEngine
```

```powershell
$VAULT = "ObsidianVaultEngine"
```

## Cómo funciona (probado)

### CLI

- Forma: `obsidian vault=<bóveda> <comando> clave=valor`.
- **Siempre termina con código 0**, incluso con un archivo inexistente o un comando inválido. Nunca mires `$?`: mira la salida.
- La salida empieza con `\r\n`; `read` devuelve el markdown tal cual.
- Valores con espacios, entre comillas: `name="Mi Nota"`; `\n` y `\t` se interpretan.
- `eval` devuelve `=> <json>` y es fiable para consultar `app` (notas, vista activa, workspace).
- `dev:screenshot` escribe en el temporal del sistema (`%TEMP%` en Windows; `/tmp` o `$TMPDIR` en POSIX) como `obsidian-screenshot-<n>.png`, donde `<n>` lleva **espacios duros (U+00A0)** como separador de miles. La opción `path=` se ignora: hay que copiar con glob, no con la ruta impresa.
- En macOS, `$TMPDIR` es una carpeta por usuario (`/var/folders/…/T/`), no `/tmp`; el ejemplo de captura ya usa `SHOT_DIR="${TMPDIR:-/tmp}"`. Si un script lanzado desde Obsidian no hereda el valor, comprueba `echo "$TMPDIR"` antes de copiar.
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
VAULT=ObsidianVaultEngine
SHOT_DIR="${TMPDIR:-/tmp}"   # Git Bash monta /tmp sobre %TEMP%

# 1. Abrir la nota que se quiere revisar (mejor en pestaña nueva)
obsidian vault="$VAULT" open file=ObsidianVaultEngine/Público/Documental/Inicio newtab

# 2. Esperar a que rendericen los bloques y capturar desde Obsidian
obsidian vault="$VAULT" dev:screenshot

# 3. Copiar la captura más reciente
mkdir -p .tmp-visual
cp "$(ls -t "$SHOT_DIR"/obsidian-screenshot-*.png | head -1)" .tmp-visual/inicio.png
```

En PowerShell, el paso 3 equivalente:

```powershell
Copy-Item (Get-ChildItem "$env:TEMP\obsidian-screenshot-*.png" |
  Sort-Object LastWriteTime -Descending | Select-Object -First 1) .tmp-visual\inicio.png
```

Para comprobar un elemento concreto sin captura:

```bash
obsidian vault="$VAULT" dev:dom selector=".composio-block" total
obsidian vault="$VAULT" dev:console level=error limit=20
obsidian vault="$VAULT" eval code="app.workspace.activeLeaf?.view?.getViewType()"
```

Si no hace falta abrir otra nota, `dev:screenshot` captura la vista actual y no cambia la navegación. Para revisar una nota distinta, usa `newtab` y cierra la pestaña al terminar.

## Recetas

### Revisar los enlaces de la documentación activa

Esta consulta usa el índice de Obsidian para comprobar los destinos de las notas activas. El catálogo y el historial de fichas se revisan aparte.

```bash
VAULT=ObsidianVaultEngine
obsidian vault="$VAULT" eval 'code=Object.entries(app.metadataCache.unresolvedLinks).filter(([path, links]) => path.startsWith("P\u00fablico/Documental/Documentaci\u00f3n/") && path.endsWith(".md") && !path.includes("/Cat\u00e1logo/") && !path.includes("/Backlog/") && Object.keys(links).length)'
```

En PowerShell, ese `eval` va con comillas dobles por fuera y simples por dentro; el resto del comando no cambia.

El índice puede marcar como pendientes referencias de archivos `.canvas` que sí abren. Comprueba los nodos `file` directamente con `app.vault.getFileByPath(node.file)` y los wikilinks del Canvas con `app.metadataCache.getFirstLinkpathDest(link, canvas.path)`.

```bash
VAULT=ObsidianVaultEngine
SHOT_DIR="${TMPDIR:-/tmp}"

# leer, buscar, contar
obsidian vault="$VAULT" read file=Agents
obsidian vault="$VAULT" search query="MCP" limit=5
obsidian vault="$VAULT" eval code="app.vault.getMarkdownFiles().length"

# añadir dentro de una sección
obsidian vault="$VAULT" append file=Agents content="- nota" heading="En corto"

# captura: copiar la más reciente, no la ruta impresa
obsidian vault="$VAULT" dev:screenshot
cp "$(ls -t "$SHOT_DIR"/obsidian-screenshot-*.png | head -1)" shot.png
```

## Ver también

- [[Panel y uso]] — configuración del MCP local.
- [[Seguridad]] — token y certificado.
- [[Desarrollo]] — flujo de trabajo y publicación.
