---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_ABOUT_ME"
toolkit: "notion"
nombre: "Get About Me (Deprecated)"
familia: "Usuarios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Get About Me (Deprecated)"
---

# Get About Me (Deprecated)

Tool `NOTION_GET_ABOUT_ME` · lectura · Usuarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. La tool está marcada como deprecada por Composio.

> [!note] Respuesta verificada
> "avatar_url":"https://s3-us-west-2.amazonaws.com/public.notion-static.com/b00d04c6-ef12-4ad3-ad9f-699ce83b1a21/eb16534a-eedc-4957-9a6c-b0b78c95f273png

## Formulario

```composio
type: form
tool: NOTION_GET_ABOUT_ME
label: "Get About Me (Deprecated)"
description: "DEPRECATED: Use GetAboutUser instead. Retrieves the User object for the bot associated with the current Notion integration token, typically to obtain the bot's user ID for other API operations."
submit: Ejecutar
result: notice
```
