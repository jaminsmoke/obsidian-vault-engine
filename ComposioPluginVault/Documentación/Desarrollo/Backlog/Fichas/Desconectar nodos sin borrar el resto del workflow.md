---
estado: Por hacer
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: M
orden: 620
creado: 2026-12-09
depende_de:
  - "[[Evaluar un motor de grafo para los workflows]]"
propuesta: P106
origen: Prueba de la versión 0.7.0 por el usuario y revisión del editor
cssclasses:
  - backlog
---

# Desconectar nodos sin borrar el resto del workflow

## Contexto / Problema

> [!info] Situación actual
> En 0.7.0 se pueden crear conexiones, pero el usuario no encuentra cómo quitar un cable y dejar los dos nodos sueltos. El clic derecho solo ofrece **Eliminar conexión** cuando el renderizador detecta un cable de ejecución o un vínculo numérico. `Supr` exige seleccionar antes un cable y tener el foco en el lienzo. La línea de lista dibujada junto al flujo refleja los datos que viajan por esa ruta y no tiene una acción propia.

## Propuesta

> [!tip] Qué haremos
> Hacer que la desconexión se pueda realizar desde el cable y desde el nodo o su lista de conexiones. Identificar los dos extremos y el puerto afectado. Explicar en el propio grafo qué significa el cable de lista y dar acceso a la conexión de ejecución que lo origina. En un vínculo numérico, mostrar el valor local que quedará en la condición al quitar la referencia.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Se puede quitar una conexión de ejecución o numérica desde el menú del cable y desde el nodo, incluso con un grafo alejado o dos líneas cercanas.
> - [ ] Si se selecciona una línea de lista, se identifica su relación con el cable de ejecución y queda accesible la acción sobre ese cable.
> - [ ] Eliminar una conexión de una condición conserva ambos nodos y la otra rama. Desvincular un número deja un valor local visible.
> - [ ] Deshacer y rehacer restauran el vínculo exacto. Al reabrir el archivo persiste la desconexión y los nodos siguen disponibles para reconectar.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Reproducir el caso en una copia de «Repositories List» en Obsidian. Comparar clic derecho y `Supr` en los cables de ejecución y lista.
> - [ ] Probar también un `if` con dos ramas y un parámetro numérico conectado.
> - [ ] Revisar el área de interacción, la selección y el menú en `editor/native.ts`, `editor/scene.ts` y `editor/surface.ts`. Reutilizar la lógica de eliminación de `editor/document.ts`.

## Verificación

> [!success] Antes de cerrar
> - [ ] Prueba del documento que verifica qué se guardó y prueba en Obsidian de selección, desconexión, reconexión y deshacer.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Puertos tipados y conexiones validadas]] y [[Dar a los nodos un aspecto de grafo como Unreal]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
