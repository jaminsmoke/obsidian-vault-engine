---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DOWNLOAD_FILE"
toolkit: "googledrive"
nombre: "Download a file from google drive"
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
  - "Download a file from google drive"
---

# Download a file from google drive

Tool `GOOGLEDRIVE_DOWNLOAD_FILE` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"composio_execution_message":null,"display_url":"https://drive.google.com/file/d/<file_id>/view?usp=drivesdk","downloaded_file_content":{"mimetype":"text/plain","name":"prueba

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DOWNLOAD_FILE
label: "Download a file from google drive"
description: "Downloads a Drive file's content and returns it in `downloaded_file_content`."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: mime_type
    label: "MimeType"
    type: select
    options:
      - application/vnd.openxmlformats-officedocument.wordprocessingml.document
      - application/vnd.oasis.opendocument.text
      - application/rtf
      - application/pdf
      - text/plain
      - application/zip
      - application/epub+zip
      - text/html
      - text/markdown
      - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
      - application/vnd.oasis.opendocument.spreadsheet
      - text/csv
      - text/tab-separated-values
      - application/vnd.openxmlformats-officedocument.presentationml.presentation
      - application/vnd.oasis.opendocument.presentation
      - image/jpeg
      - image/png
      - image/svg+xml
      - application/vnd.google-apps.script+json
      - application/vnd.google-apps.vid
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DOWNLOAD_FILE
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
