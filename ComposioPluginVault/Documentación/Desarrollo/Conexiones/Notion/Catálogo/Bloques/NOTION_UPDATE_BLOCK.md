---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_BLOCK"
toolkit: "notion"
nombre: "Update block"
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
aliases:
  - "Update block"
---

# Update block

Tool `NOTION_UPDATE_BLOCK` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:13:00.000Z","has_children":f

## Formulario

```composio
type: form
tool: NOTION_UPDATE_BLOCK
label: "Update block"
description: "Updates existing Notion block's text content. ⚠️ CRITICAL: Content limited to 2000 chars. Cannot change block type or archive blocks. Content exceeding 2000 chars will fail with validation error. For longer content, s..."
submit: Ejecutar
result: notice
fields:
  - key: content
    label: "Content"
    type: textarea
    required: true
    placeholder: "This is the updated line of text."
  - key: block_id
    label: "Block Id"
    required: true
    placeholder: "a1b2c3d4-e5f6-7890-1234-567890abcdef"
  - key: language
    label: "Language"
    placeholder: "python"
  - key: block_type
    label: "Block Type"
    placeholder: "paragraph"
```
