---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_FETCH_MESSAGE_BY_THREAD_ID"
toolkit: "gmail"
nombre: "Fetch Message by Thread ID"
familia: "Hilos"
tipo: "lectura"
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
  - "Fetch Message by Thread ID"
---

# Fetch Message by Thread ID

Tool `GMAIL_FETCH_MESSAGE_BY_THREAD_ID` · lectura · Hilos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_FETCH_MESSAGE_BY_THREAD_ID
label: "Fetch Message by Thread ID"
description: "Retrieves messages from an accessible Gmail thread by thread ID, returning thread details and a messages array."
submit: Ejecutar
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    required: true
```
