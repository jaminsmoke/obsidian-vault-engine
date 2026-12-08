---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SEND_EMAIL"
toolkit: "gmail"
nombre: "Send Email"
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
  - "Send Email"
---

# Send Email

Tool `GMAIL_SEND_EMAIL` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Enviar a uno mismo deja el mensaje en INBOX y SENT; se elimina con `DELETE_MESSAGE` o `BATCH_DELETE_MESSAGES`.

> [!note] Respuesta verificada
> Envío a la propia cuenta con asunto `[Composio 0.4.79] prueba`: devuelve `{ id, threadId, labelIds: ["UNREAD","SENT","INBOX"] }`.

## Formulario

```composio
type: form
tool: GMAIL_SEND_EMAIL
label: "Send Email"
description: "Sends an email immediately through Gmail to specified To, Cc, or Bcc recipients, with a subject or body and optional attachments."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
