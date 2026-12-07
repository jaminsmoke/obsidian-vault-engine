---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_UPSERT_ROWS"
toolkit: "googlesheets"
nombre: "Upsert rows (smart update/insert)"
familia: "Datos"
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
  - "Upsert rows (smart update/insert)"
---

# Upsert rows (smart update/insert)

Tool `GOOGLESHEETS_UPSERT_ROWS` · escritura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"columnsAdded":0,"displayUrl":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit#gid=0","rowsInserted":2,"rows

## Formulario

```composio
type: form
tool: GOOGLESHEETS_UPSERT_ROWS
label: "Upsert rows (smart update/insert)"
description: "Upserts rows in a Google Sheet by matching a key column: updates matching rows and appends new ones."
submit: Ejecutar
result: notice
fields:
  - key: sheetName
    label: "Sheet Name"
    type: text
    required: true
  - key: spreadsheetId
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: keyColumn
    label: "Key Column"
    type: text
  - key: strictMode
    label: "Strict Mode"
    type: toggle
    default: true
  - key: tableStart
    label: "Table Start"
    type: text
    default: "A1"
  - key: key_column_index
    label: "Key Column Index"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_UPSERT_ROWS
label: "Ejecutar"
args:
  spreadsheetId: "<spreadsheet_id>"
  sheetName: "<hoja>"
  rows: [["Ana María",31,"Madrid"],["Nueva",22,"Valencia"]]
  keyColumn: "Nombre"
  headers: ["Nombre","Edad","Ciudad"]
```
