---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_MESSAGE"
toolkit: "gmail"
nombre: "Delete message"
familia: "Mensajes"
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
  - "Delete message"
---

# Delete message

Tool `GMAIL_DELETE_MESSAGE` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Es irreversible; solo se probó con mensajes creados para la prueba.

> [!note] Respuesta verificada
> Borra permanentemente un mensaje de prueba y devuelve `{ "success": true }`.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_MESSAGE
label: "Delete message"
description: "Permanently deletes a specific email message by its ID from a Gmail mailbox; for `user_id`, use 'me' for the authenticated user or an email address to which the authenticated user "
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
