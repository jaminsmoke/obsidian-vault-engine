---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_ALL_BLOCK_CONTENTS"
toolkit: "notion"
nombre: "Fetch All Notion Block Contents"
familia: "Bloques"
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
  - "Fetch All Notion Block Contents"
---

# Fetch All Notion Block Contents

Tool `NOTION_FETCH_ALL_BLOCK_CONTENTS` · lectura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "block":{},"block_info":{"block_exists":true,"block_type":"child_page","has_children":true,"is_empty_valid":null},"has_more":false,

## Formulario

```composio
type: form
tool: NOTION_FETCH_ALL_BLOCK_CONTENTS
label: "Fetch All Notion Block Contents"
description: "Fetches child blocks of a Notion block or page across result pages, with optional recursive expansion. Recursive results may be partial due to depth or block limits or inaccessible nested blocks; limit information is ..."
submit: Ejecutar
result: notice
fields:
  - key: block_id
    label: "Block Id"
    placeholder: "c02fc1d3-db8b-45c5-a222-27595b15aea7"
  - key: page_url
    label: "Page Url"
  - key: max_depth
    label: "Max Depth"
    type: number
    default: 10
  - key: page_size
    label: "Page Size"
    type: number
    default: 100
  - key: recursive
    label: "Recursive"
    type: checkbox
    default: false
  - key: max_blocks
    label: "Max Blocks"
    type: number
    default: 5000
```
