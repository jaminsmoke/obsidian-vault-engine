---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_FILES"
toolkit: "googledrive"
nombre: "List files and folders (deprecated)"
familia: "Archivos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List files and folders (deprecated)"
---

# List files and folders (deprecated)

Tool `GOOGLEDRIVE_LIST_FILES` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"files":[{"display_url":"https://docs.google.com/presentation/d/<file_id>/edit","id":"<file_id>","kind":"drive#file","link_label"

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_FILES
label: "List files and folders (deprecated)"
description: "Lists and searches Google Drive files and folders using filters such as a folder, search query, or drive selection."
submit: Ejecutar
result: notice
fields:
  - key: q
    label: "Q"
    type: text
  - key: fields
    label: "Fields"
    type: text
  - key: spaces
    label: "Spaces"
    type: text
  - key: corpora
    label: "Corpora"
    type: text
  - key: driveId
    label: "Drive Id"
    type: text
  - key: orderBy
    label: "Order By"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_FILES
label: "Ejecutar"
args:
  q: "'<file_id>' in parents and trashed = false"
  pageSize: 20
```
