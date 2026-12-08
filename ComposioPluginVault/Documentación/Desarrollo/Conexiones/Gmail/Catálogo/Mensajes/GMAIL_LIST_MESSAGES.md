---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_MESSAGES"
toolkit: "gmail"
nombre: "List Gmail messages (Deprecated)"
familia: "Mensajes"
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
  - "List Gmail messages (Deprecated)"
---

# List Gmail messages (Deprecated)

Tool `GMAIL_LIST_MESSAGES` · lectura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo metadatos; el contenido se pide con `GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID`.

> [!note] Respuesta verificada
> Devuelve 5 mensajes con `id` y `threadId`, `resultSizeEstimate: 201` y `nextPageToken`.

## Formulario

```composio
type: form
tool: GMAIL_LIST_MESSAGES
label: "List Gmail messages (Deprecated)"
description: "DEPRECATED: Use GMAIL_FETCH_EMAILS instead."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
