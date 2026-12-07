---
tags:
  - composio
  - notion-tool
slug: "NOTION_RETRIEVE_PAGE"
toolkit: "notion"
nombre: "Retrieve page"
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
  - "Retrieve page"
---

# Retrieve page

Tool `NOTION_RETRIEVE_PAGE` · lectura · Páginas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"cover":null,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:13:00.000Z","ic

## Formulario

```composio
type: form
tool: NOTION_RETRIEVE_PAGE
label: "Retrieve page"
description: "Retrieve a Notion page's properties and metadata by page ID, rather than its block content. The input must be a UUID, not a full page URL."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "6c6a9b6c-12a4-4c3e-98e2-3c7a1e4f2d2a"
```
