---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_AGGREGATE_COLUMN_DATA"
toolkit: "googlesheets"
nombre: "Aggregate column data"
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
  - "Aggregate column data"
---

# Aggregate column data

Tool `GOOGLESHEETS_AGGREGATE_COLUMN_DATA` · lectura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","matching_rows_count":3,"operation":"sum","p

## Formulario

```composio
type: form
tool: GOOGLESHEETS_AGGREGATE_COLUMN_DATA
label: "Aggregate column data"
description: "Aggregates data from a column in a Google Sheet, either across all rows or rows matching column-value filters."
submit: Ejecutar
result: notice
fields:
  - key: operation
    label: "Operation"
    type: select
    options:
      - sum
      - average
      - count
      - min
      - max
      - percentage
    required: true
  - key: sheet_name
    label: "Sheet Name"
    type: text
    required: true
  - key: target_column
    label: "Target Column"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: search_value
    label: "Search Value"
    type: text
  - key: search_column
    label: "Search Column"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_AGGREGATE_COLUMN_DATA
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_name: "<hoja>"
  target_column: "Edad"
  operation: "sum"
```
