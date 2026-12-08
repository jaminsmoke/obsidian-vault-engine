---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_PARENT"
toolkit: "googledrive"
nombre: "Get parent reference (v2)"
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
  - "Get parent reference (v2)"
---

# Get parent reference (v2)

Tool `GOOGLEDRIVE_GET_PARENT` · lectura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"<file_id>","isRoot":false,"kind":"drive#parentReference","link_label":"View File i

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_PARENT
label: "Get parent reference (v2)"
description: "Tool to get a specific parent reference for a file using Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: parentId
    label: "Parent Id"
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
tool: GOOGLEDRIVE_GET_PARENT
label: "Ejecutar"
args:
  fileId: "<file_id>"
  parentId: "<file_id>"
```
