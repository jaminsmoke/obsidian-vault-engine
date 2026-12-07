---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_VALUES_UPDATE"
toolkit: "googlesheets"
nombre: "Update spreadsheet values"
familia: "Valores"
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
  - "Update spreadsheet values"
---

# Update spreadsheet values

Tool `GOOGLESHEETS_VALUES_UPDATE` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_VALUES_UPDATE
label: "Update spreadsheet values"
description: "Sets or overwrites values in a Google Spreadsheet range, adjusting the range to fit the supplied values and potentially expanding the sheet by default."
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
  - key: value_input_option
    label: "Value Input Option"
    type: select
    options:
      - RAW
      - USER_ENTERED
    required: true
  - key: major_dimension
    label: "Major Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
  - key: auto_expand_sheet
    label: "Auto Expand Sheet"
    type: toggle
    default: true
  - key: include_values_in_response
    label: "Include Values In Response"
    type: toggle
```
