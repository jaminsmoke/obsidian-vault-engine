---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_QUERY_TABLE"
toolkit: "googlesheets"
nombre: "Query spreadsheet table"
familia: "Datos"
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
  - "Query spreadsheet table"
---

# Query spreadsheet table

Tool `GOOGLESHEETS_QUERY_TABLE` · lectura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU/edit","rows":[{"_row":2,"ciudad":"Sevilla","edad":

## Formulario

```composio
type: form
tool: GOOGLESHEETS_QUERY_TABLE
label: "Query spreadsheet table"
description: "Executes SQL-like SELECT queries against detected tables in a native Google spreadsheet, with filtering, sorting, and limits."
submit: Ejecutar
result: notice
fields:
  - key: sql
    label: "Sql"
    type: text
    required: true
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: include_formulas
    label: "Include Formulas"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_QUERY_TABLE
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sql: "SELECT * FROM `Hoja 1` LIMIT 2"
```
