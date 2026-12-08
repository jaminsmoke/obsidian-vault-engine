---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_COPY_FILE"
toolkit: "googledrive"
nombre: "Copy file (deprecated)"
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
  - "Copy file (deprecated)"
---

# Copy file (deprecated)

Tool `GOOGLEDRIVE_COPY_FILE` · escritura · Archivos.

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
tool: GOOGLEDRIVE_COPY_FILE
label: "Copy file (deprecated)"
description: "DEPRECATED: Use GOOGLEDRIVE_COPY_FILE_ADVANCED instead."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: new_title
    label: "New Title"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_COPY_FILE
label: "Ejecutar"
args:
  file_id: "<file_id>"
  name: "prueba-copia.txt"
```
