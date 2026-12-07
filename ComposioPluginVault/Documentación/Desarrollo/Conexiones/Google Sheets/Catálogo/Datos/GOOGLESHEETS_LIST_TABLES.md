---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_LIST_TABLES"
toolkit: "googlesheets"
nombre: "List tables in spreadsheet"
familia: "Datos"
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
  - "List tables in spreadsheet"
---

# List tables in spreadsheet

Tool `GOOGLESHEETS_LIST_TABLES` · lectura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_LIST_TABLES
label: "List tables in spreadsheet"
description: "Deprecated: Lists heuristically detected tables in a Google Spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: min_rows
    label: "Min Rows"
    type: number
    default: 2
  - key: min_columns
    label: "Min Columns"
    type: number
    default: 1
  - key: min_confidence
    label: "Min Confidence"
    type: number
    default: 0.5
```
