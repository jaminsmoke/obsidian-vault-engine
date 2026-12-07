---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_ABOUT"
toolkit: "googledrive"
nombre: "Get about"
familia: "Otros"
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
  - "Get about"
---

# Get about

Tool `GOOGLEDRIVE_GET_ABOUT` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_ABOUT
label: "Get about"
description: "Tool to retrieve information about the user, the user's Drive, and system capabilities."
submit: Ejecutar
result: notice
fields:
  - key: fields
    label: "Fields"
    type: text
    default: "*"
```
