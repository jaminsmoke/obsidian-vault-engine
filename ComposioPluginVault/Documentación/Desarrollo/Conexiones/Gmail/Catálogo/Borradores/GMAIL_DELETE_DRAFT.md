---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_DRAFT"
toolkit: "gmail"
nombre: "Delete Draft"
familia: "Borradores"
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
estado: "completado"
verificado: true
aliases:
  - "Delete Draft"
---

# Delete Draft

Tool `GMAIL_DELETE_DRAFT` · escritura · Borradores.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Solo borra el borrador, no un mensaje ya enviado.

> [!note] Respuesta verificada
> Devuelve `{ "success": true }` y el borrador desaparece de `LIST_DRAFTS`.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_DRAFT
label: "Delete Draft"
description: "Permanently deletes a specific Gmail draft using its ID with no recovery possible; verify the correct `draft_id` and obtain explicit user confirmation before calling."
submit: Ejecutar
result: notice
fields:
  - key: draft_id
    label: "ID del borrador"
    required: true
```
