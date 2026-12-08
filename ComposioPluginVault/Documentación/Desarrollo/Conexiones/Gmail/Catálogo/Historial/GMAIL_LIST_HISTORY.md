---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_HISTORY"
toolkit: "gmail"
nombre: "List Gmail history"
familia: "Historial"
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
  - "List Gmail history"
---

# List Gmail history

Tool `GMAIL_LIST_HISTORY` · lectura · Historial.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `start_history_id` debe ser reciente; Gmail caduca el historial.

> [!note] Respuesta verificada
> Con `start_history_id: 1464500` devuelve 1 registro de `history` y `historyId: 1464565`.

## Formulario

```composio
type: form
tool: GMAIL_LIST_HISTORY
label: "List Gmail history"
description: "Lists Gmail mailbox change history since a known history ID for incremental sync, with optional label and history-type filters and pagination."
submit: Ejecutar
result: notice
fields:
  - key: start_history_id
    label: "ID de historial inicial"
    required: true
```
