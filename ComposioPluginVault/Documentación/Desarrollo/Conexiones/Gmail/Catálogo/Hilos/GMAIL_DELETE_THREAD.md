---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_THREAD"
toolkit: "gmail"
nombre: "Delete thread"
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
  - "Delete thread"
---

# Delete thread

Tool `GMAIL_DELETE_THREAD` · escritura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Irreversible y afecta a todos los mensajes del hilo.

> [!note] Respuesta verificada
> Borra el hilo de prueba completo y devuelve `{ "success": true }`.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_THREAD
label: "Delete thread"
description: "Tool to immediately and permanently delete a specified thread and all its messages."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
