---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_TABLE_SCHEMA"
toolkit: "googlesheets"
nombre: "Get table schema"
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
verificado: true
aliases:
  - "Get table schema"
---

# Get table schema

Tool `GOOGLESHEETS_GET_TABLE_SCHEMA` · lectura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"columns":[{"formula_pattern":null,"name":"_row","nullable":false,"position":-1,"type":"INTEGER"},{"formula_pattern":null,"name":"nombre","nullable":

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_TABLE_SCHEMA
label: "Get table schema"
description: "Deprecated: Retrieves an inferred schema for a detected table in a Google Spreadsheet, including column names and types estimated from sampled data."
submit: Ejecutar
result: notice
fields:
  - key: table_name
    label: "Table Name"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: sheet_name
    label: "Sheet Name"
    type: text
  - key: sample_size
    label: "Sample Size"
    type: number
    default: 50
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_GET_TABLE_SCHEMA
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  table_name: "Hoja 1"
```
