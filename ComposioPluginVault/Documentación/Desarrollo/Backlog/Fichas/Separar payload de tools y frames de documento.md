---
estado: Hecho
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: XL
orden: 196
creado: 2026-12-08
depende_de:
  - "[[Higiene de src tras monolitos e i18n]]"
propuesta: P29
origen: Mezcla en src/blocks/ — payload de execute vs presentación en notas
cssclasses:
  - backlog
---

# Separar payload de tools y frames de documento

> [!success] Hecho 2026-12-08
> Principio **Composio-first**. Fases **0a**, **0b**, **1** y **2** cerradas. Fase 3 (renombrar clases CSS `composio-block-*`) descartada: se mantienen como selectores DOM estables.

## Contexto / Problema

> [!info] Situación
> `src/blocks/` mezclaba sobre de ejecución, utilidades de datos y UI del fence `composio`. Workflows importaban esa mezcla.

## Por qué importa

> [!warning] Impacto
> Una capa de payload compartida por notas, workflows y panel; menos duplicación. Vocabulario claro: payload vs document frames / marcos.

## Vocabulario

| Concepto | Nombre | Qué es |
| --- | --- | --- |
| Sobre HTTP/API | `ComposioExecutionResult` + `ComposioResultType` | Respuesta de `execute` |
| Cuerpo útil | **payload** (`data`) | JSON de la tool; sin tipado de contenido por Composio |
| Utilidades | `src/core/payload/` | path, colección, formato, tabla, errores de ejecución |
| UI en notas | **document frames** (`src/modules/documents/frames/`; docs [[Marcos]]) | fence `composio` |
| Fence YAML | `` ```composio `` | sin cambiar |
| CSS | `composio-block-*` | selectores estables a propósito |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Auditoría Composio documentada
> - [x] Inventario payload vs frame
> - [x] Módulo `payload/`; workflows no dependen de UI de frames para path/colección/errores
> - [x] Fence y comportamiento observables intactos
> - [x] Tests, build y lint en verde
> - [x] Fase 2 — rename `blocks` → `frames` / docs [[Marcos]] (alias `Bloques`)
> - [x] CSS `composio-block-*` documentado como estable (sin pase de rename)

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Fase 0a — auditoría
> - [x] Fase 0b — inventario
> - [x] Fase 1 — extracción `payload/`
> - [x] Fase 2 — `src/modules/documents/frames/` + docs Marcos + símbolos `*Frame`
> - [x] Actualizar [[Documentación/Desarrollo|Desarrollo]] y [[Marcos]]
> - [x] Fase 3 — **no aplica**: clases CSS se quedan

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [x] Docs / ficha al día

## Documentación / Enlaces

> [!note] Enlaces
> [[Marcos]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] · [[Higiene de src tras monolitos e i18n]] · [[Documentación/Desarrollo|Desarrollo]]
> API: [Execute en tool router](https://docs.composio.dev/reference/api-reference/tool-router/postToolRouterSessionBySessionIdExecute)

## Implementación

> [!example]- Auditoría Composio (0a) · 2026-12-08
>
> ### Qué tipifica Composio (sobre)
> - `result_type`: **`completed`** | **`failed`** | **`blocked`** (también camelCase `resultType` en SDK).
> - `data`: **objeto** con claves libres (payload de la tool). **No** tipifica string/lista/tabla.
> - `error`: string \| null — un `failed` puede traer error vacío; hay que mirar `result_type`.
> - `log_id` / `logId`.
> - `blocked`: `message`, `reason`; sin taxonomía de contenido.
> - Opcional: `instant_charge`, `hook_results`. Hay rama `input_required` (elicitation) aparte.
>
> ### Qué no tipifica
> El JSON interior de cada toolkit. Las formas array/objeto/escalar las infiere el plugin (`resolveCollection`, `path`, proyección del frame).
>
> ### Extensiones nuestras (documentadas)
> - HTTP `status` ≥ 400 dentro de `data` (p. ej. GitHub) como fallo.
> - Heurística `resolveCollection` para arrays envueltos.

> [!example]- Inventario blocks (0b)
>
> ### Payload (movido a `src/core/payload/`)
> path, colección, formato escalar, columnas, tabla DOM, `isExecutionFailed` / `executionErrorMessage` / `executionPayload`, `actionResultValue`.
>
> ### Frame (`src/modules/documents/frames/`)
> `base`, `factory`, `values`/`collections`/`actions`, `load/*`, `render/*`, `form/*`, `resolve`, `isWriteTool`, `parseFrameConfig`, `parseInlineArgs`, tipos de config YAML.
>
> ### Reexports locales
> `frames/helpers`, `frames/types` y `frames/table` reexportan payload para imports locales del módulo de marcos.

> [!example]- Extracción payload (1)
>
> ### Archivos
> `src/core/payload/{index,execution,path,collection,format,column,table,action-value}.ts`
> Workflows, `lib/key-shape`, `lib/settings-mapping`, panel detail, settings → importan `payload/`.
> `ComposioResultType` en `api/composio.ts`.

> [!example]- Rename frames (2) · 2026-12-08
>
> ### Código
> `src/blocks/` → `src/modules/documents/frames/`; `test/blocks.test.ts` → `test/frames.test.ts`.
> Símbolos: `BaseComposioFrame`, `ComposioFrameConfig`, `createComposioFrame`, `ValuesFrame` / `CollectionsFrame` / `ActionsFrame`, `parseFrameConfig`.
>
> ### Docs
> `Documentación/Desarrollo/Bloques/` → `…/Marcos/` con aliases `Bloques` / `Revisión de bloques`.
> Notion `Catálogo/Bloques/` intacto (familia de tools de Notion).
>
> ### CSS
> Prefijo `composio-block-*` conservado a propósito (DOM / temas / notas). Comentario en `src/modules/documents/frames/styles.css`.
