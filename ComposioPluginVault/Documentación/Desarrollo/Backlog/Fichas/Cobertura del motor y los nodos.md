---
estado: Por hacer
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 360
creado: 2026-12-08
depende_de:
  - "[[Cobertura de payload, lib y shared]]"
propuesta: P40
origen: Cobertura indirecta del motor y los nodos; faltan tests hermanos
cssclasses:
  - backlog
---

# Cobertura del motor y los nodos

## Contexto / Problema

> [!info] Situación actual
> El motor de workflows y la librería de nodos son la parte con más riesgo del plugin, pero solo tienen cobertura indirecta a través de `engine/run.test.ts`, `engine/inputs.test.ts`, `engine/trace.test.ts` y `nodes/library.test.ts`.
>
> Sin test hermano quedan:
>
> - `src/workflows/engine/calls.ts`
> - `src/workflows/engine/controller.ts`
> - `src/workflows/engine/values.ts`
> - `src/workflows/nodes/inputs.ts`
> - `src/workflows/nodes/outputs.ts`
> - `src/workflows/nodes/parse.ts`
> - `src/workflows/nodes/read-tools.ts`
> - `src/workflows/storage/rows.ts`
>
> El detalle está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].

## Por qué importa

> [!warning] Impacto
> - `engine/values` resuelve bindings, condiciones y salidas: un fallo ahí altera cualquier workflow.
> - `nodes/parse` e `inputs` interpretan la configuración del usuario; los casos límite (vacío, tipo incorrecto, ruta ausente) son los que más se escapan.
> - `storage/rows` y `nodes/outputs` conectan el resultado con la UI y el guardado; sus errores son difíciles de ver hasta que falla una ejecución real.
> - `engine/controller` coordina ejecución, cancelación y estado: necesita una costura clara para poder probarlo sin Obsidian.

## Propuesta

> [!tip] Qué haremos
> Añadir tests hermanos por módulo y extraer la lógica pura de `controller.ts` solo si el test no se puede escribir sin DOM/Obsidian.
>
> - **Motor**: `calls` (llamadas anidadas, errores y límites), `values` (bindings, condiciones, `printData`) y `controller` (estado, cancelación y transiciones).
> - **Nodos**: `inputs` (normalización y nombres), `outputs` (forma de salida), `parse` (configuración inválida y defaults) y `read-tools` (catálogo de tools de lectura).
> - **Storage**: `rows` (normalización y persistencia de filas).
> - Si `controller` o `read-tools` dependen de Obsidian, se separa la parte pura a `lib/` o al módulo de dominio y se prueba esa parte. La exención, si queda alguna, se anota.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada módulo listado tiene su `*.test.ts` hermano o una exención razonada.
> - [ ] Los casos cubren errores, límites, valores vacíos y datos malformados.
> - [ ] `controller.ts` no se prueba con mocks de Obsidian si se puede extraer la lógica pura.
> - [ ] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la cobertura directa y las exenciones.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] No hay cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar exports y dependencias de `engine/` y `nodes/`.
> - [ ] Escribir `src/workflows/engine/values.test.ts` y `calls.test.ts`.
> - [ ] Decidir la costura de `controller.ts` y escribir su test.
> - [ ] Escribir `nodes/inputs.test.ts`, `outputs.test.ts`, `parse.test.ts` y `read-tools.test.ts`.
> - [ ] Escribir `storage/rows.test.ts`.
> - [ ] Anotar exenciones si alguna parte queda acoplada a Obsidian.
> - [ ] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests nuevos en verde y aislados entre sí.
> - [ ] Casos de error y límites incluidos, no solo camino feliz.
> - [ ] Build y lint sin excepciones nuevas.
> - [ ] Cobertura actualizada.
> - [ ] Sin cambios funcionales no intencionados.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de payload, lib y shared|P39]].
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de Canvas y workspaces|P41]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
