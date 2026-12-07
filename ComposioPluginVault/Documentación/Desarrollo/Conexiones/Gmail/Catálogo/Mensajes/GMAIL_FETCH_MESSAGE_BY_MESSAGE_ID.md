---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID"
toolkit: "gmail"
nombre: "Fetch message by message ID"
familia: "Mensajes"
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
  - "Fetch message by message ID"
---

# Fetch message by message ID

Tool `GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID` · lectura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID
label: "Fetch message by message ID"
description: "Fetches a Gmail message by its message ID in the requested format and returns formatted message details."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
