---
tags:
  - composio
  - notion-tool
slug: "NOTION_ADD_PAGE_CONTENT"
toolkit: "notion"
nombre: "Add single content block to Notion page (Deprecated)"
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
  - "Add single content block to Notion page (Deprecated)"
---

# Add single content block to Notion page (Deprecated)

Tool `NOTION_ADD_PAGE_CONTENT` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. Argumentos que el formulario no cubre por ser estructurados: `content_block`.

> [!note] Respuesta verificada
> "block":{},"has_more":false,"object":"list","results":[{"archived":false,"created_by"...

## Formulario

```composio
type: form
tool: NOTION_ADD_PAGE_CONTENT
label: "Add single content block to Notion page (Deprecated)"
description: "Adds content to a Notion page or parent block using simplified content or a full block object, optionally after an existing child. Notion limits rich-text content to 2,000 characters per text object; the integration n..."
submit: Ejecutar
result: notice
fields:
  - key: parent_block_id
    label: "Parent Block Id"
    required: true
    placeholder: "4b5f6e87-123a-456b-789c-9de8f7a9e4c1"
  - key: after
    label: "After"
    placeholder: "4b5f6e87-123a-456b-789c-9de8f7a9e4c0"
```
