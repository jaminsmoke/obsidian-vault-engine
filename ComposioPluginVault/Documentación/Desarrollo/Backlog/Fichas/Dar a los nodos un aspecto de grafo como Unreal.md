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
> Cada nodo es una tarjeta de texto de Canvas con un bloque `composio-workflow`. Su cuerpo lo pinta el plugin (`ui/card/card.ts` con `WorkflowCard`), y la cabecera y los puertos salen de `ui/card/appearance.ts` (`renderNodeHeading`, `renderNodePorts`, `describeNodeState`). Hoy es una línea de título, el estado y las etiquetas de entrada y salida.
>
> El contenido cabe, pero se lee como una nota con formato, no como un nodo de un editor de grafos.

## Por qué importa

> [!warning] Impacto
> En un grafo, el nodo es la unidad de lectura: cabecera, categoría, puertos y estado deben entenderse de un vistazo. Ahora hay que abrir el inspector para saber qué herramienta usa un nodo.

## Propuesta

> [!tip] Qué haremos
> Esta ficha va **después** de [[Evaluar un motor de grafo para los workflows]] (P103): el motor decide dónde se pinta el nodo. Si se queda el Canvas, el rediseño se hace sobre `appearance.ts`; si se cambia el motor, la estructura y las variables de tema se escriben una sola vez en el motor nuevo. No se empieza antes.
>
> Rediseñar el cuerpo de la tarjeta con una estructura fija:
>
> - **Cabecera** con color por categoría, icono y título; el identificador en pequeño.
> - **Puertos** en filas: etiqueta y color por tipo, a izquierda y derecha, alineados con los lados que usa el Canvas para las aristas.
> - **Cuerpo corto** con el dato que define el nodo: la herramienta y su acción, la consulta, la condición o el nombre de la salida.
> - **Estado** como insignia: en marcha, correcto, vacío o error, con su tiempo.
>
> Todo con variables del tema, para claro y oscuro, y sin perder información que hoy se ve.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] [[Evaluar un motor de grafo para los workflows|P103]] está cerrada y el motor elegido está claro.
> - [ ] Cada tipo de nodo tiene cabecera con su color e icono, y puertos con etiqueta.
> - [ ] El dato principal del nodo se lee sin abrir el inspector.
> - [ ] Los cuatro estados se distinguen por forma y texto, no solo por color.
> - [ ] Un nodo de 280 × 140 px sigue siendo legible al 100 % de zoom.
> - [ ] Los colores salen del tema; en claro y oscuro se ven bien.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Definir la estructura y los estilos en `ui/styles.css` con variables del tema.
> - [ ] Reescribir `appearance.ts` para cabecera, cuerpo y puertos.
> - [ ] Ajustar el tamaño mínimo de la tarjeta al insertar un nodo (`canvas/placement.ts`).
> - [ ] Revisar los seis nodos reales y los dos Canvas de ejemplo en claro y oscuro.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con capturas (claro y oscuro)
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (sin datos sensibles en la tarjeta)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/card/appearance.ts`, `card.ts`, `ui/styles.css`.
> - `src/modules/workspaces/workflows/canvas/placement.ts`.
> - [[Distinguir los tipos de evento en las tarjetas del Canvas]], [[Dar prioridad al contenido y al estado en las work pages]].
> - [[Evaluar un motor de grafo para los workflows]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
