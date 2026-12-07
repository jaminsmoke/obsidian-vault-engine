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
estado: "completado"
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
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"clearedRanges":["'Hoja 1'!G1:G2"],"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadsh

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

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_BATCH_CLEAR_VALUES_BY_DATA_FILTER
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  dataFilters: [{"a1Range":"Hoja 1!G1:G2"}]
```
