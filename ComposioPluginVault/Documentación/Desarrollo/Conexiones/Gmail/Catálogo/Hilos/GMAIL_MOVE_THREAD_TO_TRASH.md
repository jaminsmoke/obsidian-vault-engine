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
estado: "completado"
verificado: true
aliases:
  - "Trash thread"
---

# Trash thread

Tool `GMAIL_MOVE_THREAD_TO_TRASH` · escritura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Afecta a todos los mensajes del hilo.

> [!note] Respuesta verificada
> Mueve el hilo completo y devuelve sus mensajes con `TRASH`.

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
