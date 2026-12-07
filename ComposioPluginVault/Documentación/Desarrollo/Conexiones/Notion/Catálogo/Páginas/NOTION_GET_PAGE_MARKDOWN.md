---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_PAGE_MARKDOWN"
toolkit: "notion"
nombre: "Get page markdown"
familia: "Páginas"
tipo: "lectura"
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
  - "Get page markdown"
---

# Get page markdown

Tool `NOTION_GET_PAGE_MARKDOWN` · lectura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "id":"42f41ebe-623c-8168-aead-d1a0e2a4587b","markdown":"Página temporal creada para verificar tools.","object":"page_markdown","request_id":"cf96fe64-

## Formulario

```composio
type: form
tool: NOTION_GET_PAGE_MARKDOWN
label: "Get page markdown"
description: "Retrieve a Notion page as Notion-flavored Markdown in a single API call without recursive block-children fetching. The response indicates whether content was truncated and identifies blocks that could not be rendered."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "6c6a9b6c-12a4-4c3e-98e2-3c7a1e4f2d2a"
  - key: include_transcript
    label: "Include Transcript"
    type: checkbox
```
