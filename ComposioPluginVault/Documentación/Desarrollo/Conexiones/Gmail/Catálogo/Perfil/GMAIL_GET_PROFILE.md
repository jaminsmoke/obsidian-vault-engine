---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_PROFILE"
toolkit: "gmail"
nombre: "Get Profile"
familia: "Perfil"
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
  - "Get Profile"
---

# Get Profile

Tool `GMAIL_GET_PROFILE` · lectura · Perfil.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_PROFILE
label: "Get Profile"
description: "Retrieves Gmail profile information (email address, aggregate messagesTotal/threadsTotal, historyId) for a user."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
