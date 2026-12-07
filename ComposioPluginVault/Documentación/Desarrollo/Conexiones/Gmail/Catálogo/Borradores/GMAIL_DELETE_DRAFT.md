---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_DELETE_DRAFT"
toolkit: "gmail"
nombre: "Delete Draft"
familia: "Borradores"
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
estado: "parcial"
aliases:
  - "Delete Draft"
---

# Delete Draft

Tool `GMAIL_DELETE_DRAFT` · escritura · Borradores.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_DELETE_DRAFT
label: "Delete Draft"
description: "Permanently deletes a specific Gmail draft using its ID with no recovery possible; verify the correct `draft_id` and obtain explicit user confirmation before calling."
submit: Ejecutar
result: notice
fields:
  - key: draft_id
    label: "ID del borrador"
    required: true
```
