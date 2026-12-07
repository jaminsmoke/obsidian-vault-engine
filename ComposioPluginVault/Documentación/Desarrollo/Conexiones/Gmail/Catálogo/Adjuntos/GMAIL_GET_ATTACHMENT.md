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
estado: "parcial"
aliases:
  - "Get Gmail attachment"
---

# Get Gmail attachment

Tool `GMAIL_GET_ATTACHMENT` · lectura · Adjuntos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
