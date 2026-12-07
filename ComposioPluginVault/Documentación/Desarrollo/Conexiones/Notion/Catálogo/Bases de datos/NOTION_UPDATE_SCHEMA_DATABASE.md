---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_SCHEMA_DATABASE"
toolkit: "notion"
nombre: "Update database schema"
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
  - "Update database schema"
---

# Update database schema

Tool `NOTION_UPDATE_SCHEMA_DATABASE` · escritura · Bases de datos.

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
tool: NOTION_UPDATE_SCHEMA_DATABASE
label: "Update database schema"
description: "Updates an existing Notion database's schema including title, description, and/or properties (columns). IMPORTANT NOTES: - At least one update (title, description, or properties) must be provided - The database must b..."
submit: Ejecutar
result: notice
fields:
  - key: database_id
    label: "Database Id"
    required: true
    placeholder: "d9824bdc-8445-4327-be8b-554d41f30b60"
  - key: title
    label: "Title"
  - key: description
    label: "Description"
```
