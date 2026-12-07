---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPLOAD_FILE"
toolkit: "googledrive"
nombre: "Upload file"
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
  - "Upload file"
---

# Upload file

Tool `GOOGLEDRIVE_UPLOAD_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: `file_to_upload` exige un `s3key` de otra tool; Drive solo devuelve una URL firmada.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPLOAD_FILE
label: "Upload file"
description: "Upload a new file to Google Drive, optionally placing it in a specified folder."
submit: Ejecutar
result: notice
fields:
  - key: folder_to_upload_to
    label: "Folder To Upload To"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPLOAD_FILE
label: "Ejecutar"
args:
  file_to_upload: {"name":"prueba.txt","mimetype":"text/plain","s3key":"<s3key>"}
```
