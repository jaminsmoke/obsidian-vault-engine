---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_DELETE_DIMENSION"
toolkit: "googlesheets"
nombre: "Delete dimension (rows/columns)"
familia: "Dimensiones"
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
  - "Delete dimension (rows/columns)"
---

# Delete dimension (rows/columns)

Tool `GOOGLESHEETS_DELETE_DIMENSION` · escritura · Dimensiones.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit",

## Formulario

```composio
type: form
tool: GOOGLESHEETS_DELETE_DIMENSION
label: "Delete dimension (rows/columns)"
description: "Tool to delete specified rows or columns from a sheet in a Google Spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: sheet_id
    label: "Sheet Id"
    type: number
  - key: dimension
    label: "Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
  - key: end_index
    label: "End Index"
    type: number
  - key: sheet_name
    label: "Sheet Name"
    type: text
  - key: start_index
    label: "Start Index"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_DELETE_DIMENSION
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  delete_dimension_request: {"range":{"sheetId":0,"dimension":"ROWS","startIndex":2,"endIndex":3}}
```
