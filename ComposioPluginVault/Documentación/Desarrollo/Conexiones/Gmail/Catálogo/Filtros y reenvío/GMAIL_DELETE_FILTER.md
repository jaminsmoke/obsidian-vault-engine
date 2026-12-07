---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_FILTER"
toolkit: "gmail"
nombre: "Delete Gmail filter"
familia: "Filtros y reenvío"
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
  - "Delete Gmail filter"
---

# Delete Gmail filter

Tool `GMAIL_DELETE_FILTER` · escritura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_FILTER
label: "Delete Gmail filter"
description: "Tool to permanently delete a Gmail filter by its ID."
submit: Ejecutar
result: notice
fields:
  - key: filter_id
    label: "ID del filtro"
    required: true
```
