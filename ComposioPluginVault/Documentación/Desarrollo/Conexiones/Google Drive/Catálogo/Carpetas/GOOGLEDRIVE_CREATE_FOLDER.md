---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_FOLDER"
toolkit: "googledrive"
nombre: "Create a folder"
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
  - "Create a folder"
---

# Create a folder

Tool `GOOGLEDRIVE_CREATE_FOLDER` · escritura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/drive/folders/<file_id>","id":"<file_id>","kind":"drive#file","link_label":"View Folder in Google Drive","mimeT

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_FOLDER
label: "Create a folder"
description: "Creates a Google Drive folder, optionally inside an existing parent specified by ID or exact name."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: parent_id
    label: "Parent Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_FOLDER
label: "Ejecutar"
args:
  name: "Prueba Composio — Subcarpeta"
  parent_id: "<folder_id>"
```
