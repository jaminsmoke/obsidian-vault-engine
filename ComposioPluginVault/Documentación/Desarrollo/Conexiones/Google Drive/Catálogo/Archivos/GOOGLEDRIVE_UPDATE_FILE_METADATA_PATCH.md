---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_FILE_METADATA_PATCH"
toolkit: "googledrive"
nombre: "Update file metadata (patch v2)"
familia: "Archivos"
tipo: "escritura"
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
  - "Update file metadata (patch v2)"
---

# Update file metadata (patch v2)

Tool `GOOGLEDRIVE_UPDATE_FILE_METADATA_PATCH` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_FILE_METADATA_PATCH
label: "Update file metadata (patch v2)"
description: "Tool to update file metadata using the Drive API v2 PATCH method."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: ocr
    label: "Ocr"
    type: toggle
  - key: title
    label: "Title"
    type: text
  - key: pinned
    label: "Pinned"
    type: toggle
  - key: mimeType
    label: "Mime Type"
    type: text
  - key: addParents
    label: "Add Parents"
    type: text
```
