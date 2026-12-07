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
estado: "parcial"
aliases:
  - "Send Email"
---

# Send Email

Tool `GMAIL_SEND_EMAIL` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
