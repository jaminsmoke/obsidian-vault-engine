---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_FORWARD_MESSAGE"
toolkit: "gmail"
nombre: "Forward email message"
familia: "Mensajes"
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
  - "Forward email message"
---

# Forward email message

Tool `GMAIL_FORWARD_MESSAGE` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_FORWARD_MESSAGE
label: "Forward email message"
description: "Forwards an existing Gmail message to specified recipients, with optional additional text."
submit: Ejecutar
result: notice
fields:
  - key: message_id
    label: "ID del mensaje"
    required: true
  - key: recipients
    label: "Destinatarios"
    required: true
```
