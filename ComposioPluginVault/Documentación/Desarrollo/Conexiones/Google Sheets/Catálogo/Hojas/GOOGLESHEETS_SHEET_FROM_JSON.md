---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_SHEET_FROM_JSON"
toolkit: "googlesheets"
nombre: "Create sheet from json"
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
  - "Create sheet from json"
---

# Create sheet from json

Tool `GOOGLESHEETS_SHEET_FROM_JSON` · escritura · Hojas.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1_UP_Ss-GBuG69TT_JzVpUKhWRaT3fuFsVHOvXoaVAJI/edit","spreadsheetId":"1_UP_Ss-GBuG69TT_JzVpUKhWRa

## Formulario

```composio
type: form
tool: GOOGLESHEETS_SHEET_FROM_JSON
label: "Create sheet from json"
description: "DEPRECATED: Creates a new Google Spreadsheet and populates its first worksheet from JSON rows; an empty list creates an empty worksheet."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
  - key: sheet_name
    label: "Sheet Name"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_SHEET_FROM_JSON
label: "Ejecutar"
args:
  title: "Prueba Composio — JSON"
  sheet_name: "<hoja>"
  sheet_json: [{"a":1,"b":2}]
```
