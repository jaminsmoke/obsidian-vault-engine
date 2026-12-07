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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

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
