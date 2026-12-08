---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_THREADS"
toolkit: "gmail"
nombre: "List threads"
familia: "Hilos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List threads"
---

# List threads

Tool `GMAIL_LIST_THREADS` · lectura · Hilos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `snippet` viene recortado y sin HTML.

> [!note] Respuesta verificada
> Devuelve 5 hilos con `id`, `historyId` y `snippet`, más `nextPageToken`.

## Formulario

```composio
type: form
tool: GMAIL_LIST_THREADS
label: "List threads"
description: "Retrieves a list of email threads from a Gmail account, identified by `user_id` (email address or 'me'), supporting filtering and pagination."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
