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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Necesita `pageToken` de `GET_CHANGES_START_PAGE_TOKEN`.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com","expiration":"1796673265000","id":"RECURSO_EJEMPLO_29","kind":"api#channel","link_label":"Open Google Drive","resourceId":"RECURSO_EJEMPLO_30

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_WATCH_CHANGES
label: "Ejecutar"
args:
  id: "<folder_id>"
  type: "web_hook"
  address: "https://example.com/hook"
  pageToken: "903"
```
