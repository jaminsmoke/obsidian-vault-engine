---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_SPREADSHEET_VALUES"
toolkit: "googledrive"
nombre: "Update spreadsheet values"
familia: "Hojas de cálculo"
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
verificado: true
aliases:
  - "Update spreadsheet values"
---

# Update spreadsheet values

Tool `GOOGLEDRIVE_UPDATE_SPREADSHEET_VALUES` · escritura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"spreadsheetId":"<file_id>","updatedCells":1,"updatedColumns":1,"updatedRange":"'prueba-hoja'!A1","updatedRows":1}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_SPREADSHEET_VALUES
label: "Update spreadsheet values"
description: "Write values to one exact Google Sheets range."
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
    default: "ROWS"
  - key: include_values_in_response
    label: "Include Values In Response"
    type: toggle
    default: false
  - key: response_value_render_option
    label: "Response Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_SPREADSHEET_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<file_id>"
  range: "A1"
  value_input_option: "USER_ENTERED"
  values: [["tres"]]
```
