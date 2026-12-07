---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_FIND_WORKSHEET_BY_TITLE"
toolkit: "googlesheets"
nombre: "Find worksheet by title (deprecated)"
familia: "Hojas"
tipo: "lectura"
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
  - "Find worksheet by title (deprecated)"
---

# Find worksheet by title (deprecated)

Tool `GOOGLESHEETS_FIND_WORKSHEET_BY_TITLE` · lectura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit#gid=0","found":true,"sheet_data":{"properties

## Formulario

```composio
type: form
tool: GOOGLESHEETS_FIND_WORKSHEET_BY_TITLE
label: "Find worksheet by title (deprecated)"
description: "DEPRECATED: Finds a worksheet by its case-sensitive title within a Google Spreadsheet, after trimming input whitespace and decoding Unicode escapes."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: worksheet_title
    label: "Worksheet Title"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_FIND_WORKSHEET_BY_TITLE
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  worksheet_title: "Hoja 1"
```
