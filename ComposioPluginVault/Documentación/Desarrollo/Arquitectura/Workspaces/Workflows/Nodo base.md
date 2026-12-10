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

Documentación y preview primero; el código solo cuando esta sección diga **aplicar**.

### Referencia Unreal

En Unreal Engine el nodo es cabecera + cuerpo. El **cuerpo son los pines** (y filas asociadas), no un bloque de texto debajo con los pines “pegados” a los lados:

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Referencia Unreal Blueprint.png]]

- Cabecera de color: icono + título (+ subtítulo bajo el nombre cuando aplica).
- Cuerpo oscuro: filas de **pines de flujo** (flecha / exec) y **pines de datos** (círculos de color), etiquetas dentro del cuerpo, alineadas a izquierda (entradas) o derecha (salidas).
- Sin botones de ejecutar ni inspeccionar en el nodo: el flujo conecta; la selección abre el panel de detalles.

Eso es la meta de composición. Hoy nosotros separamos “cuerpo” (detalle, estado, botones) de “puertos” (etiquetas o pines al borde). Hay que unificarlo en docs antes de tocar código.

### Inventario (hoy → decisión)

Fuentes: `ui/card/card.ts`, `ui/card/appearance.ts`, `editor/scene.ts`, `editor/wasm/native/graph.cpp`.

| Elemento | Ahora (HTML / editor) | Decisión |
| --- | --- | --- |
| Composición del cuerpo | Texto + botones; pines aparte o solo al borde | **El cuerpo = filas de pines** (flujo y datos), al estilo Unreal |
| Subtítulo `Familia · Contexto` | Bajo la banda / `annotation` | **Cabecera** — bajo el título (ya cerrado) |
| Detalle `nodeSummary` | En el “cuerpo” HTML / `detail` del editor | **No es el cuerpo**; cabecera / recorte / omitir pendiente |
| Botón Ejecutar / Reintentar | En el nodo (evento) | **Fuera del nodo** — ejecución por conexiones de flujo |
| Botón Inspeccionar | En el nodo | **Fuera del nodo** — selección → panel |
| Pin de flujo | Triángulo pequeño / texto `Entrada`·`Salida` | **Fila de cuerpo**; chevron Unreal →; relleno/hueco según cable (docs) |
| Pin de datos (lista, valor, params) | Cuadrado / círculo al borde | **Filas bajo el flujo**; **círculo** (lista y valor); color por tipo; relleno/hueco según cable |
| Estado de ejecución | Texto en HTML; borde en editor | Pendiente (¿borde solo, fila, nada?) |
| Resultado `print` | En HTML si terminó | Pendiente |

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo.svg]]

Esquema viejo (referencia de *qué hay hoy*): detalle, estado e Inspeccionar. No es la meta.

### Preview del cuerpo (en curso)

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - cuerpo propuesta.svg]]

Cabecera (título + subtítulo) + cuerpo = **filas de pines** con etiqueta alineada a cada pin (dentro del nodo, no colgando fuera). Sin Ejecutar/Inspeccionar ni `nodeSummary` en el cuerpo.

### Catálogo de pines

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - pines.svg]]

| Pin | Quién lo lleva | Lado | Ahora | Meta (docs) |
| --- | --- | --- | --- | --- |
| Flujo entrada | Casi todos excepto `event` | Izquierda, fila superior | Triángulo / texto | Chevron exec; **punta →**; etiqueta centrada al eje del pin |
| Flujo salida | Casi todos excepto `print` | Derecha, fila superior | Orientación ya corregida en docs | Mismo chevron **→**; en `if`: `Sí` / `No` |
| Flujo solo salida | `event` | Derecha | Salida | Sin entrada de flujo |
| Lista | Cuando publica lista | Datos (bajo el flujo) | Cuadrado cyan `kind: 1` | **Círculo** de datos (cyan lista); no cuadrado |
| Valor / parámetro | `if`, inputs numéricos del evento | Datos | Círculo `kind: 2` | **Círculo** de datos (naranja valor) |

**Conectado vs suelto** (regla dura, como Unreal):

- Hay **cable** (o stub visible en un esquema) → pin **relleno** sólido.
- **Sin cable** → solo **contorno** (hueco).
- Vale para exec y para datos. En los esquemas el relleno **debe coincidir** con los cables dibujados (sin excepciones “de muestra”).
- La etiqueta del pin se alinea al **centro vertical** del glifo.

`kind` actual en el editor: `0` flujo, `1` lista, `2` valor. La tarjeta HTML aún no distingue formas.

### Discrepancias vs Unreal (para la siguiente ronda)

Corregido en esquemas: el pin de **salida** apuntaba hacia dentro; en Unreal **entrada y salida de flujo apuntan con el flujo** (hacia la derecha). Relleno/hueco coherente con cables en los SVG.

Cerrado en **docs** (aún no en código):

| Tema | Unreal | Docs (meta) | Código hoy |
| --- | --- | --- | --- |
| Forma del exec | Chevron / flecha | Chevron → | `graph.cpp`: triángulo simple |
| Relleno / hueco | Cable → relleno | Misma regla | Siempre relleno |
| Etiqueta del pin | Centrada al eje | `dominant-baseline` central | Ya cerca (`center.y - font/2`) |
| Datos lista | Círculo | **Círculo** cyan (no cuadrado) | Cuadrado `kind: 1` |
| Datos valor | Círculo | **Círculo** naranja | Círculo hueco fijo |

Pendiente de debatir / cerrar en docs:

| Tema | Unreal | Nosotros (hoy) |
| --- | --- | --- |
| Cuerpo | Solo filas de pines (+ campos en el pin) | Código aún mezcla detalle, estado y botones |
| Cable de flujo | Grueso, blanco | Editor según `kind`; HTML sin pines |
| Cable de datos | Fino, color del tipo | Lista cyan; resto a definir |
| Densidad | Filas compactas, altura fija | Tamaños aún sueltos |
| `nodeSummary` | No en el cuerpo | Pendiente (cabecera / omitir) |

### Orden de decisión

1. **Pines**: forma del flujo (prioridad), luego datos; lados y filas por tipo de nodo.
2. Estado de ejecución (borde / fila / nada).
3. Caso `print`.
4. `nodeSummary` en cabecera o fuera.
5. Solo entonces → código.

Los paneles `view` / workpages se anotan aparte; no se confunden con el cuerpo del nodo del grafo.

## Puertos y estados

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Nodo base - puertos y estados.svg]]

Resumen provisional (se fusiona con el catálogo de pines al cerrarlo): por defecto flujo `Entrada` → `Salida`. Solo `event` sin entrada de flujo; solo `print` sin salida de flujo. El `if` bifurca en `Sí` / `No`; `Lista` y `Valor` son datos, no ejecución.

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
