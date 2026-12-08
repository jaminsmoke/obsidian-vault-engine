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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"author":{"displayName":"jamin smoke","kind":"drive#user","me":true,"photoLink":"//lh3.googleusercontent.com/a/ACg8ocJzqOIvCkunua-ltkIId0vJJtLr9ujA43cy-vi6yB7ZgAA1DMc=s50-c-k-no"},"content":"Respuest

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_REPLY
label: "Ejecutar"
args:
  file_id: "<file_id>"
  comment_id: "RECURSO_EJEMPLO_31"
  content: "Respuesta de prueba."
```
