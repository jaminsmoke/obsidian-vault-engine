---
estado: Hecho
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Investigación
esfuerzo: M
orden: 700
creado: 2026-12-09
cerrado: 2026-12-09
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
> - [x] Existe una revisión de los diez tipos con ejemplos que parten de «Repositories List», «Cobertura de herramientas» y un workflow llamado desde otro.
> - [x] Queda propuesto, para cada tipo que lo necesite, qué cambiar en su nombre, resumen, configuración o comportamiento y cómo se comprobará.
> - [x] Las mejoras aprobadas tienen fichas propias con alcance verificable. Los cambios de semántica incluyen el comportamiento de documentos existentes. Las propuestas de tipos de datos y validación se incorporan a [[Puertos tipados y conexiones validadas|P105]].

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/nodes/library.ts`, `nodes/types.ts`, `nodes/summary.ts` y `editor/scene.ts`.
> - [[Guardar variables dentro del workflow]], [[Diseñar una cabecera por tipo de nodo]] y [[Mostrar el avance real del workflow en el grafo]].

## Revisión del catálogo en 0.7.12

| Nodo en la paleta | Datos y configuración | Ejemplo | Decisión y comprobación |
| --- | --- | --- | --- |
| **Evento** (`event`) | Inicia una ejecución por disparador. `value` es el dato que continúa, `inputs` define parámetros y `vars` declara las variables de esa ejecución. `workflow` identifica el flujo para llamadas externas. | El inicio legado de «Repositories List» lanza el listado. | La cabecera distingue los disparadores desde P109. Conservar esa identificación y resumir parámetros por sus nombres. Comprobar el aviso de `start` y un evento con parámetros sin mostrar sus valores. |
| **Herramienta de lectura** (`tool`) | Llama a una acción de Composio con `args` y una cuenta opcional. Publica su respuesta. Con `paginate`, reúne los elementos de la ruta elegida en una lista. Puede llamar una vez por elemento si recibe un lote. | «Repositories List» ejecuta la acción de GitHub que lista repositorios con paginación. | Mostrar app, acción y paginación. Comprobar resolución con y sin los metadatos de catálogo. Los argumentos y la cuenta se consultan en el inspector. |
| **Consulta de Dataview** (`dataview`) | Produce un lote de filas a partir de `query`, con `limit` y `origin` opcionales. Usa el contexto de la nota de origen si corresponde. | «Cobertura de herramientas» agrupa las fichas del catálogo por toolkit. | Resumir el tipo de consulta y su origen o agrupación. Comprobar DQL de una sola línea y consultas largas, y que sigue accesible la prueba desde el formulario. |
| **Crear nota con Templater** (`templater`) | Recibe un dato o una colección. Con `template`, `folder` y `name` crea notas y devuelve una ruta o un lote de rutas. | «Acta de reunión» aplica su plantilla y publica la ruta como `acta`. | Mostrar la plantilla y la carpeta de destino si está definida. Comprobar una creación en el entorno de pruebas y que el valor devuelto se describe como ruta. |
| **Por cada elemento** (`for`) | Lee la lista directamente o a través de `path`. Deja sus elementos disponibles como lote para los pasos siguientes. | «Repositorios archivados» entrega cada repositorio a la condición. | Probar el nombre «Recorrer lista» y un resumen que indique la ruta o el dato recibido. Comprobar una lista directa y otra anidada. |
| **Guardar variable** (`set`) | Resuelve `value`, valida su tipo contra la variable `name` declarada en el evento y asigna el valor durante esa ejecución. El valor asignado continúa al siguiente nodo. | La prueba de variables declara una variable en el evento, la asigna y comprueba su uso posterior. | Probar «Asignar variable» y mostrar el nombre y el tipo declarado cuando se pueda resolver. Comprobar que la cabecera oculta el literal y que el formulario explica cuál es la salida. |
| **Condición** (`if`) | Evalúa `path` con `op` y `value`. Envía un dato a «Sí» o «No». Si recibe un lote, lo divide entre ambas ramas. | «Repositorios archivados» compara `archived` con `true` y muestra los que cumplen. | Usar nombres de operador legibles y conservar la identificación de ambas salidas. Comprobar la misma condición con un dato individual y una lista con elementos en las dos ramas. |
| **Llamar workflow** (`call`) | El workflow registrado recibe `with`. Con `output`, el valor de esa salida continúa por el grafo. Sin `output`, continúa el objeto de salidas por nombre. | «Repositorios archivados» llama a «Repositorios sin actividad» con 60 días y elige `repositorios`. | Resumir destino y salida o «Todas las salidas». Guiar la selección de destino, entradas y salida en el formulario. Comprobar la llamada de ejemplo y otra sin `output`. |
| **Mostrar resultado** (`print`) | Presenta el dato recibido con `format` y opciones de visualización. Es un nodo terminal y su resultado es visible en el workflow. | «Repositorios archivados» muestra una tabla con las filas que pasan por «Sí». | Probar «Mostrar en el workflow» e indicar el formato. Comprobar tabla, lista y selección automática de formato. |
| **Devolver resultado** (`return`) | Registra el dato con `name` para llamadores y paneles, puede proyectarlo a una Base según las reglas de publicación, y deja que el dato siga por el puerto de ejecución. | «Repositories List» devuelve `repositorios` y «Cobertura de herramientas» devuelve `cobertura`. | Probar «Publicar salida del workflow» y mostrar el nombre y si hay Base. Comprobar que se conserva el valor y que un nodo siguiente puede usarlo. |

### Confirmación en Obsidian y pruebas

- En «Repositories List», al seleccionar `consulta` se vieron simultáneamente el formulario con YAML dentro del grafo y otro formulario en la pestaña derecha para el mismo nodo. La pestaña lateral y la vista del editor tienen vías distintas de guardado para `.workflow`.
- El renderizador mide la cabecera por las líneas presentes. El icono y el texto se centran en esa altura, lo que desplaza el divisor y los pines entre nodos con distinta cantidad de texto.
- Se revisaron las tres muestras del vault y el par de fixtures «Repositorios archivados» y «Repositorios sin actividad». Pasaron 76 pruebas dirigidas de motor, parser, variables, llamadas, salidas y escena. La prueba de llamada usa datos simulados y comprueba la ejecución de ambos documentos y la tabla resultante.

### Fichas resultantes

- [[Unificar el inspector de workflows en la pestaña derecha|P111]]. Prioridad alta por la duplicación de controles y los dos caminos de guardado.
- [[Alinear y normalizar las cabeceras de los nodos|P112]]. Prioridad alta por la falta de una geometría común visible en el grafo.
- [[Aclarar los nombres y resúmenes de los nodos|P113]]. Ajustar los textos y metadatos del catálogo a los contratos ya existentes.
- [[Guiar la configuración de los nodos que llaman a otro workflow|P114]]. Hacer visible el contrato de un destino y detectar configuraciones incompletas.
- [[Puertos tipados y conexiones validadas|P105]]. Registrar los casos en que el tipo de dato dibujado queda corto frente al dato que ejecuta el motor.
