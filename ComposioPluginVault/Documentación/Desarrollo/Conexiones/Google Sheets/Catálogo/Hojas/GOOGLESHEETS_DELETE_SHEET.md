---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_DELETE_SHEET"
toolkit: "googlesheets"
nombre: "Delete sheet"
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
estado: "parcial"
aliases:
  - "Delete sheet"
---

# Delete sheet

Tool `GOOGLESHEETS_DELETE_SHEET` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_DELETE_SHEET
label: "Delete sheet"
description: "Tool to delete a sheet (worksheet) from a spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: sheetId
    label: "Sheet Id"
    type: number
    required: true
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
