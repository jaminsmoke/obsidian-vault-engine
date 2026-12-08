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
estado: "completado"
verificado: true
aliases:
  - "Get POP settings"
---

# Get POP settings

Tool `GMAIL_SETTINGS_GET_POP` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo ajustes; `accessWindow: "disabled"` significa POP apagado.

> [!note] Respuesta verificada
> Devuelve `{ "accessWindow": "disabled", "disposition": "leaveInInbox" }`.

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
