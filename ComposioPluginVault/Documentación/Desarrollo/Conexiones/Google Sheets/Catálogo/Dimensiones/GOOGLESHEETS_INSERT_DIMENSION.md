---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_INSERT_DIMENSION"
toolkit: "googlesheets"
nombre: "Insert dimension in google sheet"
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
  - "Insert dimension in google sheet"
---

# Insert dimension in google sheet

Tool `GOOGLESHEETS_INSERT_DIMENSION` · escritura · Dimensiones.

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
tool: GOOGLESHEETS_INSERT_DIMENSION
label: "Insert dimension in google sheet"
description: "Tool to insert new rows or columns into a sheet at a specified location."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: response_include_grid_data
    label: "Response Include Grid Data"
    type: toggle
  - key: include_spreadsheet_in_response
    label: "Include Spreadsheet In Response"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_INSERT_DIMENSION
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  insert_dimension: {"range":{"sheetId":0,"dimension":"ROWS","startIndex":1,"endIndex":2},"inheritFromBefore":false}
```
