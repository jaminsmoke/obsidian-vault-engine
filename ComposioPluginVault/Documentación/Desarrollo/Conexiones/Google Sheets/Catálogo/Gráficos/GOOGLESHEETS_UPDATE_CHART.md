---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_UPDATE_CHART"
toolkit: "googlesheets"
nombre: "Update chart in google sheets"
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
  - "Update chart in google sheets"
---

# Update chart in google sheets

Tool `GOOGLESHEETS_UPDATE_CHART` · escritura · Gráficos.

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
tool: GOOGLESHEETS_UPDATE_CHART
label: "Update chart in google sheets"
description: "Updates an existing chart in a Google Sheets spreadsheet by replacing its chart specification."
submit: Ejecutar
result: notice
fields:
  - key: chart_id
    label: "Chart Id"
    type: number
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_UPDATE_CHART
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  chart_id: "<chart_id>"
  chart_spec: {"title":"Edades actualizado","basicChart":{"chartType":"COLUMN","legendPosition":"RIGHT_LEGEND","headerCount":1,"domains":[{"domain":{"sourceRange":{"sources":[{"sheetId":0,"startRowIndex":0,"endRowIndex":3,"startColumnIndex":0,"endColumnIndex":1}]}}}],"series":[{"series":{"sourceRange":{"sources":[{"sheetId":0,"startRowIndex":0,"endRowIndex":3,"startColumnIndex":1,"endColumnIndex":2}]}}}]}}
```
