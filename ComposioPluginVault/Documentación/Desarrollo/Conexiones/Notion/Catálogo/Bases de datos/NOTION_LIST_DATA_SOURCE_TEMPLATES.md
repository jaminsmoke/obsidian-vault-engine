---
tags:
  - composio
  - notion-tool
slug: "NOTION_LIST_DATA_SOURCE_TEMPLATES"
toolkit: "notion"
nombre: "List data source templates"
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
  - "List data source templates"
---

# List data source templates

Tool `NOTION_LIST_DATA_SOURCE_TEMPLATES` · lectura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "has_more":false,"templates":[]

## Formulario

```composio
type: form
tool: NOTION_LIST_DATA_SOURCE_TEMPLATES
label: "List data source templates"
description: "Lists a page of accessible templates for a Notion data source, including their IDs and names. Use the returned cursor to retrieve further pages."
submit: Ejecutar
result: notice
fields:
  - key: data_source_id
    label: "Data Source Id"
    required: true
    placeholder: "b724c3f2-8a7a-4d5a-9e12-d4f3e1a7b890"
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
    placeholder: "d88b2f0c-efb1-4a6f-9d3b-1a2c3e4f5b67"
```
