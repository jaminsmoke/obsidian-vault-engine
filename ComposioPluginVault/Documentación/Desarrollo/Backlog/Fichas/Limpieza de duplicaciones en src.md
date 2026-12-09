---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 395
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Módulos Documents y Workspaces]]"
propuesta: P47
origen: Auditoría de duplicaciones tras la reorganización en modules
cssclasses:
  - backlog
---

# Limpieza de duplicaciones en src

## Contexto / Problema

> [!info] Situación actual
> Con [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]] cerrada, la estructura ya separa módulos (`documents`, `workspaces`) de la base compartida. Toca revisar lo que quedó repetido o mal colocado:
>
> 1. **Formato de valores duplicado.** `documents/frames/render/value.ts` reimplementa número, fecha, booleano, `short` y `line` con `Intl` propio, mientras `payload/format.ts` ya expone `formatScalar`.
> 2. **Flujo caché → ejecutar → guardar repetido.** `frames/load/value.ts`, `frames/load/collection.ts` (dos veces), `frames/form/form.ts` y `documents/inline-render.ts` repiten el mismo patrón con `getCachedBlock`, `client.execute` y `setCachedBlock`.
> 3. **Caché en disco duplicada.** `plugin/catalog-cache.ts` tiene pares casi idénticos para tools y toolkits (`load`, `persist`, `invalidate`, `getCacheInfo`).
> 4. **Predicado compartido mal ubicado.** `isWriteTool` vive en `documents/frames/helpers.ts`, pero lo usan `lib/snippet.ts` y `ui/view/connections.ts`. Eso invierte la dependencia: shared importa un módulo de producto.
> 5. **Topes repetidos.** El `Math.min(Math.max(...))` de 1–200 aparece en `payload/collection.ts` y `frames/render/window.ts`.

## Por qué importa

> [!warning] Impacto
> - Cada copia del flujo de caché puede divergir en `force`, TTL, cuenta o manejo de error.
> - `render/value.ts` y `formatScalar` pueden dar resultados distintos para la misma fecha o número.
> - `lib/snippet.ts` dependiendo de `documents` rompe la regla de capas que acabamos de fijar.
> - La caché de tools y toolkits ya comparte `DiskCache`, pero no la política de escritura/lectura; un cambio hay que hacerlo dos veces.

## Propuesta

> [!tip] Qué haremos
> Cuatro limpiezas pequeñas, cada una con su test:
>
> 1. **Formato único:** añadir a `formatScalar` lo que falte (por ejemplo `datetime`) y hacer que `render/value.ts` lo consuma; conservar el resultado visible actual.
> 2. **Caché de bloques:** extraer en `modules/documents/` un helper `loadCachedResult(host, tool, args, { force, ttl, account, origin, notePath })` que devuelva `{ result, at, cached }`, y usarlo en `frames/load`, `frames/form` e `inline-render`.
> 3. **Caché de catálogo:** generalizar los pares de `catalog-cache.ts` con un descriptor por caché (nombre, gzip, huella, validador) sin cambiar archivos ni formato en disco.
> 4. **Predicados compartidos:** mover `isWriteTool` a `src/core/composio/tools/tool-kind.ts` con su test; actualizar `snippet`, `ui/view`, `documents` y `maybe` `workspaces`.
> 5. **Topes:** extraer `clamp(value, min, max)` a `lib/limits.ts` solo si se usa en tres o más sitios; si no, dejar los dos actuales.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `render/value.ts` no reimplementa formatos que ya cubre `payload/format`.
> - [x] El patrón de caché de bloques vive en un solo helper y lo usan todos los llamadores.
> - [x] `catalog-cache` comparte la mecánica de tools y toolkits.
> - [x] `lib/` no importa `modules/documents`.
> - [x] Los tests existentes siguen pasando y los nuevos cubren cada extracción.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Sin cambios visibles en la UI.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Mover `isWriteTool` a `lib/tool-kind.ts` y actualizar imports/tests.
> - [x] Extraer el helper de caché de bloques y migrar los cinco llamadores.
> - [x] Unificar la caché de catálogo.
> - [x] Extender `formatScalar` y migrar `render/value`.
> - [x] Decidir sobre `clamp`: se añade a `lib/limits` y se usa en los tres topes.
> - [x] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [x] Comportamiento visible idéntico (fechas, números, badges).
> - [x] Sin dependencias invertidas de `lib/` o `payload/` hacia módulos.
> - [x] Tests nuevos junto a cada helper.
> - [x] Cobertura actualizada si cambia el mapa.
> - [x] Release 0.5.41 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de render y formularios|P44]] — extracciones previas de render.

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.41)
>
> ### Resumen
> Cinco limpiezas cerradas sin cambios de comportamiento: predicado compartido, caché de bloques, caché de catálogo, formato y topes.
>
> ### Cambios
> - **`lib/tool-kind.ts`:** `isWriteTool` sale de `documents/frames/helpers`; `lib/snippet` y `ui/view` dejan de depender de un módulo de producto.
> - **`documents/load-cache.ts`:** helper `loadCachedResult` con `force`, TTL, cuenta, origen y `beforeRequest`; migrados `frames/load/value`, `frames/load/collection` (simple y paginada), `frames/load/fields`, `frames/form` e `inline-render`.
> - **`plugin/catalog-cache.ts`:** tools y toolkits comparten `loadCache`/`persistCache`/`invalidateCache` con un descriptor; mismo formato en disco.
> - **`payload/format.ts`:** nuevo `datetime`; `render/value` usa `formatScalar` para número, fecha/hora y booleano.
> - **`lib/limits.ts`:** `clamp`; usado en `payload/collection`, `render/window` y `render/table`.
>
> ### Resultado
> - 72 archivos de test, 582 casos, 2 041 expectativas.
> - 130 módulos; 72 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `bun test`, `bun run build` y `bun run lint` en verde.
