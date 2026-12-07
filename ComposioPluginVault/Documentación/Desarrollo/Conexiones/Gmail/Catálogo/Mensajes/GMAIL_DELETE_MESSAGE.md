---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_MESSAGE"
toolkit: "gmail"
nombre: "Delete message"
familia: "Mensajes"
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
estado: "parcial"
aliases:
  - "Delete message"
---

# Delete message

Tool `GMAIL_DELETE_MESSAGE` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_MESSAGE
label: "Delete message"
description: "Permanently deletes a specific email message by its ID from a Gmail mailbox; for `user_id`, use 'me' for the authenticated user or an email address to which the authenticated user "
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
