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
estado: "completado"
verificado: true
aliases:
  - "Batch modify Gmail messages"
---

# Batch modify Gmail messages

Tool `GMAIL_BATCH_MODIFY_MESSAGES` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Gmail no confirma el estado por mensaje; se comprueba con `FETCH_MESSAGE_BY_MESSAGE_ID`.

> [!note] Respuesta verificada
> Acepta 2 mensajes y responde `Batch modify request accepted`.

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
