---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_IMPORT_MESSAGE"
toolkit: "gmail"
nombre: "Import message"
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
  - "Import message"
---

# Import message

Tool `GMAIL_IMPORT_MESSAGE` · escritura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_IMPORT_MESSAGE
label: "Import message"
description: "Tool to import a message into the user's mailbox with standard email delivery scanning and classification."
submit: Ejecutar
result: notice
fields:
  - key: raw
    label: "Mensaje en formato RFC 2822"
    required: true
```
