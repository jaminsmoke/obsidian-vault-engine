---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UNTRASH_MESSAGE"
toolkit: "gmail"
nombre: "Untrash Message"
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
  - "Untrash Message"
---

# Untrash Message

Tool `GMAIL_UNTRASH_MESSAGE` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_UNTRASH_MESSAGE
label: "Untrash Message"
description: "Tool to remove a message from trash in Gmail."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
