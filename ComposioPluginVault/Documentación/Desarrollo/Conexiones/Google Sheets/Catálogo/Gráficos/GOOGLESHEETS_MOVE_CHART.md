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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
