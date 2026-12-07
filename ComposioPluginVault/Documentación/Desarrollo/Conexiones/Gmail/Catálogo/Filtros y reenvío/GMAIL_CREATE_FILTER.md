---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_CREATE_FILTER"
toolkit: "gmail"
nombre: "Create Gmail filter"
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
  - "Create Gmail filter"
---

# Create Gmail filter

Tool `GMAIL_CREATE_FILTER` · escritura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_CREATE_FILTER
label: "Create Gmail filter"
description: "Tool to create a new Gmail filter with specified criteria and actions."
submit: Ejecutar
result: notice
fields:
  - key: criteria
    label: "Criterios"
    required: true
  - key: action
    label: "Acción"
    required: true
```
