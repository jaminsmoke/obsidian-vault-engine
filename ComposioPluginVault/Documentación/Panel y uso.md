---
tags:
  - composio
  - plugin
  - uso
---

# 🖥️ Panel y uso

## Abrir el panel

- Icono de puzzle en la barra lateral.
- Comando **Abrir panel de Composio**.
- Elemento **Composio** de la barra de estado.

![[panel.png|380]]

## Configuración

La instalación y los ajustes comunes están en la sección [Configuration del README](https://github.com/jaminsmoke/obsidian-composio-tools#configuration). En esta bóveda: proyecto `obsidian_plugin_composio`, user ID `jorgemd` y `github` como toolkit permitido.

![[ajustes.png|440]]

## Agentes: CLI primero

El **CLI oficial de Obsidian** es la vía preferida para trabajar con la bóveda: notas, búsqueda, comandos, ajustes, historial, consola y revisiones visuales con capturas. Funciona en segundo plano y no necesita PowerShell ni traer la ventana al frente.

El **MCP local** (Local REST API) queda como alternativa estructurada para contenido, parches con `ifMatch` y eventos. Comparativa en [[Agents]].

### MCP local

El plugin **Local REST API** expone un servidor MCP con acceso a la bóveda:

- `https://127.0.0.1:27124/mcp` — TLS con la CA del plugin, instalada en el almacén de confianza del usuario.
- `http://127.0.0.1:27123` — API HTTP local, activa en esta bóveda.
- Cabecera `Authorization: Bearer <API key>`.
- 20 tools: `vault_list`, `vault_read`, `vault_write`, `vault_patch`, `search_query`, `command_execute`, `open_file`, `events_get_listener_url`…
- Registrado como `obsidian` en `~/.config/opencode/opencode.json`, con el puente `mcp-remote` y `NODE_EXTRA_CA_CERTS` apuntando a `~/.config/opencode/obsidian-ca.pem`.

Obsidian tiene que estar abierto: si se cierra, el agente pierde la conexión.



## Conexiones

Pestaña **Conexiones** del panel:

- Lista todas las apps del proyecto, con las conectadas primero.
- Subpestañas **Todas** / **Conectadas**, búsqueda local y búsqueda en el catálogo completo.
- **Conectar** abre el Connect Link en el navegador del sistema (no en una ventana de Obsidian, que lo bloquea como ventana emergente) y espera hasta que la cuenta queda `ACTIVE`.
- Una app conectada muestra sus cuentas activas (con el correo cuando Composio lo da) y sigue ofreciendo **Añadir cuenta**: Composio admite varias cuentas por app, como dos buzones de Gmail.
- **Refrescar** vuelve a consultar los estados y las cuentas.

![[conexiones.png|380]]

El comando **Conectar una app con Composio** sigue disponible y usa el mismo flujo.

## Ejecutar una tool

1. Abre el panel.
2. Busca por nombre, toolkit o slug.
3. Selecciona la tool.
4. Rellena el formulario.
5. **Ejecutar**.

**Usar nota actual** rellena los campos de contenido con la nota abierta.
**Insertar resultado** pega el JSON en la nota.

## Herramientas por grupos

Las tools se agrupan por app y, dentro de cada app, en tres secciones: **Lectura**, **Escritura** y **No probadas**. Cada nivel es plegable y muestra su contador.

Las secciones de lectura y escritura solo listan tools con ficha **completada** en el catálogo: son las que están documentadas y probadas. Todo lo demás (parciales, deprecadas, sin ficha) cae en **No probadas**, para que no se confunda con lo que sí funciona.

## Insertar un bloque desde el panel

Al abrir una tool con ficha, debajo de **Ejecutar** aparece **Insertar bloque**. En las fichas **sin verificar** (parciales) también está disponible, con un aviso de que el bloque puede fallar al ejecutarse:

1. Elige el tipo de bloque en el desplegable.
2. Pulsa **Insertar** con una nota abierta.

El desplegable respeta la ficha de la tool: primero los bloques **recomendados**, después los **compatibles**, y nunca los marcados como incompatibles. Si la ficha trae un ejemplo de ese tipo, se inserta tal cual; si no, se genera desde el esquema de la tool con los campos obligatorios y sus valores por defecto.

![[panel-grupos.png|380]]

## Estado actual

- Catálogo: 1.769 tools (1.332 de GitHub, 63 de Gmail, 62 de Notion, 48 de Google Docs, 58 de Google Sheets, 50 de Google Calendar, 105 de Google Drive, 18 de Google Tasks, 8 de Google Slides y 25 de Google Meet), agrupadas por app y por lectura, escritura y no probadas.
- 1.458 tools con ficha completada: 447 de lectura y 628 de escritura de GitHub, 53 de Gmail, 61 de Notion, las 48 de Google Docs, 57 de Google Sheets, 46 de Google Calendar, 86 de Google Drive, las 18 de Google Tasks, las 8 de Google Slides y 6 de Google Meet.
- 311 en **No probadas**: 257 de GitHub, 10 de Gmail, 1 de Notion, 1 de Sheets, 4 de Calendar, 19 de Drive y 19 de Meet bloqueadas por cuenta.
- Panel con pestañas **Herramientas** y **Conexiones**, con caché en disco para abrir sin red.
