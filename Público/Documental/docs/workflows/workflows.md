# Workflows

Un workflow es una automatización visual: una cadena de pasos (un evento que
arranca, herramientas que consultan tus apps, condiciones que deciden, y una
salida que muestra o publica el resultado). En lugar de copiar un bloque en
cada nota, defines el flujo una vez y lo reutilizas desde una work page, un
panel o el propio editor.

Los workflows viven en archivos **`.workflow`** bajo **Lógica**
(`Público/Lógica/` o `Privado/Lógica/`, en plano o en carpetas libres).
Ábrelos en Obsidian para editarlos y ejecutarlos desde el propio archivo, en
el editor de grafos del plugin. El documento guarda tarjetas y flechas en
JSON, y cada tarjeta lleva su configuración en un bloque ` ```ve-workflow `
(los bloques antiguos ` ```composio-workflow ` se siguen leyendo). Un `.canvas`
antiguo se sigue leyendo y ejecutando, pero se abre en el Canvas de Obsidian,
sin panel Details ni comandos de workflow: para editarlo como workflow, pásalo a
`.workflow`.

> **Empieza simple.** Si es tu primera vez, crea un `.workflow` con el comando
> **Crear workflow en Lógica…** (hace falta la Project API key), conéctale una
> salida y ejecútalo. Los ejemplos reales enlazados en esta guía ya hacen ese
> papel.

El nombre del archivo se normaliza a minúsculas sin acentos (`Reunión semanal`
→ `reunion-semanal.workflow`), porque ese nombre es el id que usan las llamadas
entre workflows. El diálogo muestra el nombre final mientras escribes y avisa
cuando el texto cambia.

La carpeta viene prerrellenada con la de la nota activa y se puede vaciar con
la ✕ del campo; debajo se ve la ruta final completa antes de crear.

![Editor de workflows con tres nodos conectados: evento, herramienta y salida](../images/workflows/workflow.png)

## Crear y conectar nodos

Cada tarjeta es un **nodo** con un `id` único y, opcionalmente, una etiqueta.
Arrastra una conexión del puerto de salida al de entrada: las flechas
muestran el flujo de ejecución, los cuadrados azules marcan las listas que
viajan entre nodos, y los círculos ámbar permiten vincular un parámetro
numérico del evento al valor de una condición.

Para añadir un nodo hay dos caminos:

- **Clic derecho en una zona vacía → Añadir nodo de workflow.** Eliges una
  familia y después un nodo o un destino; la tarjeta aparece donde hiciste
  clic, con un ID único.
- **Comando «Añadir nodo de workflow»** desde la paleta, con un `.workflow`
  abierto: busca un hueco cerca del centro. Al elegir una herramienta se abre un selector con las
  herramientas de lectura del catálogo; al elegir **Llamar workflow**, otro
  con los workflows que declaran identificador bajo Lógica.


Haz clic derecho en un nodo y elige **Editar nodo** para abrir el panel **Details** (Detalles)
en la pestaña derecha: ahí editas cada propiedad en su fila, o abres
**Avanzado › Configuración YAML** si prefieres el texto. Cada campo se guarda
al confirmarlo (salir del campo o pulsar Enter), sin botón de guardar. El
editor valida los enlaces, guarda los cambios en el archivo y ofrece
deshacer, rehacer y encuadrar.

## Familias de nodos

| Familia | Qué reúne |
| --- | --- |
| **Evento** | El arranque: manual, al abrir una work page, al abrir o modificar una nota, cada cierto tiempo, a una hora o personalizado. |
| **Variable** | Leer y asignar un valor reutilizable en la ejecución. |
| **Vault** | Recorre el proyecto, lee notas y, si Ajustes lo permite, crea, edita, mueve y borra dentro del proyecto. Borrar pide confirmación salvo un `confirm: false` explícito. **Ejecutar workflow** es el nodo `call` de siempre. Un workflow de Público no ve Privado. |
| **Datos** | Nodos puros de texto, listas, objetos, matemáticas, fechas y lógica. |
| **Control** | Recorrer listas y decidir con condiciones. |
| **Salida** | Mostrar dentro del workflow o publicar con nombre para otros. |
| **Composio** | Acción de Composio (`tool`), con pines según el esquema, cuenta por alias y salida objeto. Los nodos antiguos siguen usando `args`. |
| **Dataview** | Consulta de solo lectura (`dataview`). Sigue pudiendo ir en la cadena de flujo. |
| **Templater** | Crear una nota desde una plantilla (`templater`), con su permiso propio. |

Cada familia tiene un color fijo en la cabecera del nodo. Dentro de una
familia, cada tipo y cada subtipo de evento lleva su propio icono. El núcleo
(Evento, Variable, Vault, Datos, Control y Salida) va antes que las
integraciones (Composio, Dataview y Templater).

Cada integración es un **proveedor** con su nombre y sus nodos. Si falta la
conexión o el plugin, la familia sale en el selector con el motivo: «Conecta
Composio para usar sus acciones», «Activa el plugin Dataview» o «Activa el
plugin Templater».

Las tarjetas muestran Entrada y Salida según su función, un resumen de su
configuración y el estado de su última ejecución (En curso, Completado, Sin
resultados o Error). En un `if`, usa las conexiones nativas y etiqueta las
flechas `sí` y `no` para indicar qué rama debe seguir cada elemento. Un
workflow ya guardado conserva su `type` (`tool`, `dataview`, `templater`,
`call`) aunque cambie el nombre visible.

| Nodo | Qué hace | Dato que continúa |
| --- | --- | --- |
| Evento (`event`) | Arranca el workflow. Puede declarar parámetros y variables. | El dato inicial configurado. |
| Herramienta (`tool`) | Ejecuta una acción de lectura. Con una lista recibida, ejecuta una acción por elemento. | La respuesta o la lista reunida por `paginate`. |
| Consulta Dataview (`dataview`) | Consulta tus notas con una query DQL. | Un lote de filas. |
| Crear nota Templater (`templater`) | Crea notas desde una plantilla. Solo crea; no añade ni sobrescribe. | La ruta creada, o una por elemento. |
| Recorrer lista (`for`) | Trabaja elemento a elemento sobre una lista. | Un lote con los elementos. |
| Asignar variable (`set`) | Guarda un valor con nombre para esta ejecución. | El valor asignado. |
| Condición (`if`) | Elige la rama «Sí» o «No» según una comparación. | El dato de la rama elegida. |
| Llamar workflow (`call`) | Ejecuta otro workflow por su identificador. | La salida elegida, o todas por nombre. |
| Mostrar (`print`) | Presenta el dato **dentro** del workflow. | Nada: es el final del flujo. |
| Publicar salida (`return`) | Registra el dato **con nombre** para work pages y paneles. | El mismo dato, ya publicado. |
| Aviso (`notice`) | Muestra un aviso de Obsidian con el texto indicado. | El mismo texto, para seguir el flujo. |

> **No confundas `print` con `return`.** `print` solo sirve para inspeccionar
> dentro del workflow; no llega a ninguna work page ni panel. La work page
> pide datos por **salida nombrada** (el nodo `return`). Si tu página sale
> vacía, revisa primero que el flujo termina en `return` con nombre y no en
> `print`.

Para recorrer listas usa `for`; para reunir páginas de una API, `paginate`
en el nodo `tool`. En un nodo `tool`, `"{{item.id}}"` como valor completo de
un argumento toma el ID del elemento actual.

### Eventos: cuándo arranca el workflow

El nodo `event` decide el arranque. Los ocho subtipos:

- **Manual:** pulsas Ejecutar workflow. Si el archivo aún usa `type: start`,
  el plugin lo trata como manual y el panel Details ofrece **Migrar a evento**.
- **Al abrir la página (`page-open`):** se ejecuta **una vez por apertura**
  de la work page que lo referencia (dos pestañas son dos aperturas). Con
  modo seguro activo, la página y los workflows que ejecuta deben estar en
  carpetas de confianza. Las notas Markdown normales no se autoejecutan al
  abrirse: se ejecutan con su botón.
- **Al abrir una nota (`file-open`):** se ejecuta al abrir cualquier nota que
  encaje con `match`, que es obligatorio: una carpeta (`Notas` o `Notas/**`
  para todo lo que cuelga de ella), `Notas/*` (solo ese nivel), un glob
  (`Diario/*.md`) o una etiqueta (`tag:#reunion`). Se dispara una vez por
  nota y pestaña. Con modo seguro, la nota y el workflow deben estar en
  carpetas de confianza.
- **Al modificar una nota (`file-modify`):** se ejecuta cuando una nota
  Markdown que encaja con `match` (mismo formato que `file-open`) deja de
  cambiar durante `debounce`: por defecto `3s`; un número solo son segundos
  y también vale `1500ms`, `30s` o `2m` (de 1 s a 10 min). Mientras sigues
  escribiendo, la espera vuelve a empezar, así que se lanza una vez por
  ráfaga de cambios. Con modo seguro, nota y workflow deben ser de confianza.
- **Intervalo (`interval`):** se ejecuta cada `every`: un número
  solo son minutos y también vale `30m` o `2h` (mínimo 1 minuto, máximo
  24 h). La primera vez llega un periodo después de abrir Obsidian o de
  guardar el cambio.
- **Programado (`schedule`):** se ejecuta a la hora `time` (`HH:MM`, hora
  local) y, si indicas `days` (`mon`, `tue`, `wed`, `thu`, `fri`, `sat`,
  `sun`), solo esos días; sin `days`, todos. Una vez por minuto programado.
- **Personalizado (`custom`):** se lanza por nombre con el comando
  **Lanzar evento…**, que muestra un selector y, si el evento
  declara parámetros, un formulario. Los nombres son únicos en la bóveda;
  si uno se repite, el selector indica las rutas afectadas y permite seguir
  con los demás. Un evento custom sin workflow no entra en el registro.
- **Comando (`command`):** registra un comando en la paleta de Obsidian con
  el `name` indicado, en el grupo **Vault Engine**, y ejecuta el workflow al
  lanzarlo. El comando se retira al borrar o renombrar el workflow, y los
  nombres son únicos: si dos workflows piden el mismo, el segundo no se
  registra y el panel Details lo avisa. Cuenta como ejecución manual.

Un evento manual se declara así:

```yaml
type: event
id: inicio
event: manual
workflow: mi.workflow
value: ...
inputs: ...
```

Y uno que arranca al abrir su work page:

```yaml
type: event
id: abrir
event: page-open
workflow: mi.workflow
```

Y uno que arranca al abrir cualquier nota de una carpeta:

```yaml
type: event
id: al-abrir-nota
event: file-open
workflow: reuniones
match: "Reuniones/**"
```

Los disparos por cambios y por tiempo:

```yaml
type: event
id: al-guardar
event: file-modify
workflow: diario
match: "tag:#diario"
debounce: 3s
```

```yaml
type: event
id: cada-cuarto
event: interval
workflow: sincroniza
every: 15m
```

```yaml
type: event
id: resumen
event: schedule
workflow: resumen
time: "09:00"
days: [mon, tue, wed, thu, fri]
```

Uno que se lanza desde la paleta de comandos:

```yaml
type: event
id: desde-paleta
event: command
workflow: resumen-diario
name: resumen-diario
```

**Seguridad de los eventos automáticos.** `page-open`, `file-open`,
`file-modify`, `interval` y `schedule` se lanzan sin que pulses nada, así
que nunca escriben (ni crean notas con Templater, ni herramientas de
escritura) y respetan el modo seguro. Solo entran en el registro si el
evento tiene `workflow`: el panel Details avisa si falta, deja fijarlo para
todos los eventos a la vez en **General** y, al añadir un evento a un
workflow que ya tiene uno, lo copia. Los relojes se revisan cada 20 s
y se paran al cerrar Obsidian; lo que tocaba con Obsidian cerrado no se
recupera.

### Suscripciones: reacciones a archivos y páginas

El panel Details del workflow tiene una sección **Suscripciones**. Cada
suscripción reacciona a un evento del Vault sobre una referencia y ejecuta el
workflow o lanza un evento custom. Los eventos son `file-create`,
`file-modify`, `file-delete`, `file-rename`, `file-open` y `page-open`.

La referencia puede ser `file` (ruta exacta), `folder` (la carpeta y todo lo
que cuelga de ella), `zone` (`Privado` o `Público`) o `match` (el mismo filtro
de `file-open`: carpeta, glob o `tag:#etiqueta`). Se guardan dentro del propio
`.workflow`:

```json
"subscriptions": [
  {
    "event": "file-modify",
    "reference": { "kind": "folder", "value": "Notas" },
    "action": { "kind": "run" }
  }
]
```

La acción `run` ejecuta el workflow; si el workflow tiene varios eventos,
indica cuál con `"action": { "kind": "run", "event": "al-guardar" }`. La
acción `custom` lanza un evento por nombre (`"action": { "kind": "custom", "name": "limpieza" }`).

Los eventos `page-open`, `file-open` y `file-modify` del nodo Evento siguen
funcionando igual. El panel Details ofrece **Migrar a suscripción** para
pasarlos a este modelo cuando tú lo pidas; nada se migra solo.

**Sin bucles.** Las ráfagas de cambios se agrupan con `3s` de espera y los
cambios que escribe el propio workflow no vuelven a dispararlo durante unos
segundos. Una suscripción tampoco se dispara a sí misma mientras está en
curso. Con modo seguro, el archivo y el workflow deben estar en carpetas de
confianza.

En el selector de nodos cada subtipo aparece por su nombre
(**Evento · Intervalo**, **Evento · Programado**…): buscar «programado» o
`schedule` lo encuentra y lo crea ya configurado.

Como alternativa programática también puedes lanzar el evento desde la API
del plugin; no es lo habitual para uso diario.

### Parámetros (`inputs`)

El evento puede pedir datos cada vez que se ejecuta: texto, números o
sí/no, con valor por defecto y, según el tipo, mínimo/máximo u opciones.
Los usas como `{{input.nombre}}` dentro de los argumentos de un nodo, en el
valor de una condición o en una consulta. Antes de la primera consulta el
plugin comprueba nombres, tipos, rangos y opciones, y si algo falla te dice
qué parámetro es. Sin parámetros declarados, el workflow se ejecuta igual
que siempre.

En el panel Details del evento, **Parámetros (inputs)** es una lista
editable (botones **+** y papelera): cada elemento muestra, en filas
`Nombre | Valor`, el nombre, el tipo, el valor por defecto y las opciones
(separadas por comas en texto, `min..max` en número).
Cada cambio se valida igual que el YAML antes de guardarse.

### Condiciones

El nodo `if` admite `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `exists` y
`older-than-days` (esta última compara una fecha con un número de días).
En el panel Details puedes editar ruta, operador y valor; el valor se convierte
al tipo que toca (sí/no, números o texto) y acepta referencias
`{{input.nombre}}`.

### Tipo de la salida de una acción

El pin **Resultado** de una acción (`tool`) toma su tipo del contrato que
publica la API. Si la acción no lo publica, la salida es `Object`.

Puedes fijar el tipo a mano con `output`:

```yaml
type: tool
id: consulta
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
output: Array<Object>
```

Si el contrato describe un objeto, cada campo sale como un pin de salida
propio (`result.titulo`, `result.owner`…), con su tipo, para llevarlo
directo a otro nodo sin pasar por `data`. Los campos del sobre de Composio
(`data`, `success`, `successful`) no se repiten: el nodo ya tiene **Dato** y
**Éxito**.

### Variables compartidas

Un nodo de variable puede marcar **Compartida**. Entonces el valor no vive en
el workflow, sino en `variables.json` de la zona:

- `Público/Lógica/variables.json`
- `Privado/Lógica/variables.json`

El nombre puede llevar punto (`equipo.repo`) para agrupar. Leer funciona
siempre. Escribir pide el ajuste de escritura del plugin. Si el archivo no
existe, la zona no tiene variables. Un JSON roto da un aviso claro.

Si la respuesta real no encaja con el tipo, el nodo termina bien, guarda el
valor tal cual y Details muestra un **Aviso** en «Última ejecución».

En el panel Details, la fila **Salida** guarda ese tipo. Si el nodo ya se ha
ejecutado, aparece **Última salida** con el tipo deducido de la respuesta;
el botón lo guarda sin escribirlo. Los tipos válidos son `String`, `Number`,
`Boolean`, `Object`, `Array` y `Array<Tipo>`; otro valor da un error al
guardar.

### Llamadas entre workflows

En un nodo `call`, `workflow` es el identificador del flujo que se ejecuta y
`with` sus entradas, con valores literales o `"{{item.campo}}"`. `output`
elige qué salida sigue; sin `output` llegan todas por nombre. El flujo
llamado usa sus propias cuentas y solo herramientas de lectura, no publica
Bases y comparte el presupuesto de consultas con quien lo llama.

Para organizar: en la paleta, **Llamar workflow** ofrece solo los workflows
con identificador declarado bajo `Público/Lógica/` o `Privado/Lógica/`.

### Mostrar, publicar y avisar

- `print` presenta el dato dentro del workflow. Con `format: auto` elige
  texto, JSON, lista o tabla según el dato. Una tabla puede usar las mismas
  `columns` y `link` que un bloque de tabla; una lista acepta la plantilla
  `item`; para ordenar, `sort.path`, `sort.direction` (`asc`/`desc`) y
  `sort.as` (`text`/`number`/`date`).
- `return` registra el dato con `name` para otros workflows y paneles. Con
  `base`, asigna los campos de la lista a las columnas de la Base.
- `notice` muestra un aviso de Obsidian con `message`, o con el texto que
  llega por el pin **Mensaje**. El texto se pinta tal cual: el HTML y el
  Markdown no se interpretan. Solo aparece en ejecuciones manuales (botón,
  comando de la paleta, evento custom); en los eventos automáticos el texto
  queda en la traza del nodo y no interrumpe. El aviso no corta el flujo:
  sigue por la salida con el mismo texto.

## Panel Details y traza

Al abrir un workflow, su panel **Details** (Detalles) aparece en una pestaña del sidebar
derecho, sin abrir ventana nueva ni quitarte el foco. El panel sigue tu selección en los dos sentidos: al elegir un nodo en
el lienzo cambia a ese nodo, y al pulsarlo en la lista se marca la tarjeta.
Todo el panel es una tabla de dos columnas, como en Unreal: el nombre a la
izquierda, el valor a la derecha y **↩** en un carril propio; las listas
(`inputs`, `vars`, `args`, `with`, `base`, columnas) despliegan sus elementos
`Index [ 0 ]`, `Index [ 1 ]`… sangrados debajo. Sin nodo elegido muestra la
vista del workflow, con **Ejecutar workflow** arriba y, por este orden:
**General** (archivo, ruta y el identificador del workflow, que se guarda en
todos sus eventos y debe ser único en la bóveda), **Eventos** (qué dispara
cada uno, con aviso si le falta el identificador), **Salidas** (los `return`),
**Nodos** (plegada; cada nodo con su estado), **Última ejecución** y
**Conectar por nombre** (plegada). Al pasar a una
nota, la pestaña se pospone o se cierra; el ajuste **Mostrar los detalles con
el workflow** (Ajustes → General) lo desactiva, y si cierras la pestaña no
vuelve sola para ese workflow hasta que abras otro. También se abre con el
comando **Mostrar detalles del workflow**.

Con un nodo elegido, el orden es siempre el mismo: arriba, el tipo y el
nombre del nodo con **Volver al workflow**, **Ejecutar** (desde el evento
que llega al nodo) y **Borrar**, y el buscador de propiedades; después
**General** (Tipo, Etiqueta e Identificador), la configuración de la familia
(**Disparo**, **Llamada**, **Condición**, **Recorrido**, **Asignación**,
**Presentación** o **Publicación**), **Datos** (parámetros, variables,
argumentos, paginación, entradas, columnas, orden o campos de `base`, según
el nodo), **Conexiones** (cada una con su papelera), **Última ejecución**
—estado, duración, error, entrada y resultado por puerto; abierta solo si hay
algo que ver— y **Avanzado** (el YAML, plegado). El estado plegado se
recuerda por tipo de nodo. Cada fila muestra **↩** cuando el valor difiere
del valor por defecto, y los errores aparecen bajo el campo sin guardar nada.
En un nodo `call` verás además lo
que hizo cada workflow llamado, nodo a nodo. La traza vive en memoria: se
descarta al cerrar Obsidian o al cambiar de cuenta, y los valores sensibles
(token, contraseña, clave…) se muestran ocultos.

En un `.workflow` abierto, Deshacer y Rehacer incluyen las ediciones del
panel Details. Si el workflow no está abierto en el editor, el panel escribe
solo ese campo en el archivo; ejecutar, borrar el nodo y cambiar conexiones
necesitan el editor abierto.

## Dataview y Templater en workflows

Estos dos nodos implican a otros plugins de tu bóveda, y cada uno necesita
su permiso en Ajustes → Integraciones (ver [Panel y uso](../panel/usage.md)).
Sin permiso o sin el plugin, solo falla ese nodo, con un mensaje claro; el
resto del workflow se comporta igual.

### Consulta de Dataview

El nodo `dataview` lee tus notas con una consulta DQL (`LIST`, `TABLE`,
`TASK`…) y recorta las filas con `limit` (100 por defecto, hasta 2000). Una
`TABLE` entrega filas con las cabeceras como claves; una `LIST`, filas
sencillas con un valor; una `TASK`, tareas de primer nivel con su texto,
estado, ruta y fechas. Los enlaces y fechas llegan como texto para que
`print`, `if` y `return` los usen sin conversiones.

Puedes usar `{{input.nombre}}` dentro del texto de la consulta, y el campo
opcional `origin` fija la nota de referencia para rutas relativas (una
ruta, un wikilink o un parámetro); sin `origin` se usa la nota que lanza el
panel, o el propio `.workflow`. No se admite `{{item.*}}` dentro de la
consulta, porque una query devuelve varias filas. El panel Details deja editar
`query`, `limit` y `origin`, y el botón **Probar consulta** muestra una
vista previa con los valores por defecto del evento sin lanzar el workflow.

Ejemplo real: [Cobertura de herramientas](../../../../Público/Lógica/Dataview/Cobertura%20de%20herramientas/Cobertura%20de%20herramientas.workpage)
agrupa las fichas del catálogo por toolkit con `GROUP BY` y muestra el
resultado en una work page. Las salidas con varias filas de registros se
pintan como tabla; los arrays de escalares, como lista.

### Crear nota con Templater

El nodo `templater` crea una nota desde una plantilla de tu bóveda:
`template` (ruta), `folder` y `name` opcionales (admite
`{{item.titulo}}`-style placeholders), y `open` para abrir la nota creada.
Si la entrada es una lista crea una nota por elemento y devuelve las rutas;
si es un objeto, una sola. En el contenido y el nombre se sustituyen
`{{item.campo}}`, `{{input.nombre}}` y `{{data}}` (el JSON recibido), y
después Templater procesa su propio `<% … %>`. Los valores sustituidos
neutralizan `<%` para que la respuesta de una herramienta no se ejecute
como plantilla.

```yaml
type: templater
id: crear-nota
template: "Plantillas/Reunión.md"
folder: "Reuniones"
name: "{{item.titulo}}"
open: false
```

Ejemplo real: [Acta de reunión](../../../../Público/Lógica/Templater/Acta%20de%20reuni%C3%B3n/Acta%20de%20reuni%C3%B3n.workpage)
crea un acta desde su `Plantilla.md` y muestra la ruta creada.

## Lógica, work pages y paneles

Los workflows y work pages viven bajo **Lógica** (`Público/Lógica/` y
`Privado/Lógica/`), en la raíz de esa carpeta o en subcarpetas libres. Basta
un `.workflow` con `workflow:` en el nodo evento. Con la Project API key, los
comandos **Crear workflow en Lógica…** y **Crear work page en Lógica…**
eligen zona y carpeta opcional.

![Work page con el botón Ejecutar workflow y el estado de la última ejecución](../images/workflows/workpage.png)

Ejemplo canónico: [Repositories List](../../../../Público/Lógica/GitHub/Repositories%20List/Flujo.workflow)
lista tus repos de GitHub y los muestra en su work page. Ahí pueden ir
también la work page y, cuando haga falta persistir resultados, una Base
junto al workflow (`_datos/`).

### Work pages

La **work page** pide datos por **salida nombrada** del workflow (el nodo
`return`, por ejemplo `repositorios`); `print` no es el puente hacia la
página. Declara un identificador estable con `workflow` en el nodo de
evento. En `workflows` puedes indicar `event` para elegir el evento; si es
`page-open`, la página lo ejecuta al abrirse. El plugin genera sus filas
técnicas en `_datos/` y las excluye de Git en esta bóveda.

Comandos útiles: **Crear workflow en Lógica…** y **Crear work page en Lógica…**.

Al pulsar **Ejecutar workflow** en una work page, los eventos con
parámetros abren un formulario: los valores de `with` aparecen primero y el
resto se rellena con los predeterminados del evento. Lo que escribas se usa
solo en esa ejecución; `page-open` sigue tomando los valores del archivo.

### Paneles

Los paneles viven en `Paneles/`. Un bloque `type: view` usa el identificador
`workflow` para ejecutar desde cualquier nota y puede mostrar una salida
nombrada con `output`. Acepta `with: { dias: 60 }` para pasar parámetros, y
cada conjunto de valores guarda su propia ejecución en memoria. La Base solo
la publica la ejecución con valores predeterminados; añade `publish: true`
para publicar también desde un panel con parámetros. Si quieres filtros y
vistas nativas, indica por ejemplo `base: "Resultados.base#Repositorios"`:
el bloque incrusta esa Base y actualiza la vista al publicar. También puedes
usar `event` (o, si el archivo aún lo trae, `canvas` / `start`).

### Límites

Esta primera versión admite una entrada por nodo, varias salidas y hasta 50
consultas por ejecución, contando las de los workflows llamados. Una
llamada encadena hasta 3 workflows y las llamadas circulares se rechazan
antes de la primera consulta, con el camino completo en el mensaje
(«Llamada circular: a → b → a»). Usa `for` para recorrer datos y conserva el
grafo sin ciclos.

[Abrir Repositories List](../../../../Público/Lógica/GitHub/Repositories%20List/Repositories%20List.workpage) ·
[Abrir el workflow](../../../../Público/Lógica/GitHub/Repositories%20List/Flujo.workflow)
