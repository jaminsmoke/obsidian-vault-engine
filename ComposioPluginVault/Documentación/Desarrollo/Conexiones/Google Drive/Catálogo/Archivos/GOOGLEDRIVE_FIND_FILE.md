---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_FIND_FILE"
toolkit: "googledrive"
nombre: "Find file"
familia: "Archivos"
tipo: "lectura"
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
  - "Find file"
---

# Find file

Tool `GOOGLEDRIVE_FIND_FILE` · lectura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"composio_execution_message":"Your search text 'prueba' was automatically transformed to use Google Drive query syntax: \"fullText contains '\"prueba\"'\". This searches for the exact phrase across f

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_FIND_FILE
label: "Find file"
description: "The comprehensive Google Drive search tool that handles all file and folder discovery needs."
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
    default: "drive"
  - key: corpora
    label: "Corpora"
    type: select
    options:
      - user
      - drive
      - domain
      - allDrives
    default: "allDrives"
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
tool: GOOGLEDRIVE_FIND_FILE
label: "Ejecutar"
args:
  query: "prueba"
  fields: "files(id,name,mimeType)"
```
