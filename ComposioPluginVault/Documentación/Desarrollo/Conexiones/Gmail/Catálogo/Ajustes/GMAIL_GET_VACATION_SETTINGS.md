---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_VACATION_SETTINGS"
toolkit: "gmail"
nombre: "Get Vacation Settings"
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
  - "Get Vacation Settings"
---

# Get Vacation Settings

Tool `GMAIL_GET_VACATION_SETTINGS` · lectura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_VACATION_SETTINGS
label: "Get Vacation Settings"
description: "Tool to retrieve vacation responder settings for a Gmail user."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
