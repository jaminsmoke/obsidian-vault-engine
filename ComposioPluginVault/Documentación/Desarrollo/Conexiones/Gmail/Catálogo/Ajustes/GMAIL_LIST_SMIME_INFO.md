---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_LIST_SMIME_INFO"
toolkit: "gmail"
nombre: "List S/MIME configs"
familia: "Ajustes"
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
estado: "parcial"
aliases:
  - "List S/MIME configs"
---

# List S/MIME configs

Tool `GMAIL_LIST_SMIME_INFO` · lectura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_LIST_SMIME_INFO
label: "List S/MIME configs"
description: "Lists S/MIME certificate configurations for a specified Gmail send-as alias."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
