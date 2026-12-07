---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_GET_DOCS_SPREADSHEET_VALUES"
toolkit: "googledocs"
nombre: "Get spreadsheet values"
familia: "Hojas de cálculo"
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
estado: "parcial"
aliases:
  - "Get spreadsheet values"
---

# Get spreadsheet values

Tool `GOOGLEDOCS_GET_DOCS_SPREADSHEET_VALUES` · lectura · Hojas de cálculo.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_GET_DOCS_SPREADSHEET_VALUES
label: "Get spreadsheet values"
description: "Read cell values from one range in a Google Sheets spreadsheet."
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
    default: "ROWS"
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
