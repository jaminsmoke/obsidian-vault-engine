---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_SHEET_NAMES"
toolkit: "googlesheets"
nombre: "Get sheet names"
familia: "Hojas"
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
  - "Get sheet names"
---

# Get sheet names

Tool `GOOGLESHEETS_GET_SHEET_NAMES` · lectura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_SHEET_NAMES
label: "Get sheet names"
description: "Lists all worksheet names from a specified Google Spreadsheet (which must exist), useful for discovering sheets before further operations."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: exclude_hidden
    label: "Exclude Hidden"
    type: toggle
    default: false
```
