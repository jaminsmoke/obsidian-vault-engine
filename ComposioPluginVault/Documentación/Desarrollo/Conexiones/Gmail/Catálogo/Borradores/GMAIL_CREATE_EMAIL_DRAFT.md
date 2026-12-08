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
estado: "completado"
verificado: true
aliases:
  - "Create email draft"
---

# Create email draft

Tool `GMAIL_CREATE_EMAIL_DRAFT` · escritura · Borradores.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: El borrador no aparece en `LIST_MESSAGES`; se busca en `LIST_DRAFTS`.

> [!note] Respuesta verificada
> Devuelve el `id` del borrador (`r188…`) y el `message.id` asociado.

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
