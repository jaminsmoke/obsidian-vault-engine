---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GOOGLE_DRIVE_DELETE_FOLDER_OR_FILE_ACTION"
toolkit: "googledrive"
nombre: "Delete folder or file"
familia: "Carpetas"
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
  - "Delete folder or file"
---

# Delete folder or file

Tool `GOOGLEDRIVE_GOOGLE_DRIVE_DELETE_FOLDER_OR_FILE_ACTION` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","link_label":"View File in Google Drive"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GOOGLE_DRIVE_DELETE_FOLDER_OR_FILE_ACTION
label: "Delete folder or file"
description: "Tool to delete a file or folder in Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GOOGLE_DRIVE_DELETE_FOLDER_OR_FILE_ACTION
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
