---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_ABOUT_USER"
toolkit: "notion"
nombre: "Get about user"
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
  - "Get about user"
---

# Get about user

Tool `NOTION_GET_ABOUT_USER` · lectura · Usuarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_GET_ABOUT_USER
label: "Get about user"
description: "Retrieves detailed information about a specific Notion user, such as their name, avatar, and email, based on their unique user ID."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "User Id"
    required: true
    placeholder: "d40e73cb-a769-4109-b8ad-14f9f4db1219"
```
