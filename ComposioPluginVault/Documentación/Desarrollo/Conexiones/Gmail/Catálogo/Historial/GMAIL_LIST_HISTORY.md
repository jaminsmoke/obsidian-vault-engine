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
estado: "parcial"
aliases:
  - "List Gmail history"
---

# List Gmail history

Tool `GMAIL_LIST_HISTORY` · lectura · Historial.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
