---
tags:
  - composio
  - google-sheets-tool
slug: "GOOGLESHEETS_GET_DRIVE_FILE_METADATA"
toolkit: "googlesheets"
nombre: "Get drive file metadata"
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
  - "Get drive file metadata"
---

# Get drive file metadata

Tool `GOOGLESHEETS_GET_DRIVE_FILE_METADATA` · lectura · Drive.

Parte de [[Google Sheets]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una hoja de prueba con datos el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> {"id":"1OHepQC2puKzeQ6u0UuFqv7496XM8va-nx-ahEGLeTkU","kind":"drive#file","mimeType":"application/vnd.google-apps.spreadsheet","name":"Prueba Composio 

## Formulario

```composio
type: form
tool: GOOGLESHEETS_GET_DRIVE_FILE_METADATA
label: "Get drive file metadata"
description: "Get JSON metadata for one Drive file without downloading its content."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
  - key: includeLabels
    label: "Include Labels"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: true
  - key: includePermissionsForView
    label: "Include Permissions For View"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLESHEETS_GET_DRIVE_FILE_METADATA
label: "Ejecutar"
args:
  fileId: "<spreadsheet_id>"
```
