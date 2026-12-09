---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 690
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Dar a los nodos un aspecto de grafo como Unreal]]"
propuesta: P108
origen: Revisión con el usuario de una referencia de Blueprint y del editor 0.7.10
cssclasses:
  - backlog
---

# Diseñar una cabecera por tipo de nodo

## Contexto / Problema

> [!info] Situación actual
> P102 incorporó icono, título, resumen y estado a la tarjeta común. En el editor integrado, el color por familia se limita al recuadro del icono. El título y el resumen tienen el mismo fondo que el cuerpo, de modo que cuesta reconocer el tipo al recorrer el grafo.

## Propuesta

> [!tip] Qué haremos
> Crear una cabecera enmarcada que ocupe todo el ancho de la tarjeta. El icono y el título forman la primera fila, con un detalle breve en una segunda fila cuando aporte contexto. El fondo lleva un degradado discreto y un borde inferior que lo separa del cuerpo. Los puertos y sus etiquetas quedan en el cuerpo. El borde exterior y la etiqueta de estado mantienen visible la selección y el resultado de ejecución.

Paleta de partida para probar en Obsidian. Cada tipo tiene un acento propio y los tonos cercanos mantienen reconocible la familia.

| Familia | Tipos y acentos propuestos |
| --- | --- |
| Eventos | Evento en rojo coral, con icono y texto propios de cada disparador. |
| Herramientas | Composio en azul petróleo, Dataview en índigo y Templater en violeta. |
| Lógica | Condición en ámbar, bucle en ocre, asignación en ciruela y llamada a workflow en azul pizarra. |
| Salidas | Presentar resultado en verde y devolver valor en turquesa. |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Los diez tipos del catálogo tienen cabecera con acento de tipo, icono y título. Una etiqueta personalizada conserva una pista visible del tipo.
> - [x] El degradado, el texto y el borde inferior se leen en claro y oscuro, tanto al 100 % como con el grafo encuadrado. Los títulos largos se recortan y conservan el tooltip.
> - [x] El estado de error y la cabecera roja de un evento se distinguen incluso con el nodo seleccionado. La selección y el estado tienen indicadores propios además del color.
> - [x] Arrastrar desde la cabecera, abrir el menú contextual y conectar o desconectar desde los pines funciona con la nueva geometría. Los documentos existentes conservan sus posiciones y conexiones.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Preparar una variante de cabecera y una paleta para los temas claro y oscuro.
> - [x] Reutilizar la escena y la tarjeta común del editor, con una sola definición del acento por tipo.
> - [x] Verificar en Obsidian «Repositories List», «Cobertura de herramientas» y una muestra con los diez tipos, títulos largos y un error de ejecución.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/editor/scene.ts`, `editor/wasm/native/graph.cpp` y `nodes/library.ts`.
> - [[Dar a los nodos un aspecto de grafo como Unreal]] y [[Desconectar nodos sin borrar el resto del workflow]].
> - [[Distinguir los disparadores en el editor de workflows|P109]] concreta las variantes de la familia Eventos.

## Implementación

> [!example]- Implementación en 0.7.11
> Las cabeceras WASM comparten geometría, fondo degradado y divisor. Cada tipo aporta su color e icono. Al personalizar un título, el subtítulo identifica el tipo. Los textos se recortan por su anchura real y el tooltip usa el tema de Obsidian.
>
> Revisado en claro y oscuro con una muestra de los diez tipos. En Obsidian se comprobó el título largo, el arrastre desde la cabecera, el menú contextual y la desconexión y reconexión de la muestra. Un error controlado conservó la etiqueta de estado al seleccionar el nodo. «Repositories List» y «Cobertura de herramientas» abrieron en el editor manteniendo intactos los archivos.
