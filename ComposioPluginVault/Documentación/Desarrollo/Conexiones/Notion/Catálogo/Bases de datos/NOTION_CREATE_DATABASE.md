---
tags:
  - composio
  - notion-tool
slug: "NOTION_CREATE_DATABASE"
toolkit: "notion"
nombre: "Create Notion Database"
familia: "Bases de datos"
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
  - "Create Notion Database"
---

# Create Notion Database

Tool `NOTION_CREATE_DATABASE` · escritura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "archived":false,"cover":null,"created_by":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","object":"user"},"created_time":"2026-12-07T18:13:00.000Z","da

## Formulario

```composio
type: form
tool: NOTION_CREATE_DATABASE
label: "Create Notion Database"
description: "Creates a new Notion database as a subpage under a specified parent page with a defined properties schema. IMPORTANT NOTES: - The parent page MUST be shared with your integration, otherwise you'll get a 404 error - If..."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    required: true
    placeholder: "Project Roadmap"
  - key: parent_id
    label: "Parent Id"
    required: true
    placeholder: "a1b2c3d4-e5f6-7890-1234-567890abcdef"
```
