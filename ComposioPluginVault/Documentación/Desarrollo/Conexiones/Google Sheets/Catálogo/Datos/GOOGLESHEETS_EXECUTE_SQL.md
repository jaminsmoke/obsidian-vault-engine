---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_EXECUTE_SQL"
toolkit: "googlesheets"
nombre: "Execute sql on spreadsheet"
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
verificado: true
aliases:
  - "Execute sql on spreadsheet"
---

# Execute sql on spreadsheet

Tool `GOOGLESHEETS_EXECUTE_SQL` · escritura · Datos.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"affected_rows":1,"data":[{"_row":2,"ciudad":"Sevilla","edad":25,"nombre":"Luis"}],"display_url":"https://docs.google.com/spreadsheets/d/1OHepQC2puKz

## Formulario

```composio
type: form
tool: GOOGLESHEETS_EXECUTE_SQL
label: "Execute sql on spreadsheet"
description: "Deprecated SQL facade for selecting, inserting, updating, and deleting data in automatically detected spreadsheet tables, including limited WITH queries; discovery reads at most 10,000 rows per sheet."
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
  - key: dry_run
    label: "Dry Run"
    type: toggle
    default: false
  - key: delete_method
    label: "Delete Method"
    type: select
    options:
      - clear
      - remove_rows
    default: "clear"
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_EXECUTE_SQL
label: "Ejecutar"
args:
  spreadsheet_id: "<spreadsheet_id>"
  sql: "SELECT * FROM `Hoja 1` LIMIT 2"
  dry_run: true
```
