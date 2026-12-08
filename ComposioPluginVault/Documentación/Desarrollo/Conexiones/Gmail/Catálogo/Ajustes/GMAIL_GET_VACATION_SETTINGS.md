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
estado: "completado"
verificado: true
aliases:
  - "Get Vacation Settings"
---

# Get Vacation Settings

Tool `GMAIL_GET_VACATION_SETTINGS` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Con la respuesta automática apagada no incluye cuerpo ni fechas.

> [!note] Respuesta verificada
> Devuelve `{ "enableAutoReply": false, "responseSubject": "", "restrictToContacts": false }`.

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
