---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_DATA"
toolkit: "notion"
nombre: "Fetch Notion Data"
familia: "Bases de datos"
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
  - "Fetch Notion Data"
---

# Fetch Notion Data

Tool `NOTION_FETCH_DATA` · lectura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_FETCH_DATA
label: "Fetch Notion Data"
description: "Search accessible Notion pages and/or databases by title or list them without a query. Returns one page of results with simplified IDs, titles and types, plus a cursor when more results are available; simplified title..."
submit: Ejecutar
result: notice
fields:
  - key: fetch_type
    label: "Fetch Type"
    type: select
    required: true
    options:
      - "pages"
      - "databases"
      - "all"
  - key: query
    label: "Query"
    placeholder: "Quarterly Report"
  - key: page_size
    label: "Page Size"
    type: number
    default: 100
  - key: start_cursor
    label: "Start Cursor"
  - key: original_page_size
    label: "Original Page Size"
    type: number
  - key: page_size_was_capped
    label: "Page Size Was Capped"
    type: checkbox
    default: false
```
