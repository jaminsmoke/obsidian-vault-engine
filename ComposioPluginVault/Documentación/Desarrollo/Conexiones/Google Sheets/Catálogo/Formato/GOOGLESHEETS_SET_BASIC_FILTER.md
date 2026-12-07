---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SET_BASIC_FILTER"
toolkit: "googlesheets"
nombre: "Set basic filter"
familia: "Formato"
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
  - "Set basic filter"
---

# Set basic filter

Tool `GOOGLESHEETS_SET_BASIC_FILTER` · escritura · Formato.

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
tool: GOOGLESHEETS_SET_BASIC_FILTER
label: "Set basic filter"
description: "Tool to set a basic filter on a sheet in a Google Spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: responseIncludeGridData
    label: "Response Include Grid Data"
    type: toggle
  - key: includeSpreadsheetInResponse
    label: "Include Spreadsheet In Response"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SET_BASIC_FILTER
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  filter: {"range":{"sheetId":0,"startRowIndex":0,"endRowIndex":4,"startColumnIndex":0,"endColumnIndex":3}}
```
