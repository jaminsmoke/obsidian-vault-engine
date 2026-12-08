---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_BLOCK_CONTENTS"
toolkit: "notion"
nombre: "Fetch Notion Block Children"
familia: "Bloques"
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
  - "Fetch Notion Block Children"
---

# Fetch Notion Block Children

Tool `NOTION_FETCH_BLOCK_CONTENTS` · lectura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "block":{},"has_more":false,"object":"list","results":[{"archived":false,"created_by"...

## Formulario

```composio
type: form
tool: NOTION_FETCH_BLOCK_CONTENTS
label: "Fetch Notion Block Children"
description: "Retrieves a paginated list of direct child blocks for a Notion block or page. Use returned block IDs to access nested content; for an unsupported block-type error, the result is an empty list with an explanatory message."
submit: Ejecutar
result: notice
fields:
  - key: block_id
    label: "Block Id"
    required: true
    placeholder: "c02fc1d3-db8b-45c5-a222-27595b15aea7"
  - key: page_size
    label: "Page Size"
    type: number
    placeholder: "25"
  - key: start_cursor
    label: "Start Cursor"
    placeholder: "a1b2c3d4-e5f6-47a8-b9c0-d1e2f3a4b5c6"
```
