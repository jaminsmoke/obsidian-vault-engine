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

## Configuración

En **Ajustes → Composio Tools**:

- **Project API key**: se pega y se guarda cifrada.
- **Organization API key** (opcional): solo para descubrir proyectos.
- **User ID**: `jorgemd` para compartir conexiones entre bóvedas.
- **Toolkits permitidos**: `github` ahora; se puede ampliar a `github,gmail,slack`.
- **Probar conexión**: crea una sesión y cuenta las tools.
- **Borrar sesión**: fuerza una sesión nueva.

## MCP local (para agentes)

El plugin **Local REST API** expone también un servidor MCP con acceso a la bóveda:

- `https://127.0.0.1:27124/mcp` — TLS con la CA del plugin, instalada en el almacén de confianza del usuario.
- El puerto HTTP (`27123`) está desactivado.
- Cabecera `Authorization: Bearer <API key>`.
- 20 tools: `vault_list`, `vault_read`, `vault_write`, `vault_patch`, `search_query`, `command_execute`, `open_file`, `events_get_listener_url`…
- Registrado como `obsidian` en `~/.config/opencode/opencode.json`, con el puente `mcp-remote` y `NODE_EXTRA_CA_CERTS` apuntando a `~/.config/opencode/obsidian-ca.pem`.

Obsidian tiene que estar abierto: si se cierra, el agente pierde la conexión.

El CLI oficial (`obsidian`) es la otra vía. Comparativa de las dos en [[Agents]].

## Conexiones

Pestaña **Conexiones** del panel:

- Lista las apps de la sesión con su estado: **Conectada** o botón **Conectar**.
- Filtra por nombre o slug.
- **Conectar** abre el Connect Link y espera hasta que la cuenta queda `ACTIVE`.
- **Refrescar** vuelve a consultar los estados.

El comando **Conectar una app con Composio** sigue disponible y usa el mismo flujo.

## Ejecutar una tool

1. Abre el panel.
2. Busca por nombre, toolkit o slug.
3. Selecciona la tool.
4. Rellena el formulario.
5. **Ejecutar**.

**Usar nota actual** rellena los campos de contenido con la nota abierta.
**Insertar resultado** pega el JSON en la nota.

## Conectar una app

- Comando **Conectar una app con Composio**.
- Escribe el slug (`github`, `gmail`, `slack`…).
- Pulsa **Conectar** y autoriza en el navegador.
- El plugin espera hasta que la cuenta queda `ACTIVE`.

## Estado actual

- Proyecto: `obsidian_plugin_composio`.
- User ID: `jorgemd`.
- GitHub: conectado como `jaminsmoke`.
- Catálogo: 1.332 tools de GitHub.
- Panel con pestañas **Herramientas** y **Conexiones**.
