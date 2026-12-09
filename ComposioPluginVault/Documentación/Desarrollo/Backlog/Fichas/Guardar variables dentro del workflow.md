---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 680
creado: 2026-12-09
depende_de:
  - "[[Parametrizar workflows desde las notas]]"
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P104
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Guardar variables dentro del workflow

## Contexto / Problema

> [!info] Situación actual
> Un workflow recibe valores por `inputs` del evento y los usa con `{{input.x}}`. El editor de 0.7.0 también permite vincular un parámetro numérico del evento al valor de una condición. Sigue pendiente declarar variables con nombre y asignarles un valor intermedio que otros nodos puedan reutilizar durante la misma ejecución.

## Por qué importa

> [!warning] Impacto
> Reutilizar un valor en tres nodos obliga a repetir la misma expresión. Un cambio en el origen se hace en tres sitios, y el grafo no explica de dónde sale cada dato.

## Propuesta

> [!tip] Qué haremos
> - Nodo `set`: toma un valor y lo publica con un nombre en el ámbito de la ejecución.
> - Un espacio de variables por workflow, con nombre, tipo y valor predeterminado, editable desde el inspector.
> - Acceso con `{{vars.nombre}}` en los argumentos de `tool`, en las condiciones y en `return`.
> - La traza muestra las variables asignadas, con los mismos topes y la misma ocultación de claves sensibles.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Un nodo `set` guarda un valor y otro nodo lo lee con `{{vars.nombre}}`.
> - [ ] El tipo se valida como en `inputs` y el error dice el nodo y el nombre.
> - [ ] Una variable no declarada falla antes de llamar a Composio.
> - [ ] Las variables no se mezclan entre ejecuciones.
> - [ ] El inspector permite crear, editar y borrar variables del workflow.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir el tipo de nodo `set` al parser y a la biblioteca.
> - [ ] Extender la resolución de plantillas con `vars`.
> - [ ] Añadir el declarador de variables al documento y su formulario en el inspector.
> - [ ] Traza y tests de ámbito.
> - [ ] Probar asignación y lectura en «Cobertura de herramientas» desde el editor integrado.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (valores sensibles ocultos)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/nodes/parse.ts`, `nodes/inputs.ts`, `engine/values.ts`, `engine/trace.ts`.
> - [[Parametrizar workflows desde las notas]], [[Inspeccionar nodos y ejecuciones]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
