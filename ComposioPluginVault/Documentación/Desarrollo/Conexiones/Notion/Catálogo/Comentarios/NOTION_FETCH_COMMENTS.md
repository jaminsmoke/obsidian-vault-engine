---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_COMMENTS"
toolkit: "notion"
nombre: "Fetch comments"
familia: "Comentarios"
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
  - "Fetch comments"
---

# Fetch comments

Tool `NOTION_FETCH_COMMENTS` · lectura · Comentarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "comment":{},"has_more":false,"object":"list","results":[{"created_by":{"id":"42d41eb...

## Formulario

```composio
type: form
tool: NOTION_FETCH_COMMENTS
label: "Fetch comments"
description: "Fetches a page of unresolved comments for a specified Notion block or page ID. The block or page must be shared with the integration, which must have Read comments capability enabled."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  - key: block_id
    label: "Block Id"
    placeholder: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  - key: page_size
    label: "Page Size"
    type: number
    default: 100
  - key: start_cursor
    label: "Start Cursor"
```
