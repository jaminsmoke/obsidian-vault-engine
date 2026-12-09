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
> - [ ] El editor, el ejecutor y el inspector usan el mismo módulo para leer y validar el documento.
> - [ ] Los cambios de carpeta dejan en verde las pruebas, el typecheck y el build.
> - [ ] Las rutas citadas en el vault y en `docs/` apuntan a su ubicación actual.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Separar los módulos de documento del código acoplado a ambas vistas.
> - [ ] Mover con `git mv` y ajustar las importaciones desde `editor/`, `engine/`, `ui/` y `packages/`.
> - [ ] Verificar en Obsidian la apertura y ejecución de un `.workflow` y de un `.canvas` existente.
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
