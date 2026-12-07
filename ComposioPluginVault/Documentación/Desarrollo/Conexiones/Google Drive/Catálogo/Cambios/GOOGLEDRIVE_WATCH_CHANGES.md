---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_WATCH_CHANGES"
toolkit: "googledrive"
nombre: "Watch drive changes"
familia: "Cambios"
tipo: "escritura"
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
estado: "parcial"
aliases:
  - "Watch drive changes"
---

# Watch drive changes

Tool `GOOGLEDRIVE_WATCH_CHANGES` · escritura · Cambios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_WATCH_CHANGES
label: "Watch drive changes"
description: "Subscribe to Google Drive changes for a user or shared drive and receive notifications at a webhook URL."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: type
    label: "Type"
    type: text
    required: true
  - key: address
    label: "Address"
    type: text
    required: true
  - key: token
    label: "Token"
    type: text
  - key: spaces
    label: "Spaces"
    type: text
    default: "drive"
  - key: drive_id
    label: "Drive Id"
    type: text
```
