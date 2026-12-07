---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_FILTERS"
toolkit: "gmail"
nombre: "List Gmail filters"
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
  - "List Gmail filters"
---

# List Gmail filters

Tool `GMAIL_LIST_FILTERS` · lectura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_FILTERS
label: "List Gmail filters"
description: "Tool to list all Gmail filters (rules) in the mailbox."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
