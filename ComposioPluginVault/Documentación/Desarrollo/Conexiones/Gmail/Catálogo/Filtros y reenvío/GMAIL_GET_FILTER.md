---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_FILTER"
toolkit: "gmail"
nombre: "Get Gmail filter"
familia: "Filtros y reenvío"
tipo: "lectura"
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
  - "Get Gmail filter"
---

# Get Gmail filter

Tool `GMAIL_GET_FILTER` · lectura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_FILTER
label: "Get Gmail filter"
description: "Tool to retrieve a specific Gmail filter by its ID."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
