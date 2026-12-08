---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 30
creado: 2026-12-08
depende_de: []
propuesta:
origen: Backlog inicial
cssclasses:
  - backlog
---

# Inspeccionar nodos y ejecuciones

## Contexto / Problema

> [!info] Situación actual
> Añadir un inspector para consultar los ajustes de la tarjeta y entender qué recibió y qué devolvió durante una ejecución. La primera prueba puede centrarse en la condición del workflow de repositorios.
>
> **Hoy en el código**
> - Una tarjeta solo muestra su título, sus puertos, una línea de detalle (`nodeDetail`, `ui/appearance.ts:28-38`) y una línea de estado (`describeNodeState`, `appearance.ts:40-51`). Para cambiar un ajuste hay que editar el YAML de la tarjeta a mano.
> - `WorkflowNodeState` solo guarda `status`, `count` y, en los `print`, el resultado (`engine/run.ts:11-14`). Las entradas y salidas de `tool`, `for` e `if` se calculan en `visit` y se descartan al recorrer las flechas (`run.ts:60-130`).
> - Los errores sí llegan al nodo que falló: `runtime.update(id, { status: "error", message })` (`run.ts:121-123`). La instantánea vive solo en memoria y se borra al cambiar de cuenta (`engine/controller.ts:13-20`, `:43-48`).
> - El plugin ya escribe en el Canvas abierto con la API interna `createTextNode` y `requestSave` (`canvas/native.ts:13-31`, `canvas/insert.ts:7-27`) y lee su contenido en vivo con `view.getViewData()` (`controller.ts:66`). No hay ninguna ruta de edición de una tarjeta existente.

## Por qué importa

> [!warning] Impacto
> Hoy, si un filtro devuelve cero resultados, no se ve por qué: no se puede saber qué recibió el nodo ni qué rama tomó. Y cambiar el umbral de 30 a 45 días obliga a abrir el YAML de la tarjeta y respetar la sintaxis a mano. Un inspector acorta el ciclo «ejecutar → mirar → ajustar» y ayuda a depurar los flujos de [[Llamar a un workflow desde otro Canvas]] y las entradas de [[Parametrizar workflows desde las notas]].

## Propuesta

> [!tip] Qué haremos
> **Diseño propuesto**
> - **Traza por nodo.** `WorkflowNodeState` (`done` y `error`) gana `trace?: { input, outputs: { port, preview }[], ms }`. `visit` lo rellena con una vista previa recortada (propuesta: 20 elementos, profundidad 4 y 4 KB por nodo). Solo contiene los argumentos ya resueltos y los datos que devuelve la herramienta de lectura: las cabeceras de autenticación nunca llegan al motor (`controller.ts:87` llama al cliente). Como defensa adicional, las claves con nombre `token`, `secret`, `password`, `authorization` o `api_key` se sustituyen por `••••`.
> - **Inspector.** Un panel lateral (`ItemView`) «Inspector de workflow» con tres bloques: **Ajustes** (formulario generado desde el tipo de nodo), **Última ejecución** (entradas, rama recorrida, salida, tiempo) y **Error** (mensaje y nodo). Se abre con un botón «Inspeccionar» en la tarjeta (`ui/card.ts`, `render()`), sin depender de detectar la selección del Canvas, que no es API pública.
> - **Edición de ajustes.** Primera versión: nodo `if` (`path`, `op` con la lista de `nodes/parse.ts:6`, `value` con la validación de `parse.ts:62-64`). El YAML de la tarjeta se reescribe con `parseYaml` y `stringifyYaml`, y se guarda así: si el Canvas está abierto, con `view.setViewData` + `requestSave` de `TextFileView`; si está cerrado, con `Vault.process` (atómico). Cuando exista `inputs` ([[Parametrizar workflows desde las notas]]), el inspector edita los valores predeterminados en el nodo `start`.
> - **Memoria.** La traza vive solo en memoria y se descarta al cerrar Obsidian o cambiar de cuenta, igual que la instantánea actual.
>
> **Pregunta abierta:** ¿panel lateral permanente, ventana modal o sección desplegable dentro de la propia tarjeta? Recomiendo el panel lateral porque se queda visible mientras se edita el Canvas. Los modales tapan el Canvas y la sección en la tarjeta cambia su tamaño y rompe el diseño del Canvas.
>
> **Pregunta abierta:** ¿qué nodos se pueden editar desde el inspector en la primera versión? Propongo solo `if` (el caso del umbral) y dejar `tool` (argumentos y paginación) para una segunda ficha, porque editar JSON de argumentos pide un editor más cuidado.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Editar el umbral de la condición desde un campo con validación y guardar el cambio en el Canvas.
> - [x] Ver las entradas, la rama recorrida y el resultado del nodo seleccionado.
> - [x] Mostrar el fallo junto al nodo que lo produjo. Las credenciales y los encabezados de autenticación quedan fuera del inspector.
> - [x] El inspector muestra, para el nodo elegido, las entradas, las salidas por puerto, el tiempo y el recuento de la última ejecución.
> - [x] Los datos mostrados se recortan al límite acordado y nunca incluyen claves, cabeceras ni valores con nombres sensibles.
> - [x] Cambiar el umbral desde el inspector escribe el YAML correcto en la tarjeta, tanto con el Canvas abierto como cerrado, y una entrada inválida no escribe nada.
> - [x] La traza desaparece al cambiar de cuenta (`controller.ts:43-48`) y no se escribe en disco.
> - [x] Pruebas: la traza de `visit` (con recorte y redacción) y la reescritura del YAML de un nodo `if` en `test/workflows.test.ts` y `test/workflow-nodes.test.ts`.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [x] Definir `trace` y la función `preview()` (recorte y redacción) en `engine/run.ts` o un módulo propio, con pruebas.
> - [x] Rellenar `trace` en `visit` para `tool`, `for`, `if`, `print` y `return`, y en el camino de error.
> - [x] Crear `ui/inspector.ts` (`ItemView`) y registrarlo en `main.ts` junto a los demás procesadores (`main.ts:93-96`).
> - [x] Añadir el botón «Inspeccionar» en `ui/card.ts` y el comando de paleta.
> - [x] Generar el formulario del nodo `if` desde `nodes/parse.ts` (operadores y validación compartidos).
> - [x] Implementar la escritura de la tarjeta: ruta con el Canvas abierto (`setViewData` + `requestSave`) y ruta con `Vault.process`; probar ambas a mano en Obsidian.
> - [x] Resolver con Jorge las dos preguntas abiertas y documentar el inspector en `Workflows en Canvas`.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Workflows en Canvas]]
> - [[Repositorios sin actividad]]
> - Obsidian: [`ItemView`](https://docs.obsidian.md/Reference/TypeScript+API/ItemView), [`TextFileView`](https://docs.obsidian.md/Reference/TypeScript+API/TextFileView), [`Vault.process`](https://docs.obsidian.md/Reference/TypeScript+API/Vault/process), [Vistas](https://docs.obsidian.md/Plugins/User+interface/Views)
> - Relacionada: [[Parametrizar workflows desde las notas]], [[Llamar a un workflow desde otro Canvas]] y [[Registrar un log de ejecuciones en memoria]] (el log de llamadas a herramientas es otra cosa: aquí se inspecciona un workflow).

## Implementación

> [!example]- Implementado en 0.5.8
>
> ### Resumen de lo implementado
> - **Traza por nodo** (`engine/trace.ts`, `engine/run.ts`): `done` y `error` guardan `trace` con la entrada, las salidas por puerto (con `size` cuando son listas), los milisegundos y marcas de recorte. `preview()` deja 20 elementos, profundidad 4 y 4 000 caracteres, y sustituye por `••••` las claves que acaban en `token`, `secret`, `password`, `authorization` o `apikey`.
> - **Flujos llamados**: `WorkflowRuntime.call` devuelve `CallOutcome { results, trace }`; el nodo `call` acumula `trace.nested` (uno por elemento si viene de un `for`) y un subflujo fallido lanza `NestedCallError` con su traza parcial.
> - **Inspector** (`ui/inspector.ts`, comando «Inspeccionar el workflow del Canvas activo» y botón en cada tarjeta): lista de nodos con su estado y bloques **Ajustes**, **Última ejecución** y **Error**; en un `call`, «Flujos llamados» con los parámetros y cada nodo, con tope de profundidad. Se refresca al ejecutar y cuando cambia el Canvas.
> - **Formulario del `if`**: `path`, `op` (etiquetas en español) y `value`, con «Guardar en el Canvas». La conversión (`true`/`false`, números, texto y `{{input.nombre}}`) y la validación son `parseIfSettings`/`ifValueFromText` en `nodes/parse.ts`, compartidas con la lectura del Canvas.
> - **Escritura** (`canvas/rewrite.ts`, `canvas/edit.ts`): sustituye solo el literal de texto de la tarjeta dentro del JSON sin reformatear el resto; con el Canvas abierto usa `setViewData` + `requestSave` y con el Canvas cerrado `Vault.process`.
>
> ### Archivos / commits / PR
> - Código: `src/workflows/engine/trace.ts`, `engine/run.ts`, `engine/controller.ts`, `nodes/parse.ts`, `canvas/rewrite.ts`, `canvas/edit.ts`, `ui/inspector.ts`, `ui/card.ts`, `ui/styles.css`, `main.ts`.
> - Pruebas: `test/workflow-trace.test.ts` (5 casos) y `test/workflow-edit.test.ts` (8 casos); ajustados los helpers de `test/workflows.test.ts`. 198 tests en total.
>
> ### Decisiones y desviaciones
> - Las dos preguntas abiertas se resuelven como se propuso: panel lateral y solo el nodo `if` editable en esta versión.
> - La traza guarda los datos que entran y salen de cada nodo, **no** los `args` resueltos de la herramienta: los argumentos se leen en «Ajustes», que muestra el YAML del nodo.
> - Las pruebas viven en dos archivos propios en vez de repartirse entre `test/workflows.test.ts` y `test/workflow-nodes.test.ts`.
> - `rewriteCardInJson` conserva el formato del Canvas; aun así, al guardar con el Canvas abierto Obsidian reescribe el archivo con su serializador (reordena claves de cada tarjeta y omite `"toEnd":"arrow"`, que es el valor por defecto).
>
> ### Pendiente / seguimiento
> - Editar otros nodos (`tool`, `for`, `return`, `start`) desde el inspector; `tool` necesita un editor de argumentos.
> - Probar en vivo el rechazo de un valor inválido en el panel: está cubierto por tests, pero no se vio en Obsidian.
> - Valorar si la traza guarda también los `args` resueltos y si «Flujos llamados» necesita un tope de nodos además del de profundidad.
> - Ver la traza del nodo seleccionado en el Canvas, cuando haya API pública para saber qué tarjeta está seleccionada.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.8
>
> Release: <https://github.com/jaminsmoke/obsidian-composio-tools/releases/tag/0.5.8> · workflow Release #117 en `success`, con `main.js` (284 994 bytes), `manifest.json`, `styles.css` y `versions.json`.
