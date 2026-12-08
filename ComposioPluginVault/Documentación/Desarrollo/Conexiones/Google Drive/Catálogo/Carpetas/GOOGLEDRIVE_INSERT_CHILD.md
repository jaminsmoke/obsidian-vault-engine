---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_INSERT_CHILD"
toolkit: "googledrive"
nombre: "Insert child into folder (v2)"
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
  - "Insert child into folder (v2)"
---

# Insert child into folder (v2)

Tool `GOOGLEDRIVE_INSERT_CHILD` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. API v2 heredada; sigue funcionando aunque la v3 usa `parents`.

> [!note] Respuesta verificada
> {"childLink":"https://www.googleapis.com/drive/v2/files/<file_id>","display_url":"https://drive.google.com/file/d/<file_id>/view","id":"1KcfpUTg1NEhZbXc

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_INSERT_CHILD
label: "Insert child into folder (v2)"
description: "Tool to insert a file into a folder using Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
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
tool: GOOGLEDRIVE_INSERT_CHILD
label: "Ejecutar"
args:
  folderId: "<folder_id>"
  id: "<folder_id>"
```
