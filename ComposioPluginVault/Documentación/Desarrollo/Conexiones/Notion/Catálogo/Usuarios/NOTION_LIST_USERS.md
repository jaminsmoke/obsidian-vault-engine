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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "response_data":{"has_more":false,"object":"list","results":[{"avatar_url":null,"id":...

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
