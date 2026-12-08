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
estado: "completado"
verificado: true
aliases:
  - "Batch delete Gmail messages"
---

# Batch delete Gmail messages

Tool `GMAIL_BATCH_DELETE_MESSAGES` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Irreversible y sin confirmación por mensaje.

> [!note] Respuesta verificada
> Acepta 3 mensajes y responde `Batch delete request accepted`.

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
