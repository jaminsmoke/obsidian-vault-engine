---
estado: En curso
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 395
creado: 2026-12-08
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
> 4. **Predicados compartidos:** mover `isWriteTool` a `src/lib/tool-kind.ts` con su test; actualizar `snippet`, `ui/view`, `documents` y `maybe` `workspaces`.
> 5. **Topes:** extraer `clamp(value, min, max)` a `lib/limits.ts` solo si se usa en tres o más sitios; si no, dejar los dos actuales.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `render/value.ts` no reimplementa formatos que ya cubre `payload/format`.
> - [ ] El patrón de caché de bloques vive en un solo helper y lo usan todos los llamadores.
> - [ ] `catalog-cache` comparte la mecánica de tools y toolkits.
> - [ ] `lib/` no importa `modules/documents`.
> - [ ] Los tests existentes siguen pasando y los nuevos cubren cada extracción.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Sin cambios visibles en la UI.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Mover `isWriteTool` a `lib/tool-kind.ts` y actualizar imports/tests.
> - [ ] Extraer el helper de caché de bloques y migrar los cinco llamadores.
> - [ ] Unificar la caché de catálogo.
> - [ ] Extender `formatScalar` y migrar `render/value`.
> - [ ] Decidir sobre `clamp`.
> - [ ] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [ ] Comportamiento visible idéntico (fechas, números, badges).
> - [ ] Sin dependencias invertidas de `lib/` o `payload/` hacia módulos.
> - [ ] Tests nuevos junto a cada helper.
> - [ ] Cobertura actualizada si cambia el mapa.
> - [ ] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Módulos Documents y Workspaces|P46]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de render y formularios|P44]] — extracciones previas de render.

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
