---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_DRAFT"
toolkit: "gmail"
nombre: "Get Draft"
familia: "Borradores"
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
  - "Get Draft"
---

# Get Draft

Tool `GMAIL_GET_DRAFT` · lectura · Borradores.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_GET_DRAFT
label: "Get Draft"
description: "Retrieves a single Gmail draft by its ID."
submit: Ejecutar
result: notice
fields:
  - key: draft_id
    label: "ID del borrador"
    required: true
```
