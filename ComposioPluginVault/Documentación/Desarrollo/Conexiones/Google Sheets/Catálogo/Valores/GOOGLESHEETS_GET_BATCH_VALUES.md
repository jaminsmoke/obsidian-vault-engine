---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_BATCH_VALUES"
toolkit: "googlesheets"
nombre: "Batch get spreadsheet values (deprecated)"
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
  - "Batch get spreadsheet values (deprecated)"
---

# Batch get spreadsheet values (deprecated)

Tool `GOOGLESHEETS_GET_BATCH_VALUES` · lectura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"spreadsheetId":"1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU","valueRanges":[{"majorDimension":"ROWS","range":"'Hoja 1'!A1:C3","values":[["Nombre","

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_BATCH_VALUES
label: "Batch get spreadsheet values (deprecated)"
description: "DEPRECATED: Use GOOGLESHEETS_BATCH_GET instead."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: major_dimension
    label: "MajorDimension"
    type: select
    options:
      - DIMENSION_UNSPECIFIED
      - ROWS
      - COLUMNS
  - key: value_render_option
    label: "ValueRenderOption"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
  - key: date_time_render_option
    label: "DateTimeRenderOption"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_GET_BATCH_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  ranges: ["<hoja>!A1:C3"]
```
