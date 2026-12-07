---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_REVISIONS"
toolkit: "googledrive"
nombre: "List file revisions"
familia: "Revisiones"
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
  - "List file revisions"
---

# List file revisions

Tool `GOOGLEDRIVE_LIST_REVISIONS` · lectura · Revisiones.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_REVISIONS
label: "List file revisions"
description: "Tool to list a file's revision metadata (not content) in Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: pageSize
    label: "Page Size"
    type: number
  - key: pageToken
    label: "Page Token"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
```
