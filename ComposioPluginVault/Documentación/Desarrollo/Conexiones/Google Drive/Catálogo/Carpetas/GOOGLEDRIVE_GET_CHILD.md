---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_CHILD"
toolkit: "googledrive"
nombre: "Get child reference (v2)"
familia: "Carpetas"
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
  - "Get child reference (v2)"
---

# Get child reference (v2)

Tool `GOOGLEDRIVE_GET_CHILD` · lectura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"childLink":"https://www.googleapis.com/drive/v2/files/<file_id>","display_url":"https://drive.google.com/file/d/<file_id>/view","id":"1z0tXzWr9c0oG4RP

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_CHILD
label: "Get child reference (v2)"
description: "Tool to get a specific child reference for a folder using Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: childId
    label: "Child Id"
    type: text
    required: true
  - key: folderId
    label: "Folder Id"
    type: text
    required: true
  - key: alt
    label: "AltEnum"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvEnum"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_CHILD
label: "Ejecutar"
args:
  folderId: "<folder_id>"
  childId: "<file_id>"
```
