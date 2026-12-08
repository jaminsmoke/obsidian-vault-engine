---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_SPREADSHEET_VALUES"
toolkit: "googledrive"
nombre: "Get spreadsheet values"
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
  - "Get spreadsheet values"
---

# Get spreadsheet values

Tool `GOOGLEDRIVE_GET_SPREADSHEET_VALUES` · lectura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"majorDimension":"ROWS","range":"'prueba-hoja'!A1:B1","values":[["Valor"]]}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_SPREADSHEET_VALUES
label: "Get spreadsheet values"
description: "Read values from one range in a Google Spreadsheet."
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
    default: "FORMATTED_VALUE"
  - key: date_time_render_option
    label: "Date Time Render Option"
    type: select
    options:
      - SERIAL_NUMBER
      - FORMATTED_STRING
    default: "SERIAL_NUMBER"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_SPREADSHEET_VALUES
label: "Ejecutar"
args:
  spreadsheet_id: "<file_id>"
  range: "A1:B1"
```
