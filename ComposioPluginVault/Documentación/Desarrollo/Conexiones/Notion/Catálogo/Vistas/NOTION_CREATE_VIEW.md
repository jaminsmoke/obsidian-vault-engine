---
tags:
  - composio
  - notion-tool
slug: "NOTION_CREATE_VIEW"
toolkit: "notion"
nombre: "Create Notion view"
familia: "Vistas"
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
  - "Create Notion view"
---

# Create Notion view

Tool `NOTION_CREATE_VIEW` · escritura · Vistas.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "configuration":{"type":"table"},"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:16:44.337+00

## Formulario

```composio
type: form
tool: NOTION_CREATE_VIEW
label: "Create Notion view"
description: "Create a Notion view."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    required: true
  - key: type
    label: "Type"
    type: select
    required: true
    options:
      - "table"
      - "board"
      - "list"
      - "calendar"
      - "timeline"
      - "gallery"
      - "form"
      - "chart"
      - "map"
      - "dashboard"
  - key: data_source_id
    label: "Data Source Id"
    required: true
  - key: view_id
    label: "View Id"
  - key: database_id
    label: "Database Id"
```
