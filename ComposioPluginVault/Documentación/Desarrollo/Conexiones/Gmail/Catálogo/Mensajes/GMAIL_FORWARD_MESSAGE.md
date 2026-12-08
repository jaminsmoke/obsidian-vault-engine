---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_FORWARD_MESSAGE"
toolkit: "gmail"
nombre: "Forward email message"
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
  - "Forward email message"
---

# Forward email message

Tool `GMAIL_FORWARD_MESSAGE` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Crea un hilo nuevo; el asunto lleva `Fwd:`.

> [!note] Respuesta verificada
> Reenvía a la propia cuenta y devuelve un mensaje nuevo con `id`, `threadId`, `SENT` e `INBOX`.

## Formulario

```composio
type: form
tool: GMAIL_FORWARD_MESSAGE
label: "Forward email message"
description: "Forwards an existing Gmail message to specified recipients, with optional additional text."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
  - key: recipients
    label: "Destinatarios"
    required: true
```
