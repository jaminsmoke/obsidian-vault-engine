---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_BLOCK_METADATA"
toolkit: "notion"
nombre: "Fetch Notion block metadata"
familia: "Bloques"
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
  - "Fetch Notion block metadata"
---

# Fetch Notion block metadata

Tool `NOTION_FETCH_BLOCK_METADATA` · lectura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:13:00.000Z","has_children":f

## Formulario

```composio
type: form
tool: NOTION_FETCH_BLOCK_METADATA
label: "Fetch Notion block metadata"
description: "Fetches metadata for a Notion block (including pages, which are special blocks) using its UUID. Returns block type, properties, and basic info but not child content. Prerequisites: 1) Block/page must be shared with yo..."
submit: Ejecutar
result: notice
fields:
  - key: block_id
    label: "Block Id"
    required: true
    placeholder: "c02fc1d3-db8b-45c5-a222-27595b15aea7"
```
