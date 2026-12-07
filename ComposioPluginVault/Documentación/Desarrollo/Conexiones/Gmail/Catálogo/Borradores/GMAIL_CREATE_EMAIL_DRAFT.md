---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_CREATE_EMAIL_DRAFT"
toolkit: "gmail"
nombre: "Create email draft"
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
  - "Create email draft"
---

# Create email draft

Tool `GMAIL_CREATE_EMAIL_DRAFT` · escritura · Borradores.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_CREATE_EMAIL_DRAFT
label: "Create email draft"
description: "Creates a Gmail draft with optional recipients, subject, plain or HTML body, attachments, and threading."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
