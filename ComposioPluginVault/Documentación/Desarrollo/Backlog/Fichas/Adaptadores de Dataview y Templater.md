---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 425
creado: 2026-12-09
depende_de:
  - "[[Integraciones opcionales con plugins de Obsidian]]"
propuesta: P53
origen: Fase 2 y 3 de P52; falta usar Dataview y Templater de verdad
cssclasses:
  - backlog
---

# Adaptadores de Dataview y Templater

## Contexto / Problema

> [!info] Situación actual
> [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]] dejó la detección, el consentimiento y el acceso a Complementos. Todavía no hay ningún adaptador: Composio detecta Dataview/Templater, pero no los usa.
>
> Los dos casos que justifican la integración:
>
> - **Dataview**: consultar notas de la bóveda y entregar filas a un workflow o pintarlas en un marco.
> - **Templater**: crear una nota con una plantilla del usuario a partir de la salida de un workflow.

## Por qué importa

> [!warning] Impacto
> - Hoy hay que copiar datos a mano entre notas y workflows.
> - Los resultados de un workflow no se guardan con el formato de la bóveda.
> - Sin adaptadores, el consentimiento de P52 no sirve todavía para nada visible.

## Propuesta

> [!tip] Qué haremos
> - **Dataview**: adaptador `src/integrations/dataview.ts` sobre `app.plugins.plugins.dataview.api`; nodo de workflow `dataview` que ejecuta una consulta DQL y entrega filas. Si falta o no hay opt-in, error claro solo en ese nodo.
> - **Templater**: adaptador `src/integrations/templater.ts`; acción «Crear nota con plantilla» en la salida de un workflow o panel, usando la plantilla elegida y las variables de la salida.
> - Ambos respetan `settings.integrations`: sin permiso explícito, no se usan.
> - Sin plugins, el resto del plugin sigue igual.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada adaptador tiene su test hermano con un host simulado.
> - [ ] Un nodo/workflow sin Dataview muestra un error local, no rompe la ejecución entera.
> - [ ] Templater solo crea la nota si hay opt-in y plantilla válida.
> - [ ] Los ajustes de P52 controlan el uso real.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Documentación pública de ambos flujos.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Diseñar el nodo `dataview` (consulta, límite, forma de filas).
> - [ ] Implementar y probar el adaptador de Dataview.
> - [ ] Diseñar la acción de Templater (plantilla, destino, variables).
> - [ ] Implementar y probar el adaptador de Templater.
> - [ ] Actualizar `docs/workflows.md` y `docs/usage.md`.

## Verificación

> [!success] Antes de cerrar
> - [ ] Sin Dataview/Templater no hay errores globales.
> - [ ] Con opt-in y plugin habilitado, ambos flujos funcionan.
> - [ ] Build y lint en verde.
> - [ ] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
