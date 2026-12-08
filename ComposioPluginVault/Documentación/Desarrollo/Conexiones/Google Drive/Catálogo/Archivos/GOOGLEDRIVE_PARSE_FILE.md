---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_PARSE_FILE"
toolkit: "googledrive"
nombre: "Export or download a file"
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
  - "Export or download a file"
---

# Export or download a file

Tool `GOOGLEDRIVE_PARSE_FILE` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view?usp=drivesdk","file":{"mimetype":"text/plain","name":"prueba.txt","s3url":"https://temp.4d4f16c61d89ec64e760039c4

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_PARSE_FILE
label: "Export or download a file"
description: "DEPRECATED: Exports Google Workspace files (max 10MB) to a specified format using `mime_type`, or downloads other file types; use `GOOGLEDRIVE_DOWNLOAD_FILE` instead."
submit: Ejecutar
result: notice
fields:
  - key: file_id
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
      - video/mp4
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_PARSE_FILE
label: "Ejecutar"
args:
  file_id: "<file_id>"
```
