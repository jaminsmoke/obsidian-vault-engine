---
tags:
  - composio
  - notion-tool
slug: "NOTION_QUERY_DATA_SOURCE"
toolkit: "notion"
nombre: "Query data source"
familia: "Bases de datos"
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
  - "Query data source"
---

# Query data source

Tool `NOTION_QUERY_DATA_SOURCE` · lectura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_QUERY_DATA_SOURCE
label: "Query data source"
description: "Query a Notion data source for pages or child data sources using filters, sorts, and optional property selection. Results support cursor pagination, with a requested page size of 1 to 100."
submit: Ejecutar
result: notice
fields:
  - key: data_source_id
    label: "Data Source Id"
    required: true
    placeholder: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
    placeholder: "67890abc-def0-1234-5678-9abcdef01234"
```
