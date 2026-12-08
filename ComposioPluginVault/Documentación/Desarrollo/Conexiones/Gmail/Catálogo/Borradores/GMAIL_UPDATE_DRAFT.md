---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_DRAFT"
toolkit: "gmail"
nombre: "Update draft"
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
  - "Update draft"
---

# Update draft

Tool `GMAIL_UPDATE_DRAFT` · escritura · Borradores.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Si no se envía `body`, conserva el anterior.

> [!note] Respuesta verificada
> Cambia asunto y cuerpo y devuelve el borrador con su `message.id`.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_DRAFT
label: "Update draft"
description: "Updates a Gmail draft by ID by replacing its message."
submit: Ejecutar
result: notice
fields:
  - key: draft_id
    label: "ID del borrador"
    required: true
```
