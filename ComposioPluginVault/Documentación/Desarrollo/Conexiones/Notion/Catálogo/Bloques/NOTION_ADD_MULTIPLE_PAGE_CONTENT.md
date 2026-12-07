---
tags:
  - composio
  - notion-tool
slug: "NOTION_ADD_MULTIPLE_PAGE_CONTENT"
toolkit: "notion"
nombre: "Add multiple content blocks (bulk, user-friendly)"
familia: "Bloques"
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
  - "Add multiple content blocks (bulk, user-friendly)"
---

# Add multiple content blocks (bulk, user-friendly)

Tool `NOTION_ADD_MULTIPLE_PAGE_CONTENT` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla. Argumentos que el formulario no cubre por ser estructurados: `content_blocks`.

## Formulario

```composio
type: form
tool: NOTION_ADD_MULTIPLE_PAGE_CONTENT
label: "Add multiple content blocks (bulk, user-friendly)"
description: "Bulk-add content blocks as children of a Notion page or supported parent block, optionally after an existing child. Accepts simplified or full block formats and parses markdown in simplified text; long text handling v..."
submit: Ejecutar
result: notice
fields:
  - key: parent_block_id
    label: "Parent Block Id"
    required: true
    placeholder: "4b5f6e87-123a-456b-789c-9de8f7a9e4c1"
  - key: after
    label: "After"
    placeholder: "4b5f6e87-123a-456b-789c-9de8f7a9e4c0"
```
