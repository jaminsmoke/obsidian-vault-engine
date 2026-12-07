---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_CONDITIONAL_FORMAT_RULES"
toolkit: "googlesheets"
nombre: "Get conditional format rules"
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
  - "Get conditional format rules"
---

# Get conditional format rules

Tool `GOOGLESHEETS_GET_CONDITIONAL_FORMAT_RULES` · lectura · Formato.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","sheets":[{"rules":[],"sheet_id":0,"sheet_ti

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_CONDITIONAL_FORMAT_RULES
label: "Get conditional format rules"
description: "List conditional formatting rules for each sheet (or a selected sheet) in a normalized, easy-to-edit form."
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
  - key: sheet_title
    label: "Sheet Title"
    type: text
  - key: exclude_tables_in_banded_ranges
    label: "Exclude Tables In Banded Ranges"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_GET_CONDITIONAL_FORMAT_RULES
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_id: 0
```
