---
estado: Por hacer
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 365
creado: 2026-12-08
depende_de:
  - "[[Cobertura del motor y los nodos]]"
propuesta: P41
origen: Huecos de cobertura en Canvas y workspaces
cssclasses:
  - backlog
---

# Cobertura de Canvas y workspaces

## Contexto / Problema

> [!info] Situación actual
> El formato de Canvas y de workspace ya tiene buenos tests (`canvas/format`, `canvas/rewrite`, `workspace/format`, `workspace/gates`), pero quedan módulos de la misma área sin test hermano:
>
> - `src/workflows/canvas/graph.ts`
> - `src/workflows/canvas/placement.ts`
> - `src/workflows/workspace/package.ts`
>
> `graph` y `placement` se ejercen de forma indirecta desde los tests de formato, workflow y nodos, pero no tienen un test propio que fije su contrato. `workspace/package` no tiene cobertura directa. El detalle está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].

## Por qué importa

> [!warning] Impacto
> - `canvas/graph` interpreta el documento y construye el grafo que ejecuta el motor; un borde o nodo mal leído cambia el resultado de un workflow.
> - `canvas/placement` decide dónde se insertan nodos y aristas; sus errores se ven como layouts raros o Canvas corruptos.
> - `workspace/package` conecta la carpeta del workspace con su manifiesto; un fallo deja workspaces que no se abren o se duplican.
> - Estos módulos están en el camino de edición del usuario y son más baratos de probar que la UI.

## Propuesta

> [!tip] Qué haremos
> Crear tests hermanos para `graph`, `placement` y `package`, reutilizando los fixtures de `src/workflows/fixtures/` cuando aporten un caso real.
>
> - **`graph`**: nodos, aristas, referencias inválidas, Canvas sin versión y grafos vacíos.
> - **`placement`**: posición de inserción, colisiones y límites del Canvas.
> - **`package`**: lectura/escritura del manifiesto, rutas y carpetas incompletas.
> - Si `package` necesita `Vault` de Obsidian, se separa la parte pura de rutas y manifiesto y se prueba esa parte; la parte acoplada se anota como exenta.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `src/workflows/canvas/graph.test.ts`, `placement.test.ts` y `src/workflows/workspace/package.test.ts` existen.
> - [ ] Los casos cubren datos inválidos y grafos/carpetas incompletos.
> - [ ] Los fixtures usados viven en `src/workflows/fixtures/`, no en una carpeta raíz.
> - [ ] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] refleja la nueva cobertura directa.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Sin cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar exports y dependencias de `canvas/graph` y `canvas/placement`.
> - [ ] Escribir `graph.test.ts` y `placement.test.ts`.
> - [ ] Revisar `workspace/package` y separar la lógica pura si hace falta.
> - [ ] Escribir `package.test.ts`.
> - [ ] Reutilizar o ampliar los fixtures de workflows.
> - [ ] Actualizar cobertura y verificar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests nuevos en verde.
> - [ ] Casos de grafo vacío, referencia rota y carpeta incompleta incluidos.
> - [ ] Fixtures sin duplicados ni rutas absolutas.
> - [ ] Build y lint sin excepciones nuevas.
> - [ ] Cobertura actualizada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura del motor y los nodos|P40]].
> - Siguiente: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de UI y frames|P42]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
