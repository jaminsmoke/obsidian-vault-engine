---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_MOVE_CHART"
toolkit: "googlesheets"
nombre: "Move or resize chart in google sheets"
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
aliases:
  - "Move or resize chart in google sheets"
---

# Move or resize chart in google sheets

Tool `GOOGLESHEETS_MOVE_CHART` · escritura · Gráficos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"chart_id":1080213364,"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","new_position":{"overl

## Formulario

```composio
type: form
tool: GOOGLESHEETS_MOVE_CHART
label: "Move or resize chart in google sheets"
description: "Move or resize an existing chart on a Google Sheets spreadsheet."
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
  - key: new_sheet
    label: "New Sheet"
    type: toggle
  - key: width_pixels
    label: "Width Pixels"
    type: number
  - key: height_pixels
    label: "Height Pixels"
    type: number
  - key: anchor_sheet_id
    label: "Anchor Sheet Id"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_MOVE_CHART
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  chart_id: "<chart_id>"
  anchor_sheet_id: 0
  anchor_row_index: 6
  anchor_column_index: 4
  width_pixels: 500
  height_pixels: 300
```
