---
tags:
  - composio
  - desarrollo
  - arquitectura
  - workflows
  - nodos
---
# Nodo base

> [!summary] En una frase
> Un nodo es una tarjeta `composio-workflow` dentro del `.workflow`. Es el elemento del que se compone el grafo: cada tarjeta guarda un bloque YAML válido y el Canvas nativo la dibuja tal cual.

> [!note] Esquema
> Las imágenes de esta nota son esquemas con los textos, iconos y colores reales del nodo, como las de [[Familias de nodos]] y [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]]. No son capturas de Obsidian; las capturas reales quedan para [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]]. Cada sección (cabecera, cuerpo, puertos…) se decide primero en documentación y preview; el código se toca cuando la tabla de esa sección lo diga.

## Esquema completo

Primero el nodo entero, y después cada parte por separado, para poder mejorar una sección sin tocar el resto.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - anatomía.svg]]

La tarjeta de un nodo: banda de cabecera con icono y título, cuerpo (en revisión) y puertos tipificados. Todo se construye desde el bloque YAML; no es un estado guardado aparte.

Todos los tipos comparten la misma base (`NamedNode` en `nodes/types.ts`):

| Campo | Regla |
| --- | --- |
| `type` | El discriminante. Elige el tipo y, por él, su familia. Diez valores: `event`, `tool`, `call`, `dataview`, `templater`, `for`, `set`, `if`, `print`, `return`. |
| `id` | Identificador de la tarjeta en el grafo. No cambia al cambiar de destino; las conexiones apuntan a él. |
| `label` | Título visible opcional. Si falta, se usa el título del tipo. |

Ejemplo mínimo, con los tres campos de la base:

```text
type: tool
id: consulta
label: Listar repositorios
```

## Cabecera

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cabecera.svg]]

La cabecera es un bloque al estilo Unreal Engine (`renderNodeHeading` en `ui/card/appearance.ts`):

- **Banda de color** a todo el ancho — **rojo en Evento**, cyan en Llamada, naranja en Control, amarillo en Variable y verde en Salida — con el icono en blanco a la izquierda. Sin cuadrado a la derecha.
- **Título** en la banda: primero el `label`; en la tarjeta HTML, el `name` del evento si no hay `label`; si no, el título del tipo.
- **Subtítulo** también en la cabecera, **debajo del título**, con letra más pequeña y atenuada: `Familia · Contexto` (`Llamada · Herramienta`, `Evento · Manual`, `Control · Condición`). No forma parte del cuerpo.
- **Detalle `nodeSummary`**: sigue fuera del cuerpo; aún por decidir si entra en cabecera (tercera línea), se recorta o se omite.

Hoy el código aún dibuja una banda de una sola línea (28 px) y deja el subtítulo debajo o mezclado con el detalle. Esta nota y los esquemas marcan la meta; el cambio de código viene cuando cerremos la pasada documental.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cabecera escena.svg]]

Cuatro nodos conectados sobre la rejilla, todos con la misma cabecera: dos de Evento (`Actualizar`, `Al abrir la página`), uno de Llamada (`Listar repositorios`) y uno de Control (`¿Hay repositorios activos?`). En Obsidian se revisa sobre los flujos reales (`Workspaces/GitHub/Repositories List/Flujo.workflow` y el resto de workspaces).

## Cuerpo

Documentación y preview primero; el código (`card.ts`, `appearance.ts`, `scene.ts`, WASM) solo cuando esta tabla diga **aplicar**. Puede haber botones en el cuerpo más adelante si aportan; **Ejecutar** e **Inspeccionar** no.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo.svg]]

El esquema de arriba refleja aún el diseño viejo (detalle, estado e Inspeccionar en el cuerpo). Sirve de referencia de *qué hay hoy*; no es la meta.

### Inventario (hoy → decisión)

Fuentes: `ui/card/card.ts`, `ui/card/appearance.ts`, `editor/scene.ts`, `editor/wasm/native/graph.cpp`.

| Elemento | Ahora (HTML / editor) | Decisión |
| --- | --- | --- |
| Subtítulo `Familia · Contexto` | Bajo la banda / `annotation` | **Cabecera** — bajo el título, letra más pequeña (`Llamada · Herramienta`) |
| Detalle `nodeSummary` | Cuerpo HTML / línea `detail` del editor | **Fuera del cuerpo**; cabecera / recorte / omitir aún pendiente |
| Botón Ejecutar / Reintentar | Evento en Canvas; toolbar en editor | **Fuera del nodo** — la ejecución va por el **flujo** (conexiones), no por un botón en el cuerpo |
| Botón Inspeccionar | Casi todos los nodos en Canvas | **Fuera del nodo** — seleccionar el nodo abre el panel de inspección |
| Estado de ejecución | Texto en HTML; borde de color en editor | Pendiente |
| Resultado `print` | En HTML si terminó | Pendiente |
| Otros botones futuros | — | Solo si aportan; no Ejecutar ni Inspeccionar |
| Puerto flujo Entrada / Salida / Sí / No | Texto plano HTML; pin `kind: 0` triángulo | Tipificar como **flujo** |
| Puerto Lista | Solo editor; pin `kind: 1` cuadrado | Tipificar como **datos lista** |
| Puerto Valor / parámetros | Solo editor; pin `kind: 2` círculo | Tipificar como **dato/valor** |

### Preview mínima (en curso)

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo propuesta.svg]]

Esquema mínimo: cabecera (título + subtítulo) + cuerpo sin detalle y sin Ejecutar/Inspeccionar; pines tipificados. El hueco del cuerpo queda marcado como *por decidir* (estado, `print`, etc.).

### Tipos de puerto

En el editor (`graph.cpp` / `scene.ts`) ya hay tres formas. La tarjeta HTML aún solo pinta etiquetas de texto.

| Tipo | `kind` | Forma | Uso |
| --- | --- | --- | --- |
| Flujo | `0` | Triángulo | `Entrada`, `Salida`, `Sí`, `No` — ejecución del grafo |
| Lista | `1` | Cuadrado | Datos de lista entre nodos; no es conexión de ejecución |
| Valor | `2` | Círculo | Parámetros / umbral (`Valor`) y salidas de entrada numérica del evento |

La sección [[#Puertos y estados]] se rehará cuando cerremos esas filas de la tabla (lados, por tipo de nodo, paridad HTML/editor).

### Orden de decisión

1. Puertos (formas, lados, por tipo).
2. Estado de ejecución en el cuerpo: ¿sí, no, o solo borde/indicador?
3. Caso `print`: ¿resultado en el nodo o solo fuera?
4. Cabecera: qué pasa con `nodeSummary` (subtítulo ya cerrado).
5. SVG cerrado → código HTML → editor/WASM.

Los paneles `view` / workpages pueden seguir teniendo acciones de vista; no se confunden con el cuerpo del nodo del grafo.

## Puertos y estados

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - puertos y estados.svg]]

Resumen provisional (se reescribe al cerrar la tabla del cuerpo): por defecto `Entrada` → `Salida`. Solo `event` carece de entrada y solo `print` carece de salida de flujo. El `if` bifurca en `Sí` / `No` y puede añadir `Valor`; `Lista` va aparte y no cuenta como ejecución.

## Cómo se renderiza

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - render.svg]]

El bloque `composio-workflow` se parsea a un `WorkflowNode` y de ahí nacen dos lecturas: la tarjeta HTML (`appearance.ts`) y el editor integrado (`scene.ts`). En ambas manda el `label`; sin `label`, el título del tipo. Dos bloques en una tarjeta, un `id` duplicado o una salida sin nombre hacen fallar la lectura del grafo.

## Qué añade cada tipo

El `type` real se guarda en el archivo; la familia es solo presentación (ver [[Familias de nodos]]). Cada tipo añade sus campos propios:

| Tipo | Familia | Campos propios | Salida |
| --- | --- | --- | --- |
| `event` | Evento | `event` (`manual`, `page-open`, `custom`), `value?`, `workflow?`, `inputs?`, `vars?`, `name?` | Inicia; puede declarar entradas y variables. |
| `tool` | Llamada | `tool`, `account?`, `args`, `paginate?` | JSON libre de la acción. |
| `call` | Llamada | `workflow`, `with?`, `output?` | La salida del workflow llamado. |
| `dataview` | Llamada | `query`, `limit?`, `origin?` | Lista de filas. |
| `templater` | Llamada | `template`, `folder?`, `name?`, `open?` | Ruta o lista de rutas. |
| `if` | Control | `path?`, `op`, `value?` | Bifurca con Sí/No. |
| `for` | Control | `path?` | Repite el paso por `{{item}}`. |
| `set` | Variable | `name`, `value` | Guarda una variable (`vars`). |
| `print` | Salida | `format`, `item?`, `link?`, `columns`, `sort?` | Muestra en la tarjeta. |
| `return` | Salida | `name`, `base?` | Publica una salida nombrada. |

## Tarjeta y bloque

- El bloque `composio-workflow` es la fuente. La cabecera HTML se construye desde él; no es un estado guardado aparte.
- La posición (`x`, `y`, `width`, `height`) es del Canvas, no del nodo. Cambiar de destino conserva `id`, `label` y posición.
- Un solo bloque por tarjeta: dos bloques `composio-workflow`, un `id` duplicado o una salida sin nombre hacen fallar la lectura del grafo.

## Documentos por tipo

Cada tipo tiene su documento en [[Familias de nodos]]: el de su familia y el suyo propio (Evento/Inicio, los cuatro destinos de Llamada, Condición y Recorrer lista, Asignar variable, Mostrar y Devolver).

## Código

- `src/modules/workspaces/workflows/nodes/types.ts`: la base (`NamedNode`) y los diez tipos del grafo.
- `src/modules/workspaces/workflows/nodes/parse.ts`: validación de cada tipo al leer el grafo.
- `src/modules/workspaces/workflows/nodes/library.ts`: catálogo con título, icono, prefijo, ayuda y tamaño.
- `src/modules/workspaces/workflows/nodes/summary.ts`: el detalle visible de cada nodo.
- `src/modules/workspaces/workflows/nodes/state.ts`: el texto de estado de ejecución.
- `src/modules/workspaces/workflows/document/format.ts`: lectura y serialización del `.workflow`.
- `src/modules/workspaces/workflows/ui/card/appearance.ts`: cabecera y puertos de la tarjeta HTML.
- `src/modules/workspaces/workflows/editor/scene.ts`: cabecera y pines del editor integrado.

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
- [[Familias de nodos]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
