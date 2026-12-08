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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. `file` es un `FileUploadable`: se pide la URL a `/files/upload/request` con el **md5** del contenido, se sube y se pasa el `s3key`. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "createdTime":"2026-12-07T18:32:31.988Z","id":"RECURSO_EJEMPLO_22","mimeType":"text/plain","modifiedTime":"2026-12-07T18:32:31.988Z","n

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

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_UPLOAD_DRIVE_FILE
label: "Ejecutar"
args:
  file: {"name":"prueba-composio.txt","mimetype":"text/plain","s3key":"<s3key>"}
```
