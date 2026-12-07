---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_VALUES_GET"
toolkit: "googlesheets"
nombre: "Get spreadsheet values"
familia: "Valores"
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
estado: "parcial"
aliases:
  - "Get spreadsheet values"
---

# Get spreadsheet values

Tool `GOOGLESHEETS_VALUES_GET` · lectura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_VALUES_GET
label: "Get spreadsheet values"
description: "Returns a range of values from a spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: range
    label: "Range"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: end_row
    label: "End Row"
    type: number
  - key: start_row
    label: "Start Row"
    type: number
  - key: major_dimension
    label: "MajorDimension"
    type: select
    options:
      - DIMENSION_UNSPECIFIED
      - ROWS
      - COLUMNS
  - key: value_render_option
    label: "Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
    default: "FORMATTED_VALUE"
```
