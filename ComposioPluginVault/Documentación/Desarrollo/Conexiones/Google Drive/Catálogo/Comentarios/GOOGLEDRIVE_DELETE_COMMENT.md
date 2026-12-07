---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_COMMENT"
toolkit: "googledrive"
nombre: "Delete comment"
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
aliases:
  - "Delete comment"
---

# Delete comment

Tool `GOOGLEDRIVE_DELETE_COMMENT` · escritura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/file/d/<file_id>/view?disco=doco.SYQMm9FYEnGJBOCH_Rk_sg","link_label":"View Comment Thread in Google Drive"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_COMMENT
label: "Delete comment"
description: "Permanently deletes a comment thread (and all its replies) from a Google Drive file — this action is irreversible."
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
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DELETE_COMMENT
label: "Ejecutar"
args:
  file_id: "<file_id>"
  comment_id: "doco.SYQMm9FYEnGJBOCH_Rk_sg"
```
