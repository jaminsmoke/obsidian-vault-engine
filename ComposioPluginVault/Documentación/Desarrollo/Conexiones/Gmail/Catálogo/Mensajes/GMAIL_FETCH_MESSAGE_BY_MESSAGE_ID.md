---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID"
toolkit: "gmail"
nombre: "Fetch message by message ID"
familia: "Mensajes"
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
  - "Fetch message by message ID"
---

# Fetch message by message ID

Tool `GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID` · lectura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `messageText` es el HTML completo; `preview` trae texto plano.

> [!note] Respuesta verificada
> Con `message_id: RECURSO_EJEMPLO_03` devuelve `subject`, `sender`, `to`, `messageTimestamp`, `messageText` y `payload`.

## Formulario

```composio
type: form
tool: GMAIL_FETCH_MESSAGE_BY_MESSAGE_ID
label: "Fetch message by message ID"
description: "Fetches a Gmail message by its message ID in the requested format and returns formatted message details."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
