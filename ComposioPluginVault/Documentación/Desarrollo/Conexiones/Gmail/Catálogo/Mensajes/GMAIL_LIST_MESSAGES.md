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
estado: "parcial"
aliases:
  - "List Gmail messages (Deprecated)"
---

# List Gmail messages (Deprecated)

Tool `GMAIL_LIST_MESSAGES` · lectura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
