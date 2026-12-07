---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_CREATE_SPREADSHEET_COLUMN"
toolkit: "googlesheets"
nombre: "Create spreadsheet column"
familia: "Dimensiones"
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
  - "Create spreadsheet column"
---

# Create spreadsheet column

Tool `GOOGLESHEETS_CREATE_SPREADSHEET_COLUMN` · escritura · Dimensiones.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_CREATE_SPREADSHEET_COLUMN
label: "Create spreadsheet column"
description: "Inserts a new column in a Google Spreadsheet at a specified index."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: sheet_id
    label: "Sheet Id"
    type: number
  - key: sheet_name
    label: "Sheet Name"
    type: text
  - key: insert_index
    label: "Insert Index"
    type: number
    default: 0
  - key: inherit_from_before
    label: "Inherit From Before"
    type: toggle
    default: false
  - key: response_include_grid_data
    label: "Response Include Grid Data"
    type: toggle
```
