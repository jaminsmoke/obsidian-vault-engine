---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_PATCH_SEND_AS"
toolkit: "gmail"
nombre: "Patch send-as alias"
familia: "Filtros y reenvío"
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
  - "Patch send-as alias"
---

# Patch send-as alias

Tool `GMAIL_PATCH_SEND_AS` · escritura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_PATCH_SEND_AS
label: "Patch send-as alias"
description: "Patches a Gmail send-as alias, including its display name, reply-to address, signature, default status, or SMTP configuration."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
