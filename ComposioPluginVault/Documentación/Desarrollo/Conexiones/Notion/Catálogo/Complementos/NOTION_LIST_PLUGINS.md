---
tags:
  - composio
  - notion-tool
slug: "NOTION_LIST_PLUGINS"
toolkit: "notion"
nombre: "List plugins"
familia: "Complementos"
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
estado: "parcial"
aliases:
  - "List plugins"
---

# List plugins

Tool `NOTION_LIST_PLUGINS` · lectura · Complementos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_LIST_PLUGINS
label: "List plugins"
description: "List one cursor page of Agent Skills plugins shared with the connected Notion integration. Follow next_cursor until has_more is false."
submit: Ejecutar
result: notice
fields:
  - key: page_size
    label: "Page Size"
    type: number
  - key: start_cursor
    label: "Start Cursor"
```
