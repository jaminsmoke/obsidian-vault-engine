---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UNTRASH_THREAD"
toolkit: "gmail"
nombre: "Untrash thread"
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
  - "Untrash thread"
---

# Untrash thread

Tool `GMAIL_UNTRASH_THREAD` · escritura · Hilos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_UNTRASH_THREAD
label: "Untrash thread"
description: "Tool to remove a thread from trash in Gmail."
submit: Ejecutar
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    required: true
```
