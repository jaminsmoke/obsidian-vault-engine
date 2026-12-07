---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_BATCH_UPDATE"
toolkit: "googlesheets"
nombre: "Batch update spreadsheet (deprecated)"
familia: "Hojas"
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
  - "Batch update spreadsheet (deprecated)"
---

# Batch update spreadsheet (deprecated)

Tool `GOOGLESHEETS_BATCH_UPDATE` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"composio_execution_message":null,"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadshe

## Formulario

```composio
type: form
tool: GOOGLESHEETS_BATCH_UPDATE
label: "Batch update spreadsheet (deprecated)"
description: "Deprecated: Writes values to one range in a Google Sheet, or appends rows when no start cell is given."
submit: Ejecutar
result: notice
fields:
  - key: sheet_name
    label: "Sheet Name"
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
    default: "USER_ENTERED"
  - key: first_cell_location
    label: "First Cell Location"
    type: text
  - key: include_values_in_response
    label: "Include Values In Response"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_BATCH_UPDATE
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_name: "<hoja>"
  values: [["deprecado"]]
  first_cell_location: "G1"
```
