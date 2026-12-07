---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_MOVE_FILE"
toolkit: "googledrive"
nombre: "Move file"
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
  - "Move file"
---

# Move file

Tool `GOOGLEDRIVE_MOVE_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_MOVE_FILE
label: "Move file"
description: "Moves a file to another Google Drive folder."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: add_parents
    label: "Add Parents"
    type: text
  - key: ocr_language
    label: "Ocr Language"
    type: text
  - key: include_labels
    label: "Include Labels"
    type: text
  - key: remove_parents
    label: "Remove Parents"
    type: text
  - key: supports_all_drives
    label: "Supports All Drives"
    type: toggle
```
