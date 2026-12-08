# Workflows en Canvas

Cada nodo es una tarjeta de texto del Canvas nativo con un bloque `composio-workflow`. Edita la tarjeta para cambiar su YAML. Une las tarjetas con flechas en la dirección en que deben viajar los datos. Cada nodo tiene un `id` único y puede tener un `label` para mostrar en la tarjeta.

Haz **clic derecho en una zona vacía del Canvas → Añadir nodo de workflow** y elige un nodo por nombre o categoría. El nodo aparece en el punto del clic, con un ID único. Desde la paleta de comandos, **Añadir nodo de workflow** busca un hueco cerca del centro. Al elegir una herramienta se abre un selector con las herramientas de lectura del catálogo.

Cada familia se distingue por su color, icono y nombre. Las tarjetas muestran **Entrada** y **Salida** según su función. En un `if`, usa las conexiones nativas y etiqueta las flechas `sí` y `no` para indicar qué rama debe seguir cada elemento.

| Nodo | Qué hace |
| --- | --- |
| `start` | Muestra el botón de ejecución manual. Admite un `value` inicial opcional. |
| `tool` | Ejecuta una herramienta con una etiqueta explícita de lectura. Usa `tool`, `args` y, si hay varias cuentas, `account` con el alias o ID de la elegida. |
| `for` | Recorre una lista. Usa `path` si la lista está dentro de un objeto. Una herramienta situada después recibe cada elemento por separado. |
| `if` | Evalúa `path`, `op` y `value`. Las flechas salientes se etiquetan `sí` o `no`. Después de un `for`, cada elemento va a la rama que le corresponde. |
| `print` | Muestra la salida. `format: auto` elige texto, JSON o lista según el dato. También admite `text`, `json`, `list` y `table`. |

En un nodo `tool`, escribe `"{{item.id}}"` como valor completo de un argumento para tomar el ID del elemento actual. Para APIs con `page` y `per_page`, `paginate` acepta `path`, `pageSize` (hasta 100) y `maxPages` (hasta 20). Si se llega al límite con una página llena, se muestra un error para evitar un resultado incompleto.

El nodo `if` admite `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `exists` y `older-than-days`. En este último, `value` es un número de días y `path` apunta a una fecha.

En un `print` de tipo `table` puedes usar las mismas `columns` y `link` que en un bloque de tabla. Un `print` de tipo `list` acepta una plantilla `item`. Para ordenar, usa `sort.path`, `sort.direction` (`asc` o `desc`) y `sort.as` (`text`, `number` o `date`).

Un panel de Markdown puede reutilizar la ejecución y un resultado con `type: view`. Indica la ruta del `canvas` y los IDs de `start` y `output`. Las salidas se conservan en memoria durante la sesión de Obsidian.

Esta primera versión admite una entrada por nodo, varias salidas y hasta 50 consultas por ejecución. Usa `for` para recorrer datos y conserva el grafo sin ciclos.

[[Paneles/Workflows/Repositorios sin actividad.canvas|Abrir el workflow de repositorios]]
