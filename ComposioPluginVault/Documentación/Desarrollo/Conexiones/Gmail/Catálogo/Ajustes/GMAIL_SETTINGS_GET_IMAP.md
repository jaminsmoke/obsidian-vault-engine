---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SETTINGS_GET_IMAP"
toolkit: "gmail"
nombre: "Get IMAP Settings"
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
  - "Get IMAP Settings"
---

# Get IMAP Settings

Tool `GMAIL_SETTINGS_GET_IMAP` · lectura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_SETTINGS_GET_IMAP
label: "Get IMAP Settings"
description: "Retrieves the IMAP settings for a Gmail user account, including whether IMAP is enabled, auto-expunge behavior, expunge behavior, and maximum folder size."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
