---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_READ_SPREADSHEET_VALUES"
toolkit: "googledrive"
nombre: "Read spreadsheet values"
familia: "Hojas de cálculo"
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
verificado: true
aliases:
  - "Read spreadsheet values"
---

# Read spreadsheet values

Tool `GOOGLEDRIVE_READ_SPREADSHEET_VALUES` · lectura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"spreadsheetId":"<file_id>","valueRanges":[{"majorDimension":"ROWS","range":"'prueba-hoja'!A1:B1","values":[["uno","dos"]]}]}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_READ_SPREADSHEET_VALUES
label: "Read spreadsheet values"
description: "Read values from one or more ranges in a Google spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: major_dimension
    label: "Major Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
  - key: value_render_option
    label: "Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
  - key: date_time_render_option
    label: "Date Time Render Option"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_READ_SPREADSHEET_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<file_id>"
  ranges: ["A1:B1"]
```
