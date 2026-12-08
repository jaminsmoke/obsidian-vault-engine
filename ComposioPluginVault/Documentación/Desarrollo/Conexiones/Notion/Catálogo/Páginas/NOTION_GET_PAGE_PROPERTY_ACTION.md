---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_PAGE_PROPERTY_ACTION"
toolkit: "notion"
nombre: "Get page property"
familia: "Páginas"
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
estado: "completado"
verificado: true
aliases:
  - "Get page property"
---

# Get page property

Tool `NOTION_GET_PAGE_PROPERTY_ACTION` · lectura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "id":"r%40%5DF","object":"property_item","select":{"color":"orange","id":"d6ce7d25-edf7-4626-a695-4491d3...

## Formulario

```composio
type: form
tool: NOTION_GET_PAGE_PROPERTY_ACTION
label: "Get page property"
description: "Call this to get a specific property from a Notion page when you have a valid `page_id` and `property_id`; handles pagination for properties returning multiple items."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "067dd719-a912-471e-a9a3-ac10710e78b4"
  - key: property_id
    label: "Property Id"
    required: true
    placeholder: "title"
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
```
