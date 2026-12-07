---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_FORMAT_CELL"
toolkit: "googlesheets"
nombre: "Format cell"
familia: "Formato"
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
  - "Format cell"
---

# Format cell

Tool `GOOGLESHEETS_FORMAT_CELL` · escritura · Formato.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_FORMAT_CELL
label: "Format cell"
description: "Formats a specified cell range in a Google Sheets worksheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: red
    label: "Red"
    type: number
    default: 0.9
  - key: blue
    label: "Blue"
    type: number
    default: 0.9
  - key: bold
    label: "Bold"
    type: toggle
    default: false
  - key: green
    label: "Green"
    type: number
    default: 0.9
  - key: range
    label: "Range"
    type: text
```
