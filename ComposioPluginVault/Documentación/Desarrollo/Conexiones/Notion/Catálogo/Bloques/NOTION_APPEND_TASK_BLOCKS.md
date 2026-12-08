---
tags:
  - composio
  - notion-tool
slug: "NOTION_APPEND_TASK_BLOCKS"
toolkit: "notion"
nombre: "Append task blocks (to-do, toggle, callout)"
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
estado: "completado"
verificado: true
aliases:
  - "Append task blocks (to-do, toggle, callout)"
---

# Append task blocks (to-do, toggle, callout)

Tool `NOTION_APPEND_TASK_BLOCKS` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. Argumentos que el formulario no cubre por ser estructurados: `children`.

> [!note] Respuesta verificada
> "block":{},"has_more":false,"object":"list","results":[{"archived":false,"created_by"...

## Formulario

```composio
type: form
tool: NOTION_APPEND_TASK_BLOCKS
label: "Append task blocks (to-do, toggle, callout)"
description: "Append to-do, toggle, and callout blocks to a Notion page or block that supports children. Text content is limited to 2,000 characters per text item, with at most 100 blocks per request."
submit: Ejecutar
result: notice
fields:
  - key: block_id
    label: "Block Id"
    required: true
    placeholder: "b55c9c91-384d-452b-81db-d1ef79372b75"
  - key: after
    label: "After"
```
