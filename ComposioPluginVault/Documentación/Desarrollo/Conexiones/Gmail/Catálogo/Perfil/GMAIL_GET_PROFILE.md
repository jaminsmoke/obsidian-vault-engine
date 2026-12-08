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
estado: "completado"
verificado: true
aliases:
  - "Get Profile"
---

# Get Profile

Tool `GMAIL_GET_PROFILE` · lectura · Perfil.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `historyId` cambia con cada modificación y sirve como `start_history_id`.

> [!note] Respuesta verificada
> Devuelve `{ "emailAddress": "usuario-02@example.com", "messagesTotal": 5669, "threadsTotal": 3242, "historyId": "1464565" }`.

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
