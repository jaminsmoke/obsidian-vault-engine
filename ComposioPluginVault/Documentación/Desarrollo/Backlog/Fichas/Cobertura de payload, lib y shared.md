---
estado: Hecho
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 355
creado: 2026-12-08
cerrado: 2026-12-08
depende_de: []
propuesta: P39
origen: Huecos puros de cobertura en payload, lib y workflows/shared
cssclasses:
  - backlog
---

# Cobertura de payload, lib y shared

## Contexto / Problema

> [!info] Situación actual
> La política [[Documentación/Desarrollo/Arquitectura/Tests/Tests|SourceSide + SourceMirror]] ya está cerrada y los 34 tests existentes viven junto a su módulo. Sin embargo, estos 11 módulos puros siguen sin `*.test.ts` hermano:
>
> - `src/core/composio/execution/action-value.ts`
> - `src/core/composio/execution/execution.ts`
> - `src/core/data/format/format.ts`
> - `src/core/data/format/table.ts`
> - `src/core/composio/settings/settings/default-settings.ts`
> - `src/core/data/guards.ts`
> - `src/core/data/json.ts`
> - `src/core/runtime/time/limits.ts`
> - `src/core/data/paths/posix.ts`
> - `src/modules/workspaces/workflows/shared/base-ref.ts`
> - `src/modules/workspaces/workflows/shared/extensions.ts`
>
> El inventario completo está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]]. Son módulos pequeños, sin dependencia directa de Obsidian y usados por varias capas. `lib/vault-path.ts` queda fuera: es un adaptador de Obsidian y se revisa en [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Por qué importa

> [!warning] Impacto
> - `payload/` es la base de la ejecución y del renderizado: un cambio en `executionPayload`, `formatScalar` o `appendDataTable` puede romper paneles, marcos y workflows a la vez.
> - `lib/guards`, `json`, `limits` y `posix` son contratos transversales; sus errores se propagan silenciosamente. `vault-path` se revisa en P42 por su dependencia de Obsidian.
> - `default-settings` y `shared/extensions` definen valores por defecto y fronteras de formato que conviene fijar antes de tocar más código.
> - Al no tener test hermano, cualquier refactor obliga a probar a mano en Obsidian o confiar en la suerte.

## Propuesta

> [!tip] Qué haremos
> Crear un test hermano por módulo, empezando por los contratos más usados y siguiendo la política SourceMirror:
>
> - **`payload/`**: `action-value`, `execution`, `format` y `table`. Cubrir valores vacíos, tipos inesperados, rutas anidadas, plantillas, enlaces seguros y tablas con columnas.
> - **`lib/`**: `guards`, `json`, `limits`, `posix` y `default-settings`. Cubrir límites, normalización de rutas, valores por defecto y datos corruptos. `vault-path` se deja para P42 porque importa `obsidian` en tiempo de ejecución; probarlo aquí obligaría a mockear el módulo y contaminar la suite.
> - **`workflows/shared/`**: `base-ref` y `extensions`. Cubrir extensiones válidas, rutas locales y referencias Base.
> - **Exentos documentados**: `payload/column.ts` (solo tipos) y `payload/index.ts` (barrel), salvo que al revisarlos aparezca lógica propia.
>
> No se añaden dependencias nuevas ni se mockea Obsidian: si un módulo lo necesita, se anota como exento y se traslada a [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Cada módulo listado tiene su `*.test.ts` hermano y un caso por rama pública relevante.
> - [x] Los tests importan el módulo directo, no un barrel.
> - [x] Los casos cubren errores, valores vacíos y límites, no solo el camino feliz.
> - [x] Las exenciones de `payload/column.ts` e `payload/index.ts` quedan anotadas con motivo.
> - [x] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] pasa esos módulos a cobertura directa.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] No hay cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar exports y contratos reales de `payload/`.
> - [x] Escribir `src/core/composio/execution/action-value.test.ts`, `execution.test.ts`, `format.test.ts` y `table.test.ts`.
> - [x] Revisar y escribir los tests de `src/core/lib/`: `guards`, `json`, `limits`, `posix` y `default-settings`.
> - [x] Escribir `src/modules/workspaces/workflows/shared/base-ref.test.ts` y `extensions.test.ts`.
> - [x] Trasladar `lib/vault-path.ts` a P42 y anotarlo en la cobertura.
> - [x] Decidir y anotar las exenciones de tipos/barrel.
> - [x] Actualizar el inventario de cobertura.
> - [x] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests nuevos en verde y sin depender del orden de ejecución.
> - [x] Build typechequea los tests nuevos.
> - [x] Lint sin excepciones nuevas.
> - [x] Cobertura actualizada con módulos directos y exenciones.
> - [x] Sin cambios en `main.js` por este trabajo, salvo los derivados de tests.
> - [x] Release 0.5.37 publicado.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]] — SourceSide + SourceMirror.
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] — inventario y huecos.
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] — capas y dependencias.
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura del motor y los nodos|P40]].
> - Relacionadas: [[Documentación/Desarrollo/Backlog/Fichas/Política de tests SourceSide y Source Mirror|P38]], [[Documentación/Desarrollo/Backlog/Fichas/Separar payload de tools y frames de documento|P29]].

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.37)
>
> ### Resumen
> 11 tests hermanos nuevos para la base pura. Sin cambios de comportamiento: solo tests y documentación.
>
> ### Tests añadidos
>
> | Módulo | Test | Qué fija |
> | --- | --- | --- |
> | `payload/action-value` | `action-value.test.ts` | JSON completo, `id` simple y anidado, ausencia de campo |
> | `payload/execution` | `execution.test.ts` | `failed`/`blocked`, alias `resultType`, HTTP ≥400, mensajes y payload |
> | `payload/format` | `format.test.ts` | número, fecha, relativo, booleano, `short`, `line`, nulos |
> | `payload/table` | `table.test.ts` | cabecera, celdas, enlace seguro y enlace rechazado |
> | `lib/default-settings` | `default-settings.test.ts` | URL, claves vacías, modo lectura, grupos |
> | `lib/guards` | `guards.test.ts` | `isRecord` y `optionalText` |
> | `lib/json` | `json.test.ts` | formato, `undefined`, circular y BigInt |
> | `lib/limits` | `limits.test.ts` | vigencias, esperas y topes |
> | `lib/posix` | `posix.test.ts` | separadores y barras |
> | `shared/base-ref` | `base-ref.test.ts` | rutas `.base`, `#vista`, rechazos |
> | `shared/extensions` | `extensions.test.ts` | extensiones y nombres locales |
>
> ### Decisiones
> - **`lib/vault-path` fuera de P39:** importa `obsidian` y mockearlo choca con el mock de `composio.test.ts`; queda para [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].
> - **`payload/column` e `index` exentos:** solo tipo y barrel, sin comportamiento.
> - **Doble comprobación:** `bun test` usa su propio runtime; `vault-path` fallaba solo en la suite completa, de ahí la separación.
>
> ### Resultado
> - 45 archivos de test, 361 casos, 1 625 expectativas.
> - `bun test`, `bun run build` y `bun run lint` en verde.
> - Cobertura directa: 45 módulos; indirecta: 9; sin test hermano: 70.
