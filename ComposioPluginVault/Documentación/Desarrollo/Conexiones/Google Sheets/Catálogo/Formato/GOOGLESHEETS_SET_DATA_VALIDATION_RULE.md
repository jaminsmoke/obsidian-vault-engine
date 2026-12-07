---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SET_DATA_VALIDATION_RULE"
toolkit: "googlesheets"
nombre: "Set data validation rule"
familia: "Formato"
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
  - "Set data validation rule"
---

# Set data validation rule

Tool `GOOGLESHEETS_SET_DATA_VALIDATION_RULE` · escritura · Formato.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit",

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SET_DATA_VALIDATION_RULE
label: "Set data validation rule"
description: "Tool to set or clear data validation rules (including dropdowns) on a range in Google Sheets."
submit: Ejecutar
result: notice
fields:
  - key: mode
    label: "Mode"
    type: select
    options:
      - SET
      - CLEAR
    required: true
  - key: sheet_id
    label: "Sheet Id"
    type: number
    required: true
  - key: end_row_index
    label: "End Row Index"
    type: number
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: start_row_index
    label: "Start Row Index"
    type: number
    required: true
  - key: end_column_index
    label: "End Column Index"
    type: number
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SET_DATA_VALIDATION_RULE
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_id: 0
  mode: "SET"
  start_row_index: 1
  end_row_index: 4
  start_column_index: 2
  end_column_index: 3
  validation_type: "ONE_OF_LIST"
  values: ["Madrid","Sevilla"]
```
