---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_APP"
toolkit: "googledrive"
nombre: "Get app"
familia: "Apps"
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
  - "Get app"
---

# Get app

Tool `GOOGLEDRIVE_GET_APP` · lectura · Apps.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar. Con `appId` `self` devuelve la app propia; otro id da 403 por scope.

> [!note] Respuesta verificada
> {"authorized":true,"display_url":"https://drive.google.com/drive/settings","hasDriveWideScope":true,"id":"511566560828","installed":false,"kind":"drive#app","link_label":"View App Settings in Google D

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_APP
label: "Get app"
description: "Tool to get information about a specific Drive app by ID."
submit: Ejecutar
result: notice
fields:
  - key: appId
    label: "App Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_APP
label: "Ejecutar"
args:
  appId: "self"
```
