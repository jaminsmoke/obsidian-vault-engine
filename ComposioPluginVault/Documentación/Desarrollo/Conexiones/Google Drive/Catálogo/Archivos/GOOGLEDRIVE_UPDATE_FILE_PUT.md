---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_FILE_PUT"
toolkit: "googledrive"
nombre: "Update file (metadata)"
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
  - "Update file (metadata)"
---

# Update file (metadata)

Tool `GOOGLEDRIVE_UPDATE_FILE_PUT` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"<file_id>","kind":"drive#file","link_label":"View File in Google Drive","mimeType"

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_FILE_PUT
label: "Update file (metadata)"
description: "Updates file metadata."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: name
    label: "Name"
    type: text
  - key: starred
    label: "Starred"
    type: toggle
  - key: mime_type
    label: "Mime Type"
    type: text
  - key: add_parents
    label: "Add Parents"
    type: text
  - key: description
    label: "Description"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_FILE_PUT
label: "Ejecutar"
args:
  fileId: "<file_id>"
  name: "prueba-renombrada.txt"
```
