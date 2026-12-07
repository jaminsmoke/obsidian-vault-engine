---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_UPDATE_DIMENSION_PROPERTIES"
toolkit: "googlesheets"
nombre: "Update dimension properties (hide/unhide & resize)"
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
aliases:
  - "Update dimension properties (hide/unhide & resize)"
---

# Update dimension properties (hide/unhide & resize)

Tool `GOOGLESHEETS_UPDATE_DIMENSION_PROPERTIES` · escritura · Dimensiones.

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
tool: GOOGLESHEETS_UPDATE_DIMENSION_PROPERTIES
label: "Update dimension properties (hide/unhide & resize)"
description: "Tool to hide/unhide rows or columns and set row heights or column widths."
submit: Ejecutar
result: notice
fields:
  - key: dimension
    label: "Dimension"
    type: select
    options:
      - ROWS
      - COLUMNS
    required: true
  - key: end_index
    label: "End Index"
    type: number
    required: true
  - key: start_index
    label: "Start Index"
    type: number
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: sheet_id
    label: "Sheet Id"
    type: number
  - key: pixel_size
    label: "Pixel Size"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_UPDATE_DIMENSION_PROPERTIES
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_id: 0
  dimension: "COLUMNS"
  start_index: 0
  end_index: 1
  pixel_size: 120
```
