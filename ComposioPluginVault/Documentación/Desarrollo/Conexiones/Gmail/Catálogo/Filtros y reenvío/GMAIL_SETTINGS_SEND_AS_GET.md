---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SETTINGS_SEND_AS_GET"
toolkit: "gmail"
nombre: "Get send-as alias"
familia: "Filtros y reenvío"
tipo: "lectura"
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
  - "Get send-as alias"
---

# Get send-as alias

Tool `GMAIL_SETTINGS_SEND_AS_GET` · lectura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_SETTINGS_SEND_AS_GET
label: "Get send-as alias"
description: "Tool to retrieve a specific send-as alias configuration for a Gmail user."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
