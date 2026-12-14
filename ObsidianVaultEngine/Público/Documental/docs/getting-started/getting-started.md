# Primeros pasos

En esta página dejas el plugin listo para usar: instalarlo, guardar tu clave,
conectar una app y ver tu primer bloque funcionando en una nota.

Al terminar tendrás una app conectada (por ejemplo GitHub) y un bloque que
consulta un dato real. Después puedes seguir con [Panel y uso](usage.md),
[Bloques](blocks.md) y [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md).

## Antes de empezar

Necesitas:

- Obsidian **1.15.1** o superior, en escritorio.
- Una cuenta de [Composio](https://composio.dev) con acceso a su panel.
- La **Project API key** de tu proyecto de Composio. La encontrarás en
  **Settings → Project Settings → API Keys**.

El plugin guarda la clave en el almacén seguro de Obsidian (SecretStorage),
nunca como texto sin proteger en los ajustes del plugin. El detalle de
encriptación, permisos y rotación está en [Seguridad](ObsidianVaultEngine/Público/Documental/docs/security.md).

**Permisos y escritura.** Por defecto, el plugin arranca en modo de solo
lectura. Las acciones que escriben en tus apps (crear, actualizar o borrar
algo) necesitan además tu permiso expreso en Ajustes y, normalmente, una
confirmación justo antes de ejecutarse. Puedes empezar conectando una app y
probando con lecturas; la escritura se activa cuando tú decidas.

## 1. Instalar el plugin

**Desde el catálogo de la comunidad** (la forma habitual):

1. Ajustes → Plugins de la comunidad → Explorar.
2. Busca «Vault Engine Tools», instálalo y actívalo.

**A mano**, si lo descargas de las releases de GitHub:

1. Descarga `main.js`, `manifest.json` y `styles.css` del
   [último release](https://github.com/jaminsmoke/obsidian-vault-engine/releases/latest).
2. Cópialos en la carpeta de plugins de tu bóveda:
   `<tu bóveda>/.obsidian/plugins/vault-engine/`.
3. Activa **Vault Engine Tools** en Ajustes → Plugins de la comunidad.

## 2. Guardar la clave del proyecto

Sin clave guardada, el **asistente de configuración** se abre solo al activar
el plugin. Te guía paso a paso: crear la clave, probarla, conectar una app e
insertar un bloque de ejemplo. Puedes saltarlo y volver cuando quieras,
desde el comando *Abrir asistente de configuración de Composio* o desde el
botón en Ajustes.

Para hacerlo a mano, en Ajustes → Vault Engine Tools:

1. Pega la **Project API key** de tu proyecto.
2. Opcional: limita el plugin a unas apps concretas escribiendo sus nombres
   separados por comas (por ejemplo `github, gmail, slack`). Si lo dejas
   vacío, el plugin puede usar todas las apps del proyecto.
3. Pulsa **Probar conexión**.

> **Recomendado:** crea una **clave acotada** con solo los permisos que usa el
> plugin, en vez de una clave con acceso total al proyecto. Los cuatro
> permisos mínimos están en [Seguridad](ObsidianVaultEngine/Público/Documental/docs/security.md#clave-acotada-recomendada).

Al guardar, el plugin prueba la clave contra Composio y te muestra el
resultado bajo el campo:

- Si la clave es válida, queda guardada y la tarjeta de estado lo refleja.
- Si Composio la rechaza, se conserva la clave anterior (si la había): no se
  sustituye por una clave que no funciona.
- Si falla la red, la nueva clave se conserva igualmente; podrás comprobarla
  al recuperar la conexión.

La **tarjeta de estado** incluye un resumen de seguridad (cómo se guarda la
clave, alcance, escritura, apps permitidas y dirección del servidor). Si
algo aparece en aviso, pulsa su acción para ir directamente a corregirlo.

![Ajustes de Composio](ObsidianVaultEngine/Público/Documental/docs/images/getting-started/ajustes.png)

## 3. Elegir un User ID

El **User ID** es el identificador con el que el plugin se presenta dentro de
tu proyecto de Composio. No es tu contraseña ni tu email: es una etiqueta,
como `mi-usuario` o `obsidian-user`, bajo la que quedan registradas las
cuentas conectadas.

- Si ya conectaste apps en Composio, usa el **mismo User ID** con el que las
  vinculaste; si no, verás las cuentas de otro identificador.
- Si es tu primera conexión, puedes empezar con `obsidian-user`.
- Puedes cambiarlo cuando quieras desde Ajustes (te pedirá confirmación).
  Al cambiarlo se crea una sesión nueva y pasan a verse las cuentas de ese
  identificador; las conexiones anteriores no se borran, solo cambian de
  User ID. Vuelve al identificador anterior para verlas de nuevo.

## 4. Conectar tu primera app

Con la clave guardada, abre **Ajustes → Vault Engine → Integraciones →
Composio → Herramientas** y
entra en **Conexiones** (o usa el comando *Conectar una app con Composio*):

1. Busca la app que quieres conectar (por ejemplo, GitHub). Puedes filtrar
   por las que ya están conectadas con la pestaña **Conectadas**.
2. Pulsa **Conectar**. Se abre una página de Composio en tu navegador del
   sistema (el Connect Link).
3. Autoriza el acceso en esa página y vuelve a Obsidian. El plugin espera
   hasta que la cuenta aparece como **activa**; puede tardar unos segundos.
4. Una app puede tener **varias cuentas** (por ejemplo, dos cuentas de
   GitHub): usa **Añadir cuenta** para sumar otra y elige cuál usar al
   ejecutar cada herramienta, desde el selector de cuenta del panel o en el
   propio bloque.

El detalle de pestañas, búsqueda y cuentas está en
[Panel y uso](usage.md#conexiones-y-cuentas).

![Conexiones de Composio](ObsidianVaultEngine/Público/Documental/docs/images/panel/conexiones.png)

## 5. Tu primer bloque

Un **bloque** es un fragmento de nota que consulta tu app conectada y pinta
el resultado ahí mismo. Abre una nota nueva y pega este bloque `composio`;
muestra el nombre y las estrellas de un repositorio público de ejemplo en
una sola consulta:

````markdown
```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
props:
  - path: full_name
    label: Repository
  - path: stargazers_count
    label: Stars
    format: number
args:
  owner: obsidianmd
  repo: obsidian-releases
```
````

Cambia `owner` y `repo` por un repositorio de tu cuenta conectada. Si todo
va bien, verás el nombre y el número de estrellas ya actualizados.

No hace falta escribir los bloques a mano: puedes insertarlos desde el
submenú **Composio** de la barra de edición, o con el comando *Insertar
bloque*, eligiendo la herramienta y el tipo de bloque. Los tipos
disponibles son `value`, `fields`, `list`, `table`, `chart`, `timeline`,
`button`, `actions` y `form`, más la variante en línea `composio:` para
meter un valor dentro de una frase.

Cada tipo, sus campos, las variables (por ejemplo `{{title}}` o
`{{selection}}`) y la actualización de datos están explicados en
[Bloques](blocks.md).

![Bloque en una nota](ObsidianVaultEngine/Público/Documental/docs/images/blocks/bloque.png)

## Siguiente paso

- [Panel y uso](usage.md): abrir el panel, herramientas y
  conexiones, ejecutar e insertar.
- [Bloques](blocks.md): los nueve tipos de bloque, con ejemplos.
- [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md): automatizar con Lógica, workflows
  y work pages.
- [Seguridad](ObsidianVaultEngine/Público/Documental/docs/security.md): clave acotada, modo seguro y acciones de
  escritura.
