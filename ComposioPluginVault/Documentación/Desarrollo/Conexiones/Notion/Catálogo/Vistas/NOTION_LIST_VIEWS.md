---
tags:
  - composio
  - notion-tool
slug: "NOTION_LIST_VIEWS"
toolkit: "notion"
nombre: "List Notion views"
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
aliases:
  - "List Notion views"
---

# List Notion views

Tool `NOTION_LIST_VIEWS` · lectura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "has_more":false,"object":"list","results":[{"id":"42f41ebe-623c-81a7-ab87-000ccb0fe183","object":"view"}],"type":"view","vie...

## Formulario

```composio
type: form
tool: NOTION_LIST_VIEWS
label: "List Notion views"
description: "List Notion views for a database or data source."
submit: Ejecutar
result: notice
fields:
  - key: page_size
    label: "Page Size"
    type: number
  - key: database_id
    label: "Database Id"
  - key: start_cursor
    label: "Start Cursor"
  - key: data_source_id
    label: "Data Source Id"
```
