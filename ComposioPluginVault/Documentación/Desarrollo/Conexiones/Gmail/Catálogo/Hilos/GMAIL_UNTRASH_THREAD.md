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
estado: "completado"
verificado: true
aliases:
  - "Untrash thread"
---

# Untrash thread

Tool `GMAIL_UNTRASH_THREAD` · escritura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: No restaura etiquetas que se hubieran quitado antes.

> [!note] Respuesta verificada
> Devuelve el hilo con sus mensajes sin `TRASH`.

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
