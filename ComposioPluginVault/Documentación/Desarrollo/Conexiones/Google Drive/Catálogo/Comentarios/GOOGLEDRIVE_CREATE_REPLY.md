---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_REPLY"
toolkit: "googledrive"
nombre: "Create reply"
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
  - "Create reply"
---

# Create reply

Tool `GOOGLEDRIVE_CREATE_REPLY` · escritura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_REPLY
label: "Create reply"
description: "Create a plain-text reply to a comment on a Google Drive file, optionally resolving or reopening the parent comment."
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
  - key: comment_id
    label: "Comment Id"
    type: text
    required: true
  - key: action
    label: "Action"
    type: select
    options:
      - resolve
      - reopen
  - key: fields
    label: "Fields"
    type: text
```
