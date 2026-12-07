---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_COMMENTS"
toolkit: "googledrive"
nombre: "List comments"
familia: "Comentarios"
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
  - "List comments"
---

# List comments

Tool `GOOGLEDRIVE_LIST_COMMENTS` · lectura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_COMMENTS
label: "List comments"
description: "Lists comments on a Google Drive file, with pagination, an option to include deleted comments, and a minimum modification-time filter."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
    default: "*"
  - key: pageSize
    label: "Page Size"
    type: number
    default: 20
  - key: pageToken
    label: "Page Token"
    type: text
  - key: includeDeleted
    label: "Include Deleted"
    type: toggle
    default: false
  - key: startModifiedTime
    label: "Start Modified Time"
    type: text
```
