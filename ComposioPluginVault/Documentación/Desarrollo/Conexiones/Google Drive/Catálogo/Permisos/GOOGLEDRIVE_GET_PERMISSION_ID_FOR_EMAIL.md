---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_PERMISSION_ID_FOR_EMAIL"
toolkit: "googledrive"
nombre: "Get permission id for email"
familia: "Permisos"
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
  - "Get permission id for email"
---

# Get permission id for email

Tool `GOOGLEDRIVE_GET_PERMISSION_ID_FOR_EMAIL` · lectura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com","id":"RECURSO_EJEMPLO_33","kind":"drive#permissionId","link_label":"Open Google Drive"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_PERMISSION_ID_FOR_EMAIL
label: "Get permission id for email"
description: "Tool to get the permission ID for an email address using the Drive API v2."
submit: Ejecutar
result: notice
fields:
  - key: email
    label: "Email"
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
  - key: callback
    label: "Callback"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_PERMISSION_ID_FOR_EMAIL
label: "Ejecutar"
args:
  email: "<email>"
```
