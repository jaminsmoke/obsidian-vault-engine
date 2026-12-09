---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Bug
esfuerzo: S
orden: 550
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
  - "[[Evento page-open en work pages]]"
propuesta: P78
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Mostrar el resultado de cada nodo y evento correcto

## Contexto / Problema

> [!info] Situación actual
> `ui/card/card.ts:97` consulta el snapshot con `config.id` incluso para una tarjeta `print`, `if` o `return`. El controlador indexa ese argumento como un ID de evento. En Obsidian 0.6.2 una ejecución sintética terminó con estado para `mostrar`, pero `snapshot(path, 'mostrar')` devolvió vacío. El panel sin `event` explícito consulta el último snapshot de la ruta, incluso cuando ya conoce el evento resuelto.

## Por qué importa

> [!warning] Impacto
> El Canvas puede mostrar nodos sin estado ni salida tras una ejecución correcta. Un panel puede leer la salida de otro evento del mismo Canvas cuando ambos han ejecutado.

## Propuesta

> [!tip] Qué haremos
> Separar la identidad de la ejecución de la identidad del nodo. Para paneles, usar el destino resuelto y sus parámetros. En Canvas, usar la ejecución que se está mostrando y buscar dentro de ella el estado de cada nodo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Un Canvas con `event → print` muestra su salida y las tarjetas intermedias reflejan su estado.
> - [x] Dos eventos del mismo Canvas conservan sus propios estados y salidas. Un panel sin `event` explícito usa el evento que resolvió.
> - [x] Se mantienen las referencias antiguas por `canvas` y `start` y los paneles con parámetros.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Corregir la selección de snapshot en `WorkflowCard` y añadir regresión por tipo de tarjeta.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/card/card.ts:91` y `engine/controller.ts:64`.

## Implementación

> [!example]- Implementación en 0.6.4
> Se selecciona el snapshot del Canvas, del evento o del panel según la tarjeta. Prueba de regresión para print, selección del evento y compatibilidad legado. En Obsidian, dos paneles sin ID de evento explícito mostraron sus salidas distintas en el mismo Canvas. 660 pruebas, build y lint en verde.
