---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SPREADSHEETS_SHEETS_COPY_TO"
toolkit: "googlesheets"
nombre: "Copy sheet to another spreadsheet"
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
  - "Copy sheet to another spreadsheet"
---

# Copy sheet to another spreadsheet

Tool `GOOGLESHEETS_SPREADSHEETS_SHEETS_COPY_TO` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SPREADSHEETS_SHEETS_COPY_TO
label: "Copy sheet to another spreadsheet"
description: "Tool to copy a single sheet from a spreadsheet to another spreadsheet."
submit: Ejecutar
result: notice
fields:
  - key: sheet_id
    label: "Sheet Id"
    type: number
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: destination_spreadsheet_id
    label: "Destination Spreadsheet Id"
    type: text
    required: true
```
