---
tags:
  - composio
  - notion-tool
slug: "NOTION_SEARCH_NOTION_PAGE"
toolkit: "notion"
nombre: "Search Notion pages and databases"
familia: "Búsqueda"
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
  - "Search Notion pages and databases"
---

# Search Notion pages and databases

Tool `NOTION_SEARCH_NOTION_PAGE` · lectura · Búsqueda.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_SEARCH_NOTION_PAGE
label: "Search Notion pages and databases"
description: "Search Notion pages and databases by title, with an object-type filter that defaults to pages. Search indexing can lag and results may be incomplete; an empty query can help find accessible items, and optional provide..."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    default: ""
  - key: direction
    label: "Direction"
    placeholder: "ascending"
  - key: page_size
    label: "Page Size"
    type: number
    default: 25
  - key: timestamp
    label: "Timestamp"
  - key: filter_value
    label: "Filter Value"
    type: select
    options:
      - "page"
      - "database"
    default: "page"
  - key: start_cursor
    label: "Start Cursor"
```
