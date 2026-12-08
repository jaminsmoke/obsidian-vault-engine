---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_FILE"
toolkit: "googledrive"
nombre: "Create file or folder"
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
  - "Create file or folder"
---

# Create file or folder

Tool `GOOGLEDRIVE_CREATE_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Crea el archivo vacío en la carpeta indicada en `parents`.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view","id":"<file_id>","kind":"drive#file","link_label":"View File in Google Drive","mimeType"

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_FILE
label: "Create file or folder"
description: "Creates a new file or folder in Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
  - key: fields
    label: "Fields"
    type: text
  - key: starred
    label: "Starred"
    type: toggle
  - key: mimeType
    label: "MimeType"
    type: select
    options:
      - application/vnd.google-apps.folder
      - application/vnd.google-apps.document
      - application/vnd.google-apps.spreadsheet
      - application/vnd.google-apps.presentation
      - application/vnd.google-apps.drawing
      - application/vnd.google-apps.form
      - application/vnd.google-apps.script
      - application/vnd.google-apps.shortcut
      - application/vnd.google-apps.site
      - application/vnd.google-apps.map
      - application/vnd.google-apps.jam
      - application/pdf
      - application/vnd.openxmlformats-officedocument.wordprocessingml.document
      - application/vnd.oasis.opendocument.text
      - application/rtf
      - text/plain
      - text/html
      - text/markdown
      - application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
      - application/vnd.oasis.opendocument.spreadsheet
      - text/csv
      - text/tab-separated-values
      - application/vnd.openxmlformats-officedocument.presentationml.presentation
      - application/vnd.oasis.opendocument.presentation
      - image/jpeg
      - image/png
      - image/gif
      - image/bmp
      - image/webp
      - image/svg+xml
      - image/tiff
      - video/mp4
      - video/x-msvideo
      - video/quicktime
      - video/x-ms-wmv
      - video/webm
      - audio/mpeg
      - audio/wav
      - audio/ogg
      - application/zip
      - application/vnd.rar
      - application/x-tar
      - application/gzip
      - application/x-7z-compressed
      - application/json
      - application/xml
      - application/x-yaml
      - application/epub+zip
      - application/octet-stream
  - key: description
    label: "Description"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_FILE
label: "Ejecutar"
args:
  name: "prueba-vacia.txt"
  parents: "<folder_id>"
```
