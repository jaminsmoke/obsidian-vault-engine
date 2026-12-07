---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_EDIT_FILE"
toolkit: "googledrive"
nombre: "Edit file"
familia: "Archivos"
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
  - "Edit file"
---

# Edit file

Tool `GOOGLEDRIVE_EDIT_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_EDIT_FILE
label: "Edit file"
description: "Replaces the entire content of an existing Google Drive binary file with UTF-8 text while retaining its file ID."
submit: Ejecutar
result: notice
fields:
  - key: content
    label: "Content"
    type: textarea
    required: true
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: mime_type
    label: "Mime Type"
    type: text
    default: "text/plain"
```
