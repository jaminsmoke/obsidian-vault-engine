# Workflows

Los workflows del plugin viven en archivos **`.workflow`**. Ábrelos en Obsidian para editar y ejecutar el grafo desde el propio archivo. El documento conserva la estructura de tarjetas y flechas de Canvas. Los archivos `.canvas` siguen abriéndose en Canvas. Si WebGL falla al cargar el editor, la vista ofrece abrir el workflow en Canvas.

Haz clic derecho en un nodo y elige **Editar nodo** para abrir la pestaña derecha. Ahí puedes usar el formulario del nodo o abrir **Configuración YAML**. Cada nodo tiene un `id` único y puede tener un `label`. Arrastra una conexión del puerto de salida al de entrada. Las flechas muestran el flujo de ejecución, los cuadrados azules las listas y los círculos ámbar permiten vincular un parámetro numérico del evento al valor de una condición. El editor valida los enlaces, guarda los cambios en el archivo y ofrece deshacer, rehacer y encuadrar.

Haz **clic derecho en una zona vacía del workflow → Añadir nodo de workflow**, elige una familia y después un nodo o un destino. El nodo aparece en el punto del clic, con un ID único. Desde la paleta de comandos, **Añadir nodo de workflow** busca un hueco cerca del centro. Al elegir una herramienta se abre un selector con las herramientas de lectura del catálogo, y al elegir **Llamar workflow** otro con los workflows que declaran un identificador en un **workspace** bajo `Workspaces/` (carpeta con `workspace.json`).

Cada nodo pertenece a una de cinco familias: **Evento**, **Llamada**, **Control**, **Variable** o **Salida**. La familia **Llamada** reúne cuatro destinos: herramienta de Composio, workflow, consulta de Dataview y creación con Templater. La paleta pide primero la familia y después el tipo o el destino.

En el inspector, el selector **Destino de la llamada** cambia entre esos cuatro tipos. El cambio reescribe el `type` de esa tarjeta, borra los campos del destino anterior y conserva el `id`, la etiqueta y la posición. Los tipos guardados no cambian. Las tarjetas muestran **Entrada** y **Salida** según su función, un resumen de configuración y el estado de la última ejecución (`En curso`, `Completado`, `Sin resultados` o `Error`). El lienzo adapta fondo, tarjetas, rejilla y selección al tema claro u oscuro de Obsidian. En un `if`, usa las conexiones nativas y etiqueta las flechas `sí` y `no` para indicar qué rama debe seguir cada elemento.

| Nodo | Qué hace | Dato que continúa |
| --- | --- | --- |
| Evento (`event`) | Arranca el workflow manualmente, al abrir una página o mediante un evento personalizado. Puede declarar parámetros en `inputs` y variables en `vars`. El antiguo `type: start` se lee como evento manual. | El dato inicial configurado en `value`. |
| Acción de Composio (`tool`) | Ejecuta una acción de lectura con `tool`, `args` y una cuenta opcional. Con un lote recibido, ejecuta una acción por elemento. | La respuesta de la acción o la lista que reúne `paginate`. |
| Consulta de Dataview (`dataview`) | Consulta la bóveda con `query` en DQL. Admite `origin` y `limit` (100 por defecto, hasta 2000). | Un lote de filas. |
| Crear nota con Templater (`templater`) | Crea notas con `template` y, opcionalmente, `folder` y `name`. `open` permite abrir la nota creada. | La ruta de la nota o un lote de rutas. |
| Recorrer lista (`for`) | Lee la lista o busca la lista anidada indicada por `path`. | Un lote con los elementos de la lista. |
| Asignar variable (`set`) | Asigna `value` a la variable `name` declarada en el evento para esa ejecución. | El valor asignado. |
| Condición (`if`) | Evalúa `path`, `op` y `value` y elige «Sí» o «No». | El dato en la rama correspondiente o un lote de elementos por rama. |
| Llamar workflow (`call`) | Ejecuta otro workflow por su identificador y pasa sus entradas en `with`. Con un lote recibido, llama una vez por elemento. | El valor de `output` o el objeto de salidas por nombre si se omite. |
| Mostrar en el workflow (`print`) | Presenta el dato dentro del workflow. `format: auto` elige texto, JSON, lista o tabla según el dato. | Nodo terminal. |
| Publicar salida del workflow (`return`) | Registra el dato con `name` para otros workflows y paneles. Con `base`, asigna los campos de la lista a las columnas de la Base. | El mismo dato recibido. |

El nodo `event` inicia el workflow. Selecciona el evento en el editor, pulsa **Ejecutar workflow** y consulta el resultado en el inspector derecho. Un evento manual se declara así:

```yaml
type: event
id: inicio
event: manual
workflow: mi.workflow
value: ...
inputs: ...
```

El `type: start` antiguo se sigue leyendo como evento manual. El inspector lo marca como **Formato antiguo** y ofrece **Migrar a evento**, que reescribe solo la tarjeta. El subtipo `page-open` se elige al crear el evento o en el inspector:

```yaml
type: event
id: abrir
event: page-open
workflow: mi.workflow
```

`page-open` se ejecuta **una vez por apertura de la work page** que lo referencia. Dos pestañas de la misma página tienen aperturas independientes. Con Modo seguro activo, tanto la work page como los workflows que ejecuta deben estar en carpetas de confianza. Los bloques de una nota Markdown normal se ejecutan con el botón **Ejecutar**. La apertura automática puede usar tools de lectura, consultar Dataview y publicar las filas de una Base según las reglas normales de publicación. Para un paso de Templater, pulsa **Ejecutar**. El requisito se aplica también si el paso está en un workflow llamado.

El subtipo `custom` se lanza por nombre desde el comando **Lanzar evento Composio** o desde la API:

```yaml
type: event
id: lanzar
event: custom
name: revision-semanal
workflow: mi.workflow
inputs:
  dias: { type: number, default: 7 }
```

- El comando muestra un picker de eventos y, si el evento declara `inputs`, un formulario de parámetros.
- La API pública es `app.plugins.plugins["composio-tools"].triggerEvent("revision-semanal", { dias: 9 })`. Las invocaciones equivalentes simultáneas esperan el mismo resultado final. Al terminar se emite una vez `composio:event` en el workspace con `{ name, params, snapshot }`.
- Los nombres custom son únicos en la bóveda. Si se repite un nombre, el selector indica las rutas afectadas y permite seguir lanzando los demás eventos.
- Un evento custom sin `workflow` no entra en el registro.

Un workflow puede declarar `inputs` en el nodo de evento, con `type` (`text`, `number` o `boolean`), `default` y, según el tipo, `min`/`max` u `options`. Escribe `{{input.dias}}` como valor completo de un argumento o en el `value` de un `if`; el motor valida nombres, tipos, rangos y opciones antes de la primera consulta, con un mensaje que nombra el parámetro. Sin `inputs`, el workflow se ejecuta igual que antes.

En un nodo `tool`, escribe `"{{item.id}}"` como valor completo de un argumento para tomar el ID del elemento actual. Para APIs con `page` y `per_page`, `paginate` acepta `path`, `pageSize` (hasta 100) y `maxPages` (hasta 20). Si se llega al límite con una página llena, se muestra un error para evitar un resultado incompleto.

El nodo `dataview` usa el plugin **Dataview** para leer la bóveda: `query` es una consulta DQL (`LIST FROM #libro`, `TABLE file.mtime FROM "Notas"`, `TASK FROM "Diario"`, etc.) y `limit` recorta las filas (100 por defecto, máximo 2000). Una consulta `TABLE` produce filas con las cabeceras como claves (incluida la columna de archivo); una `LIST`, filas `{ value }`; una `TASK`, filas con `text`, `completed`, `path`, `line`, `tags`, `due` y `link` (las subtareas no se expanden: cada fila es una tarea de primer nivel). Los enlaces y fechas se entregan como texto para que `print`, `if` y `return` los usen sin conversiones. Antes hay que permitir Dataview en Ajustes → Integraciones; sin permiso o sin el plugin, solo falla ese nodo con un mensaje claro.

`query` acepta `{{input.nombre}}` dentro del texto; los parámetros se validan en el nodo de evento antes de ejecutar. Por ejemplo, con `inputs: { carpeta: { type: text } }`, `TABLE file.mtime FROM "{{input.carpeta}}"` consulta la carpeta recibida. `origin` es opcional y fija la nota que Dataview usa para `this` y las rutas relativas: acepta una ruta, un wikilink o `{{input.nombre}}`. Sin `origin`, se usa la nota que lanza el panel y, si no hay, el propio `.workflow`. No se admite `{{item.*}}` en `query`: una consulta devuelve varias filas y el significado no sería único.

El inspector del nodo deja editar `query`, `limit` y `origin` y guarda el cambio en la tarjeta, con la misma validación que usa el motor al leer el Canvas. El botón **Probar consulta** ejecuta la DQL actual con los valores predeterminados del nodo de evento y muestra una vista previa sin lanzar el workflow.

Ejemplo real: [Cobertura de herramientas](../../ComposioPluginVault/Workspaces/Dataview/Cobertura%20de%20herramientas/Cobertura%20de%20herramientas.workpage) agrupa las fichas del catálogo por toolkit con `GROUP BY` y muestra el resultado en una work page. Las salidas con varias filas de registros se pintan como tabla; los arrays de escalares, como lista.

El nodo `templater` crea una nota desde una plantilla del vault. Usa `template` (ruta), `folder` y `name` opcionales, y `open` (false por defecto). Si la entrada es una lista, crea una nota por elemento y devuelve las rutas; si es un objeto, crea una. En el contenido y el nombre se sustituyen `{{item.campo}}`, `{{input.nombre}}` y `{{data}}` (JSON); después Templater procesa su propio `<% ... %>`. Los valores sustituidos neutralizan `<%` para que la respuesta de una tool no se ejecute como plantilla. Requiere Templater habilitado y su opt-in en Ajustes → Integraciones; solo crea notas, no añade ni sobrescribe.

```yaml
type: templater
id: crear-nota
template: "Plantillas/Reunión.md"
folder: "Reuniones"
name: "{{item.titulo}}"
open: false
```

Ejemplo real: [Acta de reunión](../../ComposioPluginVault/Workspaces/Templater/Acta%20de%20reuni%C3%B3n/Acta%20de%20reuni%C3%B3n.workpage) crea un acta desde su `Plantilla.md` y muestra la ruta creada.

El nodo `if` admite `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `exists` y `older-than-days`. En este último, `value` es un número de días y `path` apunta a una fecha.

En un nodo `call`, `workflow` es el identificador del flujo que se ejecuta y `with` sus entradas, con literales o `"{{item.campo}}"`. `output` elige la salida que sigue al nodo; sin `output`, entrega todas las salidas por su nombre. El flujo llamado usa sus propias cuentas y solo herramientas de lectura, no publica Base y comparte el presupuesto de consultas con el flujo que lo llama.

En un `print` de tipo `table` puedes usar las mismas `columns` y `link` que en un bloque de tabla. Un `print` de tipo `list` acepta una plantilla `item`. Para ordenar, usa `sort.path`, `sort.direction` (`asc` o `desc`) y `sort.as` (`text`, `number` o `date`).

Al abrir un workflow, su **inspector** aparece en una pestaña del sidebar derecho, junto al panel de Composio, sin abrir ventana ni pestaña nueva y sin quitar el foco al workflow. El panel sigue la selección en los dos sentidos: al elegir un nodo en el workflow cambia a ese nodo, y al pulsarlo en la lista del panel se marca la tarjeta. Sin nodo elegido muestra la lista y el estado del workflow. Al pasar a una nota, la pestaña se cierra. El ajuste **Abrir el inspector con el workflow** (Ajustes → Vista) lo desactiva; si cierras la pestaña, no vuelve sola para ese workflow hasta que abras otro.

El panel también se abre con el comando **Inspeccionar el workflow activo** y muestra los ajustes del nodo, su última ejecución —entrada, salidas por puerto y tiempo— y el error si lo hubo. En un nodo `call`, el panel añade lo que hizo cada flujo llamado, nodo a nodo. La traza vive en memoria: se descarta al cerrar Obsidian o al cambiar de cuenta, y los valores con nombres sensibles (`token`, `secret`, `password`, `authorization`, `api_key`) se muestran como `••••`.

En un nodo `if`, el panel deja editar `path`, `op` y `value` y guardar el cambio en la tarjeta. El valor se convierte al tipo que toca (`true`, `false`, números o texto) y acepta referencias `{{input.nombre}}`; la validación es la misma que usa el motor al leer el workflow, así que un umbral que no sea número se rechaza con el mensaje del nodo. El inspector derecho reúne la configuración, las conexiones, la traza y los resultados. En un `.workflow` abierto, **Deshacer** y **Rehacer** incluyen las ediciones del inspector. Si dejas una configuración sin guardar y cambias de nodo o de workflow, el borrador queda vinculado al nodo durante la sesión.

## Workspaces y paneles

Los paquetes viven bajo `Workspaces/`: cada **workspace** es una carpeta con `workspace.json` (plano o dentro de una *family*). En Ajustes, *Usar Workspaces* (con Project API key) activa la raíz; al desactivar se deja la carpeta intacta y deja de usarse. En el explorador verás las etiquetas `workspaces` / `family` / `workspace` y un «+» en la raíz (family o workspace), en cada family y en cada workspace (chooser: workflow o work page mínima; sin Base automática). El mínimo de un paquete es el manifiesto más un `.workflow`. Ejemplo canónico: [Repositories List](../../ComposioPluginVault/Workspaces/GitHub/Repositories%20List/Flujo.workflow) (lista repos de GitHub y los muestra en su work page). Ahí pueden ir también work page y una Base `.base` nativa cuando haga falta persistir resultados.

La **work page** pide datos por **salida nombrada** del workflow (nodo `return`, p. ej. `repositorios`). El nodo `print` solo sirve para inspeccionar en el workflow; no es el puente hacia la página. Declara un identificador estable con `workflow` en el nodo de evento. En `workflows` puedes indicar `event` para elegir el evento; si el evento es `page-open`, la página lo ejecuta al abrirse. El plugin genera las filas técnicas en `_datos/` y las excluye de Git en esta bóveda. Sin `workspace.json`, el plugin no trata la carpeta como workspace. Comandos: **Crear workspace…**, **Crear family de workspace…**, **Crear workflow…** / **Crear work page en el workspace activo…**.

Al pulsar **Ejecutar workflow** en una work page, los eventos con `inputs` abren un formulario. Los valores de `with` se muestran primero y el resto se rellena con los predeterminados del evento. Lo que escribas se usa en esa ejecución. `page-open` sigue tomando los valores del archivo.

Los paneles viven en `Paneles/`. Un bloque `type: view` usa el identificador `workflow` para ejecutar desde cualquier nota y puede mostrar una salida nombrada con `output`. También acepta `with: { dias: 60 }` para pasar parámetros, y cada conjunto de valores guarda su propia ejecución en memoria. La Base solo la publica la ejecución que usa los valores predeterminados; añade `publish: true` al bloque para publicar desde un panel con parámetros. Si quieres filtros y vistas nativas, indica por ejemplo `base: "Resultados.base#Repositorios"`. El bloque incrusta la Base del paquete y actualiza la vista al publicar. Las referencias antiguas por `canvas` y `start` siguen disponibles; el campo nuevo es `event`. Las salidas estructuradas de la ejecución viven en memoria y la proyección tabular queda guardada en la bóveda.

Esta primera versión admite una entrada por nodo, varias salidas y hasta 50 consultas por ejecución, contando las de los workflows llamados. Una llamada encadena hasta 3 workflows y las llamadas circulares se rechazan antes de la primera consulta, con el camino completo en el mensaje («Llamada circular: a → b → a»). Usa `for` para recorrer datos y conserva el grafo sin ciclos.

[Abrir Repositories List](../../ComposioPluginVault/Workspaces/GitHub/Repositories%20List/Repositories%20List.workpage) · [Abrir el workflow](../../ComposioPluginVault/Workspaces/GitHub/Repositories%20List/Flujo.workflow)
