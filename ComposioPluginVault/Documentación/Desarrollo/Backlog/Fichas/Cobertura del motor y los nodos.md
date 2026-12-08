---
estado: Hecho
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 360
creado: 2026-12-08
cerrado: 2026-12-08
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
> - `src/modules/workspaces/workflows/engine/calls.ts`
> - `src/modules/workspaces/workflows/engine/controller.ts`
> - `src/modules/workspaces/workflows/engine/values.ts`
> - `src/modules/workspaces/workflows/nodes/inputs.ts`
> - `src/modules/workspaces/workflows/nodes/outputs.ts`
> - `src/modules/workspaces/workflows/nodes/parse.ts`
> - `src/modules/workspaces/workflows/nodes/read-tools.ts`
> - `src/modules/workspaces/workflows/storage/rows.ts`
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
> - [x] Cada módulo listado tiene su `*.test.ts` hermano o una exención razonada.
> - [x] Los casos cubren errores, límites, valores vacíos y datos malformados.
> - [x] `controller.ts` no se prueba con mocks de Obsidian si se puede extraer la lógica pura. → Se aplaza a P42 con motivo.
> - [x] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la cobertura directa y las exenciones.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] No hay cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar exports y dependencias de `engine/` y `nodes/`.
> - [x] Escribir `src/modules/workspaces/workflows/engine/values.test.ts` y `calls.test.ts`.
> - [x] Decidir la costura de `controller.ts`: depende de `obsidian` y del plugin; se revisa en P42.
> - [x] Escribir `nodes/inputs.test.ts`, `outputs.test.ts`, `parse.test.ts` y `read-tools.test.ts`.
> - [x] Escribir `storage/rows.test.ts`.
> - [x] Anotar exenciones (`nodes/types.ts`, `engine/controller.ts`).
> - [x] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests nuevos en verde y aislados entre sí.
> - [x] Casos de error y límites incluidos, no solo camino feliz.
> - [x] Build y lint sin excepciones nuevas.
> - [x] Cobertura actualizada.
> - [x] Sin cambios funcionales no intencionados.
> - [x] Release 0.5.37 publicado.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de payload, lib y shared|P39]].
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de Canvas y workspaces|P41]].

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.37)
>
> ### Resumen
> 7 tests hermanos nuevos para el motor, los nodos y la publicación de filas. Sin cambios de comportamiento.
>
> ### Tests añadidos
>
> | Módulo | Test | Qué fija |
> | --- | --- | --- |
> | `engine/calls` | `calls.test.ts` | pila de llamadas, ciclo, profundidad máxima y camino |
> | `engine/values` | `values.test.ts` | bindings, `{{item}}`/`{{input}}`, condiciones y orden de `print` |
> | `nodes/inputs` | `inputs.test.ts` | referencias, tipos, opciones, rangos y defaults |
> | `nodes/outputs` | `outputs.test.ts` | `workflowId`, nombre de salida y columnas Base |
> | `nodes/parse` | `parse.test.ts` | todos los tipos de nodo, errores y defaults de paginación |
> | `nodes/read-tools` | `read-tools.test.ts` | etiquetas de solo lectura frente a escritura |
> | `storage/rows` | `rows.test.ts` | proyección Base, escalares, tope y manifiesto |
>
> ### Decisiones
> - **`engine/controller` aplazado a P42:** importa `obsidian` y `main`; probarlo aquí exigiría mocks que contaminan la suite. La lógica pura que se pueda separar se abordará con el resto de UI/Obsidian.
> - **`nodes/types` exento:** solo tipos.
> - **Mensajes exactos:** los tests afirman los textos de error reales de `es.ts` para que un cambio de contrato se note.
>
> ### Resultado
> - 52 archivos de test, 445 casos, 1 791 expectativas.
> - `bun test`, `bun run build` y `bun run lint` en verde.
> - Cobertura directa: 52 módulos; indirecta: 5; sin test hermano: 67.
