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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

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
