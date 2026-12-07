---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_COMMENT"
toolkit: "googledrive"
nombre: "Create comment"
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
  - "Create comment"
---

# Create comment

Tool `GOOGLEDRIVE_CREATE_COMMENT` · escritura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_COMMENT
label: "Create comment"
description: "Tool to create a comment on a file in Google Drive."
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
  - key: anchor
    label: "Anchor"
    type: text
  - key: quoted_file_content_value
    label: "Quoted File Content Value"
    type: textarea
  - key: quoted_file_content_mime_type
    label: "Quoted File Content Mime Type"
    type: textarea
```
