---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_DELETE_DIMENSION"
toolkit: "googlesheets"
nombre: "Delete dimension (rows/columns)"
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
  - "Delete dimension (rows/columns)"
---

# Delete dimension (rows/columns)

Tool `GOOGLESHEETS_DELETE_DIMENSION` · escritura · Dimensiones.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_DELETE_DIMENSION
label: "Delete dimension (rows/columns)"
description: "Tool to delete specified rows or columns from a sheet in a Google Spreadsheet."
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
  - key: dimension
    label: "Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
  - key: end_index
    label: "End Index"
    type: number
  - key: sheet_name
    label: "Sheet Name"
    type: text
  - key: start_index
    label: "Start Index"
    type: number
```
