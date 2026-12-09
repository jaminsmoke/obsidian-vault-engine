---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 570
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Eventos custom y comando de disparo]]"
propuesta: P82
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Indexar workflows y eventos por cambios del vault

## Contexto / Problema

> [!info] Situación actual
> Cada llamada a `listWorkflows`, `locateWorkflow` o `locateCustomEvent` en `canvas/locator.ts` repite el inventario de la bóveda y vuelve a leer los grafos. El inventario de manifiestos también usa `vault.getFiles()`. Dos disparos custom sintéticos hicieron cuatro enumeraciones. El escáner interpreta los campos de evento aparte del parser del motor. Un nombre duplicado hace fallar toda la lista de eventos custom, incluso al buscar otro nombre.

## Por qué importa

> [!warning] Impacto
> Las aperturas de paneles y cada `call` multiplican el trabajo. Una definición a medio editar o un conflicto ajeno puede afectar a selectores y disparos sin relación.

## Propuesta

> [!tip] Qué haremos
> Crear un registro en `workflows/registry/` con un inventario inicial, actualización por archivo y normalización de eventos compartida con `nodes/`. Registrar los conflictos por identificador y conservar diagnósticos con sus rutas.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Varias resoluciones consecutivas reutilizan el índice. Editar, crear, renombrar o borrar un workflow o manifiesto actualiza el índice afectado.
> - [x] El registro y el motor coinciden en la validez de los eventos. Una definición en conflicto se señala con las rutas implicadas y no impide usar nombres sin conflicto.
> - [x] Se mide el número de lecturas con una work page de varias tarjetas y un `call` dentro de un `for`.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Separar inventario, extracción y resolución. Conservar `.canvas` y `type: start` como formatos compatibles.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/canvas/locator.ts:13`, `canvas/custom-events.ts:5` y `src/modules/workspaces/packages/manifest/package.ts:35`.

## Implementación

> [!example]- Implementación en 0.6.8
> Diez consultas al índice compartieron un inventario y una lectura por archivo en la prueba. Cada ejecución reutiliza el grafo de un subworkflow llamado varias veces. Obsidian verificó alta, disparo, edición, renombrado y baja de un evento temporal. 668 pruebas, build y lint en verde.
