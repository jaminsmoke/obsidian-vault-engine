---
tags:
  - composio
  - notion-tool
slug: "NOTION_ARCHIVE_NOTION_PAGE"
toolkit: "notion"
nombre: "Archive Notion Page"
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
  - "Archive Notion Page"
---

# Archive Notion Page

Tool `NOTION_ARCHIVE_NOTION_PAGE` · escritura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":true,"cover":null,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:14:00.000Z","ico

## Formulario

```composio
type: form
tool: NOTION_ARCHIVE_NOTION_PAGE
label: "Archive Notion Page"
description: "Archives (moves to trash) or unarchives (restores from trash) a specified Notion page. Limitation: Workspace-level pages (top-level pages with no parent page or database) cannot be archived via the API and must be arc..."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "a1b2c3d4-e5f6-7890-1234-567890abcdef"
  - key: archive
    label: "Archive"
    type: checkbox
    default: true
```
