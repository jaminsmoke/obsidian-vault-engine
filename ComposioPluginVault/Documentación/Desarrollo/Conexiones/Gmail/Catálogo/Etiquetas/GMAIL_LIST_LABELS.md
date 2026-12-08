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
estado: "completado"
verificado: true
aliases:
  - "List Gmail labels"
---

# List Gmail labels

Tool `GMAIL_LIST_LABELS` · lectura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Incluye las etiquetas de sistema (`INBOX`, `SENT`, `TRASH`…) mezcladas con las propias.

> [!note] Respuesta verificada
> Devuelve 22 etiquetas; la primera es `CHAT` y cada una trae `id`, `name` y `type` (`system`).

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
