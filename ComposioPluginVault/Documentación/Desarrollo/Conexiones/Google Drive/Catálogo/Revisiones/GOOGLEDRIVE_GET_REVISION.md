---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_REVISION"
toolkit: "googledrive"
nombre: "Get revision"
familia: "Revisiones"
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
  - "Get revision"
---

# Get revision

Tool `GOOGLEDRIVE_GET_REVISION` · lectura · Revisiones.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_REVISION
label: "Get revision"
description: "Tool to get a specific revision's metadata (name, modifiedTime, keepForever, etc.) by revision ID."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: revision_id
    label: "Revision Id"
    type: text
    required: true
  - key: acknowledge_abuse
    label: "Acknowledge Abuse"
    type: toggle
```
