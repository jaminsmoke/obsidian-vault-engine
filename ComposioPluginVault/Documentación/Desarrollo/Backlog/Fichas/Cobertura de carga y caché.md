---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 375
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Cobertura de UI y frames]]"
propuesta: P43
origen: Huecos reales de carga y caché tras la auditoría P42
cssclasses:
  - backlog
---

# Cobertura de carga y caché

## Contexto / Problema

> [!info] Situación actual
> La auditoría de [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]] dejó anotados estos huecos reales:
>
> - `src/modules/documents/frames/load/value.ts` — carga de un valor, caché y bloqueo de escritura.
> - `src/modules/documents/frames/load/collection.ts` — listas, tablas, gráficos, paginación y caché.
> - `src/plugin/catalog-cache.ts` — caché en disco de tools y toolkits.
> - `src/modules/documents/inline-render.ts` — al menos `parseInlineConfig`; el resto es DOM.
>
> Todos tienen lógica de decisión que hoy solo se comprueba a mano en Obsidian. El mapa está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].

## Por qué importa

> [!warning] Impacto
> - `frames/load` decide entre caché, ejecución, error y modo lectura; un fallo ahí se ve como un bloque que no carga o que ejecuta de más.
> - La paginación combina páginas, corta en errores y respeta topes; es fácil romperla sin darse cuenta.
> - `catalog-cache` define cuándo una caché vieja sigue siendo válida; un error de huella o TTL sirve datos de otra cuenta.
> - `parseInlineConfig` alimenta `composio:` en línea; un token mal parseado cambia tool, path o formato.

## Propuesta

> [!tip] Qué haremos
> Probar con dobles estructurales (frame, plugin y adaptador simulados), sin mockear Obsidian:
>
> - **`frames/load/value`**: tool de escritura, acierto de caché, `force`, ejecución y error.
> - **`frames/load/collection`**: despacho por tipo, paginación (tope 20, corte por página vacía o error), caché por página y fallo de path.
> - **`plugin/catalog-cache`**: lectura/escritura de tools y toolkits, huella, caducidad, invalidación y tamaño.
> - **`plugin/inline-render`**: `parseInlineConfig` completo; el pintado DOM queda exento y anotado.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `frames/load/value.test.ts`, `frames/load/collection.test.ts`, `plugin/catalog-cache.test.ts` y `plugin/inline-render.test.ts` existen.
> - [x] Los casos cubren caché, `force`, errores, topes y datos incompletos.
> - [x] No se mockea `obsidian`: se usan dobles estructurales.
> - [x] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la nueva cobertura y la exención del pintado DOM.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Sin cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar contratos de `BaseComposioFrame`, `DiskAdapter` y el host de plugin.
> - [x] Escribir `frames/load/value.test.ts`.
> - [x] Escribir `frames/load/collection.test.ts` con paginación y caché.
> - [x] Escribir `plugin/catalog-cache.test.ts` con adaptador simulado.
> - [x] Escribir `plugin/inline-render.test.ts` para `parseInlineConfig`.
> - [x] Anotar el pintado DOM de `inline-render` como exento.
> - [x] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests nuevos en verde y aislados.
> - [x] Casos de error, caché y topes incluidos.
> - [x] Build y lint sin excepciones nuevas.
> - [x] Cobertura actualizada.
> - [x] Sin cambios funcionales no intencionados.
> - [x] Release 0.5.38 publicado.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de render y formularios|P44]].

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.38)
>
> ### Resumen
> 4 tests hermanos para carga, caché y parseo inline. Sin cambios de comportamiento.
>
> ### Tests añadidos
>
> | Módulo | Test | Qué fija |
> | --- | --- | --- |
> | `frames/load/value` | `value.test.ts` | escritura bloqueada, caché, `force`, TTL y error |
> | `frames/load/collection` | `collection.test.ts` | tipos, paginación, caché por página, cortes y fallos |
> | `plugin/catalog-cache` | `catalog-cache.test.ts` | persistencia, huella, TTL, invalación, tamaño y borrado |
> | `plugin/inline-render` | `inline-render.test.ts` | `parseInlineConfig` y sus casos límite |
>
> ### Decisiones
> - **Sin mocks de Obsidian:** frame, plugin y `DiskAdapter` se simulan con objetos estructurales.
> - **Pintado DOM de inline:** `registerInlinePostProcessor` y `renderInline` quedan exentos; el parser puro sí se prueba.
> - **Sin zlib en tests:** `DiskCache` cae al JSON plano y se valida igual la ruta, la huella y el TTL.
>
> ### Resultado
> - 64 archivos de test, 538 casos, 1 964 expectativas.
> - `bun test`, `bun run build` y `bun run lint` en verde.
> - Cobertura directa: 64 módulos; indirecta: 3; sin test hermano: 57.
