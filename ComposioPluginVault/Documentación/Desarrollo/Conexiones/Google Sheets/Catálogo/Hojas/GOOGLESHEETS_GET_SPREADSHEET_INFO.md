---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_SPREADSHEET_INFO"
toolkit: "googlesheets"
nombre: "Get spreadsheet info"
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
  - "Get spreadsheet info"
---

# Get spreadsheet info

Tool `GOOGLESHEETS_GET_SPREADSHEET_INFO` · lectura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_SPREADSHEET_INFO
label: "Get spreadsheet info"
description: "Retrieves metadata for a Google Spreadsheet using its ID."
submit: Ejecutar
result: notice
fields:
  - key: fields
    label: "Fields"
    type: text
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
  - key: include_grid_data
    label: "Include Grid Data"
    type: toggle
  - key: exclude_tables_in_banded_ranges
    label: "Exclude Tables In Banded Ranges"
    type: toggle
```
