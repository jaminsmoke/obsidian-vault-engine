---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_PAGE"
toolkit: "notion"
nombre: "Update Page"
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
  - "Update Page"
---

# Update Page

Tool `NOTION_UPDATE_PAGE` · escritura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"cover":null,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:15:00.000Z","ic

## Formulario

```composio
type: form
tool: NOTION_UPDATE_PAGE
label: "Update Page"
description: "Update page properties, icon, cover, or archive status. IMPORTANT: Property names are workspace-specific and case-sensitive. Use NOTION_FETCH_ROW or NOTION_FETCH_DATABASE first to discover exact property names and val..."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "59833787-2cf9-4fdf-8782-e53db20768a5"
  - key: archived
    label: "Archived"
    type: checkbox
```
