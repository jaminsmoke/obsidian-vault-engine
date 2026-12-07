---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND"
toolkit: "googlesheets"
nombre: "Append values to spreadsheet"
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
estado: "parcial"
aliases:
  - "Append values to spreadsheet"
---

# Append values to spreadsheet

Tool `GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND
label: "Append values to spreadsheet"
description: "Tool to append values to a spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: range
    label: "Range"
    type: text
    required: true
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: valueInputOption
    label: "Value Input Option"
    type: select
    options:
      - RAW
      - USER_ENTERED
    required: true
  - key: majorDimension
    label: "Major Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
  - key: insertDataOption
    label: "Insert Data Option"
    type: select
    options:
      - OVERWRITE
      - INSERT_ROWS
  - key: includeValuesInResponse
    label: "Include Values In Response"
    type: toggle
```
