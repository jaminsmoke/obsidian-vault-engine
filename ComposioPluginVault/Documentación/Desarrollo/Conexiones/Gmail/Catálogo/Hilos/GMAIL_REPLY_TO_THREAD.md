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
estado: "completado"
verificado: true
aliases:
  - "Reply to email thread"
---

# Reply to email thread

Tool `GMAIL_REPLY_TO_THREAD` · escritura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: El hilo debe tener algún mensaje entregado; con solo un borrador responde `No delivered messages found in the thread.`

> [!note] Respuesta verificada
> Sobre el hilo del correo de prueba devuelve el mensaje nuevo con el mismo `threadId`.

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
