---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_VIEW_QUERY_RESULTS"
toolkit: "notion"
nombre: "Get Notion view query results"
familia: "Vistas"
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
  - "Get Notion view query results"
---

# Get Notion view query results

Tool `NOTION_GET_VIEW_QUERY_RESULTS` · lectura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "has_more":false,"object":"list","page":{},"results":[],"type":"page"

## Formulario

```composio
type: form
tool: NOTION_GET_VIEW_QUERY_RESULTS
label: "Get Notion view query results"
description: "Get a page of results from a cached Notion view query."
submit: Ejecutar
result: notice
fields:
  - key: view_id
    label: "View Id"
    required: true
  - key: query_id
    label: "Query Id"
    required: true
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
```
