---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_INSERT_MESSAGE"
toolkit: "gmail"
nombre: "Insert message into mailbox"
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
  - "Insert message into mailbox"
---

# Insert message into mailbox

Tool `GMAIL_INSERT_MESSAGE` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_INSERT_MESSAGE
label: "Insert message into mailbox"
description: "Tool to insert a message into the user's mailbox similar to IMAP APPEND."
submit: Ejecutar
result: notice
fields:
  - key: raw
    label: "Mensaje en formato RFC 2822"
    required: true
```
