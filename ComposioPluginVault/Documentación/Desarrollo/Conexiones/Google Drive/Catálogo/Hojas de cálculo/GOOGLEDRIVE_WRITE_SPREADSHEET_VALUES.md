---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_WRITE_SPREADSHEET_VALUES"
toolkit: "googledrive"
nombre: "Write spreadsheet values"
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
estado: "parcial"
aliases:
  - "Write spreadsheet values"
---

# Write spreadsheet values

Tool `GOOGLEDRIVE_WRITE_SPREADSHEET_VALUES` · escritura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_WRITE_SPREADSHEET_VALUES
label: "Write spreadsheet values"
description: "Replace values in one range of a Google spreadsheet."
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
  - key: include_values_in_response
    label: "Include Values In Response"
    type: toggle
  - key: response_value_render_option
    label: "Response Value Render Option"
    type: select
    options:
      - FORMATTED_VALUE
      - UNFORMATTED_VALUE
      - FORMULA
```
