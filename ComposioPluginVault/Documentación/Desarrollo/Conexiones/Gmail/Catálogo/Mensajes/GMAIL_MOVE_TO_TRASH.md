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
estado: "parcial"
aliases:
  - "Move to Trash"
---

# Move to Trash

Tool `GMAIL_MOVE_TO_TRASH` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
