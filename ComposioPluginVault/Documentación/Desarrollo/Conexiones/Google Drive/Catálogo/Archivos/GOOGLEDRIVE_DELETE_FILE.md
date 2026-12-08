---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_FILE"
toolkit: "googledrive"
nombre: "Delete file"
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
  - "Delete file"
---

# Delete file

Tool `GOOGLEDRIVE_DELETE_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_FILE
label: "Delete file"
description: "DEPRECATED: Use GOOGLEDRIVE_GOOGLE_DRIVE_DELETE_FOLDER_OR_FILE_ACTION instead."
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
  - key: enforceSingleParent
    label: "Enforce Single Parent"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DELETE_FILE
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
