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
estado: "completado"
verificado: true
aliases:
  - "List CSE identities"
---

# List CSE identities

Tool `GMAIL_LIST_CSE_IDENTITIES` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Vacío si la cuenta no usa cifrado del lado del cliente.

> [!note] Respuesta verificada
> Devuelve `{ "cseIdentities": [], "nextPageToken": null }`.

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
