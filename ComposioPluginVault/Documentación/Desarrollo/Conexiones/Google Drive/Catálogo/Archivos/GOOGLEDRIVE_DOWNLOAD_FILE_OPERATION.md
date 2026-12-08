---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DOWNLOAD_FILE_OPERATION"
toolkit: "googledrive"
nombre: "Download file via operation"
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
  - "Download file via operation"
---

# Download file via operation

Tool `GOOGLEDRIVE_DOWNLOAD_FILE_OPERATION` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","done":true,"link_label":"View File in Google Drive","metadata":{"@type":"type.googleapis.com/google.apps.drive.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DOWNLOAD_FILE_OPERATION
label: "Download file via operation"
description: "Starts a long-running operation to download a Drive file, including Google Vids files, or export supported Google Workspace documents."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: mime_type
    label: "Mime Type"
    type: text
  - key: revision_id
    label: "Revision Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DOWNLOAD_FILE_OPERATION
label: "Ejecutar"
args:
  file_id: "<file_id>"
```
