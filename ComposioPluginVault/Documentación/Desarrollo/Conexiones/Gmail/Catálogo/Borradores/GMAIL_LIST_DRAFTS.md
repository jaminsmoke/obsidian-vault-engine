---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_DRAFTS"
toolkit: "gmail"
nombre: "List Drafts"
familia: "Borradores"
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
  - "List Drafts"
---

# List Drafts

Tool `GMAIL_LIST_DRAFTS` · lectura · Borradores.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_DRAFTS
label: "List Drafts"
description: "Retrieves a paginated list of email drafts from a user's Gmail account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
