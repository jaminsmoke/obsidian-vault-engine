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
estado: "completado"
verificado: true
aliases:
  - "List CSE key pairs"
---

# List CSE key pairs

Tool `GMAIL_LIST_CSE_KEYPAIRS` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Vacío si la cuenta no usa cifrado del lado del cliente.

> [!note] Respuesta verificada
> Devuelve `{ "cseKeyPairs": [], "nextPageToken": null }`.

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
