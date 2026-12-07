---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_AUTO_RESIZE_DIMENSIONS"
toolkit: "googlesheets"
nombre: "Auto-resize rows or columns"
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
  - "Auto-resize rows or columns"
---

# Auto-resize rows or columns

Tool `GOOGLESHEETS_AUTO_RESIZE_DIMENSIONS` · escritura · Dimensiones.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_AUTO_RESIZE_DIMENSIONS
label: "Auto-resize rows or columns"
description: "Auto-fit column widths or row heights for a dimension range using batchUpdate.autoResizeDimensions."
submit: Ejecutar
result: notice
fields:
  - key: dimension
    label: "Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
    required: true
  - key: end_index
    label: "End Index"
    type: number
    required: true
  - key: start_index
    label: "Start Index"
    type: number
    required: true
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
```
