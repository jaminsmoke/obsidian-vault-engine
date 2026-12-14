# 🖥️ Panel y uso

El panel es tu centro de control: desde aquí conectas apps, revisas cuentas y
compruebas que todo está bien antes de ejecutar herramientas en tus notas. Los bloques que consultas en las notas se explican en
[Bloques](blocks.md); conectar una app por primera vez está en
[Primeros pasos](getting-started.md#4-conectar-tu-primera-app).

## Abrir el panel

El panel vive en **Ajustes → Vault Engine → Integraciones → Composio →
Herramientas** y puedes abrirlo de
tres formas equivalentes:

- Con el **icono de puzzle** de la barra lateral.
- Con el comando **Abrir ajustes** (o **Abrir herramientas de Composio**, que va directo al panel).
- Desde el elemento **Vault Engine** de la barra de estado.

Si todavía no has guardado la clave del proyecto, el panel te muestra un
aviso con un botón para ir a Ajustes; no verás la lista de conexiones hasta
completar ese paso.


## Conexiones y cuentas

En **Conexiones** tienes la lista de apps de tu proyecto y de las cuentas
vinculadas bajo el User ID activo.

- **Todas / Conectadas.** Dos pestañas para ver todas las apps del proyecto
  o solo las que ya tienen cuenta bajo el User ID actual.
- **Buscar.** Escribe para filtrar por nombre en lo ya cargado; si buscas
  una app que no aparece, la búsqueda en el catálogo completo la encuentra.
- **Conectar.** Abre la página de autorización de Composio en el navegador
  del sistema y espera hasta que la cuenta queda activa.
- **Varias cuentas por app.** Una app conectada muestra sus cuentas; con
  **Añadir cuenta** sumas otra (por ejemplo, dos cuentas de GitHub) y
  eliges cuál manda en cada ejecución.
- **Herramientas de la app.** Al desplegar una app ves, a modo informativo,
  qué herramientas ofrece agrupadas por lectura y escritura. Esta vista no
  ejecuta herramientas ni inserta bloques: para eso están los bloques en
  tus notas y el menú de inserción.

El comando **Conectar una app con Composio** hace lo mismo sin abrir el
panel antes.

![Conexiones de Composio](ObsidianVaultEngine/Público/Documental/docs/images/panel/conexiones.png)

La instalación y los ajustes comunes (clave del proyecto y User ID) están
paso a paso en [Primeros pasos](getting-started.md). Sin
clave guardada, este panel te lo recuerda y te lleva a Ajustes; el detalle
de permisos y almacenamiento de la clave está en [Seguridad](ObsidianVaultEngine/Público/Documental/docs/security.md).

## Ejecutar e insertar desde tus notas

El trabajo diario no ocurre en el panel, sino en las notas:

- **Insertar un bloque.** Usa el submenú **Composio** de la barra de edición
  (Editing Toolbar) o el comando *Insertar bloque*. Eliges la
  herramienta y el tipo; el bloque queda escrito en la nota, listo para usarse.
- **Ejecutar.** Los bloques de lectura se actualizan al abrir la nota si su
  copia ha caducado, o con su botón de refrescar; los botones y formularios
  se ejecutan al pulsarlos. En workflows, la ejecución se lanza desde el
  propio workflow o su work page (ver [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md)).

El bloque insertado puede recordar qué cuenta usar. Al compartir una nota,
quita ese campo y usa datos de ejemplo: una nota compartida no debería
llevar tus cuentas ni tus recursos reales. Sustituye también los nombres de
ejemplo (`RECURSO_EJEMPLO_…`, correos `example.com`) por los de tu entorno
antes de ejecutar.

**Modo seguro.** Con el modo seguro activo, fuera de las carpetas de
confianza los bloques de lectura no se autoejecutan al abrir la nota:
muestran un botón para cargarlos a mano. Es una protección para notas
descargadas o compartidas por otros. El detalle está en
[Seguridad](ObsidianVaultEngine/Público/Documental/docs/security.md).

### Barra de edición (Editing Toolbar)

Composio se apoya en **Editing Toolbar** para añadir su menú a la barra de
formato de las notas, en lugar de mantener una barra propia. El submenú
**Composio** ofrece:

- **Insertar bloque**: selector genérico de herramienta y tipo.
- **Insertar bloque: valor / campos / lista / tabla / gráfico / cronología /
  formulario / acciones / botón**: inserta directamente cada tipo de bloque.

Editing Toolbar es una dependencia: su barra aporta las acciones de edición
de texto y documentos, y el plugin añade ahí su menú. Puedes instalarla con
tu permiso desde el primer aviso y desde Integraciones en Ajustes. Si no está
disponible, los comandos de inserción siguen en la paleta de comandos.

## Lógica (automatización avanzada)

Con la Project API key, los workflows (`.workflow`) y work pages viven bajo
`ObsidianVaultEngine/Público/Lógica/` y `ObsidianVaultEngine/Privado/Lógica/` (en plano o en carpetas libres). Usa
los comandos **Crear workflow en Lógica…** y **Crear work page en Lógica…**.
Esto es la parte avanzada del manual: empieza por
[Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md) cuando ya uses bloques con soltura.

![Ajustes de Composio](ObsidianVaultEngine/Público/Documental/docs/images/getting-started/ajustes.png)

## Ajustes del plugin

Ajustes → Vault Engine Tools se organiza por páginas:

- **General**: idioma del plugin y subpágina **Bóvedas**. Ahí ves el Project
  Vault (raíz, git y publicación), las zonas **Privada** y **Pública** con su
  número de subbóvedas, cada subbóveda con tipo y acceso público, y los avisos
  de contención. Cada nodo tiene **Abrir panel**, un dashboard que navega de
  Project a Zona y SubVault sin cerrarse. Su título identifica el nodo y su
  ámbito, y una cabecera con chips resume track, publicación, visibilidad,
  candado en privados y número de problemas; los datos secundarios (id, ruta,
  tipo y zona) quedan debajo. A la izquierda, un sidebar estilo Ajustes
  reúne el árbol de nodos (Proyecto → Zonas → SubVaults, con el contador de
  problemas de cada uno) y el menú de secciones del nodo elegido —Alertas,
  Detalles, Salud, Reglas, Herencia y Avanzado—, y el visor muestra una sola
  sección cada vez: al abrirse, Detalles (con el contador de Alertas visible en
  su ítem). Salud usa icono y palabra, nunca solo color. Abrir el protocolo,
  copiar su ruta o su JSON, re-descubrir y ver el JSON en RAW viven en
  **Avanzado**. Las alertas se leen como callouts con título humano y el
  código técnico en pequeño, y mantienen sus acciones (abrir, copiar y corregir
  `zone_mismatch` sin mover carpetas).

  **Reglas** reúne, en una sola sección, tus reglas personalizadas (grupo
  «Tus reglas») y las del sistema (grupo «Del sistema», con candado). Las tuyas
  se definen por ámbito desde el catálogo cerrado (hoy: máx. líneas por
  archivo, lint del proyecto, enlaces y markdown limpio; al elegir el tipo en el alta, una
  descripción breve explica qué comprueba cada uno), se heredan hacia abajo y
  se ven en cada panel con su origen; en un
  nivel inferior puedes apagarlas o estrechar sus parámetros, nunca aflojar lo
  heredado, y puedes **bloquearlas** en un nivel para que no se puedan tocar
  desde abajo (solo ese nivel las desbloquea; bloqueada ≠ apagada: se sigue
  evaluando). Se guardan con el pie fijo de cambios junto al título y el
  acceso. Su estado se evalúa al abrir el panel (escaneo
  acotado del subárbol: si queda parcial se dice «sin comprobar del todo») y se
  ve en Salud y en cada fila: Cumple, No cumple con los peores casos, o Apagada.
  El lint de código (`lintClean`) es la excepción: no se auto-ejecuta —delega
  en el script `lint` del `package.json` de la subbóveda (nunca un comando del
  protocolo) y se lanza solo tras confirmar el comando exacto al pulsar
  «Ejecutar lint» en su fila (con modo seguro activo y carpeta no confiable no
  se ejecuta)—; `linkCheck`
  comprueba automáticamente enlaces y referencias de workflows del ámbito.
  Opcionalmente, en **Avanzado** puedes instalar la **puerta de commit**: un
  hook opt-in (con confirmación y desinstalación que restaura el estado
  anterior) que bloquea commits cuyas líneas o lint violen tus reglas;
  los enlaces solo avisan.

  **Detalles** reúne el nombre de ese ámbito —editable en Proyecto y SubVault
  (el del Proyecto solo se cambia en su panel) y fijo en Zona— junto a sus
  datos de solo lectura (id y ruta en Proyecto; ruta y conteos en Zona; ruta en
  SubVault).

  **Herencia** muestra solo el Acceso a público: su fila dibuja la línea de
  herencia Proyecto → Zona → SubVault con el valor de cada nivel, el nodo que
  gana marcado y el efectivo del borrador con su fuente, todo en vivo mientras
  editas. La fila no aplicable (el acceso fuera de la Lógica privada) se
  muestra atenuada con su motivo. El acceso se elige con un control segmentado (Heredar o Sin definir ·
  Denegar · Permitir; en Proyecto y Zona es el valor *por defecto* para sus
  Lógica privadas) con aviso inline antes de dejar el efectivo en Permitir y
  confirmación al guardar. Ese efectivo coincide con lo que se guardará y es
  el que aplica el motor cuando una Lógica privada intenta llamar a una pública. Un pie fijo refleja
  los cambios («● 2 cambios», con la lista al pasar el ratón), deshabilita
  Guardar sin cambios y pide confirmación antes de descartar el borrador al
  navegar o cerrar. También puedes
  organizar documentos o inicializar el proyecto. Si la bóveda aún no es un Project
  Vault, la página ofrece crearlo. La fila **Ajustes de Obsidian** decide si
  la higiene puede editar `.obsidian/app.json` (preguntar, permitido o no
  aplicar) para ocultar ruido y detectar todas las extensiones.
- **Integraciones**: tres subpáginas:
  - **Composio**: resumen de la clave y el User ID, y dentro de ella:
    - **Estado**: conexión y semáforo de seguridad.
    - **Conexión**: Project API key, User ID y cuentas conectadas.
    - **Catálogo**: toolkits permitidos, política de escritura, cachés y tools.
    - **Herramientas**: panel de conexiones y catálogo de apps.
  - **Plugins de Obsidian**: instalación asistida, plugins recomendados y
    revisión de integraciones.
  - **Obsidian**: panel Details al abrir un workflow y enlace a los ajustes de
    Obsidian.
- **Seguridad**: modo seguro, carpetas de confianza y hosts de imagen.
- **Avanzado**: URL base de la API.

## Integraciones opcionales

Tres plugins de Obsidian amplían Composio. Son opcionales y nunca se
instalan sin tu permiso: en Ajustes → Integraciones → **Plugins de Obsidian**
ves su estado y decides qué permites (comando *Revisar integraciones
opcionales*).

- **Editing Toolbar** (arriba): añade el menú Composio a la barra de
  edición. Sin él, los comandos de inserción siguen en la paleta.
- **Dataview**: permite que los workflows consulten tus notas (un nodo de
  consulta) y que un desplegable de formulario se llene con tus notas en
  vez de con una herramienta. Sin Dataview, el resto funciona igual y solo
  fallan esas funciones concretas, con un aviso claro.
- **Templater**: permite que un workflow cree notas desde una plantilla
  usando los datos que obtiene. Solo crea notas nuevas; no añade texto a
  notas existentes ni sobrescribe ninguna.

Si activas la **instalación automática (experimental)**, el plugin consulta
las versiones y te enseña la lista exacta (nombre, repositorio y versión)
antes de descargar nada; al aceptar los instala y habilita, y si algo falla te
dice qué plugin y por qué. Usa una interfaz interna de Obsidian que puede
cambiar entre versiones. Desactívala para hacerlo a mano desde el catálogo de
la comunidad.

Un ejemplo breve con Dataview: un desplegable cuyos valores salen de tus
notas en vez de escribirlos a mano.

```composio
type: form
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
fields:
  - key: nota
    type: select
    optionsFrom:
      dataview:
        query: TABLE file.mtime FROM "Notas" LIMIT 50
        valuePath: File
        labelPath: File
```

`valuePath` elige qué valor se envía y `labelPath` qué etiqueta se muestra;
si los omites se usan `value`, `File` o `path`. El detalle de este nodo y
del de Templater está en [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md).

**Idioma.** El plugin sigue por defecto el idioma de Obsidian; puedes forzar
español o inglés en Ajustes → General. Los mensajes que devuelve Composio se
añaden como detalle: los fallos conocidos (clave inválida, cuenta sin conectar)
se explican en tu idioma y el texto original queda al final.

## Siguiente paso

- [Bloques](blocks.md): qué pinta cada tipo de bloque y cómo se
  actualizan los datos.
- [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md): automatizar con Lógica, workflows
  y work pages.
- [Seguridad](ObsidianVaultEngine/Público/Documental/docs/security.md): clave acotada, modo seguro y acciones de
  escritura.
