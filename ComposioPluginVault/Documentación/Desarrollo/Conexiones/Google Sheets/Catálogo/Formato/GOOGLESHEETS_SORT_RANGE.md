---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SORT_RANGE"
toolkit: "googlesheets"
nombre: "Sort range"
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
  - "Sort range"
---

# Sort range

Tool `GOOGLESHEETS_SORT_RANGE` · escritura · Formato.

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
tool: GOOGLESHEETS_SORT_RANGE
label: "Sort range"
description: "Sorts data within a specified range in a Google Sheet based on one or more sort criteria."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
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
tool: GOOGLESHEETS_SORT_RANGE
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  range: {"sheetId":0,"startRowIndex":1,"endRowIndex":4,"startColumnIndex":0,"endColumnIndex":3}
  sortSpecs: [{"dimensionIndex":1,"sortOrder":"ASCENDING"}]
```
