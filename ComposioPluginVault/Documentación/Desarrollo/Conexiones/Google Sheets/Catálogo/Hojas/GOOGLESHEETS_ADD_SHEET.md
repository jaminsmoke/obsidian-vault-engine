---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_ADD_SHEET"
toolkit: "googlesheets"
nombre: "Add sheet to existing spreadsheet"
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
  - "Add sheet to existing spreadsheet"
---

# Add sheet to existing spreadsheet

Tool `GOOGLESHEETS_ADD_SHEET` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_ADD_SHEET
label: "Add sheet to existing spreadsheet"
description: "Add a GRID sheet with rows and columns to an existing spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: title
    label: "Title"
    type: text
  - key: force_unique
    label: "Force Unique"
    type: toggle
    default: true
```
