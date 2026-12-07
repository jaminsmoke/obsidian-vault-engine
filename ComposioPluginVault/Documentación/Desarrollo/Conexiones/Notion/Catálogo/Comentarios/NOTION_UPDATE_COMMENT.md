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
estado: "completado"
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
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:14:00.000Z","discussion_id":"42f41ebe-623c-81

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
