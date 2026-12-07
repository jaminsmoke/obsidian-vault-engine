---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_APPEND_DIMENSION"
toolkit: "googlesheets"
nombre: "Append dimension"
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
  - "Append dimension"
---

# Append dimension

Tool `GOOGLESHEETS_APPEND_DIMENSION` · escritura · Dimensiones.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_APPEND_DIMENSION
label: "Append dimension"
description: "Tool to append new rows or columns to a sheet, increasing its size."
submit: Ejecutar
result: notice
fields:
  - key: length
    label: "Length"
    type: number
    required: true
  - key: sheet_id
    label: "Sheet Id"
    type: number
    required: true
  - key: dimension
    label: "Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: response_include_grid_data
    label: "Response Include Grid Data"
    type: toggle
  - key: include_spreadsheet_in_response
    label: "Include Spreadsheet In Response"
    type: toggle
```
