---
estado: En curso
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

## Prueba de C++ y WebAssembly

Rama local `codex/p103-cpp-wasm`, creada desde `main` en `1e39145`. El piloto usa Dear ImGui e `imgui-node-editor`, con «Repositorios sin actividad» como workflow de referencia. El ejecutor de Composio Tools aporta la semántica y la traza.

- [x] Abrir una rama y una copia de trabajo independientes.
- [x] Abrir el piloto compilado a WASM en una vista experimental de Obsidian 1.15.1. Se comprobó el render, la simulación y la reapertura del archivo de prueba.
- [x] Verificar creación desde cero, conexiones tipadas, parámetros, deshacer y guardado reversible del `.workflow`.
- [ ] Comparar la apertura, la latencia de interacción, la CPU en reposo, la memoria y el tamaño distribuible frente al laboratorio de referencia.

Primera prueba en Obsidian 1.15.1: siete nodos y seis conexiones de ejecución. Arrastrar y volver a abrir conservó la posición y el contenido de las tarjetas. La ejecución con dos repositorios ficticios devolvió uno sin actividad. El archivo experimental `main.js` con WASM incluido ocupa 1 059 223 bytes (330 415 con gzip).

### Workflows Editor 0.2.0

En la bóveda de pruebas de Obsidian 1.15.1 se creó desde cero un workflow, se editó el evento, se conectó la salida, se deshizo y rehízo la conexión, y se guardó y ejecutó tras reabrir el documento. La prueba web también recorrió las ramas Sí y No con una condición y verificó el enlace numérico al evento, el rechazo de puertos incompatibles y el arrastre de pines.

La vista ofrece comandos para crear y editar archivos `.workflow`, guarda en el formato que usa Canvas y ejecuta la simulación con el motor existente. El lienzo deja de solicitar frames cuando termina la interacción. La selección de un editor para producción y las mediciones comparables en Obsidian siguen abiertas.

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
> La decisión se apoya en prototipos locales y queda registrada en esta ficha.
>
> Esta ficha va **antes** de [[Dar a los nodos un aspecto de grafo como Unreal]] (P102). El resultado decide dónde se pinta el nodo y evita rediseñarlo dos veces.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Hay una tabla comparativa con las cinco opciones y al menos licencia, peso y mantenimiento.
> - [ ] Está medido el coste de añadir un framework al paquete actual.
> - [ ] Se decide si se sigue con Canvas nativo o se abre un editor propio.
> - [ ] Queda anotado que P102 (aspecto de los nodos) empieza después de esta ficha.
> - [x] Prototipo aislado en la bóveda de pruebas.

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
> - [x] Vista de pruebas comprobada en Obsidian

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
