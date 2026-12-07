---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_BATCH_CLEAR_VALUES_BY_DATA_FILTER"
toolkit: "googlesheets"
nombre: "Batch clear values by data filter"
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
  - "Batch clear values by data filter"
---

# Batch clear values by data filter

Tool `GOOGLESHEETS_BATCH_CLEAR_VALUES_BY_DATA_FILTER` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_BATCH_CLEAR_VALUES_BY_DATA_FILTER
label: "Batch clear values by data filter"
description: "Clears one or more ranges of values from a spreadsheet using data filters."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
```
