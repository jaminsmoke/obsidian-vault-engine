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

- 130 módulos TypeScript en `src/` (sin contar tests).
- 72 tests hermanos, 582 casos y 2 041 expectativas.
- 72 módulos con cobertura directa.
- 4 módulos con cobertura indirecta conocida.
- 54 módulos sin test hermano; cada uno tiene una decisión anotada (exento o hueco pendiente).

## Cobertura directa

| Módulo | Test hermano |
| --- | --- |
| `src/core/api/composio.ts` | `src/core/api/composio.test.ts` |
| `src/modules/documents/frames/helpers.ts` | `src/modules/documents/frames/helpers.test.ts` |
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
| `src/core/lib/catalog.ts` | `src/core/lib/catalog.test.ts` |
| `src/core/lib/default-settings.ts` | `src/core/lib/default-settings.test.ts` |
| `src/core/lib/disk-cache.ts` | `src/core/lib/disk-cache.test.ts` |
| `src/modules/documents/document-bar-target.ts` | `src/modules/documents/document-bar-target.test.ts` |
| `src/modules/documents/load-cache.ts` | `src/modules/documents/load-cache.test.ts` |
| `src/core/lib/errors.ts` | `src/core/lib/errors.test.ts` |
| `src/core/lib/execution-log.ts` | `src/core/lib/execution-log.test.ts` |
| `src/core/lib/execution-policy.ts` | `src/core/lib/execution-policy.test.ts` |
| `src/core/lib/guards.ts` | `src/core/lib/guards.test.ts` |
| `src/core/lib/json.ts` | `src/core/lib/json.test.ts` |
| `src/core/lib/key-shape.ts` | `src/core/lib/key-shape.test.ts` |
| `src/core/lib/limits.ts` | `src/core/lib/limits.test.ts` |
| `src/core/lib/open-external.ts` | `src/core/lib/open-external.test.ts` |
| `src/core/lib/posix.ts` | `src/core/lib/posix.test.ts` |
| `src/core/lib/release-notes.ts` | `src/core/lib/release-notes.test.ts` |
| `src/core/lib/safe-mode.ts` | `src/core/lib/safe-mode.test.ts` |
| `src/core/lib/scoped-key.ts` | `src/core/lib/scoped-key.test.ts` |
| `src/core/lib/secrets.ts` | `src/core/lib/secrets.test.ts` |
| `src/core/lib/secure.ts` | `src/core/lib/secure.test.ts` |
| `src/core/lib/security-card.ts` | `src/core/lib/security-card.test.ts` |
| `src/core/lib/settings-mapping.ts` | `src/core/lib/settings-mapping.test.ts` |
| `src/core/lib/snippet.ts` | `src/core/lib/snippet.test.ts` |
| `src/core/lib/tool-cache.ts` | `src/core/lib/tool-cache.test.ts` |
| `src/core/lib/tool-groups.ts` | `src/core/lib/tool-groups.test.ts` |
| `src/core/lib/tool-kind.ts` | `src/core/lib/tool-kind.test.ts` |
| `src/core/lib/user-ids.ts` | `src/core/lib/user-ids.test.ts` |
| `src/ui/settings/helpers.ts` | `src/ui/settings/helpers.test.ts` |
| `src/core/payload/action-value.ts` | `src/core/payload/action-value.test.ts` |
| `src/core/payload/collection.ts` | `src/core/payload/collection.test.ts` |
| `src/core/payload/execution.ts` | `src/core/payload/execution.test.ts` |
| `src/core/payload/format.ts` | `src/core/payload/format.test.ts` |
| `src/core/payload/table.ts` | `src/core/payload/table.test.ts` |
| `src/host/catalog-cache.ts` | `src/host/catalog-cache.test.ts` |
| `src/host/disconnect-all.ts` | `src/host/disconnect-all.test.ts` |
| `src/host/external-images.ts` | `src/host/external-images.test.ts` |
| `src/modules/documents/inline-render.ts` | `src/modules/documents/inline-render.test.ts` |
| `src/modules/workspaces/workflows/canvas/format.ts` | `src/modules/workspaces/workflows/canvas/format.test.ts` |
| `src/modules/workspaces/workflows/canvas/graph.ts` | `src/modules/workspaces/workflows/canvas/graph.test.ts` |
| `src/modules/workspaces/workflows/canvas/placement.ts` | `src/modules/workspaces/workflows/canvas/placement.test.ts` |
| `src/modules/workspaces/workflows/canvas/rewrite.ts` | `src/modules/workspaces/workflows/canvas/rewrite.test.ts` |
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
| `src/modules/workspaces/workflows/shared/base-ref.ts` | `src/modules/workspaces/workflows/shared/base-ref.test.ts` |
| `src/modules/workspaces/workflows/shared/extensions.ts` | `src/modules/workspaces/workflows/shared/extensions.test.ts` |
| `src/modules/workspaces/workflows/storage/rows.ts` | `src/modules/workspaces/workflows/storage/rows.test.ts` |
| `src/modules/workspaces/workflows/storage/swap.ts` | `src/modules/workspaces/workflows/storage/swap.test.ts` |
| `src/modules/workspaces/workflows/ui/output.ts` | `src/modules/workspaces/workflows/ui/output.test.ts` |
| `src/modules/workspaces/families/format.ts` | `src/modules/workspaces/families/format.test.ts` |
| `src/modules/workspaces/workpages/format.ts` | `src/modules/workspaces/workpages/format.test.ts` |
| `src/modules/workspaces/packages/format.ts` | `src/modules/workspaces/packages/format.test.ts` |
| `src/modules/workspaces/packages/gates.ts` | `src/modules/workspaces/packages/gates.test.ts` |
| `src/modules/workspaces/packages/package.ts` | `src/modules/workspaces/packages/package.test.ts` |

## Cobertura indirecta conocida

| Módulo | Lo ejerce |
| --- | --- |
| `src/core/i18n/en.ts` | `src/core/i18n/index.test.ts` (paridad de claves) |
| `src/core/i18n/es.ts` | `src/core/i18n/index.test.ts` (paridad de claves) |
| `src/core/payload/path.ts` | `src/core/payload/collection.test.ts` y tests de `payload/` |
| `src/modules/workspaces/paths.ts` | tests de `families/format` y `packages/format` |

## Sin test hermano

> [!warning] Revisar antes de crear test
> Esta es la lista exacta de módulos sin `*.test.ts` al lado. Cada uno tiene ya una decisión en la sección de auditoría de UI, frames y plugin o en las exenciones de payload/lib. No es una lista de deberes: es el mapa de lo que queda fuera de cobertura directa y por qué.

**`src/`**
- `main.ts`

**`src/modules/documents/frames/`**
- `actions.ts`
- `base.ts`
- `collections.ts`
- `factory.ts`
- `inline-editor.ts`
- `resolve.ts`
- `table.ts`
- `types.ts`
- `values.ts`

**`src/modules/documents/frames/form/`**
- `actions.ts` — DOM.
- `form.ts` — DOM; la validación pura vive en `values.ts` y está probada.

**`src/modules/documents/frames/load/`**
- (sin pendientes: `collection.ts` y `value.ts` cubiertos en P43)

**`src/modules/documents/frames/render/`**
- `list.ts` — DOM; el límite vive en `window.ts` y está probado.
- `timeline.ts` — DOM; el límite vive en `window.ts` y está probado.
- `value.ts` — DOM; el formato escalar ya está probado en `payload/format`.

**`src/modules/documents/`**
- `document-bar.ts` — DOM de Obsidian.
- `insert-frame-picker.ts` — selector y DOM de Obsidian.
- `insert-frame.ts` — inserción en la nota; usa `App` y `MarkdownView`.

**`src/core/lib/`**
- `gzip.ts`
- `timing.ts`
- `vault-path.ts` — adaptador de Obsidian; revisar en [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

**`src/core/payload/`**
- `column.ts` — exento: solo define el tipo `ComposioColumn`.
- `index.ts` — exento: barrel de reexportaciones.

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
- `types.ts` — exento: solo tipos.

**`src/modules/workspaces/workflows/storage/`**
- `vault.ts`

**`src/modules/workspaces/workflows/ui/`**
- `appearance.ts`
- `base-embed.ts`
- `card.ts`
- `config.ts`
- `inspector.ts`
- `picker.ts`

**`src/modules/workspaces/workpages/`**
- `view.ts`

**`src/modules/workspaces/packages/`**
- `commands.ts`
- `create.ts`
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
> - `frames/render/value.ts` — el formato escalar vive en `payload/format`.
> - `frames/form/form.ts` — la validación vive en `values.ts`.
>
> **Huecos reales pendientes**
> - Ninguno de la capa de frames: el resto es DOM puro (pintado de listas, timeline, value) o integración con Obsidian.
>
> **Exentos con motivo**
> - `ui/**` y `workflows/ui/**` — vistas, ajustes, modales y tarjetas sobre Obsidian/DOM.
> - `frames/base.ts`, `factory.ts`, `resolve.ts`, `inline-editor.ts`, `form/actions.ts`, `values.ts`, `collections.ts`, `actions.ts` — ciclo de vida del fence y render DOM.
> - `workpage/view.ts`, `storage/vault.ts` — vista e IO de Obsidian.
> - `plugin/settings-io.ts` — SecretStorage y `data.json`.
> - `main.ts` — ciclo de vida del plugin.
> - `frames/table.ts`, `frames/types.ts`, `workflows/nodes/types.ts`, `payload/column.ts`, `payload/index.ts` — tipos y reexports.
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
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de Canvas y workspaces|P41]] — `canvas/graph`, `canvas/placement` y `workspace/package` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]] — auditoría de `ui/`, `frames/`, `plugin/` y `workflows/ui/` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de carga y caché|P43]] — `frames/load/*`, `plugin/catalog-cache` y `plugin/inline-render` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de render y formularios|P44]] — `frames/render/*` y `frames/form/form` · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Reorganizar src en torno a Workspaces|P45]] — reestructuración de `src/` en torno a Workspaces · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]] — `src/modules` con Documents y Workspaces · Hecho.
> - [[Documentación/Desarrollo/Backlog/Fichas/Limpieza de duplicaciones en src|P47]] — duplicaciones y capas tras `modules/` · Hecho (0.5.41).
> - [[Documentación/Desarrollo/Backlog/Fichas/Contextualizar la base de src|P48]] — `core/` y `host/` para la base · **En curso** (fase 1 hecha, pendiente de release).

## Mantenimiento

- Al añadir un módulo, actualiza la tabla de cobertura directa o anota el motivo de exención en esta nota.
- Al mover o renombrar un módulo, mueve su test y actualiza las dos tablas.
- Al crear un test indirecto, pásalo a la tabla directa y quita el módulo de la lista de pendientes.
- No hace falta que esta nota sea exhaustiva al minuto: es el mapa de trabajo, no un informe de auditoría.
