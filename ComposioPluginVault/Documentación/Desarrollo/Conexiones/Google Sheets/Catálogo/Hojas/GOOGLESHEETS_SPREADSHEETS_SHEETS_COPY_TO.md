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
estado: "completado"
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
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1_UP_Ss-GBuG69TT_JzVpUKhWRaT3fuFsVHOvXoaVAJI/edit#gid=23734967","gridProperties":{"columnCount"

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

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SPREADSHEETS_SHEETS_COPY_TO
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sheet_id: 0
  destination_spreadsheet_id: "<spreadsheet_id>"
```
