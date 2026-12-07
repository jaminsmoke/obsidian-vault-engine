---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_BATCH_MODIFY_MESSAGES"
toolkit: "gmail"
nombre: "Batch modify Gmail messages"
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
  - "Batch modify Gmail messages"
---

# Batch modify Gmail messages

Tool `GMAIL_BATCH_MODIFY_MESSAGES` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_BATCH_MODIFY_MESSAGES
label: "Batch modify Gmail messages"
description: "Adds or removes labels on up to 1,000 Gmail messages in one request, supporting operations such as archiving and marking messages read or unread."
submit: Ejecutar
result: notice
fields:
  - key: messageIds
    label: "IDs de mensajes"
    required: true
```
