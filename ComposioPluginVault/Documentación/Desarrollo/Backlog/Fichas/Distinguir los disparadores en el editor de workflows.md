---
estado: Hecho
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: S
orden: 695
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Diseñar una cabecera por tipo de nodo]]"
  - "[[Distinguir los tipos de evento en las tarjetas del Canvas]]"
propuesta: P109
origen: Revisión visual de los nodos de inicio en 0.7.10
cssclasses:
  - backlog
---

# Distinguir los disparadores en el editor de workflows

## Contexto / Problema

> [!info] Situación actual
> El editor integrado toma el título y el icono genéricos de `type: event`. El resumen de un evento manual puede estar vacío y el de uno personalizado puede mostrar solo su nombre de registro. El selector de creación ya distingue manual, al abrir y personalizado. La tarjeta y el selector de ejecución no mantienen esas mismas pistas al usar un título personalizado.

## Propuesta

> [!tip] Qué haremos
> Mostrar el disparador junto al título, con icono y texto específicos dentro de la cabecera de eventos. Reutilizar los nombres e iconos que ya existen en el selector de nodos. Mostrar el nombre de registro de los personalizados y la indicación de formato legado cuando corresponda.

| Disparador | Qué indica el nodo |
| --- | --- |
| Manual (`manual`) | Se inicia con una acción explícita. |
| Al abrir la página (`page-open`) | Se inicia al abrir una work page que lo referencia. |
| Personalizado (`custom`) | Se inicia por su nombre registrado. El nombre se muestra en la tarjeta. |
| Inicio legado (`start`) | Se conserva su comportamiento y se indica el formato antiguo. |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] En un mismo grafo se reconocen los tres disparadores admitidos y el formato legado, incluso con etiquetas personalizadas.
> - [x] El selector de ejecución muestra título y subtipo. Cuando coinciden, muestra el nombre registrado o el identificador para distinguir los eventos.
> - [x] La salida de ejecución se distingue de los pines de datos. Los workflows existentes conservan la forma en que se disparan y los pines que ya tienen.
> - [x] La definición de icono y subtipo se comparte entre el selector y la tarjeta, y puede usarse para otros disparadores de [[Otros triggers de workflow|P76]].

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar qué presentación se puede compartir entre `ui/node-picker.ts`, `editor/scene.ts` y el selector de ejecución de `editor/surface.ts`.
> - [x] Probar las tres variantes y `start` en la misma vista con etiquetas cortas, largas y duplicadas.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Distinguir los tipos de evento en las tarjetas del Canvas]], [[Familia event y evento manual]] y [[Otros triggers de workflow]].

## Implementación

> [!example]- Implementación en 0.7.12
> La paleta, el formulario y las vistas del workflow comparten los nombres e iconos de los disparadores. El editor WASM muestra iconos propios para manual, al abrir la página, personalizado e inicio legado. El nombre registrado y el formato antiguo tienen una línea propia en la cabecera.
>
> El selector de ejecución muestra el subtipo y el título. Cuando coinciden dentro del mismo subtipo, incluye el identificador de cada evento. En Obsidian, al elegir el segundo de dos eventos «Actualizar», se ejecutó esa entrada y devolvió su resultado. El evento `start` también se ejecutó correctamente. Se verificaron los tres iconos de la paleta y la separación de los pines de ejecución y de datos en el grafo.
