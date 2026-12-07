---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPLOAD_UPDATE_FILE"
toolkit: "googledrive"
nombre: "Upload/update file content"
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
  - "Upload/update file content"
---

# Upload/update file content

Tool `GOOGLEDRIVE_UPLOAD_UPDATE_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Igual que `UPLOAD_FILE`: necesita un `s3key` previo.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPLOAD_UPDATE_FILE
label: "Upload/update file content"
description: "Tool to update file content in Google Drive by uploading new binary content."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: addParents
    label: "Add Parents"
    type: text
  - key: uploadType
    label: "Upload Type"
    type: text
    default: "media"
  - key: ocrLanguage
    label: "Ocr Language"
    type: text
  - key: removeParents
    label: "Remove Parents"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPLOAD_UPDATE_FILE
label: "Ejecutar"
args:
  fileId: "<file_id>"
  file_to_upload: {"name":"prueba.txt","mimetype":"text/plain","s3key":"<s3key>"}
```
