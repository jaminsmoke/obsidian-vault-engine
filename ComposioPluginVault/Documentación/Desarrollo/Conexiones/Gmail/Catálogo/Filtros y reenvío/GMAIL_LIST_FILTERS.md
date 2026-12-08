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
estado: "completado"
verificado: true
aliases:
  - "List Gmail filters"
---

# List Gmail filters

Tool `GMAIL_LIST_FILTERS` · lectura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: La clave de la lista es `filter` en singular, no `filters`.

> [!note] Respuesta verificada
> Devuelve `{ "filter": [] }`: la cuenta no tiene filtros.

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
