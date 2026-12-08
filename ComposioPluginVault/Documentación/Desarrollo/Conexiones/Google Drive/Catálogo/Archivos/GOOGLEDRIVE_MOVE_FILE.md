---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_MOVE_FILE"
toolkit: "googledrive"
nombre: "Move file"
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
  - "Move file"
---

# Move file

Tool `GOOGLEDRIVE_MOVE_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"createdTime":"2026-12-07T18:51:37.555Z","display_url":"https://drive.google.com/file/d/<file_id>/view?usp=drivesdk","id":"<file_id>","link_label":"Vie

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_MOVE_FILE
label: "Move file"
description: "Moves a file to another Google Drive folder."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: add_parents
    label: "Add Parents"
    type: text
  - key: ocr_language
    label: "Ocr Language"
    type: text
  - key: include_labels
    label: "Include Labels"
    type: text
  - key: remove_parents
    label: "Remove Parents"
    type: text
  - key: supports_all_drives
    label: "Supports All Drives"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_MOVE_FILE
label: "Ejecutar"
args:
  file_id: "<file_id>"
  add_parents: "<file_id>"
```
