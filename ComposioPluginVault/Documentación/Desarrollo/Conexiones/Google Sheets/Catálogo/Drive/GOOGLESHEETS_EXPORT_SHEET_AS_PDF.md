---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_EXPORT_SHEET_AS_PDF"
toolkit: "googlesheets"
nombre: "Export sheet as pdf"
familia: "Drive"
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
  - "Export sheet as pdf"
---

# Export sheet as pdf

Tool `GOOGLESHEETS_EXPORT_SHEET_AS_PDF` · lectura · Drive.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: Google Sheets redirected the PDF export instead of returning a file; the connection may require authentication or consent. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_EXPORT_SHEET_AS_PDF
label: "Export sheet as pdf"
description: "Render one sheet tab or rectangular range as PDF with orientation, gridline, margin, and fit-to-width controls."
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
  - key: portrait
    label: "Portrait"
    type: toggle
    default: true
  - key: top_margin
    label: "Top Margin"
    type: number
    default: 0.5
  - key: left_margin
    label: "Left Margin"
    type: number
    default: 0.5
  - key: fit_to_width
    label: "Fit To Width"
    type: toggle
    default: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_EXPORT_SHEET_AS_PDF
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_id: 0
```
