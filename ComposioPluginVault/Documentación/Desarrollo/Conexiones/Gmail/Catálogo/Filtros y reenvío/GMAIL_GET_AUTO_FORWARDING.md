---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_AUTO_FORWARDING"
toolkit: "gmail"
nombre: "Get Auto-Forwarding Settings"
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
  - "Get Auto-Forwarding Settings"
---

# Get Auto-Forwarding Settings

Tool `GMAIL_GET_AUTO_FORWARDING` · lectura · Filtros y reenvío.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_AUTO_FORWARDING
label: "Get Auto-Forwarding Settings"
description: "Tool to get the auto-forwarding setting for the specified account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
