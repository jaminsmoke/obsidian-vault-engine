---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_BATCH_UPDATE_VALUES_BY_DATA_FILTER"
toolkit: "googlesheets"
nombre: "Batch update values by data filter"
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
estado: "completado"
aliases:
  - "Batch update values by data filter"
---

# Batch update values by data filter

Tool `GOOGLESHEETS_BATCH_UPDATE_VALUES_BY_DATA_FILTER` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","responses":[{"dataFilter":{"a1Range":"Hoja 

## Formulario

```composio
type: form
tool: GOOGLESHEETS_BATCH_UPDATE_VALUES_BY_DATA_FILTER
label: "Batch update values by data filter"
description: "Tool to update values in ranges matching data filters."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: valueInputOption
    label: "Value Input Option"
    type: select
    options:
      - INPUT_VALUE_OPTION_UNSPECIFIED
      - RAW
      - USER_ENTERED
    required: true
  - key: includeValuesInResponse
    label: "Include Values In Response"
    type: toggle
    default: false
  - key: responseValueRenderOption
    label: "Response Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
    default: "FORMATTED_VALUE"
  - key: responseDateTimeRenderOption
    label: "Response Date Time Render Option"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
    default: "SERIAL_NUMBER"
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_BATCH_UPDATE_VALUES_BY_DATA_FILTER
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  valueInputOption: "USER_ENTERED"
  data: [{"dataFilter":{"a1Range":"Hoja 1!G1:G2"},"values":[["a"],["b"]]}]
```
