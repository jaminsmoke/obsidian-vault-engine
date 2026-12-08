---
tags:
  - composio
  - notion-tool
slug: "NOTION_APPEND_BLOCK_CHILDREN"
toolkit: "notion"
nombre: "Append raw Notion blocks (advanced API)"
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
  - "Append raw Notion blocks (advanced API)"
---

# Append raw Notion blocks (advanced API)

Tool `NOTION_APPEND_BLOCK_CHILDREN` · escritura · Bloques.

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
tool: NOTION_APPEND_BLOCK_CHILDREN
label: "Append raw Notion blocks (advanced API)"
description: "Appends raw Notion blocks to a parent page or block, at the end or after an existing child. Oversized text in supported top-level text blocks is split into rich-text items within the same block. DEPRECATED: Use NOTION..."
submit: Ejecutar
result: notice
fields:
  - key: block_id
    label: "Block Id"
    required: true
    placeholder: "b55c9c91-384d-452b-81db-d1ef79372b75"
  - key: after
    label: "After"
    placeholder: "9bc30ad4-9373-46a5-84ab-0a7845ee52e6"
```
