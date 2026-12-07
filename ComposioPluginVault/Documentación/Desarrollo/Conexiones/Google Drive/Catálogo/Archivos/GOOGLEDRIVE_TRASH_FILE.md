---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_TRASH_FILE"
toolkit: "googledrive"
nombre: "Trash file"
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
  - "Trash file"
---

# Trash file

Tool `GOOGLEDRIVE_TRASH_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_TRASH_FILE
label: "Trash file"
description: "Tool to move a file or folder to trash (soft delete)."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: true
```
