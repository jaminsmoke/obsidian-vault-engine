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
> Las imágenes de esta nota son esquemas con los textos, iconos y colores reales del nodo, como las de [[Familias de nodos]] y [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]]. No son capturas de Obsidian; las capturas reales quedan para [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]]. Si se ajustan las cabeceras, se actualizan estos esquemas junto al código, sección a sección.

## Esquema completo

Primero el nodo entero, y después cada parte por separado, para poder mejorar una sección sin tocar el resto.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - anatomía.svg]]

La tarjeta de un nodo: banda de cabecera con icono y título, subtítulo de familia (`Llamada · Herramienta`), detalle de la configuración (`nodeSummary`) y los puertos `Entrada` / `Salida`. Todo se construye desde el bloque YAML; no es un estado guardado aparte.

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

La cabecera es una banda fina al estilo de Unreal Engine (`renderNodeHeading` en `ui/card/appearance.ts`):

- **Banda en una línea**: el color de la familia a todo el ancho — **rojo en Evento**, cyan en Llamada, naranja en Control, amarillo en Variable y verde en Salida — con el icono en blanco (20 px) y el título pegados a la izquierda. Sin cuadrado a la derecha: no tiene función de momento.
- **Título**: primero el `label`; en la tarjeta HTML, el `name` del evento si no hay `label`; si no, el título del tipo.
- **Subtítulo bajo la banda**, atenuado en cursiva: `Familia · Contexto` siempre presente (`Evento · Manual`, `Llamada · Herramienta`, `Control · Condición`); en eventos, el legado o el `name` registrado se añaden ahí, nunca dentro de la banda.
- **Detalle fuera**: el `nodeSummary` (`github · List repositories`, `Entradas · dias`, `elementos · es mayor que · 0`) va en el cuerpo, no en la cabecera.

En el editor integrado el mismo orden lo prepara `scene.ts`/`events.ts` y lo dibuja el motor nativo (`header.cpp`, banda de 28 px).

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cabecera escena.svg]]

Cuatro nodos conectados sobre la rejilla, todos con la misma cabecera: dos de Evento (`Actualizar`, `Al abrir la página`), uno de Llamada (`Listar repositorios`) y uno de Control (`¿Hay repositorios activos?`). En Obsidian se revisa sobre los flujos reales (`Workspaces/GitHub/Repositories List/Flujo.workflow` y el resto de workspaces).

## Cuerpo

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo.svg]]

Debajo de la cabecera, la tarjeta del Canvas muestra hoy:

- **Detalle**: `nodeSummary` del nodo — la configuración visible (`github · List repositories` en una herramienta, el `id` del workflow llamado en un `call`, el nombre de la salida en un `return`). Sin valores editables: eso vive en el inspector.
- **Estado**: `describeNodeState`. `Por ejecutar` sin traza, en curso, `Completado` (con conteo en `if` y en listas), el mensaje si hay error, y `Sin datos en esta rama` si la rama no trajo datos.
- **Salida**: si el nodo es `print` y terminó, su cuerpo renderiza el resultado en vez del estado.
- **Inspeccionar**: un botón que abre el inspector del nodo. Solo en Canvas; en paneles no aparece.

### Propuesta de cuerpo

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo propuesta.svg]]

Misma idea que con la cabecera: primero el esquema con **todos** los elementos del cuerpo, y cuando lo demos por bueno lo bajamos a `card.ts` (y al editor si aplica). La propuesta reúne:

- **Cuerpo típico** (Llamada / Control / Variable / Salida `return`): subtítulo bajo la banda, detalle, estado y `Inspeccionar`, con pines `Entrada` / `Salida` (y `Lista` si el nodo la publica).
- **Evento**: rayo en la banda, detalle de entradas/workflow, botones `Ejecutar workflow` (o `Reintentar`) + `Inspeccionar`, texto de estado; solo pin de `Salida`.
- **`print` completado**: el bloque de resultado (tabla, lista, texto…) sustituye al estado; el botón `Inspeccionar` se mantiene.
- **Catálogo de estados**: `Por ejecutar`, `Ejecutando…`, `Completado`, conteos, error y `Sin datos en esta rama`.

Todavía no está en código: es la ficha para revisar y ajustar antes del cambio.

## Puertos y estados

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - puertos y estados.svg]]

Por defecto, `Entrada` → `Salida`. Solo `event` carece de entrada y solo `print` carece de salida. El `if` bifurca en `Sí` / `No` (con borde verde y rojo) y añade el puerto `Valor` salvo con `op: exists`; su puerto `Lista` va aparte y no cuenta como conexión de ejecución. Los estados son los mismos del cuerpo: `Por ejecutar`, en curso, `Completado`, error con mensaje y `Sin datos en esta rama`.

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
