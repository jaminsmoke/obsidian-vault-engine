---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_COMMENT"
toolkit: "googledrive"
nombre: "Get comment"
familia: "Comentarios"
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
  - "Get comment"
---

# Get comment

Tool `GOOGLEDRIVE_GET_COMMENT` · lectura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_COMMENT
label: "Get comment"
description: "Tool to get a comment by ID."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: commentId
    label: "Comment Id"
    type: text
    required: true
  - key: includeDeleted
    label: "Include Deleted"
    type: toggle
```
