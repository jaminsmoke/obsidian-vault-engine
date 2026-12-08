---
estado: En curso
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

> [!note] En curso 2026-12-08
> Principio **Composio-first**. Fases **0a**, **0b** y **1** hechas: módulo `src/payload/`, workflows ya no importan helpers de UI. Pendiente: fase 2 (rename frames) y 3 si hace falta.

## Contexto / Problema

> [!info] Situación
> `src/blocks/` mezclaba sobre de ejecución, utilidades de datos y UI del fence `composio`. Workflows importaban esa mezcla.

## Por qué importa

> [!warning] Impacto
> Una capa de payload compartida por notas, workflows y panel; menos duplicación.

## Vocabulario

| Concepto | Nombre | Qué es |
| --- | --- | --- |
| Sobre HTTP/API | `ComposioExecutionResult` + `ComposioResultType` | Respuesta de `execute` |
| Cuerpo útil | **payload** (`data`) | JSON de la tool; sin tipado de contenido por Composio |
| Utilidades | `src/payload/` | path, colección, formato, tabla, errores de ejecución |
| UI en notas | **document frames** (aún en `src/blocks/`) | fence `composio` |
| Fence YAML | `` ```composio `` | sin cambiar |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Auditoría Composio documentada
> - [x] Inventario payload vs frame
> - [x] Módulo `payload/`; workflows no dependen de UI de frames para path/colección/errores
> - [x] Fence y comportamiento observables intactos
> - [x] Tests, build y lint en verde
> - [ ] Fase 2 — rename `blocks` → frames / docs Marcos

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Fase 0a — auditoría
> - [x] Fase 0b — inventario
> - [x] Fase 1 — extracción `payload/`
> - [ ] Fase 2 — frames (seguimiento)
> - [x] Actualizar [[Documentación/Desarrollo|Desarrollo]] y [[Bloques]]

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan (fase 1)
> - [x] Build OK
> - [x] Lint OK
> - [x] Docs / ficha al día (parcial; fase 2 pendiente)

## Documentación / Enlaces

> [!note] Enlaces
> [[Bloques]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] · [[Higiene de src tras monolitos e i18n]] · [[Documentación/Desarrollo|Desarrollo]]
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
> ### Payload (movido a `src/payload/`)
> path, colección, formato escalar, columnas, tabla DOM, `isExecutionFailed` / `executionErrorMessage` / `executionPayload`, `actionResultValue`.
>
> ### Frame (sigue en `src/blocks/`)
> `base`, `factory`, `values`/`collections`/`actions`, `load/*`, `render/*`, `form/*`, `resolve`, `isWriteTool`, `parseBlockConfig`, `parseInlineArgs`, tipos de config YAML.
>
> ### Reexports temporales
> `blocks/helpers` y `blocks/types` / `blocks/table` reexportan payload para no romper imports locales de frames.

> [!example]- Extracción payload (1)
>
> ### Archivos
> `src/payload/{index,execution,path,collection,format,column,table,action-value}.ts`
> Workflows, `lib/key-shape`, `lib/settings-mapping`, panel detail, settings → importan `payload/`.
> `ComposioResultType` en `api/composio.ts`.
>
> ### Pendiente
> Fase 2: rename carpeta + docs a marcos / document frames.
