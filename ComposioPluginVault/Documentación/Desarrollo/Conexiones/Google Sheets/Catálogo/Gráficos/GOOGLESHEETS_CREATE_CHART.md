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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"chart":{"chartId":1080213364,"position":{"overlayPosition":{"anchorCell":{"columnIndex":3},"heightPixels":371,"widthPixels":600}},"spec":{"basicChar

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

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_CREATE_CHART
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_id: 0
  chart_type: "COLUMN"
  data_range: "<hoja>!A1:B3"
  title: "Edades 2"
```
