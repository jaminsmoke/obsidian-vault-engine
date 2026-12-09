---
estado: En curso
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 605
creado: 2026-12-09
depende_de:
  - "[[Separar los formularios del inspector y conservar su edición]]"
propuesta: P89
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Dar espacio al editor y la traza del inspector

## Contexto / Problema

> [!info] Situación actual
> En el inspector lateral de 346 px, al seleccionar el nodo Dataview del ejemplo «Cobertura de herramientas», la consulta se mostró en «Detalle», en la fila `query` y en el editor. El límite también se repitió. El textarea tenía 218 × 86 px para un contenido de 160 px de alto. La traza quedaba debajo de todos esos datos.

## Por qué importa

> [!warning] Impacto
> Editar una consulta y revisar su ejecución requiere más lectura y desplazamiento del necesario, incluso con un ancho lateral habitual.

## Propuesta

> [!tip] Qué haremos
> Separar la información del nodo, sus campos editables y su traza. Mostrar cada valor editable una vez. Aprovechar el ancho para consultas y valores largos, con etiquetas encima cuando la columna lateral es estrecha.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] En un inspector de unos 345 px, la consulta y el límite aparecen una sola vez en la sección editable.
> - [ ] El editor permite revisar una consulta de seis líneas sin desplazamiento horizontal y mantiene el texto y el foco al actualizarse la ejecución.
> - [ ] La traza y sus errores siguen accesibles al editar nodos Dataview, de evento y de condición.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Retirar de la tabla los valores que ya aparecen como controles para ese tipo de nodo.
> - [ ] Revisar el espaciado y la distribución de los formularios en el lateral.

## Verificación

> [!success] Antes de cerrar
> - [ ] Repetir el caso en Obsidian y conservar una captura o medida comparable.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/settings.ts`, `ui/inspector/forms/dataview.ts` y `ui/styles.css`.

## Implementación

> [!example]- Implementación
> El inspector muestra cada dato editable una sola vez. En el lateral, las etiquetas quedan encima de los campos y la consulta tiene seis líneas disponibles. La traza sigue debajo del editor.
