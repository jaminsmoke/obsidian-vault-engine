---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_UPDATE_SPREADSHEET_PROPERTIES"
toolkit: "googlesheets"
nombre: "Update spreadsheet properties"
familia: "Hojas"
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
  - "Update spreadsheet properties"
---

# Update spreadsheet properties

Tool `GOOGLESHEETS_UPDATE_SPREADSHEET_PROPERTIES` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_UPDATE_SPREADSHEET_PROPERTIES
label: "Update spreadsheet properties"
description: "Tool to update SPREADSHEET-LEVEL properties such as the spreadsheet's title, locale, time zone, or auto-recalculation settings."
submit: Ejecutar
result: notice
fields:
  - key: fields
    label: "Fields"
    type: text
    required: true
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: responseIncludeGridData
    label: "Response Include Grid Data"
    type: toggle
  - key: includeSpreadsheetInResponse
    label: "Include Spreadsheet In Response"
    type: toggle
```
