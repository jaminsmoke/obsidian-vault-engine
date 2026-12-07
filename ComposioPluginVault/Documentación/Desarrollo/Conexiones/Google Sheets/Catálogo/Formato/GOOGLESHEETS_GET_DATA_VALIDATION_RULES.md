---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_DATA_VALIDATION_RULES"
toolkit: "googlesheets"
nombre: "Get data validation rules"
familia: "Formato"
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
  - "Get data validation rules"
---

# Get data validation rules

Tool `GOOGLESHEETS_GET_DATA_VALIDATION_RULES` · lectura · Formato.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"displayUrl":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","rules":[],"spreadsheetId":"1OHepQC2puKzeQ6u0

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_DATA_VALIDATION_RULES
label: "Get data validation rules"
description: "Tool to extract data validation rules from a Google Sheets spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: sheetId
    label: "Sheet Id"
    type: number
  - key: sheetTitle
    label: "Sheet Title"
    type: text
  - key: includeEmpty
    label: "Include Empty"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_GET_DATA_VALIDATION_RULES
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  ranges: ["<hoja>!A1:C3"]
```
