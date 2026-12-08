---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_MOVE_TO_TRASH"
toolkit: "gmail"
nombre: "Move to Trash"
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
  - "Move to Trash"
---

# Move to Trash

Tool `GMAIL_MOVE_TO_TRASH` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: No borra: sigue en la papelera hasta `DELETE_MESSAGE` o el vaciado.

> [!note] Respuesta verificada
> Devuelve el mensaje con `TRASH` en `labelIds`.

## Formulario

```composio
type: form
tool: GMAIL_MOVE_TO_TRASH
label: "Move to Trash"
description: "Moves an existing, non-deleted email message to the trash for the specified user."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
