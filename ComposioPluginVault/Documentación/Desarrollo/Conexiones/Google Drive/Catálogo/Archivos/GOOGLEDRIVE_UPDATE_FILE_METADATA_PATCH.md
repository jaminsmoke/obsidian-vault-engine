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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Renombrar un archivo se hace con `title`.

> [!note] Respuesta verificada
> {"alternateLink":"https://drive.google.com/file/d/<file_id>/view?usp=drivesdk","appDataContents":false,"capabilities":{"canCopy":true,"canEdit":true},"copyRequiresWriterPermiss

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_FILE_METADATA_PATCH
label: "Ejecutar"
args:
  fileId: "<file_id>"
  title: "prueba.txt"
```
