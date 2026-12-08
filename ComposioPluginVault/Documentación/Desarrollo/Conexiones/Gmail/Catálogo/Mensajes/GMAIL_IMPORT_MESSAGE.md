---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_IMPORT_MESSAGE"
toolkit: "gmail"
nombre: "Import message"
familia: "Mensajes"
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
  - "Import message"
---

# Import message

Tool `GMAIL_IMPORT_MESSAGE` · escritura · Mensajes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: `raw` debe ser base64url de un mensaje RFC 2822 completo.

> [!note] Respuesta verificada
> Importa un MIME base64url y devuelve `{ "id": "1a251971a9bb2035" }`.

## Formulario

```composio
type: form
tool: GMAIL_IMPORT_MESSAGE
label: "Import message"
description: "Tool to import a message into the user's mailbox with standard email delivery scanning and classification."
submit: Ejecutar
result: notice
fields:
  - key: raw
    label: "Mensaje en formato RFC 2822"
    required: true
```
