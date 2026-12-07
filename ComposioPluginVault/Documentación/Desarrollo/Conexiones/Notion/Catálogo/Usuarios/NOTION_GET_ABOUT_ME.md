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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla. La tool está marcada como deprecada por Composio.

## Formulario

```composio
type: form
tool: NOTION_GET_ABOUT_ME
label: "Get About Me (Deprecated)"
description: "DEPRECATED: Use GetAboutUser instead. Retrieves the User object for the bot associated with the current Notion integration token, typically to obtain the bot's user ID for other API operations."
submit: Ejecutar
result: notice
```
