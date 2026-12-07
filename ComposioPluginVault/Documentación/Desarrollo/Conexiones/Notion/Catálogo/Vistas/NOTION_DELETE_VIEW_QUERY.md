---
tags:
  - composio
  - notion-tool
slug: "NOTION_DELETE_VIEW_QUERY"
toolkit: "notion"
nombre: "Delete Notion view query"
familia: "Vistas"
tipo: "escritura"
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
  - "Delete Notion view query"
---

# Delete Notion view query

Tool `NOTION_DELETE_VIEW_QUERY` · escritura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_DELETE_VIEW_QUERY
label: "Delete Notion view query"
description: "Delete a cached Notion view query."
submit: Ejecutar
result: notice
fields:
  - key: view_id
    label: "View Id"
    required: true
  - key: query_id
    label: "Query Id"
    required: true
```
