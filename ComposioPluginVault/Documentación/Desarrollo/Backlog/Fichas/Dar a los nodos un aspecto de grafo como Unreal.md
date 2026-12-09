---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: L
orden: 675
creado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
  - "[[Distinguir los tipos de evento en las tarjetas del Canvas]]"
  - "[[Evaluar un motor de grafo para los workflows]]"
propuesta: P102
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Dar a los nodos un aspecto de grafo, como Unreal

## Contexto / Problema

> [!info] Situación actual
> Desde 0.7.0, el `.workflow` abre el lienzo WASM de [[Evaluar un motor de grafo para los workflows|P103]]. Los nodos ya tienen categoría, título y pines que distinguen ejecución, listas y números. La información visible se limita al título y a la familia, y el error necesita un tratamiento visual propio.

## Por qué importa

> [!warning] Impacto
> En el grafo debe verse qué hace cada nodo y cómo terminó la ejecución. El aspecto actual obliga a abrir la configuración para distinguir acciones, consultas y condiciones parecidas.

## Propuesta

> [!tip] Qué haremos
> Mejorar las tarjetas del editor existente. Dar a cada familia una cabecera con icono y mostrar la herramienta, consulta, condición o salida en el cuerpo. Distinguir ejecución, éxito, resultado vacío y error mediante texto y forma. Ajustar contraste y tipografía en claro y oscuro. La ampliación de tipos y reglas de conexión queda en [[Puertos tipados y conexiones validadas|P105]].

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] [[Evaluar un motor de grafo para los workflows|P103]] está cerrada y el motor elegido está claro.
> - [ ] Cada familia tiene cabecera e icono. El propósito del nodo y sus puertos se leen desde el grafo.
> - [ ] Los estados de ejecución se distinguen mediante texto y forma.
> - [ ] Los nodos se leen con zoom del 100 % y con el grafo encuadrado, en claro y oscuro.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Pasar resúmenes de nodo y colores del tema desde `editor/scene.ts` al renderizador.
> - [ ] Afinar cabecera, tipografía, filas de puertos y estados en `editor/wasm/native/graph.cpp`.
> - [ ] Revisar el listado de GitHub y «Cobertura de herramientas» en Obsidian, en claro y oscuro.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con capturas (claro y oscuro)
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (sin datos sensibles en la tarjeta)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/editor/scene.ts`, `editor/styles.css` y `editor/wasm/native/graph.cpp`.
> - [[Evaluar un motor de grafo para los workflows]] y [[Distinguir los tipos de evento en las tarjetas del Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
