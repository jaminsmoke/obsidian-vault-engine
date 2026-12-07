---
tags:
  - composio
  - notion-tool
slug: "NOTION_CREATE_NOTION_PAGE"
toolkit: "notion"
nombre: "Create Notion page"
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
  - "Create Notion page"
---

# Create Notion page

Tool `NOTION_CREATE_NOTION_PAGE` · escritura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"cover":null,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:13:00.000Z","ic

## Formulario

```composio
type: form
tool: NOTION_CREATE_NOTION_PAGE
label: "Create Notion page"
description: "Creates a new page in a Notion workspace under a specified parent page or database. Supports creating pages with markdown content using the native markdown parameter, or as an empty page that can be populated later. P..."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    required: true
    placeholder: "My new report"
  - key: parent_id
    label: "Parent Id"
    required: true
    placeholder: "59833787-2cf9-4fdf-8782-e53db20768a5"
  - key: icon
    label: "Icon"
    placeholder: "😻"
  - key: cover
    label: "Cover"
    placeholder: "https://www.example.com/images/cover.png"
  - key: markdown
    label: "Markdown"
    type: textarea
    placeholder: "# Meeting Notes Discussed roadmap for Q1"
```
