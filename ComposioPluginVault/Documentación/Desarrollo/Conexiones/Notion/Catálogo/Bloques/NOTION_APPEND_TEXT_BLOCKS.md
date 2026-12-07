---
tags:
  - composio
  - notion-tool
slug: "NOTION_APPEND_TEXT_BLOCKS"
toolkit: "notion"
nombre: "Append text blocks (paragraphs, headings, lists)"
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
  - "Append text blocks (paragraphs, headings, lists)"
---

# Append text blocks (paragraphs, headings, lists)

Tool `NOTION_APPEND_TEXT_BLOCKS` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla. Argumentos que el formulario no cubre por ser estructurados: `children`.

## Formulario

```composio
type: form
tool: NOTION_APPEND_TEXT_BLOCKS
label: "Append text blocks (paragraphs, headings, lists)"
description: "Append text blocks (paragraphs, headings, lists) to a Notion page. This is the most commonly used action for adding content to Notion. Use for: documentation, notes, articles, outlines, lists. Supported block types: -..."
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
