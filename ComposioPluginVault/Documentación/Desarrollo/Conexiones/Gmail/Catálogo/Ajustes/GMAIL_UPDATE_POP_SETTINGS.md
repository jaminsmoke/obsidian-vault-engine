---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_POP_SETTINGS"
toolkit: "gmail"
nombre: "Update POP settings"
familia: "Ajustes"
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
  - "Update POP settings"
---

# Update POP settings

Tool `GMAIL_UPDATE_POP_SETTINGS` · escritura · Ajustes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_POP_SETTINGS
label: "Update POP settings"
description: "Tool to update POP settings for a Gmail account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
