---
tags:
  - composio
  - notion-tool
slug: "NOTION_QUERY_DATABASE_WITH_FILTER"
toolkit: "notion"
nombre: "Query database with filter"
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
estado: "completado"
verificado: true
aliases:
  - "Query database with filter"
---

# Query database with filter

Tool `NOTION_QUERY_DATABASE_WITH_FILTER` · lectura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "has_more":false,"object":"list","page_or_database":{},"results":[{"archived":false,"...

## Formulario

```composio
type: form
tool: NOTION_QUERY_DATABASE_WITH_FILTER
label: "Query database with filter"
description: "Tool to query a Notion database with server-side filtering, sorting, and pagination. Use when you need to retrieve a subset of rows by property, date, status, or other conditions."
submit: Ejecutar
result: notice
fields:
  - key: database_id
    label: "Database Id"
    required: true
    placeholder: "260beeb0-57b4-80df-acc9-c3620f730dee"
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
    placeholder: "67890abc-def0-1234-5678-9abcdef01234"
  - key: composio_execution_message
    label: "Composio Execution Message"
```
