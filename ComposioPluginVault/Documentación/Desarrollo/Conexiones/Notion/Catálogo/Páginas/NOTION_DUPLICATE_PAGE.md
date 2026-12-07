---
tags:
  - composio
  - notion-tool
slug: "NOTION_DUPLICATE_PAGE"
toolkit: "notion"
nombre: "Duplicate page"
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
  - "Duplicate page"
---

# Duplicate page

Tool `NOTION_DUPLICATE_PAGE` · escritura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"cover":null,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:14:00.000Z","ic

## Formulario

```composio
type: form
tool: NOTION_DUPLICATE_PAGE
label: "Duplicate page"
description: "Duplicates a Notion page under a specified parent page or database, copying supported content and writable properties. Page parents receive only the title property; some blocks and properties are skipped, block retrie..."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "2e22de6b-770e-4166-be30-1490f6ffd7c1"
  - key: parent_id
    label: "Parent Id"
    required: true
    placeholder: "7e22de6b-770e-4166-be30-1490f6ffd7c1"
  - key: title
    label: "Title"
    placeholder: "My Duplicated Page"
```
