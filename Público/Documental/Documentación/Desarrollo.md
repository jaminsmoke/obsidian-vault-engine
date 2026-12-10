---
tags:
  - composio
  - desarrollo
---

# 🛠️ Desarrollo

## Código

`C:\Users\jaminsmoke\Documents\Proyectos\Juegos\ObsidianComposioPlugin`

### Árbol objetivo (`src/`)

```text
src/
  main.ts                 # ciclo de vida del plugin
  styles.css              # reexporta estilos; el build empaqueta styles.css
  **/*.test.ts            # test hermano del módulo que cubre (SourceSide)
  core/                   # base compartida por módulos y UI
    composio/             # cliente REST, catálogo, tools, ejecución y ajustes
      client.ts catalog.ts user-ids.ts
      execution/ tools/ settings/
    data/                 # path, colección, formato, tabla, guards, json, posix
      index.ts guards.ts json.ts collection.ts
      paths/ format/
    security/             # cifrado, secretos, claves y modo seguro
      keys/ policy/
    runtime/              # caché, límites, tiempos, errores, vault y release notes
      errors.ts open-external.ts release-notes.ts vault-path.ts
      cache/ time/
    i18n/                 # es.ts + en.ts + t(); idioma de Obsidian, respaldo en inglés
  integrations/           # detección de Dataview/Templater y futuros adaptadores
    plugins.ts installer.ts
  modules/                # capacidades de producto
    documents/            # marcos, inserción y barra de documento
      inline-render.ts load-cache.ts
      insertion/
      frames/
        inline-editor.ts
        base/ entrypoints/ shared/ form/ load/ render/
    workspaces/           # paquetes del vault y runtime
      families/
      packages/
        manifest/ lifecycle/ ui/
      workflows/
        canvas/ engine/ nodes/ storage/ shared/
        ui/               # card/ inspector/ picker.ts
      workpages/          # formato y vista de work pages
  host/                   # ajustes, cachés e imágenes extraídos de main.ts
  ui/
    view/ settings/ styles/
```

### Naming y tamaño

- Archivos y carpetas en **kebab-case** (`settings-mapping.ts`, `safe-mode.ts`). Un solo segmento puede ser una palabra (`tab.ts`).
- Clases / tipos en **PascalCase**; funciones y variables en **camelCase**.
- Tope duro: **800 líneas** por archivo (`eslint` `max-lines`, en *error*; ver [[Público/Documental/Documentación/Desarrollo/Backlog/Fichas/Partir los monolitos base.ts y panel.ts e internacionalizar|partir monolitos]]). Cuentan sin líneas en blanco ni comentarios.
- Exclusiones solo si son inevitables y quedan anotadas en ese ítem.
- **Excepción de plural:** en `frames/` los entrypoints públicos son `values.ts` / `collections.ts` (tipos de marco), mientras `load/` y `render/` usan singular (`value.ts`, `collection.ts`) porque cargan o pintan **una** instancia. No unificar nombres sin un commit dedicado.
- **Tests junto al módulo:** `src/core/runtime/errors.test.ts` cubre `src/core/runtime/errors.ts`. No hay carpeta raíz `test/`.

### Tests (SourceSide + SourceMirror)

- **SourceSide:** el test vive al lado del archivo que representa, con el mismo nombre y `.test.ts`.
- **SourceMirror:** el test representa la versión actual del archivo. Si el módulo cambia, su test se actualiza en el mismo commit; no se conserva una expectativa de una versión anterior.
- Los fixtures van junto al test o en el ancestro común (`src/modules/workspaces/fixtures/`), nunca en una carpeta raíz de tests.
- El mapa de cobertura y los huecos pendientes están en [[Público/Documental/Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
- Política completa: [[Público/Documental/Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]].

### Patrón `this: Host` (módulos extraídos)

Cuando un método de clase se saca a un archivo (`plugin/`, `frames/load/`, `ui/view/`, `ui/settings/`), se declara como función con primer parámetro tipado `this: Host` y en la clase se asigna el campo:

```ts
// plugin/settings-io.ts
export async function loadSettings(this: ComposioToolsPlugin): Promise<void> { … }

// main.ts
loadSettings = loadSettings;
```

Así se conserva la API pública (`plugin.loadSettings()`) y el cuerpo puede vivir fuera del monolito. No usar imports dinámicos dentro del método para «arreglar» el `this`.

### Puntos de entrada actuales

- `src/main.ts` — ciclo de vida, comandos, estado de herramientas/apps y caché de marcos. `ComposioToolsPlugin` sigue siendo la entrada pública.
- `src/host/` — lógica sacada de `main.ts`: `settings-io` (cargar/guardar ajustes, clave), `external-images` (modo seguro de imágenes) y `catalog-cache` (caché en disco de tools y apps). Son funciones con `this: ComposioToolsPlugin` que `main.ts` asigna como campos de clase (`loadSettings = loadSettings`), así los métodos públicos no cambian.
- `src/core/composio/` — cliente REST v3.1 (`client.ts`), catálogo, tools, ejecución, política, log, ajustes por defecto y `settings.ts`.
- `src/ui/` — vista de **Conexiones** en `ui/view/` (entry `view/tab.ts`, `ComposioView` / `ItemView` en el right split; sin barrel), ajustes en `ui/settings/` y modales. Ejecutar/insertar viven en la nota, no en el leaf. La carpeta vault `Paneles/` (bloques workflow) es otro concepto.
- `src/modules/documents/` — barra de documento, selector e inserción de marcos, detección de notas y `composio:` en línea. Los marcos del fence viven en `documents/frames/`.
- `src/modules/documents/frames/` — marcos de documento (UI del fence `composio`): base + `load/`, `render/`, `form/`, `resolve.ts`. Helpers de datos compartidos en `core/data/` ([[Separar payload de tools y frames de documento|P29]]).
- `src/core/data/` — path, colección, formato y tabla compartidos con workflows, más `guards`, `json` y `posix`.
- `src/core/security/` — cifrado, secretos, claves acotadas, `safe-mode` y tarjeta de seguridad.
- `src/core/runtime/` — `limits` (TTL, esperas y topes `MAX_*`), `timing`, `disk-cache` (JSON en la carpeta del plugin, con gzip opcional), `errors`, `vault-path`, `open-external` y `release-notes`.
- `src/modules/workspaces/families/` — detección, etiquetas y clasificación de familias bajo `Workspaces/`.
- `src/modules/workspaces/packages/` — manifiesto `workspace.json`, creación, gates, escaneo, explorador y comandos.
- `src/modules/workspaces/workflows/shared/` — extensiones (`.workflow` / `.workpage` / `.base`) y `isValidBaseRef`.
- `src/modules/workspaces/workflows/` — Canvas, motor, nodos, storage y UI del workflow.
- `src/modules/workspaces/workpages/` — formato y vista de `.workpage`.
- `src/core/i18n/` — textos de la interfaz en `es` y `en` (`t("clave", { var })`). Las dos tablas deben tener las mismas claves; en tests se fija el idioma con `withLocale("es", () => …)`.
- `src/integrations/` — detección de Dataview/Templater, instalación asistida experimental y futuros adaptadores; no instala plugins sin confirmación.
- `main.js` — build que carga Obsidian.
- `src/styles.css` — entradas de estilos de cada sección. El build agrupa los estilos en `styles.css`.

## Build

CI y Release fijan **bun 1.4.0** (`.github/workflows`). Para subirla: cambia `bun-version` en `ci.yml` y `release.yml` a la vez, prueba en local y haz commit. Dependabot actualiza `bun` y `github-actions` semanalmente; CI ejecuta `bun audit --audit-level=high`.

Los comandos están en la sección [Development del README](https://github.com/jaminsmoke/obsidian-composio-tools#development). Copia `main.js`, `manifest.json` y `styles.css` a:

```text
<vault>/.obsidian/plugins/composio-tools/
```

## Bóvedas

- **Freemings**: `C:\Users\jaminsmoke\Documents\Proyectos\Juegos\Lemmings3D\docs`.
- **Plugin / Project Vault**: `C:\Users\jaminsmoke\Documents\Proyectos\Juegos\ObsidianComposioPlugin` (raíz del repo).

El plugin está instalado en las dos. La key cifrada se copió con la bóveda; funciona en el mismo usuario de Windows.

## API

- Base: `https://backend.composio.dev/api/v3.1`.
- Catálogo: `GET /tools`.
- Sesión: `POST /tool_router/session`.
- Ejecución: `POST /tool_router/session/{id}/execute`.
- Conexión: `POST /tool_router/session/{id}/link`.
- Cuentas: `GET /connected_accounts`.

## Documentación de desarrollo

- [[Público/Documental/Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] — capas, dependencias y decisiones estructurales.
- [[Público/Documental/Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]] — política SourceSide + SourceMirror, fixtures y herramientas.
- [[Público/Documental/Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] — mapa de tests y módulos sin test hermano.
- [[Público/Documental/Documentación/Desarrollo/Backlog/Backlog.base|Backlog]] — tablero único de trabajo. Cada ítem tiene una nota en `Backlog/Fichas/`; al mover la tarjeta se actualiza su estado. (Local: `Backlog/` y `Arquitectura/` no se versionan; un clon nuevo arranca sin ellas.)
- `Documentación/Desarrollo/Marcos/` — tipos de marco (alias histórico: Bloques), variables y revisión.
- `Documentación/Desarrollo/Conexiones/` — apps conectadas; cada una guarda su catálogo por familias. La carpeta Notion `Catálogo/Bloques/` es la familia de tools de Notion, no los marcos del plugin.
- `Documentación/Desarrollo/images/` — copia local de capturas (sandbox/fixtures); canónico público en `Público/Documental/docs/images/`.
- `Paneles/` — páginas funcionales que usan los marcos, fuera de la documentación.
