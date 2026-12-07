---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_CHILDREN_V2"
toolkit: "googledrive"
nombre: "List folder children (v2)"
familia: "Carpetas"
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
  - "List folder children (v2)"
---

# List folder children (v2)

Tool `GOOGLEDRIVE_LIST_CHILDREN_V2` · lectura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_CHILDREN_V2
label: "List folder children (v2)"
description: "Lists a page of child references for a folder using Google Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: folderId
    label: "Folder Id"
    type: text
    required: true
  - key: q
    label: "Q"
    type: text
  - key: alt
    label: "AltEnum"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvEnum"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
```
