---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_FILE_PROPERTIES"
toolkit: "googledrive"
nombre: "List properties (v2 api)"
familia: "Propiedades"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List properties (v2 api)"
---

# List properties (v2 api)

Tool `GOOGLEDRIVE_LIST_FILE_PROPERTIES` · lectura · Propiedades.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","etag":"\"<file_id>\"","items":[{"etag":"\"YKw69UVQgUqCKOpTVHF5a1d3z30\"","key":"prueba","kind

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_FILE_PROPERTIES
label: "List properties (v2 api)"
description: "Tool to list a file's properties in Google Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: alt
    label: "AltFormat"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvFormat"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
  - key: callback
    label: "Callback"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_FILE_PROPERTIES
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
