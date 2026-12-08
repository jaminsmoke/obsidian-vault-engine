---
tags:
  - composio
  - notion-tool
slug: "NOTION_APPEND_LAYOUT_BLOCKS"
toolkit: "notion"
nombre: "Append layout blocks (divider, TOC, columns)"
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
  - "Append layout blocks (divider, TOC, columns)"
---

# Append layout blocks (divider, TOC, columns)

Tool `NOTION_APPEND_LAYOUT_BLOCKS` · escritura · Bloques.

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
tool: NOTION_APPEND_LAYOUT_BLOCKS
label: "Append layout blocks (divider, TOC, columns)"
description: "Append layout blocks (divider, TOC, breadcrumb, columns) to a Notion page. Supported types: - divider: Horizontal line separator - table_of_contents: Auto-generated from headings - breadcrumb: Page hierarchy navigatio..."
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
