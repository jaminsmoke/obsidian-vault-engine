---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_ADD_LABEL_TO_EMAIL"
toolkit: "gmail"
nombre: "Modify email labels"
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
  - "Modify email labels"
---

# Modify email labels

Tool `GMAIL_ADD_LABEL_TO_EMAIL` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Necesita ids de etiqueta, no nombres (`LIST_LABELS`).

> [!note] Respuesta verificada
> Añade `Label_9` y devuelve el mensaje con `labelIds: ["UNREAD","Label_9","SENT","INBOX"]`.

## Formulario

```composio
type: form
tool: GMAIL_ADD_LABEL_TO_EMAIL
label: "Modify email labels"
description: "Adds and/or removes specified Gmail labels for a message; ensure `message_id` and all `label_ids` are valid (use 'listLabels' for custom label IDs)."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
