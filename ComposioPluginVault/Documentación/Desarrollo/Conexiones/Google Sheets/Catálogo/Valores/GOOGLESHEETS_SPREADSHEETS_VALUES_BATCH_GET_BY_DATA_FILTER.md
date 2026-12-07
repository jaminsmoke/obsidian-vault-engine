---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_GET_BY_DATA_FILTER"
toolkit: "googlesheets"
nombre: "Batch get spreadsheet values by data filter"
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
estado: "completado"
aliases:
  - "Batch get spreadsheet values by data filter"
---

# Batch get spreadsheet values by data filter

Tool `GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_GET_BY_DATA_FILTER` · lectura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadsheetId":"1OHepQC2puKzeQ6u0UuFqv7496X

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_GET_BY_DATA_FILTER
label: "Batch get spreadsheet values by data filter"
description: "Retrieves one or more ranges of values from a Google Spreadsheet using data filters."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: majorDimension
    label: "MajorDimension"
    type: select
    options:
      - ROWS
      - COLUMNS
  - key: valueRenderOption
    label: "ValueRenderOption"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
  - key: dateTimeRenderOption
    label: "DateTimeRenderOption"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_GET_BY_DATA_FILTER
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  dataFilters: [{"a1Range":"Hoja 1!A1:C3"}]
```
