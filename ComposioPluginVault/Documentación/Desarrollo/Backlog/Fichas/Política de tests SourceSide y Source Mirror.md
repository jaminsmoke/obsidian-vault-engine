---
estado: Hecho
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 350
creado: 2026-12-08
cerrado: 2026-12-08
depende_de: []
propuesta: P38
origen: Tests centralizados en test/ y política de cobertura sin definir
cssclasses:
  - backlog
---

# Política de tests SourceSide y Source Mirror

> [!success] Hecho 2026-12-08
> Los 34 tests viven ya junto a su módulo (`src/**/*.test.ts`), los fixtures se movieron a `src/modules/workspaces/workflows/fixtures/`, la política es canónica en [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]] y el mapa de huecos está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]]. `test/` ya no existe.

## Contexto / Problema

> [!info] Situación al arrancar
> - 34 tests en `test/`, todos importando `../src/...`.
> - Fixtures en `test/fixtures/workflows`, `test/fixtures/workpages` y `test/fixtures/workspaces`.
> - `tsconfig.json` solo incluía `src/**/*.ts`; el build no typechequeaba los tests.
> - No había una regla escrita sobre dónde vive un test, cuándo se actualiza ni qué módulos quedan sin cobertura.
> - El mapa real era invisible: una carpeta central no dice qué archivo de `src/` no tiene test.

## Por qué importa

> [!warning] Impacto
> - Mover o renombrar un módulo obligaba a perseguir imports desde `test/`.
> - Un test podía quedarse afirmando el comportamiento anterior sin que nadie lo viera al lado del archivo.
> - No se distinguía “no hay test” de “test indirecto” o “exento por UI”.
> - Cada módulo nuevo volvía a abrir la duda de dónde poner su test.

## Propuesta

> [!tip] Qué hicimos
> Adoptar **SourceSide** + **SourceMirror** y hacerlo visible en la documentación de desarrollo:
>
> - **SourceSide:** test hermano, mismo nombre y carpeta que el módulo (`src/core/runtime/errors.ts` → `src/core/runtime/errors.test.ts`).
> - **SourceMirror:** el test representa la versión actual del módulo; cualquier cambio de comportamiento actualiza su test en el mismo commit.
> - **Fixtures:** junto al test que los usa o en el ancestro común (`src/modules/workspaces/workflows/fixtures/`), nunca en una carpeta raíz de tests.
> - **Cobertura visible:** un inventario con cobertura directa, indirecta y huecos, para ver exactamente qué falta.
> - **Sin `test/`:** se elimina la carpeta central y no se vuelve a crear.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe una política canónica en `Documentación/Desarrollo/Arquitectura/Tests/`.
> - [x] Los 34 tests están al lado de su módulo con nombre `*.test.ts`.
> - [x] Los imports de test apuntan al módulo directo, no al árbol `test/`.
> - [x] Los fixtures viven bajo `src/modules/workspaces/workflows/fixtures/`.
> - [x] No existe la carpeta raíz `test/`.
> - [x] Hay un inventario con cobertura directa, indirecta y módulos sin test hermano.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] [[Documentación/Desarrollo|Desarrollo]] enlaza la nueva carpeta de arquitectura y la política.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Inventariar los 34 tests, sus imports y sus fixtures.
> - [x] Crear `Desarrollo/Arquitectura/` y `Desarrollo/Arquitectura/Tests/`.
> - [x] Escribir la política SourceSide / SourceMirror y el mapa de cobertura.
> - [x] Mover cada test a `src/` junto a su módulo primario.
> - [x] Recalcular imports relativos (`../src/...` → `./...` / `../...`).
> - [x] Mover fixtures a `src/modules/workspaces/workflows/fixtures/` y corregir rutas de `import.meta.dir`.
> - [x] Quitar `test/*.ts` de `eslint.config.mjs`; los tests ya entran por `tsconfig`.
> - [x] Corregir los errores de TypeScript que afloraron al typechequear los tests.
> - [x] Actualizar enlaces y referencias a `test/fixtures`.
> - [x] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan: 295 casos, 1 500 expectativas, 34 archivos.
> - [x] Build OK: `tsc -noEmit` incluye los tests y `main.js` sigue saliendo.
> - [x] Lint OK sin entradas especiales para tests.
> - [x] Sin `test/`; sin fixtures huérfanos.
> - [x] Docs internas actualizadas.
> - [x] Sin cambios de comportamiento del plugin: solo ubicación, typecheck y documentación.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] — capas y dependencias.
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]] — política canónica.
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] — mapa y huecos.
> - [[Documentación/Desarrollo|Desarrollo]] — árbol y puntos de entrada.
> - Relacionadas: [[Higiene de src tras monolitos e i18n]] (P28), [[Separar payload de tools y frames de documento]] (P29).

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> Migración mecánica de 34 tests de `test/` a `src/**/*.test.ts` con imports directos, fixtures reubicados y política documentada. El build ahora typechequea los tests porque `tsconfig` incluye `src/**/*.ts`; se corrigieron los huecos de tipos que eso destapó (settings de `composio.test.ts` y guard de `tool-cache.test.ts`). No se añadieron tests nuevos: los huecos puros quedan inventariados.
>
> ### Mapa de tests
>
> | Antes (`test/`) | Ahora (`src/`) |
> | --- | --- |
> | `agnostic.test.ts` | `payload/collection.test.ts` |
> | `catalog.test.ts` | `lib/catalog.test.ts` |
> | `composio-flow.test.ts` | `api/composio.test.ts` |
> | `disk-cache.test.ts` | `lib/disk-cache.test.ts` |
> | `document-bar-target.test.ts` | `lib/document-bar-target.test.ts` |
> | `errors.test.ts` | `lib/errors.test.ts` |
> | `execution-log.test.ts` | `lib/execution-log.test.ts` |
> | `execution-policy.test.ts` | `lib/execution-policy.test.ts` |
> | `frames.test.ts` | `frames/helpers.test.ts` |
> | `i18n.test.ts` | `i18n/index.test.ts` |
> | `key-shape.test.ts` | `lib/key-shape.test.ts` |
> | `open-external.test.ts` | `lib/open-external.test.ts` |
> | `release-notes.test.ts` | `lib/release-notes.test.ts` |
> | `safe-mode.test.ts` | `lib/safe-mode.test.ts` |
> | `scoped-key.test.ts` | `lib/scoped-key.test.ts` |
> | `secrets.test.ts` | `lib/secrets.test.ts` |
> | `secure.test.ts` | `lib/secure.test.ts` |
> | `security-card.test.ts` | `lib/security-card.test.ts` |
> | `settings-mapping.test.ts` | `lib/settings-mapping.test.ts` |
> | `snippet.test.ts` | `lib/snippet.test.ts` |
> | `tool-cache.test.ts` | `lib/tool-cache.test.ts` |
> | `tool-groups.test.ts` | `lib/tool-groups.test.ts` |
> | `user-ids.test.ts` | `lib/user-ids.test.ts` |
> | `workflow-edit.test.ts` | `workflows/document/rewrite.test.ts` |
> | `workflow-format.test.ts` | `workflows/document/format.test.ts` |
> | `workflow-inputs.test.ts` | `workflows/engine/inputs.test.ts` |
> | `workflow-nodes.test.ts` | `workflows/nodes/library.test.ts` |
> | `workflow-output.test.ts` | `workflows/ui/output.test.ts` |
> | `workflow-publication.test.ts` | `workflows/storage/swap.test.ts` |
> | `workflows.test.ts` | `workflows/engine/run.test.ts` |
> | `workflow-trace.test.ts` | `workflows/engine/trace.test.ts` |
> | `workpage-format.test.ts` | `workflows/workpage/format.test.ts` |
> | `workspace-create.test.ts` | `workflows/workspace/gates.test.ts` |
> | `workspace-format.test.ts` | `workflows/workspace/format.test.ts` |
>
> ### Fixtures
> - `test/fixtures/workflows/` → `src/modules/workspaces/workflows/fixtures/workflows/`
> - `test/fixtures/workpages/` → `src/modules/workspaces/workflows/fixtures/workpages/`
> - `test/fixtures/workspaces/` → `src/modules/workspaces/workflows/fixtures/workspaces/`
>
> ### Decisiones y desviaciones
> - **Tests dentro de `src/`:** el bundle no los incluye porque esbuild entra por `src/main.ts`; el typecheck sí los cubre porque `tsconfig` incluye todo `src/**/*.ts`. Es intencional.
> - **Test multi-módulo:** se queda junto al módulo que orquesta (`composio.test.ts` cubre cliente + catálogo + snippet; `run.test.ts` cubre motor + llamadas + grafo). Si un test crece sin relación, se parte.
> - **Fixtures compartidos:** los de workflows viven en `src/modules/workspaces/workflows/fixtures/` porque los usan tests de `canvas/` y `engine/`; no se duplican.
> - **Sin tests nuevos:** este ítem cambia ubicación y política, no amplía cobertura. Los huecos puros quedan en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - **Typecheck destapado:** `composio.test.ts` no incluía los campos nuevos de `ComposioSettings`; `tool-cache.test.ts` accedía a un `payload` posiblemente indefinido. Ambos corregidos.
>
> ### Pendiente / seguimiento
> - Crear tests hermanos para los huecos puros prioritarios del inventario (`payload/`, `workflows/shared/`, `engine/`, `nodes/`, `document/graph`, `canvas/placement`, `storage/rows`, `workspace/package`, `lib/`).
> - Revisar los módulos de UI/Obsidian y decidir si se extrae lógica pura o se mantienen exentos.
> - Actualizar el inventario cada vez que se añada, mueva o borre un módulo.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.36
