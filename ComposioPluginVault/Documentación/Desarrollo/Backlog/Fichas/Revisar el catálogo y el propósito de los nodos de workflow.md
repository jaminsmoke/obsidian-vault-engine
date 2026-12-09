---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Investigación
esfuerzo: M
orden: 700
creado: 2026-12-09
depende_de:
  - "[[Editar los demás nodos desde el inspector]]"
  - "[[Dar a los nodos un aspecto de grafo como Unreal]]"
propuesta: P110
origen: Revisión del catálogo del editor 0.7.10 con el usuario
cssclasses:
  - backlog
---

# Revisar el catálogo y el propósito de los nodos de workflow

## Contexto / Problema

> [!info] Situación actual
> El catálogo ya tiene diez tipos. Algunos nombres y resúmenes dan pocas pistas para elegir qué nodo insertar o entender qué datos continúa usando el flujo. Por ejemplo, `print` carece de resumen en `nodeSummary`, `tool` muestra el identificador de Composio y `set` muestra el valor asignado sin contexto adicional.

## Propuesta

> [!tip] Qué haremos
> Revisar cada tipo desde la paleta hasta una ejecución real o de prueba. Registrar nombre, propósito, configuración imprescindible, datos que recibe y devuelve y un ejemplo. Evaluar primero las distinciones que afectan a los workflows existentes.

| Comparación inicial | Qué comprobar |
| --- | --- |
| `print` y `return` | Que se entienda cómo presentar un resultado y cómo publicarlo con nombre para otro workflow o una Base. Revisar qué formato y metadatos merece la pena mostrar. |
| `if`, `for` y `set` | Que el texto explique qué decide, recorre o cambia cada nodo. Revisar qué información describe una variable sin exponer su valor. |
| `tool`, Dataview y Templater | Que se reconozca si el nodo llama a una acción de Composio, consulta la bóveda o crea una nota. Revisar acción, origen, destino y paginación cuando apliquen. |
| Evento y `call` | Que queden claros el punto de arranque, el workflow llamado y la salida que vuelve al flujo. Usar lo acordado en [[Distinguir los disparadores en el editor de workflows|P109]] para la presentación de los eventos. |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Existe una revisión de los diez tipos con ejemplos que parten de «Repositories List», «Cobertura de herramientas» y un workflow llamado desde otro.
> - [ ] Queda propuesto, para cada tipo que lo necesite, qué cambiar en su nombre, resumen, configuración o comportamiento y cómo se comprobará.
> - [ ] Las mejoras aprobadas tienen fichas propias con alcance verificable. Los cambios de semántica incluyen el comportamiento de documentos existentes. Las propuestas de tipos de datos y validación se incorporan a [[Puertos tipados y conexiones validadas|P105]].

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/nodes/library.ts`, `nodes/types.ts`, `nodes/summary.ts` y `editor/scene.ts`.
> - [[Guardar variables dentro del workflow]], [[Diseñar una cabecera por tipo de nodo]] y [[Mostrar el avance real del workflow en el grafo]].
