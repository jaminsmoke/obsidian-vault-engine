---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Deuda técnica
esfuerzo: M
orden: 660
creado: 2026-12-09
depende_de:
  - "[[Extensión .workflow para workflows]]"
propuesta: P100
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Reorganizar canvas y nodos como node graph

## Contexto / Problema

> [!info] Situación actual
> En `src/modules/workspaces/workflows/` la carpeta `canvas/` mezcla dos cosas: el acceso a la vista nativa de Obsidian (`native.ts`, `commands.ts`, `insert.ts`, `placement.ts`) y el modelo del grafo (`graph.ts`, `format.ts`, `rewrite.ts`, `edit.ts`). Los nodos viven aparte, en `nodes/` (`parse.ts`, `types.ts`, `library.ts`, `inputs.ts`, `outputs.ts`, `read-tools.ts`), aunque pertenecen al grafo.
>
> Quien importa estas carpetas: `src/main.ts` y `src/modules/workspaces/packages/lifecycle/create.ts`, además de `ui/card/` y `ui/inspector/`.

## Por qué importa

> [!warning] Impacto
> El editor de grafos va a crecer. Con la estructura actual, «canvas» nombra a la vez el archivo y el contenedor, y los nodos quedan fuera del sitio donde se dibujan. Cada ficha nueva de grafo tiene que elegir entre dos carpetas.

## Propuesta

> [!tip] Qué haremos
> Renombrar `workflows/canvas/` a `workflows/node-graph/` y colocar los nodos dentro:
>
> ```
> node-graph/
>   graph/     format, graph, rewrite, edit
>   native/    native, commands, insert, placement
>   nodes/     parse, types, library, inputs, outputs, read-tools
> ```
>
> Sin cambios de comportamiento: solo mover, ajustar rutas de import y actualizar la documentación.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `workflows/canvas/` ya no existe y todo el grafo vive bajo `node-graph/`.
> - [ ] Los nodos están en `node-graph/nodes/`.
> - [ ] Tests, typecheck y build en verde sin cambios funcionales.
> - [ ] Las rutas citadas en el vault y en `docs/` apuntan al sitio nuevo.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Mover las carpetas con `git mv` para conservar el historial.
> - [ ] Corregir importaciones (relativas y las dos absolutas de `main.ts` y `lifecycle/create.ts`).
> - [ ] Pasar tests, typecheck y build.
> - [ ] Actualizar [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] y las fichas que citan las rutas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Lint OK
> - [ ] Docs / changelog actualizados

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/`, `src/main.ts`.
> - [[Extensión .workflow para workflows]], [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].


## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
