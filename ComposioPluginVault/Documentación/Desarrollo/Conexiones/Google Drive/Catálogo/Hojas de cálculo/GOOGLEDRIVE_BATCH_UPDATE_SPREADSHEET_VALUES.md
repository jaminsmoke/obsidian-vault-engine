---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_BATCH_UPDATE_SPREADSHEET_VALUES"
toolkit: "googledrive"
nombre: "Batch update spreadsheet values"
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
  - "Batch update spreadsheet values"
---

# Batch update spreadsheet values

Tool `GOOGLEDRIVE_BATCH_UPDATE_SPREADSHEET_VALUES` · escritura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"responses":[{"spreadsheetId":"<file_id>","updatedCells":2,"updatedColumns":2,"updatedRange":"'prueba-hoja'!A2:B2","updatedRows":1}],"spreadsheetId":"RECURSO_EJEMPLO_32

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_BATCH_UPDATE_SPREADSHEET_VALUES
label: "Batch update spreadsheet values"
description: "Write values to multiple Google Sheets ranges in one batch request."
submit: Ejecutar
result: notice
fields:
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
  - key: response_date_time_render_option
    label: "Response Date Time Render Option"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_BATCH_UPDATE_SPREADSHEET_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<file_id>"
  value_input_option: "USER_ENTERED"
  data: [{"range":"A2:B2","values":[["cuatro","cinco"]]}]
```
