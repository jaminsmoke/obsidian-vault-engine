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
> Desde 0.7.0, el `.workflow` abre el lienzo WASM de [[Evaluar un motor de grafo para los workflows|P103]]. Los nodos ya tienen categoría, título y pines que distinguen ejecución, listas y números. Cada nodo usa un cuerpo fijo de 210 px con título, familia y puertos. El catálogo ya define las familias y los iconos, pero el lienzo no muestra los iconos ni la configuración principal. El fondo del grafo y de los nodos tiene colores fijos, y el estado de error comparte el borde de éxito.

## Por qué importa

> [!warning] Impacto
> En el grafo debe verse qué hace cada nodo y cómo terminó la ejecución. El aspecto actual obliga a abrir la configuración para distinguir acciones, consultas y condiciones parecidas.

## Propuesta

> [!tip] Qué haremos
> Definir una plantilla común para los nueve tipos que ya admite el catálogo. Cada tarjeta usa una cabecera con título e icono, un resumen breve de configuración, filas de puertos y un espacio para el estado. Las entradas van a la izquierda y las salidas a la derecha. La forma distingue ejecución y datos, y el color del tipo acompaña al texto. El resaltado de selección y el estado de ejecución se pueden reconocer al mismo tiempo.

| Tipo | Información que debe verse en el nodo |
| --- | --- |
| Evento | Disparador manual, al abrir o personalizado, y nombre de los parámetros. |
| Herramienta Composio | App y acción, con indicación de paginación cuando esté configurada. |
| Dataview | Tipo de consulta, origen o resumen de una línea. |
| Templater | Plantilla que usa el nodo y destino si está definido. |
| `if` | Campo y operador, con salidas «Sí» y «No» identificables. |
| `for` | Lista que recorre y ruta si está definida. |
| Llamar a workflow | Workflow de destino y nombre de la salida utilizada, si corresponde. |
| `print` | Formato de presentación y, si está disponible, un resumen del resultado. |
| `return` | Nombre de la salida y si se proyecta en una Base. |

Los resúmenes priorizan nombres y metadatos de configuración y dejan los valores sensibles fuera de la tarjeta. [[Editar los demás nodos desde el inspector|P93]] cubre los formularios. [[Puertos tipados y conexiones validadas|P105]] cubre los tipos de datos y la validación. [[Mostrar el avance real del workflow en el grafo|P107]] cubre cuándo se actualizan los estados.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] [[Evaluar un motor de grafo para los workflows|P103]] está cerrada y el motor elegido está claro.
> - [ ] Hay una vista de referencia con los nueve tipos. Se reconoce qué hace cada nodo a partir de su cabecera y resumen.
> - [ ] Las filas se adaptan al contenido. Los títulos y etiquetas largos tienen un truncado legible y se pueden consultar completos.
> - [ ] Los cables salen y llegan a su pin. Las etiquetas de entrada y salida se leen sin superponerse.
> - [ ] Selección, en curso, éxito, resultado vacío y error se distinguen mediante texto y forma.
> - [ ] El fondo, las tarjetas y los pines se leen al 100 % y con el grafo encuadrado, en los temas claro y oscuro de Obsidian.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Usar familias e iconos de `nodes/library.ts` y preparar los resúmenes y los colores del tema en la capa del editor.
> - [ ] Ajustar la cabecera, la tipografía, los tamaños y los anclajes en `editor/wasm/native/graph.cpp`.
> - [ ] Verificar en Obsidian con «Repositories List», «Cobertura de herramientas» y una muestra que reúna los tipos restantes y nombres largos.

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
