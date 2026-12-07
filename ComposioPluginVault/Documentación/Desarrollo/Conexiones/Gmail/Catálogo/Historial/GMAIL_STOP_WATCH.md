---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_STOP_WATCH"
toolkit: "gmail"
nombre: "Stop watch notifications"
familia: "Historial"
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
  - "Stop watch notifications"
---

# Stop watch notifications

Tool `GMAIL_STOP_WATCH` · escritura · Historial.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_STOP_WATCH
label: "Stop watch notifications"
description: "Tool to stop receiving push notifications for a Gmail mailbox."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
