---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_FILE_V2"
toolkit: "googledrive"
nombre: "Get file (v2 api) (deprecated)"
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
  - "Get file (v2 api) (deprecated)"
---

# Get file (v2 api) (deprecated)

Tool `GOOGLEDRIVE_GET_FILE_V2` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"alternateLink":"https://drive.google.com/file/d/<file_id>/view?usp=drivesdk","appDataContents":false,"capabilities":{"canCopy":true,"canEdit":true},"copyRequiresWriterPermiss

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_FILE_V2
label: "Get file (v2 api) (deprecated)"
description: "Retrieves metadata for a Google Drive file by ID using the v2 API, optionally selecting fields for a partial response."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: alt
    label: "AltFormat"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvFormat"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
  - key: callback
    label: "Callback"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_FILE_V2
label: "Ejecutar"
args:
  fileId: "<file_id>"
```
