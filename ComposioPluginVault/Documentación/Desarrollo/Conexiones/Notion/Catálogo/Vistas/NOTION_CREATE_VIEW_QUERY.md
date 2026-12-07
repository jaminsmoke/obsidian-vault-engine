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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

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
