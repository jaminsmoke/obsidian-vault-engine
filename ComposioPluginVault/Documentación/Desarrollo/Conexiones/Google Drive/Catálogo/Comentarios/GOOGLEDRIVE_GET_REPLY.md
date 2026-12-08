---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_REPLY"
toolkit: "googledrive"
nombre: "Get reply"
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
estado: "completado"
verificado: true
aliases:
  - "Get reply"
---

# Get reply

Tool `GOOGLEDRIVE_GET_REPLY` · lectura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"author":{"displayName":"jamin smoke","kind":"drive#user","me":true,"photoLink":"//lh3.googleusercontent.com/a/ACg8ocJzqOIvCkunua-ltkIId0vJJtLr9ujA43cy-vi6yB7ZgAA1DMc=s50-c-k-no"},"content":"Respuest

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_REPLY
label: "Get reply"
description: "Tool to get a specific reply to a comment on a file."
submit: Ejecutar
result: notice
fields:
  - key: fileId
    label: "File Id"
    type: text
    required: true
  - key: replyId
    label: "Reply Id"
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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_REPLY
label: "Ejecutar"
args:
  fileId: "<file_id>"
  commentId: "RECURSO_EJEMPLO_31"
  replyId: "doco.0wXdSni39PmgVArvWcLZqg"
```
