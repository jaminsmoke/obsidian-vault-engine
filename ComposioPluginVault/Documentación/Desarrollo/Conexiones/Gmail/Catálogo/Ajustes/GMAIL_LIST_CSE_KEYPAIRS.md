---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_CSE_KEYPAIRS"
toolkit: "gmail"
nombre: "List CSE key pairs"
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
  - "List CSE key pairs"
---

# List CSE key pairs

Tool `GMAIL_LIST_CSE_KEYPAIRS` · lectura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_CSE_KEYPAIRS
label: "List CSE key pairs"
description: "Lists a page of client-side encryption key pairs, including public keys and enablement states."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
