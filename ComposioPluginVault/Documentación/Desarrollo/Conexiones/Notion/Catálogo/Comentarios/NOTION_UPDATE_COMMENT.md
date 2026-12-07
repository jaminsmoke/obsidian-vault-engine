---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_COMMENT"
toolkit: "notion"
nombre: "Update comment"
familia: "Comentarios"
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
  - "Update comment"
---

# Update comment

Tool `NOTION_UPDATE_COMMENT` · escritura · Comentarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_UPDATE_COMMENT
label: "Update comment"
description: "Update a comment created by an integration with Insert comments enabled."
submit: Ejecutar
result: notice
fields:
  - key: comment_id
    label: "Comment Id"
    required: true
    placeholder: "41f3baf8-aed2-8163-aec4-001d72bba71e"
  - key: markdown
    label: "Markdown"
    type: textarea
  - key: markdown_version
    label: "Markdown Version"
    type: select
    options:
      - "v1"
      - "v2"
```
