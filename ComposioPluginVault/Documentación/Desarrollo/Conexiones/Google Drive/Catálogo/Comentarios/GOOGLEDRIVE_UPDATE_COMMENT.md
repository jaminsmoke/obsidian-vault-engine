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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"author":{"displayName":"jamin smoke","kind":"drive#user","me":true,"photoLink":"//lh3.googleusercontent.com/a/ACg8ocJzqOIvCkunua-ltkIId0vJJtLr9ujA43cy-vi6yB7ZgAA1DMc=s50-c-k-no"},"content":"Comentar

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UPDATE_COMMENT
label: "Ejecutar"
args:
  file_id: "<file_id>"
  comment_id: "RECURSO_EJEMPLO_31"
  content: "Comentario actualizado."
```
