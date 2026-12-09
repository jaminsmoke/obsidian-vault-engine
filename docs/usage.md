---
tags:
  - composio
  - plugin
  - uso
---

# 🖥️ Panel y uso

## Barra de documento

En notas `.md` en modo edición, **Editing Toolbar** aporta la barra de formato. Composio añade a esa barra un submenú **Composio** para insertar sus bloques, sin mantener una segunda barra propia.

## Abrir el panel

- Icono de puzzle en la barra lateral.
- Comando **Abrir panel de Composio**.
- Elemento **Composio** de la barra de estado.

![[panel.png|380]]

## Configuración

La instalación y los ajustes comunes están en la sección [Configuration del README](https://github.com/jaminsmoke/obsidian-composio-tools#configuration). Usa la clave de tu proyecto y el User ID con el que vinculaste tus cuentas. Si es tu primera conexión, puedes empezar con `obsidian-user`.

Sin clave guardada, el **asistente de configuración** se abre solo (comando *Abrir el asistente de configuración de Composio*, o el botón en Ajustes). Guía crear la clave, probarla, conectar una app e insertar un bloque de ejemplo; se puede saltar y volver a abrir. La tarjeta de estado incluye un **semáforo de seguridad** (almacén, alcance, escritura, toolkits, URL base).

Al guardar la Project API key, el plugin la prueba contra Composio y muestra el resultado bajo el campo. Si Composio la rechaza (401 o 403) se conserva la clave anterior; un fallo de red no descarta la nueva.

![[ajustes.png|440]]

## Agentes: CLI primero

El **CLI oficial de Obsidian** es la vía preferida para trabajar con la bóveda: notas, búsqueda, comandos, ajustes, historial, consola y revisiones visuales con capturas. Funciona en segundo plano y no necesita PowerShell ni traer la ventana al frente.

El **MCP local** (Local REST API) queda como alternativa estructurada para contenido, parches con `ifMatch` y eventos. Comparativa en [[Agents]].

### MCP local

El plugin **Local REST API** puede exponer un servidor MCP con acceso a la bóveda (lectura/escritura, búsqueda, comandos). La URL, el certificado y la clave van en la configuración del propio plugin; no las pegues en notas ni las subas al repo. Obsidian tiene que estar abierto: si se cierra, el agente pierde la conexión. Detalles de esta máquina: nota privada `Privado/Entorno local` (fuera de git).



## Conexiones (vista lateral)

La vista derecha es solo **Conexiones**:

- Lista las apps del proyecto. Las cuentas visibles corresponden al User ID activo.
- Subpestañas **Todas** / **Conectadas**, búsqueda local y búsqueda en el catálogo completo.
- **Conectar** abre el Connect Link en el navegador del sistema y espera hasta que la cuenta queda `ACTIVE`.
- Una app conectada muestra sus cuentas y **Añadir cuenta** (varias cuentas por app).
- Al expandir una app verás sus tools (Lectura / Escritura) de forma informativa, con badge **Documentada** si hay ficha en la bóveda. La vista **no** ejecuta ni inserta bloques.

El comando **Conectar una app con Composio** sigue disponible y usa el mismo flujo.

![[conexiones.png|380]]

## Ejecutar e insertar

- **Insertar marco:** submenú Composio de Editing Toolbar o comando *Insertar marco Composio*.
- **Ejecutar:** bloques `composio` en la nota, workflows, o el formulario de un marco ya insertado.

El bloque insertado puede incluir la cuenta en `account`. Al compartir, quita ese campo y usa datos de ejemplo. Sustituye `RECURSO_EJEMPLO_…` y correos de `example.com` por los de tu entorno. Con **modo seguro** activo, fuera de carpetas de confianza los bloques de lectura muestran «Cargar». Detalle en [[Seguridad]].

### Editing Toolbar

**Editing Toolbar** es una dependencia de Composio: se ofrece en el primer aviso y en Ajustes → Integraciones, y la instalación automática puede dejarla lista con el consentimiento. Composio añade a su barra un submenú **Composio** con:

- **Insertar marco Composio** (selector genérico de tool y tipo).
- **Insertar marco: valor / campos / lista / tabla / gráfico / cronología / formulario / acciones / botón**.

Si Editing Toolbar no está disponible, los mismos comandos siguen en la paleta de comandos. No hay una barra propia de Composio.

## Workspaces

En Ajustes, **Usar Workspaces** (con Project API key) activa la raíz `Workspaces/`: paquetes con `workspace.json`, workflows `.workflow` y work pages. El explorador muestra etiquetas y un «+» para crear family, workspace, workflow o work page. Detalle y nodos en [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]. Ejemplo canónico: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]].

## Integraciones opcionales

Composio usa **Editing Toolbar** como dependencia para la barra de edición, y puede trabajar con **Dataview** y **Templater** si los tienes instalados y habilitados. Son opcionales: en Ajustes → **Integraciones** (o con el comando *Revisar integraciones opcionales*) ves su estado y decides qué permisos das. Al guardar el consentimiento, **Instalación automática (experimental)** instala y habilita los plugins marcados; puedes desactivar ese ajuste para usar el flujo manual de Complementos. Usa una API interna de Obsidian y puede cambiar entre versiones. Sin Dataview/Templater, todo lo demás funciona igual; sin Editing Toolbar no hay barra, pero los comandos de inserción siguen disponibles.

Con Dataview permitido, los workflows tienen un nodo **Consulta de Dataview**: `query` acepta DQL `LIST` o `TABLE` y `limit` recorta las filas. Sirve para usar notas de la bóveda como entrada de un flujo; el detalle está en [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

Con Templater permitido, el nodo **Crear nota con Templater** genera notas desde una plantilla con los datos del workflow. Solo crea notas; no añade ni sobrescribe. Detalle y placeholders en la misma guía.

En un bloque `form`, un `select` puede llenar sus opciones con Dataview en vez de una tool:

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

`valuePath` elige el valor y `labelPath` la etiqueta; si se omiten, se usan `value`, `File` o `path`. Requiere el opt-in de Dataview y falla solo en ese campo si falta.

## Estado actual

- El [[Conexiones|catálogo de la bóveda]] tiene 1.769 fichas de herramientas. Los estados de partida son 383 verificadas, 1.075 con un ejemplo documentado y 311 sin verificar.
- Panel con pestañas **Herramientas** y **Conexiones**, con caché en disco para abrir sin red.
