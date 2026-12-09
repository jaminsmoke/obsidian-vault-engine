---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Deuda técnica
esfuerzo: M
orden: 660
creado: 2026-12-09
cerrado: 2026-12-09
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
> P103 separó la vista WASM en `workflows/editor/`. El adaptador de Canvas sigue en `workflows/canvas/`, donde también viven la lectura del formato, la validación del grafo y la reescritura de tarjetas. El editor, el ejecutor y el inspector importan esos procesos compartidos.

## Por qué importa

> [!warning] Impacto
> Las reglas del documento sirven a las dos vistas y al ejecutor. Separarlas del adaptador de Canvas permite modificar una vista con menos dependencias y localizar la validación del archivo con facilidad.

## Propuesta

> [!tip] Qué haremos
> Mover el formato, la lectura del grafo y la reescritura de tarjetas a un módulo compartido del documento. Mantener el código ligado a la vista nativa en `canvas/` y el adaptador WASM en `editor/`. Ajustar las importaciones y las referencias de la documentación.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El editor WASM y el adaptador de Canvas tienen módulos separados.
> - [x] El editor, el ejecutor y el inspector usan el mismo módulo para leer y validar el documento.
> - [x] Los cambios de carpeta dejan en verde las pruebas, el typecheck y el build.
> - [x] Las rutas citadas en el vault y en `docs/` apuntan a su ubicación actual.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Separar los módulos de documento del código acoplado a ambas vistas.
> - [x] Mover con `git mv` y ajustar las importaciones desde `editor/`, `engine/`, `ui/` y `packages/`.
> - [x] Verificar en Obsidian la apertura y ejecución de un `.workflow` y de un `.canvas` existente.
> - [x] Actualizar [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] y las fichas que citan las rutas.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [x] Docs / changelog actualizados

> [!success] Comprobación en Obsidian
> Un `.workflow` abrió el editor con sus tres nodos y un `.canvas` existente abrió la vista nativa con sus tarjetas. El typecheck, lint y las 691 pruebas quedaron en verde. Las referencias del vault a `canvas/format`, `canvas/graph` y `canvas/rewrite` apuntan ya a `document/`.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/`, `src/main.ts`.
> - [[Extensión .workflow para workflows]], [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].


## Implementación

> [!example]- Implementación en 0.7.5
> `format.ts`, `graph.ts` y `rewrite.ts` se movieron con sus tests a `workflows/document/`. El adaptador nativo sigue en `canvas/` (`edit`, `native`, `insert`, `selection` y colocación) y el editor WASM en `editor/`; ambos consumen el módulo común. `engine/`, `registry/`, `nodes/`, `ui/`, `packages/` y `main.ts` importan ya `document/`. Las notas del vault que citaban las rutas antiguas se actualizaron.
