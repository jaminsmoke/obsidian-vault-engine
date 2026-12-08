---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_CREATE_SPREADSHEET_ROW"
toolkit: "googlesheets"
nombre: "Create spreadsheet row"
familia: "Dimensiones"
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
  - "Create spreadsheet row"
---

# Create spreadsheet row

Tool `GOOGLESHEETS_CREATE_SPREADSHEET_ROW` · escritura · Dimensiones.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"commentUpdateState":"NO_UPDATES_REQUESTED","composio_execution_message":"Resolved sheet_name 'Hoja 1' to sheet_id 0","display_url":"https://docs.goo

## Formulario

```composio
type: form
tool: GOOGLESHEETS_CREATE_SPREADSHEET_ROW
label: "Create spreadsheet row"
description: "Inserts a new, empty row into a specified sheet of a Google Spreadsheet at a given index, optionally inheriting formatting from the row above."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: sheet_id
    label: "Sheet Id"
    type: number
  - key: sheet_name
    label: "Sheet Name"
    type: text
  - key: insert_index
    label: "Insert Index"
    type: number
    default: 0
  - key: inherit_from_before
    label: "Inherit From Before"
    type: toggle
    default: false
  - key: response_include_grid_data
    label: "Response Include Grid Data"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_CREATE_SPREADSHEET_ROW
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_name: "<hoja>"
  insert_index: 1
```
