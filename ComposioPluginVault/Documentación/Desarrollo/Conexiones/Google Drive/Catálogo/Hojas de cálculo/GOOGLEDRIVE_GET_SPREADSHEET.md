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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"properties":{"autoRecalc":"ON_CHANGE","defaultFormat":{"backgroundColor":{"blue":1,"green":1,"red":1},"backgroundColorStyle":{"rgbColor":{"blue":1,"green":1,"red":1}},"padding":{"bottom":2,"left":3,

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_SPREADSHEET
label: "Ejecutar"
args:
  spreadsheet_id: "<file_id>"
```
