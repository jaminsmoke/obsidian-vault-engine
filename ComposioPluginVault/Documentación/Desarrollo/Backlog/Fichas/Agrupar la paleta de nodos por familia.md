---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: S
orden: 730
creado: 2026-12-10
depende_de:
  - "[[Rediseñar las familias de nodos]]"
propuesta: P116
origen: Revisión del backlog y de la paleta en 0.7.12
cssclasses:
  - backlog
---

# Agrupar la paleta de nodos por familia

> [!info] Estado 2026-12-10
> P115 ya implementó los dos pasos: primero la familia y después el tipo o el destino. Esta ficha queda para la búsqueda global desde el primer paso, el recorrido de teclado entre familias y una prueba del componente.

## Contexto / Problema

> [!info] Situación actual
> «Añadir nodo de workflow» abre un `FuzzySuggestModal` por pasos (`ui/node-picker.ts`). El primer paso elige la familia; el segundo, el tipo o el destino de una llamada. La búsqueda solo filtra dentro del paso abierto, así que para encontrar un tipo por su nombre hay que recordar su familia. La guía de workflows describe la paleta por familia.

## Por qué importa

> [!warning] Impacto
> - Con diez tipos la lista plana aún se recorre; al crecer el catálogo, el usuario depende de recordar el nombre exacto.
> - La familia no ayuda a elegir porque no se ve como grupo.
> - El selector de eventos ya usa un segundo paso para elegir el subtipo; la llamada necesita el mismo patrón.

## Propuesta

> [!tip] Qué haremos
> Usar dos pasos: primero la familia y después el tipo o el destino. Mantener la búsqueda difusa sobre todos los tipos y un atajo para volver al paso anterior.
>
> 1. Familia: Evento, Llamada, Control, Variable y Salida.
> 2. Si es Llamada, destino: Herramienta de Composio, Workflow, Dataview o Templater. Después, el selector que ya existe para ese destino.
> 3. Si es Evento, el subtipo manual, al abrir o personalizado, como ahora.
>
> Los tipos de Control, Variable y Salida se eligen directamente en el segundo paso.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] La paleta muestra las cinco familias y, dentro de cada una, sus tipos.
> - [ ] Escribir filtra por nombre, familia, destino y resumen, y permite elegir un resultado sin recorrer los pasos.
> - [x] Elegir Llamada pide el destino y después abre el selector de herramienta o de workflow cuando corresponde.
> - [x] Elegir Evento sigue abriendo el selector de subtipo.
> - [ ] El teclado recorre los tipos sin detenerse en las cabeceras y se puede volver al paso anterior.
> - [x] La paleta usa los mismos nombres que la cabecera de la tarjeta y el inspector.
> - [ ] Hay prueba del componente y `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar qué permite `FuzzySuggestModal` para pasos y cabeceras.
> - [x] Añadir la familia y el destino como datos de cada elección.
> - [ ] Añadir la búsqueda global y las pruebas del componente.
> - [ ] Comprobar en Obsidian la inserción de un tipo de cada familia y de los cuatro destinos de llamada.

## Verificación

> [!success] Antes de cerrar
> - [ ] En Obsidian se ve la paleta por familia y se inserta un nodo de cada una.
> - [x] Build, lint y tests en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/node-picker.ts` y `ui/picker.ts`.
> - [[Rediseñar las familias de nodos|P115]] y [[Usar una sola paleta para familias y tipos|P117]].

## Implementación

> [!example]- Implementación parcial 2026-12-10
> P115 añadió los dos pasos en `ui/node-picker.ts`: familia y tipo o destino. La familia Llamada muestra sus cuatro destinos. Queda la búsqueda global, el recorrido de teclado y la prueba del componente.
