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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"<file_id>","kind":"drive#file","link_label":"View File in Google Drive","mimeType"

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_TRASH_FILE
label: "Ejecutar"
args:
  file_id: "<file_id>"
```
