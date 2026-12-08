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
estado: "completado"
verificado: true
aliases:
  - "Get Auto-Forwarding Settings"
---

# Get Auto-Forwarding Settings

Tool `GMAIL_GET_AUTO_FORWARDING` · lectura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo dice si el reenvío está activo; las direcciones se listan con `GMAIL_LIST_FORWARDING_ADDRESSES`.

> [!note] Respuesta verificada
> Devuelve `{ "enabled": false }`.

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
