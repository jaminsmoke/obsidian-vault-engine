---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_BATCH_DELETE_MESSAGES"
toolkit: "gmail"
nombre: "Batch delete Gmail messages"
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
  - "Batch delete Gmail messages"
---

# Batch delete Gmail messages

Tool `GMAIL_BATCH_DELETE_MESSAGES` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_BATCH_DELETE_MESSAGES
label: "Batch delete Gmail messages"
description: "Permanently deletes multiple Gmail messages by ID, bypassing Trash."
submit: Ejecutar
result: notice
fields:
  - key: messageIds
    label: "IDs de mensajes"
    required: true
```
