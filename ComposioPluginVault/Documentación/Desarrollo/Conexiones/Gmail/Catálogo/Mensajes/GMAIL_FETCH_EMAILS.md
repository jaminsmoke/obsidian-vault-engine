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
estado: "completado"
verificado: true
aliases:
  - "Fetch emails"
---

# Fetch emails

Tool `GMAIL_FETCH_EMAILS` · lectura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `query` usa la sintaxis de Gmail; `include_payload: true` multiplica la respuesta (3 mensajes con adjuntos ≈ 200 KB).

> [!note] Respuesta verificada
> Con `query: "has:attachment"` devuelve 3 mensajes; el primero trae `subject`, `sender`, `messageTimestamp`, `preview` y `attachmentList`.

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
