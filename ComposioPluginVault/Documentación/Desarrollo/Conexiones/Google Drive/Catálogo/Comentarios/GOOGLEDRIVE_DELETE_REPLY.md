---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_DELETE_REPLY"
toolkit: "googledrive"
nombre: "Delete reply"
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
  - "Delete reply"
---

# Delete reply

Tool `GOOGLEDRIVE_DELETE_REPLY` · escritura · Comentarios.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"already_deleted":false,"display_url":"https://drive.google.com/file/d/<file_id>/view?disco=doco.SYQMm9FYEnGJBOCH_Rk_sg","link_label":"View Comment Thread in Google Drive","me

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_DELETE_REPLY
label: "Delete reply"
description: "Tool to delete a specific reply by reply ID."
submit: Ejecutar
result: notice
fields:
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
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_DELETE_REPLY
label: "Ejecutar"
args:
  file_id: "<file_id>"
  comment_id: "doco.SYQMm9FYEnGJBOCH_Rk_sg"
  reply_id: "doco.0wXdSni39PmgVArvWcLZqg"
```
