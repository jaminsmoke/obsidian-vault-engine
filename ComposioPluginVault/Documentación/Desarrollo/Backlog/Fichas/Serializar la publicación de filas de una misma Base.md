---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Bug
esfuerzo: M
orden: 560
creado: 2026-12-09
cerrado: 2026-12-09
depende_de: []
propuesta: P80
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Serializar la publicación de filas de una misma Base

## Contexto / Problema

> [!info] Situación actual
> El controlador deduplica por evento y parámetros, pero `storage/vault.ts:45` asigna a todas las publicaciones de la misma salida las mismas carpetas `actual` y `anterior`. En una prueba con dos llamadas concurrentes a `publishPrepared` sobre un almacén simulado, una publicación terminó y la otra falló al mover `actual` a `anterior`.

## Por qué importa

> [!warning] Impacto
> Dos refrescos con parámetros distintos y `publish: true` pueden interferir. Las comprobaciones de propiedad y el rollback cubren una publicación individual y necesitan el mismo aislamiento cuando existen dos publicadores.

## Propuesta

> [!tip] Qué haremos
> Serializar el intercambio por ruta normalizada de destino y fijar qué ejecución prevalece. Mantener el control de cuenta y comprobar la propiedad antes de cada intercambio, incluido rollback y limpieza.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Dos publicaciones concurrentes al mismo destino siguen el orden declarado y dejan `actual` y `anterior` coherentes.
> - [x] Un fallo, cancelación o cambio de cuenta durante una publicación deja intacta una generación válida y limpia solo su propia preparación.
> - [x] Las publicaciones a destinos distintos pueden avanzar en paralelo.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir la coordinación en el límite de `storage/` y cubrir intercalados con un almacén simulado.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/storage/vault.ts:35`, `storage/swap.ts:7` y `engine/controller.ts:166`.

## Implementación

> [!example]- Implementación en 0.6.6
> Se encolan las publicaciones por bóveda y ruta de salida. Las pruebas sobre almacenamiento simulado verifican el orden de generaciones, el rollback al cambiar de cuenta y el avance de destinos independientes. 664 pruebas, build y lint en verde. Cargada en Obsidian 0.6.6.
