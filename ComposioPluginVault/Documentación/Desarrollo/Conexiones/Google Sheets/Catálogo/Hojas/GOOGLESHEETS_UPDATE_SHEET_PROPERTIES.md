---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_UPDATE_SHEET_PROPERTIES"
toolkit: "googlesheets"
nombre: "Update sheet properties"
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
estado: "completado"
aliases:
  - "Update sheet properties"
---

# Update sheet properties

Tool `GOOGLESHEETS_UPDATE_SHEET_PROPERTIES` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"commentUpdateState":"NO_UPDATES_REQUESTED","display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit",

## Formulario

```composio
type: form
tool: GOOGLESHEETS_UPDATE_SHEET_PROPERTIES
label: "Update sheet properties"
description: "Tool to update properties of a sheet (worksheet) within a Google Spreadsheet, such as its title, index, visibility, tab color, or grid properties."
submit: Ejecutar
result: notice
fields:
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

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_UPDATE_SHEET_PROPERTIES
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  updateSheetProperties: {"properties":{"sheetId":1940626275,"title":"Prueba renombrada"},"fields":"title"}
```
