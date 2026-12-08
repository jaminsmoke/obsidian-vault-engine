---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_FILE_METADATA"
toolkit: "googledrive"
nombre: "Get file metadata"
familia: "Archivos"
tipo: "lectura"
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
  - "Get file metadata"
---

# Get file metadata

Tool `GOOGLEDRIVE_GET_FILE_METADATA` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"<file_id>","link_label":"View File in Google Drive","mimeType":"text/plain","name"

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_FILE_METADATA
label: "Get file metadata"
description: "Gets a Drive file's metadata by ID, optionally returning only the metadata selected by `fields`."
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
  - key: includeLabels
    label: "Include Labels"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: true
  - key: includePermissionsForView
    label: "Include Permissions For View"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_FILE_METADATA
label: "Ejecutar"
args:
  fileId: "<file_id>"
  fields: "id,name,mimeType"
```
