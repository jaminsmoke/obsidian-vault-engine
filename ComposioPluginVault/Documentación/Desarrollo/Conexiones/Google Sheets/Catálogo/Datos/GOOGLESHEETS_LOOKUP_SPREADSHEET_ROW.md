---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_LOOKUP_SPREADSHEET_ROW"
toolkit: "googlesheets"
nombre: "Look up spreadsheet row"
familia: "Datos"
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
  - "Look up spreadsheet row"
---

# Look up spreadsheet row

Tool `GOOGLESHEETS_LOOKUP_SPREADSHEET_ROW` · lectura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","row_data":{"found":true,"row_data":["Ana","

## Formulario

```composio
type: form
tool: GOOGLESHEETS_LOOKUP_SPREADSHEET_ROW
label: "Look up spreadsheet row"
description: "Finds the first row in a specified A1 range or the first sheet where a cell matches the query after Unicode and invisible-character normalization."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: range
    label: "Range"
    type: text
  - key: case_sensitive
    label: "Case Sensitive"
    type: toggle
    default: false
  - key: value_render_option
    label: "Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
    default: "UNFORMATTED_VALUE"
  - key: normalize_whitespace
    label: "Normalize Whitespace"
    type: toggle
    default: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_LOOKUP_SPREADSHEET_ROW
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  query: "Ana"
  range: "<hoja>!A1:C3"
```
