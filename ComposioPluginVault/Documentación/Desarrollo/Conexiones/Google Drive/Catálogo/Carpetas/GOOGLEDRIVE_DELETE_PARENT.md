---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_PARENT"
toolkit: "googledrive"
nombre: "Delete parent (v2)"
familia: "Carpetas"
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
  - "Delete parent (v2)"
---

# Delete parent (v2)

Tool `GOOGLEDRIVE_DELETE_PARENT` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","link_label":"View File in Google Drive"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_PARENT
label: "Delete parent (v2)"
description: "Tool to remove a parent from a file using Google Drive API v2."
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
tool: GOOGLEDRIVE_DELETE_PARENT
label: "Ejecutar"
args:
  fileId: "<file_id>"
  parentId: "<file_id>"
```
