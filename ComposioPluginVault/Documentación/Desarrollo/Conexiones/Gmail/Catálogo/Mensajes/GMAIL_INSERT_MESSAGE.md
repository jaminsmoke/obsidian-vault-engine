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
estado: "completado"
verificado: true
aliases:
  - "Insert message into mailbox"
---

# Insert message into mailbox

Tool `GMAIL_INSERT_MESSAGE` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Sin `In-Reply-To` ni `References` crea un hilo propio.

> [!note] Respuesta verificada
> Inserta el mensaje y devuelve `{ id, threadId, labelIds: ["SENT"] }`.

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
