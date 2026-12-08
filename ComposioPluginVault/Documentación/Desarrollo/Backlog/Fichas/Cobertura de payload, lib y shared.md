---
estado: En curso
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 355
creado: 2026-12-08
depende_de: []
propuesta: P39
origen: Huecos puros de cobertura en payload, lib y workflows/shared
cssclasses:
  - backlog
---

# Cobertura de payload, lib y shared

## Contexto / Problema

> [!info] Situación actual
> La política [[Documentación/Desarrollo/Arquitectura/Tests/Tests|SourceSide + SourceMirror]] ya está cerrada y los 34 tests existentes viven junto a su módulo. Sin embargo, estos 12 módulos puros siguen sin `*.test.ts` hermano:
>
> - `src/payload/action-value.ts`
> - `src/payload/execution.ts`
> - `src/payload/format.ts`
> - `src/payload/table.ts`
> - `src/lib/default-settings.ts`
> - `src/lib/guards.ts`
> - `src/lib/json.ts`
> - `src/lib/limits.ts`
> - `src/lib/posix.ts`
> - `src/lib/vault-path.ts`
> - `src/workflows/shared/base-ref.ts`
> - `src/workflows/shared/extensions.ts`
>
> El inventario completo está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]]. Son módulos pequeños, sin dependencia directa de Obsidian y usados por varias capas.

## Por qué importa

> [!warning] Impacto
> - `payload/` es la base de la ejecución y del renderizado: un cambio en `executionPayload`, `formatScalar` o `appendDataTable` puede romper paneles, marcos y workflows a la vez.
> - `lib/guards`, `json`, `limits`, `posix` y `vault-path` son contratos transversales; sus errores se propagan silenciosamente.
> - `default-settings` y `shared/extensions` definen valores por defecto y fronteras de formato que conviene fijar antes de tocar más código.
> - Al no tener test hermano, cualquier refactor obliga a probar a mano en Obsidian o confiar en la suerte.

## Propuesta

> [!tip] Qué haremos
> Crear un test hermano por módulo, empezando por los contratos más usados y siguiendo la política SourceMirror:
>
> - **`payload/`**: `action-value`, `execution`, `format` y `table`. Cubrir valores vacíos, tipos inesperados, rutas anidadas, plantillas, enlaces seguros y tablas con columnas.
> - **`lib/`**: `guards`, `json`, `limits`, `posix`, `vault-path` y `default-settings`. Cubrir límites, normalización de rutas, valores por defecto y datos corruptos.
> - **`workflows/shared/`**: `base-ref` y `extensions`. Cubrir extensiones válidas, rutas locales y referencias Base.
> - **Exentos documentados**: `payload/column.ts` (solo tipos) y `payload/index.ts` (barrel), salvo que al revisarlos aparezca lógica propia.
>
> No se añaden dependencias nuevas ni se mockea Obsidian: si un módulo lo necesita, se anota como exento y se traslada a [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada módulo listado tiene su `*.test.ts` hermano y un caso por rama pública relevante.
> - [ ] Los tests importan el módulo directo, no un barrel.
> - [ ] Los casos cubren errores, valores vacíos y límites, no solo el camino feliz.
> - [ ] Las exenciones de `payload/column.ts` e `payload/index.ts` quedan anotadas con motivo.
> - [ ] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] pasa esos módulos a cobertura directa.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] No hay cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar exports y contratos reales de `payload/`.
> - [ ] Escribir `src/payload/action-value.test.ts`, `execution.test.ts`, `format.test.ts` y `table.test.ts`.
> - [ ] Revisar y escribir los tests de `src/lib/`: `guards`, `json`, `limits`, `posix`, `vault-path` y `default-settings`.
> - [ ] Escribir `src/workflows/shared/base-ref.test.ts` y `extensions.test.ts`.
> - [ ] Decidir y anotar las exenciones de tipos/barrel.
> - [ ] Actualizar el inventario de cobertura.
> - [ ] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests nuevos en verde y sin depender del orden de ejecución.
> - [ ] Build typechequea los tests nuevos.
> - [ ] Lint sin excepciones nuevas.
> - [ ] Cobertura actualizada con módulos directos y exenciones.
> - [ ] Sin cambios en `main.js` por este trabajo, salvo los derivados de tests.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]] — SourceSide + SourceMirror.
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] — inventario y huecos.
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] — capas y dependencias.
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura del motor y los nodos|P40]].
> - Relacionadas: [[Documentación/Desarrollo/Backlog/Fichas/Política de tests SourceSide y Source Mirror|P38]], [[Documentación/Desarrollo/Backlog/Fichas/Separar payload de tools y frames de documento|P29]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
