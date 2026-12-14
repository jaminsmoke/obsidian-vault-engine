# Notas de release

Cuerpo publicado en cada release de GitHub.

## Sin publicar

## 0.8.107

- **Nodo Petición HTTP (P277).** El proveedor `http` trae su tarjeta y su nodo. Pide con `requestUrl` de Obsidian y devuelve estado, cabeceras y cuerpo (JSON si se puede). Tiene permiso propio y otro de escritura para `POST`, `PUT`, `PATCH`, `DELETE` y `PURGE`. Los errores dicen qué pasó: sin permiso, sin URL, cabeceras mal, fallo de red o estado 4xx.
- **Nodo Herramienta MCP (P278).** El proveedor `mcp` llama a `tools/call` por JSON-RPC. Los servidores (`nombre=url`) y los tokens (`nombre=token`) se escriben en Ajustes, nunca en el `.workflow`. Lee respuestas JSON o por eventos (SSE) y explica los fallos: sin servidores, servidor desconocido, sin herramienta o error del servidor.

## 0.8.106

- **Nodos propios por proveedor (P272).** Un proveedor declara sus nodos con lectura, pines, ejecución y campos. El núcleo tiene un solo tipo genérico que delega en el registro, así que un proveedor nuevo no toca la lectura, los pines ni el motor. La tarjeta usa el icono y el nombre del proveedor, y Details pinta los campos que este declara.

## 0.8.105

- **Carpeta real del proyecto (P273).** El Project Vault deja de colgar de una raíz sintética: el protocolo guarda `root` y las zonas viven en una carpeta de verdad. El explorador usa el colapso nativo y el archivo sigue en la raíz del vault.
- **Comando «Mudar proyecto a carpeta» (P274).** Mueve el contenido a una carpeta con su nombre, reescribe las rutas de los workflows y avisa antes de empezar.
- **«Deshacer mudanza del proyecto» y documentación (P275).** El comando inverso devuelve las entradas a la raíz, quita `root` y limpia el prefijo de los `.workflow`. La documentación y los ajustes de git, CI y hooks usan las rutas nuevas.
- **Estados de trackeo por zona (P276).** Cada zona dice **Sin trackear**, **Local** o **Remoto**, con el mismo texto en el árbol, el panel y los ajustes. Privado nunca llega a remoto: si el repositorio tiene remoto, sale un aviso sobre la carpeta privada. Tras la mudanza, el `.git` de la raíz del vault también se detecta.

## 0.8.104

- **Suscripciones a archivo y página (P266).** Un workflow se puede suscribir a una nota concreta desde el propio archivo, además de las suscripciones de carpeta y de zona. Los eventos automáticos mantienen su regla: no escriben ni ejecutan Templater.
- **Evento `command` y nodo `Notice` (P267).** Un workflow se dispara con un comando propio, y el nodo `Notice` deja un texto en pantalla. El controlador decide si muestra el aviso: en disparos automáticos no muestra nada y el texto queda en el nodo.
- **Salida tipada de las herramientas (P268).** Cada acción guarda su contrato de salida en la caché, y el nodo pinta un pin por campo (`result.campo`) con su tipo. Details muestra una fila «Salida» con botón **Última salida** para elegir el tipo, avisa si el contrato no cuadra con la salida declarada y respeta el `output:` escrito a mano. Los campos del sobre de Composio (`data`, `success`, `successful`) no se repiten como pines.
- **Proveedores de integración (P269).** Cada proveedor declara su familia, sus nodos y su disponibilidad. La paleta arma las categorías con el núcleo y las familias del registro; si falta la conexión o el plugin, el selector explica el motivo y no crea el nodo, y el nodo ya guardado conserva su YAML con un aviso.
- **Variables compartidas por zona (P271).** Los nodos **Set** y **Get** aceptan la marca **Compartida**: el valor vive en `variables.json` de la zona (`ObsidianVaultEngine/Público/Lógica/` o `ObsidianVaultEngine/Privado/Lógica/`) y no en el workflow. Leer funciona siempre; escribir pide el ajuste de escritura. El nombre admite punto para agrupar.

## 0.8.103

- **Familia Vault de solo lectura: navegación en cascada (P261).** Nueva familia `Vault` con nodos puros para recorrer `Project → Zone → Subvault → Folder → File`: `Get Project`, `Get Zones`, `Get Zone`, `Get Subvaults`, `Get Subvault`, `Get Root Folder`, `Get Files` (con filtro), `Get Folders`, `Get Parent Folder`, `Get Subvault`/`Get Zone` de un archivo y `Find File` / `Find Folder` por ruta. Respetan la regla de zona y solo resuelven rutas dentro del proyecto.
- **Lectura de archivos, Get Workflow y Run Workflow (P262).** `Read File` y `Get Frontmatter` leen el contenido y el frontmatter de una nota; `Get Workflows` y `Get Workflow` dan referencias `Workflow`. `call` pasa a **Ejecutar workflow** (`Run Workflow`) con un pin `Workflow` opcional, conservando el `type`, los campos y los límites de siempre.
- **Integraciones por proveedor (P263).** La paleta separa `Composio`, `Dataview` y `Templater` en categorías propias después del núcleo. Se conservan `type` y campos, así que los workflows existentes se leen y ejecutan igual; `Dataview Query` queda declarado como puro sin quitarle el flujo a los workflows existentes.
- **Nodo Composio dinámico (P264).** Selección de Toolkit y Tool, pines de entrada generados desde `input_parameters` (los opcionales se pueden promover desde Details), `Account` opcional por alias sin guardar secretos en el `.workflow`, nodo puro `Get Composio Account`, salida temporal `Object` con `Boolean` de éxito y aviso visual en las tools de escritura. Incluye una corrección posterior: leer archivos sin exigir el parser YAML y simplificar la selección de cuenta.
- **Familia Vault de escritura (P265).** `Create File`, `Set File`, `Append File`, `Set Frontmatter`, `Move File` y `Delete File`, con un **permiso propio** distinto del `allowWriteActions` de Composio, **sandbox estricto** a la raíz del proyecto y regla de zona. Los eventos automáticos pueden escribir dentro del sandbox. `Delete File` pide confirmación por defecto, con un bypass explícito.

## 0.8.102

- **Sistema de tipos de pin y cables de datos explícitos (P256).** Cada pin de dato tiene uno de 14 tipos más `Array<T>`, un color propio y una matriz de compatibilidad (con conversión implícita cuando el valor lo permite). Los cables de datos son aristas propias del `.workflow`, independientes del flujo, y cada nodo puede mostrar sus salidas y entradas de dato; el motor evalúa los nodos puros con caché.
- **Variables del workflow y nodos Get/Set tipados (P257).** Las variables se declaran en la sección **Variables** de **Details** y se guardan en el propio `.workflow` (compatibles con `event.vars`). El nodo puro `Get` lee una variable y `Set` la asigna con su tipo; un valor que no corresponde al tipo da un error claro.
- **Familia Datos, núcleo (P258).** Nueva familia `Datos` (`type: data`) con 19 nodos puros: comparar y lógica, `Make` / `Break` (incluido `Break Object`), objeto/JSON y conversión de tipos.
- **Resto de la familia Datos y salida defensiva (P259).** 33 nodos puros más de texto, listas, matemáticas y fechas. `Print` y `Return` aceptan cualquier tipo (`Any`) y lo muestran de forma segura: las referencias circulares salen como `[circular]`, los valores enormes o muy profundos se recortan y los no serializables se pasan a texto; nada se interpreta como HTML o Markdown, y un fallo al pintar muestra un aviso en lugar de romper la vista.
- **Familia Control (P260).** `If` acepta un pin `Boolean`. Nuevo `ForEach` explícito sobre una lista, con `Cuerpo` (una pasada por elemento, con `Elemento` e `Índice`) y `Completado`; el `for` anterior conserva su modo lote y los workflows existentes dan el mismo resultado. `Break` / `Continue` solo funcionan dentro de un `ForEach`. Se añaden `Switch` (un flujo por caso y `Otro`), `Sequence` (salidas en orden), `Delay` (hasta 60 000 ms, cancelable con el comando **Detener ejecución del workflow** o al cerrar el plugin) y `Try / Catch` (`Intentar`, `Error` con el mensaje y `Completado`). Los límites de ejecución siguen aplicándose dentro de bucles, con un tope de 10 000 pasos por ejecución. Textos en español e inglés.

## 0.8.101

- **Details: grid real de dos columnas (P255).** Cada fila es exactamente `Nombre | Valor`, sin la tercera columna fija de `↩`: el botón `↩` aparece dentro de la celda de valor, a la derecha, solo cuando el valor difiere del de por defecto. Se anulan los estilos nativos de botón de Obsidian que centraban los títulos de sección y convertían los valores clicables (Eventos, Salidas, Nodos) en botones grises centrados; títulos y nombres arrancan a la izquierda y todos los valores en la misma vertical. En paneles estrechos la vista de nodo ya no se desborda por la derecha (acciones `Volver` · `Ejecutar` · `Borrar` en una fila), y las notas y avisos ocupan todo el ancho en lugar de quedar encajonados en la columna de valor.

## 0.8.100

- **Details en rejilla estricta de dos columnas (P254).** Todo el panel pasa a una tabla `Nombre | Valor | ↩` como en Unreal: nombre a la izquierda, valor a la derecha con una divisoria continua y una columna propia para **↩** (que solo se ve cuando el valor difiere del de por defecto). Las filas «anchas» desaparecen, las secciones son barras planas y los controles tienen todos la misma altura. Las listas (`inputs`, `vars`, columnas) se despliegan como `Index [ 0 ]`, `Index [ 1 ]`… con sus campos en subfilas `Nombre | Valor`, y `args`, `with` y `base` pasan de YAML libre a pares `Clave | Valor` (el YAML sigue en Avanzado). **Orden canónico fijo:** en un nodo, banda superior (tipo, nombre, Volver · Ejecutar · Borrar y buscador) → General (Tipo, Etiqueta, Identificador) → configuración de la familia → Datos → Conexiones → Última ejecución (abierta solo si hay resultado o error) → Avanzado; en el workflow, General → Eventos → Salidas → Nodos → Última ejecución → Conectar por nombre, con un botón **Ejecutar workflow** arriba.

## 0.8.99

- **Panel Details estilo Unreal (P246–P250).** El antiguo inspector pasa a llamarse **Details** («Detalles») en el código, la interfaz, el CSS y la documentación; las pestañas y el ajuste anteriores se migran solos. Un kit de componentes propio (secciones plegables, filas con botón de restaurar el valor por defecto, controles tipados, listas, filtro y barra de herramientas) alimenta dos vistas nuevas. **Nodo:** cabecera con el color de la familia, `label` e `id` editables, secciones por familia (General, propiedades de la familia, Conexiones, Última ejecución, YAML avanzado), guardado directo al salir del campo o pulsar Enter, validación en línea y foco y desplazamiento conservados; desaparecen el botón «Guardar» y la barra de borrador. **Workflow sin selección:** General (el id `workflow` se cambia en un sitio y llega a todos los eventos, con comprobación de que no lo use otro workflow), Eventos con aviso si falta `workflow`, Salidas, Nodos (plegada y filtrable), Última ejecución y Conexiones. Además se corrigen casillas estiradas, la etiqueta de los días, el corte a una columna en paneles estrechos y varios textos ES/EN.
- **Módulo workflows reorganizado (P251–P253).** `engine/` se divide en `run/` (ejecución, valores, entradas, llamadas, trazas, publicación en Base) y `triggers/` (disparos automáticos, filtro `note-match`, guardas y política), y `controller.ts` queda como orquestador con los snapshots en `snapshots.ts`. Lo propio de cada familia de nodos (Evento y Llamada) y su validación viven en `kismet/nodes/families/<familia>/`. `panels/` pasa a `cards/`, `model.ts` a `api.ts` y `fixtures/` a `__fixtures__/`; los modales de creación salen de `lifecycle/commands.ts`. Se eliminan código y exports sin uso y `npm run knip` comprueba también los exports y tipos de `workflows/`. Sin cambios de comportamiento.

## 0.8.98

- **Familia Evento completa (P244).** Tres subtipos nuevos con su icono: **Al modificar una nota** (`file-modify`, con `match` y `debounce`, 3 s por defecto), **Intervalo** (`interval`, `every` de 1 min a 24 h) y **Programado** (`schedule`, hora `HH:MM` y días de la semana opcionales). Los disparos automáticos nunca escriben ni ejecutan Templater, respetan el modo seguro y solo se registran si el evento tiene `workflow`; un único reloj de 20 s se limpia al descargar el plugin. El inspector del evento edita los parámetros (`inputs`) en una tabla (nombre, tipo, valor por defecto y opciones o rango) y muestra los campos de cada subtipo. En el selector de nodos, cada subtipo aparece y se busca por su nombre («Evento · Intervalo»…) y se crea ya configurado.
- **Pines dentro del nodo en el editor Kismet (P245).** Los pines y puertos de ejecución y de datos quedan dentro del cuerpo del nodo, con la etiqueta separada del glifo. Dibujo, clic y extremos de los cables usan la misma geometría, y un test garantiza al menos 8 px de margen hasta el borde.

## 0.8.97

- **Documentación de workflows al día (P243).** La guía de workflows describe el editor propio de `.workflow`, el bloque `ve-workflow`, la lectura de `.canvas` antiguos sin editor ni inspector, el evento `file-open` con `match` (carpeta, glob o etiqueta) y sus cuatro subtipos, y los colores de familia. Los READMEs del código reflejan la nueva estructura.
- **Un contrato por tipo de nodo y una sola paleta (P242).** Cada familia (Evento, Llamada, Control, Variable y Salida) declara sus nodos en un único sitio con título, ayuda, icono, acento y YAML inicial, y el registro central los reúne. Los colores salen de una sola fuente: el editor, las tarjetas de panel y el color guardado en cada tarjeta nueva coinciden. **Corrección:** el evento «Al abrir una nota» (`file-open`) ya se dibuja con su icono y el acento rojo de Evento, en lugar del gris de reserva. Un test comprueba que todos los tipos de nodo y de evento tienen icono y acento. Se eliminan los textos sin uso «Inicio manual».
- **Grafo de nodos reorganizado bajo `kismet/` (P241).** El documento, los nodos, el editor (renderer y escena), la paleta y el inspector viven ahora en `workflows/kismet/`; el motor, el registro, los paneles y el ciclo de vida quedan fuera. Sin cambios de comportamiento ni ciclos entre carpetas.
- **Adiós al adaptador del Canvas nativo (P240).** Se elimina `workflows/canvas/`: los workflows solo se editan en el editor propio de `.workflow`. «Añadir nodo de workflow» actúa solo con un `.workflow` abierto y el inspector guarda sus cambios con la API pública del vault. Los `.canvas` antiguos se siguen leyendo y ejecutando, pero se abren en el Canvas de Obsidian sin inspector. El módulo expone una única puerta pública (`workflows/index.ts`) y deja de depender del plugin principal.

## 0.8.96

- **Paleta de comandos más limpia (P239).** Los títulos ya no repiten la marca tras el prefijo «Vault Engine Tools:» ni llevan artículos, y distinguen mejor cada destino: «Abrir herramientas de Composio» (antes «Abrir herramientas de Vault Engine»), «Abrir panel de control del Project Vault», «Abrir ajustes», «Abrir asistente de configuración de Composio», «Abrir registro de ejecuciones», «Inspeccionar workflow activo», «Conectar app con Composio…», y «Insertar bloque…» / «Lanzar evento…» con puntos suspensivos porque abren un selector. Los identificadores de los comandos no cambian, así que los atajos asignados se conservan. Un test vigila marca, artículos y duplicados en ES/EN.
- **Organizar documentos y Explorador sin recortes (P238).** El modal «Organizar documentos del Project Vault» es más ancho y muestra el nombre del archivo, una flecha y el destino completo en monoespaciada (con tooltip). Añade un contador «X de Y seleccionados» con «Seleccionar todo» / «Ninguno», y el botón principal se desactiva si no hay nada marcado. «Deshacer último lote» pasa a la izquierda, atenuado cuando no hay lote y con un tooltip que dice cuántos archivos devuelve. En el Explorador, si falta ancho se recorta antes la etiqueta de rol (con tooltip) que el nombre: «Documental» ya no queda en «Docume…».
- **Panel de control más cómodo (P237).** El modal es más ancho y alto (sin doble scroll) y en visores estrechos los ajustes apilan el botón bajo el texto. La barra lateral separa y rotula «Ámbitos» y «Secciones». En Reglas, el formulario se titula «Nueva regla», etiqueta tipo y nombre en rejilla y deja «Añadir regla» solo como botón principal. Herencia destaca el «Valor efectivo» y el botón activo lleva color e icono de marca. Avanzado muestra los botones con texto, una vista previa del protocolo con estilo y el estado real de la puerta de commit («Instalada» / «No instalada»), ofreciendo solo la acción que aplica. Salud abre con «X de Y comprobaciones correctas» y lleva «Organizar documentos» a un bloque «Herramientas» aparte.
- **Composio más claro en Ajustes (P236).** Si Composio no responde (por ejemplo, con una API key inválida), Herramientas deja de mostrar «Consultando apps y conexiones…» junto al error: enseña un aviso traducido con el detalle técnico atenuado, «Reintentar» y un acceso directo a Conexión. En Estado, cada fila del semáforo lleva a su sitio («Abrir Conexión», «Abrir Catálogo», «Asistente») en vez de un «Ajustes» genérico, y las utilidades (asistente, registro, copiar diagnóstico) van en su propia fila. En Conexión, los permisos recomendados de la clave se pliegan, la lupa del User ID pasa a un enlace con texto y las cuentas muestran un estado vacío claro (antes la fila quedaba en blanco sin clave). El asistente tiene barra de pasos y «Saltar» discreto a la derecha, y el registro de ejecuciones no destaca «Copiar» cuando está vacío.
- **Bóvedas, Seguridad y Plugins más claros (P235).** Ajustes → General → Bóvedas agrupa las subbóvedas bajo su zona (Público / Privado) con icono por tipo y ruta, y cada fila abre su panel de control: desaparece la columna de nueve botones «Abrir panel». El acceso de la Lógica privada se lee traducido («Acceso a lo público: Denegar») en vez de `deny`. En Seguridad y Catálogo, `format: image` y `confirm: false` se ven como código y el ejemplo de dominios ya no se corta. Plugins de Obsidian muestra el estado (Habilitado, Instalado, deshabilitado, No instalado) y «Dependencia» como badges.
- **Portada de Ajustes con marca (P234).** La pestaña abre con el isotipo de Vault Engine, el nombre, la versión y pills de estado en vivo (Project Vault y su salud, Composio y seguridad) que llevan a su página. Las secciones y subpáginas tienen icono y migas (`Vault Engine › Integraciones › Composio › Conexión`). Desaparecen las páginas casi vacías: la URL base de la API pasa a Composio → Conexión → Avanzado, «Abrir el inspector con el workflow» a General, y la portada de Composio pierde los botones que repetían sus enlaces. Los enlaces antiguos a Avanzado u Obsidian llevan a su nuevo sitio.

## 0.8.95

- **Puerta de commit con carpetas acentuadas (P229).** El script del gate lee los archivos staged con `git diff -z` y `core.quotePath=false`. Con la configuración por defecto de git, `ObsidianVaultEngine/Privado/Código/…` y `ObsidianVaultEngine/Privado/Lógica/…` llegaban escapados (`C\303\263digo`), no casaban con ninguna subbóveda y sus reglas de `vault.json` no bloqueaban el commit. El test de paridad fuerza ahora ese escape para que no vuelva a colarse.

## 0.8.94

- **Limpieza de vault-system (P226, P227).** Fuera el código muerto confirmado (funciones y tipos sin uso, el alias `wrapProjectMembers`, la migración `≤0.8.25` de los miembros de proyecto, claves i18n sin uso y 17 clases CSS `ve-vault-*` sin productor). El barrel `index.ts` pasa de 104 exports a la API de dominio que de verdad se consume, la integración con Obsidian sale por `host/index.ts` y desaparecen la fachada `user-rule-evaluation.ts` y los imports profundos desde fuera del módulo. Sin cambios visibles.
- **Utilidades y rutas compartidas (P230, P228).** Los mensajes de error pasan por `errorMessage()` y `noticeError()`, y el panel comparte inputs, etiquetas de ámbito y clases CSS. Las rutas se normalizan con `posix()` y las comprobaciones de subruta usan un único `isPathInside()` por segmentos completos (también en workflows y modo seguro), con tests para rutas de Windows.
- **Constantes únicas y puerta de commit alineada (P229).** Los defaults de reglas, timeouts, ruido, binarios y nombres de protocolo tienen una sola fuente, y el script de la puerta de commit los recibe inyectados con un test de paridad. Corrige tres derivas del gate: no reconocía `otf`, `mov`, `so` ni `dylib` como binarios, no encontraba las subbóvedas `Documental/Código/Lógica` (las reglas de `vault.json` no se aplicaban al commitear) y no excluía la carpeta de configuración del índice de enlaces. «Not a file» y «pending journal» se traducen.
- **Recorrido común de carpetas (P231).** Las reglas de líneas, Markdown y enlaces recorren la bóveda con un único `walkFolders()` y la misma política de ruido, tope y resultado parcial.
- **Panel de control por piezas (P232, P233).** El estado de borradores (cambios, pendiente de guardar, aviso al hacer pública una zona) vive en un módulo puro con tests, las acciones de guardar, redescubrir y copiar en otro y las filas de reglas en helpers propios (`control-panel.ts` baja de 707 a ~510 líneas y `renderPanelUserRules` de 314 a 20). `host/` se ordena en `panel/`, `explorer/` y `commit-gate/`, los problemas de contención se traducen en la presentación y no en el dominio, y el módulo sigue sin ciclos de importación. Sin cambios visibles.

## 0.8.93

- **Alcance de Composio ante fallos transitorios (P221).** La sonda degrada la clave a solo lectura solo ante un HTTP 403. Un error de red, un 429 o un 5xx deja el alcance sin determinar, no lo guarda como degradación y Conexión y Estado ofrecen reintentar sin pedir otra clave. El aviso de clave de solo lectura ya no promete el catálogo de apps, que sigue necesitando sesión.
- **Lint en Windows (P222).** `npm`, `pnpm` y `yarn` se lanzan por su shim `.cmd` sin activar un shell (`bun` sigue siendo un ejecutable). Si el proceso no arranca, el mensaje nombra el binario y la causa. «Confiar en esta carpeta» avisa de que también confía en notas y bloques, y en la raíz del proyecto el modo seguro explica por qué no puede ejecutarse.
- **Cifrado de SecretStorage (P223).** Si `@electron/remote` no está en el renderer, Windows y macOS dejan de mostrar el ámbar «Cifrado no confirmado»: el cifrado lo hace el proceso principal (DPAPI / Keychain). Linux sin poder leer el backend pasa a «no comprobable», distinto del aviso ámbar de `basic_text` o de `isEncryptionAvailable()` en falso.
- **Editor de workflows (P224).** Los subtítulos de nodo en tema claro pasan a texto oscuro legible. La etiqueta Evento queda en línea con su desplegable y el borde morado del lienzo solo destaca al enfocar con teclado. El inspector traduce las claves de campo y el botón Change de Conexión. El aviso de lienzo pasa de `wf.editor.webgl` a `wf.editor.canvasFailed` (Canvas 2D; `wf.editor.canvas` sigue siendo la etiqueta del grafo) y desaparece `webglUsingCanvas`.
- **Panel y renderer (P225).** En Reglas, la configuración del lint queda separada de los botones. Cancelar / Guardar queda anclado al fondo del visor, con separador, sin tapar el scroll. El hit-test del lienzo baja de N²·P visitas por frame (1e9 en 500 nodos) a una pasada por los pines. `control-panel.ts` delega el guardado y eslint queda sin los avisos de `setTimeout`, `setWarning` y `globalThis`.

## 0.8.92

- **Lint con confirmación y modo seguro (P216).** Ejecutar una regla `lintClean` ya no lanza el script a ciegas: la orden se resuelve por nombre y se pasa como argv sin shell, y salvo carpeta confiable o recordada el panel muestra el comando exacto, la carpeta y el texto del script antes de correrlo. En modo seguro, una carpeta no confiable queda bloqueada con aviso en vez de ejecutarse.
- **Claves Composio de solo lectura (P215).** Una clave acotada sin permisos de sesión ya no se rechaza al guardarla: se valida con una sola lectura y el alcance inferido (solo lectura, gestión de sesión o ejecución) se muestra en Conexión y Estado. Con alcance insuficiente, ejecutar herramientas o conectar cuentas se bloquea con un mensaje claro en vez de un «Invalid API key».
- **Enlaces mucho más rápidos (P217).** `linkCheck` deja de escanear la bóveda por cada enlace: construye un índice único por nombre, ruta y título, y lee los archivos por lotes cediendo el hilo a la interfaz. El resultado es el mismo y las bóvedas grandes dejan de congelar el panel al comprobar.
- **Estado honesto de SecretStorage (P220).** Si el almacén de secretos no cifra en el sistema actual (por ejemplo, Linux sin keyring), Estado lo dice en ámbar («SecretStorage sin cifrar») en vez de pintarlo en verde; cuando el cifrado no se puede confirmar se muestra como tal, y el diagnóstico incluye el backend concreto.
- **Limpieza y modularización (P219).** Fuera el código muerto confirmado (el huérfano `panel-content`, claves i18n sin uso, imports y constantes muertas), los literales de carpeta de configuración sustituidos por el `configDir` real de cada bóveda, y `knip` en CI para que no vuelva a aparecer. El núcleo puro de evaluación de reglas sale de `host/` a su propio módulo y el panel se parte por responsabilidades (lint, formulario de reglas, Avanzado), sin cambios visibles.
- **Editor de workflows en TypeScript (P218).** El lienzo de `.workflow` deja el C++/ImGui compilado a WASM (WebGL2, ~900 KB opacos en `main.js`) por un renderer en Canvas 2D dentro del propio plugin: mismos nodos, pines tipados, enlaces, zoom, paneo, selección en ambos sentidos con el inspector, traza de ejecución y errores, sin cargar binarios al arrancar y sin exigir GPU. `main.js` baja de ~1,8 MB a ~970 KB y el formato de los workflows no cambia.

## 0.8.91

- **Markdown limpio y puerta de commit (P214).** El catálogo de reglas crece con `markdownClean`, un subconjunto propio y sin dependencias para notas (espacios al final, tabuladores de sangría, exceso de líneas en blanco y encabezados sin espacio), evaluado como el resto en Salud y en su fila. Y las reglas ya pueden bloquear commits de verdad: desde Avanzado se instala optativamente la **puerta de commit**, que escribe un script standalone en la bóveda y un bloque marcado en tu hook `pre-commit` (sin pisar hooks ajenos ni un `core.hooksPath` alternativo); al commitear bloquea por líneas o lint en lo staged, avisa con enlaces rotos, y desinstalarla restaura el estado anterior. Sin Node, avisa y deja pasar.

## 0.8.90

- **Sidebar y visor en el panel de control (P213).** El dashboard deja la columna infinita de secciones plegables por un layout estilo Ajustes: a la izquierda, el árbol Proyecto → Zonas → SubVaults (con el contador de problemas de cada nodo) y, debajo, el menú de secciones del nodo elegido; a la derecha, el visor muestra **una sola sección cada vez** —Alertas, Detalles (por defecto al abrir, también en Zona en solo lectura), Salud, Reglas, Herencia o Avanzado— sin breadcrumb ni sección Contenido. El modal se ensancha a 920px y en pantallas estrechas el sidebar pasa a franja superior.

## 0.8.89

- **Descripciones por tipo y comodidad en Reglas (P212).** Al elegir el tipo en el alta de una regla aparece una descripción breve integrada que explica qué comprueba cada tipo (máx. líneas, lint del proyecto o enlaces), junto a etiquetas visibles en los campos de script. El formulario de alta se pliega cuando ya hay reglas, la meta de cada fila deja de repetir el tipo y el estado de fallo por enlaces se lee en una línea con el peor caso en el tooltip y en Salud.

## 0.8.88

- **Lint y enlaces como reglas personalizadas (P208).** El catálogo cerrado crece con dos tipos: `lintClean` para subbóvedas de código —delega en el script `lint` del `package.json` de la propia subbóveda (runner por lockfile: bun/pnpm/yarn/npm), cuenta errores y warnings contra tu máximo, y **solo se ejecuta al pulsar «Ejecutar lint»**, nunca al abrir el panel— y `linkCheck` para Documental y Lógica, que comprueba automáticamente wikilinks, enlaces markdown y referencias de workflows contra el índice de la bóveda, con ofensores origen → destino. La puerta de commit con hook y el markdownlint completo quedan diseñados en la ficha, para una tanda posterior si se aprueban.

## 0.8.87

- **Pasada visual del panel (P211).** Nueva jerarquía tipográfica y de color en todo el panel de control: títulos de sección más grandes, grupos en mayúsculas, valores técnicos (id, rutas, conteos) en mono y roles de color estrictos solo con variables del tema. Chips solo donde aportan estado (cabecera, efectivo, valores del sistema, bloqueo, Salud en columna) y fuera donde estorbaban (origen y Activa pasan a texto con icono). Detalles usa filas propias compactas, las reglas del sistema respiran a todo ancho, el modal se ensancha a 680px y el pie fijo ya no tapa el último contenido.

## 0.8.86

- **Detalles propios y Herencia solo con el acceso (P209).** El nombre deja de vivir en la cascada: Proyecto y SubVault estrenan una sección **Detalles** bajo Salud con su nombre editable y sus datos fijos (la Zona no la muestra), y **Herencia** queda reducida a lo que de verdad se hereda: el acceso a público, con su línea Proyecto → Zona → SubVault.
- **Una sola sección Reglas, con candados (P210).** Tus reglas personalizadas y las del sistema comparten sección en dos grupos («Tus reglas» y «Del sistema» con candado). Además, una regla tuya se puede **bloquear en un nivel**: desde abajo se ve bloqueada —sigue evaluándose, pero no se puede apagar ni estrechar— hasta que el nivel que la bloqueó la desbloquea.

## 0.8.85

- **Reglas fijas y Herencia con nombre propio (P205).** La antigua sección de reglas pasa a llamarse **Herencia** (título y acceso a público en cascada), y el panel estrena **Reglas fijas**: una fila por concepto del protocolo con su valor único y su porqué —repositorio remoto bloqueado en Privado y permitido en Público, nombres de zona, contención, privado fuera de la publicación, id del proyecto y tipo/zona de la subbóveda— en vez de frases sueltas.
- **Reglas personalizadas por ámbito (P206).** Nueva sección **Reglas** en cada panel, desde un catálogo cerrado (v1: máx. líneas por archivo, con su máximo configurable). Se definen en Proyecto, Zona o SubVault, se heredan hacia abajo visibles con su origen, y en un nivel inferior se pueden apagar o estrechar —nunca aflojar lo heredado—. Se guardan en el protocolo de cada ámbito y viajan con el pie fijo de cambios.
- **Evaluación en Salud (P207).** Las reglas personalizadas se comprueban al abrir el panel con un escaneo acotado del subárbol (salta ruido y binarios; si queda parcial se declara «sin comprobar del todo», nunca un OK falso): su estado se ve en Salud y en cada fila —Cumple, No cumple con los peores casos, o Apagada— compartiendo pasada entre ambas vistas.

## 0.8.84

- **Sin sección Protocolo (P203).** El panel reordena a Alertas → Salud → Reglas → Contenido y deja el JSON del protocolo, copiarlo y re-descubrir en una sección «Avanzado» cerrada por defecto al final. Los hechos fijos quedan en la cabecera (chips y meta) y donde importan.
- **Reglas en filas claras (P204).** Cada regla (Título y Acceso a público) se presenta como una fila a ancho completo con su línea de herencia Proyecto → Zona → Subbóveda: nodos definidos, heredados y ganador marcados, efectivo en vivo con chip de color semántico y fuente. Las etiquetas cambian por nivel (en Proyecto y Zona, el acceso es el valor *por defecto* para sus Lógica privadas) y las filas no aplicables se muestran atenuadas con su motivo.

## 0.8.83

- **Panel reordenado y titulado por nodo (P200).** El dashboard abre con Alertas, sigue con Salud, Protocolo, Reglas y Contenido, y cada sección se puede plegar conservando su estado al guardar o re-descubrir. El título del modal identifica el nodo y su ámbito («ObsidianVaultEngine · Proyecto», «Privado · Zona», «Lógica · Subbóveda»), y los datos del resumen pasan a una cabecera compacta.
- **Indicadores visuales claros (P201).** Chips de track, publicación, visibilidad, candado privado y número de problemas con los tintes del tema; Salud usa icono y palabra (Correcto / Pendiente / No aplica), las alertas se leen como callouts con título humano y el protocolo como hechos campo/valor con un único candado. Abrir, copiar y re-descubrir pasan a una barra de iconos, y el contenido a filas clicables con icono, tipo y zona.
- **Reglas cómodas y protegidas (P202).** `publicAccess` se elige con un control segmentado (Heredar o Sin definir · Denegar · Permitir) y aviso inline antes de Permitir. La cascada en vivo muestra el efectivo del borrador y su fuente con el nivel abierto destacado, un pie fijo resume los cambios y deshabilita Guardar sin ellos, y navegar o cerrar con cambios pide confirmación de descarte. Guardar o re-descubrir conserva scroll y secciones abiertas.

## 0.8.82

- **Problemas accionables y Salud en el panel (P199).** Cada problema de contención muestra su código, una explicación del arreglo y botones para abrir el protocolo o copiar la ruta; `zone_mismatch` se puede corregir en el `vault.json` con confirmación y sin mover carpetas. La nueva sección **Salud** comprueba la exclusión de Privado en `.gitignore`, la higiene de `app.json`, la estructura del esqueleto y los iconos de Iconic, cada una con su acción y respetando los consentimientos existentes.

## 0.8.81

- **La cascada de `publicAccess` manda en Lógica (P198).** El guardia de llamadas resuelve el permiso efectivo de la subbóveda que contiene el workflow (Project → Zona → SubVault, campo a campo) en vez de leer solo el valor propio. Sin definición sigue denegando, el override más específico gana en ambos sentidos y la Lógica se localiza por la ruta de origen, no por la primera del snapshot.

## 0.8.80

- **Reglas de zona y cascada visible (P197).** La zona ya puede fijar su `publicAccess` por defecto (`Heredar`, `Denegar` o `Permitir`) en `zoneRules`, sin tocar el resto del protocolo ni la otra zona. El panel añade una tabla campo × Project / Zona / SubVault con el valor efectivo y su fuente, deshabilita Guardar sin cambios, resume lo que va a cambiar y pide confirmación cuando el acceso efectivo pasa a Permitir.

## 0.8.79

- **Ajustes del dashboard del Vault System (P196).** La ruta del proyecto muestra `/` cuando la bóveda es la raíz, el resumen usa los nombres traducidos de tipo y zona en vez de `logica`/`private`, y la subbóveda muestra su nombre en lugar de duplicar «Ruta».

## 0.8.78

- **El panel de control es un dashboard navegable (P196).** Una sola ventana permite bajar de Project a Zona y a SubVault y volver por la ruta de migas, con datos reales del snapshot (id, ruta, git, publicación, subbóvedas visibles/totales y track). Los hechos de protocolo muestran su valor concreto con candado, y se puede abrir el protocolo del nodo, copiar su ruta o su JSON, ver una vista previa de solo lectura y **Re-descubrir** tras editar el archivo a mano. Guardar ya no cierra el panel: lo refresca en el sitio.

## 0.8.77

- **Deshacer tolera la reescritura de enlaces de Obsidian.** El diario guarda una huella del Markdown sin destinos de enlace y la recalcula al terminar el lote; un cambio causado por la actualización automática de enlaces ya no bloquea el deshacer, mientras que una edición real sigue siendo un conflicto. Las pestañas diferidas de workflow y work page se refrescan también con reintentos tras restaurar el layout.

## 0.8.76

- **Las pestañas diferidas recuperan su nombre.** Además de refrescar la cabecera al cargar y al restaurar el layout, las hojas de workflow y work page se cargan si Obsidian las dejó diferidas. Así una pestaña en segundo plano no se queda con `composio-workflow-editor` tras recargar el plugin.

## 0.8.75

- **Documentación sin el antiguo panel lateral.** La portada describe el panel donde vive ahora (Ajustes → Integraciones → Composio → Herramientas) y la sección «Conexiones (vista lateral)» pasa a «Conexiones y cuentas», con su ancla actualizada en Primeros pasos.

## 0.8.74

- **Pestañas con el nombre del archivo.** Las vistas de workflow y work page refrescan su título al terminar de cargar el archivo y al restaurar el layout, en vez de quedarse con el identificador técnico `composio-*`. El texto de respaldo de work page ya está traducido (es/en).

## 0.8.73

- **El organizador avisa antes de perder el deshacer.** Al mover un lote nuevo con otro sin deshacer, pide confirmación y dice cuántos archivos dejarán de poder volver. Deshacer ahora explica los archivos que ya estaban en su sitio, distingue conflictos reales y refresca el listado para no decir que no hay documentos cuando han vuelto a la raíz.

## 0.8.72

- **El organizador de documentos mira dentro de las carpetas.** Un interruptor «Incluir subcarpetas» recorre la bóveda y conserva la ruta bajo Documental, agrupada por carpeta de origen. Añade `.docx`, `.csv`, `.xlsx` e imágenes de documentación; sigue excluyendo código, ocultos, `node_modules` y las zonas ya organizadas. El aviso de lista vacía explica el alcance y las extensiones.

## 0.8.71

- **La higiene del explorador pide permiso.** Vault Engine ya no edita `.obsidian/app.json` por su cuenta: la primera vez con cambios pendientes pregunta si aplicar los filtros de ruido y «Detectar todas las extensiones de archivo», con «Ahora no» y «No volver a preguntar». La decisión se guarda y se puede cambiar en Ajustes → Bóvedas → Ajustes de Obsidian; el informe de inicialización detalla qué se tocó.

## 0.8.70

- **Retirada la dependencia temporal de prueba.** Excalidraw vuelve a no ser una integración recomendada; 0.8.69 solo sirvió para verificar la instalación asistida y el refresco de Integraciones.

## 0.8.69

- **Versión de prueba de la instalación asistida (P185/P187).** Añade Excalidraw como integración recomendada temporal para comprobar la descarga y habilitación desde GitHub y el refresco de la fila. Se retira en la siguiente versión.

## 0.8.68

- **Integraciones se actualiza al instalar (P187).** La página recalcula su estado con `update()` tras la instalación individual o el lote, así que las filas pasan a «Habilitado» sin cerrar Ajustes.
- **El ejemplo Acta de reunión funciona (P188).** Sus rutas apuntan ya a `ObsidianVaultEngine/Público/Lógica/…` y las actas se crean en `ObsidianVaultEngine/Privado/Lógica/Actas`; un test falla si un ejemplo referencia una plantilla inexistente.
- **El informe del init no miente sobre `.gitignore` (P189).** En una bóveda vacía avisa de que lo creó la propia inicialización, no de que ya estaba presente.
- **Sin aviso de Git cuando no hay repositorio (P190).** El recordatorio de archivos ya versionados solo aparece si la bóveda tiene Git.

## 0.8.67

- **Composio agrupa sus ajustes (P186).** Estado, Conexión, Catálogo y Herramientas pasan a subpáginas de Integraciones → Composio. Ajustes se queda en General, Integraciones, Seguridad y Avanzado; los enlaces antiguos (`status`, `connection`, `catalog`, `tools`) redirigen solos.

## 0.8.66

- **Bóvedas lee el estado al abrirse (P186).** La subpágina ya no se queda en «no es un Project Vault» si el plugin aún no había descubierto la bóveda; además, las rutas anidadas de `openSettingsSection` navegan de verdad.

## 0.8.65

- **Ajustes reorganizados (P186).** General gana la subpágina **Bóvedas** (proyecto, zonas, subbóvedas y avisos). Integraciones se divide en **Composio**, **Plugins de Obsidian** y **Obsidian**; el inspector de workflows sale de Avanzado.

## 0.8.64

- **Instalación asistida más clara (P185).** Antes de instalar nada se muestra la lista exacta de plugins, repos y versiones; al aceptar se descargan y habilitan solos. Si algo falla, el aviso dice qué plugin y por qué (descarga, habilitación o API interna).

## 0.8.63

- **Sin modales apilados (P184).** El panel de control del Project Vault y el registro de ejecuciones reutilizan su ventana: repetir el comando ya no abre copias.

## 0.8.62

- **Editing Toolbar sigue siendo dependencia (P183).** El aviso y la descripción aclaran que se usa para el menú de inserción y las acciones de edición de documentos.

## 0.8.61

- **Limpieza real de la Organization API key (P182).** 0.8.60 quitó los campos de los valores por defecto, pero `Object.assign` aún los copiaba del `data.json`; ahora se borran del objeto cargado y el guardado los elimina.

## 0.8.60

- **Sin restos de la Organization API key (P182).** `data.json` ya no guarda `orgApiKey`, `orgApiKeyEncrypted` ni `orgApiKeySecretId`; si vienen de una instalación anterior, se limpian al cargar.

## 0.8.59

- **Clave inválida al insertar un marco (P180).** El aviso explica el problema y ofrece abrir Ajustes → Conexión o insertar un bloque vacío para seguir editando sin catálogo.

## 0.8.58

- **Reinicializar el Project Vault ya no trunca el informe (P178).** El informe se muestra con saltos de línea y desplazamiento; si no cambió nada, el aviso dice que ya era un Project Vault y que no se tocó nada.

## 0.8.57

- **Ruta final y carpeta explicada al crear (P177).** Los diálogos de workflow y work page muestran dónde se guardará el archivo; la carpeta prerrellenada se explica y se puede vaciar con un clic.

## 0.8.56

- **Cambiar de idioma ya no deja la página General en blanco (P176).** La página se reevalúa en su sitio, con los textos en el idioma nuevo.

## 0.8.55

- **Dataview y Templater en el registro de ejecuciones (P175).** Los nodos locales de un workflow aparecen con su tipo y estado ok/error; el texto copiado sigue sin consultas ni rutas.

## 0.8.54

- **El User ID ya no se presenta como proyecto (P174).** En Herramientas la línea superior dice «User ID de Composio», con un tooltip que aclara que no es el Project Vault ni un proyecto de Composio.

## 0.8.53

- **Vista previa del nombre del workflow (P173).** El diálogo de creación muestra el nombre de archivo final mientras escribes y avisa si se normalizan acentos, espacios o símbolos.

## 0.8.52

- **Nombres de zona fijos (P172).** Un `zones` distinto de `Privado`/`Público` se normaliza al descubrir y aparece como problema de contención, en vez de aplicarse a medias.

## 0.8.51

- **Aviso en la etiqueta de la subbóveda con problemas.** El árbol muestra un ⚠ en las subbóvedas con problemas de contención; al pasar el ratón explica el motivo.

## 0.8.50

- **Avisos de contención de zonas (P171).** El descubrimiento guarda los problemas (subbóveda pública bajo la zona privada, zona que no coincide con la carpeta, ruta fuera de zona), el panel de control los lista y al cargar la bóveda se anuncia cuántos hay.

## 0.8.49

- **Panel del Project Vault más fácil de abrir (P170).** Además del engranaje del árbol, «Abrir panel de control» está en el menú contextual de zonas y subbóvedas y hay un comando para el nivel de proyecto.

## 0.8.48

- **Idioma coherente (P169).** Las plantillas de workflow generan sus etiquetas en el idioma activo y el motor acepta `yes` además de `sí`/`si`, así que los workflows creados en inglés siguen siendo válidos. Los fallos de ejecución conocidos (clave inválida, cuenta sin conectar) se explican traducidos y conservan el texto original.

## 0.8.47

- **Nombres de producto sin Composio (P168).** «Insertar bloque», «Lanzar un evento», «Abrir ajustes de Vault Engine» y «Ver el registro de ejecuciones»; la integración Composio (clave, conexión, panel, errores) mantiene su nombre. El resto de textos usa «bloque» en vez de «marco». La valla `composio` se queda como formato.

## 0.8.46

- **Estado de Integraciones al instalar (P167).** Tras instalar un plugin recomendado, Ajustes → Integraciones se repinta y muestra el estado y el interruptor de consentimiento sin reabrir.

## 0.8.45

- **Modo seguro en bloques de acción (P166).** Fuera de las carpetas de confianza, `button`, `actions` y `form` muestran «Cargar» y no resuelven la herramienta hasta pulsarlo.

## 0.8.44

- **Errores de YAML en bloques (P165).** Un bloque con YAML inválido o que no sea un objeto muestra el motivo del parser; «sin `tool`» queda para configuraciones válidas sin herramienta.

## 0.8.43

- **Creación de workflows (P164).** El formulario muestra errores de nombre, carpeta o duplicados antes de elegir plantilla. Las rutas de workflows y work pages rechazan segmentos relativos y rutas absolutas.

## 0.8.42

- **Organizar documentos del Project Vault (P162).** Vista previa de documentos visibles de la raíz, destino privado por defecto, selección y deshacer del último lote con comprobación de conflictos y cambios.

## 0.8.41

- **Project Vault con contenido existente (P161).** La inicialización también se ofrece en carpetas con archivos; explica que no mueve nada e informa de los archivos fuera de las zonas, excluyendo ruido técnico.

## 0.8.40

- **Exclusión de la zona privada en Git (P160).** La inicialización completa el `.gitignore` existente sin borrar sus reglas y ofrece añadir la exclusión en proyectos Git ya inicializados. Los archivos ya versionados siguen en Git y deben revisarse antes de publicar.

## 0.8.39

- **Inicialización recuperable del Project Vault (P159).** Se conservan los archivos existentes, incluidos los ocultos; los fallos parciales se detallan y permiten reintentar. Si ya existe `.gitignore`, revisa manualmente que excluya `Privado` y los archivos ya versionados antes de publicar.

## 0.8.38

- **Consentimiento de Templater (P163).** Los workflows respetan el permiso configurado en Ajustes → Integraciones. Se migra el consentimiento antiguo sin volver a activar un permiso retirado.

## 0.8.37

- **Layout de carpetas Vault System (P156–P157).** El módulo queda en `model/`, `protocol/`, `scaffold/` e `hygiene/` (más `host/` y `git/`); un solo barrel público, sin cambiar comportamiento.

## 0.8.36

- **Lógica plana sin Workspaces.** Los workflows y work pages viven bajo `ObsidianVaultEngine/Público/Lógica` y `ObsidianVaultEngine/Privado/Lógica` (sin `workspace.json` ni módulo Workspaces). Runtime en `modules/workflows` y `modules/workpages`; creación e índice en Vault System.

## 0.8.35

- **Evento file-open (P155).** Nodo de evento que corre al abrir una nota según `match` (ruta, glob o `tag:#`). Una vez por vista; sin escritura ni Templater automáticos.

## 0.8.34

- **Plantillas al crear workflows (P152–P154).** Al añadir un `.workflow` se elige plantilla: en blanco, listado de lectura, condición con dos ramas o evento con salida.

## 0.8.33

- **Escritura en workflows (P118).** Con el ajuste activo, las tools de escritura aparecen marcadas «escribe»; solo corren desde un evento manual tras confirmar la ejecución. `page-open` las rechaza.

## 0.8.32

- **Puertos tipados y diagnósticos (P105).** Los `call` con salida nombrada emiten pin de lista; un rechazo de conexión nombra nodo, puerto y tipo.

## 0.8.31

- **Contrato del destino en nodos call (P114).** El inspector muestra entradas/salidas del workflow llamado y valida `with`/`output` antes de guardar; si el destino falta, se explica y se conserva la referencia.

## 0.8.30

- **Paleta única de colores de nodos (P117).** Familia (Canvas) y tipo (acento del editor) salen de `node-palette.ts`; el header wasm queda verificado contra esa tabla.

## 0.8.29

- **Búsqueda global en la paleta de nodos (P116).** El primer paso lista familias y tipos; escribir encuentra un nodo sin recorrer la familia. Cancelar un paso vuelve al anterior.

## 0.8.28

- **Sin cascada al colapsar zonas (P151).** Expandir/colapsar Privado/Público ya no dispara repaint estructural; si Obsidian quita el root, se restaura en el mismo tick.

## 0.8.27

- **Project root sticky (P150).** Si Obsidian poda el root sintético, se vuelve a pintar: la eliminación ya no se ignora, el schedule reintenta bajo candado y al soltar se comprueba que el root siga vivo.

## 0.8.26

- **Project root sin reparent (P149).** Las carpetas del primer nivel ya no se meten bajo el root sintético; el colapso oculta hermanos y el Project deja de desaparecer al expandir/colapsar.

## 0.8.25

- **Layout estable del árbol Project Vault (P148).** Rol, track y engranaje viven en un cluster trailing; el colapso del root sintético deja de dejar chips flotando.

## 0.8.24

- **Fence y notices centralizados (P147).** Constantes/regex de `ve-workflow` (+ lectura legacy) en un solo módulo; helpers `noticeMessage` / `noticeError` para avisos de producto.

## 0.8.23

- **Monolitos restantes (P146).** Catálogo i18n `settings.*` en dominio propio; tools-panel `connections` partido; chrome de UI fuera de `main`.

## 0.8.22

- **Settings de producto (P145).** `VaultEngineSettings` y `DEFAULT_SETTINGS` viven en `core/plugin-settings`; el client Composio los consume (alias deprecado `ComposioSettings`).

## 0.8.21

- **Tipos de frames sin marca Composio (P144).** `VeColumn` / `Frame*` / `BaseFrame` sustituyen los tipos `Composio*` de documentos y datos (el client API sigue siendo Composio).

## 0.8.20

- **Notices sin prefijo Composio (P143).** Los avisos de producto dejan el tono «Composio: …»; la clave pasa a `common.pluginNotice`. Queda Composio solo en textos de Connect / API.

## 0.8.19

- **Limpieza de código muerto (P142).** Se retira CSS del panel lateral antiguo y el alias `activateView`; `detachLegacyToolLeaves` se documenta y se conserva para workspaces viejos.

## 0.8.18

- **Superficie Vault Engine (P141).** Host `VaultEnginePlugin` / `VaultEngineSettingTab`; clases UI `ve-*`. View types y secretos legacy `composio-*` se conservan; fences `composio-workflow` y `ve-workflow` coexisten.

## 0.8.17

- **Partir main / settings / i18n (P140).** Registradores de Vault System y comandos fuera de `main`; Ajustes por páginas; catálogo `vs.*` en dominio i18n (mismas claves).

## 0.8.16

- **Prefijo CSS `ve-` en el árbol (P139).** Clases y attrs del Project Vault dejan el prefijo `composio-` (`ve-nav-*`, `ve-project-vault-*`, `data-ve-*`).

## 0.8.15

- **Refactor explorer Project Vault (P138).** `explorer.ts` se parte en dom / synthetic-root / paint / registro; estilos del árbol salen de frames a `vault-explorer.css`.

## 0.8.14

- **Árbol Project Vault estable (P137).** Se corta el bucle MutationObserver ↔ reparent al colapsar/expandir; candado de paint, filtro de mutaciones propias y un solo handler de colapso en el root sintético.

## 0.8.13

- **Inicializar Project Vault (P136).** En carpeta vacía (o casi) se ofrece crear un Project Vault; también hay comando «Inicializar Project Vault». Incluye scaffold con `.gitignore` que deja Privado fuera del remoto.

## 0.8.12

- **Privado fuera del remoto (P135).** El scaffold genera `.gitignore` con `Privado/**` sin excepciones; este repo deja de versionar `Privado/*/vault.json`.

## 0.8.11

- **Ajustes → General (P134).** Nueva sección con idioma del plugin: igual que Obsidian, o forzar español / inglés.

## 0.8.10

- **Chips Privado e i18n del árbol (P133).** Track opción B: Privado nunca `remote` (`data-track` estable); textos de rol/track localizados (es: proyecto, zona, git local, remoto).

## 0.8.9

- **Panel de control y reglas (P132).** Icono de engranaje en Project / Zone / Subvault abre un modal con protocolo fijo y reglas opcionales en cascada (gana lo más específico). La zona Privado nunca muestra chip `remote` (Git local OK, remoto prohibido).

## 0.8.8

- **Chips de trackeo (P131).** En el árbol Project Vault, `local` / `git` / `remote` van en chip con color de tema; las etiquetas de rol (project, zone, …) siguen planas.

## 0.8.7

- **Composio como integración (P130).** `core/composio` pasa a `integrations/others/composio/`; los adaptadores de plugins Obsidian quedan en `integrations/obsidian/`. El core se reserva a producto transversal.

## 0.8.6

- **Layout Herramientas (P129).** Se quita la caja anidada y el título duplicado; pestañas Todas/Conectadas y el buscador quedan fijos; solo scrollea la lista de apps.

## 0.8.5

- **Panel de tools en Ajustes (P127).** Conexiones y catálogo dejan el sidebar derecho y viven en Ajustes → Herramientas. Ribbon, barra de estado y el comando abren esa sección; se detachan leaves huérfanas del panel antiguo.

## 0.8.4

- **Ajustes por secciones (P126).** La pestaña de Ajustes pasa a un índice de páginas (Estado, Conexión, Catálogo, Seguridad, Workspaces, Integraciones, Avanzado, Herramientas). Se parte el cajón «Vista y marcos»; Herramientas queda como hueco para embeber el panel (P127).

## 0.8.3

- **Project Vault encapsula el árbol.** El root sintético agrupa zonas (`Privado`/`Público`) y también carpetas/ficheros de la raíz del vault; al colapsar se ocultan todos; al expandir comparten el mismo sangrado.

## 0.8.2

- **Árbol Project Vault (P128).** Cabecera sintética del Project Vault en el file explorer (sin reparentar carpetas reales) y etiquetas de rol/trackeo (project / zone / documental|codigo|logica + local|git|remote) en zonas y subbóvedas. Agents.md pasa a la raíz del vault; el Backlog apunta a ObsidianVaultEngine/Privado/Documental/Documentación/.../Fichas.

## 0.8.1

- **Nombre Community: Vault Engine Tools.** El listing archivado `composio-tools` sigue ocupando el nombre «Vault Engine», así que el manifiesto publica **Vault Engine Tools** con id `vault-engine` en el repo `obsidian-vault-engine`. El listing antiguo no se desarchiva.

## 0.8.0

- **Identidad Vault Engine (P125).** El `manifest.id` pasa de `composio-tools` a **`vault-engine`**. La view del panel es `vault-engine-view` (se sigue registrando el id legado). Migración de ajustes desde `composio-tools`. Repo y ficha Community se separan del listing archivado en 0.8.1.

## 0.7.48

- **Raíz del programa y docs en el Project Vault (P124).** El paquete npm (`package.json`, ESLint, TypeScript, esbuild, lockfile) pasa a `ObsidianVaultEngine/Público/Código/`; el manual público `docs/` a `ObsidianVaultEngine/Público/Documental/docs/`. La raíz del repo sigue siendo la bóveda/git (artefactos `main.js`/`styles.css`, `manifest.json`, README, `.github`). `ObsidianVaultEngine/Privado/Código` queda como sandbox local. CI, hooks y CONTRIBUTING usan `ObsidianVaultEngine/Público/Código` como cwd.

## 0.7.47

- **Iconos de subbóveda con Iconic (P123).** Integración opcional: al detectar Project Vault y con consentimiento, Vault Engine aplica iconos Lucide a `Público`/`Privado`, Documental · Código · Lógica y Workspaces vía [Iconic](https://github.com/gfxholo/iconic) (`iconic`). Iconize (`obsidian-icon-folder`) quedó fuera por fin de mantenimiento. Sin opt-in o sin plugin, cero cambios.

## 0.7.46

- **Explorador del Project Vault (P122 + higiene).** Al detectar Project Vault se activa «Detect all file extensions» (`showUnsupportedFiles`) para listar `.ts`, `.css` y el resto de archivos en Código y demás subbóvedas. También se aseguran filtros de ruido (`node_modules`, `.git`, …) y se limpian unresolved de esos orígenes para que un repo abierto como bóveda no se llene de enlaces rotos de dependencias.

## 0.7.45

- **Vault System (P121).** El plugin reconoce un **Project Vault** en la raíz Obsidian (`project-vault.json` + subbóvedas tipadas). Primera separación `Público/` / `Privado/`; en cada lado Documental · Código · Lógica (carpetas + `vault.json`, no bóvedas Obsidian anidadas). La visibilidad del lado público sigue a git: sin repo solo Privado; con git local aparecen las públicas; con remoto se marcan como públicas en la nube. Contención y permiso del Logical privado → público (deny por defecto). Este repositorio migra a ese layout: código en `ObsidianVaultEngine/Público/Código/src/`, docs de vault en `ObsidianVaultEngine/Público/Documental/`, workspaces en `ObsidianVaultEngine/Público/Lógica/Workspaces/`; artefactos de release y `docs/` públicos siguen en la raíz.

## 0.7.44

- **Coherencia del nombre Vault Engine.** Se alinean las referencias que aún decían «Composio Tools» en guías de instalación, panel de Issues, README del motor WASM y fichas internas, con el nombre visible del manifiesto. El `id` sigue siendo `composio-tools`.

## 0.7.43

- **Renombre a Vault Engine.** El plugin pasa a llamarse **Vault Engine** (nombre visible e icono propio bóveda + núcleo): el producto ya es un motor de workflows sobre la bóveda —panel, bloques, workflows en Canvas, workspaces/workpages y DataView—, no solo herramientas de Composio. El `id` se mantiene en `composio-tools`, así que no hay que reinstalar ni se pierden ajustes ni descargas; los comandos y la ruta de instalación no cambian. La descripción del manifiesto pasa a presentarlo como workflow engine. Incluye también la revisión completa del manual público (portada, guías por secciones, lenguaje de usuario y capturas reales redactadas) y la limpieza de documentación interna que ya no se versiona.

## 0.7.42

- **Nodo base Unreal (P119 + P120).** Documentada y aplicada la meta del nodo: cabecera con banda, título y subtítulo `Familia · Contexto`; cuerpo = filas de pines (exec en chevron →, datos en círculo); relleno si hay cable y hueco si no; estado solo en el borde. Sin Ejecutar, Inspeccionar ni `nodeSummary` en el cuerpo del nodo del grafo. Regenerado el motor WASM.

## 0.7.16

- **Familias de nodos (P115).** Cinco familias: Evento, Llamada, Control, Variable y Salida. `tool`, `call`, `dataview` y `templater` comparten la familia Llamada y se eligen como destino en la paleta y en el inspector. Cambiar de destino reescribe el tipo de esa tarjeta y conserva su id, etiqueta y posición. Los tipos guardados y los workflows existentes no cambian.

## 0.7.15

- **Nombres y resúmenes de nodos más claros (P113).** La paleta distingue entre mostrar un dato dentro del workflow y publicar una salida con nombre. Las cabeceras muestran el formato, la salida, la variable, la acción del catálogo o el destino según el nodo. Los argumentos, valores y referencias de cuenta se consultan en el inspector.

## 0.7.14

- **Cabeceras alineadas (P112).** Todos los tipos de nodo comparten la misma altura de cabecera y la posición del icono, las líneas de texto y el divisor. Las líneas opcionales reservan su espacio y los textos largos siguen disponibles al pasar el puntero.

## 0.7.13

- **Inspector de workflows unificado (P111).** La pestaña derecha reúne el formulario, el YAML, las conexiones, la traza y los resultados. El grafo ocupa la vista central. Los cambios hechos desde el lateral se pueden deshacer y rehacer en el workflow abierto, y los borradores se conservan al cambiar de nodo o de archivo durante la sesión.

## 0.7.12

- **Disparadores en el grafo (P109).** La cabecera distingue los eventos manuales, al abrir una página y personalizados, y los inicios en formato legado. El selector de ejecución muestra el subtipo junto al título y añade el identificador cuando coinciden dos títulos del mismo subtipo.

## 0.7.11

- **Cabeceras por tipo de nodo (P108).** Los diez tipos del editor de workflows tienen una cabecera a todo el ancho, con color e icono propios y un degradado adaptado al tema. Los títulos personalizados conservan una indicación del tipo. Los títulos y resúmenes largos se recortan según el espacio disponible y se pueden consultar completos al pasar el puntero.

## 0.7.10

- **Cobertura de la interfaz (P98).** El resumen y el estado de los nodos se extrajeron a módulos puros con tests; se añadieron pruebas para el historial y la escena del editor. El inventario de cobertura documenta los tests nuevos y las exenciones DOM/WASM. Sin cambios de comportamiento.

## 0.7.9

- **Selección al reabrir (P95).** El editor recupera el nodo seleccionado en el inspector al cerrar y reabrir el lienzo. La selección sigue funcionando en ambos sentidos para `.workflow` y `.canvas`, y el inspector conserva el último resultado.

## 0.7.8

- **Verificaciones en vivo (P96).** Se comprobó en Obsidian el rechazo de un `if` inválido sin guardar, el asistente de configuración sin clave y la tarjeta de seguridad con sus cinco filas. Los colores de estado se revisaron con el tema comunitario Minimal en modo claro. Sin cambios de código.

## 0.7.7

- **Tarjetas de grafo (P102).** Los nodos muestran icono, título, resumen de configuración, puertos y estado. Los estados en curso, completado, vacío y error tienen color y texto propios; los textos largos se recortan con tooltip. El lienzo usa los colores del tema claro u oscuro de Obsidian y se actualiza al cambiarlo. Se corrigió la sincronización de nodos y pines, y el motor WASM se regeneró con Emscripten.

## 0.7.6

- **Variables del workflow (P104).** Nuevo nodo **Guardar variable** y declaración de variables con nombre, tipo y valor predeterminado en el evento. Los nodos leen `{{vars.nombre}}` en argumentos, condiciones y consultas. La traza muestra las variables asignadas con las claves sensibles ocultas; una variable no declarada o sin valor falla antes de llamar a Composio.

## 0.7.5

- **Documento compartido (P100).** El formato, la lectura del grafo y la reescritura de tarjetas viven en `workflows/document/`, separados del adaptador de Canvas y del editor WASM. El ejecutor, el registro, el inspector, las tarjetas y los paquetes usan ese módulo común. Sin cambios de comportamiento.

## 0.7.4

- **Catálogo local (P97).** Las fichas de `ObsidianVaultEngine/Público/Documental/Conexiones/` (antes bajo `Documentación/Desarrollo/Conexiones/`) dejan de versionarse y quedan como datos locales del vault; el plugin sigue leyéndolas en disco. Un clon nuevo arranca sin catálogo y puede recrearlo a mano; `docs/README.md` lo explica. Los tests generan sus propias fichas sintéticas.

## 0.7.3

- **Formularios para todos los nodos (P93).** El inspector del editor y el lateral comparten formularios para herramienta, `for`, `return`, `call`, Templater y `print`, además de evento, condición y Dataview. La herramienta permite elegir entre las tools de lectura y editar cuenta, argumentos y paginación. Cada campo se valida con el parser antes de guardar y la edición YAML sigue disponible para configuraciones avanzadas.

## 0.7.2

- **Desconectar nodos (P106).** El editor permite quitar una conexión desde el cable, el menú del nodo o la lista Conexiones del inspector. La línea de lista remite a su conexión de ejecución, las ramas de un `if` se eliminan por separado y los vínculos numéricos vuelven a su valor local. Deshacer y rehacer conservan el cambio.
- **Avance real en el grafo (P107).** El nodo que está esperando se resalta durante la ejecución, las aristas se iluminan al recorrerlas y el resultado aparece al terminar. Ya no hay una reproducción con pausas fijas y los controles se liberan en cuanto el motor acaba.

## 0.7.1

- **Traza de herramientas (P94).** La última ejecución guarda los argumentos resueltos de cada `tool`, incluidas las páginas, con las claves sensibles ocultas y los valores largos recortados. El inspector los muestra bajo `Argumentos`.
- **Trazas anidadas acotadas.** Un flujo llamado con más de 40 nodos muestra los primeros 40 y avisa `Se muestran N de M nodos.` sin cortar la ejecución.

## 0.7.0

- **Editor integrado en el `.workflow` (P103).** Abre el archivo en Obsidian para editar su grafo. Con el clic derecho puedes añadir, editar o eliminar nodos. Las conexiones de ejecución y de datos se distinguen en el lienzo, y el editor valida los puertos, los ciclos y las entradas de cada nodo.
- **Edición y ejecución en el mismo sitio.** Los cambios se guardan en el archivo. Puedes deshacerlos, rehacerlos y ejecutar el workflow desde la propia vista. La traza resalta la ruta recorrida y el resultado aparece junto al grafo.
- **Compatibilidad con los documentos existentes.** Se conserva el formato de los `.workflow`, incluidos sus metadatos. Los `.canvas` siguen abriéndose en Canvas. Si WebGL no está disponible, el editor ofrece abrir ese workflow en Canvas.
- **Comprobado en Obsidian 1.15.1.** El workflow de listado de GitHub se ejecutó con una conexión real de Composio y devolvió 51 repositorios en la prueba.

## 0.6.13

- **El inspector se abre con el workflow (P101).** Al abrir un `.workflow`, su pestaña aparece en el sidebar derecho, junto al panel de Composio, sin abrir ventana ni pestaña nueva y sin quitar el foco al grafo. Si el sidebar estaba plegado, se despliega.
- **Sigue la selección en los dos sentidos.** Elegir un nodo en el workflow cambia el panel a ese nodo; pulsarlo en la lista del panel marca la tarjeta en el workflow. Sin nodo elegido, el panel muestra la lista y el estado del workflow, y no elige uno por su cuenta.
- **Fuera de un workflow se cierra.** Al pasar a una nota, la pestaña del inspector desaparece. Si la cierras a mano, no vuelve sola para ese workflow. El ajuste **Abrir el inspector con el workflow** (Ajustes → Vista) desactiva la apertura automática.
- **Lenguaje.** Los textos de esta función hablan de workflow, no de Canvas: el comando, el estado vacío, el guardado y los errores del motor. Un `.workflow` es una extensión del plugin que hoy comparte forma con un `.canvas` y se irá separando poco a poco.

## 0.6.12

- **Canvas y resultados (P86, P87).** Las tarjetas distinguen los disparadores manuales, de apertura y personalizados. Las tablas tienen desplazamiento propio, encabezados fijos y paginación que conserva el foco del teclado.
- **Formularios e inspector (P88, P89).** Las etiquetas y los errores se asocian a sus campos. El editor de Dataview aprovecha el ancho lateral y evita repetir los valores editables.
- **Conexiones (P90).** El catálogo de cada app se carga en la vista al expandirla, admite búsqueda por nombre o identificador y muestra las herramientas por tandas.
- **Work pages (P91, P92).** El título, las acciones y los resultados aparecen antes de los detalles del archivo. Los workflows con entradas permiten corregir sus parámetros al ejecutarlos manualmente.

## 0.6.11

- **Detección de secretos (P85).** CI y la publicación revisan los archivos versionados con Gitleaks, redactan los valores detectados y bloquean la inclusión de datos locales de Obsidian y resultados de workflows.

## 0.6.10

- **Enlaces de la documentación de desarrollo (P84).** Las guías de integraciones y marcos enlazan al índice actual. La bóveda incluye una consulta reproducible para comprobar los enlaces.

## 0.6.9

- **Inspector de workflows (P83).** Los resultados se actualizan sin reconstruir el formulario que estás editando. Al cambiar de Canvas, una lectura anterior ya no reemplaza el workflow seleccionado. Los formularios de eventos, condiciones y Dataview viven en archivos separados.

## 0.6.8

- **Registro de workflows y eventos (P82).** Las búsquedas reutilizan un índice que se actualiza al cambiar archivos o manifiestos. Los eventos custom válidos siguen disponibles si otro nombre tiene un conflicto y el mensaje indica sus rutas.

## 0.6.7

- **Caché del catálogo (P81).** Las cargas manuales y silenciosas comparten la petición de la configuración vigente. Los cambios de conexión o filtro descartan las respuestas anteriores y la caché en disco conserva la identidad que la produjo.

## 0.6.6

- **Publicación de Bases (P80).** Las escrituras a la misma salida se publican en orden de llegada. Un cambio de cuenta durante la publicación restaura la generación válida. Las salidas distintas se pueden publicar en paralelo.

## 0.6.5

- **Aislamiento de ejecuciones (P79).** Los lanzamientos equivalentes esperan el mismo resultado final. Los paneles distinguen la nota origen y `page-open` recuerda cada apertura por separado.

## 0.6.4

- **Resultados de workflows en Canvas (P78).** Las tarjetas de los nodos muestran el estado y la salida de la ejecución del Canvas. Cada evento conserva su estado y los paneles usan el evento que resolvieron, incluidos los paneles con parámetros.

## 0.6.3

- **Modo seguro para `page-open` (P77).** La ejecución automática se limita a work pages. Con Modo seguro, la página y los workflows que ejecuta deben estar en carpetas de confianza. Los pasos de Templater requieren ejecutar el workflow desde el botón.

## 0.6.2

- **Eventos custom y comando de disparo (P75).** Un evento `custom` declara un `name` único y se lanza desde **Lanzar evento Composio**, con formulario de `inputs` (texto, número, booleano/opciones). También se puede invocar con `plugin.triggerEvent(name, params)`; tras ejecutar se emite `composio:event`. Un nombre duplicado o un evento sin `workflow` no entra en el registro.

## 0.6.1

- **Evento `page-open` (P74).** Una work page puede declarar un evento `page-open` y ejecutarlo una vez al abrirse, sin dobles disparos al re-renderizar. Al cerrar y reabrir la página vuelve a ejecutarse; si ya hay una ejecución activa no se lanza otra. El selector y el inspector ofrecen `manual` y `page-open`.

## 0.6.0

- **Familia `event` y evento manual (P72, P73).** El nodo `start` pasa a ser un evento `manual`; el parser sigue aceptando `type: start` y el inspector ofrece migrarlo. El motor, el controlador y el locator trabajan con el evento elegido, y el snapshot incluye `path#event`. La creación de nodos ya no ofrece `start`; el selector muestra **Evento manual**.

## 0.5.56

- **Editing Toolbar como dependencia (P70).** Editing Toolbar (`PKM-er/obsidian-editing-toolbar`) aparece en Integraciones como dependencia y se instala/habilita con el consentimiento. Se retira la barra propia de Composio, su ajuste y los comandos de formato; el target de inserción y los comandos `insert-frame*` se conservan. Composio inyecta un submenú **Composio** en la barra de Editing Toolbar con el comando genérico y los 9 tipos, y lo retira al desactivar el plugin o el consentimiento.

## 0.5.55

- **Barra de documento opcional y comandos por marco (P69).** Ajustes → Vista → **Barra de documento** permite ocultar la barra propia si usas otra toolbar. Se añaden 9 comandos `Insertar marco: …` (valor, campos, lista, tabla, gráfico, cronología, formulario, acciones, botón) que preseleccionan el tipo; si la tool no lo admite, avisan y ofrecen alternativas. Pensados para Editing Toolbar, QuickAdd, Commander o el toolbar móvil.

## 0.5.54

- **Crear notas con Templater (P66).** Nuevo nodo `templater`: lee una plantilla del vault, sustituye `{{item.*}}`, `{{input.*}}` y `{{data}}`, y crea una nota (o una por elemento) con Templater. `folder`, `name` y `open` son opcionales. Los valores sustituidos escapan `<%` para que una respuesta no se ejecute como plantilla. Requiere Templater habilitado y su opt-in; solo crea notas.

## 0.5.53

- **Dataview en formularios e inspector (P64, P65).** Un `select` de bloque `form` puede llenar sus opciones con `optionsFrom.dataview` (`query`, `valuePath`, `labelPath`, `limit`). El inspector del nodo `dataview` añade **Probar consulta**: ejecuta la DQL con los valores predeterminados del inicio y muestra una vista previa sin lanzar el workflow.

## 0.5.52

- **Tabla automática para salidas de registros (P62).** Las work pages, paneles y prints con `format: auto` pintan como tabla los arrays en los que todas las filas son objetos; los arrays de escalares siguen como lista. Mejora directamente el informe de cobertura de Dataview y la lista de repositorios. `format: table` y `format: list` siguen mandando.

## 0.5.51

- **Inspector y tareas de Dataview (P59, P60).** El inspector del nodo `dataview` permite editar `query`, `limit` y `origin` y guardar en la tarjeta, con la misma validación que el motor. El nodo acepta consultas `TASK` y aplana los grupos de Dataview a filas con `text`, `completed`, `path`, `line`, `tags`, `due` y `link`; el límite se aplica después de aplanar. Probado con una consulta `TASK GROUP BY path` en la bóveda.

## 0.5.50

- **Consultas de Dataview reutilizables (P57, P58).** `query` admite `{{input.*}}` dentro del texto, con los parámetros validados en el nodo de inicio. `origin` fija la nota que Dataview usa para `this` y las rutas relativas (`ruta`, wikilink o `{{input.*}}`); sin él se usa la nota del panel y, si no, el `.workflow`. Probado en la bóveda con dos orígenes distintos.

## 0.5.49

- **Nodo `dataview` para workflows (P53).** Consulta notas de la bóveda con DQL (`LIST` o `TABLE`), devuelve filas normalizadas y aplica un límite (100 por defecto, hasta 2000). Enlaces y fechas se entregan como texto; los errores de plugin, permiso o consulta se quedan en ese nodo. Requiere Dataview habilitado y su opt-in en Ajustes → Integraciones. Templater sigue aparcado; no se clona.

## 0.5.48

- **Instalación automática tras consentimiento (P54).** El modal de integraciones marca los plugins recomendados que faltan; al guardar, Composio los instala y habilita. `assistedInstall` queda activo por defecto y se puede desactivar para volver al flujo manual. La API interna se probó con Dataview 0.5.68 (instalado, habilitado y API disponible).

## 0.5.47

- **Instalación asistida experimental (P54).** Con el ajuste apagado por defecto, Ajustes → Integraciones puede instalar y habilitar Dataview/Templater tras una confirmación con repo y versión. Usa la API interna de Obsidian, valida el manifest y cae al enlace de Complementos si falla. No se instala nada automáticamente ni desde repos fuera de la allowlist.

## 0.5.46

- **Consentimiento de plugins opcionales (P52).** El plugin detecta Dataview y Templater, explica para qué los usaría y enlaza a su ficha de Complementos. El usuario decide; no se instala ni habilita nada automáticamente. Ajustes → **Integraciones**, comando *Revisar integraciones opcionales* y modal tras el onboarding. Los adaptadores reales quedan en P53.

## 0.5.45

- **Guía de Workflows en `docs/` (P51).** La guía de Canvas, workspaces y paneles sale del vault a `docs/workflows.md`; el vault conserva un stub para wikilinks. El catálogo de tools y `Marcos` siguen como referencia interna. Sin cambios de código.

## 0.5.44

- **Subniveles por dominio (P50).** `core/composio`, `core/data`, `core/security` y `core/runtime` se dividen en `execution/tools/settings`, `paths/format`, `keys/policy` y `cache/time`. En producto, `documents/insertion`, `frames/{base,entrypoints,shared}`, `packages/{manifest,lifecycle,ui}` y `workflows/ui/{card,inspector}`. Sin cambios de comportamiento; 582 tests, build y lint en verde.

## 0.5.43

- **Core por dominio (P49).** `core/api`, `core/payload` y `core/lib` desaparecen: quedan `core/composio`, `core/data`, `core/security`, `core/runtime` y `core/i18n`. La ejecución y el cliente viven juntos; datos, seguridad y runtime tienen carpeta propia. Sin cambios de comportamiento; 582 tests, build y lint en verde.

## 0.5.42

- **Base contextualizada (P48).** `api`, `payload`, `lib` e `i18n` pasan a `src/core/`; `plugin/` pasa a `src/host/`. La raíz de `src` queda con `core`, `host`, `modules`, `ui` y `main.ts`. Sin cambios de comportamiento; 582 tests, build y lint en verde.

## 0.5.41

- **Limpieza de duplicaciones (P47).** `isWriteTool` pasa a `lib/tool-kind`; la carga de bloques usa un único `loadCachedResult`; la caché de catálogo comparte mecánica para tools y toolkits; `formatScalar` gana `datetime` y `render/value` lo consume; los topes usan `clamp`. Sin cambios visibles; 582 tests, build y lint en verde.

## 0.5.40

- **Módulos Documents y Workspaces (P46).** `src/frames`, la barra de documento, el selector/inserción de marcos y el render inline pasan a `src/modules/documents`; `src/workspaces` pasa a `src/modules/workspaces`. La base compartida (`api`, `payload`, `lib`, `i18n`) queda fuera de `modules/`. Sin cambios de comportamiento; 575 tests, build y lint en verde.

## 0.5.39

- **Reorganización en torno a Workspaces (P45).** `src/workflows` desaparece: familias, paquetes, workflows y work pages pasan a `src/workspaces/{families,packages,workflows,workpages}`. La lógica de familia sale del manifiesto a su propio módulo y los fixtures quedan en `src/workspaces/fixtures`. Sin cambios de comportamiento; 575 tests, build y lint en verde.

## 0.5.38

- **Carga, caché y render cubiertos (P43–P44).** 9 tests hermanos nuevos para `frames/load`, `plugin/catalog-cache`, `plugin/inline-render`, paginación de tablas, ventanas de listas, coordenadas de gráficos, campos y validación de formularios. Total: 69 archivos, 571 casos. Pequeñas extracciones (`tableWindow`, `collectionWindow`, `lineCoordinates`, `barPercent`, `fieldDisplay`, `formFieldValue`) separan datos de DOM sin cambiar la interfaz.

## 0.5.37

- **Cobertura por capas (P39–P42).** 26 tests hermanos nuevos: base pura (`payload/`, `lib/`, `workflows/shared/`), motor y nodos, Canvas y workspaces, y lógica pura de UI/frames/plugin. Total: 60 archivos, 500 casos. Cada módulo acoplado a Obsidian queda con decisión anotada (test, hueco o exención) en la cobertura del vault. Sin cambios de comportamiento; `workspace/package` gana una extracción interna para poder probarse sin Obsidian.

## 0.5.36

- **Tests SourceSide y SourceMirror (P38).** Los 34 tests viven junto al módulo que cubren (`src/**/*.test.ts`), con fixtures en `src/workflows/fixtures/`; desaparece la carpeta `test/`. La política y el mapa de cobertura quedan documentados en el vault. Sin cambios de comportamiento del plugin; el build ahora typechequea también los tests.

## 0.5.35

- **Vista solo Conexiones (P36).** El leaf lateral ya no ejecuta ni inserta: muestra apps, cuentas y un listado informativo de tools. Ejecutar/insertar viven en la nota y en la document bar.
- **Document bar ampliada (P35).** Formato (tachado, resaltado, código…), listas, cita, bloque de código e indentación, además de Insertar marco Composio.
- **Política del catálogo (P37).** Las fichas del vault son opcionales (Dev). Lectura/Escritura por la API; badge «Documentada» si hay ficha.

## 0.5.34

- **OAuth Composio Connect (P11, investigación).** Verificación: registro dinámico admite `obsidian://…` y localhost; el token de Connect no sustituye la Project API key en REST v3.1 (MCP sí). Decisión: no-go de un modo OAuth sobre el cliente actual. Nota en el vault y sonda `scripts/oauth-connect-probe.mjs`.

## 0.5.33

- **Registro de ejecuciones en memoria (P17).** Buffer circular (200) con tool, origen (panel/bloque/inline/workflow), alias de cuenta y hora; sin args ni resultados. Comando *Ver el registro de ejecuciones* y botón en Ajustes; copiar omite rutas de notas. Se borra al cambiar de cuenta o de clave.

## 0.5.32

- **Estilos del semáforo y del asistente.** CSS de la tarjeta de seguridad y del modal de onboarding (faltaba en el paquete de 0.5.31).

## 0.5.31

- **Asistente de primera vez y tarjeta de seguridad (P8).** Modal por pasos (clave acotada → probar → conectar app → bloque de ejemplo); se abre sin clave si no se saltó; comando y botón en Ajustes. La tarjeta de estado muestra filas con semáforo (almacén, alcance, escritura, toolkits, URL base).
- **Docs públicas en `docs/` (P33/P34).** Uso, seguridad, comunidad, release notes e imágenes viven fuera del vault; el README apunta ahí.

## 0.5.30

- **Ajustes: tema y secciones (P12).** Colores de estado e insignias con variables del tema; grupos plegables (Avanzado cerrado por defecto, estado en `gruposPlegados`); iconos Lucide por fila.
- **Cuentas y Desconectar todo (P10).** Lista de cuentas del User ID actual en Ajustes (nombres ocultos hasta «Mostrar»); confirmación al cambiar User ID; «Desconectar todo» solo local (clave, sesiones y cachés), con enlace al panel de Composio para revocar.

## 0.5.29

- **Document bar (P32).** Barra en notas `.md` en edición: formato core + insertar marco Composio (suggester). Comando *Insertar marco Composio*.
- **Seguridad / higiene (P14, P13, P15).** Detalles de entorno local fuera de la docs pública; User IDs en modal (sin Notice con nombres); bun 1.4.0 fijo en CI, `bun audit` y Dependabot.

## 0.5.28

- **Ajustes sin barrel (P30).** La pestaña de ajustes vive en `ui/settings/tab.ts` (módulos helpers/definitions/status/connection); literales de Ajustes y diagnóstico traducidos.
- **Vista alineada con Obsidian (P31).** `ui/panel` pasa a `ui/view/` (entry `view/tab.ts`, sin barrel). i18n `view.*`, comando «Abrir vista de Composio», grupo «Vista y marcos». `VIEW_TYPE` y CSS `.composio-view` sin cambio. La carpeta vault `Paneles/` no se toca.

## 0.5.27

- **Interfaz en español e inglés.** Los textos del plugin siguen el idioma de Obsidian (`es` / `en`).
- **Payload y marcos.** El sobre de `execute` y las utilidades de datos viven en `src/payload/`; la UI del fence `composio` en `src/frames/` (docs: Marcos). El fence y las clases CSS `composio-block-*` no cambian.
- **Código más manejable.** `base.ts` y el panel partidos bajo el tope de líneas; higiene de `src/` (guards, límites, cachés, restos legado).
- **Documentación.** Vault alineado con Workspaces y Repositories List; revisión masiva de fichas y rutas.

## 0.5.26

- **Ejemplo GitHub Repositories List.** Sustituye `Workspaces/Ejemplo/` por `Workspaces/GitHub/Repositories List/` (workflow de listado + work page). La página consume la salida nombrada `repositorios` del nodo `return`; el `print` no es el puente a la página.

## 0.5.25

- **Work page desde el árbol.** El «+» del workspace ofrece Workflow o Work page. La work page nace como JSON mínimo (título, sin refs); el manifiesto solo fija `workpage` si falta el primario. Comando *Crear work page en el workspace activo…*.

## 0.5.24

- **«+» en el workspace.** Desde el explorador (y el comando *Crear workflow en el workspace activo…*) se añade un `.workflow` mínimo al paquete. No crea Base ni work page; el manifiesto solo cambia el primario si el archivo apuntado no existe. Los datos siguen en `.base` nativo cuando haga falta publicar.

## 0.5.23

- **Activación de Workspaces.** Ajuste *Usar Workspaces* (requiere Project API key): al activar crea `Workspaces/`; al desactivar deja la carpeta y deja de usarla como raíz (sin locator, publicación ni creación). Botón «+» en la raíz (family o workspace) y en cada family; mínimo de paquete = `workspace.json` + `Flujo.workflow`.

## 0.5.22

- **Workspace de ejemplo mínimo.** Se retiran los demos de GitHub bajo `Workspaces/`; queda `Workspaces/Ejemplo/` (`workspace.json` + `Flujo.workflow`). La UX de activación en Ajustes y «+» en el árbol sigue en backlog.

## 0.5.21

- **Etiqueta `workspace` en carpetas de paquete.** Se detecta el `workspace.json` recorriendo el árbol de `Workspaces/` y se repinta el explorador al expandir carpetas, para que cada workspace muestre su badge (además de `workspaces` y `family`).

## 0.5.20

- **Workspaces en el árbol.** La raíz `Workspaces/`, cada *family* y cada workspace muestran etiqueta en el explorador (`workspaces` / `family` / `workspace`). Comando **Crear workspace…**; archivos sueltos fuera de un paquete se ignoran.

## 0.5.19

- **Workspaces.** Los paquetes viven bajo `Workspaces/` (family opcional + carpeta con `workspace.json`). Locator y publicación de Base solo reconocen workspaces con manifiesto; los ejemplos migran desde `Workflows/`.

## 0.5.18

- **Work page dual.** Un `.workpage` puede ser JSON o Markdown (detección por contenido). El gemelo Markdown pasa a `Herramienta.v1-md.workpage` y muestra también bloques `composio` de tools para comparar con el protocolo JSON.

## 0.5.17

- **Work page V1.** El documento `.workpage` admite `header` (banner del vault), `sections` y `workflows`; la vista del plugin los pinta.
- **Gemelos de comparación:** JSON y Markdown bajo la misma extensión (ajustado en 0.5.18).

## 0.5.16

- **Work page (prototipo).** Nueva extensión `.workpage`: página de herramienta que lista workflows por identificador y reutiliza las tarjetas del panel para ejecutarlos.
- Ejemplo en `Workflows/GitHub/Repositorios sin actividad/Herramienta.workpage`.

## 0.5.15

- **`.workflow` se abre como Canvas.** La extensión se registra con la vista nativa `canvas` (mismo JSON de nodos y aristas), así que el grafo se ve y edita como antes. Se elimina el editor textarea provisional.

## 0.5.14

- **Extensión `.workflow`.** Los workflows del plugin usan un archivo propio con la misma estructura JSON de nodos y aristas que Canvas, más `composioWorkflowVersion`.
- **Registro en el plugin**: `registerExtensions` + lectura en locator/paneles/inspector (también `.canvas` en `Workflows/`).
- **Migración de ejemplos**: `Archivados/Flujo` y `Repositorios sin actividad/Flujo` pasan a `.workflow`. El Canvas nativo `Revisión de marcos.canvas` no se toca.
- Documentado en `Workflows en Canvas` y paneles.

## 0.5.13

- **Modo seguro de bloques.** Ajuste que, fuera de las carpetas de confianza, no ejecuta lecturas de bloques `composio` ni del código inline hasta pulsar «Cargar».
- **Carpetas de confianza** solo desde Ajustes (rutas del vault); una nota no puede declararse confiable a sí misma. Instalaciones nuevas lo activan; al migrar queda desactivado.
- **`confirm: false` ignorado** en escritura salvo el ajuste global «Permitir confirm: false en notas».
- **Imágenes externas** (`format: image`): con modo seguro, marcador por host hasta permitir el dominio en Ajustes o desde el propio bloque.

## 0.5.12

- **Cifrado débil en Linux (`basic_text`).** Se consulta `safeStorage.getSelectedStorageBackend()`; en Linux, `basic_text` muestra el distintivo ámbar «Cifrado débil» (y el aviso en «Almacén de las claves»). Windows/macOS siguen como cifrado legado fuerte. Un backend desconocido es aviso suave, no error.
- **Sin Organization API key.** Se quitan el campo, el descubrimiento de proyectos y `listProjects`/`x-org-api-key`. Al cargar se limpian restos en `data.json` y SecretStorage. El README ya no afirma nada no verificado sobre esa clave.

## 0.5.11

- **SecretStorage.** Las API keys se guardan en el almacén de secretos de Obsidian; `data.json` solo guarda el nombre del secreto.
- **Migración transparente** desde el cifrado legado (`projectApiKeyEncrypted`): al cargar se mueve a SecretStorage y se borra el campo antiguo.
- **`keyRevision`** alimenta el alcance de cuentas sin persistir secretos. Si SecretStorage no está, se avisa y se mantiene el cifrado legado.

## 0.5.10

- **Empty state de workflows.** Si un `print` (tabla o lista) termina con cero filas, muestra que no hay resultados con esos criterios y que la consulta terminó bien; ya no usa el ambiguo «Sin resultados».
- **Errores aparte**: si falla el nodo o un workflow llamado, la tarjeta muestra el mensaje de error (`llamar › …`) y no el empty state de lista vacía.

## 0.5.9

- **Claves de proyecto acotadas.** Ajustes recomienda una scoped Project API key con los cuatro permisos mínimos del plugin (Session management R/W, Session tool execution Write, Connected accounts Read, Tools Read) y abre Composio con «Crear clave acotada».
- **403 con permiso faltante**: si Composio indica el área (nombre o slug), el mensaje nombra qué permiso falta.
- **Alcance desconocido** en la tarjeta de estado cuando no hay forma de saber si la clave es total o acotada.
- Documentado en `Seguridad`: misma lista de permisos e IPs opcionales. Las claves con acceso total siguen admitidas.

## 0.5.8

- **Inspector de workflows**. El botón «Inspeccionar» de cada tarjeta (o el comando «Inspeccionar el workflow del Canvas activo») abre un panel con los ajustes del nodo, su última ejecución y el error si lo hubo.
- **Traza por nodo**: qué recibió y qué devolvió cada `tool`, `for`, `if` y `return`, con las salidas por puerto y el tiempo. Se recorta (20 elementos, profundidad 4 y 4 000 caracteres) y oculta con `••••` las claves con nombre sensible (`token`, `secret`, `password`, `authorization`, `api_key`).
- **Flujos llamados a la vista**: un nodo `call` enseña la traza de cada ejecución del subworkflow, nodo a nodo, y el error cuando falló.
- **Editar la condición desde el panel**: `path`, `op` y `value` del nodo `if`, con la misma validación que el Canvas y guardado en la tarjeta (con el Canvas abierto o cerrado) sin reformatear el resto del archivo.

## 0.5.7

- **Llamar a un workflow desde otro Canvas**. Nodo `call`: elige un flujo por su identificador (`workflow`), le pasa entradas con `with` y entrega la salida elegida con `output`. Después de un `for` llama una vez por elemento.
- **Presupuesto compartido**: las 50 consultas de una ejecución cuentan también las de los workflows llamados.
- **Sin ciclos silenciosos**: una llamada circular (A → B → A) o una cadena de más de 3 workflows se rechaza antes de la primera consulta, con el camino completo en el mensaje.
- **Errores con camino**: si falla un subworkflow, la tarjeta muestra dónde (`llamar › consulta: …`). El flujo llamado usa sus propias cuentas, exige herramientas de lectura y no publica Base.
- **Canvas de ejemplo**: `Workflows/GitHub/Archivados` llama al workflow de repositorios con `dias: 60` y deja los archivados.
- **La Base del panel ya no se queda cargando**: la copia oculta del panel no pinta su Base, así que desaparece el contenedor en carga permanente.

## 0.5.6

- **Workflows con parámetros**. El nodo de inicio declara `inputs` con tipo (`text`, `number` o `boolean`), valor predeterminado y, según el tipo, `min`/`max` u `options`.
- **Valores desde la nota**: un panel pasa los parámetros con `with: { dias: 60 }` y el workflow los usa con `{{input.dias}}` en los argumentos de una herramienta o en la condición.
- **Validación antes de consultar**: un parámetro desconocido, de tipo incorrecto o fuera de rango falla con el nombre del parámetro, sin llamar a Composio.
- **Una ejecución por panel**: dos paneles del mismo workflow con valores distintos no se pisan. La Base solo la publica la ejecución con los valores predeterminados, salvo que el panel use `publish: true`.
- **Repositorios sin actividad** declara `dias` (30 por defecto) y el panel de ejemplo de 90 días muestra su propio resultado sin tocar la Base.

## 0.5.5

- **Límites en el servidor**. «Toolkits permitidos» ya no es solo un filtro de la interfaz: la sesión de ejecución se crea en Composio con `toolkits.enable`, así que una tool de otra app se rechaza aunque se llame desde un bloque o desde otro plugin.
- **Escritura bloqueada de verdad**. Con «Permitir acciones de escritura» desactivado, la sesión bloquea las tools con `createHint`, `updateHint` o `destructiveHint`; con el permiso activo siguen pidiendo confirmación en el plugin.
- **Dos sesiones**: Conexiones mantiene una sesión sin límites para listar todas las apps, y la de ejecución se renueva sola al cambiar la lista de toolkits o el permiso de escritura.
- **Errores de política traducidos**: un rechazo por toolkit o por escritura explica qué ajuste hay que cambiar.

## 0.5.4

- **La clave se prueba al guardarla**. Tras guardar la Project API key, Ajustes consulta Composio y muestra el resultado en la misma fila: válida, sin permiso, límite de peticiones o error de red.
- **Mensajes accionables** para 401, 403, 429, 5xx y fallos de red, con el siguiente paso y sin incluir nunca la clave.
- **Formato comprobado antes de guardar**: se rechazan las claves vacías, truncadas o con espacios, y se avisa si parece una user key (`uak_…`) o una clave de otro tipo.
- **Se conserva la clave anterior** si Composio la rechaza (401 o 403); un fallo de red o de Composio no descarta la clave nueva.

## 0.5.3

- **URL base validada**. Solo se guardan direcciones `https://` sin usuario, contraseña, consulta ni fragmento. Si el host no es de Composio, Ajustes enseña el host completo y pide confirmación antes de guardarla.
- **El cliente no envía la clave** si `data.json` trae una URL base no válida, y la tarjeta de estado explica el motivo en lugar de decir «Plugin configurado».
- **Enlaces de conexión comprobados**: el Connect Link solo se abre si es `https://` de `composio.dev`; si no, se muestra el motivo y no se abre nada.

## 0.5.2

- **Workflows en carpetas propias**. El ejemplo de GitHub reúne `Flujo.canvas` y `Resultados.base` dentro de `Workflows/`, con su panel en `Paneles/`.
- **Salidas con nombre** mediante el nodo `return`. El panel puede referenciar un workflow por su identificador y mostrar una salida o la Base del paquete.
- **Resultados persistentes en Bases**. El flujo de repositorios genera las filas locales con las columnas elegidas. La vista del panel se actualiza al publicar y conserva la última ejecución correcta si falla una nueva.

## 0.5.1

- **Añadir nodo de workflow** desde el menú contextual del Canvas o la paleta de comandos. El selector agrupa los cinco tipos de nodo y ofrece las herramientas de lectura del catálogo.
- **Tarjetas identificables** por icono, categoría y color. Las etiquetas de entrada y salida resaltan las ramas **Sí** y **No** de los nodos de condición.
- **Inserción nativa** con identificadores únicos, guardado y deshacer. La paleta busca un hueco libre cerca del centro del Canvas.
- Código de workflows organizado por integración con Canvas, motor, nodos e interfaz. La compilación genera el CSS de instalación a partir de hojas por sección.

## 0.5.0

- **Workflows en el Canvas nativo de Obsidian**. Las conexiones entre tarjetas determinan el recorrido, y cada nodo muestra su estado en la ejecución.
- **Cinco tipos de nodo**: inicio manual, herramienta de lectura, `for` por elemento, `if` con ramas `sí` y `no`, y `print` con salida en texto, JSON, lista o tabla.
- **Repositorios sin actividad** es el primer workflow. Consulta todos los repositorios accesibles dentro del límite de paginación, separa los que llevan al menos 30 días sin push y ordena el resultado. El Canvas y el panel Markdown muestran la misma ejecución.

## 0.4.93

- **Inserción de bloques** desde el panel con ejemplos de la ficha en Windows y plantillas básicas en bóvedas sin catálogo. El selector respeta los tipos incompatibles.
- **Varias cuentas por app**: el panel muestra las del User ID activo, solicita una elección cuando hay varias y conserva la cuenta elegida en el bloque y en la ejecución.
- **Catálogo de la bóveda**: enlaces explícitos a las diez Bases, estados separados para fichas verificadas y ejemplos documentados, y datos ficticios en las respuestas y ejemplos compartidos.
- Esta versión incorpora el catálogo de Google Meet y sus seis herramientas verificadas que se documentaron en 0.4.92.

## 0.4.92

- **Google Meet conectado** con **25 tools en 6 familias** (Espacios 4, Miembros 6, Conferencias 6, Grabaciones 3, Transcripciones 4, Notas inteligentes 2): 18 de lectura y 7 de escritura.
- **6 verificadas** con un espacio propio: crear, leer, actualizar, listar miembros, listar conferencias y cerrar la conferencia activa. `GET_MEET` necesita el id sin el prefijo `spaces/`; con el prefijo completo la URL sale duplicada y devuelve 404.
- **19 parciales** por límites reales: la cuenta es personal y Meet no permite añadir miembros (5 tools, 403), y no hay ninguna conferencia grabada, así que Google no crea participantes, grabaciones, notas ni transcripciones (14 tools).
- El espacio de prueba no se puede borrar por API; queda sin conferencia activa y sin miembros. El panel queda en **1.769 herramientas**, **1.458 completadas** y **311 no probadas**, con 10 conexiones.

## 0.4.91

- **Google Slides conectado** con **8 tools en 3 familias** (Presentaciones 3, Diapositivas 3, Contenido 2): 4 de lectura y 4 de escritura.
- **Las 8 verificadas** con presentaciones propias: crear, leer, crear desde Markdown, copiar desde plantilla, leer una página, las dos variantes de miniatura y el batch que añade una diapositiva. Cada ficha lleva la respuesta real y su ejemplo.
- Limpieza: las tres presentaciones de prueba (creada, Markdown y copia) se borraron; **0 restos visibles**.
- El panel queda en **1.744 herramientas**, **1.452 completadas** y **292 no probadas**, con 9 conexiones.

## 0.4.90

- **Google Tasks conectado** con **18 tools en 3 familias** (Tareas 10, Listas 6, Utilidades 2): 5 de lectura y 13 de escritura.
- **Las 18 verificadas** con dos listas y varias tareas de prueba: insertar, leer, parchear, actualizar (completa y parcial), mover entre listas, borrado individual y en bloque, limpiar completadas, y batch. Cada ficha lleva la respuesta real y su ejemplo.
- Limpieza: las dos listas de prueba y todas sus tareas se borraron; la cuenta conserva solo su lista «Mis tareas».
- El panel queda en **1.736 herramientas**, **1.444 completadas** y **292 no probadas**, con 8 conexiones.

## 0.4.89

- **86 de las 105 tools de Google Drive verificadas** con una carpeta y archivos propios de texto, Doc, Hoja y Slides: archivos, carpetas, permisos, comentarios, propiedades, revisiones, exportación, cambios, etiquetas, canales y hojas. 41 de lectura y 45 de escritura, con la respuesta real y un ejemplo en cada ficha.
- Las **19 parciales** son límites de la cuenta o de la API: sin Workspace no se crean unidades compartidas (8 tools de drives), Drive no permite crear Forms por subida (2), `UPLOAD_FILE`/`RESUMABLE_UPLOAD`/`UPLOAD_UPDATE_FILE` exigen un `s3key` que Drive no devuelve (3), `LIST_LABEL_DEFINITIONS` necesita el scope de etiquetas, `GET_CHANGE` no recibe `changeId`, `MODIFY_FILE_LABELS` no tiene etiquetas y `EMPTY_TRASH` vaciaría la papelera real.
- Limpieza: carpeta, archivos, copias, permisos, comentarios y canales de prueba borrados; **0 restos visibles** y el panel sin cambios de conexión.
- El panel queda en **1.718 herramientas**, **1.426 completadas** y **292 no probadas**.

## 0.4.88

- **46 de las 50 tools de Google Calendar verificadas** con un calendario secundario y eventos propios: las 20 de lectura y 26 de escritura, incluidas recurrencia, instancias, mover entre calendarios, asistentes, batch, disponibilidad y canales de notificación. El panel lo deja en **Lectura 20 · Escritura 26 · No probadas 4**.
- Las 4 parciales son límites de Google, no del bloque: `LIST_BUILDINGS` y `LIST_CALENDAR_RESOURCES` exigen un dominio de Workspace, `CLEAR_CALENDAR` solo vacía el primario y el propietario no puede sacarse su calendario de la lista.
- **Google Drive conectado** con **105 tools en 12 familias** (Archivos 25, Otros 13, Unidades compartidas 12, Carpetas 10, Permisos 10, Comentarios 9, Hojas 8, Propiedades 6, Revisiones 5, Cambios 4, Apps 2, Exportación 1): 47 de lectura y 58 de escritura, todas en `parcial` hasta probarlas.
- Los ejemplos de Calendar se añaden con los argumentos ejecutados, igual que Docs y Sheets.
- Limpieza: eventos, copia y calendarios de prueba borrados; 0 calendarios visibles.
- El panel queda en **1.718 herramientas** y **7 conexiones**.

## 0.4.87

- **57 de las 58 tools de Google Sheets verificadas** contra una hoja con datos: las 22 de lectura y 35 de las 36 de escritura, incluidas valores y filtros por rango, dimensiones, formato condicional, validación, gráficos y el libro desde JSON. Solo queda `EXPORT_SHEET_AS_PDF`, porque Google redirige la exportación con el consentimiento gestionado.
- **Ejemplos reales en todas las fichas de Docs y Sheets**: un bloque `button` con los argumentos que se ejecutaron en la verificación, listo para copiar cambiando el id.
- **Google Calendar conectado** con **50 tools en 9 familias** (Eventos 16, Calendarios 8, ACL 7, Lista 7, Ajustes 4, Utilidades 3, Disponibilidad 2, Recursos 2, Canales 1): 22 de lectura y 28 de escritura, todas en `parcial` hasta probarlas.
- Limpieza: la hoja, el libro JSON, la carpeta y la copia se enviaron a la papelera; 0 archivos de prueba visibles.
- El panel queda en **1.613 herramientas** y **6 conexiones**.

## 0.4.86

- **Las 48 tools de Google Docs verificadas** contra un documento de prueba: las 9 de lectura y las 39 de escritura, incluidas tablas, imágenes dentro de celdas, encabezados y pies, pestañas, rangos con nombre, estilos y el cruce con Sheets. El panel las muestra en **Lectura 9 · Escritura 39**.
- **Google Sheets conectado** con su catálogo de **58 tools en 7 familias** (Hojas 14, Valores 12, Formato 8, Datos 7, Dimensiones 7, Drive 5, Gráficos 5): 22 de lectura y 36 de escritura, todas en `parcial` hasta probarlas.
- Detalles que costaron una pasada extra: la imagen en celda pide `table_cell_location` anidado, y la subida a Drive necesita el **md5** para obtener la URL firmada antes de enviar el `s3key`.
- Todo se probó con un documento, una hoja, una copia y un archivo temporales; los **7 archivos** creados se enviaron a la papelera y no se tocó nada real.
- El panel queda en **1.563 herramientas** y **5 conexiones**.

## 0.4.85

- **Google Docs conectado**: cuarta cuenta activa, con OAuth gestionado y los scopes `documents`, `drive` y perfil, así que las escrituras tienen permiso completo.
- **Catálogo de 48 tools en 10 familias**: Documentos 9, Tablas 10, Texto 7, Encabezados y pies 5, Drive 4, Estilo 4, Pestañas 3, Rangos 2, Imágenes 2 y Hojas de cálculo 2. **9 de lectura y 39 de escritura**, cada ficha con su formulario sintetizado del esquema, índice y `Catálogo.base`.
- El toolkit incluye también cuatro tools de Drive y dos de Sheets, que quedan fichadas en sus familias propias en vez de mezclarse con los documentos.
- El panel pasa a **1.505 herramientas y 4 conexiones**, con Google Docs en **No probadas 48** hasta ejecutarlas contra un documento de prueba.

## 0.4.84

- **61 de las 62 tools de Notion verificadas** contra el workspace real: las 29 de lectura y 32 de escritura, con la respuesta en cada ficha. Incluye el ciclo completo de bases de datos (crear, consultar, insertar, actualizar, upsert, cambiar esquema y propiedades) y de vistas (crear, editar, consultar y borrar), además de comentarios, bloques, markdown, duplicar, mover y archivos de una parte.
- **1 queda en parcial**: `NOTION_COMPLETE_FILE_UPLOAD` porque el plan gratuito de Notion no admite subidas multiparte. No es un fallo de permisos ni del bloque.
- Todo se probó en una página y una base temporales; al terminar se archivaron la página, la base, la copia y la vista, y no se tocó contenido real.
- El panel muestra Notion en **Lectura 29 · Escritura 32 · No probadas 1**.

## 0.4.83

- **Conectar una app la añade sola a la lista de Ajustes**: antes se conectaba pero sus tools no se cargaban si la lista de toolkits ya tenía otras apps. Notion se conectaba y no aparecía en el panel; ahora se añade el slug y se refresca la caché.
- **Catálogo de Notion**: 62 tools en 9 familias (Bloques 15, Bases de datos 14, Páginas 9, Vistas 8, Archivos 5, Comentarios 4, Usuarios 4, Complementos 2, Búsqueda 1), con ficha, formulario y familias indexadas. 29 de lectura y 33 de escritura, todas en `parcial` hasta ejecutarlas contra el workspace.

## 0.4.82

- **Conectar ya abre el navegador del sistema**: el Connect Link salía por `window.open`, que Obsidian trata como ventana emergente y bloquea, así que la autorización no llegaba a verse. Ahora se abre con el shell de Electron; en un entorno sin él se mantiene `window.open` como respaldo.
- Afecta a **Conectar** y **Añadir cuenta** del panel y al comando **Conectar una app con Composio**, que comparten el mismo flujo.

## 0.4.81

- **Insertar bloque también en fichas parciales**: una ficha documentada pero sin verificar ya ofrece su desplegable de bloques, con el aviso «Ficha sin verificar: el bloque puede fallar al ejecutarse». Antes solo se podía insertar desde fichas completadas.
- El panel solo deja de ofrecer el bloque cuando **no hay ficha**; ahí el aviso pasa a decir que falta documentarla.

## 0.4.80

- **El grupo «No soportadas» pasa a llamarse «No probadas»**: ahí caen las que tienen ficha en parcial y las deprecadas, no solo las que no existen. «No soportadas» daba a entender que no había nada que usar, y sí lo hay: están documentadas, solo que sin respuesta verificada.
- **El aviso de una tool sin ficha** ahora dice «sin documentar» en lugar de «no soportada», que es lo que realmente le falta.
- Lectura y Escritura siguen mostrando solo lo verificado, para que la etiqueta nueva no mezcle lo probado con lo pendiente.

## 0.4.79

- **El User ID de Composio ya se ve y se cambia desde Ajustes**: la fila muestra el valor actual («usuario-de-prueba»), explica que no es un login y permite editarlo con Guardar o Enter; al cambiarlo se crea una sesión nueva. El botón de lupa consulta `/connected_accounts` y dice qué User ID y qué cuentas hay conectadas, para no escribirlo a ciegas.
- **25 de las 34 escrituras de Gmail verificadas** con un caso controlado: etiqueta, correos a la propia cuenta, borrador y filtro temporal, más ajustes y send-as. Cada ficha lleva su respuesta real y su limitación.
- **9 quedan en parcial por permisos, no por el bloque**: crear/borrar filtros, los cuatro ajustes (IMAP, POP, idioma, vacaciones) y las dos de Send As devuelven 403 por falta de `gmail.settings.basic`; `UPDATE_CONTACT` exige un contacto guardado y la cuenta solo tiene «otros contactos».
- **Limpieza comprobada**: al terminar hay 0 mensajes, 0 borradores y 0 etiquetas de prueba; vacaciones, send-as, IMAP y POP siguen como estaban. Los borrados permanentes solo tocaron mensajes creados para la prueba.
- Catálogo Gmail: **53 completadas y 10 parciales**. El panel muestra 28 en Lectura, 25 en Escritura y 10 en No soportadas.

## 0.4.78

- **Conectar deja de ser un punto final**: una app conectada muestra sus cuentas activas y mantiene el botón **Añadir cuenta**, porque Composio admite varias cuentas por app (dos buzones de Gmail, por ejemplo). Antes la insignia «Conectada» escondía el botón y no había forma de añadir otra.
- **El panel cuenta cuentas, no solo apps**: pide `/connected_accounts` y pinta el correo de cada cuenta activa; la fila muestra «Conectada» o «2 cuentas» y el aviso de la ficha deja añadir otra sin salir del detalle.
- **28 de las 29 lecturas de Gmail verificadas** contra la cuenta real (`usuario-02@example.com`): cada ficha pasa a completado con la respuesta en un recuadro `Respuesta verificada`. La única parcial es `GMAIL_GET_FILTER`: la cuenta no tiene filtros y Gmail devuelve 404 `notFound`.
- Los bloques genéricos quedan probados con Gmail sin código por tool: `value` con el correo, `list` con 22 etiquetas, `table` con asunto, remitente y fecha, y `fields` con los contadores de INBOX. La colección se resuelve sin `path` con claves como `messages`, `labels`, `filter` o `connections`.
- Catálogo Gmail: **28 completadas y 35 parciales** (34 de escritura sin ejecutar y el 404 de filtros).

## 0.4.77

- **Las colecciones dejan de exigir un array en la raíz**: si el bloque `list`, `table`, `chart` o `timeline` no lleva `path`, se usa el propio array o **el primer array de la respuesta**, que es como envuelven las colecciones Gmail, Slack, Notion y casi cualquier API (`{messages: [...]}`, `{files: [...]}`). El mensaje de error ya no manda a revisar `path` cuando el problema era la forma.
- **Elementos legibles sin plantilla**: sin `item`, cada elemento se resume con sus tres primeros campos simples (`id: 18c · subject: Hola · unread: true`) en vez de volcar el JSON entero.
- **Corregido un fallo real del generador de bloques**: la tabla se sintetizaba con la clave `rows`, que el bloque no lee; ahora emite `columns` y ningún `path` inventado. Los bloques de colección tampoco asumen ya `path: items` ni `item: "{{name}}"`, que eran suposiciones de GitHub.
- **El panel agrupa por la familia de la ficha**, no solo por la heurística de slug: sirve para cualquier toolkit y es la clasificación que ya está escrita en el catálogo. La heurística queda de respaldo.
- El índice del catálogo lee el frontmatter del archivo cuando Obsidian todavía no lo ha indexado, así que una tanda de notas recién creadas no aparece a medias.
- Gmail se ve ya con sus 10 familias completas: Mensajes 13, Ajustes 11, Filtros y reenvío 10, Hilos 7, Etiquetas 7, Borradores 6, Contactos 4, Perfil 2, Historial 2 y Adjuntos 1.

## 0.4.76

- **Catálogo de Gmail completo**: 63 tools, 29 de lectura y 34 de escritura, repartidas en 10 familias (Mensajes 13, Ajustes 11, Filtros y reenvío 10, Hilos 7, Etiquetas 7, Borradores 6, Contactos 4, Perfil 2, Historial 2, Adjuntos 1), con su `Catálogo.base` y la nota de la conexión.
- Cada ficha lleva su bloque `form` con los argumentos obligatorios del esquema real y `user_id: me` cuando aplica; `GMAIL_WHO_AM_I` usa `button` porque no pide argumentos.
- **Todas en parcial**: la cuenta de Gmail no está conectada en Composio, así que ninguna respuesta se ha verificado. El panel las muestra en **No soportadas** hasta que se conecte y se prueben.
- El panel carga ya **1.395 tools** de dos toolkits (GitHub 1.332 y Gmail 63) y sigue separando por app, lectura, escritura y no soportadas.
- Los nombres de app sin metadatos se muestran capitalizados (`Gmail`) en vez del slug en crudo.

## 0.4.75

- **El catálogo y el panel ya no son solo de GitHub**: el índice se construye para cualquier toolkit leyendo `Conexiones/<Toolkit>/Catálogo/`, la ficha puede declarar su `toolkit` en el frontmatter y la búsqueda resuelve por `toolkit:slug` con el slug suelto como respaldo.
- **Lectura y escritura se deducen también sin etiquetas**: si la tool no trae `readOnlyHint` ni etiquetas de escritura, decide el verbo del slug (`LIST`, `GET`, `SEARCH` frente a `SEND`, `CREATE`, `DELETE`…). GitHub sigue funcionando igual porque sus etiquetas mandan.
- Un toolkit sin fichas completadas lo dice en su grupo en vez de aparecer vacío: todo su contenido va a **No soportadas** hasta que se documente.
- **Nota nueva “App OAuth propia”** (interna): pasos para crear la app, scopes exactos y las 89 fichas parciales que dependen de permisos, repartidas por scope y familia.
- Catálogo de GitHub sin cambios de estado: **1.075 completadas y 257 parciales**; el panel sigue en 447 de lectura, 628 de escritura y 257 no soportadas.

## 0.4.74

- **El panel separa lo que funciona de lo que no**: cada app muestra ahora **Lectura** (447), **Escritura** (628) y una sección aparte de **No soportadas** (257). Solo entra en lectura y escritura lo que tiene ficha completada; lo parcial o sin ficha ya no se confunde con lo verificado.
- **Botón Insertar bloque** en el detalle de cada tool: elige el tipo y lo pega en la nota abierta. El desplegable sale de la ficha (recomendados primero, compatibles después) y **nunca ofrece un bloque marcado como incompatible**.
- Si la ficha trae un ejemplo de ese tipo se inserta tal cual, así que lo que documenta la ficha y lo que genera el panel no pueden divergir; si no lo trae, se sintetiza desde el esquema con los campos obligatorios y sus valores por defecto.
- **Aliases completos**: las 96 fichas que no los tenían ya los tienen, y 52 fichas de lectura con evidencia concreta en su limitación llevan el recuadro de respuesta verificada.
- Catálogo: **1.075 completadas, 257 parciales y 0 sin integrar**; 1.303 bloques `composio` y 0 errores de YAML.

## 0.4.73

- **Dos notas nuevas de conjunto**: [[Límites del conector]] reúne las 257 parciales por causa con enlaces a cada ficha, y [[Revisión de los 404]] las reparte en depuradas (20), plan ausente (3) y recursos inexistentes (53), con veredicto uno a uno.
- **4 fichas más a completado cambiando el recurso**: presupuesto de organización por su UUID real, aviso de seguridad de repositorio recién creado, comentarios vacíos de ese aviso y evaluación de reglas generada por un push.
- Confirmado que los 402 no se arreglan con permisos: también fallan en repositorios públicos y, en organización, piden administración.
- Se conservan dos repositorios de apoyo (`SiberIA-Solutions/composio-temp` con acciones seleccionadas y `jaminsmoke/composio-public` con ruleset y aviso) y el equipo `core`, que son los que hacen que esas fichas devuelvan datos.
- Catálogo: **1.075 completadas, 257 parciales y 0 sin integrar**; 1.303 bloques `composio` y 0 errores de YAML.
- Notas revisadas en pantalla: 2 y 4 tablas, 105 y 154 enlaces internos, 0 errores.

## 0.4.72

- **Los 145 parciales con 404 separados por lo que les falta**: 18 son endpoints retirados (Projects clásicos, discusiones de equipo, archivos grandes, protección de tags), 44 dependen de un plan o producto que no hay (runners alojados, Codespaces, Copilot, Enterprise, GHAS), 12 son scopes de organización y 71 son recursos que la cuenta no tiene.
- **Segunda pasada de 402/409/422**: los 402 exigen método de pago (no se arreglan con permisos); de los dos 409, el de acciones permitidas **pasa a completado** con un repositorio limitado a acciones seleccionadas y el de releases inmutables sigue en 409 porque necesita `admin:org`; los 422 son tareas de agente inexistentes.
- Aclarado que los 409 de GitHub no siempre son fallos: «todas las acciones permitidas» y «ninguna release inmutable» son respuestas válidas.
- Catálogo: **1.071 completadas, 261 parciales y 0 sin integrar**; 1.299 bloques `composio` y 0 errores de YAML.
- Se conserva el repositorio `SiberIA-Solutions/composio-temp` con acciones seleccionadas, que es el que hace que la ficha nueva devuelva datos.

## 0.4.71

- **Barrido completo de las 275 parciales de lectura**: se ejecutaron todas con los argumentos obligatorios que pide su esquema y se clasificó la respuesta real, en vez de ir ficha a ficha.
- **14 pasan a completado**: cinco informes de facturación de organización (créditos de IA, presupuestos, peticiones premium, uso y resumen), secretos y variables de organización vistos desde un repositorio de la organización, y siete tools de equipos.
- Hallazgo: la facturación funcionaba; fallaba porque se probaba contra la organización `github`. Con `SiberIA-Solutions` devuelve datos reales.
- Hallazgo: las tools de equipos solo necesitaban un equipo que existir. Se creó el equipo `core` en la organización, con acceso de lectura a `WebLandingPage`, y se verificaron siete tools; el equipo se conserva.
- Reparto de las 262 restantes: 105 con 404 de recurso o endpoint retirado, 74 con scopes de organización, 21 con otros errores, 17 de Copilot, 13 de paquetes, 10 de JWT de app, 10 de GHAS, 6 de migraciones y 6 de Classroom.
- Catálogo: **1.070 completadas, 262 parciales y 0 sin integrar**; 1.298 bloques `composio` y 0 errores de YAML.
- Revisión visual de las 14 fichas nuevas y pestañas cerradas después.

## 0.4.70

- **3 lecturas más pasan a completado**: reacciones de un comentario de commit y las dos variantes de «repositorio destacado».
- Las dos tools de destacado solo responden con éxito cuando el repositorio está destacado; si no, propagan el 404 de GitHub. Queda documentado así.
- Sexto repositorio temporal con un comentario de commit y una reacción real; el destacado se hizo sobre `PersonalBar` y se retiró al terminar.
- **Las migraciones de cuenta personal no existen**: `POST /user/migrations` responde 403 «Authorization failed» incluso con `repo` y `workflow`. Corregido el motivo en las tres fichas afectadas, que antes decían que «no había migraciones».
- Catálogo: **1.056 completadas, 276 parciales y 0 sin integrar**; 1.284 bloques `composio` y 0 errores de YAML.
- Revisión visual de las tres fichas nuevas y pestañas cerradas después.

## 0.4.69

- **3 lecturas más pasan a completado**: variable de repositorio, errores del CODEOWNERS (lista vacía con el archivo correcto) y entrega de webhook con su evento real.
- Hallazgo útil: el `delivery_id` es un número de 19 dígitos y **tiene que ir como texto**; como número, JavaScript lo redondea y la API responde 404 con otro id.
- Quinto repositorio temporal con variable `TEST`, CODEOWNERS, webhook con entrega real y un despliegue creado por API (id `8353248979`). Borrado y verificado.
- El ruleset no se pudo crear: los repositorios privados sin Pro no admiten rulesets (403), lo que explica los 404 de rule suites.
- **Las 83 parciales de 403 clasificadas**: 54 necesitan `admin:org`, 11 `read:packages`, 6 una política de métricas de Copilot sin activar, 5 GHAS, 3 Copilot no contratado, 2 un JWT de GitHub App y 2 migraciones de organización que siguen en 403 incluso con `admin:org`.
- Catálogo: **1.053 completadas, 279 parciales y 0 sin integrar**; 1.281 bloques `composio` y 0 errores de YAML.
- Revisión visual de las tres fichas nuevas y pestañas cerradas después.

## 0.4.68

- **6 lecturas más pasan a completado**: comentario de un gist, secretos y variables de organización vistos desde un repositorio de la organización, anotaciones de una comprobación real, restricciones de acceso de una rama e invitación de empresa sin datos.
- Gist temporal creado con `gh` y borrado después; el repositorio del gist queda en 404, verificado.
- Estas fichas descubren argumentos obligatorios que no estaban documentados: `branch` en las restricciones de acceso y `user_login` en la invitación de empresa.
- Auditoría: el conector tampoco pide `read:org`, lo que explica los fallos de las consultas GraphQL de organización.
- Revisión visual de las seis fichas nuevas: 2 bloques y 0 errores en cada una. Pestañas de Obsidian cerradas tras la revisión.
- Catálogo: **1.050 completadas, 282 parciales y 0 sin integrar**; 1.278 bloques `composio` y 0 errores de YAML.

## 0.4.67

- **Diagnóstico de permisos confirmado**: con `admin:org` y `read:packages` en el token de `gh`, los endpoints que el conector devuelve en 403 responden 200 (`actions/permissions`, runners, secretos, Copilot, paquetes). La cuenta tiene permisos; lo que falta son los scopes de la app OAuth gestionada por Composio.
- Documentado que los webhooks de organización piden un tercer scope, `admin:org_hook`.
- Aclarado en la auditoría que el toolkit admite una configuración OAuth propia con `scopes` libre: es la vía para cubrir los grupos bloqueados.

## 0.4.66

- **3 lecturas más pasan a completado**: issue padre de un sub-issue en sus dos variantes (`parent_issue` envuelto y el objeto directo) y sugerencias de un issue, que devuelven `details: []` cuando no las hay.
- Cuarto repositorio temporal con un issue padre y uno hijo enlazado como sub-issue; borrado y verificado al terminar.
- Corregido el motivo de `GITHUB_ISSUES_GET_ISSUE_ARTIFACT`: el argumento es `artifact_number` y sin él la API responde 400.
- **Aclarado el origen de los 403 de organización**: la conexión es una app OAuth gestionada por Composio, con scopes fijados en `repo, user, gist, notifications, project, workflow, codespace` y solo esquema `OAUTH2`. No hay forma de añadir `admin:org`, `read:packages` ni `delete_repo` desde el plugin: haría falta una app OAuth propia con configuración personalizada en Composio.
- Revisión visual de las seis fichas de la 0.4.64 con la hoja activa: 1 bloque, 3 campos y 0 errores en cada una. Espacio de Obsidian devuelto a su estado inicial (solo la pestaña del tablero).
- Catálogo: **1.044 completadas, 288 parciales y 0 sin integrar**; 1.272 bloques `composio` y 0 errores de YAML.

## 0.4.65

- **3 lecturas más pasan a completado** en un tercer repositorio temporal: secreto de entorno, variable de entorno (que sí devuelve su `value`) y deploy key.
- Repositorio de prueba con entorno `produccion`, release `v1.0.0` con asset, deploy key y secreto/variable de entorno; la release con asset respondió con `digest` y `browser_download_url`, pero esa tool ya estaba completa. Borrado y verificado al terminar.
- **Revisión visual de las seis fichas de la 0.4.64**: las seis montan su bloque, con 3 campos y 2 botones cada una, y 0 errores de render.
- Nota de método: `dev:dom` no devuelve resultados en esta instalación y el `eval` se corta con esperas de más de ~10 s; la comprobación fiable es abrir la nota, forzar vista de lectura y contar dentro del contenedor de la hoja activa.
- Catálogo: **1.041 completadas, 291 parciales y 0 sin integrar**; 1.269 bloques `composio` y 0 errores de YAML.

## 0.4.64

- **`delete_repo` concedido** al token de `gh` tras aprobar el sudo mode; el repositorio de pruebas de la ronda anterior se borró y se verificó que la API ya no lo resuelve.
- **6 lecturas más pasan a completado** con un segundo repositorio temporal y recursos preparados con `gh`: protección de reviews (`required_approving_review_count: 1`), checks obligatorios (`ci/test`), firma de commits (`enabled: false`), autolink `TICKET-` (id `19863909`), secreto de Actions y secreto de Dependabot.
- Segundo repositorio también eliminado y verificado.
- **Hallazgo del techo de permisos**: la cuenta es administradora de `SiberIA-Solutions`, pero la conexión de Composio pide `codespace, gist, notifications, project, repo, user, workflow` y no incluye `admin:org` ni `read:packages`. Los 403 de organización y de paquetes no dependen de la cuenta ni de reautorizar: dependen de los scopes que la app de Composio solicita.
- Catálogo: **1.038 completadas, 294 parciales y 0 sin integrar**; 1.266 bloques `composio` y 0 errores de YAML.

## 0.4.63

- **Auditoría de credenciales**: solo hay una identidad de GitHub en esta máquina (`jaminsmoke`), con tres fuentes de token — el OAuth de Composio (`codespace, gist, notifications, project, repo, user, workflow`), el login de `gh` y la credencial guardada por Git — y las tres comparten scopes. Ninguna incluye `delete_repo`.
- La ficha de `GITHUB_DELETE_A_REPOSITORY` recoge el hallazgo comprobado: sin `delete_repo` la API responde 403 «Must have admin rights to Repository» incluso siendo el creador del repositorio. La solución es añadir el scope, no cambiar de token.
- El repositorio de pruebas sigue en privado, pendiente de borrado. Se elimina en cuanto la credencial tenga `delete_repo`.

## 0.4.62

- **16 lecturas más pasan a completado**: 13 listas vacías verificadas (secretos y variables de agente, automatizaciones, tareas de agente, contextos de checks, equipos de organización y repositorio, equipos propios, miembros públicos y bloqueados) y 3 de rulesets (ruleset por id, historial y versión).
- Las tres de rulesets se desbloquearon con un **repositorio temporal**: tag `v1.0.0`, release y ruleset `proteccion-main`. El id correcto del ruleset sale de la lista, y la versión necesita el `version_id` del historial, no un `1` inventado.
- Hallazgos documentados: los rulesets exigen repositorio público o GitHub Pro (403 en privado sin plan), la protección clásica de rama necesita administración (403 incluso en un repositorio propio) y `/tags/protection` está retirado (404 también con un tag recién creado).
- El repositorio de pruebas queda en privado, pendiente de borrado: ni el token del plugin ni `gh` tienen `delete_repo`.
- Catálogo: **1.032 completadas, 300 parciales y 0 sin integrar**; 1.262 bloques `composio` y 0 errores de YAML.

## 0.4.61

- **Cero fichas sin integrar, comprobado contra el catálogo vivo**: `client.listTools()` devuelve 1.332 tools y el catálogo tiene 1.332 fichas con el mismo conjunto de slugs.
- Siete fichas de Pull requests llevaban un nombre legible en el campo `slug` en lugar del slug de la tool, así que no emparejaban con ninguna y aparecían como pendientes. Corregidos el slug y el `Tool` del cuerpo.
- **3 lecturas más pasan a completado**: pilas de pull requests (lista vacía), límite de PRs abiertos (respuesta con datos, `enabled: false`) y excepciones al límite (lista vacía).
- Las otras cuatro de ese grupo siguen en parcial con motivo comprobado: la pila 1 no existe, el límite de organización exige administración y la rama de prueba no tiene protección clásica.
- Nota sobre el recuento: la cifra de 147 sin integrar que aparece en las notas de la 0.4.50 es el estado de aquel momento, no el actual.
- Catálogo: **1.016 completadas, 316 parciales y 0 sin integrar**; 1.246 bloques `composio` y 0 errores de YAML.

## 0.4.60

- **Auditoría de las 333 parciales** con llamadas reales, no solo releyendo el motivo anterior. Resultado en `Catálogo/Auditoría de parciales.md`, con el criterio de estado y la tabla por causa.
- **14 pasan a completado** con respuesta vacía verificada: estrellas y watchers del repositorio propio, colaboradores externos, invitaciones de repositorio y de la cuenta, invitaciones pendientes y fallidas de la organización, Spaces del usuario, atestaciones del usuario, claves de despliegue, campañas, migraciones del usuario, entregas del webhook real y comprobación de bloqueo.
- El criterio queda explícito: `completado` es una respuesta verificada, **aunque venga vacía**; las fichas promovidas lo dicen y traen un bloque que funciona.
- **319 siguen en parcial**: 142 por 404 de recurso o función que la cuenta no tiene, 54 por 403 de repositorio, 26 por administración de organización, 16 por esquema vacío, 12 por `read:packages`, 11 por 402 de facturación, 11 por endpoint retirado, 13 por listas vacías sin datos reales y 22 por casos concretos.
- Correcciones de motivo: las estrellas y watchers fallan con repositorios ajenos porque la tool construye `/repositories/{id}/stargazers` y `/subscribers`; dos fichas estaban sin motivo escrito y ahora lo llevan; y en la comprobación de bloqueo un cuerpo vacío es la respuesta correcta (204), no un fallo.
- Catálogo: **1.013 completadas, 319 parciales y 0 sin integrar**; 1.243 bloques `composio` y 0 errores de YAML.

## 0.4.59

- Las 36 escrituras que quedaban de **Actions y workflows**, y con ellas el **catálogo completo**: 1.332 fichas, **0 sin integrar**. 8 destructivas (`> [!danger]`) y 28 con `> [!warning]`. No se ejecutó ninguna.
- **Runners alojados**: crear, editar y borrar, borrar imagen personalizada y una de sus versiones, y elegir el runner de revisión de Copilot y el de Dependabot.
- **Registros de artefactos**: alta del registro de despliegue (con `runtime_risks` en `args`) y del registro de almacenamiento.
- **Runners autohospedados**: política de acceso por organización, permitir o quitar un repositorio, reemplazar la lista de repositorios y quitar una etiqueta concreta.
- **Políticas de Actions**: crear, editar y borrar en organización y en repositorio, con `rules` en `args` y `enforce: evaluate` para probarlas sin bloquear.
- **Forks**: aprobación de workflows de colaboradores externos en organización y repositorio, y configuración de workflows desde forks en repos privados. Estas dos últimas van en `danger` porque pueden enviar secretos y tokens de escritura a código de fuera.
- **Caché y retención**: días de caché y tamaño total de la organización, tamaño por repositorio y retención de artefactos y logs de la organización.
- **Reacciones**: crear y quitar en comentarios de commit, releases y discusiones de equipo (con y sin comentario).
- Catálogo: **999 completadas, 333 parciales y 0 sin integrar**; 1.229 bloques `composio` y 0 errores de YAML.

## 0.4.58

- Las 16 escrituras de **Apps y tokens**, con la autenticación explicada ficha a ficha en un bloque `> [!info] Autenticación`. 4 destructivas (`> [!danger]`) y 12 con `> [!warning]`. No se ejecutó ninguna.
- **Apps**: crear una App desde un manifiesto, acotar un token a repositorios y permisos, rotar un token OAuth, revocar un token o la concesión completa, revocar el token de instalación y añadir o quitar repositorios de una instalación.
- **Ramas protegidas**: permitir Apps, reemplazar la lista, vaciarla y quitar todas las restricciones de empuje (usuarios, equipos y Apps a la vez).
- **Tokens finos**: revisar una solicitud de PAT, revisar varias en lote y revocar el acceso de varios PAT a la organización.
- Tres mecanismos de autenticación, dicho en cada ficha: **JWT firmado con la clave privada** (con `exp` a menos de 10 minutos) para las de App, **Basic con client ID y secret** para las de OAuth, e **installation token** `ghs_…` para la instalación. El token OAuth del plugin responde 401/403 en todas ellas.
- La única sin credenciales previas es la que cierra el flujo de manifiesto, que recibe un `code` temporal.
- Catálogo: 963 completadas, 333 parciales y 36 sin integrar; 1.193 bloques `composio` y 0 errores de YAML.
- Queda una sola familia: **Actions** (36), con runners alojados, registros de artefactos y el resto de políticas.

## 0.4.57

- 17 escrituras de **restricciones de interacción y políticas de Actions**: 7 de límites de interacción (organización, repositorio, tus repos públicos y por usuario con GraphQL) y 10 de política (acciones permitidas, permisos del token, permisos de Actions, acceso a workflows externos y repositorios habilitados). Todas con `> [!warning]`. No se ejecutó ninguna.
- Las de organización quedan documentadas con la advertencia de que el token no tiene `admin:org` y responderían 403; las de repositorio sí son ejecutables con el token actual.
- Se explica qué cambia cada valor antes de aplicarlo: `none` en Actions deja toda la organización sin workflows, `read` recorta el `GITHUB_TOKEN`, y `selected` **reemplaza** la lista de repositorios.
- La tool que quita el límite de todos los repos públicos no acepta argumentos y se documenta como `button`, no como formulario.
- Catálogo: 947 completadas, 333 parciales y 52 sin integrar; 1.177 bloques `composio` y 0 errores de YAML.

## 0.4.56

- Las 5 escrituras de **Patrocinios**: patrocinar, cancelar, crear nivel, publicar nivel y retirarlo. 1 destructiva con cargo (`> [!danger]`) y 4 con `> [!warning]`. No se ejecutó ninguna.
- Todas son mutaciones GraphQL: conviene saber que patrocinar y cancelar identifican a las partes por login **o** node ID, y que crear un nivel usa el node ID del perfil, no su login.
- El alta de patrocinio lleva el aviso de cargo real y recurrente; el nivel nace en borrador y retirarlo es irreversible para altas nuevas.
- Catálogo: 930 completadas, 333 parciales y 69 sin integrar; 1.160 bloques `composio`.

## 0.4.55

- Las 18 escrituras de **Codespaces**: 4 destructivas (`> [!danger]`) y 14 con `> [!warning]`. No se ejecutó ninguna.
- Codespaces propios: crear en un repositorio o por id, editar máquina y nombre, parar, exportar y borrar; publicar un codespace sin publicar como repositorio nuevo.
- Administración de organización: política de acceso a Codespaces, alta y baja de usuarios en esa política (endpoint obsoleto según GitHub), parar y borrar el codespace de un miembro.
- Secretos: crear o reemplazar en repositorio y organización, borrar por nombre, reemplazar los repositorios con acceso y quitar uno. Las fichas avisan de **no escribir el secreto real en la nota** y de que el valor va cifrado.
- Catálogo: 925 completadas, 333 parciales y 74 sin integrar; 1.155 bloques `composio` y 0 errores de YAML.

## 0.4.54

- Las 7 escrituras de **Dependencias y SBOM**: guardar una atestación de artefacto y borrarlas por id, por digest y en lote, tanto en organización como en cuenta de usuario. 6 destructivas (`> [!danger]`) y 1 con `> [!warning]`. No se ejecutó ninguna.
- Las atestaciones no se pudieron probar: el repositorio de pruebas no tiene ninguna y el borrado por organización exige `admin:org`. Las fichas lo dicen en vez de fingir un ejemplo.
- `bundle` va en `args` como objeto JSON de formato in-toto, y los borrados en lote aceptan ids **o** digests, nunca ambos.
- Catálogo: 907 completadas, 333 parciales y 92 sin integrar; 1.137 bloques `composio`.

## 0.4.53

- 20 escrituras de **runners autohospedados y grupos**: 9 de grupos (crear, editar, borrar, meter y sacar runners, definir los runners del grupo y el acceso de repositorios), 6 de runners de organización (etiquetas, JIT y borrado) y 5 de runners de repositorio. 5 destructivas (`> [!danger]`) y 15 con `> [!warning]`. No se ejecutó ninguna.
- Las de organización requieren `admin:org`, que el token actual no tiene, así que se documentan como formulario y responden 403 al ejecutarse: está dicho en cada ficha.
- Las listas (`labels`, `runners`, `selected_repository_ids`) van en `args`, porque el formulario no puede enviar arrays.
- Los JIT avisan de que el token de registro es una credencial de un solo uso que caduca en una hora.
- Catálogo: 900 completadas, 333 parciales y 99 sin integrar; 1.130 bloques `composio`.

## 0.4.52

- Arranca **Actions y workflows** por lo más usado: 12 escrituras de **artefactos, cachés y ejecuciones**. 4 destructivas (`> [!danger]`) y 8 con `> [!warning]`. No se ejecutó ninguna.
- Artefactos y cachés: borrar artefacto por id, borrar caché por id y fijar los días de retención de caché y de artefactos y logs del repositorio.
- Ejecuciones: borrar run, borrar solo sus logs, cancelación forzada, repetir un job, repetir los jobs fallidos, activar y desactivar workflows y aprobar o rechazar despliegues pendientes.
- `workflow_id` acepta el id numérico o el nombre del archivo; aprobar un despliegue lo **publica**, y por eso la ficha lo explica antes de ejecutar.
- Los registros de artefactos y la retención a nivel de organización quedan pendientes con el resto del bloque de organización, que necesita `admin:org`.
- Catálogo: 880 completadas, 333 parciales y 119 sin integrar; 1.110 bloques `composio` y 0 errores de YAML.

## 0.4.51

- Las 16 escrituras de **Agentes y automatizaciones**: 9 de variables de Actions (repositorio y organización), 4 de automatizaciones del agente, 2 de Agent Merge y la creación de tareas de Copilot. 4 destructivas (`> [!danger]`) y 12 con `> [!warning]`. No se ejecutó ninguna.
- Variables: crear, actualizar y borrar en repositorio y organización; asignar repositorios a una variable de organización, añadir uno y quitarlo. Se insiste en que una variable **no es un secreto** y en que el alcance `selected` reemplaza la lista anterior.
- Automatizaciones: crear, editar, borrar y lanzar una ejecución manual. Las de vista previa solo permiten editar o borrar las personales del usuario.
- Agent Merge: activar con la lista cerrada de acciones permitidas (va en `args`) y desactivar, que devuelve el PR al flujo manual.
- Tareas de Copilot: `prompt`, rama base, modelo y si abre PR; consume cuota y crea trabajo real.
- Catálogo: 868 completadas, 333 parciales y 131 sin integrar; 1.098 bloques `composio`.

## 0.4.50

- Las 14 escrituras de **Notificaciones y social**, todas `> [!warning]`: ninguna destruye datos, casi todas son reversibles. No se ejecutó ninguna.
- Suscripciones: seguir o ignorar un repositorio, dejar de seguir, silenciar o reactivar un hilo, y cambiar el estado por node ID con GraphQL (`SUBSCRIBED`, `UNSUBSCRIBED`, `IGNORED`).
- Bandeja: marcar todas las notificaciones o solo las de un repositorio como leídas o no leídas, con `last_read_at` para limitar el alcance.
- Social: estrella y retirada de estrella en gists y repositorios, idempotentes.
- Migraciones: iniciar la exportación del usuario y de una organización, con `repositories` en `args` porque es una lista; la del usuario se documenta como botón.
- Arrancar un codespace, con el aviso de que consume cuota hasta que se pare.
- Catálogo: 852 completadas, 333 parciales y 147 sin integrar; 1.082 bloques `composio`.

## 0.4.49

- Corrige la ficha de quitar cuentas sociales: el slug real es `GITHUB_DELETE_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER` y el que se usó en la 0.4.48 (`…_FOR_AUTHENTICATED_USER`) no existe en Composio. Se eliminó la ficha duplicada y se reescribió la que ya estaba en el catálogo.
- La ficha correcta documenta `account_urls` como lista en un `button` con `variant: danger`, que es lo que admite la API; el formulario no puede enviar arrays.
- Con la corrección, **Usuarios y perfil** queda realmente sin fichas pendientes: 838 completadas, 333 parciales y **161 sin integrar**.
- Catálogo: 1.332 fichas, 1.068 bloques `composio` y 0 errores de YAML.

## 0.4.48

- Las 32 escrituras de **Usuarios y perfil**, separadas por riesgo: 15 **sociales y de gists** y 17 de **correos, secretos y acceso**. 8 destructivas (`> [!danger]`) y 24 con `> [!warning]`. No se ejecutó ninguna.
- Social y gists: crear, editar, borrar y bifurcar gists; comentarios de gist; seguir y dejar de seguir por login y por node ID; y listas de usuarios (crear, editar, borrar y asignar elementos).
- Correos, secretos y acceso: perfil y correo público, visibilidad del correo, alta y baja de correos y de cuentas sociales; secretos de Codespaces (crear o reemplazar, borrar y alcance por repositorio); restricciones de empuje por usuario en una rama protegida; token de registro de runners; creación de repositorio y desbloqueo de repositorio migrado.
- Cuatro tools (`ADD_EMAIL_ADDRESS`, `DELETE_EMAIL_ADDRESS`, `ADD_SOCIAL_ACCOUNTS`, `DELETE_SOCIAL_ACCOUNTS`) solo aceptan listas y el formulario no puede enviar arrays: se documentan con `button` y la lista en `args`, con los dos destructivos en `variant: danger`. El resto usa `form`.
- Los secretos nunca se escriben en la nota: las fichas explican que el valor y la clave van cifrados desde el panel de Composio.
- Render verificado: formulario de perfil con 8 campos y botón de correo, 0 errores.
- **Usuarios y perfil** queda casi cerrada: una ficha tenía el slug mal escrito y se corrige en la 0.4.49.
- Catálogo: 838 completadas, 333 parciales y 162 sin integrar (incluida la ficha duplicada, retirada en la 0.4.49); 1.068 bloques `composio` y 0 errores de YAML.

## 0.4.47

- Segunda tanda de **Pull requests** (15) y **Commits y git** (19): 34 escrituras con formulario, confirmación y aviso. 9 destructivas (`> [!danger]`) y 25 con `> [!warning]`. No se ejecutó ninguna.
- Pull requests: fusión asíncrona con método y `bypass_rules` en `args`; aprobar un workflow de fork (ejecuta código no confiable); codespace desde un PR; protección de revisiones (crear, cambiar y quitar); listas de excepción y límites de PRs por usuario en repo y organización; revisión de Copilot; re-solicitud de revisores y pilas de PRs (crear, añadir, deshacer).
- Commits: autofix de code scanning, commit múltiple con reintentos y `force`, blob, commit, árbol, referencias (crear, mover y borrar), comentarios y estados de commit, autolinks, firma obligatoria y preferencias de check suites.
- Quedan documentados dos endpoints retirados: la preferencia de Git LFS y el mapeo de autor solo existe durante una importación. El commit creado por API no mueve la rama: hay que actualizar la referencia.
- Render verificado: 2 formularios de Commits, 11 campos y 0 errores.
- **Pull requests** y **Commits y git** quedan sin fichas pendientes.
- Catálogo: 806 completadas, 333 parciales y 193 sin integrar; 1.036 bloques `composio` y 0 errores de YAML.

## 0.4.46

- Primera tanda de **Pull requests**: 16 escrituras documentadas con formulario, confirmación y aviso. 3 destructivas (`> [!danger]`) y 13 con `> [!warning]`. No se ejecutó ninguna.
- Ciclo del PR: cerrar, reabrir y pasar a borrador (esta última por GraphQL con el node ID, no el número).
- Revisiones: pedir revisores, quitarlos y cancelar la solicitud (`reviewers` y `team_reviewers` en `args` por ser listas); editar una revisión y un comentario; comentar una línea del diff, que exige `commit_id` y `path`; responder en el hilo.
- Borrados y anulaciones: borrar un comentario de revisión, borrar una revisión pendiente (pierde sus comentarios) y descartar una revisión, que **retira la aprobación** y puede desbloquear una fusión.
- Reacciones: añadir una de las ocho de GitHub y quitar una reacción propia por su `reaction_id`.
- Render verificado: 2 formularios, 12 campos y 0 errores.
- Quedan 15 escrituras de Pull requests para la segunda tanda.
- Catálogo: 772 completadas, 333 parciales y 227 sin integrar; 1.002 bloques `composio` y 0 errores de YAML.

## 0.4.45

- 34 escrituras documentadas con formulario, confirmación y aviso: el cierre rápido de **Calidad de código** (1), **API y utilidades** (2), **Actividad y feeds** (2), **IA e inferencia** (2) y **Contenido y archivos** (3), más las 13 de **Releases y tags** y las 11 de **Ramas**. 9 destructivas (`> [!danger]`) y 25 con `> [!warning]`. No se ejecutó ninguna.
- Cierre rápido: configuración de calidad de código; GraphQL y GraphQL Relay libres (advertencia de que aceptan mutaciones); marcar hilos como leídos o terminados; chat y embeddings de GitHub Models, que consumen cuota; render de Markdown (sin efectos) y reemplazo total de topics, que pisa los existentes.
- Releases: crear el objeto de tag (no la release), notas generadas sin tocar el repositorio, subir y editar assets, y toda la política de releases inmutables de repositorio y de organización. La protección de tags por patrón está retirada y se documenta como tal.
- Ramas: crear, renombrar, fusionar y sincronizar desde el upstream; protección de rama completa (con las claves anidadas en `args` con doble guion bajo) y políticas de ramas de despliegue por entorno.
- Render verificado de tres formularios: 3 bloques, 8 campos, 2 checkboxes y 0 errores.
- Seis familias quedan sin fichas pendientes: Calidad de código, API y utilidades, Actividad y feeds, IA e inferencia, Contenido y archivos, Releases y tags y Ramas.
- Catálogo: 756 completadas, 333 parciales y 243 sin integrar; 986 bloques `composio` y 0 errores de YAML.

## 0.4.44

- 24 escrituras documentadas con formulario, confirmación y aviso: las 13 de **Webhooks** y las 11 de **Colaboradores e invitaciones**. 6 son destructivas (`> [!danger]`) y 18 llevan `> [!warning]`. No se ejecutó ninguna.
- Webhooks: crear, editar y borrar webhooks de repositorio y de organización; ping y prueba de entrega; reentrega de un `delivery_id`; y las dos variantes que solo cambian la configuración de entrega. `events` y `active` van en `args` porque el formulario envía texto, y el secreto (`config__secret`) nunca se pone en el formulario.
- Detalles que quedan documentados: omitir `active` **reactiva** el webhook; probar un webhook solo entrega si escucha `push`; ping devuelve 204 al encolar, no al entregar; `delivery_id` es el GUID de la entrega y no el `hook_id`. El webhook real de `PersonalBar` es el 719668938 y se usa como referencia sin borrarlo.
- Colaboradores: invitar, cancelar, aceptar, rechazar y borrar invitaciones; añadir y quitar colaboradores; convertir un miembro en externo; expulsar a un externo; y cambiar el permiso de una invitación. `REMOVE_USER_AS_A_COLLABORATOR` apunta al endpoint retirado de Projects classic, así que no puede funcionar aunque se active la escritura.
- Render verificado de dos formularios: 2 bloques, 5 campos y 0 errores.
- **Webhooks** y **Colaboradores e invitaciones** quedan sin fichas pendientes: 0 sin integrar en ambas.
- Catálogo: 722 completadas, 333 parciales y 277 sin integrar; 952 bloques `composio` y 0 errores de YAML.

## 0.4.43

- 16 escrituras documentadas con formulario, confirmación y aviso: las 3 que quedaban de **Migraciones** y las 13 de **Paquetes**. 9 son destructivas (`> [!danger]`) y 7 llevan `> [!warning]`. No se ejecutó ninguna.
- Migraciones: abortar una migración (GraphQL, `migrationId` en node ID) y borrar el archivo de una migración de usuario u organización. Las tres son irreversibles y las de organización chocan con el mismo 403 de las lecturas.
- Paquetes: 7 borrados (paquete completo o una versión, para la cuenta, otro usuario o la organización; una variante por node ID de GraphQL) y 6 restauraciones, que solo funcionan dentro de los 30 días siguientes al borrado. Los borrados de paquetes públicos con más de 5.000 descargas no están permitidos por API.
- El `select` de tipo de paquete ofrece `npm`, `maven`, `rubygems`, `docker`, `nuget` y `container`; `package_version_id` va como número salvo en la variante GraphQL, que pide el node ID en texto. El argumento opcional `token` de las restauraciones queda fuera del formulario: la cuenta conectada ya se autentica sola.
- Render verificado de dos formularios: 2 bloques, 7 campos, 14 opciones de `select` y 0 errores.
- **Migraciones** y **Paquetes** quedan sin fichas pendientes: 0 sin integrar en ambas familias.
- Catálogo: 698 completadas, 333 parciales y 301 sin integrar; 928 bloques `composio` y 0 errores de YAML.

## 0.4.42

- **Migraciones** cerrada: sus 8 lecturas quedan en parcial con el motivo exacto. Ninguna puede completarse con la cuenta actual.
- `MIGRATIONS_LIST_FOR_AUTHENTICATED_USER` devuelve `details: []`. Las cuatro consultas con `migration_id` exigen el id **como texto**: con `1` numérico la tool responde 400 «Input should be a valid string on parameter `migration_id`», y con `"1"` la API da 404 en `/user/migrations/1/…` porque esa migración no existe.
- Las tres de organización (`LIST_FOR_ORG`, `LIST_REPOS_FOR_ORG`, `DOWNLOAD_ARCHIVE_FOR_ORG`) responden 403 «Authorization failed. Please visit …/exporting-migration-data-from-githubcom» en `SiberIA-Solutions`: falta `admin:org` y el plan no expone migraciones.
- Los dos conflictos de Docker están retirados: 400 «Package migration for docker is no longer supported» en `/users/jaminsmoke/docker/conflicts` y en `/orgs/SiberIA-Solutions/docker/conflicts`.
- Sin lecturas pendientes: **0 lecturas sin integrar** en todo el catálogo. Solo quedan fichas de escritura.
- Catálogo: 682 completadas, 333 parciales y 317 sin integrar; 912 bloques `composio` y 0 errores de YAML.

## 0.4.41

- 17 lecturas cerradas en dos familias: las 10 de **Colaboradores e invitaciones** y las 7 de **Apps y tokens**. 2 quedan completadas con datos reales y 15 en parcial con el motivo exacto.
- Colaboradores: `LIST_REPOSITORY_COLLABORATORS` es la única con datos reales; la lista llega bajo `details` y devuelve a `jaminsmoke` (id 80690017) como `admin` en `PersonalBar` y en `obsidian-composio-tools`. El resto son listas vacías de `SiberIA-Solutions` (0 colaboradores, sin equipos ni invitaciones pendientes), 404 de invitaciones inexistentes o el error de scope `read:enterprise`.
- Apps y tokens: `GET_AN_APP` resuelve apps públicas (`renovate`, id 2740, propietario `mend`, `client_id` `Iv1.9f820358a2aa6747`) aunque `probot` responde 404. Las lecturas que exigen token de app, JWT o token de instalación devuelven 401/403 con el mensaje literal de GitHub, y las de PAT fine-grained dan 404 porque la organización no tiene ninguno.
- Render verificado de los dos ejemplos: 2 bloques, 0 errores y los valores reales `jaminsmoke`/`admin` y `Renovate`/`mend`.
- Quedan **8 lecturas sin integrar**, todas de **Migraciones**.
- Catálogo: 682 completadas, 325 parciales y 325 sin integrar; 912 bloques `composio` y 0 errores de YAML.

## 0.4.40

- 9 escrituras documentadas con formulario, confirmación y aviso: 6 de **Discusiones** y 3 de **Campañas de seguridad**. 3 son destructivas (`> [!danger]`) y 6 llevan `> [!warning]`. No se ejecutó ninguna.
- Discusiones: crear, comentar, editar y borrar discusiones y comentarios de equipo, con `private` en `args`. La limitación avisa de que el endpoint de discusiones de equipo está retirado, así que las tools no pueden funcionar aunque se activen las escrituras.
- Campañas: crear (con `ends_at`, `managers` y `generate_issues` en `args`), editar (`state` solo `open` o `closed`) y borrar. Exigen ser propietario o responsable de seguridad de la organización, y `generate_issues: true` abre issues en los repositorios de la campaña.
- Verificado el render del formulario de crear campaña: 4 campos, botón «Crear campaña» y 0 errores.
- Las dos familias quedan sin lecturas pendientes: Discusiones con **6 completadas y 4 parciales**, Campañas de seguridad con **3 completadas y 2 parciales**.
- Único resto de lecturas sin integrar en todo el catálogo: **Colaboradores e invitaciones** (10), **Migraciones** (8) y **Apps y tokens** (7), 25 en total.
- Catálogo: 680 completadas, 310 parciales y 342 sin integrar; 910 bloques `composio` y 0 errores de YAML.

## 0.4.39

- **Discusiones** cerrada: sus 4 lecturas quedan en parcial con el motivo exacto y reescritas en el formato actual.
- Las cuatro apuntan a `/orgs/{org}/teams/{team_slug}/discussions`, el endpoint de **discusiones de equipo que GitHub retiró**; la propia descripción de las tools lo avisa. La organización de prueba tampoco tiene el equipo `core`, así que la API responde 404 antes de devolver nada, y no hay forma de completarlas: GitHub Discussions es otro recurso.
- **Campañas de seguridad** cerrada: 2 lecturas en parcial. `LIST_ORG_CAMPAIGNS` devuelve `{"details": []}` porque `SiberIA-Solutions` no tiene campañas, y `GET_CAMPAIGN_SUMMARY` responde 404 «Campaign not found» para la campaña 1. Ambas exigen ser propietario o responsable de seguridad de la organización.
- Las seis fichas seguían con el formato antiguo de «Pendiente» sin URL ni motivo concreto; ahora llevan la petición real, el código de respuesta y el bloque recomendado.
- Discusiones queda con **0 completadas, 4 parciales** y 6 escrituras pendientes; Campañas de seguridad con **0 completadas, 2 parciales** y 3 escrituras pendientes.
- Catálogo: 671 completadas, 310 parciales y 351 sin integrar; 901 bloques `composio` y 0 errores de YAML.

## 0.4.38

- 10 lecturas de **Dependencias y SBOM** cerradas: 4 completadas con datos reales y 6 parciales con el motivo.
- SBOM real de `PersonalBar`: 196 paquetes y 908 relaciones en `SPDX-2.3`, documento `com.github.jaminsmoke/PersonalBar` con `dataLicense: CC0-1.0`, creadores `protobom`, `GitHub Dependency Graph Gradle Plugin` y `dependabot`.
- Diferencia práctica entre las dos vías: `EXPORT_SBOM_FOR_REPO` devuelve el documento dentro de `sbom`, mientras que `FETCH_SBOM_REPORT` lo devuelve directo y necesita el uuid que entrega `GENERATE_SBOM_REPORT` (`e4fdd08c-0ad8-4481-b297-4b7d251762ea`).
- Diff real entre `72b4182` y `aeed19e`: 185 cambios, todos `added`, con 180 de Maven en `settings.gradle.kts`, 4 de GitHub Actions en `.github/workflows/release.yml` y 1 de pip en `requirements-docs.txt`, sin vulnerabilidades.
- Parciales: `PersonalBar` no publica atestaciones (404) y `jaminsmoke` devuelve `attestations: []`; además, las dos lecturas por lote construyen la petición **sin los `subject_digests`** (`/…/attestations/bulk-list?per_page=30`), así que aunque hubiera atestaciones no las devolverían.
- Verificado el render de los tres bloques de ejemplo: documento, versión SPDX, `CC0-1.0`, primer cambio `added`/`actions` y primer paquete `mkdocs-material`, con 0 errores.
- Dependencias y SBOM queda con **4 completadas, 6 parciales** y 7 escrituras pendientes.
- Catálogo: 671 completadas, 310 parciales y 351 sin integrar; 901 bloques `composio` y 0 errores de YAML.

## 0.4.37

- 10 lecturas de **Webhooks** cerradas: 3 completadas y 7 parciales con el motivo.
- Datos reales de `PersonalBar`: existe el webhook 719668938, activo, de tipo `Repository`, con los eventos `issues`, `push` y `repository`, apuntando a un flujo de n8n y con `content_type: form` e `insecure_ssl: 0`. El secreto siempre llega enmascarado como `********`, nunca su valor.
- Los webhooks de organización dan 404 en `SiberIA-Solutions` y también en `github`: exigen el scope `admin:org`, que la conexión no tiene, así que las cinco lecturas de organización quedan en parcial.
- El webhook no ha recibido ninguna entrega (`details: []` y `last_response.status` en `unused`), de modo que la lista de entregas no tiene elementos con los que validar la plantilla y el detalle de entrega no tiene un `delivery_id` real.
- Webhooks queda con **3 completadas, 7 parciales** y 13 escrituras pendientes.
- Catálogo: 667 completadas, 304 parciales y 361 sin integrar; 897 bloques `composio` y 0 errores de YAML.

## 0.4.36

- 14 lecturas de **Codespaces** cerradas: 6 completadas y 8 parciales con el motivo.
- Datos reales: la cuenta no tiene ningún codespace (`total_count: 0`), la región por defecto es `UsEast` con `devcontainer_path: null` para `jaminsmoke/obsidian-vault-engine@main`, el propietario facturable es `jaminsmoke` (id 80690017) y la clave pública de secretos del repositorio tiene `key_id` 3380189982652154440.
- Los tres listados vacíos (codespaces propios, del repositorio y secretos de Codespaces) se documentan como completadas porque `total_count: 0` es la respuesta real, no un fallo.
- Parciales: los codespaces de organización y sus secretos dan 404 también en `github`, así que falta plan con Codespaces y administración; `GET_CODESPACE`, los tipos de máquina y las exportaciones dan 404 porque no existe ningún codespace; `GET_REPO_DEV_ENV_SECRET` da 404 porque el repositorio no tiene secretos; y `VERIFY_DEV_CONTAINER_PERMISSIONS_ACCEPTED` devuelve 500 sin cuerpo en dos repositorios y con dos rutas, un fallo del propio endpoint.
- Codespaces queda con **6 completadas, 8 parciales** y 18 escrituras pendientes.
- Catálogo: 664 completadas, 297 parciales y 371 sin integrar; 894 bloques `composio` y 0 errores de YAML.

## 0.4.35

- 14 lecturas de **Paquetes** cerradas: 0 completadas y 14 parciales con el motivo exacto.
- El motivo es único y accionable: la conexión de GitHub de Composio tiene los scopes `gist`, `project`, `read:org`, `repo` y `workflow`, y **falta `read:packages`**, así que todos los listados responden 403 «You need at least read:packages scope to list packages» y las consultas de paquete concreto acaban en «Package not found».
- `GITHUB_AUTH_USER_DOCKER_CONFLICT_PACKAGES_LIST` sigue documentada como parcial por partida doble: además del scope, el endpoint de conflicto de Docker está retirado desde el 24 de febrero de 2025.
- `GITHUB_PRIVATE_REGISTRIES_GET_ORG_PRIVATE_REGISTRY` responde 403 porque exige administración de la organización o permiso explícito sobre registros privados.
- Para completar la familia basta con añadir `read:packages` a la conexión; las fichas dicen qué bloque usar (`fields`) una vez que el scope esté presente.
- Paquetes queda con **0 completadas, 14 parciales** y 13 escrituras pendientes.
- Catálogo: 658 completadas, 289 parciales y 385 sin integrar; 888 bloques `composio` y 0 errores de YAML.

## 0.4.34

- 24 escrituras de **Equipos y miembros** con formulario, confirmación y aviso: 16 destructivas y 8 con `> [!warning]`.
- 17 lecturas de **API y utilidades** cerradas: 10 completadas y 7 parciales. Datos reales de la raíz de la API (33 endpoints), huellas SSH de GitHub, límite de GraphQL de 10 000 puntos, perfil `viewer`, topic `obsidian` con 790 estrellas y resolución de nodos por id.
- Hallazgo práctico: los ids globales antiguos están obsoletos y la API devuelve el `next_global_id`; y `GITHUB_LOOKUP_GITHUB_RESOURCE` solo acepta la URL web, no la de la API.
- Parciales: las seis de API insights exigen Enterprise Cloud y un tipo de actor de token, y el catálogo de modelos devuelve un cuerpo vacío que no se puede parsear.
- Auditoría ejecutada sobre la instalación real: 14 de 14 fichas completadas siguen devolviendo datos y las parciales muestreadas siguen fallando por el motivo documentado, sin desfases. Los workflows de Release y CI están en `success` en las últimas seis etiquetas.
- Catálogo: 658 completadas, 275 parciales y 399 sin integrar; 888 bloques `composio` y 0 errores de YAML.

## 0.4.33

- 20 lecturas de **Equipos y miembros** cerradas: 7 completadas y 13 parciales con el motivo.
- Pertenencia verificada: la cuenta es miembro directa de `SiberIA-Solutions` con rol `admin` y estado `active`, tanto por las tools de usuario como por las de organización (con y sin envoltura `membership`).
- La organización tiene un único miembro, `jaminsmoke` (id 80690017, tipo `User`), y el listado de pertenencias propias devuelve esa organización como `admin · active`.
- `GITHUB_LIST_TEAM_REPOSITORIES` no falla con un equipo inexistente: devuelve `has_access: false` con un mensaje, a diferencia del resto de tools de equipos, que dan 404.
- Parciales: la organización no tiene equipos (404 en datos, miembros, pertenencia, subequipos y listados) ni rol 1, y siete listas responden vacías sin elementos con los que validar plantilla.
- La familia queda con **7 completadas, 13 parciales** y 24 escrituras pendientes.
- Verificado el render de las pertenencias propias con el dato real y 0 errores.
- Catálogo: 624 completadas, 268 parciales y 440 sin integrar; 854 bloques `composio` y 0 errores de YAML.

## 0.4.32

- 23 escrituras de **Despliegues y Pages** con formulario, confirmación y aviso: 10 destructivas y 13 con `> [!warning]`.
- Avisos propios de la familia: el secreto de entorno exige cifrarlo con la clave pública del entorno, el despliegue de Pages necesita un token OIDC de un workflow, y la creación de sitio usa `source__branch` con doble guion bajo mientras la actualización usa `source_branch`.
- 23 lecturas de **Checks y estado** cerradas: 15 completadas y 8 parciales.
- Datos reales del commit `aeed19e` de `PersonalBar`: comprobación `146378289226` (`Analyze (java-kotlin)`, `completed`/`success`) y suite `88890746213` (`queued`, `amazon-q-developer`); 50 comprobaciones en ese commit.
- Identidad: la cuenta es colaboradora de `PersonalBar`, miembro de `SiberIA-Solutions`, no miembro público y no sigue a `octocat`; la organización no la bloquea. Límite de peticiones: 15 000/hora con 14 964 restantes. Estados de planificación: 7 (`Backlog`, `Todo`, `In progress`…).
- Parciales: `main` sin protección de rama, suite en cola sin comprobaciones, sin anotaciones ni contextos de estado clásicos, migraciones inexistentes, `CHECK_TOKEN` sin credenciales reales de OAuth app y equipo `core` inexistente.
- Corregida la ficha de bloqueo: el slug real es `..._AUTHENTICATED_USER`, no `..._AUTH_USER`, y devuelve 204 sin cuerpo.
- Checks queda con **15 completadas, 8 parciales** y 11 escrituras pendientes.
- Verificado el render de `GITHUB_LIST_CHECK_RUNS_FOR_A_REF` con las comprobaciones reales y 0 errores.
- Catálogo: 606 completadas, 255 parciales y 471 sin integrar; 836 bloques `composio` y 0 errores de YAML.

## 0.4.31

- 25 lecturas de **Despliegues y Pages** cerradas: 16 completadas con datos reales y 9 parciales con el motivo, trabajando sobre `PersonalBar`, el único repositorio con Pages y despliegues.
- Pages publicado en `https://jaminsmoke.github.io/PersonalBar/` con `build_type: legacy`, HTTPS obligatorio y 404 propio; un único build, `built`, de 25 s sobre el commit `76c4019`.
- 13 despliegues desde `gh-pages` lanzados por `github-pages[bot]`; el último es `6077340196` con un estado `success` (`17287123457`).
- Entorno `github-pages` con bypass de administradores y política de ramas personalizada, y su clave pública real (`key_id` 3380204578043523366).
- La búsqueda de código devuelve resultados del propio vault (`ObsidianVaultEngine/Público/Documental/Inicio.md`).
- Parciales: sin claves de despliegue ni reglas personalizadas, entorno sin secretos ni variables, DNS sin dominio propio, y 404 reales en build por id (los legacy no publican `id`), secreto de Codespaces de la organización y registros por clúster (solo Enterprise Cloud).
- La familia queda con **16 completadas, 9 parciales** y 23 escrituras pendientes.
- Verificado el render de `GITHUB_LIST_DEPLOYMENTS` con los despliegues reales y 0 errores.
- Catálogo: 568 completadas, 247 parciales y 517 sin integrar; 798 bloques `composio` y 0 errores de YAML.

## 0.4.30

- 27 lecturas de **Agentes y automatizaciones** cerradas: 1 completada y 26 parciales con el motivo. Es la familia que más lecturas tenía pendientes.
- Completada `GITHUB_AGENTS_GET_REPO_PUBLIC_KEY` con la clave real del repositorio: `key_id` 4527301884068816631 y la clave en base64 que cifra los secretos de agente antes de enviarlos.
- La familia mezcla dos APIs nuevas: automatizaciones de agente por repositorio (automatizaciones, revisiones, tareas, herramientas, disparadores y agente de merge) y secretos y variables de agente.
- Bloqueos: sin automatizaciones en la cuenta ni en `obsidian-composio-tools` (404 `not found` y `automation_not_found`); listas que responden vacías (`details`, `tasks`, `total_count` a cero) y por eso no permiten validar plantilla; en la organización 403 por falta de administración y 404 «Agent variables are not available for this organization»; en el repositorio 422 al pedir secretos o variables de organización porque no pertenece a ninguna; y 422 `validation_failed` al buscar una tarea inexistente.
- La familia queda con **1 completada, 26 parciales** y 16 escrituras pendientes.
- Verificado el render de la clave pública: dos valores reales y 0 errores.
- Catálogo: 552 completadas, 238 parciales y 542 sin integrar; 782 bloques `composio` y 0 errores de YAML.

## 0.4.29

- 32 escrituras de **Copilot** documentadas con formulario, confirmación y aviso: 14 destructivas (`> [!danger]`) y 18 con `> [!warning]`.
- Cubren asientos por equipo y por persona, personalizaciones de equipo, agente de código (activar y desactivar por repositorio, política `all`/`selected`/`none` y repositorios concretos), exclusiones de contenido, política y esfuerzo de revisión, y los Copilot Spaces con sus colaboradores y recursos.
- Enums tomados de la API: `enabled_repositories`, `state`, roles `reader`/`writer`/`admin`/`no_access`, `actor_type`, `resource_type`, `severity_filter` y esfuerzo `adaptive`/`lite`/`balanced`/`max`. Las listas y objetos van en `args` porque el formulario envía texto.
- Cada ficha avisa de que hace falta suscripción de Copilot y rol de administración en la organización, requisitos que la cuenta de prueba no cumple: no se ejecutó ninguna.
- **Copilot queda cerrada**: 34 completadas, 25 parciales y 0 pendientes.
- Verificado el render de `GITHUB_COPILOT_UPDATE_REPOSITORY_CODE_REVIEW_SETTINGS`: 7 campos, botón Ejecutar y 0 errores.
- Catálogo: 551 completadas, 212 parciales y 569 sin integrar; 781 bloques `composio` y 0 errores de YAML.

## 0.4.28

- 36 escrituras de **Proyectos y milestones** documentadas con formulario, confirmación y aviso: 12 destructivas (`> [!danger]`) y 24 con `> [!warning]`. Las tools de Projects clásicos quedan marcadas como retiradas (404).
- 27 lecturas de **Copilot** cerradas: 2 completadas y 25 parciales con el motivo. La cuenta tiene el agente en la nube con cortafuegos MCP, automatizaciones y las cuatro herramientas activas, y el repositorio hereda el esfuerzo de revisión `balanced` con contexto entre repositorios e instrucciones propias.
- Bloqueos de Copilot: `SiberIA-Solutions` no tiene suscripción de Copilot (404 en asientos, datos y agente de código), la política de métricas de uso está desactivada (403 en las seis tools de métricas), faltan permisos de administración para las exclusiones y la política de revisión (403), y no hay Copilot Spaces ni en la organización ni en la cuenta.
- Proyectos queda cerrada con **52 completadas, 11 parciales y 0 pendientes**; Copilot con 2 completadas y 25 parciales.
- Verificado el render de `GITHUB_COPILOT_GET_COPILOT_CLOUD_AGENT_CONFIGURATION`: ocho valores reales y 0 errores.
- Catálogo: 519 completadas, 212 parciales y 601 sin integrar; 749 bloques `composio` y 0 errores de YAML.

## 0.4.27

- 27 lecturas de **Proyectos y milestones** cerradas: 16 completadas con datos reales y 11 parciales con el motivo concreto.
- Proyectos v2 verificados: el 12 `Hibernation Harness` (privado, 8 items, id 28889268) y los cinco de la cuenta (12 a 8); en `SiberIA-Solutions`, el 1 `dehesaPlatform` con 59 items y la vista 1 «Kamban».
- Campos: 10 por proyecto, con sus ids (`Title`, `Assignees`, `Status`, `Labels`, `Linked pull requests`, `Milestone`…). Milestones: `v0.6.0` con 5 issues abiertos y `0.1.0 · implementación` con 2.
- Items individuales: `325729630` (issue #1, esquema de `.hhproject`) y `252531376` (issue #570 de Fénix). El `item_id` que acepta la tool es el id numérico de la URL del item, no su `node_id`: con el node id la validación lo rechaza por no ser entero.
- Las 11 parciales son de Projects clásicos, retirados de GitHub: tarjetas, columnas, colaboradores, permisos de equipo y de usuario, proyectos de repositorio y de equipo (404), más los dos endpoints REST `projects/fields` que tampoco existen.
- La familia queda con **16 completadas y 11 parciales**; quedan 36 fichas de escritura.
- Verificado el render de `GITHUB_LIST_PROJECT_ITEMS_FOR_USER`: lista y tabla con los items reales del proyecto y 0 errores.
- Catálogo: 481 completadas, 187 parciales y 664 sin integrar; 711 bloques `composio` y 0 errores de YAML.

## 0.4.26

- 40 escrituras de **Seguridad** documentadas con formulario, confirmación y advertencia; no se ejecutó ninguna. 12 son destructivas y llevan aviso `danger`.
- Cubren code scanning (autofix, variant analysis, bases CodeQL, AI Scan, SARIF y configuración por defecto), code security (configuraciones de organización), secret scanning (patrones personalizados, bypass de push protection y alertas), Dependabot (alertas, secretos y acceso), reporte privado de vulnerabilidades y avisos de seguridad del repositorio.
- Cada formulario tiene al menos un campo editable: las listas y objetos (`selected_repository_ids`, `patterns`, `repositories`, `vulnerabilities`, `custom_pattern_settings`) van en `args`, y los formularios que solo necesitaban `owner`/`repo` u `org` los exponen como campos.
- Revisadas las 17 lecturas parciales: siguen bloqueadas. `PersonalBar` y `PersonalComander` ya no tienen alertas abiertas de code scanning (las 30 anteriores están cerradas), secret scanning está desactivado en todos los repositorios y GHAS o la administración de la organización devuelven 403.
- La familia Seguridad queda **69 completadas y 17 parciales, sin fichas pendientes**.
- Verificado el render de `GITHUB_UPLOAD_SARIF_ANALYSIS`: 5 campos (commit, referencia, SARIF, herramienta y validar), botón Ejecutar y 0 errores, sin llamadas a la API.
- Catálogo: 465 completadas, 176 parciales y 691 sin integrar; 679 bloques `composio` y 0 errores de YAML.

## 0.4.25

- 36 lecturas de **Issues** cerradas: 30 completadas con datos reales y 6 parciales con el motivo concreto.
- Datos verificados: el issue `ComposioHQ/composio#5716` (abierto, 2 comentarios, etiqueta `bug`, 1 reacción), el comentario `7435516777`, el evento `38265015550`, 5 cuentas asignables, los tipos `Task`/`Bug`/`Feature` del repositorio y de la cuenta, la etiqueta `bug` (`d73a4a`) y 223 resultados de la búsqueda `repo:ComposioHQ/composio is:issue bug in:title`.
- Milestones: las 5 etiquetas del milestone `v0.6.0` de `hibernation-harness` (`tipo/spec`, `area/contrato`, `area/operativa`, `decision`, `area/camaras`).
- 50 escrituras documentadas con formulario, confirmación y advertencia (17 destructivas); no se ejecutó ninguna. Cubren sub-issues, dependencias de bloqueo, relaciones, artefactos, sugerencias, issue fields, tipos de issue, reacciones, fijado de comentarios y bloqueo de conversaciones.
- Las listas (`labels`, `assignees`, `issue_field_values`) van en `args` porque el formulario envía texto; queda explicado en cada ficha.
- 6 lecturas quedan parciales: ningún issue accesible tiene padre (2) ni artefactos (1), las sugerencias están en despliegue progresivo (1), los tipos de issue de organización exigen administración (1) y los issue fields siguen en vista previa (1).
- La familia queda **82 completadas y 6 parciales, sin fichas pendientes**.
- Verificado el render en vista lectura: `GITHUB_LIST_TIMELINE_EVENTS_FOR_AN_ISSUE` pinta 3 eventos con fecha relativa, `GITHUB_GET_AN_ISSUE` sus campos y etiquetas, y `GITHUB_LOCK_AN_ISSUE` su formulario con selector y botón Ejecutar; 0 errores y ninguna escritura ejecutada.
- Catálogo: 425 completadas, 176 parciales y 731 sin integrar; 639 bloques `composio` y 0 errores de YAML.

## 0.4.24

- 35 lecturas de **Usuarios y perfil** completadas con datos reales: perfil (`jaminsmoke`, id 80690017, 15 repos públicos, alta 2021-03-15), los 2 correos de la cuenta, 30 eventos propios y 25 públicos, 15 repositorios, 5 usuarios globales, permiso `admin` en `obsidian-composio-tools` y salud comunitaria del 42 % con licencia MIT.
- Claves y gists: clave SSH ed25519 (id 125765722), clave pública de firma (`key_id 3380189982652154440`), gist público `67c8397a…` y su revisión `db0e88b5…` (+567 líneas), además de listas vacías de GPG, firma SSH, redes y correos públicos.
- Facturación: 56 líneas de consumo (Copilot Premium Request, 1.499,12 peticiones), resumen de 4 SKU con neto 0 y créditos de IA sin consumo.
- 12 lecturas quedan parciales: API Insights retirada por GitHub (3), cuenta sin secretos de Codespaces (2), gist sin comentarios (1) y endpoints `/user/*` de claves SSH/GPG bloqueados por permisos de cuenta (6).
- La familia queda con **37 completadas y 12 parciales**; quedan 32 fichas de escritura.
- Verificado el render en vista lectura: la ficha `GITHUB_GET_A_USER` pinta sus 2 bloques con datos reales y 0 errores. El `sizer` vacío de las comprobaciones anteriores era el preview de Obsidian en una ventana oculta: sin frames de animación no ejecuta su cola de render.
- Catálogo: 355 completadas, 170 parciales y 807 sin integrar; 537 bloques `composio` y 0 errores de YAML.

## 0.4.23

- 29 lecturas de **Seguridad** completadas con datos reales: avisos globales (Log4Shell, CVSS 10), 71.715 vulnerabilidades del catálogo GraphQL, alertas de Dependabot (`PersonalBar`, 30 alertas; la 50 en `fixed`), code scanning (alerta 1 de `PersonalComander`, 30 análisis de `PersonalBar`), base CodeQL de Java, subida SARIF completa, escaneo con IA y avisos de la organización.
- 17 lecturas quedan parciales con motivo concreto: las configuraciones de seguridad de código y los patrones personalizados exigen GitHub Advanced Security, la organización no tiene avisos ni alertas agregadas, no hay ningún variant analysis creado y el autofix de la alerta probada no existe.
- La familia queda cerrada en lecturas: **29 completadas y 17 parciales**; quedan 40 fichas de escritura.
- Catálogo: 320 completadas, 158 parciales y 854 sin integrar; 467 bloques `composio` y 0 errores de YAML.

## 0.4.22

- 41 lecturas de **Actions y workflows** completadas con datos reales: workflows, ejecuciones, jobs, artefactos, descargas firmadas, retención, permisos, consumos, runners y ajustes de fork.
- Datos verificados: 2 workflows (`CI` y `Release`), 106 ejecuciones, la ejecución `47710616899` con su job, 7 artefactos `capturas-diff` (79.173 bytes) en `Freemings`, retención de 90 días, permisos `read`, `allowed_actions: all` y deprecación del runner 2.320.0.
- 48 lecturas quedan parciales por permisos de administración en `SiberIA-Solutions`, runners alojados no disponibles, límites de caché con 402, ausencia de grupos de concurrencia activos, comentarios de commit y discusiones de equipo.
- La familia queda cerrada en lecturas: **45 completadas y 48 parciales**; quedan 85 fichas de escritura.
- Catálogo: 291 completadas, 141 parciales y 900 sin integrar; 410 bloques `composio` y 0 errores de YAML.

## 0.4.21

- 16 escrituras de **Repositorios** documentadas con formulario, confirmación y advertencia; no se ejecutó ninguna. La familia queda cerrada: **54 completadas y 12 parciales**.
- 9 lecturas de **Licencias y cumplimiento** completadas con datos reales: 13 licencias de uso común, 3 destacadas, MIT y el `LICENSE` del repositorio, 2 códigos de conducta y sus versiones GraphQL. La familia queda **cerrada sin pendientes**.
- Documentadas las diferencias de respuesta: `licenses` en ambas APIs, `details` para códigos de conducta en REST y `codesOfConduct`/`codeOfConduct` en GraphQL, con `url` nula en GraphQL.
- Catálogo: 250 completadas, 93 parciales y 989 sin integrar; 368 bloques `composio` y 0 errores de YAML.

## 0.4.20

- 33 lecturas de **Repositorios** completadas con datos reales: búsqueda, metadatos, lenguajes, métricas, forks, contribuidores, eventos, etiquetas, secretos/variables y plantillas.
- 12 lecturas quedan parciales por rulesets, secretos o custom properties inexistentes, instalaciones de Apps y permisos de administración.
- Las lecturas de la familia están cerradas; quedan 16 fichas de escritura.
- Catálogo: 225 completadas, 93 parciales y 1.014 sin integrar; 339 bloques `composio` y 0 errores de YAML.

## 0.4.19

- 52 escrituras de **Organizaciones** documentadas con formulario, confirmación y advertencia de permisos; no se ejecutó ninguna.
- La familia queda cerrada: **60 completadas y 46 parciales**, sin fichas pendientes.
- Catálogo: 192 completadas, 81 parciales y 1.059 sin integrar; 306 bloques `composio` y 0 errores de YAML.

## 0.4.18

- 8 lecturas de **Organizaciones** completadas con datos públicos: detalle, listas de organizaciones y membresías, repositorios y eventos.
- 46 lecturas quedan parciales por permisos de administración: facturación, secretos/variables, audit log, custom properties, roles, rulesets, hosted compute, private registries y tokens.
- Todas las lecturas de la familia están cerradas; solo quedan 52 fichas de escritura.
- Catálogo: 140 completadas, 81 parciales y 1.111 sin integrar; 254 bloques `composio` y 0 errores de YAML.

## 0.4.17

- 9 lecturas cerradas como parciales con el motivo concreto: `GITHUB_LIST_SPONSORABLES` necesita `read:org`; las dos campañas requieren propietario/security manager y `security_events`; las 6 de Classroom están retiradas desde el 28 de agosto de 2026.
- Patrocinios queda con 1 lectura parcial y 5 escrituras pendientes; Campañas con 2 parciales y 3 escrituras; Classroom con sus 6 lecturas cerradas.
- Catálogo: 132 completadas, 35 parciales y 1.165 sin integrar; 246 bloques `composio` y 0 errores de YAML.

## 0.4.16

- 7 lecturas de **Actividad y feeds** completadas: hilo de notificaciones, feeds, discusión de repositorio y eventos públicos, de red, de usuario y recibidos.
- Documentadas las rutas reales `details` para eventos públicos/red, `events` para usuario/recibidos y `comments.nodes` para comentarios de una discusión.
- La familia queda con 7 lecturas completadas y solo 2 escrituras pendientes.
- Catálogo: 132 completadas, 26 parciales y 1.174 sin integrar; 246 bloques `composio` y 0 errores de YAML.

## 0.4.15

- 17 lecturas de **Notificaciones y social** completadas con datos reales: notificaciones, seguidores, destacados, historial de estrellas, suscripciones de repositorio e hilo y comprobaciones de destacados.
- Quedan 5 lecturas parciales: dos endpoints legacy sin cuerpo booleano, `stargazers` con 404 en repositorios públicos, watchers con 404 fuera del repositorio propio y el marketplace stub de prueba.
- Todas las lecturas de la familia están cerradas; solo quedan las 14 fichas de escritura pendientes.
- Catálogo: 125 completadas, 26 parciales y 1.181 sin integrar; 236 bloques `composio` y 0 errores de YAML.

## 0.4.14

- Las tablas paginadas muestran controles **Anterior/Siguiente** y un indicador de página.
- `pageSize` decide las filas visibles; por defecto 10 cuando `pages` > 1 y `0` desactiva los controles.
- Los controles reutilizan las páginas ya cargadas, sin nuevas llamadas a la API.
- Probado en Obsidian con 23 tags, 5 páginas de 5 filas y navegación entre páginas.

## 0.4.13

- `list` y `table` admiten paginación con `pages` y `pageParam`: acumulan hasta 20 páginas, se detienen en la primera incompleta y cachean cada página por `tool + args`.
- Probado en Obsidian con 23 tags reales repartidos en 5 páginas de 5 elementos, tanto en tabla como en lista.
- Discusiones de equipo y Code Quality quedan documentadas como parciales: los endpoints de discusiones están retirados y Code Quality devuelve 404/403 sin la función habilitada.
- 21 parciales restantes con bloqueos explícitos; 108 fichas completadas y 80 pruebas correctas.

## 0.4.12

- Cierra 20 parciales: 19 fichas de escritura con formularios, acciones y confirmación —sin ejecutar operaciones— y los commits de un gist con datos reales.
- Completa seis lecturas de Contenido y archivos: README del repositorio, README de un directorio, emojis, contenido raw, contenido del repositorio y topics.
- Quedan 14 parciales con bloqueos explícitos: Source Imports retirado, protección y administración de ramas/interacciones, stacks y fusión asíncrona, y protección de tags retirada.
- El catálogo queda con 108 fichas completadas y 214 bloques `composio`; 80 pruebas y build correctos.

## 0.4.11

- `optionsFrom` admite paginación: `pages` (hasta 20), `pageParam`, parada en la primera página incompleta y deduplicación. Los 15 selectores piden hasta 10 páginas de 100 elementos y muestran cuántas páginas usaron si hay más de una.
- Once lecturas nuevas de Pull requests: búsqueda, listado, reviews, comentarios de revisión, revisores solicitados, reacciones, auditoría de comentarios y búsqueda combinada de issues y PRs.
- Siete lecturas quedan parciales por permisos de administración o por falta de datos reproducibles: protección de reviews, tres límites de interacción y las tres operaciones de stacks/fusión asíncrona.
- Tablas de Pull requests ajustadas: archivos sin la columna redundante «Cambios», PRs por commit con fecha de cierre y texto de tabla con corte seguro para rutas largas.
- 80 pruebas y build correctos; la documentación de formularios explica `pages` y `pageParam`.

## 0.4.10

- Los tags de release y los entornos de despliegue también usan `optionsFrom`: se cargan desde `GITHUB_LIST_REPOSITORY_TAGS` y `GITHUB_LIST_ENVIRONMENTS` con el `owner`/`repo` del formulario.
- Seis lecturas nuevas de Pull requests: detalle del PR, commits, archivos, PRs asociados a un commit y las dos comprobaciones de fusión.
- Sin cambios de comportamiento en el código; las opciones dinámicas ya estaban en 0.4.9; 80 pruebas.

## 0.4.9

- Los campos `select` admiten `optionsFrom`: cargan opciones desde una tool de lectura, resuelven `{{owner}}`/`{{repo}}` con el formulario y se recargan al cambiar esos campos.
- 12 campos de rama usan `GITHUB_LIST_BRANCHES` como fuente dinámica; las opciones se cachean por `tool + args` y las `options` estáticas quedan como respaldo.
- Completadas las cinco fichas de escritura de Pull requests que estaban parciales: crear review, enviar review, actualizar PR, marcar listo y fusionar.
- 80 pruebas, incluidas las de extracción de opciones y claves de plantilla.

## 0.4.8

- 19 formularios del catálogo usan selectores para ramas, referencias, estados, tags y entornos, en lugar de texto libre.
- `GITHUB_CREATE_A_PULL_REQUEST` usa ramas reales de `SiberIA-Solutions/WebLandingPage`; los campos abiertos (propietario, repositorio, rutas, búsquedas y cuerpos) siguen siendo texto.
- Las opciones son estáticas y corresponden al ejemplo; la ficha de GitHub explica cómo ajustarlas para otro repositorio.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.7

- 20 de los 34 formularios compatibles incorporan campos opcionales útiles: paginación, estado, orden, rama, ruta, autor, etiquetas, head o recursivo.
- Los campos vacíos se omiten; `per_page` parte de 10 y `recursive` de `true` cuando aplica.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.6

- Las 60 fichas completadas incorporan un ejemplo del bloque compatible además del recomendado: 34 formularios, 25 acciones y 1 `fields`.
- Cada ejemplo compatible usa la misma tool y argumentos que el ejemplo principal; los formularios permiten editar los campos obligatorios y las acciones ejecutan desde un botón.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.5

- Las 60 fichas completadas del catálogo de GitHub incorporan `bloque_recomendado`, `bloque_compatible` y `bloque_incompatible` como propiedades de lista, además del contenido existente.
- Los ejemplos quedan como recomendados; los bloques universales (`value`, `form`, `button`, `actions`) se marcan compatibles y los de colección solo cuando la respuesta o la ficha los respalda.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.4

- Catálogo de GitHub: familia `Commits y git` con 24 fichas nuevas (20 completadas y 4 parciales), incluyendo árbol, blobs, comparaciones, estados, check suites y búsqueda de commits.
- Las parciales quedan así por el endpoint retirado de autores, los autolinks sin datos, la ausencia de gists y la falta de protección clásica en la rama de ejemplo.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.3

- Catálogo de GitHub: familia `Ramas` completa (11 tools de lectura; 10 fichas nuevas), con detalle de rama, protección clásica, rulesets, accesos y políticas de despliegue.
- Los ejemplos de protección y permisos usan formularios; el detalle de rama y las políticas de despliegue se probaron en Obsidian.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.2

- Catálogo de GitHub: completadas las familias de lectura `Búsqueda` (6 tools) y `Releases y tags` (9 fichas nuevas completadas y 2 parciales), con ejemplos de listas, tags y políticas de inmutabilidad.
- Nueva vista `Lectura pendiente` en la Base para trabajar las 677 tools de lectura pendientes por lotes.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.1

- El catálogo de GitHub pasa a ser una Base con vistas de catálogo, progreso, estados, lectura/escritura y familia; el estado se cambia arrastrando tarjetas en el Kanban `Progreso`.
- La documentación de tools se agrupa en `Conexiones/GitHub/Herramientas/`, dejando fuera el catálogo, la Base y los índices.
- Se elimina el generador del catálogo (`bun run catalog`): la Base y sus 1.332 notas son la fuente de verdad.
- Sin cambios en el código del plugin; 76 pruebas.

## 0.4.0

- Nuevo bloque `chart`: arrays numéricos en barras o línea (`labelPath`/`valuePath`), para estrellas, tamaños o cuotas.
- La variante inline `composio:` ahora admite argumentos con `args.*` (`args.owner=...`), con booleanos y números inferidos y caché por tool y argumentos.
- Inline también en Live Preview, con el código visible mientras el cursor está dentro.
- Botón de copiar en los resultados de `button`, `actions` y `form`; `result: notice` ya no pinta el resultado en línea.
- Formatos unificados: `relative`, `short` y `line` en `value`, `image` en `fields` y campo `date` en formularios.
- `src/blocks` reorganizado por familias (`values`, `collections`, `actions`) con base compartida y factory.
- Documentación reorganizada por familias y fichas de herramientas como ejemplos completos (GitHub por Usuario, Repositorios, Revisión, Acciones y Actividad); revisión de bloques también como Canvas.
- 66 pruebas, incluidas las de la serie del gráfico.

## 0.3.11

- Panel de herramientas reorganizado en tres niveles: app → lectura/escritura → grupo funcional. Todos los niveles son plegables, muestran su contador y las apps conectadas van primero.
- 34 grupos funcionales para GitHub (pull requests, issues, actions, organizaciones, equipos, colaboradores, codespaces, agentes, seguridad, etc.). Las 1332 herramientas quedan clasificadas: ninguna cae en «Otras».
- Fuera el límite de 300 y el botón «Mostrar más»: los contadores suman el total (703 de lectura + 629 de escritura) y las filas se crean solo al abrir cada grupo.
- El catálogo de apps se guarda en disco 7 días (`toolkits-cache.json`) y se revalida en segundo plano; el panel muestra la hora de la última actualización.
- Las herramientas se cachean comprimidas en `tools-cache.json.gz`, solo con los campos que usa el panel (~237 KB para 1332 herramientas), con TTL de 10 minutos y 7 días de gracia. Reiniciar Obsidian ya no espera a la red.
- Ajustes → «Caché del catálogo» muestra el tamaño en disco y permite vaciarla.
- El refresco de herramientas y la recarga del panel ya no invalidan la caché de apps al arrancar.
- 58 pruebas, incluidas las de la caché comprimida y la clasificación funcional.

## 0.3.10

- Conexiones deja de mostrar solo lo conectado: lista todas las apps del proyecto (1000 en el catálogo actual), con las conectadas primero y subpestañas **Todas / Conectadas** con contadores.
- La sesión ya no se crea con un allowlist de toolkits, que era lo que limitaba el listado; «Toolkits permitidos» sigue filtrando solo las herramientas del panel. Las sesiones antiguas se renuevan una vez solas.
- El catálogo de apps se guarda en memoria 10 minutos: cerrar y abrir el panel ya no vuelve a esperar la carga.
- Búsqueda de apps en el servidor tras 400 ms sin teclear, para encontrar toolkits fuera de las 1000 precargadas; los resultados se marcan como «del catálogo completo».
- Restaurado el control «Toolkits permitidos» en Ajustes, ausente desde el rediseño de la 0.3.9.
- `src` reorganizado en `api/`, `ui/`, `blocks/` y `lib/`: `main.ts` pasa de ~1340 a ~330 líneas, con los modales, el renderizador de bloques y los helpers compartidos en módulos propios.

## 0.3.9

- Ajustes rediseñados: tarjeta de estado con cifrado, sesión y proyecto; «Probar conexión» con el resultado en línea y un botón para copiar el diagnóstico.
- Las API keys se guardan y se borran desde su propia fila: Enter guarda, la papelera elimina y un campo vacío ya no borra la clave guardada.
- Organización y proyecto separados de lo esencial: la key de organización queda como opcional y el proyecto como etiqueta editable o desplegable tras descubrirlo.
- Panel lateral con navegación lista → detalle, herramientas agrupadas por app, insignia de escritura y contador fijo con «Mostrar más».
- El panel avisa cuando la app de una herramienta no está conectada y permite conectarla sin salir del detalle.
- Las acciones de escritura del panel respetan el permiso de Ajustes y piden confirmación mostrando los argumentos.
- Resultado con Copiar e Insertar, y conexiones ordenadas con las conectadas primero.
- Código del panel y de los ajustes en `src/view.ts` y `src/settings.ts`; `isWriteTool` se comparte desde `src/blocks.ts`.
- Capturas nuevas del panel y de los ajustes en `docs/images/`.

## 0.3.8

- Avisos de la revisión del catálogo resueltos: `src/secure.ts` codifica en base64 sin `Buffer` y `src/blocks.ts` deja de castear un valor ya tipado.
- `minimatch` 11 en dependencias de desarrollo mediante un override para `eslint-plugin-n`, fuera del advisory `>=7.0.0 <11.0.1`.
- GitHub certifica la procedencia de `main.js`, `manifest.json` y `styles.css` con `actions/attest-build-provenance`.
- `README.md` pasa a inglés (el texto que muestra el directorio); el español queda en `README.es.md`.

## 0.3.7

- El mapeo de los controles de ajustes sale a `src/settings-mapping.ts`, con 11 pruebas nuevas (36 en total).
- Hook de pre-commit en `.githooks` que ejecuta lint, pruebas y build; se activa una vez con `bun run setup:hooks`.

## 0.3.6

- Ajustes migrados a la API declarativa de Obsidian (`getSettingDefinitions`): ahora aparecen en la búsqueda de ajustes y están agrupados en Conexión, Bloques y Diagnóstico.
- Los controles simples (URL, User ID, toolkits, TTL, permiso de escritura) se guardan solos; las API keys mantienen su campo con botón Guardar y el cifrado.
- `setControlValue` pasa por `saveSettings`, así que nunca se escriben claves en claro.

## 0.3.5

- ESLint con el plugin oficial de Obsidian (`eslint-plugin-obsidianmd`) y `bun run lint`, sin errores ni avisos.
- 25 pruebas con `bun test` para el parseo de bloques y los formatos (`getByPath`, plantillas, números, fechas, enlaces, booleanos).
- Descripción del manifiesto sin la palabra «Obsidian», como pide el validador.
- El CI ejecuta pruebas y lint además del build.

## 0.3.4

Correcciones para la revisión del catálogo de Obsidian:

- La vista del panel ya no se desmonta en `onunload`, como piden las guías.
- Los intervalos de refresco de los bloques se registran en su ciclo de vida (`registerInterval`).
- Fuera el `h2` con el nombre del plugin en Ajustes.

Sin cambios de comportamiento visibles.

## 0.3.3

- Descripción del manifiesto en inglés, para el catálogo internacional: «Run your Composio tools from Obsidian with a side panel and embeddable note blocks.»
- Ficha de la comunidad y notas de release guardadas en `docs/`.
- README ampliado: requisitos, instalación, ejemplo de bloque y privacidad de red.

## 0.3.2

Plugin de Obsidian que conecta con Composio para listar y ejecutar las herramientas de tus apps conectadas, tanto desde un panel lateral como desde bloques dentro de las notas.

### Bloques de nota

Todo se escribe en un bloque de código `composio` con YAML:

- `value` — un dato de una tool de lectura, con formato, enlace y refresco.
- `fields` — varios datos de una sola llamada en filas etiqueta/valor.
- `list` — un array con plantilla por elemento.
- `table` — un array en columnas, con formatos y enlaces.
- `form` — campos rellenables que alimentan una tool.
- `button` y `actions` — una o varias acciones, con confirmación e inserción del resultado en la nota.
- `insert` — pega el resultado en el cursor o al final de la nota.

Todos comparten caché por `tool + args`, TTL, refresco manual o por intervalo, variables (`{{title}}`, `{{content}}`, `{{selection}}`…) y respeto al permiso de escritura.

### Capturas

![Panel de Composio](ObsidianVaultEngine/Público/Documental/docs/images/panel/panel.png)

![Bloque de nota](ObsidianVaultEngine/Público/Documental/docs/images/blocks/bloque.png)

### Instalación

1. Descarga `main.js`, `manifest.json` y `styles.css` del release.
2. Cópialos a `<bóveda>/.obsidian/plugins/vault-engine/`.
3. Activa **Vault Engine Tools** en Ajustes → Plugins de la comunidad.
4. Pega tu Project API key de Composio en Ajustes → Vault Engine Tools.

### Requisitos

- Obsidian 1.15.1 o superior, en escritorio.
- Cuenta de Composio con al menos una app conectada.

### Cambios

- Autor corregido a JaminSmoke.
- `minAppVersion` ajustado a 1.15.1 y campo `license` fuera del manifiesto.

## 0.3.1

- Corrige el autor del plugin a JaminSmoke y sube la versión para republicar el manifiesto.

## 0.3.0

- Añade `type: fields`, fichas de GitHub (ramas, workflows, notificaciones, búsqueda, crear PR) y documentación de la bóveda.
- Añade `type: form`, `type: table` e inserción de resultados en botones.
