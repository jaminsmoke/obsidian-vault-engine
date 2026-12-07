---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_BATCH_GET"
toolkit: "googlesheets"
nombre: "Batch get spreadsheet"
familia: "Valores"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
aliases:
  - "Batch get spreadsheet"
---

# Batch get spreadsheet

Tool `GOOGLESHEETS_BATCH_GET` · lectura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadsheetId":"1OHepQC2puKzeQ6u0UuFqv7496X

## Formulario

```composio
type: form
tool: GOOGLESHEETS_BATCH_GET
label: "Batch get spreadsheet"
description: "Retrieves values from specified cell ranges in a Google Spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: majorDimension
    label: "MajorDimension"
    type: select
    options:
      - DIMENSION_UNSPECIFIED
      - ROWS
      - COLUMNS
  - key: valueRenderOption
    label: "Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
    default: "FORMATTED_VALUE"
  - key: dateTimeRenderOption
    label: "Date Time Render Option"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
    default: "SERIAL_NUMBER"
  - key: empty_strings_filtered
    label: "Empty Strings Filtered"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_BATCH_GET
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  ranges: ["<hoja>!A1:C3"]
```
