---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_REPLY_TO_THREAD"
toolkit: "gmail"
nombre: "Reply to email thread"
familia: "Hilos"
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
  - "Reply to email thread"
---

# Reply to email thread

Tool `GMAIL_REPLY_TO_THREAD` · escritura · Hilos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_REPLY_TO_THREAD
label: "Reply to email thread"
description: "Sends a reply to a Gmail thread using a Re: subject and quoting the latest delivered message."
submit: Ejecutar
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    required: true
```
