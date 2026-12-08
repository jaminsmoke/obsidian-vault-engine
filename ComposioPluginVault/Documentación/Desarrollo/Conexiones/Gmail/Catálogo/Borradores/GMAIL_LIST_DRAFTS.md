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
estado: "completado"
verificado: true
aliases:
  - "List Drafts"
---

# List Drafts

Tool `GMAIL_LIST_DRAFTS` · lectura · Borradores.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Cada borrador trae solo el id del mensaje; el contenido se pide con `GMAIL_GET_DRAFT`.

> [!note] Respuesta verificada
> Devuelve 5 borradores con `id` y `message` (`id` y `threadId`); el primero es `RECURSO_EJEMPLO_01`.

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
