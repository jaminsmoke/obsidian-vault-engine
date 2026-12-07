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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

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
