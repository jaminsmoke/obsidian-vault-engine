---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_WATCH_FILE"
toolkit: "googledrive"
nombre: "Watch file for changes"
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
  - "Watch file for changes"
---

# Watch file for changes

Tool `GOOGLEDRIVE_WATCH_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_WATCH_FILE
label: "Watch file for changes"
description: "Tool to subscribe to push notifications for changes to a specific file."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: type
    label: "Type"
    type: select
    options:
      - web_hook
      - webhook
    required: true
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: address
    label: "Address"
    type: text
    required: true
  - key: token
    label: "Token"
    type: text
  - key: payload
    label: "Payload"
    type: toggle
```
