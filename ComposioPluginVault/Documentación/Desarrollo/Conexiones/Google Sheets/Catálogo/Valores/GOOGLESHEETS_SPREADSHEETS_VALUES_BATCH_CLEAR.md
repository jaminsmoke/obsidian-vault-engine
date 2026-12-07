---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_CLEAR"
toolkit: "googlesheets"
nombre: "Batch clear spreadsheet values"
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
  - "Batch clear spreadsheet values"
---

# Batch clear spreadsheet values

Tool `GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_CLEAR` · escritura · Valores.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_CLEAR
label: "Batch clear spreadsheet values"
description: "Tool to clear one or more ranges of values from a spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
```
