---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_LIST_CHARTS"
toolkit: "googlesheets"
nombre: "List charts in google sheets"
familia: "Gráficos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
aliases:
  - "List charts in google sheets"
---

# List charts in google sheets

Tool `GOOGLESHEETS_LIST_CHARTS` · lectura · Gráficos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"charts":[],"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadsheetId":"1OHepQC2puKzeQ6

## Formulario

```composio
type: form
tool: GOOGLESHEETS_LIST_CHARTS
label: "List charts in google sheets"
description: "Lists all charts in a Google Sheets spreadsheet across all sheets, returning chart_id, sheet metadata, chart type, title, and position."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: chart_id
    label: "Chart Id"
    type: number
  - key: sheet_id
    label: "Sheet Id"
    type: number
  - key: include_spec
    label: "Include Spec"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_LIST_CHARTS
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
```
