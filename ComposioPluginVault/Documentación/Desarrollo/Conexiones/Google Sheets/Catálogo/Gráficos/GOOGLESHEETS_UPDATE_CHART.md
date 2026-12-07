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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
