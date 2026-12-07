---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_SEND_AS"
toolkit: "gmail"
nombre: "Update send-as alias"
familia: "Filtros y reenvío"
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
  - "Update send-as alias"
---

# Update send-as alias

Tool `GMAIL_UPDATE_SEND_AS` · escritura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403 por falta de `gmail.settings.basic`.

> [!warning] Bloqueo de permisos
> 403 por falta de `gmail.settings.basic`.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_SEND_AS
label: "Update send-as alias"
description: "Updates a Gmail send-as alias, including its display name, signature, reply-to address, or SMTP settings; Gmail sanitizes HTML signatures before saving."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
