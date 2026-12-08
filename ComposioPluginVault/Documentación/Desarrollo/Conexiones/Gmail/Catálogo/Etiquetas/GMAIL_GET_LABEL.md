---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_LABEL"
toolkit: "gmail"
nombre: "Get label details"
familia: "Etiquetas"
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
  - "Get label details"
---

# Get label details

Tool `GMAIL_GET_LABEL` · lectura · Etiquetas.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Acepta ids de sistema y propios; el nombre puede coincidir con el id.

> [!note] Respuesta verificada
> Con `id: INBOX` devuelve `{ "messagesTotal": 3613, "messagesUnread": 3378, "threadsTotal": 2184, "threadsUnread": 2052 }`.

## Formulario

```composio
type: form
tool: GMAIL_GET_LABEL
label: "Get label details"
description: "Gets details for a specified Gmail label."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "ID"
    required: true
```
