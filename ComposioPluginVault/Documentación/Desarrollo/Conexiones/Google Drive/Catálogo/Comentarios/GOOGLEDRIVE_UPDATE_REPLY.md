---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_REPLY"
toolkit: "googledrive"
nombre: "Update reply"
familia: "Comentarios"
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
  - "Update reply"
---

# Update reply

Tool `GOOGLEDRIVE_UPDATE_REPLY` · escritura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_REPLY
label: "Update reply"
description: "Tool to update a reply to a comment on a Google Drive file."
submit: Ejecutar
result: notice
fields:
  - key: content
    label: "Content"
    type: textarea
    required: true
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: reply_id
    label: "Reply Id"
    type: text
    required: true
  - key: comment_id
    label: "Comment Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
```
