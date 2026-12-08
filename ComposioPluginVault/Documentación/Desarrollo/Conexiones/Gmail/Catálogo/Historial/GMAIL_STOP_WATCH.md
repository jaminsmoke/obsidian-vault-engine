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
estado: "completado"
verificado: true
aliases:
  - "Stop watch notifications"
---

# Stop watch notifications

Tool `GMAIL_STOP_WATCH` · escritura · Historial.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Solo detiene notificaciones push; no afecta al historial.

> [!note] Respuesta verificada
> Devuelve `{ "success": true }` aunque no hubiera un watch activo.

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
