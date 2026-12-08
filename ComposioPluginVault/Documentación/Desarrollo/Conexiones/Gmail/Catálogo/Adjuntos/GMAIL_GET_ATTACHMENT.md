---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_ATTACHMENT"
toolkit: "gmail"
nombre: "Get Gmail attachment"
familia: "Adjuntos"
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
  - "Get Gmail attachment"
---

# Get Gmail attachment

Tool `GMAIL_GET_ATTACHMENT` · lectura · Adjuntos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `s3url` caduca: el archivo no se guarda en el vault.

> [!note] Respuesta verificada
> Con el `message_id` y el `attachment_id` de un PDF devuelve `file` con `mimetype: application/pdf`, `name` y `s3url` firmada.

## Formulario

```composio
type: form
tool: GMAIL_GET_ATTACHMENT
label: "Get Gmail attachment"
description: "Retrieves a Gmail message attachment by message and attachment IDs and returns a downloadable file using the supplied filename."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
  - key: attachment_id
    label: "ID del adjunto"
    required: true
  - key: file_name
    label: "Nombre del archivo"
    required: true
```
