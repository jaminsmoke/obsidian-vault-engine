---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_SPREADSHEET"
toolkit: "googledrive"
nombre: "Get spreadsheet"
familia: "Hojas de cálculo"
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
estado: "parcial"
aliases:
  - "Get spreadsheet"
---

# Get spreadsheet

Tool `GOOGLEDRIVE_GET_SPREADSHEET` · lectura · Hojas de cálculo.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_SPREADSHEET
label: "Get spreadsheet"
description: "Retrieve a Google Spreadsheet's structure, metadata, and selected grid data."
submit: Ejecutar
result: notice
fields:
  - key: spreadsheet_id
    label: "Spreadsheet Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
  - key: include_grid_data
    label: "Include Grid Data"
    type: toggle
    default: false
  - key: exclude_tables_in_banded_ranges
    label: "Exclude Tables In Banded Ranges"
    type: toggle
    default: false
```
