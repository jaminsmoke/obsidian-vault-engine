---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_GET_DOCS_DRIVE_FILE_METADATA"
toolkit: "googledocs"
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

Tool `GOOGLEDOCS_GET_DOCS_DRIVE_FILE_METADATA` · lectura · Drive.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Devolución directa de la API; los argumentos estructurados van en el formulario solo si son simples.

> [!note] Respuesta verificada
> "createdTime":"2026-12-07T18:30:58.427Z","id":"1YtLrJrvUzObc7W0A71VgiARiKyb6-yAUOtSwYb7uFJc","mimeType":"application/vnd.google-apps.document","modifi

## Formulario

```composio
type: form
tool: GOOGLEDOCS_GET_DOCS_DRIVE_FILE_METADATA
label: "Get drive file metadata"
description: "Get selected metadata fields for one Google Drive file by ID."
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
    default: "id,name,mimeType,description,createdTime,modifiedTime,parents,size,webViewLink"
  - key: includeLabels
    label: "Include Labels"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
    default: "true"
  - key: includePermissionsForView
    label: "Include Permissions For View"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_GET_DOCS_DRIVE_FILE_METADATA
label: "Ejecutar"
args:
  fileId: "<document_id>"
```
