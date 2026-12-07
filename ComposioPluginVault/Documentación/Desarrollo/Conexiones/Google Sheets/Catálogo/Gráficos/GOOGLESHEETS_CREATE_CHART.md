---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_CREATE_CHART"
toolkit: "googlesheets"
nombre: "Create chart in google sheets"
familia: "Gráficos"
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
  - "Create chart in google sheets"
---

# Create chart in google sheets

Tool `GOOGLESHEETS_CREATE_CHART` · escritura · Gráficos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_CREATE_CHART
label: "Create chart in google sheets"
description: "Create a chart in a Google Sheets spreadsheet using a specified data range and chart type, or an optional full chart specification."
submit: Ejecutar
result: notice
fields:
  - key: sheet_id
    label: "Sheet Id"
    type: number
    required: true
  - key: chart_type
    label: "Chart Type"
    type: text
    required: true
  - key: data_range
    label: "Data Range"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: title
    label: "Title"
    type: text
  - key: subtitle
    label: "Subtitle"
    type: text
```
