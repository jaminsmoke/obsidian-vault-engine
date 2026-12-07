---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DOWNLOAD_FILE_REVISION"
toolkit: "googledrive"
nombre: "Download file revision"
familia: "Revisiones"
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
aliases:
  - "Download file revision"
---

# Download file revision

Tool `GOOGLEDRIVE_DOWNLOAD_FILE_REVISION` · lectura · Revisiones.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"file":{"mimetype":"text/plain","name":"file-<file_id>-revision-0ByuwS1LzHumgMzdsYlQxQS9CL3hnQ0dScGc2WHppaUtXZmhrPQ","s3url":"https://temp.4d4f16c61d89ec64e760039c4ec50717.r2.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DOWNLOAD_FILE_REVISION
label: "Download file revision"
description: "Download the stored bytes of one blob-file revision."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: revision_id
    label: "Revision Id"
    type: text
    required: true
  - key: file_name
    label: "File Name"
    type: text
  - key: acknowledge_abuse
    label: "Acknowledge Abuse"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DOWNLOAD_FILE_REVISION
label: "Ejecutar"
args:
  file_id: "<file_id>"
  revision_id: "<file_id>"
```
