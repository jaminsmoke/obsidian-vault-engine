---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_EDIT_FILE"
toolkit: "googledrive"
nombre: "Edit file"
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
  - "Edit file"
---

# Edit file

Tool `GOOGLEDRIVE_EDIT_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Solo archivos binarios; un Doc nativo devuelve error y hay que editarlo con la API de Docs.

> [!note] Respuesta verificada
> Cannot edit Google Workspace file 'prueba-doc' (type: Google Document). This action only supports files with binary content (text files, PDFs, images, etc.). To edit Google Docs, use the Google Docs API. To edit Google Sheets, use the Google Sheets API. To edit Google Slides, use the Google Slides API.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_EDIT_FILE
label: "Edit file"
description: "Replaces the entire content of an existing Google Drive binary file with UTF-8 text while retaining its file ID."
submit: Ejecutar
result: notice
fields:
  - key: content
    label: "Content"
    type: textarea
    required: true
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: mime_type
    label: "Mime Type"
    type: text
    default: "text/plain"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_EDIT_FILE
label: "Ejecutar"
args:
  file_id: "<file_id>"
  content: "No debería funcionar en un Doc nativo."
```
