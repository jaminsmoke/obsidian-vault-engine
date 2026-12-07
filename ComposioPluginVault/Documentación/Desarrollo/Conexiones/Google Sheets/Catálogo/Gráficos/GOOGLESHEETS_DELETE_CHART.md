---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_DELETE_CHART"
toolkit: "googlesheets"
nombre: "Delete chart from google sheets"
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
  - "Delete chart from google sheets"
---

# Delete chart from google sheets

Tool `GOOGLESHEETS_DELETE_CHART` · escritura · Gráficos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"chart_id":1080213364,"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","spreadsheet_id":"1OHe

## Formulario

```composio
type: form
tool: GOOGLESHEETS_DELETE_CHART
label: "Delete chart from google sheets"
description: "Delete an existing chart from a Google Sheets spreadsheet."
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
tool: GOOGLESHEETS_DELETE_CHART
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  chart_id: "<chart_id>"
```
