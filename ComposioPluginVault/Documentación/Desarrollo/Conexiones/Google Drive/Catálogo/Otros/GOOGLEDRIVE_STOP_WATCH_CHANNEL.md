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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Se para con el `id` y el `resourceId` que devuelve el watch.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com","link_label":"Open Google Drive","message":"Successfully stopped watching the channel."}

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_STOP_WATCH_CHANNEL
label: "Ejecutar"
args:
  id: "<folder_id>"
  resourceId: "<file_id>"
```
