---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 680
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Parametrizar workflows desde las notas]]"
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P104
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Guardar variables dentro del workflow

## Contexto / Problema

> [!info] Situación actual
> Un workflow recibe valores por `inputs` del evento y los usa con `{{input.x}}`. El editor de 0.7.0 también permite vincular un parámetro numérico del evento al valor de una condición. Sigue pendiente declarar variables con nombre y asignarles un valor intermedio que otros nodos puedan reutilizar durante la misma ejecución.

## Por qué importa

> [!warning] Impacto
> Reutilizar un valor en tres nodos obliga a repetir la misma expresión. Un cambio en el origen se hace en tres sitios, y el grafo no explica de dónde sale cada dato.

## Propuesta

> [!tip] Qué haremos
> - Nodo `set`: toma un valor y lo publica con un nombre en el ámbito de la ejecución.
> - Un espacio de variables por workflow, con nombre, tipo y valor predeterminado, editable desde el inspector.
> - Acceso con `{{vars.nombre}}` en los argumentos de `tool`, en las condiciones y en `return`.
> - La traza muestra las variables asignadas, con los mismos topes y la misma ocultación de claves sensibles.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Un nodo `set` guarda un valor y otro nodo lo lee con `{{vars.nombre}}`.
> - [x] El tipo se valida como en `inputs` y el error dice el nodo y el nombre.
> - [x] Una variable no declarada falla antes de llamar a Composio.
> - [x] Las variables no se mezclan entre ejecuciones.
> - [x] El inspector permite crear, editar y borrar variables del workflow.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir el tipo de nodo `set` al parser y a la biblioteca.
> - [x] Extender la resolución de plantillas con `vars`.
> - [x] Añadir el declarador de variables al documento y su formulario en el inspector.
> - [x] Traza y tests de ámbito.
> - [x] Probar asignación y lectura en una consulta Dataview equivalente a «Cobertura de herramientas» desde el editor integrado.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian con captura
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (valores sensibles ocultos)

> [!success] Comprobación en Obsidian
> El nodo `set` guardó `limite = 5`; una consulta Dataview con `LIMIT {{vars.limite}}` devolvió 5 resultados y el inspector mostró `Variables {limite: 5}`. El formulario del evento creó y eliminó una variable, y el archivo conservó solo la declarada. Los tests cubren lectura en argumentos de tool, variable no declarada o sin valor antes de Composio y aislamiento entre ejecuciones. 696 pruebas, build y lint en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/nodes/parse.ts`, `nodes/inputs.ts`, `engine/values.ts`, `engine/trace.ts`.
> - [[Parametrizar workflows desde las notas]], [[Inspeccionar nodos y ejecuciones]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Implementación en 0.7.6
> Se añadió `set` al catálogo, al parser y al motor. Las variables se declaran en el nodo de evento (`vars`) con nombre, tipo y valor predeterminado, y se editan con filas nombre/tipo/valor en el formulario. `bindings`, `interpolateInputs` y `matches` resuelven `{{vars.x}}`; el motor crea un mapa por ejecución, valida el tipo con `validateWorkflowInput` y guarda la traza de variables redactada con `preview`. Un `set` no declarado o una lectura sin valor falla antes de llamar a Composio.
