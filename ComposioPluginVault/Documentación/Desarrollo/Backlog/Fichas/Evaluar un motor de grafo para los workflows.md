---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Investigación
esfuerzo: L
orden: 670
creado: 2026-12-09
depende_de:
  - "[[Extensión .workflow para workflows]]"
  - "[[Reorganizar canvas y nodos como node graph]]"
propuesta: P103
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Evaluar un motor de grafo para los workflows

## Contexto / Problema

> [!info] Situación actual
> El grafo se dibuja con la vista Canvas nativa de Obsidian. El plugin entra por la API interna (`canvas/native.ts`, con comprobaciones) para crear tarjetas, leer el área visible y ampliar el menú de creación. El cuerpo de cada nodo sí es DOM propio, porque las tarjetas son un bloque de código.
>
> Eso da zoom, paneo y aristas gratis, pero los puertos son los cuatro lados de la tarjeta, no hay tipos de puerto y la selección no se puede leer de forma pública. El plugin no tiene dependencias de ejecución: solo `obsidian` y el build con esbuild.

## Por qué importa

> [!warning] Impacto
> Si el editor va a parecerse a Unreal (puertos, tipos, selección, variables, subgrafos), conviene saber ya si Canvas nativo aguanta o si hace falta otro motor. Cambiar después cuesta más que elegir ahora.

## Propuesta

> [!tip] Qué haremos
> Comparar, sin implementar, estas opciones:
>
> | Opción | Dependencias | Ventaja | Riesgo |
> | --- | --- | --- | --- |
> | Canvas nativo con tarjetas propias | Ninguna | Ya funciona; zoom, aristas y guardado | API interna; puertos y tipos limitados |
> | `@xyflow/system` (xyflow) | Una, sin framework | Paneo, zoom y conexiones con DOM propio | Hay que dibujar nodos y aristas |
> | React Flow 13 / Svelte Flow | React o Svelte + build | Editor completo y mantenido | Peso en el paquete y un framework más |
> | LiteGraph.js | Una | Estilo Blueprint y ejecución incluida | Su editor y su tema propios; sin actividad desde 2024 |
> | Rete.js | Varias | Núcleo agnóstico | Sin plugin de dibujo en JavaScript puro |
>
> Criterios: licencia MIT, tamaño del paquete, integración con el tema de Obsidian, puertos tipados, deshacer, serialización compatible con `.workflow`, móvil y mantenimiento.
>
> No se implementa nada: sale una decisión y, si toca, fichas nuevas.
>
> Esta ficha va **antes** de [[Dar a los nodos un aspecto de grafo como Unreal]] (P102). El resultado decide dónde se pinta el nodo y evita rediseñarlo dos veces.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Hay una tabla comparativa con las cinco opciones y al menos licencia, peso y mantenimiento.
> - [ ] Está medido el coste de añadir un framework al paquete actual.
> - [ ] Se decide si se sigue con Canvas nativo o se abre un editor propio.
> - [ ] Queda anotado que P102 (aspecto de los nodos) empieza después de esta ficha.
> - [ ] Sin cambios de código.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Medir el paquete actual y estimar el de cada opción.
> - [ ] Probar `@xyflow/system` en una página suelta, fuera del plugin.
> - [ ] Revisar qué permite la vista Canvas sobre selección y puertos.
> - [ ] Escribir la decisión y sus motivos en esta ficha.

## Verificación

> [!success] Antes de cerrar
> - [ ] Comparativa escrita
> - [ ] Decisión registrada
> - [ ] Sin cambios de código

## Documentación / Enlaces

> [!note] Enlaces
> - <https://reactflow.dev/> y <https://github.com/xyflow/xyflow> (MIT; React Flow, Svelte Flow y `@xyflow/system`).
> - <https://github.com/jagenjo/litegraph.js> (MIT; Canvas 2D, estilo Blueprint).
> - <https://retejs.org/docs/faq> (sin plugin de dibujo en JavaScript puro).
> - `src/modules/workspaces/workflows/canvas/native.ts`, `canvas/graph.ts`, `ui/card/appearance.ts`.
> - [[Extensión .workflow para workflows]], [[Dar a los nodos un aspecto de grafo como Unreal]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
