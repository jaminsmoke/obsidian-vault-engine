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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"author":{"displayName":"jamin smoke","kind":"drive#user","me":true,"photoLink":"//lh3.googleusercontent.com/a/ACg8ocJzqOIvCkunua-ltkIId0vJJtLr9ujA43cy-vi6yB7ZgAA1DMc=s50-c-k-no"},"content":"Comentar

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

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_COMMENT
label: "Ejecutar"
args:
  file_id: "<file_id>"
  content: "Comentario de prueba de Composio."
```
