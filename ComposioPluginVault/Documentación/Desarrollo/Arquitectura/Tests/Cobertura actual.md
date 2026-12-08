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

- 124 módulos TypeScript en `src/` (sin contar tests).
- 55 tests hermanos, 479 casos y 1 836 expectativas.
- 55 módulos con cobertura directa.
- 3 módulos con cobertura indirecta conocida.
- 66 módulos sin test hermano; de ellos, una parte son exentos por DOM/Obsidian/tipos.

## Cobertura directa

| Módulo | Test hermano |
| --- | --- |
| `src/api/composio.ts` | `src/api/composio.test.ts` |
| `src/frames/helpers.ts` | `src/frames/helpers.test.ts` |
| `src/i18n/index.ts` | `src/i18n/index.test.ts` |
| `src/lib/catalog.ts` | `src/lib/catalog.test.ts` |
| `src/lib/default-settings.ts` | `src/lib/default-settings.test.ts` |
| `src/lib/disk-cache.ts` | `src/lib/disk-cache.test.ts` |
| `src/lib/document-bar-target.ts` | `src/lib/document-bar-target.test.ts` |
| `src/lib/errors.ts` | `src/lib/errors.test.ts` |
| `src/lib/execution-log.ts` | `src/lib/execution-log.test.ts` |
| `src/lib/execution-policy.ts` | `src/lib/execution-policy.test.ts` |
| `src/lib/guards.ts` | `src/lib/guards.test.ts` |
| `src/lib/json.ts` | `src/lib/json.test.ts` |
| `src/lib/key-shape.ts` | `src/lib/key-shape.test.ts` |
| `src/lib/limits.ts` | `src/lib/limits.test.ts` |
| `src/lib/open-external.ts` | `src/lib/open-external.test.ts` |
| `src/lib/posix.ts` | `src/lib/posix.test.ts` |
| `src/lib/release-notes.ts` | `src/lib/release-notes.test.ts` |
| `src/lib/safe-mode.ts` | `src/lib/safe-mode.test.ts` |
| `src/lib/scoped-key.ts` | `src/lib/scoped-key.test.ts` |
| `src/lib/secrets.ts` | `src/lib/secrets.test.ts` |
| `src/lib/secure.ts` | `src/lib/secure.test.ts` |
| `src/lib/security-card.ts` | `src/lib/security-card.test.ts` |
| `src/lib/settings-mapping.ts` | `src/lib/settings-mapping.test.ts` |
| `src/lib/snippet.ts` | `src/lib/snippet.test.ts` |
| `src/lib/tool-cache.ts` | `src/lib/tool-cache.test.ts` |
| `src/lib/tool-groups.ts` | `src/lib/tool-groups.test.ts` |
| `src/lib/user-ids.ts` | `src/lib/user-ids.test.ts` |
| `src/payload/action-value.ts` | `src/payload/action-value.test.ts` |
| `src/payload/collection.ts` | `src/payload/collection.test.ts` |
| `src/payload/execution.ts` | `src/payload/execution.test.ts` |
| `src/payload/format.ts` | `src/payload/format.test.ts` |
| `src/payload/table.ts` | `src/payload/table.test.ts` |
| `src/workflows/canvas/format.ts` | `src/workflows/canvas/format.test.ts` |
| `src/workflows/canvas/graph.ts` | `src/workflows/canvas/graph.test.ts` |
| `src/workflows/canvas/placement.ts` | `src/workflows/canvas/placement.test.ts` |
| `src/workflows/canvas/rewrite.ts` | `src/workflows/canvas/rewrite.test.ts` |
| `src/workflows/engine/inputs.ts` | `src/workflows/engine/inputs.test.ts` |
| `src/workflows/engine/calls.ts` | `src/workflows/engine/calls.test.ts` |
| `src/workflows/engine/run.ts` | `src/workflows/engine/run.test.ts` |
| `src/workflows/engine/trace.ts` | `src/workflows/engine/trace.test.ts` |
| `src/workflows/engine/values.ts` | `src/workflows/engine/values.test.ts` |
| `src/workflows/nodes/inputs.ts` | `src/workflows/nodes/inputs.test.ts` |
| `src/workflows/nodes/library.ts` | `src/workflows/nodes/library.test.ts` |
| `src/workflows/nodes/outputs.ts` | `src/workflows/nodes/outputs.test.ts` |
| `src/workflows/nodes/parse.ts` | `src/workflows/nodes/parse.test.ts` |
| `src/workflows/nodes/read-tools.ts` | `src/workflows/nodes/read-tools.test.ts` |
| `src/workflows/shared/base-ref.ts` | `src/workflows/shared/base-ref.test.ts` |
| `src/workflows/shared/extensions.ts` | `src/workflows/shared/extensions.test.ts` |
| `src/workflows/storage/rows.ts` | `src/workflows/storage/rows.test.ts` |
| `src/workflows/storage/swap.ts` | `src/workflows/storage/swap.test.ts` |
| `src/workflows/ui/output.ts` | `src/workflows/ui/output.test.ts` |
| `src/workflows/workpage/format.ts` | `src/workflows/workpage/format.test.ts` |
| `src/workflows/workspace/format.ts` | `src/workflows/workspace/format.test.ts` |
| `src/workflows/workspace/gates.ts` | `src/workflows/workspace/gates.test.ts` |
| `src/workflows/workspace/package.ts` | `src/workflows/workspace/package.test.ts` |

## Cobertura indirecta conocida

| Módulo | Lo ejerce |
| --- | --- |
| `src/i18n/en.ts` | `src/i18n/index.test.ts` (paridad de claves) |
| `src/i18n/es.ts` | `src/i18n/index.test.ts` (paridad de claves) |
| `src/payload/path.ts` | `src/payload/collection.test.ts` y tests de `payload/` |

## Sin test hermano

> [!warning] Revisar antes de crear test
> Esta es la lista exacta de módulos sin `*.test.ts` al lado. No todos son huecos: los de `ui/`, `frames/render/`, `frames/load/` y `frames/form/` dependen de Obsidian o del DOM y están exentos mientras no se extraiga lógica pura. Los módulos de `payload/` y `lib/` que quedan son exenciones anotadas.

**`src/`**
- `main.ts`

**`src/frames/`**
- `actions.ts`
- `base.ts`
- `collections.ts`
- `factory.ts`
- `inline-editor.ts`
- `resolve.ts`
- `table.ts`
- `types.ts`
- `values.ts`

**`src/frames/form/`**
- `actions.ts`
- `form.ts`

**`src/frames/load/`**
- `collection.ts`
- `value.ts`

**`src/frames/render/`**
- `chart.ts`
- `collection.ts`
- `error.ts`
- `fields.ts`
- `list.ts`
- `table.ts`
- `timeline.ts`
- `value.ts`

**`src/lib/`**
- `gzip.ts`
- `insert-frame.ts`
- `timing.ts`
- `vault-path.ts` — adaptador de Obsidian; revisar en [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

**`src/payload/`**
- `column.ts` — exento: solo define el tipo `ComposioColumn`.
- `index.ts` — exento: barrel de reexportaciones.

**`src/plugin/`**
- `catalog-cache.ts`
- `disconnect-all.ts`
- `external-images.ts`
- `inline-render.ts`
- `settings-io.ts`

**`src/ui/`**
- `document-bar.ts`
- `execution-log-modal.ts`
- `insert-frame-picker.ts`
- `modals.ts`
- `onboarding.ts`

**`src/ui/settings/`**
- `accounts.ts`
- `appearance.ts`
- `connection.ts`
- `definitions.ts`
- `helpers.ts`
- `status.ts`
- `tab.ts`

**`src/ui/view/`**
- `connections.ts`
- `helpers.ts`
- `tab.ts`

**`src/workflows/canvas/`**
- `commands.ts`
- `edit.ts`
- `insert.ts`
- `locator.ts`
- `native.ts`

**`src/workflows/engine/`**
- `controller.ts` — depende de `obsidian` y del plugin; revisar en [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

**`src/workflows/nodes/`**
- `types.ts` — exento: solo tipos.

**`src/workflows/storage/`**
- `vault.ts`

**`src/workflows/ui/`**
- `appearance.ts`
- `base-embed.ts`
- `card.ts`
- `config.ts`
- `inspector.ts`
- `picker.ts`

**`src/workflows/workpage/`**
- `view.ts`

**`src/workflows/workspace/`**
- `commands.ts`
- `create.ts`
- `explorer.ts`

## Huecos puros prioritarios

> [!tip] Orden sugerido
> P39 cubrió la base pura, P40 el motor y los nodos y P41 el Canvas y los workspaces. Queda la capa acoplada a Obsidian:
>
> - `src/workflows/engine/controller.ts`
> - `src/lib/vault-path.ts`
> - Los adaptadores de `ui/`, `frames/`, `plugin/`, `workflows/ui/`, `workpage/view.ts`, `storage/vault.ts` y `main.ts`, que se auditan en P42.

## Plan de cobertura

> [!todo] Fichas del plan
> El trabajo se hace en cuatro frentes, uno tras otro. Se cierran cuando su release correspondiente esté publicado.
>
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de payload, lib y shared|P39]] — `payload/`, `lib/` y `workflows/shared/` · **En curso** (tests hechos, pendiente de release).
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura del motor y los nodos|P40]] — `engine/`, `nodes/` y `storage/rows` · **En curso** (tests hechos, pendiente de release).
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de Canvas y workspaces|P41]] — `canvas/graph`, `canvas/placement` y `workspace/package` · **En curso** (tests hechos, pendiente de release).
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]] — auditoría de `ui/`, `frames/`, `plugin/` y `workflows/ui/` · Por hacer.

## Mantenimiento

- Al añadir un módulo, actualiza la tabla de cobertura directa o anota el motivo de exención en esta nota.
- Al mover o renombrar un módulo, mueve su test y actualiza las dos tablas.
- Al crear un test indirecto, pásalo a la tabla directa y quita el módulo de la lista de pendientes.
- No hace falta que esta nota sea exhaustiva al minuto: es el mapa de trabajo, no un informe de auditoría.
