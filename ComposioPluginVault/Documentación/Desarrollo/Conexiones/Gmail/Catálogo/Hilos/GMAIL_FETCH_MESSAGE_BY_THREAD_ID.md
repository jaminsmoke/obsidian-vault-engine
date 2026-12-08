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
estado: "completado"
verificado: true
aliases:
  - "Fetch Message by Thread ID"
---

# Fetch Message by Thread ID

Tool `GMAIL_FETCH_MESSAGE_BY_THREAD_ID` · lectura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Un hilo largo devuelve todos sus mensajes: 30 mensajes ≈ 1,2 MB.

> [!note] Respuesta verificada
> Con `thread_id: RECURSO_EJEMPLO_02` devuelve 30 mensajes con su asunto y remitente.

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
