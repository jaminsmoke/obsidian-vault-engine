---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_UPDATE_VALUES_BATCH"
toolkit: "googlesheets"
nombre: "Batch update spreadsheet values"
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
  - "Batch update spreadsheet values"
---

# Batch update spreadsheet values

Tool `GOOGLESHEETS_UPDATE_VALUES_BATCH` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","responses":[{"spreadsheetId":"1OHepQC2puKze

## Formulario

```composio
type: form
tool: GOOGLESHEETS_UPDATE_VALUES_BATCH
label: "Batch update spreadsheet values"
description: "Tool to set values in one or more ranges of a spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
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
  - key: responseValueRenderOption
    label: "Response Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
  - key: responseDateTimeRenderOption
    label: "Response Date Time Render Option"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_UPDATE_VALUES_BATCH
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  valueInputOption: "USER_ENTERED"
  data: [{"range":"Hoja 1!E1:E2","values":[["uno"],["dos"]]}]
```
