---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SEND_DRAFT"
toolkit: "gmail"
nombre: "Send Draft"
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
  - "Send Draft"
---

# Send Draft

Tool `GMAIL_SEND_DRAFT` · escritura · Borradores.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: El borrador desaparece al enviarse; `draft_id` no se puede reutilizar.

> [!note] Respuesta verificada
> Envía el borrador y devuelve `{ id, threadId, labelIds }` del mensaje entregado.

## Formulario

```composio
type: form
tool: GMAIL_SEND_DRAFT
label: "Send Draft"
description: "Sends an existing Gmail draft immediately to the recipients already in its To, Cc, and Bcc headers."
submit: Ejecutar
result: notice
fields:
  - key: draft_id
    label: "ID del borrador"
    required: true
```
