---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_SEND_AS"
toolkit: "gmail"
nombre: "List send-as aliases"
familia: "Filtros y reenvío"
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
  - "List send-as aliases"
---

# List send-as aliases

Tool `GMAIL_LIST_SEND_AS` · lectura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_SEND_AS
label: "List send-as aliases"
description: "Lists the send-as aliases for a Gmail account, including the primary address and custom 'from' aliases."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
