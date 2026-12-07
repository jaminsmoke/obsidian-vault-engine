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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra la hoja conectada: la ficha sale del esquema, falta ejecutarla. Los argumentos con arrays u objetos (`values`, `requests`, `dataFilters`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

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
