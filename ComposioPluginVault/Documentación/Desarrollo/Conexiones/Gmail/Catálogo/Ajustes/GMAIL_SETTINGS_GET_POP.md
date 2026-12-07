---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SETTINGS_GET_POP"
toolkit: "gmail"
nombre: "Get POP settings"
familia: "Ajustes"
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
  - "Get POP settings"
---

# Get POP settings

Tool `GMAIL_SETTINGS_GET_POP` · lectura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_SETTINGS_GET_POP
label: "Get POP settings"
description: "Tool to retrieve POP settings for a Gmail account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
