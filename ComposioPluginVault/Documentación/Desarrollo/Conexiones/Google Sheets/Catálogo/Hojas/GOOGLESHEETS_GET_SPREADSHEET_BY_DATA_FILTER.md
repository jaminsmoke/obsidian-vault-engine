---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_SPREADSHEET_BY_DATA_FILTER"
toolkit: "googlesheets"
nombre: "Get spreadsheet by data filter"
familia: "Hojas"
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
estado: "parcial"
aliases:
  - "Get spreadsheet by data filter"
---

# Get spreadsheet by data filter

Tool `GOOGLESHEETS_GET_SPREADSHEET_BY_DATA_FILTER` · lectura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_SPREADSHEET_BY_DATA_FILTER
label: "Get spreadsheet by data filter"
description: "Returns the spreadsheet at the given ID, filtered by the specified data filters."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: includeGridData
    label: "Include Grid Data"
    type: toggle
  - key: excludeTablesInBandedRanges
    label: "Exclude Tables In Banded Ranges"
    type: toggle
```
