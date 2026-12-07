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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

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
