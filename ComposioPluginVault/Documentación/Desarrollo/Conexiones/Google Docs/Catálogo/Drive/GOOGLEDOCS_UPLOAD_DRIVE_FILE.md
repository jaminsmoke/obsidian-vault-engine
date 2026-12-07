---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_UPLOAD_DRIVE_FILE"
toolkit: "googledocs"
nombre: "Upload drive file"
familia: "Drive"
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
  - "Upload drive file"
---

# Upload drive file

Tool `GOOGLEDOCS_UPLOAD_DRIVE_FILE` · escritura · Drive.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el documento conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

## Formulario

```composio
type: form
tool: GOOGLEDOCS_UPLOAD_DRIVE_FILE
label: "Upload drive file"
description: "Upload a file of 5 MiB or less to Google Drive using multipart upload."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
  - key: fields
    label: "Fields"
    type: text
    default: "id,name,mimeType,description,parents,size,createdTime,modifiedTime,webViewLink"
  - key: mime_type
    label: "Mime Type"
    type: text
  - key: description
    label: "Description"
    type: textarea
  - key: parent_folder_id
    label: "Parent Folder Id"
    type: text
  - key: supports_all_drives
    label: "Supports All Drives"
    type: toggle
    default: "true"
```
