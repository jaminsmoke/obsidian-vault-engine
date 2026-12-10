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
> Las imágenes de esta nota son esquemas con los textos, iconos y colores reales del nodo, como las de [[Familias de nodos]] y [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]]. No son capturas de Obsidian; las capturas reales quedan para [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]].
>
> **Estado documental:** meta de cabecera + cuerpo/pines **cerrada**. El siguiente paso es **aplicar en código** (HTML y editor) sustituyendo el render actual.

## Esquema completo

Primero el nodo entero, y después cada parte por separado.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - anatomía.svg]]

La tarjeta: banda de cabecera (icono + título + subtítulo) y cuerpo = **filas de pines** (flujo y datos). Todo se construye desde el bloque YAML; no es un estado guardado aparte.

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

La cabecera es un bloque al estilo Unreal Engine (`renderNodeHeading` en `ui/card/appearance.ts` / `header.cpp`):

- **Banda de color** a todo el ancho — **rojo en Evento**, cyan en Llamada, naranja en Control, amarillo en Variable y verde en Salida — con el icono en blanco a la izquierda. Sin cuadrado a la derecha.
- **Título** en la banda: primero el `label`; en la tarjeta HTML, el `name` del evento si no hay `label`; si no, el título del tipo.
- **Subtítulo** también en la cabecera, **debajo del título**, con letra más pequeña y atenuada: `Familia · Contexto` (`Llamada · Herramienta`, `Evento · Manual`, `Control · Condición`). No forma parte del cuerpo.
- **`nodeSummary`**: **fuera del nodo del grafo** (inspector / lecturas auxiliares). No tercera línea en la banda ni fila en el cuerpo.

Hoy el código aún dibuja una banda de una sola línea (28 px) y deja el subtítulo debajo o mezclado con el detalle. Al aplicar: banda alta con título + subtítulo.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cabecera escena.svg]]

Cuatro nodos sobre la rejilla con la misma cabecera y pines coherentes con los cables: dos de Evento (`Actualizar`, `Al abrir la página`), uno de Llamada (`Listar repositorios`) y uno de Control (`¿Hay repositorios activos?`). En Obsidian se revisa sobre los flujos reales (`Workspaces/GitHub/Repositories List/Flujo.workflow` y el resto de workspaces).

## Cuerpo

> [!success] Aplicar
> Esta sección está **cerrada en docs**. El próximo cambio de código debe sustituir el cuerpo actual (detalle, estado, botones) por filas de pines según el catálogo.

### Referencia Unreal

En Unreal Engine el nodo es cabecera + cuerpo. El **cuerpo son los pines** (y filas asociadas), no un bloque de texto debajo con los pines “pegados” a los lados:

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Referencia Unreal Blueprint.png]]

- Cabecera de color: icono + título (+ subtítulo bajo el nombre cuando aplica).
- Cuerpo oscuro: filas de **pines de flujo** (flecha / exec) y **pines de datos** (círculos de color), etiquetas dentro del cuerpo, alineadas a izquierda (entradas) o derecha (salidas).
- Sin botones de ejecutar ni inspeccionar en el nodo: el flujo conecta; la selección abre el panel de detalles.

### Meta (hoy → decisión)

Fuentes actuales: `ui/card/card.ts`, `ui/card/appearance.ts`, `editor/scene.ts`, `editor/wasm/native/graph.cpp`.

| Elemento | Ahora (HTML / editor) | Meta (aplicar) |
| --- | --- | --- |
| Composición del cuerpo | Texto + botones; pines aparte o solo al borde | **El cuerpo = filas de pines** (flujo y datos) |
| Subtítulo `Familia · Contexto` | Bajo la banda / `annotation` | **Cabecera** — bajo el título |
| Detalle `nodeSummary` | En el “cuerpo” HTML / `detail` del editor | **Fuera del nodo** (inspector / auxiliar) |
| Botón Ejecutar / Reintentar | En el nodo (evento) | **Fuera del nodo** — ejecución por conexiones de flujo |
| Botón Inspeccionar | En el nodo | **Fuera del nodo** — selección → panel |
| Pin de flujo | Triángulo pequeño / texto `Entrada`·`Salida` | Chevron Unreal →; relleno/hueco según cable |
| Pin de datos (lista, valor, params) | Cuadrado / círculo al borde | **Círculo** (lista cyan / valor naranja); relleno/hueco según cable |
| Estado de ejecución | Texto en HTML; borde en editor | **Solo borde** del nodo (sin fila en el cuerpo) |
| Resultado `print` | En HTML si terminó | **Fuera del cuerpo de pines** (tarjeta/HTML auxiliar; sin salida de flujo) |
| Cable de flujo | Según `kind` | **Grueso**, blanco / gris claro |
| Cable de datos | Lista cyan; resto suelto | **Fino**, color del tipo del pin |
| Densidad | Tamaños sueltos | Filas compactas; altura de fila fija en el editor |

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo.svg]]

Cabecera (título + subtítulo) + cuerpo = **filas de pines** con etiqueta alineada a cada pin (dentro del nodo). Sin Ejecutar / Inspeccionar / `nodeSummary` / texto de estado en el cuerpo.

### Catálogo de pines

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - pines.svg]]

| Pin | Quién lo lleva | Lado | Ahora | Meta (aplicar) |
| --- | --- | --- | --- | --- |
| Flujo entrada | Casi todos excepto `event` | Izquierda, fila superior | Triángulo / texto | Chevron exec; **punta →**; etiqueta centrada al eje del pin |
| Flujo salida | Casi todos excepto `print` | Derecha, fila superior | Triángulo | Mismo chevron **→**; en `if`: `Sí` / `No` |
| Flujo solo salida | `event` | Derecha | Salida | Sin entrada de flujo |
| Lista | Cuando publica lista | Datos (bajo el flujo) | Cuadrado cyan `kind: 1` | **Círculo** cyan; no cuadrado |
| Valor / parámetro | `if`, inputs numéricos del evento | Datos | Círculo `kind: 2` | **Círculo** naranja |

**Conectado vs suelto** (regla dura, como Unreal):

- Hay **cable** → pin **relleno** sólido.
- **Sin cable** → solo **contorno** (hueco).
- Vale para exec y para datos. En los esquemas el relleno **debe coincidir** con los cables dibujados.
- La etiqueta del pin se alinea al **centro vertical** del glifo.

`kind` actual en el editor: `0` flujo, `1` lista, `2` valor. Al aplicar, HTML y editor deben compartir formas y la regla relleno/hueco.

### Quién lleva qué · estado

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - puertos y estados.svg]]

Por defecto flujo `Entrada` → `Salida`. Solo `event` sin entrada de flujo; solo `print` sin salida de flujo. El `if` bifurca en `Sí` / `No`; `Lista` y `Valor` son datos, no ejecución. El estado de ejecución se lee en el **borde** del nodo, no como fila del cuerpo.

### Checklist código (siguiente paso)

Al aplicar, tocar en este orden:

1. **Editor** (`graph.cpp` / `header.cpp` / `scene.ts`): cabecera con subtítulo; pines chevron + círculos; relleno según wires; quitar detalle/estado del cuerpo.
2. **Cables** del editor: flujo grueso claro; datos finos con color del `kind`.
3. **Tarjeta HTML** (`appearance.ts` / `card.ts`): misma composición visual (banda + filas de pines); sin Ejecutar/Inspeccionar en el nodo.
4. Rebuild WASM + smoke sobre un `Flujo.workflow` real.

Los paneles `view` / workpages se anotan aparte; no se confunden con el cuerpo del nodo del grafo.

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
- `src/modules/workspaces/workflows/nodes/summary.ts`: detalle auxiliar (`nodeSummary`); no va en el cuerpo del nodo.
- `src/modules/workspaces/workflows/nodes/state.ts`: texto de estado; en el grafo solo alimenta el **borde**.
- `src/modules/workspaces/workflows/document/format.ts`: lectura y serialización del `.workflow`.
- `src/modules/workspaces/workflows/ui/card/appearance.ts`: cabecera y cuerpo de la tarjeta HTML (**aplicar**).
- `src/modules/workspaces/workflows/editor/scene.ts` + `editor/wasm/native/graph.cpp` / `header.cpp`: cabecera y pines del editor (**aplicar**).

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
- [[Familias de nodos]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
