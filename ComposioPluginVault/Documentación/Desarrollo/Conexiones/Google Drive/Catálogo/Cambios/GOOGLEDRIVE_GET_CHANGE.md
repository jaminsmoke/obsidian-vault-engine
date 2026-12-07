---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_CHANGE"
toolkit: "googledrive"
nombre: "Get change (v2 - deprecated)"
familia: "Cambios"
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
  - "Get change (v2 - deprecated)"
---

# Get change (v2 - deprecated)

Tool `GOOGLEDRIVE_GET_CHANGE` · lectura · Cambios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: `LIST_CHANGES` no devuelve `changeId`, solo el archivo y el tipo de cambio.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_CHANGE
label: "Get change (v2 - deprecated)"
description: "Tool to get a specific change by ID from Google Drive v2 API."
submit: Ejecutar
result: notice
fields:
  - key: changeId
    label: "Change Id"
    type: text
    required: true
  - key: alt
    label: "AltEnum"
    type: select
    options:
      - json
      - media
      - proto
  - key: key
    label: "Key"
    type: text
  - key: xgafv
    label: "XgafvEnum"
    type: select
    options:
      - 1
      - 2
  - key: fields
    label: "Fields"
    type: text
  - key: driveId
    label: "Drive Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_CHANGE
label: "Ejecutar"
args:
  changeId: "<change_id>"
```
