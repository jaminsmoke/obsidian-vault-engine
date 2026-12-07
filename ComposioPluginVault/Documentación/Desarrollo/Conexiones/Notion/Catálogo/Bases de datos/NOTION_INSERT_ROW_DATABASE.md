---
tags:
  - composio
  - notion-tool
slug: "NOTION_INSERT_ROW_DATABASE"
toolkit: "notion"
nombre: "Insert row database"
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
estado: "parcial"
aliases:
  - "Insert row database"
---

# Insert row database

Tool `NOTION_INSERT_ROW_DATABASE` · escritura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_INSERT_ROW_DATABASE
label: "Insert row database"
description: "Creates a page (row) in a specified Notion database with optional properties and child blocks. The database must be shared with the integration and cannot have multiple data sources; long child-block text segments may..."
submit: Ejecutar
result: notice
fields:
  - key: database_id
    label: "Database Id"
    required: true
    placeholder: "59833787-2cf9-4fdf-8782-e53db20768a5"
  - key: icon
    label: "Icon"
    placeholder: "😻"
  - key: cover
    label: "Cover"
    placeholder: "https://google.com/image.png"
```
