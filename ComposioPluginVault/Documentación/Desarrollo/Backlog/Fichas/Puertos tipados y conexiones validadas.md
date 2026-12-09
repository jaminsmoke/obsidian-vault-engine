---
estado: Por hacer
prioridad: Baja
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 685
creado: 2026-12-09
depende_de:
  - "[[Evaluar un motor de grafo para los workflows]]"
propuesta: P105
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Puertos tipados y conexiones validadas

## Contexto / Problema

> [!info] Situación actual
> El editor de 0.7.0 ya dibuja pines de ejecución, listas y números. Rechaza direcciones o tipos incompatibles, ciclos y una segunda entrada de ejecución. Las listas muestran el valor que viaja con la ejecución y un evento puede vincular un número al valor de una condición. Faltan reglas para más tipos de datos y un diagnóstico preciso cuando se abre un archivo antiguo con aristas inválidas.

## Casos del catálogo que debe cubrir la validación

- En el fixture «Repositorios archivados», `call` recibe una lista de la salida `repositorios` del subworkflow. La inferencia actual de listas en `editor/scene.ts` no cubre `call`. Distinguir entre una lista confirmada y una salida cuyo tipo depende del destino y de `output`.
- Templater puede emitir una ruta o un lote de rutas. `set` emite el valor asignado, aun cuando reciba un lote antes. Mostrar lo que llega al siguiente nodo y mantener diferenciados los pines de datos y de ejecución.
- Mantener diferenciadas la salida de datos de `return`, su continuación por el grafo y la presentación terminal de `print`. Los casos de referencia quedan en [[Revisar el catálogo y el propósito de los nodos de workflow|P110]].

## Por qué importa

> [!warning] Impacto
> Las conexiones nuevas deben poder ampliarse sin introducir una ruta de ejecución ambigua. Si un documento antiguo tiene una conexión inválida, el usuario necesita identificar sus dos extremos para corregirla.

## Propuesta

> [!tip] Qué haremos
> Completar el catálogo de puertos según los tipos de datos que conoce el motor. Dar a cada rechazo un diagnóstico con nodo y puerto. Ofrecer un aviso y una ruta de recuperación al abrir documentos con aristas inválidas.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El editor distingue ejecución, listas y números. Rechaza conexiones incompatibles y permite enlazar un número a una condición.
> - [ ] El catálogo de puertos refleja los tipos y salidas que se pueden conectar en cada nodo.
> - [ ] Un rechazo indica qué nodo, puerto o regla impidió la conexión.
> - [ ] Un workflow antiguo con aristas inválidas muestra el diagnóstico y ofrece cómo abrirlo para repararlo.
> - [ ] Un documento con conexiones válidas conserva el resultado al reabrirse.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar las definiciones de `editor/scene.ts` y las restricciones del grafo.
> - [ ] Ampliar los tipos que se pueden vincular según las entradas que ejecuta el motor.
> - [ ] Añadir casos de apertura y guardado con aristas válidas, incompatibles y heredadas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/editor/document.ts`, `editor/scene.ts` y `document/graph.ts`.
> - [[Evaluar un motor de grafo para los workflows]] y [[Dar a los nodos un aspecto de grafo como Unreal]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
