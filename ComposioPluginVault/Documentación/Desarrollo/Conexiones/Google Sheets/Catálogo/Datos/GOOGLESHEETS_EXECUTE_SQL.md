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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
