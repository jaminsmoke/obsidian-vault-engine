---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_CLEAR_BASIC_FILTER"
toolkit: "googlesheets"
nombre: "Clear basic filter"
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
estado: "parcial"
aliases:
  - "Clear basic filter"
---

# Clear basic filter

Tool `GOOGLESHEETS_CLEAR_BASIC_FILTER` · escritura · Formato.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_CLEAR_BASIC_FILTER
label: "Clear basic filter"
description: "Tool to clear the basic filter from a sheet."
submit: Ejecutar
result: notice
fields:
  - key: sheet_id
    label: "Sheet Id"
    type: number
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: response_include_grid_data
    label: "Response Include Grid Data"
    type: toggle
  - key: include_spreadsheet_in_response
    label: "Include Spreadsheet In Response"
    type: toggle
```
