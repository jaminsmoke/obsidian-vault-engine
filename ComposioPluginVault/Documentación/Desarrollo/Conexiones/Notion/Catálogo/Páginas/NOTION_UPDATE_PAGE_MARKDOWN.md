---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_PAGE_MARKDOWN"
toolkit: "notion"
nombre: "Update page markdown"
familia: "Páginas"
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
  - "Update page markdown"
---

# Update page markdown

Tool `NOTION_UPDATE_PAGE_MARKDOWN` · escritura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "id":"42f41ebe-623c-8194-ac16-f049c5ee6ed0","markdown":"# Prueba\nMarkdown reemplazado.","object":"page_markdown","truncated":false,"unknown_blo...

## Formulario

```composio
type: form
tool: NOTION_UPDATE_PAGE_MARKDOWN
label: "Update page markdown"
description: "Apply synchronous targeted edits or replace a Notion page using Markdown."
submit: Ejecutar
result: notice
fields:
  - key: type
    label: "Type"
    type: select
    required: true
    options:
      - "update_content"
      - "replace_content"
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "6c6a9b6c-12a4-4c3e-98e2-3c7a1e4f2d2a"
```
