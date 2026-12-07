---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_FETCH_EMAILS"
toolkit: "gmail"
nombre: "Fetch emails"
familia: "Mensajes"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Fetch emails"
---

# Fetch emails

Tool `GMAIL_FETCH_EMAILS` · lectura · Mensajes.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_FETCH_EMAILS
label: "Fetch emails"
description: "Lists Gmail messages with query and label filtering, pagination, and optional message details."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
