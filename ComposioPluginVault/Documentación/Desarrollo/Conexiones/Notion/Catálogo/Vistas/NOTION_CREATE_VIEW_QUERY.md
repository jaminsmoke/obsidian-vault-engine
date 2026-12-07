---
tags:
  - composio
  - notion-tool
slug: "NOTION_CREATE_VIEW_QUERY"
toolkit: "notion"
nombre: "Create Notion view query"
familia: "Vistas"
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
aliases:
  - "Create Notion view query"
---

# Create Notion view query

Tool `NOTION_CREATE_VIEW_QUERY` · lectura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "has_more":false,"id":"ad90bd3a-dcab-4aaf-b755-1cae0fcc9d1b","object":"view_query","results":[],"tot...

## Formulario

```composio
type: form
tool: NOTION_CREATE_VIEW_QUERY
label: "Create Notion view query"
description: "Create a Notion view query and return the first page of page references."
submit: Ejecutar
result: notice
fields:
  - key: view_id
    label: "View Id"
    required: true
  - key: page_size
    label: "Page Size"
    type: number
```
