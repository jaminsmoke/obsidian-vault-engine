---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_LIST_REPLIES"
toolkit: "googledrive"
nombre: "List replies to comment"
familia: "Otros"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
aliases:
  - "List replies to comment"
---

# List replies to comment

Tool `GOOGLEDRIVE_LIST_REPLIES` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view?disco=doco.SYQMm9FYEnGJBOCH_Rk_sg","kind":"drive#replyList","link_label":"View Comment Thread in Google Drive","r

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_LIST_REPLIES
label: "List replies to comment"
description: "List a page of replies to a specific comment on a Google Drive file."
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
    default: "*"
  - key: page_size
    label: "Page Size"
    type: number
  - key: page_token
    label: "Page Token"
    type: text
  - key: include_deleted
    label: "Include Deleted"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_LIST_REPLIES
label: "Ejecutar"
args:
  file_id: "<file_id>"
  comment_id: "doco.SYQMm9FYEnGJBOCH_Rk_sg"
```
