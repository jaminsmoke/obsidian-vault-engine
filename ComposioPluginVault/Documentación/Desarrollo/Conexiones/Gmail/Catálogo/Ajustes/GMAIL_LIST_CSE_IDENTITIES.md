---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_CSE_IDENTITIES"
toolkit: "gmail"
nombre: "List CSE identities"
familia: "Ajustes"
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
  - "List CSE identities"
---

# List CSE identities

Tool `GMAIL_LIST_CSE_IDENTITIES` · lectura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_CSE_IDENTITIES
label: "List CSE identities"
description: "Lists a page of client-side encrypted identities and their key-pair associations."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
