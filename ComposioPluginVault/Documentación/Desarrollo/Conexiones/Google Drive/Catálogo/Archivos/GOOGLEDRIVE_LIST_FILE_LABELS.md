---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_FILE_LABELS"
toolkit: "googledrive"
nombre: "List file labels"
familia: "Archivos"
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
  - "List file labels"
---

# List file labels

Tool `GOOGLEDRIVE_LIST_FILE_LABELS` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_FILE_LABELS
label: "List file labels"
description: "Lists labels applied to a Google Drive file, including label IDs and applied field IDs."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: page_token
    label: "Page Token"
    type: text
  - key: max_results
    label: "Max Results"
    type: number
```
