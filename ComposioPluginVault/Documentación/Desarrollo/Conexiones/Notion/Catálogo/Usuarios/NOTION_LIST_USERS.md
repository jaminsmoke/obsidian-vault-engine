---
tags:
  - composio
  - notion-tool
slug: "NOTION_LIST_USERS"
toolkit: "notion"
nombre: "List users"
familia: "Usuarios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "List users"
---

# List users

Tool `NOTION_LIST_USERS` · lectura · Usuarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_LIST_USERS
label: "List users"
description: "Retrieves a paginated list of users (excluding guests) from the Notion workspace; the number of users returned per page may be less than the requested `page_size`."
submit: Ejecutar
result: notice
fields:
  - key: page_size
    label: "Page Size"
    type: number
    default: 30
  - key: start_cursor
    label: "Start Cursor"
```
