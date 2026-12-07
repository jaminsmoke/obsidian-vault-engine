---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UPDATE_COMMENT"
toolkit: "googledrive"
nombre: "Update comment"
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
  - "Update comment"
---

# Update comment

Tool `GOOGLEDRIVE_UPDATE_COMMENT` · escritura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UPDATE_COMMENT
label: "Update comment"
description: "Tool to update an existing comment on a Google Drive file."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: comment_id
    label: "Comment Id"
    type: text
    required: true
  - key: fields
    label: "Fields"
    type: text
  - key: content
    label: "Content"
    type: textarea
  - key: resolved
    label: "Resolved"
    type: toggle
```
