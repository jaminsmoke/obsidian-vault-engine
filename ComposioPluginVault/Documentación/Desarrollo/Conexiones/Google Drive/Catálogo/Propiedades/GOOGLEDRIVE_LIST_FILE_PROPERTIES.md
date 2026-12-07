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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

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
