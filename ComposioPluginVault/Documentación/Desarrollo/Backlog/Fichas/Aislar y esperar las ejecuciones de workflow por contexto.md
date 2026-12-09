---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Bug
esfuerzo: M
orden: 555
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Evento page-open en work pages]]"
  - "[[Eventos custom y comando de disparo]]"
propuesta: P79
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Aislar y esperar las ejecuciones de workflow por contexto

## Contexto / Problema

> [!info] Situación actual
> `engine/controller.ts:130` devuelve el snapshot mutable con estado `running` cuando la clave ya se ejecuta. Dos invocaciones concurrentes al mismo evento custom en Obsidian devolvieron una antes de terminar y emitieron `composio:event` primero con `running` y después con `done`. La clave de `engine/inputs.ts` omite el origen aunque Dataview usa la nota origen. El guard de `page-open` utiliza la ruta de página como identificador, compartido por todas las pestañas de esa página.

## Por qué importa

> [!warning] Impacto
> Una integración puede presentar éxito antes de tiempo. Dos notas con los mismos parámetros pueden compartir un resultado dependiente de la nota equivocada. Cerrar una pestaña puede liberar el guard de otra que sigue abierta.

## Propuesta

> [!tip] Qué haremos
> Separar la identidad de la ejecución, la identidad de la apertura y la selección del snapshot. Compartir la promesa final entre invocaciones equivalentes y emitir una vez al finalizar la ejecución. Dar a cada vista su propia vida útil durante apertura, cierre y cambio de archivo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Dos disparos equivalentes comparten una ejecución y ambos esperan su estado final. `composio:event` solo se emite con el resultado terminal de esa ejecución.
> - [x] Dos notas con el mismo evento y parámetros, pero distinto contexto Dataview, conservan sus resultados separados.
> - [x] Re-renderizar no dispara un workflow de nuevo. Abrir la misma work page en dos pestañas, cerrar una y reabrirla no cambia el guard de la otra.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Definir la clave estructurada y separar las ejecuciones activas de las aperturas.
> - [x] Probar disparos concurrentes, Dataview con dos orígenes y el ciclo de vida de dos pestañas.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/engine/controller.ts:108`, `engine/inputs.ts` y `engine/page-open.ts`.
> - `src/modules/workspaces/workpages/view.ts:60` y `workflows/ui/card/card.ts:73`.

## Implementación

> [!example]- Implementación en 0.6.5
> En Obsidian, dos disparos custom compartieron un resultado terminal y emitieron una sola vez. Dos contextos Dataview simulados devolvieron sus propios datos. Las pruebas cubren aperturas independientes, reintento y clave estructurada. 661 pruebas, build y lint en verde.
