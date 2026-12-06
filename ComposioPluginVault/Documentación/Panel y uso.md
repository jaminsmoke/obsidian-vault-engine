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
- **Conectar** abre el Connect Link y espera hasta que la cuenta queda `ACTIVE`.
- **Refrescar** vuelve a consultar los estados.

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

Las tools se agrupan por app, lectura/escritura y función. Cada nivel es plegable y muestra su contador.

![[panel-grupos.png|380]]

## Estado actual

- Catálogo: 1.332 tools de GitHub, agrupadas por app, lectura/escritura y función.
- Panel con pestañas **Herramientas** y **Conexiones**, con caché en disco para abrir sin red.
