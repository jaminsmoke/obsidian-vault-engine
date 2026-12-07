---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_RESUMABLE_UPLOAD"
toolkit: "googledrive"
nombre: "Resumable upload"
familia: "Otros"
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
  - "Resumable upload"
---

# Resumable upload

Tool `GOOGLEDRIVE_RESUMABLE_UPLOAD` · escritura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Igual que `UPLOAD_FILE`: sin `s3key` no hay fichero que subir.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_RESUMABLE_UPLOAD
label: "Resumable upload"
description: "Upload a file to Google Drive using a resumable session, creating a new file or updating an existing file by ID."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
  - key: chunkSize
    label: "Chunk Size"
    type: number
    default: 262144
  - key: folder_to_upload_to
    label: "Folder To Upload To"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_RESUMABLE_UPLOAD
label: "Ejecutar"
args:
  file_to_upload: {"name":"prueba.txt","mimetype":"text/plain","s3key":"<s3key>"}
```
