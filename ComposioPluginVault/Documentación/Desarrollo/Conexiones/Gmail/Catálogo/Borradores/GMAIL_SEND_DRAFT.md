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
estado: "parcial"
aliases:
  - "Send Draft"
---

# Send Draft

Tool `GMAIL_SEND_DRAFT` · escritura · Borradores.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
