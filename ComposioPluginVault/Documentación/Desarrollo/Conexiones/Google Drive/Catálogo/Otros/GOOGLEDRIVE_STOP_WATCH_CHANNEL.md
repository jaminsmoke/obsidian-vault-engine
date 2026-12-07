---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_STOP_WATCH_CHANNEL"
toolkit: "googledrive"
nombre: "Stop watch channel"
familia: "Otros"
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
  - "Stop watch channel"
---

# Stop watch channel

Tool `GOOGLEDRIVE_STOP_WATCH_CHANNEL` · escritura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_STOP_WATCH_CHANNEL
label: "Stop watch channel"
description: "Tool to stop watching resources through a specified channel."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: resourceId
    label: "Resource Id"
    type: text
    required: true
  - key: kind
    label: "Kind"
    type: text
    default: "api#channel"
  - key: token
    label: "Token"
    type: text
  - key: address
    label: "Address"
    type: text
  - key: payload
    label: "Payload"
    type: toggle
```
