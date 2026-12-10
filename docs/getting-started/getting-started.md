# Primeros pasos

Esta página deja el plugin listo para usar: instalar, conectar con Composio y ejecutar tu primer bloque en una nota. El resto del manual sigue a partir de aquí: [Panel y uso](../panel/usage.md), [Bloques](../blocks/blocks.md) y [Workflows](../workspaces/workflows.md).

## Antes de empezar

- Obsidian **1.15.1** o superior, en escritorio.
- Una cuenta de [Composio](https://composio.dev) con al menos una app conectada (por ejemplo, GitHub) y su **Project API key**.
- La clave se guarda en el **SecretStorage** de Obsidian, nunca en claro en `data.json`. Para el detalle de cifrado, permisos y rotación, ver [Seguridad](../security.md).

## 1. Instalar el plugin

**Desde el catálogo de la comunidad** (forma habitual):

1. Ajustes → Plugins de la comunidad → Explorar.
2. Busca «Composio Tools», instálalo y actívalo.

**Manual**, si lo descargas de las releases de GitHub:

1. Descarga `main.js`, `manifest.json` y `styles.css` del [último release](https://github.com/jaminsmoke/obsidian-composio-tools/releases/latest).
2. Cópialos a `<bóveda>/.obsidian/plugins/composio-tools/`.
3. Activa **Composio Tools** en Ajustes → Plugins de la comunidad.

## 2. Guardar la clave del proyecto

Sin clave guardada, el **asistente de configuración** se abre solo (también puedes abrirlo con el comando *Abrir el asistente de configuración de Composio* o desde el botón en Ajustes). Te guía para crear la clave, probarla, conectar una app e insertar un bloque de ejemplo; puedes saltarlo y volver cuando quieras.

Automáticamente, en Ajustes → Composio Tools:

1. Pega la **Project API key** de tu proyecto de Composio.
   - En Composio: Settings → Project Settings → API Keys.
2. Opcional: limita los toolkits con una lista separada por comas (`gmail, github, slack`).
3. Pulsa **Probar conexión**.

> Recomendado: crea una **clave acotada (scoped)** con solo los permisos que usa el plugin, en vez de una clave con acceso total. Los cuatro permisos están listados en [Seguridad](../security.md#clave-acotada-recomendada).

Al guardar, el plugin prueba la clave contra Composio y muestra el resultado bajo el campo. Si Composio la rechaza (401 o 403) se conserva la clave anterior; un fallo de red no descarta la nueva. La tarjeta de estado incluye un **semáforo de seguridad** (almacén, alcance, escritura, toolkits, URL base).

![Ajustes de Composio](../images/getting-started/ajustes.png)

## 3. Elegir un User ID

El **User ID** es tu identificador dentro del proyecto de Composio (por ejemplo `mi-usuario` o `obsidian-user` si es tu primera conexión). No es un login: es el `user_id` con el que el plugin crea la sesión y bajo el que se ven las cuentas conectadas.

- Si ya conectaste apps en Composio, usa el mismo User ID con el que las vinculaste.
- Si cambias el User ID, se crea una sesión nueva; las cuentas visibles pasan a ser las de ese identificador.
- Puedes cambiarlo cuando quieras desde Ajustes (con confirmación).

## 4. Conectar tu primera app

Con la clave guardada, en la vista derecha **Conexiones** (o con el comando *Conectar una app con Composio*):

1. Busca la app (por ejemplo, GitHub) en la lista del proyecto.
2. Pulsa **Conectar**: se abre el Connect Link en el navegador del sistema.
3. Autoriza en Composio y espera a que la cuenta quede **ACTIVE**; el plugin espera hasta entonces.
4. Una app puede tener varias cuentas: usa **Añadir cuenta** para sumar otra y elige la cuenta al ejecutar una tool.

El detalle de subpestañas, búsqueda y cuentas está en [Panel y uso](../panel/usage.md#conexiones-vista-lateral).

![Conexiones de Composio](../images/panel/conexiones.png)

## 5. Tu primer bloque

Abre una nota y pega un bloque `composio`. Este muestra, en una sola llamada, el nombre y las estrellas de un repositorio público de ejemplo:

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

Sustituye `owner` y `repo` por un repositorio de tu cuenta conectada. Los tipos disponibles son `value`, `fields`, `list`, `table`, `chart`, `timeline`, `button`, `actions` y `form`, más la variante en línea `composio:` dentro de una frase. Cada tipo, sus campos, las variables (`{{title}}`, `{{content}}`, `{{selection}}`…) y la caché están en [Bloques](../blocks/blocks.md); también puedes insertarlo desde el submenú **Composio** de Editing Toolbar o con el comando *Insertar marco Composio*.

![Bloque en una nota](../images/blocks/bloque.png)

## Siguiente paso

- [Panel y uso](../panel/usage.md): abrir el panel, herramientas y conexiones, ejecutar e insertar.
- [Workflows](../workspaces/workflows.md): automatizar con workspaces, workflows y work pages.
- [Seguridad](../security.md): clave acotada, modo seguro y acciones de escritura.
