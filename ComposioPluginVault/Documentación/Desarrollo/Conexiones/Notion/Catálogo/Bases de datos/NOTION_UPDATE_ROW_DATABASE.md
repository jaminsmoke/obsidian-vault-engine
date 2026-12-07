---
tags:
  - composio
  - notion-tool
slug: "NOTION_UPDATE_ROW_DATABASE"
toolkit: "notion"
nombre: "Update Database Row (Page)"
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
  - "Update Database Row (Page)"
---

# Update Database Row (Page)

Tool `NOTION_UPDATE_ROW_DATABASE` · escritura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_UPDATE_ROW_DATABASE
label: "Update Database Row (Page)"
description: "Updates a specific row/page within a Notion database by its page UUID (row_id). IMPORTANT CLARIFICATION: This action updates INDIVIDUAL ROWS (pages) in a database, NOT the database structure. - To update a ROW/PAGE: U..."
submit: Ejecutar
result: notice
fields:
  - key: row_id
    label: "Row Id"
    required: true
    placeholder: "59833787-2cf9-4fdf-8782-e53db20768a5"
  - key: icon
    label: "Icon"
    placeholder: "😻"
  - key: cover
    label: "Cover"
    placeholder: "https://google.com/image.png"
  - key: delete_row
    label: "Delete Row"
    type: checkbox
    default: false
```
