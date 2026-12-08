---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_EXPORT_GOOGLE_WORKSPACE_FILE"
toolkit: "googledrive"
nombre: "Export google workspace file"
familia: "Exportación"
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
  - "Export google workspace file"
---

# Export google workspace file

Tool `GOOGLEDRIVE_EXPORT_GOOGLE_WORKSPACE_FILE` · lectura · Exportación.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Exporta Docs, Sheets y Slides a PDF, Office o texto.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","export_mime_type":"application/pdf","file":{"mimetype":"application/pdf","name":"prueba-doc.pdf","s3

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_EXPORT_GOOGLE_WORKSPACE_FILE
label: "Export google workspace file"
description: "Exports a Google Workspace document to the requested MIME type and returns exported file content."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: mimeType
    label: "Mime Type"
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
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_EXPORT_GOOGLE_WORKSPACE_FILE
label: "Ejecutar"
args:
  fileId: "<file_id>"
  mimeType: "application/pdf"
```
