---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: M
orden: 670
creado: 2026-12-09
depende_de:
  - "[[Evaluar un motor de grafo para los workflows]]"
propuesta: P107
origen: Revisión de la ejecución del editor en la versión 0.7.0
cssclasses:
  - backlog
---

# Mostrar el avance real del workflow en el grafo

## Contexto / Problema

> [!info] Situación actual
> El editor espera a que termine todo el workflow y después reproduce la traza con pausas fijas. Durante una petición lenta solo aparece el estado general de ejecución. El grafo no indica qué nodo está esperando, y los controles siguen bloqueados durante la reproducción aunque el motor ya haya acabado.

## Propuesta

> [!tip] Qué haremos
> Mostrar las transiciones de la ejecución activa a medida que llegan del motor. Resaltar el nodo en marcha y las conexiones que se recorren, con un estado final coherente con la traza y el resultado. Acotar la suscripción al archivo y a la ejecución de la vista. Cerrar el workflow debe liberar la suscripción.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Con una herramienta lenta o simulada, el nodo activo se reconoce antes de que llegue la respuesta.
> - [ ] En un `if`, solo se ilumina la conexión de la rama recorrida. Si un nodo falla, se señala el nodo que falló y quedan visibles los pasos ya ejecutados.
> - [ ] Al terminar se publica el resultado y se liberan los controles, sin esperar una reproducción decorativa.
> - [ ] Al abrir otra pestaña de workflow o cerrar y reabrir, los estados pertenecen a la ejecución y al archivo correctos.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar actualización de nodos y transición de aristas en `engine/controller.ts`.
> - [ ] Conectar esas actualizaciones con la vista y separar la duración del resaltado visual de la ejecución.
> - [ ] Verificar en Obsidian una ejecución normal, dos ramas alternativas, una demora y un error.

## Verificación

> [!success] Antes de cerrar
> - [ ] Prueba de orden de eventos con una operación diferida y prueba en Obsidian con y sin error.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/editor/surface.ts`, `editor/runs.ts` y `engine/controller.ts`.
> - [[Dar a los nodos un aspecto de grafo como Unreal]] y [[Ver la traza del nodo seleccionado en el Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
