---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_MOVE_THREAD_TO_TRASH"
toolkit: "gmail"
nombre: "Trash thread"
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
  - "Trash thread"
---

# Trash thread

Tool `GMAIL_MOVE_THREAD_TO_TRASH` · escritura · Hilos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_MOVE_THREAD_TO_TRASH
label: "Trash thread"
description: "Moves the specified thread to the trash."
submit: Ejecutar
result: notice
fields:
  - key: thread_id
    label: "ID del hilo"
    required: true
```
