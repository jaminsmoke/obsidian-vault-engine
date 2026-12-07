---
tags:
  - composio
  - notion-tool
slug: "NOTION_FETCH_ROW"
toolkit: "notion"
nombre: "Fetch database row"
familia: "Bases de datos"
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
  - "Fetch database row"
---

# Fetch database row

Tool `NOTION_FETCH_ROW` · lectura · Bases de datos.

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
tool: NOTION_FETCH_ROW
label: "Fetch database row"
description: "Retrieves a Notion database row's properties and metadata; use fetch_block_contents for page content blocks."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "6c6a9b6c-12a4-4c3e-98e2-3c7a1e4f2d2a"
```
