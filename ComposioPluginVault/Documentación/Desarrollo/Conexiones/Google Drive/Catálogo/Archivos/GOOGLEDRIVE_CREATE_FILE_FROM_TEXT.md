---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_FILE_FROM_TEXT"
toolkit: "googledrive"
nombre: "Create a file from text"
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
estado: "parcial"
aliases:
  - "Create a file from text"
---

# Create a file from text

Tool `GOOGLEDRIVE_CREATE_FILE_FROM_TEXT` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_FILE_FROM_TEXT
label: "Create a file from text"
description: "Creates a Google Drive file from text, with support for Google Workspace formats and an optional parent folder."
submit: Ejecutar
result: notice
fields:
  - key: file_name
    label: "File Name"
    type: text
    required: true
  - key: text_content
    label: "Text Content"
    type: textarea
    required: true
  - key: mime_type
    label: "Mime Type"
    type: text
    default: "text/plain"
  - key: parent_id
    label: "Parent Id"
    type: text
```
