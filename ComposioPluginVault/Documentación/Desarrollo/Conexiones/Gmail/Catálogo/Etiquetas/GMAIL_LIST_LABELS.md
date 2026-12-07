---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_LABELS"
toolkit: "gmail"
nombre: "List Gmail labels"
familia: "Etiquetas"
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
  - "List Gmail labels"
---

# List Gmail labels

Tool `GMAIL_LIST_LABELS` · lectura · Etiquetas.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_LABELS
label: "List Gmail labels"
description: "Retrieves all system and user-created labels for a Gmail account in a single unpaginated response."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
