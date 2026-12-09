---
estado: Por hacer
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 520
creado: 2026-12-09
depende_de:
  - "[[Revisar eventos y triggers de workflows]]"
propuesta: P72
origen: P71; start mezcla evento y parámetros y solo hay un tipo de disparo
cssclasses:
  - backlog
---

# Familia event y evento manual

## Contexto / Problema

> [!info] Situación actual
> El nodo `start` es el único evento: botón, `value`, `workflow` e `inputs` en el mismo sitio. El motor exige `type: start`; el locator busca `start`; el snapshot no incluye el evento.
>
> No se pueden declarar varios eventos por workflow ni distinguir un disparo manual de uno automático.

## Por qué importa

> [!warning] Impacto
> - Sin una familia `event`, page-open y custom no tienen sitio limpio.
> - El botón de ejecución no está diferenciado del resto de nodos.
> - Los workflows existentes no deben romperse.

## Propuesta

> [!tip] Qué haremos
> - Nuevo `EventNode`:
>   ```yaml
>   type: event
>   id: inicio
>   event: manual
>   workflow: mi.workflow
>   value: ...
>   inputs: ...
>   ```
> - Subtipo `manual` para el MVP. `page-open` y `custom` llegan en P74/P75.
> - Parser: `type: start` se normaliza internamente a `event: manual`; la tarjeta antigua sigue funcionando.
> - Motor: `runWorkflow` acepta cualquier `event`, no solo `start`; el caso `event` emite su `value`.
> - Controlador: `runEvent(path, eventId)` y clave de snapshot con el evento.
> - Locator: índice de eventos con `workflow` + `event`; `start` legado cuenta como `manual`.
> - Un workflow puede tener varios eventos; el locator devuelve el que se pida y falla si hay ambigüedad.
> - `usesOnlyDefaults` y publicación de Base usan el evento elegido.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Un workflow con `type: start` sigue ejecutándose igual.
> - [ ] Un workflow nuevo con `type: event` + `event: manual` ejecuta y muestra el botón.
> - [ ] El motor y el controlador aceptan el evento elegido, no un `start` fijo.
> - [ ] El snapshot distingue eventos del mismo workflow.
> - [ ] El locator encuentra eventos manuales y legados.
> - [ ] Hay tests de parser, motor, controlador/locator y migración.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir `EventNode` y el subtipo `manual` a los tipos.
> - [ ] Parsear `event` y normalizar `start` a manual.
> - [ ] Cambiar el motor a `runEvent` y el caso `event`.
> - [ ] Cambiar controlador, snapshot y locator.
> - [ ] Ajustar Base/publicación al evento elegido.
> - [ ] Tests de compatibilidad y múltiples eventos.

## Verificación

> [!success] Antes de cerrar
> - [ ] El workflow antiguo de GitHub sigue funcionando.
> - [ ] Un workflow con dos eventos manuales no se pisa.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.6.0 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]] — diseño.
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]] — UI.
> - [[Documentación/Desarrollo/Backlog/Fichas/Evento page-open en work pages|P74]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
