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
estado: "completado"
verificado: true
aliases:
  - "List forwarding addresses"
---

# List forwarding addresses

Tool `GMAIL_LIST_FORWARDING_ADDRESSES` · lectura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo direcciones ya verificadas; las pendientes no aparecen.

> [!note] Respuesta verificada
> Devuelve `{ "forwardingAddresses": [] }`.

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
