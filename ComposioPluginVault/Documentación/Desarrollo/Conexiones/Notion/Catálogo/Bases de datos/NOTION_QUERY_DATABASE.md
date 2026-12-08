---
tags:
  - composio
  - notion-tool
slug: "NOTION_QUERY_DATABASE"
toolkit: "notion"
nombre: "Query database"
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
  - "Query database"
---

# Query database

Tool `NOTION_QUERY_DATABASE` · lectura · Bases de datos.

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
tool: NOTION_QUERY_DATABASE
label: "Query database"
description: "Query a shared Notion database for paginated entries, with sorting by database properties or page timestamps. Supply a database UUID and use the returned cursor to retrieve further results."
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
    default: 100
  - key: start_cursor
    label: "Start Cursor"
    placeholder: "67890abc-def0-1234-5678-9abcdef01234"
```
