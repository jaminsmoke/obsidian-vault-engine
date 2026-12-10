---
tags:
  - composio
  - desarrollo
  - arquitectura
  - tests
---
# 📊 Cobertura actual

> [!info] Cómo leer este mapa
> **Cobertura directa** = el módulo tiene su `*.test.ts` hermano. **Cobertura indirecta** = no tiene test propio, pero otro test hermano lo ejerce de forma explícita. **Sin test hermano** = no hay test al lado; puede ser un hueco real o un exento justificado (UI, tipos, entrada). La política está en [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]].

## Resumen

- 132 módulos TypeScript en `src/` (sin contar tests).
- 81 tests hermanos, 656 casos y 2 298 expectativas.
- 74 módulos con cobertura directa.
- 4 módulos con cobertura indirecta conocida.
- 54 módulos sin test hermano; cada uno tiene una decisión anotada (exento o hueco pendiente).

## Cobertura directa

| Módulo | Test hermano |
| --- | --- |
| `src/core/composio/client.ts` | `src/core/composio/client.test.ts` |
| `src/modules/documents/frames/shared/helpers.ts` | `src/modules/documents/frames/shared/helpers.test.ts` |
| `src/modules/documents/frames/form/values.ts` | `src/modules/documents/frames/form/values.test.ts` |
| `src/modules/documents/frames/load/collection.ts` | `src/modules/documents/frames/load/collection.test.ts` |
| `src/modules/documents/frames/load/value.ts` | `src/modules/documents/frames/load/value.test.ts` |
| `src/modules/documents/frames/render/chart.ts` | `src/modules/documents/frames/render/chart.test.ts` |
| `src/modules/documents/frames/render/collection.ts` | `src/modules/documents/frames/render/collection.test.ts` |
| `src/modules/documents/frames/render/error.ts` | `src/modules/documents/frames/render/error.test.ts` |
| `src/modules/documents/frames/render/fields.ts` | `src/modules/documents/frames/render/fields.test.ts` |
| `src/modules/documents/frames/render/table.ts` | `src/modules/documents/frames/render/table.test.ts` |
| `src/modules/documents/frames/render/window.ts` | `src/modules/documents/frames/render/window.test.ts` |
| `src/core/i18n/index.ts` | `src/core/i18n/index.test.ts` |
| `src/integrations/plugins.ts` | `src/integrations/plugins.test.ts` |
| `src/integrations/installer.ts` | `src/integrations/installer.test.ts` |
| `src/core/composio/catalog.ts` | `src/core/composio/catalog.test.ts` |
| `src/core/composio/settings/settings/default-settings.ts` | `src/core/composio/settings/settings/default-settings.test.ts` |
| `src/core/runtime/cache/disk-cache.ts` | `src/core/runtime/cache/disk-cache.test.ts` |
| `src/modules/documents/insertion/document-bar-target.ts` | `src/modules/documents/insertion/document-bar-target.test.ts` |
| `src/modules/documents/load-cache.ts` | `src/modules/documents/load-cache.test.ts` |
| `src/core/runtime/errors.ts` | `src/core/runtime/errors.test.ts` |
| `src/core/composio/execution/execution-log.ts` | `src/core/composio/execution/execution-log.test.ts` |
| `src/core/composio/execution/execution-policy.ts` | `src/core/composio/execution/execution-policy.test.ts` |
| `src/core/data/guards.ts` | `src/core/data/guards.test.ts` |
| `src/core/data/json.ts` | `src/core/data/json.test.ts` |
| `src/core/security/keys/key-shape.ts` | `src/core/security/keys/key-shape.test.ts` |
| `src/core/runtime/time/limits.ts` | `src/core/runtime/time/limits.test.ts` |
| `src/core/runtime/open-external.ts` | `src/core/runtime/open-external.test.ts` |
| `src/core/data/paths/posix.ts` | `src/core/data/paths/posix.test.ts` |
| `src/core/runtime/release-notes.ts` | `src/core/runtime/release-notes.test.ts` |
| `src/core/security/policy/safe-mode.ts` | `src/core/security/policy/safe-mode.test.ts` |
| `src/core/security/keys/scoped-key.ts` | `src/core/security/keys/scoped-key.test.ts` |
| `src/core/security/keys/secrets.ts` | `src/core/security/keys/secrets.test.ts` |
| `src/core/security/keys/secure.ts` | `src/core/security/keys/secure.test.ts` |
| `src/core/security/policy/security-card.ts` | `src/core/security/policy/security-card.test.ts` |
| `src/core/composio/settings/settings.ts` | `src/core/composio/settings/settings.test.ts` |
| `src/core/composio/tools/snippet.ts` | `src/core/composio/tools/snippet.test.ts` |
| `src/core/composio/tools/tool-cache.ts` | `src/core/composio/tools/tool-cache.test.ts` |
| `src/core/composio/tools/tool-groups.ts` | `src/core/composio/tools/tool-groups.test.ts` |
| `src/core/composio/tools/tool-kind.ts` | `src/core/composio/tools/tool-kind.test.ts` |
| `src/core/composio/user-ids.ts` | `src/core/composio/user-ids.test.ts` |
| `src/ui/settings/helpers.ts` | `src/ui/settings/helpers.test.ts` |
| `src/core/composio/execution/action-value.ts` | `src/core/composio/execution/action-value.test.ts` |
| `src/core/data/collection.ts` | `src/core/data/collection.test.ts` |
| `src/core/composio/execution/execution.ts` | `src/core/composio/execution/execution.test.ts` |
| `src/core/data/format/format.ts` | `src/core/data/format/format.test.ts` |
| `src/core/data/format/table.ts` | `src/core/data/format/table.test.ts` |
| `src/host/catalog-cache.ts` | `src/host/catalog-cache.test.ts` |
| `src/host/disconnect-all.ts` | `src/host/disconnect-all.test.ts` |
| `src/host/external-images.ts` | `src/host/external-images.test.ts` |
| `src/modules/documents/inline-render.ts` | `src/modules/documents/inline-render.test.ts` |
| `src/modules/workspaces/workflows/document/format.ts` | `src/modules/workspaces/workflows/document/format.test.ts` |
| `src/modules/workspaces/workflows/document/graph.ts` | `src/modules/workspaces/workflows/document/graph.test.ts` |
| `src/modules/workspaces/workflows/canvas/placement.ts` | `src/modules/workspaces/workflows/canvas/placement.test.ts` |
| `src/modules/workspaces/workflows/document/rewrite.ts` | `src/modules/workspaces/workflows/document/rewrite.test.ts` |
| `src/modules/workspaces/workflows/engine/inputs.ts` | `src/modules/workspaces/workflows/engine/inputs.test.ts` |
| `src/modules/workspaces/workflows/engine/calls.ts` | `src/modules/workspaces/workflows/engine/calls.test.ts` |
| `src/modules/workspaces/workflows/engine/run.ts` | `src/modules/workspaces/workflows/engine/run.test.ts` |
| `src/modules/workspaces/workflows/engine/trace.ts` | `src/modules/workspaces/workflows/engine/trace.test.ts` |
| `src/modules/workspaces/workflows/engine/values.ts` | `src/modules/workspaces/workflows/engine/values.test.ts` |
| `src/modules/workspaces/workflows/nodes/inputs.ts` | `src/modules/workspaces/workflows/nodes/inputs.test.ts` |
| `src/modules/workspaces/workflows/nodes/library.ts` | `src/modules/workspaces/workflows/nodes/library.test.ts` |
| `src/modules/workspaces/workflows/nodes/outputs.ts` | `src/modules/workspaces/workflows/nodes/outputs.test.ts` |
| `src/modules/workspaces/workflows/nodes/parse.ts` | `src/modules/workspaces/workflows/nodes/parse.test.ts` |
| `src/modules/workspaces/workflows/nodes/read-tools.ts` | `src/modules/workspaces/workflows/nodes/read-tools.test.ts` |
| `src/modules/workspaces/workflows/nodes/state.ts` | `src/modules/workspaces/workflows/nodes/state.test.ts` |
| `src/modules/workspaces/workflows/nodes/summary.ts` | `src/modules/workspaces/workflows/nodes/summary.test.ts` |
| `src/modules/workspaces/workflows/editor/document.ts` | `src/modules/workspaces/workflows/editor/document.test.ts` |
| `src/modules/workspaces/workflows/editor/events.ts` | `src/modules/workspaces/workflows/editor/events.test.ts` (selector) y `editor/scene.test.ts` (cabeceras) |
| `src/modules/workspaces/workflows/editor/history.ts` | `src/modules/workspaces/workflows/editor/history.test.ts` |
| `src/modules/workspaces/workflows/editor/scene.ts` | `src/modules/workspaces/workflows/editor/scene.test.ts` |
| `src/modules/workspaces/workflows/shared/base-ref.ts` | `src/modules/workspaces/workflows/shared/base-ref.test.ts` |
| `src/modules/workspaces/workflows/shared/extensions.ts` | `src/modules/workspaces/workflows/shared/extensions.test.ts` |
| `src/modules/workspaces/workflows/storage/rows.ts` | `src/modules/workspaces/workflows/storage/rows.test.ts` |
| `src/modules/workspaces/workflows/storage/swap.ts` | `src/modules/workspaces/workflows/storage/swap.test.ts` |
| `src/modules/workspaces/workflows/ui/card/card/output.ts` | `src/modules/workspaces/workflows/ui/card/card/output.test.ts` |
| `src/modules/workspaces/families/format.ts` | `src/modules/workspaces/families/format.test.ts` |
| `src/modules/workspaces/workpages/format.ts` | `src/modules/workspaces/workpages/format.test.ts` |
| `src/modules/workspaces/packages/manifest/format.ts` | `src/modules/workspaces/packages/manifest/format.test.ts` |
| `src/modules/workspaces/packages/lifecycle/gates.ts` | `src/modules/workspaces/packages/lifecycle/gates.test.ts` |
| `src/modules/workspaces/packages/manifest/package.ts` | `src/modules/workspaces/packages/manifest/package.test.ts` |

## Cobertura indirecta conocida

| Módulo | Lo ejerce |
| --- | --- |
| `src/core/i18n/en.ts` | `src/core/i18n/index.test.ts` (paridad de claves) |
| `src/core/i18n/es.ts` | `src/core/i18n/index.test.ts` (paridad de claves) |
| `src/core/data/paths/path.ts` | `src/core/data/collection.test.ts` y tests de `core/data` |
| `src/modules/workspaces/paths.ts` | tests de `families/format` y `packages/format` |
| `src/modules/workspaces/workflows/nodes/event-presentation.ts` | `editor/events.test.ts`, `editor/scene.test.ts` y `nodes/summary.test.ts` |

## Sin test hermano

> [!warning] Revisar antes de crear test
> Esta es la lista exacta de módulos sin `*.test.ts` al lado. Cada uno tiene ya una decisión en la sección de auditoría de UI, frames y plugin o en las exenciones de `core/data` y `core/runtime`. No es una lista de deberes: es el mapa de lo que queda fuera de cobertura directa y por qué.

**`src/`**
- `main.ts`

**`src/modules/documents/frames/`**
- `inline-editor.ts` — DOM del fence.

**`src/modules/documents/frames/base/`**
- `base.ts`, `factory.ts`, `resolve.ts` — ciclo de vida del marco.

**`src/modules/documents/frames/entrypoints/`**
- `actions.ts`, `collections.ts`, `values.ts` — clases de marco.

**`src/modules/documents/frames/shared/`**
- `helpers.ts`, `table.ts`, `types.ts` — helpers, reexport y tipos.

**`src/modules/documents/frames/form/`**
- `actions.ts` — DOM.
- `form.ts` — DOM; la validación pura vive en `values.ts` y está probada.

**`src/modules/documents/frames/load/`**
- (sin pendientes: `collection.ts` y `value.ts` cubiertos en P43)

**`src/modules/documents/frames/render/`**
- `list.ts` — DOM; el límite vive en `window.ts` y está probado.
- `timeline.ts` — DOM; el límite vive en `window.ts` y está probado.
- `value.ts` — DOM; el formato escalar ya está probado en `core/data/format`.

**`src/modules/documents/insertion/`**
- `document-bar.ts` — DOM de Obsidian.
- `insert-frame-picker.ts` — selector y DOM de Obsidian.
- `insert-frame.ts` — inserción en la nota; usa `App` y `MarkdownView`.

**`src/core/runtime/`**
- `gzip.ts`
- `timing.ts`
- `vault-path.ts` — adaptador de Obsidian; revisar en [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

**`src/core/data/`**
- `index.ts` — exento: barrel de reexportaciones.

**`src/core/data/format/`**
- `column.ts` — exento: solo define el tipo `ComposioColumn`.

**`src/host/`**
- `settings-io.ts`

**`src/ui/`**
- `execution-log-modal.ts`
- `modals.ts`
- `onboarding.ts`

**`src/ui/settings/`**
- `accounts.ts`
- `appearance.ts`
- `connection.ts`
- `definitions.ts`
- `status.ts`
- `tab.ts`

**`src/ui/view/`**
- `connections.ts`
- `helpers.ts`
- `tab.ts`

**`src/modules/workspaces/workflows/canvas/`**
- `commands.ts`
- `edit.ts`
- `insert.ts`
- `locator.ts`
- `native.ts`

**`src/modules/workspaces/workflows/engine/`**
- `controller.ts` — depende de `obsidian` y del plugin; revisar en [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

**`src/modules/workspaces/workflows/nodes/`**
- `event-presentation.ts` — metadatos de los disparadores, con cobertura indirecta en la escena y el selector.
- `types.ts` — exento: solo tipos.

**`src/modules/workspaces/workflows/storage/`**
- `vault.ts`

**`src/modules/workspaces/workflows/ui/`**
- `picker.ts`

**`src/modules/workspaces/workflows/ui/card/`**
- `appearance.ts`
- `base-embed.ts`
- `card.ts`

**`src/modules/workspaces/workflows/ui/inspector/`**
- `config.ts`
- `inspector.ts`

**`src/modules/workspaces/workpages/`**
- `view.ts`

**`src/modules/workspaces/packages/lifecycle/`**
- `create.ts`

**`src/modules/workspaces/packages/ui/`**
- `commands.ts`
- `explorer.ts`

## Decisiones de UI, frames y plugin (P42)

> [!info] Auditoría cerrada
> Cada módulo de la capa acoplada tiene una decisión: **test hermano**, **hueco pendiente** o **exento con motivo**.
>
> **Con test hermano**
> - `ui/settings/helpers.ts` — badges de almacén, pistas y tamaños.
> - `plugin/external-images.ts` — alta de hosts permitidos (`mountExternalImage` es DOM y queda exento).
> - `plugin/disconnect-all.ts` — borrado local y corte temprano si no se puede quitar la clave.
> - `plugin/catalog-cache.ts` y `plugin/inline-render.ts` — añadidos en P43.
> - `frames/load/collection.ts` y `frames/load/value.ts` — añadidos en P43.
> - `frames/render/collection.ts` y `error.ts` — despacho y marcador de error.
> - `frames/render/window.ts`, `table.ts`, `chart.ts` y `fields.ts` — añadidos en P44.
> - `frames/form/values.ts` — validación y conversión de campos, añadida en P44.
>
> **Exentos por DOM con la parte pura ya cubierta**
> - `frames/render/list.ts` y `timeline.ts` — el límite vive en `window.ts`.
> - `frames/render/value.ts` — el formato escalar vive en `core/data/format`.
> - `frames/form/form.ts` — la validación vive en `values.ts`.
> - `ui/card/appearance.ts` — el resumen y el estado viven en `nodes/summary.ts` y `nodes/state.ts`, con test; el pintado de iconos es DOM.
>
> **Editor integrado**
> - `editor/document.ts`, `editor/history.ts` y `editor/scene.ts` tienen test hermano.
> - `editor/controls.ts`, `surface.ts`, `native.ts` y `view.ts` se verifican en Obsidian. El inspector derecho usa `ui/inspector/inspector.ts`, `node-editor.ts`, `graph-controls.ts` y `results.ts` para el DOM. El historial y la reescritura del documento tienen pruebas unitarias.
>
> **Huecos reales pendientes**
> - Ninguno de la capa de frames: el resto es DOM puro (pintado de listas, timeline, value) o integración con Obsidian.
>
> **Exentos con motivo**
> - `ui/**` y `workflows/ui/**` — vistas, ajustes, modales y tarjetas sobre Obsidian/DOM.
> - `frames/base/base.ts`, `base/factory.ts`, `base/resolve.ts`, `inline-editor.ts`, `form/actions.ts`, `entrypoints/values.ts`, `entrypoints/collections.ts`, `entrypoints/actions.ts` — ciclo de vida del fence y render DOM.
> - `workpage/view.ts`, `storage/vault.ts` — vista e IO de Obsidian.
> - `plugin/settings-io.ts` — SecretStorage y `data.json`.
> - `main.ts` — ciclo de vida del plugin.
> - `modules/documents/frames/shared/table.ts`, `modules/documents/frames/shared/types.ts`, `modules/workspaces/workflows/nodes/types.ts`, `core/data/format/column.ts`, `core/data/index.ts` — tipos y reexports.
> - `lib/vault-path.ts`, `workflows/engine/controller.ts` — adaptadores finos de Obsidian; su lógica de decisión se ejerce desde `workspace/package` y `engine/run`, y se extrae si crece.

## Huecos puros prioritarios

> [!tip] Orden sugerido
> P39–P44 cerraron la base pura, el motor, Canvas/workspaces, UI, carga/caché y render/formularios. Ya no quedan huecos de lógica pura en `frames/`:
>
> - El pintado DOM restante (`list`, `timeline`, `value`) y la vista de Obsidian quedan exentos.
> - Los adaptadores (`ui/`, `workflows/ui/`, `main.ts`, `plugin/settings-io`, `lib/vault-path`, `engine/controller`) siguen exentos hasta que su lógica pura se separe.

## Plan de cobertura

> [!todo] Fichas del plan
> El trabajo se hace en cuatro frentes, uno tras otro. Se cierran cuando su release correspondiente esté publicado.
>
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de payload, lib y shared|P39]] — `payload/`, `lib/` y `workflows/shared/` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura del motor y los nodos|P40]] — `engine/`, `nodes/` y `storage/rows` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de Canvas y workspaces|P41]] — `document/graph`, `canvas/placement` y `workspace/package` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]] — auditoría de `ui/`, `frames/`, `plugin/` y `workflows/ui/` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de carga y caché|P43]] — `frames/load/*`, `plugin/catalog-cache` y `plugin/inline-render` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de render y formularios|P44]] — `frames/render/*` y `frames/form/form` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Reorganizar src en torno a Workspaces|P45]] — reestructuración de `src/` en torno a Workspaces · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]] — `src/modules` con Documents y Workspaces · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Limpieza de duplicaciones en src|P47]] — duplicaciones y capas tras `modules/` · Hecho (0.5.41).
> - [[Documentación/Desarrollo/Backlog/Fichas/Contextualizar la base de src|P48]] — `core/` y `host/` para la base · Hecho (0.5.42).
> - [[Documentación/Desarrollo/Backlog/Fichas/Separar core por dominio|P49]] — `composio`, `data`, `security`, `runtime` · Hecho (0.5.43).
> - [[Documentación/Desarrollo/Backlog/Fichas/Subdividir carpetas planas|P50]] — subniveles en core y modules · Hecho (0.5.44).
> - [[Documentación/Desarrollo/Backlog/Fichas/Extraer la guía de Workflows a docs|P51]] — guía pública de Workflows a `docs/` · Hecho (0.5.45).
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]] — detección y consentimiento de Dataview/Templater · Hecho (0.5.46).
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador y nodo `dataview` (LIST/TABLE) · Hecho (0.5.49).
> - [[Documentación/Desarrollo/Backlog/Fichas/Instalación asistida de plugins recomendados|P54]] — instalar/habilitar con la API interna, con confirmación · Hecho (0.5.47; instalación automática al guardar desde 0.5.48).
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] — coste/beneficio de integrar vs hacerlo · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — auditoría y reparto; P57–P60 hechas · Hecho (revisión).
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] — `{{input.*}}` en `query` · Hecho (0.5.50).
> - [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]] — `origin` y `this` predecibles · Hecho (0.5.50).
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] — formulario `query`/`limit`/`origin` · Hecho (0.5.51).
> - [[Documentación/Desarrollo/Backlog/Fichas/Soporte TASK en el nodo Dataview|P60]] — tareas aplanadas a filas · Hecho (0.5.51).
> - [[Documentación/Desarrollo/Backlog/Fichas/Piloto real de Dataview en un workflow|P61]] — paquete real de cobertura con Dataview · Hecho (mantener; tabla vía P62).
> - [[Documentación/Desarrollo/Backlog/Fichas/Tabla automática para salidas de registros|P62]] — tabla automática para arrays de registros en work pages · Hecho (0.5.52).
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — auditoría de formularios, inspector y Templater · Hecho (revisión; P64/P65 hechas).
> - [[Documentación/Desarrollo/Backlog/Fichas/Opciones de formulario desde Dataview|P64]] — selects desde DQL · Hecho (0.5.53).
> - [[Documentación/Desarrollo/Backlog/Fichas/Probar consultas de Dataview desde el inspector|P65]] — vista previa de la consulta · Hecho (0.5.53).
> - [[Documentación/Desarrollo/Backlog/Fichas/Crear notas con Templater desde workflows|P66]] — nodo Templater para crear notas · Hecho (0.5.54).
> - [[Documentación/Desarrollo/Backlog/Fichas/Piloto real de Templater en un workflow|P67]] — paquete real de acta con Templater · Hecho (mantener).
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar plugins para la barra y otras integraciones|P68]] — auditoría de toolbars y composición por comandos · Hecho (revisión).
> - [[Documentación/Desarrollo/Backlog/Fichas/Barra de documento opcional y comandos por marco|P69]] — ocultar la barra y comandos por tipo de marco · Hecho (0.5.55; barra sustituida por P70).
> - [[Documentación/Desarrollo/Backlog/Fichas/Editing Toolbar como dependencia y retirar la barra propia|P70]] — Editing Toolbar obligatorio y submenú Composio · Hecho (0.5.56).
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]] — familia event, page-open y custom · Hecho (revisión).
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]] — núcleo `event` + manual · Hecho (0.6.0).
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]] — selector, inspector y migración de `start` · Hecho (0.6.0).
> - [[Documentación/Desarrollo/Backlog/Fichas/Evento page-open en work pages|P74]] — auto-run una vez al abrir · Hecho (0.6.1).
> - [[Documentación/Desarrollo/Backlog/Fichas/Eventos custom y comando de disparo|P75]] — evento con nombre y API · Hecho (0.6.2).
> - [[Documentación/Desarrollo/Backlog/Fichas/Otros triggers de workflow|P76]] — file-open, interval, schedule · Por hacer (sin fecha).

## Mantenimiento

- Al añadir un módulo, actualiza la tabla de cobertura directa o anota el motivo de exención en esta nota.
- Al mover o renombrar un módulo, mueve su test y actualiza las dos tablas.
- Al crear un test indirecto, pásalo a la tabla directa y quita el módulo de la lista de pendientes.
- No hace falta que esta nota sea exhaustiva al minuto: es el mapa de trabajo, no un informe de auditoría.
