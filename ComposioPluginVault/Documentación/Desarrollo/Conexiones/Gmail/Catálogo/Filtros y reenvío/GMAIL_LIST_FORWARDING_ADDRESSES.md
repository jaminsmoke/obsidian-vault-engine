---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_FORWARDING_ADDRESSES"
toolkit: "gmail"
nombre: "List forwarding addresses"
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
  - "List forwarding addresses"
---

# List forwarding addresses

Tool `GMAIL_LIST_FORWARDING_ADDRESSES` · lectura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_FORWARDING_ADDRESSES
label: "List forwarding addresses"
description: "Tool to list all forwarding addresses for the specified Gmail account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
