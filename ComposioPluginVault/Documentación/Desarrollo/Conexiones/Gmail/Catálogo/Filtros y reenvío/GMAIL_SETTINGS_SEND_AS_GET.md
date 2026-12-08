---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SETTINGS_SEND_AS_GET"
toolkit: "gmail"
nombre: "Get send-as alias"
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
  - "Get send-as alias"
---

# Get send-as alias

Tool `GMAIL_SETTINGS_SEND_AS_GET` · lectura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Necesita `send_as_email`; el de la cuenta sale de `GMAIL_LIST_SEND_AS`.

> [!note] Respuesta verificada
> Con `send_as_email: usuario-02@example.com` devuelve la identidad con `isPrimary: true` y firma vacía.

## Formulario

```composio
type: form
tool: GMAIL_SETTINGS_SEND_AS_GET
label: "Get send-as alias"
description: "Tool to retrieve a specific send-as alias configuration for a Gmail user."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
