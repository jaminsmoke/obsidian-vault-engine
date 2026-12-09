---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 455
creado: 2026-12-09
depende_de:
  - "[[Consolidar la integración con Dataview]]"
propuesta: P59
origen: P56; hoy la consulta solo se puede editar en el YAML de la tarjeta
cssclasses:
  - backlog
---

# Editar consultas de Dataview desde el inspector

## Contexto / Problema

> [!info] Situación actual
> El inspector muestra `query` y `limit` como texto, pero no los edita. Para cambiar una consulta hay que abrir la tarjeta del Canvas y tocar el YAML. El nodo `if` ya tiene formulario propio y guarda con `updateCanvasNode`.
>
> Una consulta DQL es más propensa a errores de sintaxis que un `path` o un `op`: el usuario necesita editar, validar y ver el error sin salir del inspector.

## Por qué importa

> [!warning] Impacto
> - La autoría de Dataview queda a medias: se ejecuta, pero no se edita cómodamente.
> - Un error de sintaxis obliga a buscar la tarjeta y editar el bloque.
> - Reutilizar la validación del parser evita que el inspector guarde una consulta que el motor rechazará.

## Propuesta

> [!tip] Qué haremos
> - Extraer `parseDataviewSettings(data, id)` en `nodes/parse.ts`: `query` obligatoria y `limit` en rango. `parseWorkflowNode` lo usará también.
> - Añadir un formulario en el inspector, como el de `if`:
>   - `query` en un `textarea` (varias líneas).
>   - `limit` en un `input` numérico.
>   - Guardar con `updateCanvasNode`, validar antes y recargar el grafo.
> - Deshabilitar Guardar mientras el workflow esté en ejecución, con el mismo aviso que `if`.
> - Mostrar el error de validación en el propio formulario.
>
> No se guarda si la consulta queda vacía. No se ejecuta la consulta al guardar: eso solo ocurre al lanzar el workflow.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `parseDataviewSettings` valida `query` y `limit` y lo usa el parser.
> - [ ] El inspector muestra un formulario editable para `dataview`.
> - [ ] Guardar actualiza la tarjeta y recarga el grafo.
> - [ ] Una consulta vacía o un `limit` inválido no se guardan y muestran error.
> - [ ] Con el workflow en ejecución, Guardar está deshabilitado.
> - [ ] Hay tests del helper de parseo.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Extraer y probar `parseDataviewSettings`.
> - [ ] Añadir `renderDataviewForm` al inspector.
> - [ ] Implementar el guardado con validación y recarga.
> - [ ] Revisar el estado de ejecución y el aviso.
> - [ ] Verificar en Obsidian con una consulta real.
> - [ ] Publicar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Se edita una consulta LIST y una TABLE desde el inspector.
> - [ ] Un error de sintaxis se ve al ejecutar, no al guardar.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.51 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — nodo original.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
