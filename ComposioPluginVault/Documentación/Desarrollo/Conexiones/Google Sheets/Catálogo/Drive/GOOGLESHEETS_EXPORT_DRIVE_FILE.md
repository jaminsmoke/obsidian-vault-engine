---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_EXPORT_DRIVE_FILE"
toolkit: "googlesheets"
nombre: "Export drive spreadsheet"
familia: "Drive"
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
  - "Export drive spreadsheet"
---

# Export drive spreadsheet

Tool `GOOGLESHEETS_EXPORT_DRIVE_FILE` · lectura · Drive.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"file":{"mimetype":"application/pdf","name":"drive-spreadsheet-1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU.pdf","s3url":"https://temp.4d4f16c61d89ec

## Formulario

```composio
type: form
tool: GOOGLESHEETS_EXPORT_DRIVE_FILE
label: "Export drive spreadsheet"
description: "Export an entire native spreadsheet as XLSX, ODS, PDF, ZIP, CSV, or TSV; use Export Sheet as PDF for print layout and range controls."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: mime_type
    label: "Mime Type"
    type: select
    options:
      - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
      - application/vnd.oasis.opendocument.spreadsheet
      - application/pdf
      - application/zip
      - text/csv
      - text/tab-separated-values
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_EXPORT_DRIVE_FILE
label: "Ejecutar"
args:
  file_id: "<spreadsheet_id>"
  mime_type: "application/pdf"
```
