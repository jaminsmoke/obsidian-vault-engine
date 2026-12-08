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
estado: "completado"
verificado: true
aliases:
  - "List send-as aliases"
---

# List send-as aliases

Tool `GMAIL_LIST_SEND_AS` · lectura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Puede haber varias identidades; `isPrimary` marca la del buzón.

> [!note] Respuesta verificada
> Devuelve 1 identidad: `{ "sendAsEmail": "usuario-02@example.com", "isPrimary": true, "isDefault": true }`.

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
