---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UNTRASH_MESSAGE"
toolkit: "gmail"
nombre: "Untrash Message"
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
  - "Untrash Message"
---

# Untrash Message

Tool `GMAIL_UNTRASH_MESSAGE` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Vuelve a la bandeja, no a la etiqueta que tuviera.

> [!note] Respuesta verificada
> Devuelve el mensaje sin `TRASH` y con `SENT`.

## Formulario

```composio
type: form
tool: GMAIL_UNTRASH_MESSAGE
label: "Untrash Message"
description: "Tool to remove a message from trash in Gmail."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
```
