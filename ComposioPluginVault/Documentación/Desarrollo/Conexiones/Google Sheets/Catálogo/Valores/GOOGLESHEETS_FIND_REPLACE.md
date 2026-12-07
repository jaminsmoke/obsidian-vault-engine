---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_FIND_REPLACE"
toolkit: "googlesheets"
nombre: "Find and replace in spreadsheet"
familia: "Valores"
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
  - "Find and replace in spreadsheet"
---

# Find and replace in spreadsheet

Tool `GOOGLESHEETS_FIND_REPLACE` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","formulasChanged":null,"occurrencesChanged":

## Formulario

```composio
type: form
tool: GOOGLESHEETS_FIND_REPLACE
label: "Find and replace in spreadsheet"
description: "Finds and replaces text across cells in a Google Spreadsheet, scoped to a sheet, range, or all sheets; if no scope is specified, it searches all sheets."
submit: Ejecutar
result: notice
fields:
  - key: find
    label: "Find"
    type: text
    required: true
  - key: replace
    label: "Replace"
    type: text
    required: true
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: range
    label: "Range"
    type: text
  - key: sheetId
    label: "Sheet Id"
    type: number
  - key: allSheets
    label: "All Sheets"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_FIND_REPLACE
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  find: "Ana"
  replace: "Ana María"
  sheetId: 0
```
